import { useEffect, useRef, useState } from "react";

const mod = (n, m) => ((n % m) + m) % m;

// Part de tour à partir de laquelle on passe au texte suivant au relâchement
const COMMIT_THRESHOLD = 0.18;

/**
 * Rotation du personnage : 1 tour complet = 1 étape.
 * Tout ce qui bouge à chaque image reste dans une ref, pour que la rotation
 * ne provoque aucun rendu React.
 */
const useTurn = (stageCount, areaRef) => {
  const turn = useRef({
    value: -0.45, // démarre de dos : le personnage arrive en se retournant
    velocity: 0,
    target: 0,
    dragging: false,
    interacted: false,
  }).current;
  const [stage, setStage] = useState(0);
  const [hasTurned, setHasTurned] = useState(false);
  const [direction, setDirection] = useState(1);
  const shownStep = useRef(0);

  const goBy = (steps) => {
    if (!steps) return;
    turn.interacted = true;
    turn.target = Math.round(turn.target) + steps;
    setHasTurned(true);
  };

  const goTo = (index) => {
    // Chemin le plus court : de la 3e étape à la 1re, on continue tout droit
    const delta = mod(index - Math.round(turn.target), stageCount);
    goBy(delta > stageCount / 2 ? delta - stageCount : delta);
  };

  // Appelé à chaque image. Ressort amorti, identique à 30, 60 ou 120 Hz.
  const step = (delta) => {
    const dt = Math.min(delta, 0.1);
    const stiffness = turn.dragging ? 20 : 5;
    const offset = turn.value - turn.target;
    const j = (turn.velocity + offset * stiffness) * dt;
    const decay = Math.exp(-stiffness * dt);
    turn.value = turn.target + (offset + j) * decay;
    turn.velocity = (turn.velocity - j * stiffness) * decay;

    // Le texte change quand le personnage est de dos ; la marge évite les
    // allers-retours si l'on s'arrête pile au milieu
    if (Math.abs(turn.value - shownStep.current) > 0.55) {
      const next = Math.round(turn.value);
      setDirection(next > shownStep.current ? 1 : -1);
      shownStep.current = next;
      setStage(mod(next, stageCount));
    }
  };

  useEffect(() => {
    const area = areaRef.current;
    let start = null;

    const onDown = (e) => {
      if (start || e.button !== 0 || e.target.closest("a, button")) return;
      area.setPointerCapture(e.pointerId);
      start = {
        id: e.pointerId,
        x: e.clientX,
        step: Math.round(turn.target),
        origin: turn.value,
        perTurn: Math.min(area.clientWidth * 0.8, 560),
        lastX: e.clientX,
        lastTime: e.timeStamp,
        speed: 0,
      };
      turn.target = turn.value;
      turn.dragging = true;
      turn.interacted = true;
    };

    const onMove = (e) => {
      if (e.pointerId !== start?.id) return;
      turn.target = start.origin - (e.clientX - start.x) / start.perTurn;
      const elapsed = Math.max(e.timeStamp - start.lastTime, 1) / 1000;
      const speed = -(e.clientX - start.lastX) / start.perTurn / elapsed;
      start.speed += (speed - start.speed) * 0.4;
      start.lastX = e.clientX;
      start.lastTime = e.timeStamp;
    };

    const onUp = (e) => {
      if (e.pointerId !== start?.id) return;
      // L'élan du geste compte : un mouvement bref et rapide suffit. On ne
      // regarde que le geste, pas une rotation déjà en cours à la prise.
      const paused = e.timeStamp - start.lastTime > 100;
      const distance = turn.target - start.origin;
      const moved = distance + (paused ? 0 : start.speed * 0.12);
      const steps =
        Math.sign(moved) * Math.floor(Math.abs(moved) + 1 - COMMIT_THRESHOLD);
      turn.target = start.step + steps;
      turn.dragging = false;
      start = null;
      if (steps) setHasTurned(true);
    };

    const onKey = (e) => {
      if (e.repeat || start) return;
      if (e.key === "ArrowRight") goBy(1);
      if (e.key === "ArrowLeft") goBy(-1);
    };

    area.addEventListener("pointerdown", onDown);
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerup", onUp);
    area.addEventListener("pointercancel", onUp);
    window.addEventListener("keydown", onKey);
    return () => {
      area.removeEventListener("pointerdown", onDown);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerup", onUp);
      area.removeEventListener("pointercancel", onUp);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return { turn, step, stage, direction, hasTurned, goBy, goTo };
};

export default useTurn;

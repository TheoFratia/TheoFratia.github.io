import { useEffect, useRef, useState } from "react";

const mod = (n, m) => ((n % m) + m) % m;

// Part de tour à partir de laquelle on passe au texte suivant au relâchement
const COMMIT_THRESHOLD = 0.18;
// En dessous de ce déplacement (en pixels), un appui est un clic
const TAP_DISTANCE = 8;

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
    // Reliés par le personnage quand la 3D est prête
    spin: null, // tour en cours : { from, to, speed, time, duration }
    onTurn: null, // renvoie vrai si le personnage tourne
    onTap: null,
  }).current;
  const [stage, setStage] = useState(0);
  const [hasTurned, setHasTurned] = useState(false);
  const [direction, setDirection] = useState(1);
  const shownStep = useRef(0);

  const show = (next) => {
    setDirection(next > shownStep.current ? 1 : -1);
    shownStep.current = next;
    setStage(mod(next, stageCount));
  };

  // Le texte change quand le personnage a le dos tourné. Sans personnage (3D en
  // chargement ou indisponible), il change tout de suite.
  const turnToTarget = () => {
    setHasTurned(true);
    if (!turn.onTurn?.()) show(turn.target);
  };

  const goBy = (steps) => {
    if (!steps) return;
    turn.interacted = true;
    turn.target = Math.round(turn.target) + steps;
    turnToTarget();
  };

  const goTo = (index) => {
    // Chemin le plus court : de la 3e étape à la 1re, on continue tout droit
    const delta = mod(index - Math.round(turn.target), stageCount);
    goBy(delta > stageCount / 2 ? delta - stageCount : delta);
  };

  // Appelé à chaque image. Ressort amorti, identique à 30, 60 ou 120 Hz.
  const step = (delta) => {
    const dt = Math.min(delta, 0.1);
    if (turn.spin) {
      // Courbe d'Hermite : repart de la vitesse actuelle et finit à l'arrêt
      const { from, to, speed, duration } = turn.spin;
      turn.spin.time += dt;
      const s = Math.min(turn.spin.time / duration, 1);
      const before = turn.value;
      turn.value =
        from * (2 * s ** 3 - 3 * s ** 2 + 1) +
        speed * duration * (s ** 3 - 2 * s ** 2 + s) +
        to * (3 * s ** 2 - 2 * s ** 3);
      turn.velocity = dt ? (turn.value - before) / dt : 0;
      if (s === 1) turn.spin = null;
    } else spring(dt);

    // Le texte change quand le personnage est de dos ; la marge évite les
    // allers-retours si l'on s'arrête pile au milieu
    if (Math.abs(turn.value - shownStep.current) > 0.55)
      show(Math.round(turn.value));
  };

  const spring = (dt) => {
    const stiffness = turn.dragging ? 20 : 5;
    const offset = turn.value - turn.target;
    const j = (turn.velocity + offset * stiffness) * dt;
    const decay = Math.exp(-stiffness * dt);
    turn.value = turn.target + (offset + j) * decay;
    turn.velocity = (turn.velocity - j * stiffness) * decay;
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
        y: e.clientY,
        time: e.timeStamp,
        step: Math.round(turn.target),
        origin: turn.value,
        perTurn: Math.min(area.clientWidth * 0.8, 560),
        lastX: e.clientX,
        lastTime: e.timeStamp,
        speed: 0,
      };
      turn.spin = null;
      turn.target = turn.value;
      turn.dragging = true;
    };

    const onMove = (e) => {
      if (e.pointerId !== start?.id) return;
      turn.target = start.origin - (e.clientX - start.x) / start.perTurn;
      if (Math.abs(e.clientX - start.x) > TAP_DISTANCE) turn.interacted = true;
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
      const isTap =
        e.type === "pointerup" &&
        e.timeStamp - start.time < 350 &&
        Math.hypot(e.clientX - start.x, e.clientY - start.y) < TAP_DISTANCE;
      start = null;
      if (steps) {
        setHasTurned(true);
        // Lâché tôt, il reste presque un tour à faire : autant le lancer
        if (Math.abs(turn.target - turn.value) > 0.45) turnToTarget();
      }
      if (isTap) turn.onTap?.(e);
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

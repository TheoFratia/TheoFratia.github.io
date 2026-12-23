import { useEffect, useRef } from "react";

import { prefersReducedMotion } from "../utils/motion";

const MAX_ANGLE = 6;
const STIFFNESS = 170;
const DAMPING = 15;

/**
 * Incline un élément vers le curseur, avec un ressort. Les valeurs passent par
 * des variables CSS (voir .tilt) : aucun rendu React pendant le mouvement.
 */
const useTilt = () => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    const hasMouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!hasMouse || prefersReducedMotion()) return;

    const now = { x: 0, y: 0, lift: 0 };
    const speed = { x: 0, y: 0, lift: 0 };
    const goal = { x: 0, y: 0, lift: 0 };
    let frame = 0;
    let last = 0;

    const animate = (time) => {
      const dt = Math.min((time - last) / 1000, 1 / 30);
      last = time;
      let moving = false;
      for (const key in now) {
        speed[key] += ((goal[key] - now[key]) * STIFFNESS - speed[key] * DAMPING) * dt;
        now[key] += speed[key] * dt;
        moving ||= Math.abs(goal[key] - now[key]) > 0.001 || Math.abs(speed[key]) > 0.01;
        element.style.setProperty(`--${key}`, now[key].toFixed(4));
      }
      frame = moving ? requestAnimationFrame(animate) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(animate);
    };

    const onMove = (e) => {
      const { left, top, width, height } = element.getBoundingClientRect();
      const x = (e.clientX - left) / width;
      const y = (e.clientY - top) / height;
      Object.assign(goal, { x: (x - 0.5) * 2 * MAX_ANGLE, y: (y - 0.5) * 2 * MAX_ANGLE, lift: 1 });
      element.style.setProperty("--light-x", `${x * 100}%`);
      element.style.setProperty("--light-y", `${y * 100}%`);
      wake();
    };
    const onLeave = () => {
      Object.assign(goal, { x: 0, y: 0, lift: 0 });
      wake();
    };

    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return ref;
};

export default useTilt;

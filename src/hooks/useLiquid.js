import { useLayoutEffect, useRef } from "react";

import { createLiquid } from "../utils/liquid";
import { prefersReducedMotion } from "../utils/motion";

/**
 * Fait couler la couleur d'un onglet à l'autre. `colorRef` désigne une copie
 * colorée de la barre, posée par-dessus : on la découpe en forme de goutte, si
 * bien que le texte change de couleur exactement au passage du liquide.
 */
const useLiquid = (active) => {
  const barRef = useRef();
  const colorRef = useRef();
  const liquid = useRef(null);

  const draw = () => {
    colorRef.current.style.clipPath = `path("${liquid.current.outline()}")`;
  };

  const measure = () => {
    const tab = barRef.current.querySelector("[aria-current]:not([aria-current=false])");
    // Aucun onglet actif, par exemple sur la page « introuvable »
    colorRef.current.hidden = !tab;
    return tab && {
      left: tab.offsetLeft,
      top: tab.offsetTop,
      width: tab.offsetWidth,
      height: tab.offsetHeight,
      room: barRef.current.clientWidth,
    };
  };

  useLayoutEffect(() => {
    const tab = measure();
    if (!tab) {
      liquid.current = null;
      return;
    }
    liquid.current ??= createLiquid();
    if (prefersReducedMotion()) liquid.current.snapTo(tab);
    else liquid.current.moveTo(tab);
    draw();

    let last = performance.now();
    let frame;
    const flow = (now) => {
      const moving = liquid.current.update((now - last) / 1000);
      last = now;
      draw();
      if (moving) frame = requestAnimationFrame(flow);
    };
    frame = requestAnimationFrame(flow);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  // La largeur des onglets change quand la police finit de charger ou quand
  // l'écran pivote : la goutte se replace alors sans animation
  useLayoutEffect(() => {
    let width = barRef.current.clientWidth;
    const observer = new ResizeObserver(() => {
      if (barRef.current.clientWidth === width) return;
      width = barRef.current.clientWidth;
      const tab = measure();
      if (!tab) return;
      liquid.current.snapTo(tab);
      draw();
    });
    observer.observe(barRef.current);
    return () => observer.disconnect();
  }, []);

  return { barRef, colorRef };
};

export default useLiquid;

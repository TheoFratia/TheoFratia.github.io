import { useRef, useState } from "react";

// Carrousel basé sur le défilement natif : le glissement au doigt et au
// pavé tactile fonctionne tout seul, les boutons ne font que faire défiler
const useCarousel = (count) => {
  const track = useRef(null);
  const target = useRef(0);
  const settled = useRef();
  const [index, setIndex] = useState(0);

  const scrollTo = (behavior) =>
    track.current?.scrollTo({
      left: target.current * track.current.clientWidth,
      behavior,
    });

  const goTo = (i) => {
    const next = (i + count) % count;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Pas de défilement animé à travers toutes les images
    const near = Math.abs(next - target.current) === 1;
    target.current = next;
    if (near && !reduced) return scrollTo("smooth");
    scrollTo("instant");
    // Un défilement animé interrompu peut encore décaler l'image d'un cran
    requestAnimationFrame(() => scrollTo("instant"));
  };

  const onScroll = () => {
    const { scrollLeft, clientWidth } = track.current;
    const nearest = Math.round(scrollLeft / clientWidth);
    setIndex(nearest);
    // Défilement terminé, y compris après un glissement au doigt
    clearTimeout(settled.current);
    settled.current = setTimeout(() => {
      target.current = nearest;
    }, 150);
  };

  return {
    count,
    index,
    goTo,
    move: (delta) => goTo(target.current + delta),
    trackProps: { ref: track, onScroll },
  };
};

export default useCarousel;

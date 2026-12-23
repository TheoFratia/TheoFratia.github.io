import { useLayoutEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

import { loadHomeScene } from "../utils/loadHomeScene";
import { useAnimatedLinks } from "../utils/viewTransition";

const TABS = [
  { to: "/", label: "Accueil" },
  { to: "/about", label: "À propos" },
  { to: "/projects", label: "Mes projets" },
];

const tabClass =
  "whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold sm:px-6 sm:text-base";

/**
 * L'onglet actif est une copie bleue de la barre, découpée autour de l'onglet.
 * En déplaçant la découpe, la pastille glisse et le texte change de couleur
 * exactement à son passage.
 */
const Navbar = () => {
  const { pathname } = useLocation();
  const { toTab } = useAnimatedLinks();
  const navRef = useRef();
  const [clip, setClip] = useState(null);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const measure = () => {
      const link = nav.querySelector("[aria-current=page]");
      if (!link) return setClip(null);
      const left = link.offsetLeft;
      const right = nav.clientWidth - left - link.offsetWidth;
      const top = link.offsetTop;
      setClip(`inset(${top}px ${right}px ${top}px ${left}px round 999px)`);
    };
    measure();
    // La largeur change aussi quand la police finit de charger
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className='header'>
      <nav
        ref={navRef}
        aria-label='Navigation principale'
        className='relative flex gap-1 rounded-full bg-white/95 p-1.5 text-black-500 shadow-lg shadow-blue-500/10 ring-1 ring-black/5'
      >
        {TABS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            onClick={toTab(to)}
            // La 3D commence à se charger dès que le curseur approche
            onPointerEnter={to === "/" ? loadHomeScene : undefined}
            className={`${tabClass} transition-colors hover:text-blue-500`}
          >
            {label}
          </NavLink>
        ))}
        {clip && (
          <div
            aria-hidden='true'
            className='nav-active pointer-events-none absolute inset-0 flex gap-1 bg-blue-500 p-1.5 text-white'
            style={{ clipPath: clip }}
          >
            {TABS.map(({ to, label }) => (
              <span key={to} className={tabClass}>
                {label}
              </span>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;

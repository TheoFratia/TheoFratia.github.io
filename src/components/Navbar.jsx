import { NavLink, useLocation } from "react-router-dom";

import useLiquid from "../hooks/useLiquid";
import { loadHomeScene } from "../utils/loadHomeScene";
import { useAnimatedLinks } from "../utils/viewTransition";

const TABS = [
  { to: "/", label: "Accueil" },
  { to: "/about", label: "À propos" },
  { to: "/projects", label: "Mes projets" },
];

const tabClass =
  "whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold sm:px-6 sm:text-base";

const Navbar = () => {
  const { pathname } = useLocation();
  const { toTab } = useAnimatedLinks();
  const { barRef, colorRef } = useLiquid(pathname);

  return (
    <header className='header'>
      <nav
        ref={barRef}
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
        <div
          ref={colorRef}
          hidden // jusqu'à ce que useLiquid la découpe
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 flex gap-1 bg-blue-500 p-1.5 text-white [&[hidden]]:hidden'
        >
          {TABS.map(({ to, label }) => (
            <span key={to} className={tabClass}>
              {label}
            </span>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

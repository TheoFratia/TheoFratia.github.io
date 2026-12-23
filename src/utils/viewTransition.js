import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";

import { prefersReducedMotion } from "./motion";

const COVER = "project-cover";
let current = null;

/**
 * Anime le passage d'un état de la page à l'autre avec l'API View Transitions.
 * `kind` choisit l'animation dans index.css. Sans prise en charge par le
 * navigateur, le changement est simplement immédiat.
 */
export const transition = (kind, update) => {
  if (!document.startViewTransition || prefersReducedMotion()) return update();
  const root = document.documentElement;
  root.dataset.transition = kind;
  const running = document.startViewTransition(() => flushSync(update));
  current = running;
  const clean = () => {
    if (current === running) delete root.dataset.transition;
  };
  running.ready.catch(() => {}); // interrompue par une autre : sans gravité
  running.finished.then(clean, clean);
  return running;
};

const TABS = ["/", "/about", "/projects"];
const tabIndex = (path) => TABS.findLastIndex((tab) => path.startsWith(tab));
const isPlainClick = (e) =>
  !(e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);

/** Gestionnaires de clic pour les liens dont l'arrivée est animée. */
export const useAnimatedLinks = () => {
  const navigate = useNavigate();

  return {
    /** Glisse dans le sens des onglets du menu. */
    toTab: (to) => (e) => {
      const { pathname } = window.location;
      if (!isPlainClick(e) || pathname === to) return;
      e.preventDefault();
      transition(tabIndex(to) >= tabIndex(pathname) ? "forward" : "back", () => navigate(to));
    },

    /** L'image de la carte s'agrandit jusqu'à devenir celle de la page. */
    toProject: (slug) => (e) => {
      if (!isPlainClick(e)) return;
      e.preventDefault();
      const cover = e.currentTarget.closest("[data-slug]")?.querySelector("[data-cover]");
      if (cover) cover.style.viewTransitionName = COVER;
      transition("open", () => navigate(`/projects/${slug}`));
    },

    /** L'image de la page reprend sa place dans la liste. */
    toList: (slug) => (e) => {
      if (!isPlainClick(e)) return;
      e.preventDefault();
      let cover;
      const running = transition("close", () => {
        flushSync(() => navigate("/projects"));
        const card = document.querySelector(`[data-slug="${slug}"]`);
        card?.scrollIntoView({ block: "center", behavior: "instant" });
        cover = card?.querySelector("[data-cover]");
        if (cover) cover.style.viewTransitionName = COVER;
      });
      const clean = () => cover && (cover.style.viewTransitionName = "");
      if (running) running.finished.then(clean, clean);
      else clean();
    },
  };
};

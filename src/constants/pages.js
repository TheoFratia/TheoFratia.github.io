// Données seules : lu par l'application, par vite.config.js et par les tests
import { findProject, projects } from "./projects.js";

export const SITE = "https://theofratia.github.io";

export const contact = {
  name: "Théo Fratia",
  job: "Développeur mobile",
  city: "Lyon",
  email: "theofratia22@gmail.com",
  linkedin: "https://www.linkedin.com/in/theo-fratia/",
  github: "https://github.com/TheoFratia",
  cv: "/cv-theo-fratia.pdf",
};

const MAX_DESCRIPTION = 160; // au-delà, Google coupe le texte

const shorten = (text) => {
  if (text.length <= MAX_DESCRIPTION) return text;
  const cut = text.slice(0, MAX_DESCRIPTION - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.]+$/, "")}…`;
};

const HOME = {
  title: "Théo Fratia, développeur mobile à Lyon",
  description:
    "Développeur mobile à Lyon, plus de 2 ans d'expérience en Kotlin et C#/Unity. Découvrez mon parcours, mes applications et mes jeux.",
  image: "/og/accueil.jpg",
};

const PAGES = {
  "/": HOME,
  "/about": {
    title: "Parcours et compétences | Théo Fratia, développeur mobile",
    description:
      "Mon parcours de développeur mobile : expériences, formations et technologies (Kotlin, Flutter, React Native, Unity), reliées aux projets où je les ai utilisées.",
    image: HOME.image,
  },
  "/projects": {
    title: "Projets | Théo Fratia, développeur mobile",
    description:
      "Applications mobiles, jeux vidéo et sites web : Armada, SmartCart, MyF1Stream, Matvisio, Voyago et mes autres projets, en images.",
    image: HOME.image,
  },
};

const NOT_FOUND = { title: "Page introuvable | Théo Fratia", description: HOME.description, image: HOME.image };

/** Titre, description et image d'aperçu d'une page. */
export const getPage = (pathname) => {
  const path = pathname.replace(/(.)\/+$/, "$1");
  if (PAGES[path]) return PAGES[path];
  const project = findProject(path.replace(/^\/projects\//, ""));
  if (!project) return NOT_FOUND;
  return {
    title: `${project.name} | Projet de Théo Fratia`,
    description: shorten(project.description),
    image: project.featured ? `/og/${project.slug}.jpg` : HOME.image,
  };
};

export const ROUTES = ["/", "/about", "/projects", ...projects.map(({ slug }) => `/projects/${slug}`)];

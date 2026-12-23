import { Link, useSearchParams } from "react-router-dom";

import Carousel, { ProjectImage } from "../components/Carousel";
import { CATEGORIES, projects } from "../constants/projects";
import useCarousel from "../hooks/useCarousel";
import useTilt from "../hooks/useTilt";
import { getProjectImages } from "../utils/projectImages";
import { transition, useAnimatedLinks } from "../utils/viewTransition";

const LABELS = { Jeux: "Jeux vidéo" };

const SECTIONS = [
  { title: "Projets phares", includes: (p) => p.featured },
  { title: "Autres projets", includes: (p) => !p.featured && !p.early },
  { title: "Premiers projets", includes: (p) => p.early, small: true },
];

const ProjectCard = ({ project }) => {
  const images = getProjectImages(project);
  const carousel = useCarousel(images.length);
  const tilt = useTilt();
  const url = `/projects/${project.slug}`;
  const open = useAnimatedLinks().toProject(project.slug);

  return (
    <article
      ref={tilt}
      data-slug={project.slug}
      style={{ "--card": `card-${project.slug}` }}
      className='tilt group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200/70'
    >
      <Carousel
        carousel={carousel}
        images={images}
        label={`Images du projet ${project.name}`}
        className='aspect-[16/9]'
        renderSlide={(image) => (
          // Même destination que le lien du dessous : ignoré au clavier
          <Link to={url} onClick={open} tabIndex={-1} aria-hidden='true' draggable={false} className='block h-full'>
            <ProjectImage image={image} zoom />
          </Link>
        )}
      />
      <Link to={url} onClick={open} className='flex flex-1 flex-col p-6 focus-visible:-outline-offset-4'>
        <p className='text-sm font-semibold text-blue-500'>
          {LABELS[project.category] ?? project.category}
        </p>
        <h3 className='mt-1 font-poppins text-xl font-semibold'>{project.name}</h3>
        <p className='mt-2 text-slate-500'>{project.summary}</p>
        <ul className='mt-4 flex flex-wrap gap-2'>
          {project.technologies.map((name) => (
            <li key={name} className='rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700'>
              {name}
            </li>
          ))}
        </ul>
        <p className='mt-auto pt-5 font-semibold text-blue-500'>
          Voir le projet{" "}
          <span className='inline-block transition-transform duration-300 group-hover:translate-x-1.5' aria-hidden='true'>
            →
          </span>
        </p>
      </Link>
    </article>
  );
};

const Projects = () => {
  // Les filtres vivent dans l'adresse : ils survivent au retour en arrière
  const [params, setParams] = useSearchParams();
  const category = params.get("categorie");
  const technology = params.get("techno");

  const visible = projects.filter(
    (p) =>
      (!category || p.category === category) &&
      (!technology || p.technologies.includes(technology))
  );

  const setFilter = (name, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    // Les cartes restantes glissent vers leur nouvelle place
    transition("filter", () => setParams(next, { replace: true }));
  };

  return (
    <section className='max-container'>
      <h1 className='head-text'>
        Mes{" "}
        <span className='blue-gradient_text drop-shadow font-semibold'>Projets</span>
      </h1>
      <p className='mt-2 max-w-2xl leading-relaxed text-slate-500'>
        Des projets réalisés en entreprise, pendant mes formations ou sur mon
        temps libre. Cliquez sur un projet pour en voir le détail.
      </p>

      <div className='mt-8 flex flex-wrap items-center gap-2'>
        {[null, ...CATEGORIES].map((name) => (
          <button
            key={name ?? "tous"}
            type='button'
            aria-pressed={category === name}
            onClick={() => setFilter("categorie", name)}
            className={`rounded-full px-5 py-2 font-semibold transition-colors duration-300 ${
              category === name
                ? "bg-blue-500 text-white"
                : "bg-white text-black-500 ring-1 ring-slate-200 hover:text-blue-500"
            }`}
          >
            {name ? LABELS[name] ?? name : "Tous"}
          </button>
        ))}
        {technology && (
          <button
            type='button'
            onClick={() => setFilter("techno", null)}
            className='flex items-center gap-2 rounded-full bg-black-500 px-5 py-2 font-semibold text-white'
            aria-label={`Retirer le filtre ${technology}`}
          >
            {technology} <span aria-hidden='true'>✕</span>
          </button>
        )}
      </div>

      <p className='mt-6 text-slate-500' aria-live='polite'>
        {visible.length} projet{visible.length > 1 ? "s" : ""}
        {technology && ` avec ${technology}`}
      </p>

      {visible.length ? (
        <div className='mb-16'>
          {SECTIONS.map(({ title, includes, small }) => {
            const group = visible.filter(includes);
            return (
              group.length > 0 && (
                <div key={title} className='mt-14 first:mt-6'>
                  <h2 className='font-poppins text-2xl font-semibold'>{title}</h2>
                  <div className={`mt-5 grid gap-7 sm:grid-cols-2 ${small ? "lg:grid-cols-3" : ""}`}>
                    {group.map((project) => (
                      <ProjectCard key={project.slug} project={project} />
                    ))}
                  </div>
                </div>
              )
            );
          })}
        </div>
      ) : (
        <p className='my-16'>
          Aucun projet ne correspond à ces filtres.{" "}
          <button type='button' className='font-semibold text-blue-500 underline' onClick={() => setParams({}, { replace: true })}>
            Voir tous les projets
          </button>
        </p>
      )}
    </section>
  );
};

export default Projects;

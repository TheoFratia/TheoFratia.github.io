import { Link, useParams } from "react-router-dom";

import Gallery from "../components/Gallery";
import TechLink from "../components/TechLink";
import ProjectVideo from "../components/ProjectVideo";
import { findProject, projects } from "../constants/projects";
import { getProjectImages } from "../utils/projectImages";
import { useAnimatedLinks } from "../utils/viewTransition";

const List = ({ title, items }) => (
  <div>
    <h2 className='font-poppins text-2xl font-semibold'>{title}</h2>
    <ul className='mt-4 space-y-3'>
      {items.map((item) => (
        <li key={item} className='flex gap-3 text-slate-600'>
          <span className='mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-500' aria-hidden='true' />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const NeighbourLink = ({ project, label, right }) => {
  const { toProject } = useAnimatedLinks();
  return (
    <Link
      to={`/projects/${project.slug}`}
      onClick={toProject(project.slug)}
      className={`project-card flex-1 rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200/70 ${right ? "text-right" : ""}`}
    >
      <span className='text-sm text-slate-500'>{label}</span>
      <span className='mt-1 block font-poppins font-semibold'>{project.name}</span>
    </Link>
  );
};

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = findProject(slug);
  const { toList } = useAnimatedLinks();

  if (!project)
    return (
      <section className='max-container'>
        <h1 className='head-text'>Projet introuvable</h1>
        <Link to='/projects' className='mt-6 inline-block font-semibold text-blue-500'>
          ← Voir tous les projets
        </Link>
      </section>
    );

  const index = projects.indexOf(project);
  const previous = projects.at(index - 1);
  const next = projects[(index + 1) % projects.length];

  return (
    <article key={slug} className='max-container page-in'>
      <Link to='/projects' onClick={toList(slug)} className='font-semibold text-blue-500 hover:underline'>
        ← Tous les projets
      </Link>

      <h1 className='head-text mt-4'>
        <span className='blue-gradient_text drop-shadow'>{project.name}</span>
      </h1>
      <p className='mt-2 text-lg text-slate-600'>{project.summary}</p>
      {project.context && (
        <p className='mt-1 text-slate-500'>{project.context}</p>
      )}

      <div className='mt-8'>
        <Gallery images={getProjectImages(project)} name={project.name} />
      </div>

      <div className='mt-12 grid gap-12 md:grid-cols-[1.6fr_1fr]'>
        <div className='space-y-10'>
          <div>
            <h2 className='font-poppins text-2xl font-semibold'>Le projet</h2>
            {[project.description, ...(project.more ?? [])].map((text) => (
              <p key={text} className='mt-4 leading-relaxed text-slate-600'>{text}</p>
            ))}
          </div>
          <List title='Fonctionnalités' items={project.features} />
          {project.sections?.map((section) => (
            <List key={section.title} {...section} />
          ))}
          {project.learned && (
            <List title='Compétences acquises' items={project.learned} />
          )}
        </div>

        {/* Sur téléphone, la vidéo passe avant le texte */}
        <aside className={`space-y-8 ${project.video ? "max-md:order-first" : ""}`}>
          {project.video && <ProjectVideo slug={slug} {...project.video} />}
          {project.facts && (
            <dl className='space-y-4 rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-200/70'>
              {Object.entries(project.facts).map(([label, value]) => (
                <div key={label}>
                  <dt className='text-sm text-slate-500'>{label}</dt>
                  <dd className='mt-0.5 font-semibold'>{value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div>
            <h2 className='font-poppins text-lg font-semibold'>Technologies</h2>
            <div className='mt-3 flex flex-wrap gap-2'>
              {project.technologies.map((name) => (
                <TechLink key={name} name={name} />
              ))}
            </div>
          </div>
          {project.links && (
            <div className='flex flex-col items-start gap-4'>
              {project.links.map(({ label, url }) => (
                <a
                  key={url}
                  href={url}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='neo-brutalism-blue px-6 py-3 font-semibold text-white transition-transform hover:-translate-y-0.5'
                >
                  {label} <span aria-hidden='true'>↗</span>
                </a>
              ))}
            </div>
          )}
        </aside>
      </div>

      <nav aria-label='Autres projets' className='mb-10 mt-16 flex flex-col gap-4 sm:flex-row'>
        <NeighbourLink project={previous} label='← Projet précédent' />
        <NeighbourLink project={next} label='Projet suivant →' right />
      </nav>
    </article>
  );
};

export default ProjectDetail;

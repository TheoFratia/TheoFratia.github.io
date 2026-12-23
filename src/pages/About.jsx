import { Link } from "react-router-dom";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import { ContactButton, CvLink } from "../components/Contact";
import SkillGraph from "../components/SkillGraph";
import { techUrl } from "../components/TechLink";
import { experiences, skills, formations, interets, languages } from "../constants";
import { projectsUsing } from "../constants/projects";
import { getAge } from "../utils/age";

import "react-vertical-timeline-component/style.min.css";

const SKILL_TYPES = ["Mobile", "Jeux", "Frontend", "Backend", "Outils"];

// Rend cliquables les adresses écrites dans les textes
const withLinks = (text) =>
  text.split(/(https?:\/\/[^\s)]+)/).map((part, i) =>
    i % 2 ? (
      <a key={part} href={part} target='_blank' rel='noopener noreferrer' className='break-all text-blue-500 underline'>
        {part.replace(/^https?:\/\/(www\.)?|\/$/g, "")}
      </a>
    ) : (
      part
    )
  );

const SkillCard = ({ skill }) => {
  const count = projectsUsing(skill.name).length;
  return (
    <Link
      to={techUrl(skill.name)}
      className='project-card flex items-center gap-4 rounded-2xl bg-white p-4 shadow-md ring-1 ring-slate-200/70'
    >
      <img src={skill.imageUrl} alt='' className='h-10 w-10 shrink-0 object-contain' />
      <span>
        <span className='block font-semibold leading-tight'>{skill.name}</span>
        <span className='text-sm text-blue-500'>
          {count} projet{count > 1 ? "s" : ""}
        </span>
      </span>
    </Link>
  );
};

const Timeline = ({ items, subtitle }) => (
  <div className='timeline relative mt-10 flex'>
    {/* Se remplit au fil du défilement, voir index.css */}
    <span className='timeline-light' aria-hidden='true' />
    <VerticalTimeline lineColor='#dbeafe'>
      {items.map((item) => (
        <VerticalTimelineElement
          key={item.title + item.date}
          date={item.date}
          iconStyle={{ background: item.iconBg }}
          icon={
            <div className='flex h-full w-full items-center justify-center'>
              <img src={item.icon} alt='' className='h-[60%] w-[60%] object-contain' />
            </div>
          }
          contentStyle={{
            borderRadius: 16,
            borderBottom: `6px solid ${item.iconBg}`,
            boxShadow: "0 4px 14px rgb(43 119 231 / 10%)",
          }}
        >
          <h3 className='font-poppins text-xl font-semibold'>{item.title}</h3>
          <p className='!m-0 font-medium text-blue-500'>{item[subtitle]}</p>
          <ul className='ml-5 mt-4 list-disc space-y-2'>
            {item.points.map((point) => (
              <li key={point} className='pl-1 text-sm text-slate-600'>
                {withLinks(point)}
              </li>
            ))}
          </ul>
        </VerticalTimelineElement>
      ))}
    </VerticalTimeline>
  </div>
);

const About = () => {
  return (
    <section className='max-container'>
      <h1 className='head-text'>
        Hello, je suis{" "}
        <span className='blue-gradient_text font-semibold drop-shadow'>
          Théo Fratia
        </span>{" "}
        👋
      </h1>

      <div className='mt-5 max-w-3xl space-y-3 text-lg leading-relaxed text-slate-500'>
        <p>
          J'ai {getAge()} ans et je suis diplômé d'un Mastère Expert en
          Développement Mobile & IoT. Je suis passionné par le développement
          mobile.
        </p>
        <p>
          Après plus de 2 ans chez DEM à développer des applications en Kotlin
          et en C# avec Unity, je recherche un emploi de développeur mobile à
          Lyon.
        </p>
      </div>
      <div className='mt-7 flex flex-wrap gap-3'>
        <ContactButton />
        <CvLink />
      </div>

      <div className='mt-16'>
        <h2 className='subhead-text'>Mes compétences</h2>
        <p className='mt-2 text-slate-500'>
          Chaque technologie est reliée aux projets où je l'ai utilisée.
        </p>
        <SkillGraph />
        {SKILL_TYPES.map((type) => (
          <div key={type} className='mt-8'>
            <h3 className='font-poppins font-semibold text-slate-600'>{type}</h3>
            <div className='mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4'>
              {skills
                .filter((skill) => skill.type === type)
                .map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
            </div>
          </div>
        ))}
      </div>

      <div className='mt-20'>
        <h2 className='subhead-text'>Langues</h2>
        <div className='mt-6 flex flex-wrap gap-4'>
          {languages.map((lang) => (
            <div className='flex items-center gap-3 rounded-2xl bg-white px-6 py-3 shadow-md ring-1 ring-slate-200/70' key={lang.name}>
              <span className='font-semibold'>{lang.name}</span>
              <span className='rounded-md bg-blue-50 px-2.5 py-0.5 text-sm font-semibold text-blue-700'>{lang.level}</span>
            </div>
          ))}
        </div>
      </div>

      <div className='mt-20'>
        <h2 className='subhead-text'>Expérience professionnelle</h2>
        <Timeline items={experiences} subtitle='company_name' />
      </div>

      <div className='mt-20'>
        <h2 className='subhead-text'>Formations</h2>
        <Timeline items={formations} subtitle='school_name' />
      </div>

      <div className='mb-16 mt-20'>
        <h2 className='subhead-text'>Centres d'intérêt</h2>
        <div className='mt-8 space-y-6'>
          {interets.map((interet) => (
            <div key={interet.title} className='rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-200/70 sm:flex sm:gap-6'>
              <div className='flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl' style={{ background: interet.iconBg }}>
                <img src={interet.icon} alt='' className='h-10 w-10 object-contain' />
              </div>
              <div className='mt-4 sm:mt-0'>
                <h3 className='font-poppins text-xl font-semibold'>{interet.title}</h3>
                {interet.date && <p className='text-sm text-blue-500'>{interet.date}</p>}
                <p className='mt-3 text-slate-600'>{interet.presentation}</p>
                <ul className='ml-5 mt-3 list-disc space-y-2 text-sm text-slate-600'>
                  {interet.points.map((point) => (
                    <li key={point}>{withLinks(point)}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

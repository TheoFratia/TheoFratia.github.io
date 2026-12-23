import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import { experiences, skills, formations, interets, languages } from "../constants";
import { getAge } from "../utils/age";

import "react-vertical-timeline-component/style.min.css";

const About = () => {
  return (
    <section className='max-container'>
      <h1 className='head-text'>
        Hello, je suis{" "}
        <span className='blue-gradient_text font-semibold drop-shadow'>
          {" "}
          Théo Fratia
        </span>{" "}
        👋
      </h1>

      <div className='mt-5 flex flex-col gap-3 text-slate-500'>
        <p>
          je suis un jeune diplomé d'un Mastère Expert en Développement Mobile & IoT de {getAge()} ans, je suis passionné par le développement mobile.<br />Je suis actuellement à la recherche d'une nouvelle aventure professionnelle pour mettre en pratique et approfondir mes compétences en développement mobile.
        </p>
      </div>

      <div className='py-10 flex flex-col'>
        <h3 className='subhead-text'>Mes Compétences</h3>

        <div className='mt-16 flex flex-wrap gap-12'>
          {/* Carte de competence */}
          {skills.map((skill) => (
            <a href={skill.url} target="_blank" rel="noopener noreferrer" className="block-container w-20 h-20" key={skill.name}>
              <div className='btn-back rounded-xl' />
              <div className='btn-front rounded-xl flex flex-col justify-center items-center p-4'>
                <img
                  src={skill.imageUrl}
                  alt={skill.name}
                  className='w-1/2 h-1/2 object-contain'
                />
                <p>{skill.name}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div className='py-10 flex flex-col'>
        <h3 className='subhead-text'>Langues</h3>
        <div className='mt-8 flex flex-wrap gap-4'>
          {languages.map((lang) => (
            <div className='flex items-center gap-3 bg-white px-6 py-3 rounded-xl shadow-md border border-slate-100 hover:shadow-lg transition-shadow duration-300' key={lang.name}>
              <span className='font-semibold text-slate-800'>{lang.name}</span>
              <span className='blue-gradient_text font-semibold text-sm bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-100'>{lang.level}</span>
            </div>
          ))}
        </div>
      </div>


      <div className='py-16'>
        <h2 className='subhead-text'>Mon parcours</h2>
        <h3 className='mt-20 subhead-text text-center'>Expérience profesionnelle</h3>

        <div className='mt-12 flex'>
          <VerticalTimeline>
            {experiences.map((experience) => (
              <VerticalTimelineElement
                key={experience.company_name}
                date={experience.date}
                iconStyle={{ background: experience.iconBg }}
                icon={
                  <div className='flex justify-center items-center w-full h-full'>
                    <img
                      src={experience.icon}
                      alt={experience.company_name}
                      className='w-[60%] h-[60%] object-contain'
                    />
                  </div>
                }
                contentStyle={{
                  borderBottom: "8px",
                  borderStyle: "solid",
                  borderBottomColor: experience.iconBg,
                  boxShadow: "none",
                }}
              >
                <div>
                  <h3 className='text-black text-xl font-poppins font-semibold'>
                    {experience.title}
                  </h3>
                  <p
                    className='text-black-500 font-medium text-base'
                    style={{ margin: 0 }}
                  >
                    {experience.company_name}
                  </p>
                </div>

                <ul className='my-5 list-disc ml-5 space-y-2'>
                  {experience.points.map((point, index) => (
                    <li
                      key={`experience-point-${index}`}
                      className='text-black-500/50 font-normal pl-1 text-sm'>
                      {point}
                    </li>
                  ))}
                </ul>
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </div>
      </div>


      <div className='py-16'>
        <h3 className='mt-20 subhead-text text-center'>Formations</h3>

        <div className='mt-12 flex'>
          <VerticalTimeline>
            {formations.map((formation) => (
              <VerticalTimelineElement
                key={formation.school_name}
                date={formation.date}
                iconStyle={{ background: formation.iconBg }}
                icon={
                  <div className='flex justify-center items-center w-full h-full'>
                    <img
                      src={formation.icon}
                      alt={formation.school_name}
                      className='w-[60%] h-[60%] object-contain'
                    />
                  </div>
                }
                contentStyle={{
                  borderBottom: "8px",
                  borderStyle: "solid",
                  borderBottomColor: formation.iconBg,
                  boxShadow: "none",
                }}>
                <div>
                  <h3 className='text-black text-xl font-poppins font-semibold'>
                    {formation.title}
                  </h3>
                  <p
                    className='text-black-500 font-medium text-base'
                    style={{ margin: 0 }}>
                    {formation.school_name}
                  </p>
                </div>

                {formation.points && (
                  <ul className='my-5 list-disc ml-5 space-y-2'>
                    {formation.points.map((point, index) => (
                      <li
                        key={`formation-point-${index}`}
                        className='text-black-500/50 font-normal pl-1 text-sm'>
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </div>
      </div>

      <div className='py-16'>
        <h3 className='mt-20 subhead-text text-center'>Centres D'intérêts</h3>

        <div className='mt-12 flex'>
          <VerticalTimeline>
            {interets.map((interet) => (
              <VerticalTimelineElement
                key={interet.company_name}
                date={interet.date}
                iconStyle={{ background: interet.iconBg }}
                icon={
                  <div className='flex justify-center items-center w-full h-full'>
                    <img
                      src={interet.icon}
                      alt={interet.company_name}
                      className='w-[60%] h-[60%] object-contain'
                    />
                  </div>
                }
                contentStyle={{
                  borderBottom: "8px",
                  borderStyle: "solid",
                  borderBottomColor: interet.iconBg,
                  boxShadow: "none",
                }}
              >
                <div>
                  <h3 className='text-black text-xl font-poppins font-semibold'>
                    {interet.title}
                  </h3>
                </div>

                <div>
                  <p
                    className='text-black font-small text-base'
                    style={{ marginTop: 20, fontWeight: 300 }}
                  >
                    {interet.presentation}
                  </p>
                </div>

                <ul className='my-3 list-disc ml-3 space-y-2'>
                  {interet.points.map((point, index) => (
                    <li
                      key={`experience-point-${index}`}
                      className='text-black-500/50 font-normal pl-1 text-sm'
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </div>
      </div>
    </section>
  );
};

export default About;

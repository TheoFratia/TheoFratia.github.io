import { Link } from "react-router-dom";

import { arrow } from "../assets/icons";
import { getAge } from "../utils/age";
import { useAnimatedLinks } from "../utils/viewTransition";
import { ContactButton, CvLink } from "./Contact";

export const STAGES = ["Qui suis-je ?", "Mon parcours", "Mes projets"];

const LinkCard = ({ text, to, label }) => {
  const { toTab } = useAnimatedLinks();
  return (
    <>
      <p className='font-medium text-[15px] leading-snug sm:text-2xl sm:leading-snug'>{text}</p>
      <Link
        to={to}
        onClick={toTab(to)}
        className='neo-brutalism-white mt-3 inline-flex items-center gap-3 rounded-lg px-4 py-2 text-sm font-semibold text-blue-500 sm:mt-6 sm:px-6 sm:py-3 sm:text-base'
      >
        {label}
        <img src={arrow} alt='' className='w-4 h-4 object-contain' />
      </Link>
    </>
  );
};

const HomeInfo = ({ stage, direction }) => (
  <div
    className='home-card neo-brutalism-blue flex min-h-[152px] sm:min-h-[230px] w-full flex-col justify-center overflow-hidden px-4 py-3 sm:px-9 sm:py-7 text-white'
    aria-live='polite'
  >
    {/* La clé relance l'animation d'entrée à chaque changement de texte */}
    <div key={stage} className='stage-text' style={{ "--direction": direction }}>
      {stage === 0 && (
        <>
          <h1 className='text-lg leading-snug sm:text-3xl'>
            Je m'appelle <span className='font-semibold'>Théo Fratia</span> 👋
          </h1>
          <p className='mt-1 text-[13px] leading-snug sm:mt-3 sm:text-lg'>
            Développeur mobile de {getAge()} ans, diplômé d'un Mastère Expert en
            Développement Mobile & IoT.
          </p>
          <p className='mt-1 text-[13px] font-bold leading-snug sm:mt-3 sm:text-lg'>
            Je recherche un emploi à Lyon.
          </p>
          <div className='home-actions mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] sm:mt-6 sm:gap-x-6 sm:text-base'>
            <ContactButton className='neo-brutalism-white rounded-lg px-3 py-2 font-semibold text-blue-500 sm:px-6 sm:py-3' />
            <CvLink className='py-2 font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white' />
          </div>
        </>
      )}
      {stage === 1 && (
        <LinkCard
          text='Venez découvrir mon parcours ainsi que mon profil.'
          to='/about'
          label='En savoir plus'
        />
      )}
      {stage === 2 && (
        <LinkCard
          text='Venez découvrir toutes mes réalisations !'
          to='/projects'
          label='Voir mes projets'
        />
      )}
    </div>
  </div>
);

export default HomeInfo;

import { Link } from "react-router-dom";

import { arrow } from "../assets/icons";
import { getAge } from "../utils/age";

const HomeInfo = ({ currentStage }) => {
  if (currentStage === 1)
    return (
      <h1 className='sm:text-xl sm:leading-snug text-center neo-brutalism-blue py-6 px-10 text-white mx-5 w-full max-w-3xl'>
        Je m'appelle
        <span className='font-semibold mx-2 text-white'>Théo Fratia</span>
        👋
        <br />
        J'ai {getAge()} ans et je suis diplomé d'un Mastère Expert en Développement Mobile &
        IoT <br />
        <strong>Actuellement en recherche d'un emploi en développement mobile.</strong>
      </h1>
    );

  if (currentStage === 2) {
    return (
      <div className='info-box'>
        <p className='font-medium sm:text-xl text-center'>
          Venez découvrir mon parcours ainsi que mon profil.
        </p>

        <Link to='/about' className='neo-brutalism-white neo-btn'>
          En savoir plus
          <img src={arrow} alt='arrow' className='w-4 h-4 object-contain' />
        </Link>
      </div>
    );
  }

  if (currentStage === 3) {
    return (
      <div className='info-box'>
        <p className='font-medium text-center sm:text-xl'>
          Venez découvrir toutes mes réalisations !
        </p>

        <Link to='/projects' className='neo-brutalism-white neo-btn'>
          Voir mes projets
          <img src={arrow} alt='arrow' className='w-4 h-4 object-contain' />
        </Link>
      </div>
    );
  }

  return null;
};

export default HomeInfo;

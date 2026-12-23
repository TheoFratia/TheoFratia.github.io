import { Link } from "react-router-dom";

const NotFound = () => (
  <section className='max-container'>
    <h1 className='head-text'>Page introuvable</h1>
    <p className='mt-4 text-lg text-slate-600'>
      Cette adresse ne correspond à aucune page du site.
    </p>
    <div className='mt-8 flex flex-wrap gap-6 font-semibold text-blue-500'>
      <Link to='/' className='hover:underline'>Aller à l'accueil</Link>
      <Link to='/projects' className='hover:underline'>Voir mes projets</Link>
    </div>
  </section>
);

export default NotFound;

import { contact } from "../constants/pages";
import { ContactDetails } from "./Contact";

const Footer = () => (
  <footer className='mx-auto max-w-5xl px-8 pb-10 sm:px-16'>
    <div className='rounded-2xl bg-white p-7 shadow-md ring-1 ring-slate-200/70 sm:p-9'>
      <h2 className='font-poppins text-2xl font-semibold'>
        Vous cherchez un développeur mobile ?
      </h2>
      <p className='mt-2 text-slate-600'>
        Je recherche un emploi à {contact.city}. Écrivez-moi pour en parler.
      </p>
      <ContactDetails />
    </div>
  </footer>
);

export default Footer;

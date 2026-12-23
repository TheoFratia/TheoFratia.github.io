import { useRef, useState } from "react";
import { createPortal } from "react-dom";

import { contact } from "../constants/pages";

const CV_NAME = `CV ${contact.name} - ${contact.job}.pdf`;
const primary =
  "inline-flex items-center justify-center rounded-lg bg-blue-500 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-[#1f63cc]";
const secondary =
  "inline-flex items-center justify-center rounded-lg bg-white px-5 py-2.5 font-semibold text-blue-500 ring-1 ring-blue-500/30 transition-colors hover:bg-blue-50";

export const CvLink = ({ className = secondary, children = "Télécharger mon CV" }) => (
  <a href={contact.cv} download={CV_NAME} className={className}>
    {children}
  </a>
);

const CopyEmail = () => {
  const [state, setState] = useState("Copier");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setState("Copié");
    } catch {
      setState("Copie impossible");
    }
    setTimeout(() => setState("Copier"), 2000);
  };
  return (
    <button type='button' onClick={copy} className='text-sm font-semibold text-blue-500 hover:underline' aria-live='polite'>
      {state}
    </button>
  );
};

/** Tous les moyens de me joindre : dans le pied de page et dans la fenêtre. */
export const ContactDetails = () => (
  <>
    <p className='mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1'>
      <span className='select-text break-all text-lg font-semibold'>{contact.email}</span>
      <CopyEmail />
    </p>
    <div className='mt-5 flex flex-wrap gap-3'>
      <a href={`mailto:${contact.email}`} className={primary}>
        Écrire un e-mail
      </a>
      <CvLink />
      <a href={contact.linkedin} target='_blank' rel='noopener noreferrer' className={secondary}>
        LinkedIn
      </a>
      <a href={contact.github} target='_blank' rel='noopener noreferrer' className={secondary}>
        GitHub
      </a>
    </div>
  </>
);

/** Bouton qui ouvre les coordonnées : marche même sans logiciel de courrier. */
export const ContactButton = ({ className = primary }) => {
  const dialog = useRef(null);
  return (
    <>
      <button type='button' onClick={() => dialog.current.showModal()} className={className}>
        Me contacter
      </button>
      {/* Pas de document pendant le pré-rendu */}
      {!import.meta.env.SSR && createPortal(
        <dialog
          ref={dialog}
          className='contact-dialog'
          aria-labelledby='contact-title'
          onClick={(e) => e.target === dialog.current && dialog.current.close()}
        >
          <div className='relative p-7 sm:p-9'>
            <h2 id='contact-title' className='pr-10 font-poppins text-2xl font-semibold'>
              Me contacter
            </h2>
            <p className='mt-2 text-slate-600'>
              {contact.job} à {contact.city}, je recherche un emploi.
            </p>
            <ContactDetails />
            <button
              type='button'
              aria-label='Fermer'
              onClick={() => dialog.current.close()}
              className='absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-lg text-slate-500 hover:bg-slate-100'
            >
              ✕
            </button>
          </div>
        </dialog>,
        document.body
      )}
    </>
  );
};

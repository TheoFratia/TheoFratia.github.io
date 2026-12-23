import useLiquid from "../hooks/useLiquid";
import { STAGES } from "./HomeInfo";

const Chevron = ({ flip }) => (
  <svg viewBox='0 0 24 24' className={`h-5 w-5 ${flip ? "rotate-180" : ""}`} fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
    <path d='M9 5l7 7-7 7' />
  </svg>
);

const arrowClass =
  "turn-arrow hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-blue-500 shadow-md transition hover:scale-110 active:scale-95";

const tabClass =
  "stage-tab whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold sm:px-4 sm:text-sm";

// Montre les trois textes disponibles et permet d'y aller sans glisser
export const TurnControls = ({ stage, goBy, goTo }) => {
  const { barRef, colorRef } = useLiquid(stage);

  return (
    <div className='flex items-center justify-center gap-2 sm:justify-between'>
      <button type='button' className={arrowClass} onClick={() => goBy(-1)} aria-label='Texte précédent'>
        <Chevron flip />
      </button>
      <div
        ref={barRef}
        className='relative flex gap-0.5 rounded-full bg-white p-1 text-black-500 shadow-md sm:gap-1'
      >
        {STAGES.map((label, i) => (
          <button
            key={label}
            type='button'
            onClick={() => goTo(i)}
            aria-current={i === stage}
            className={`${tabClass} transition-colors hover:text-blue-500`}
          >
            {label}
          </button>
        ))}
        <div
          ref={colorRef}
          hidden // jusqu'à ce que useLiquid la découpe
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 flex gap-0.5 bg-blue-500 p-1 text-white sm:gap-1 [&[hidden]]:hidden'
        >
          {STAGES.map((label) => (
            <span key={label} className={tabClass}>
              {label}
            </span>
          ))}
        </div>
      </div>
      <button type='button' className={arrowClass} onClick={() => goBy(1)} aria-label='Texte suivant'>
        <Chevron />
      </button>
    </div>
  );
};

const Hint = ({ text, children }) => (
  <p className='turn-hint flex items-center gap-3 whitespace-nowrap rounded-full bg-white px-4 py-2 text-xs sm:px-5 sm:py-2.5 sm:text-sm font-semibold text-black-500 shadow-lg'>
    <svg viewBox='0 0 24 24' className='h-5 w-5 text-blue-500' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
      {children}
    </svg>
    {text}
  </p>
);

export const TurnHint = () => (
  <Hint text='Faites-moi tourner pour lire la suite'>
    <path d='M8 7l-5 5 5 5M16 7l5 5-5 5M3 12h18' />
  </Hint>
);

export const TapHint = () => (
  <Hint text='Touchez-moi pour un salto'>
    <path d='M20 12a8 8 0 1 1-2.5-5.8M20 3v4.5h-4.5' />
  </Hint>
);

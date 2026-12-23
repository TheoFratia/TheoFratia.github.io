import { useState } from "react";

const posters = import.meta.glob("../assets/videos/*.webp", {
  eager: true,
  import: "default",
});

// YouTube n'est contacté qu'au clic : la page reste légère, sans cookie tiers
const ProjectVideo = ({ slug, youtube, title }) => {
  const [playing, setPlaying] = useState(false);

  return (
    <div className='mx-auto aspect-[9/16] w-full max-w-xs overflow-hidden rounded-2xl bg-black-500 shadow-md'>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
          referrerPolicy='strict-origin-when-cross-origin'
          allowFullScreen
          className='h-full w-full border-0'
        />
      ) : (
        <button
          type='button'
          onClick={() => setPlaying(true)}
          aria-label={`Lire la vidéo : ${title}`}
          className='group relative block h-full w-full focus-visible:-outline-offset-4'
        >
          <img src={posters[`../assets/videos/${slug}.webp`]} alt='' className='h-full w-full object-cover' />
          <span className='absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-blue-500 shadow-lg transition group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white'>
            <svg viewBox='0 0 24 24' className='ml-1 h-8 w-8' fill='currentColor' aria-hidden='true'>
              <path d='M7 4.5v15l12.5-7.5z' />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
};

export default ProjectVideo;

import { useRef } from "react";

import useCarousel from "../hooks/useCarousel";
import Carousel, { Arrow, ProjectImage } from "./Carousel";

const Gallery = ({ images, name }) => {
  const carousel = useCarousel(images.length);
  const dialog = useRef(null);
  const several = images.length > 1;
  const current = images[carousel.index];

  const onKeyDown = (e) => {
    if (!several) return;
    if (e.key === "ArrowRight") carousel.move(1);
    else if (e.key === "ArrowLeft") carousel.move(-1);
    else return;
    e.preventDefault();
  };

  return (
    <div onKeyDown={onKeyDown}>
      <Carousel
        carousel={carousel}
        images={images}
        label={`Images du projet ${name}`}
        dots={false}
        style={{ viewTransitionName: "project-cover" }}
        className='aspect-[16/9] rounded-2xl shadow-md ring-1 ring-slate-200/70'
        renderSlide={(image) => (
          <button
            type='button'
            onClick={() => dialog.current.showModal()}
            className='block h-full w-full cursor-zoom-in focus-visible:-outline-offset-4'
          >
            <ProjectImage image={image} alt={`${image.caption} (agrandir)`} />
          </button>
        )}
      />

      <p className='mt-3 flex justify-between gap-6 text-slate-600' aria-live='polite'>
        {current.caption}
        {several && (
          <span className='shrink-0 text-slate-500'>
            {carousel.index + 1} / {images.length}
          </span>
        )}
      </p>

      {several && (
        <div className='mt-3 flex gap-3 overflow-x-auto p-1'>
          {images.map((image, i) => (
            <button
              key={image.url}
              type='button'
              onClick={() => carousel.goTo(i)}
              aria-label={`Afficher : ${image.caption}`}
              aria-current={i === carousel.index}
              className={`aspect-[16/9] w-28 shrink-0 overflow-hidden rounded-xl transition ${
                i === carousel.index ? "ring-2 ring-blue-500" : "opacity-70 ring-1 ring-slate-200 hover:opacity-100"
              }`}
            >
              <ProjectImage image={image} small />
            </button>
          ))}
        </div>
      )}

      <dialog ref={dialog} className='lightbox' aria-label={name} onClick={() => dialog.current.close()}>
        <img src={current.url} alt={current.caption} />
        <button type='button' aria-label='Fermer' className='absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl text-black-500'>
          ✕
        </button>
        {several &&
          [-1, 1].map((delta) => (
            <Arrow
              key={delta}
              delta={delta}
              onClick={(e) => {
                e.stopPropagation();
                carousel.move(delta);
              }}
            />
          ))}
      </dialog>
    </div>
  );
};

export default Gallery;

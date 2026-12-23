// Une image opaque remplit tout le cadre ; une image à fond transparent est
// affichée en entier, sur le dégradé
export const ProjectImage = ({ image, alt = "", zoom, small }) => (
  <span className={`block h-full w-full ${image.transparent ? `project-cover ${small ? "p-1.5" : "p-[4%]"}` : "bg-slate-100"}`}>
    <img
      src={image.url}
      alt={alt}
      loading='lazy'
      draggable={false}
      className={`h-full w-full ${image.transparent ? "object-contain drop-shadow-lg" : "object-cover object-top"} ${
        zoom ? "transition-transform duration-500 ease-out group-hover:scale-105" : ""
      }`}
    />
  </span>
);

export const Arrow = ({ delta, onClick, className = "" }) => (
  <button
    type='button'
    aria-label={delta < 0 ? "Image précédente" : "Image suivante"}
    onClick={onClick}
    className={`absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-blue-500 shadow-md transition-colors hover:bg-blue-500 hover:text-white ${
      delta < 0 ? "left-3" : "right-3"
    } ${className}`}
  >
    <svg viewBox='0 0 24 24' className='h-5 w-5' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
      <path d={delta < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  </button>
);

// `renderSlide` reçoit chaque image et renvoie son contenu (lien, bouton...)
const Carousel = ({ carousel, images, label, renderSlide, dots = true, className = "" }) => (
  <div role='group' aria-roledescription='carrousel' aria-label={label} className={`relative overflow-hidden ${className}`}>
    <div {...carousel.trackProps} className='carousel-track flex h-full snap-x snap-mandatory overflow-x-auto'>
      {images.map((image, i) => (
        <div key={image.url} className='h-full w-full shrink-0 snap-center snap-always overflow-hidden' inert={i === carousel.index ? undefined : ""}>
          {renderSlide(image, i)}
        </div>
      ))}
    </div>

    {images.length > 1 && (
      <>
        <Arrow delta={-1} onClick={() => carousel.move(-1)} />
        <Arrow delta={1} onClick={() => carousel.move(1)} />
        {dots && <div className='pointer-events-none absolute inset-x-0 bottom-3 flex justify-center' aria-hidden='true'>
          <span className='flex gap-1.5 rounded-full bg-black-500/60 px-2.5 py-1.5'>
            {images.map(({ url }, i) => (
              <span
                key={url}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === carousel.index ? "w-4 bg-white" : "w-1.5 bg-white/50"}`}
              />
            ))}
          </span>
        </div>}
      </>
    )}
  </div>
);

export default Carousel;

const files = import.meta.glob("../assets/projects/*/*.webp", {
  eager: true,
  import: "default",
});

// La légende et la transparence viennent de constants/projects.js
export const getProjectImages = ({ slug, images }) =>
  images.map((image, i) => ({
    ...image,
    url: files[`../assets/projects/${slug}/${i + 1}.webp`],
  }));

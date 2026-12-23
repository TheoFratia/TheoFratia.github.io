/** Balises et fichiers lus par Google et par les réseaux sociaux. */
import { contact, getPage, ROUTES, SITE } from "../src/constants/pages.js";

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// GitHub Pages sert chaque page comme un dossier : adresse finale avec « / »
const urlOf = (path) => `${SITE}${path === "/" ? "/" : `${path}/`}`;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: contact.name,
  jobTitle: contact.job,
  url: `${SITE}/`,
  address: { "@type": "PostalAddress", addressLocality: contact.city, addressCountry: "FR" },
  sameAs: [contact.linkedin, contact.github],
};

export const headTags = (path) => {
  const { title, description, image } = getPage(path);
  const [t, d] = [escape(title), escape(description)];
  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    ...(ROUTES.includes(path)
      ? [`<link rel="canonical" href="${urlOf(path)}" />`, `<meta property="og:url" content="${urlOf(path)}" />`]
      : ['<meta name="robots" content="noindex" />']),
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="fr_FR" />',
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:image" content="${SITE}${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    ...(path === "/" ? [`<script type="application/ld+json">${JSON.stringify(person)}</script>`] : []),
  ].join("\n    ");
};

export const sitemap = () =>
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((path) => `  <url><loc>${urlOf(path)}</loc></url>`).join("\n")}
</urlset>
`;

export const robots = () => `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`;

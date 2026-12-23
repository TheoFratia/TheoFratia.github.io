// Ouvre le site compilé (dist) dans un navigateur et échoue à la moindre erreur.
import { chromium } from "playwright";
import { preview } from "vite";

import { projects } from "../src/constants/projects.js";
import { getAge } from "../src/utils/age.js";

// Ici la 3D est calculée par le processeur : ces passages se font un par un,
// avant les autres, dans une petite fenêtre
const SCENES = [
  // La consigne n'apparaît qu'une fois l'avatar 3D chargé ; le texte de
  // l'étape suivante, qu'une fois l'avatar réellement tourné
  {
    path: "/",
    text: "Faites-moi tourner",
    key: "ArrowRight",
    textAfterKey: "mon parcours ainsi que mon profil",
  },
  // Changer de texte pendant le chargement ne doit pas empêcher la 3D d'arriver
  { path: "/", earlyKey: "ArrowRight", text: "Touchez-moi pour un salto" },
];

const PAGES = [
  { path: "/about", text: `${getAge()} ans` },
  { path: "/projects", text: `${projects.length} projets` },
  { path: "/projects?techno=Node.js", text: "avec Node.js" },
  ...projects.map(({ slug, description }) => ({
    path: `/projects/${slug}`,
    text: description,
  })),
];

// "mpa" : comme GitHub Pages, renvoie une 404 si la page n'a pas de fichier
const server = await preview({ appType: "mpa", preview: { port: 4173, strictPort: true } });
const origin = "http://localhost:4173";
// GitHub Pages redirige /about vers /about/, ce serveur non : on ouvre
// directement l'adresse finale
const urlOf = (path) => origin + path.replace(/^([^?]*[^/?])(?=\?|$)/, "$1/");
const browser = await chromium.launch({
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});

const checkPage = async ({ path, text, key, textAfterKey, earlyKey }, viewport) => {
  const errors = [];
  const page = await browser.newPage(viewport ? { viewport } : {});
  page.on("pageerror", (e) => errors.push(`exception : ${e.message}`));
  page.on("console", (m) => {
    // Une panne d'un service externe (polices...) ne doit pas bloquer
    const url = m.location().url;
    if (m.type() === "error" && (!url || url.startsWith(origin)))
      errors.push(`console : ${m.text()}`);
  });
  page.on("response", (r) => {
    if (r.url().startsWith(origin) && r.status() >= 400)
      errors.push(`fichier introuvable : ${r.url()}`);
  });

  try {
    await page.goto(urlOf(path), { waitUntil: "load" });
    const waitForText = (expected) =>
      page.waitForFunction(
        (t) => {
          const root = document.getElementById("root");
          return root.innerText.trim() && root.innerText.includes(t);
        },
        expected,
        { timeout: 60_000 }
      );
    if (earlyKey) {
      await page.waitForSelector(".home-card"); // la page écoute le clavier
      await page.keyboard.press(earlyKey);
    }
    await waitForText(text);
    if (key) {
      await page.keyboard.press(key);
      await waitForText(textAfterKey);
    }
    await page.waitForTimeout(1000);
    const broken = await page.$$eval("img", (imgs) =>
      imgs.filter((i) => i.complete && !i.naturalWidth).map((i) => i.src)
    );
    errors.push(...broken.map((src) => `image cassée : ${src}`));
  } catch (e) {
    errors.push(e.message);
  }

  const pressed = key ?? earlyKey;
  console.log(`${errors.length ? "✗" : "✓"} ${path}${pressed ? ` (touche ${pressed}${earlyKey ? " pendant le chargement" : ""})` : ""}`);
  errors.forEach((e) => console.error(`    ${e}`));
  await page.close();
  return errors.length;
};

// Sans JavaScript, comme le lisent certains robots : le contenu de chaque page
// doit déjà être dans son fichier HTML
const checkStaticPages = async () => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  const pages = [{ path: "/", text: "Je recherche un emploi" }, ...PAGES].filter(
    ({ path }) => !path.includes("?")
  );
  let missing = 0;
  for (const { path, text } of pages) {
    await page.goto(urlOf(path), { waitUntil: "domcontentloaded" });
    if ((await page.innerText("#root")).includes(text)) continue;
    missing++;
    console.error(`✗ ${path} : contenu absent sans JavaScript`);
  }
  if (!missing) console.log(`✓ ${pages.length} pages lisibles sans JavaScript`);
  await context.close();
  return missing;
};

const results = [];
for (const scene of SCENES)
  results.push(await checkPage(scene, { width: 640, height: 400 }));

const queue = [...PAGES];
const worker = async () => {
  while (queue.length) results.push(await checkPage(queue.shift()));
};
await Promise.all(Array.from({ length: 4 }, worker));
results.push(await checkStaticPages());
await browser.close();
server.httpServer.close();
process.exit(results.some(Boolean) ? 1 : 0);

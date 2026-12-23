// Ouvre le site compilé (dist) dans un navigateur et échoue à la moindre erreur.
import { chromium } from "playwright";
import { preview } from "vite";

import { projects } from "../src/constants/projects.js";
import { getAge } from "../src/utils/age.js";

const PAGES = [
  // La consigne n'apparaît qu'une fois l'avatar 3D chargé ; le texte de
  // l'étape suivante, qu'une fois l'avatar réellement tourné
  {
    path: "/",
    text: "Faites-moi tourner",
    key: "ArrowRight",
    textAfterKey: "mon parcours ainsi que mon profil",
  },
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
const browser = await chromium.launch({
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});

const checkPage = async ({ path, text, key, textAfterKey }) => {
  const errors = [];
  const page = await browser.newPage();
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
    await page.goto(origin + path, { waitUntil: "load" });
    const waitForText = (expected) =>
      page.waitForFunction(
        (t) => {
          const root = document.getElementById("root");
          return root.innerText.trim() && root.innerText.includes(t);
        },
        expected,
        { timeout: 60_000 }
      );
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

  console.log(`${errors.length ? "✗" : "✓"} ${path}`);
  errors.forEach((e) => console.error(`    ${e}`));
  await page.close();
  return errors.length;
};

// Quelques pages à la fois, pour ne pas ralentir l'affichage de la 3D
const queue = [...PAGES];
const results = [];
const worker = async () => {
  while (queue.length) results.push(await checkPage(queue.shift()));
};
await Promise.all(Array.from({ length: 4 }, worker));
await browser.close();
server.httpServer.close();
process.exit(results.some(Boolean) ? 1 : 0);

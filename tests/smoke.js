// Ouvre le site compilé (dist) dans un navigateur et échoue à la moindre erreur.
import { chromium } from "playwright";
import { preview } from "vite";

import { getAge } from "../src/utils/age.js";

const PAGES = [
  // Ce texte n'apparaît qu'une fois l'avatar 3D chargé et animé
  { path: "/", text: "Venez découvrir toutes mes réalisations" },
  { path: "/about", text: `${getAge()} ans` },
  { path: "/projects", text: "" },
];

const server = await preview({ preview: { port: 4173, strictPort: true } });
const origin = "http://localhost:4173";
const browser = await chromium.launch({
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});

const checkPage = async ({ path, text }) => {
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
    // Le serveur de preview renvoie index.html pour un fichier manquant
    const missing =
      r.request().resourceType() !== "document" &&
      r.headers()["content-type"]?.includes("text/html");
    if (r.url().startsWith(origin) && (r.status() >= 400 || missing))
      errors.push(`fichier introuvable : ${r.url()}`);
  });

  try {
    await page.goto(origin + path, { waitUntil: "load" });
    await page.waitForFunction(
      (t) => {
        const root = document.getElementById("root");
        return root.innerText.trim() && root.innerText.includes(t);
      },
      text,
      { timeout: 60_000 }
    );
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
  return errors.length;
};

const results = await Promise.all(PAGES.map(checkPage));
await browser.close();
server.httpServer.close();
process.exit(results.some(Boolean) ? 1 : 0);

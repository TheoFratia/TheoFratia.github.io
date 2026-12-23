import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { CATEGORIES, projects, projectsUsing } from "../src/constants/projects.js";

// Un fichier WebP étendu (VP8X) signale sa transparence dans son 21e octet
const isTransparent = (file) => {
  const data = readFileSync(file);
  const format = data.toString("latin1", 12, 16);
  if (format === "VP8X") return Boolean(data[20] & 0x10);
  return format === "VP8L" && Boolean(data[24] & 0x10);
};

test("chaque projet a une adresse unique et une catégorie", () => {
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
  for (const { slug, category } of projects) {
    assert.match(slug, /^[a-z0-9-]+$/);
    assert.ok(CATEGORIES.includes(category), slug);
  }
});

test("chaque image est décrite, avec la bonne transparence", () => {
  for (const { slug, images } of projects) {
    const dir = `src/assets/projects/${slug}`;
    assert.deepEqual(
      readdirSync(dir).filter((f) => f.endsWith(".webp")).sort(),
      images.map((_, i) => `${i + 1}.webp`).sort(),
      slug
    );
    images.forEach(({ caption, transparent = false }, i) => {
      assert.ok(caption, `${slug} ${i + 1}`);
      assert.equal(isTransparent(`${dir}/${i + 1}.webp`), transparent, `${slug} ${i + 1}`);
    });
  }
});

test("chaque vidéo a son image d'aperçu", () => {
  for (const { slug, video } of projects)
    if (video) assert.ok(existsSync(`src/assets/videos/${slug}.webp`), slug);
});

test("chaque compétence renvoie vers au moins un projet", () => {
  const source = readFileSync("src/constants/index.js", "utf8");
  const skills = source.slice(source.indexOf("skills"), source.indexOf("experiences"));
  const names = [...skills.matchAll(/name: "(.+)"/g)].map((m) => m[1]);
  assert.ok(names.length > 10);
  for (const name of names) assert.ok(projectsUsing(name).length, name);
});

test("Git et GitHub ne sont pas attribués aux projets App Inventor", () => {
  const made = projects.filter((p) => p.technologies.includes("MIT APP INVENTOR"));
  assert.equal(made.length, 2);
  for (const { technologies } of made) assert.deepEqual(technologies, ["MIT APP INVENTOR"]);
  assert.equal(projectsUsing("Git").length, projects.length - made.length);
});

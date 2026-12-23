import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { headTags, sitemap } from "../scripts/seo.js";
import { contact, getPage, ROUTES } from "../src/constants/pages.js";
import { projects } from "../src/constants/projects.js";

test("chaque page a son titre, une description courte et une image d'aperçu", () => {
  const titles = ROUTES.map((path) => getPage(path).title);
  assert.equal(new Set(titles).size, ROUTES.length);
  for (const path of ROUTES) {
    const { title, description, image } = getPage(path);
    assert.ok(!title.includes("introuvable"), path);
    assert.ok(description.length >= 50 && description.length <= 160, `${path} : ${description.length}`);
    assert.ok(existsSync(`public${image}`), image);
  }
});

test("une adresse finissant par « / » garde le titre de sa page", () => {
  assert.equal(getPage("/about/").title, getPage("/about").title);
  assert.equal(getPage("/projects/armada/").title, getPage("/projects/armada").title);
});

test("une page inconnue n'est pas proposée aux moteurs de recherche", () => {
  assert.match(headTags("/404"), /noindex/);
  assert.doesNotMatch(headTags("/about"), /noindex/);
  assert.equal(sitemap().match(/<loc>/g).length, ROUTES.length);
});

test("le CV proposé au téléchargement est bien un PDF", () => {
  assert.equal(readFileSync(`public${contact.cv}`).subarray(0, 5).toString(), "%PDF-");
});

test("un projet n'est jamais à la fois phare et premier projet", () => {
  assert.ok(!projects.some((p) => p.featured && p.early));
});

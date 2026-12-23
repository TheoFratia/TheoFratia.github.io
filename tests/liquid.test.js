import assert from "node:assert/strict";
import { test } from "node:test";

import { createLiquid } from "../src/utils/liquid.js";

const room = 440;
const LEFT = { left: 6, top: 6, width: 110, height: 40, room };
const RIGHT = { left: 290, top: 6, width: 144, height: 40, room };

const flow = (liquid, seconds, onFrame = () => {}, fps = 60) => {
  for (let i = 0; i < seconds * fps; i++) {
    if (!liquid.update(1 / fps)) return i / fps;
    onFrame(liquid.profile());
  }
  return Infinity;
};
const ends = (points) => [points[0].x - points[0].r, points.at(-1).x + points.at(-1).r];
const near = (a, b, margin) => assert.ok(Math.abs(a - b) < margin, `${a} au lieu de ${b}`);

test("au repos, la goutte épouse exactement l'onglet", () => {
  const liquid = createLiquid();
  liquid.moveTo(LEFT);
  const [left, right] = ends(liquid.profile());
  near(left, 6, 0.01);
  near(right, 116, 0.01);
  liquid.profile().forEach(({ r }) => near(r, 20, 0.01));
});

test("elle s'étire en s'amincissant, sans sortir du menu, puis se repose", () => {
  const liquid = createLiquid();
  liquid.moveTo(LEFT);
  liquid.moveTo(RIGHT);
  let longest = 0;
  let thinnest = Infinity;
  const time = flow(liquid, 3, (points) => {
    const [left, right] = ends(points);
    assert.ok(left >= 0 && right <= room, `${left} à ${right}`);
    points.forEach(({ x, y, r }, i) => {
      assert.ok(Math.abs(y) + r <= 26, `hauteur ${Math.abs(y) + r}`);
      if (i) assert.ok(x > points[i - 1].x, "les perles se croisent");
    });
    longest = Math.max(longest, right - left);
    thinnest = Math.min(thinnest, ...points.map(({ r }) => r));
  });
  assert.ok(longest > 200, `longueur ${longest}`);
  assert.ok(thinnest < 14, `épaisseur ${thinnest}`);
  assert.ok(time > 0.5 && time < 1.8, `durée ${time}`);
  near(ends(liquid.profile())[1], 434, 0.01);
});

test("changer d'avis en route ne la fait pas sauter", () => {
  const liquid = createLiquid();
  liquid.moveTo(LEFT);
  liquid.moveTo(RIGHT);
  flow(liquid, 0.12);
  const before = ends(liquid.profile());
  liquid.moveTo(LEFT);
  ends(liquid.profile()).forEach((x, i) => near(x, before[i], 0.01));
  assert.ok(flow(liquid, 3) < 2);
  assert.match(liquid.outline(), /^M[\d. -]+C[^N]+Z$/);
});

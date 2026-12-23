import assert from "node:assert/strict";
import { test } from "node:test";

import { createBody } from "../src/models/body.js";

const run = (body, seconds, fps = 60) => {
  let highest = 0;
  for (let i = 0; i < seconds * fps; i++) {
    body.update(1 / fps);
    highest = Math.max(highest, body.height);
  }
  return highest;
};

test("un saut décolle, atterrit et revient au repos", () => {
  const body = createBody();
  const events = [];
  body.onTakeOff = (kind) => events.push(`décolle ${kind}`);
  body.onLand = (kind) => events.push(`atterrit ${kind}`);
  body.jump("flip");
  const highest = run(body, 3);
  assert.deepEqual(events, ["décolle flip", "atterrit flip"]);
  assert.ok(highest > 0.5 && highest < 0.7, `hauteur ${highest}`);
  assert.equal(body.height, 0);
  assert.ok(Math.abs(body.crouch) < 0.001 && Math.abs(body.dip) < 0.001);
});

test("le saut est le même à 30 et à 120 images par seconde", () => {
  const heights = [30, 120].map((fps) => {
    const body = createBody();
    body.jump("flip");
    return run(body, 2, fps);
  });
  assert.ok(Math.abs(heights[0] - heights[1]) < 0.02, heights.join(" / "));
});

test("la durée annoncée au décollage est la vraie durée en l'air", () => {
  const body = createBody();
  let expected, actual;
  body.onTakeOff = () => (expected = body.duration);
  body.onLand = () => (actual = body.airTime);
  body.jump("flip");
  run(body, 2);
  assert.ok(Math.abs(expected - actual) < 0.02, `${expected} / ${actual}`);
});

test("des demandes en rafale ne donnent qu'un seul saut", () => {
  const body = createBody();
  let jumps = 0;
  body.onTakeOff = () => jumps++;
  for (let i = 0; i < 10; i++) {
    body.jump("flip");
    run(body, 0.05);
  }
  run(body, 3);
  assert.equal(jumps, 1);
  assert.equal(body.airborne, false);
});

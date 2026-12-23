import assert from "node:assert/strict";
import { test } from "node:test";

import { createBalance } from "../src/models/balance.js";

const run = (balance, seconds, speed, grounded, fps = 60) => {
  for (let i = 0; i < seconds * fps; i++) balance.update(1 / fps, speed, grounded);
};

test("il chancelle en tournant, puis a le tournis, puis se reprend", () => {
  const balance = createBalance();
  run(balance, 1, 1);
  assert.ok(balance.loss > 0.8 && balance.dizzy < 0.2);
  run(balance, 0.8, 0);
  assert.ok(balance.dizzy > 0.8 && balance.loss < 0.1, `tournis ${balance.dizzy}`);
  run(balance, 2.5, 0);
  assert.equal(balance.charge, 0);
  assert.equal(balance.active, false);
});

test("un petit mouvement ne donne pas le tournis", () => {
  const balance = createBalance();
  run(balance, 2, 0.2);
  run(balance, 0.1, 0.5);
  run(balance, 0.3, 0);
  assert.ok(balance.dizzy < 0.05, `tournis ${balance.dizzy}`);
});

test("en l'air, il ne chancelle pas", () => {
  const balance = createBalance();
  run(balance, 1, 1, false);
  assert.equal(balance.active, false);
});

test("même tournis à 30 et à 120 images par seconde", () => {
  const [slow, fast] = [30, 120].map((fps) => {
    const balance = createBalance();
    run(balance, 1, 1, true, fps);
    run(balance, 1, 0, true, fps);
    return balance.dizzy;
  });
  assert.ok(Math.abs(slow - fast) < 0.05, `${slow} / ${fast}`);
});

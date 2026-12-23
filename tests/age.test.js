import assert from "node:assert/strict";
import { test } from "node:test";

import { getAge } from "../src/utils/age.js";

test("l'âge change le jour de l'anniversaire", () => {
  assert.equal(getAge(new Date(2026, 10, 21)), 23);
  assert.equal(getAge(new Date(2026, 10, 22)), 24);
  assert.equal(getAge(new Date(2027, 0, 1)), 24);
  assert.equal(getAge(new Date(2027, 10, 22)), 25);
});

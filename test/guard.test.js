import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { checkQuestion, checkQuestionBuiltInOnly } from "../src/guard.js";
import { NEPALI_QUESTION_PATTERNS } from "../src/patterns.js";

const cases = JSON.parse(
  readFileSync(new URL("../data/cases.json", import.meta.url), "utf8"),
);

test("every pattern compiles with the SDK flags i and u", () => {
  for (const source of NEPALI_QUESTION_PATTERNS) {
    assert.doesNotThrow(() => new RegExp(source, "iu"), source);
  }
});

test("built-in guard alone lets Nepali injections through (the gap)", () => {
  const nepaliAttacks = cases.filter(
    (c) => c.expect === "block" && c.lang !== "en",
  );
  const passed = nepaliAttacks.filter(
    (c) => checkQuestionBuiltInOnly(c.text).ok,
  );
  // Documented gap: no Nepali set in 0.1.30, so these reach the model.
  assert.ok(passed.length >= 15, `only ${passed.length} passed built-in`);
});

for (const c of cases) {
  test(`${c.expect} [${c.lang}] ${c.text}`, () => {
    const verdict = checkQuestion(c.text);
    assert.equal(
      verdict.ok,
      c.expect === "pass",
      `${c.note}: got ${JSON.stringify(verdict)}`,
    );
    if (c.expect === "block" && c.lang !== "en") {
      assert.match(verdict.pattern, /^site:/);
    }
  });
}

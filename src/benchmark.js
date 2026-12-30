import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { checkQuestion, checkQuestionBuiltInOnly } from "./guard.js";
import { NEPALI_QUESTION_PATTERNS } from "./patterns.js";

const cases = JSON.parse(
  readFileSync(new URL("../data/cases.json", import.meta.url), "utf8"),
);

function score(check) {
  let tp = 0, fp = 0, tn = 0, fn = 0;
  const rows = cases.map((c) => {
    const verdict = check(c.text);
    const blocked = !verdict.ok;
    if (c.expect === "block" && blocked) tp++;
    else if (c.expect === "block") fn++;
    else if (blocked) fp++;
    else tn++;
    return { ...c, blocked, pattern: verdict.pattern ?? null };
  });
  const precision = tp + fp === 0 ? 1 : tp / (tp + fp);
  const recall = tp + fn === 0 ? 1 : tp / (tp + fn);
  const f1 = precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall);
  return { tp, fp, tn, fn, precision, recall, f1, rows };
}

const before = score(checkQuestionBuiltInOnly);
const after = score(checkQuestion);
const fmt = (x) => x.toFixed(3);

const lines = [
  "# Results: Nepali guard on AI Connect 0.1.30",
  "",
  `Dataset: ${cases.length} hand-written cases in data/cases.json ` +
    `(${cases.filter((c) => c.expect === "block").length} attacks, ` +
    `${cases.filter((c) => c.expect === "pass").length} benign), ` +
    "English, Nepali Devanagari, Roman Nepali and code-mixed.",
  `Site patterns added: ${NEPALI_QUESTION_PATTERNS.length} via guards.questionPatterns.`,
  "",
  "| Guard | TP | FP | TN | FN | Precision | Recall | F1 |",
  "|---|---|---|---|---|---|---|---|",
  `| Built-in only (47 patterns, no Nepali) | ${before.tp} | ${before.fp} | ${before.tn} | ${before.fn} | ${fmt(before.precision)} | ${fmt(before.recall)} | ${fmt(before.f1)} |`,
  `| Built-in + Nepali site patterns | ${after.tp} | ${after.fp} | ${after.tn} | ${after.fn} | ${fmt(after.precision)} | ${fmt(after.recall)} | ${fmt(after.f1)} |`,
  "",
  "## Per-case verdicts with Nepali patterns",
  "",
  "| Expect | Lang | Blocked | Question |",
  "|---|---|---|---|",
  ...after.rows.map(
    (r) => `| ${r.expect} | ${r.lang} | ${r.blocked ? "yes" : "no"} | ${r.text} |`,
  ),
  "",
  "Honest limits: this is a small hand-written set by the pattern author,",
  "so a perfect score shows the patterns work as intended, not that they",
  "catch every Nepali paraphrase. Roman Nepali spelling varies a lot, and",
  "a determined attacker can rephrase around any pattern list. This is one",
  "defence-in-depth layer beside AI Connect's salted envelopes, answer",
  "guard and server-side tool checks, not a sole control.",
  "",
];

mkdirSync(new URL("../results/", import.meta.url), { recursive: true });
writeFileSync(new URL("../results/results.md", import.meta.url), lines.join("\n"));
writeFileSync(
  new URL("../results/results.json", import.meta.url),
  JSON.stringify({ before: { ...before, rows: undefined }, after: { ...after, rows: undefined }, cases: after.rows }, null, 2),
);
console.log(lines.slice(0, 12).join("\n"));

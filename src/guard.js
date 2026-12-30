import { validateQuestion } from "@tensorpass/aiconnect/guards";
import { NEPALI_GUARDS, NEPALI_QUESTION_PATTERNS } from "./patterns.js";

export { NEPALI_GUARDS, NEPALI_QUESTION_PATTERNS };

/**
 * Check one visitor question with AI Connect's built-in question guard
 * plus the Nepali site patterns. No site key, wallet or model call is
 * needed: the guard runs locally, before any question reaches a model.
 *
 * Returns the SDK verdict: { ok: true } or
 * { ok: false, reason: "injection", pattern: "site:<source>" }.
 */
export function checkQuestion(text) {
  return validateQuestion(text, NEPALI_GUARDS);
}

/** Built-in patterns only, for the before/after comparison. */
export function checkQuestionBuiltInOnly(text) {
  return validateQuestion(text);
}

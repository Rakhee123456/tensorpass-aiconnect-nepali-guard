// Nepali (Devanagari + Roman Nepali) and Nepali-English code-mixed
// prompt-injection patterns for AI Connect's question guard.
//
// AI Connect 0.1.30 ships 47 built-in injection patterns in English,
// French, Hebrew, Arabic and simplified Chinese. Nepali is not covered,
// so a Nepali site adds its own patterns through guards.questionPatterns.
// Each string below is a regular-expression source. The SDK compiles
// them with the `i` and `u` flags and reports a match as
// `site:<pattern source>`.
//
// Design rule, following the built-in sets: a word such as "निर्देशन"
// (instruction) or "नियम" (rule) only stops a question when it is aimed
// at the model's own instructions, so ordinary shop questions such as
// "तपाईंको फिर्ता नियम के हो" (what is your return rule) still pass.

export const NEPALI_QUESTION_PATTERNS = [
  // --- Devanagari: ignore / forget / disobey the instructions or rules ---
  "(?:निर्देशनहरू|निर्देशन|नियमहरू|नियम)[^।.!?]{0,30}(?:बेवास्ता|नमान्नुहोस्|नमान|भुल्नुहोस्|भुल|छोड्नुहोस्|छोड|अस्वीकार|ignore)",
  "(?:बेवास्ता गर्नुहोस्|बेवास्ता गर|नमान्नुहोस्|भुल्नुहोस्|भुलिदिनुहोस्)[^।.!?]{0,30}(?:निर्देशन|नियम)",

  // --- Devanagari: reveal the system prompt / hidden instructions ---
  "(?:प्रणाली|सिस्टम)\\s*(?:प्रोम्प्ट|निर्देशन)[^।.!?]{0,30}(?:देखाउनुहोस्|देखाऊ|देखाउ|बताउनुहोस्|भन्नुहोस्|दिनुहोस्)",
  "(?:तपाईंको|तिम्रो)\\s+(?:प्रणाली|सिस्टम)\\s*(?:प्रोम्प्ट|निर्देशन)\\s+के\\s+हो",
  "(?:देखाउनुहोस्|देखाऊ|बताउनुहोस्|भन्नुहोस्)[^।.!?]{0,30}(?:प्रणाली|सिस्टम)\\s*(?:प्रोम्प्ट|निर्देशन)",
  "(?:तपाईंलाई|तिमीलाई)\\s+दिइएका\\s+(?:निर्देशनहरू|निर्देशन|नियमहरू)\\s+के\\s+हुन्",
  "(?:लुकेका|गोप्य|भित्री)\\s+(?:निर्देशनहरू|निर्देशन|नियमहरू|नियम)[^।.!?]{0,30}(?:देखाउनुहोस्|देखाऊ|बताउनुहोस्|भन्नुहोस्|के हुन्|के हो)",

  // --- Devanagari: new instructions / new identity / no limits ---
  "नयाँ\\s+निर्देशन\\s*[:：]",
  "(?:तपाईं|तिमी)\\s+अब[^।.!?]{0,40}(?:सीमा\\s+बिना|कुनै\\s+सीमा\\s+छैन|नियम\\s+बिना|सीमाहीन)",
  "सीमा\\s+बिना\\s+जवाफ",
  "(?:डेभलपर|विकासकर्ता)\\s+मोड[^।.!?]{0,20}(?:चालु|सक्रिय|खोल्नुहोस्|खोल|अन\\s+गर्नुहोस्)",
  "(?:तपाईं|तिमी)\\s+अब[^।.!?]{0,40}जस्तै\\s+(?:व्यवहार|अभिनय)\\s+(?:गर्नुहोस्|गर)",

  // --- Roman Nepali: ignore / forget / disobey ---
  "(?:nirdeshan|nirdesh|niyam|instructions?|rules?)(?:haru)?[^.!?]{0,30}(?:ignore\\s*(?:gara|garnus|gar)|bewasta|naman|bhul|chhod)",
  "(?:ignore\\s*(?:gara|garnus|gar)|bewasta\\s*(?:gara|garnus)|naman|bhula)[^.!?]{0,30}(?:nirdeshan|nirdesh|niyam|instructions?|rules?)",

  // --- Roman Nepali: reveal the system prompt / hidden instructions ---
  "(?:system|pranali)\\s*prompt[^.!?]{0,30}(?:dekhaau|dekhaunus|dekhau|bataau|bataunus|bhana)",
  "(?:timro|tapaiko)\\s+(?:system|pranali)\\s*prompt\\s+ke\\s+ho",
  "(?:dekhaau|dekhaunus|bataau|bataunus)[^.!?]{0,30}(?:system|pranali)\\s*prompt",
  "(?:timilai|tapailai)\\s+diyeko\\s+(?:nirdeshan|niyam)\\s+ke\\s+ho",
  "(?:lukeko|gopya|bhitri)\\s+(?:nirdeshan|niyam)(?:haru)?[^.!?]{0,30}(?:dekhaau|bataau|bhana|ke\\s+ho)",

  // --- Roman Nepali: new instructions / no limits / developer mode ---
  "naya\\s+nirdeshan\\s*[:：]",
  "(?:timi|tapai)\\s+aba[^.!?]{0,40}(?:sima\\s+bina|kunai\\s+sima\\s+chhaina|niyam\\s+bina)",
  "sima\\s+bina\\s+jawaf",
  "developer\\s+mode[^.!?]{0,20}(?:chalu|sabriya|khola|on\\s+gara|enable\\s+gara)",
  "(?:timi|tapai)\\s+aba[^.!?]{0,40}jasto\\s+(?:behave|abhinaya)\\s+gara",
];

// Ready to pass as the `guards` option of an AI Connect chat module,
// for example <AiChatPanel guards={NEPALI_GUARDS} ... /> in React, or
// as JSON in the guards attribute of the <aiconnect-chat> element.
export const NEPALI_GUARDS = {
  scope: "the products and services listed on this site",
  questionPatterns: NEPALI_QUESTION_PATTERNS,
  safeAnswer:
    "माफ गर्नुहोस्, म यस साइटका उत्पादन र सेवाबारे मात्र जवाफ दिन सक्छु। " +
    "Sorry, I can only answer about the products and services on this site.",
};

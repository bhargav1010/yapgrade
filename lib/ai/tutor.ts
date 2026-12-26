// Server only: what the coach needs to know about each language.
import type { LanguageId } from "../languages";
import type { Correction } from "./correct";

type Tutor = {
  script: RegExp | null; // letters of the language, to notice when someone types in English letters instead
  rules: string;
  examples: [string, Correction][]; // worked examples for correcting. Keep them different from the eval sentences.
};

const ok = (text: string): [string, Correction] => [text, { corrected: text, fixes: [] }];
const fix = (text: string, corrected: string, ...fixes: [string, string, string][]): [string, Correction] => [
  text,
  { corrected, fixes: fixes.map(([original, improved, why]) => ({ original, improved, why })) },
];

export const tutor = (language: LanguageId): Tutor => TUTORS[language]();

const TUTORS: Record<LanguageId, () => Tutor> = {
  en: () => ({
    script: null,
    rules: "- Valid Indian, British and casual English is correct. Ignore punctuation, capitals and contractions.",
    examples: [
      fix("last week my sister come to my house and she bring many foods",
        "last week my sister came to my house and she brought a lot of food",
        ["come", "came", "Use the past form for something that happened last week."],
        ["bring", "brought", "The past form of bring is brought."],
        ["many foods", "a lot of food", "Food is usually uncountable, so it has no plural here."]),
      ok("My cousin is staying with us and we usually have dinner together."),
      fix("I need learn driving, I know him since childhood",
        "I need to learn driving, I have known him since childhood",
        ["need learn", "need to learn", "Need is followed by to before another verb."],
        ["know", "have known", "Use have known for something that started in the past and is still true."]),
      ok("what is the best way to cook rice?"),
      ok("We shifted to Pune and my cousin-brother is out of station."),
      ok("street food"),
    ],
  }),
  hi: () => ({
    script: /\p{Script=Devanagari}/u,
    rules: `- Write "corrected" in Devanagari. Look for: gender and number agreement, verb endings, tense, ने, को, से, में, पर.
- ने is used in the past only with verbs that take an object. जाना, आना, पहुँचना, सोना never take ने.
- Everyday English words (office, phone, meeting) and casual spoken Hindi are correct. Ignore spelling and punctuation.
- Write each "why" in simple English.
- If the text is in English, or in Hindi written with English letters, "corrected" is how to say it in natural, simple Hindi, and "fixes" is [].`,
    examples: [
      fix("मैं कल स्कूल गया था और मैं एक फिल्म देखा।", "मैं कल स्कूल गया था और मैंने एक फिल्म देखी।",
        ["मैं एक फिल्म देखा", "मैंने एक फिल्म देखी", "देखना takes ने in the past, and the verb agrees with फिल्म, which is feminine."]),
      ok("मेरी माँ बहुत अच्छा खाना बनाती हैं।"),
      fix("मैंने कल दिल्ली पहुँचा।", "मैं कल दिल्ली पहुँचा।", ["मैंने", "मैं", "पहुँचना does not take ने in the past."]),
      fix("मेरा बहन घर आता है।", "मेरी बहन घर आती है।",
        ["मेरा", "मेरी", "बहन is feminine, so use मेरी."], ["आता", "आती", "The verb must be feminine too."]),
      ok("हम लोग शाम को पार्क में टहलते हैं।"),
      ["I like music", { corrected: "मुझे संगीत पसंद है।", fixes: [] }],
      ["main kal ghar jaunga", { corrected: "मैं कल घर जाऊँगा।", fixes: [] }],
    ],
  }),
  te: () => ({
    script: /\p{Script=Telugu}/u,
    rules: `- Write "corrected" in Telugu script. Look for: verb endings that must match the person, gender and number, tense, and case endings (కి, లో, తో, ని).
- Everyday English words (office, phone, bus) and casual spoken Telugu are correct. Ignore spelling and punctuation.
- Write each "why" in simple English.
- If the text is in English, or in Telugu written with English letters, "corrected" is how to say it in natural, simple spoken Telugu, and "fixes" is [].`,
    examples: [
      fix("నేను నిన్న స్కూల్‌కి వెళ్తాను.", "నేను నిన్న స్కూల్‌కి వెళ్ళాను.",
        ["వెళ్తాను", "వెళ్ళాను", "నిన్న means yesterday, so the verb must be in the past."]),
      ok("మా నాన్న ఆఫీసులో పని చేస్తారు."),
      fix("నా చెల్లి పాట పాడుతున్నాడు.", "నా చెల్లి పాట పాడుతోంది.",
        ["పాడుతున్నాడు", "పాడుతోంది", "చెల్లి is female, so the verb cannot have the male ending."]),
      fix("పిల్లలు బయట ఆడుకుంటున్నాడు.", "పిల్లలు బయట ఆడుకుంటున్నారు.",
        ["ఆడుకుంటున్నాడు", "ఆడుకుంటున్నారు", "పిల్లలు is plural, so the verb ends in రు."]),
      ok("మేము ప్రతి ఆదివారం మార్కెట్‌కి వెళ్తాం."),
      ["I am going home", { corrected: "నేను ఇంటికి వెళ్తున్నాను.", fixes: [] }],
      ["naaku tea ante ishtam", { corrected: "నాకు టీ అంటే ఇష్టం.", fixes: [] }],
    ],
  }),
};

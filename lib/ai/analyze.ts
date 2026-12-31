// Server only: reviews one spoken answer, in two steps: first fix the mistakes, then suggest nicer wording.
import { askForJson } from "./ask";
import { correct, type Correction } from "./correct";
import { buildMessages } from "../prompt";
import { reviewSchema, type AnalyzeRequest, type Feedback } from "../schema";
import { plain } from "../plain";
import { keyOf, TECHNIQUES } from "../techniques";

export async function analyze(input: AnalyzeRequest): Promise<Feedback> {
  const { corrected, fixes } = await correct(input.transcript, input.language);
  return review(input, corrected, fixes);
}

// The second step on its own, so scripts/technique-check.mts can test it.
export async function review(input: AnalyzeRequest, corrected: string, fixes: Correction["fixes"]): Promise<Feedback> {
  const technique = input.technique ?? "prep";
  const { steps } = TECHNIQUES[technique];
  const review = await askForJson(buildMessages(input, corrected), reviewSchema(steps), { limits: { style: 2, words: 5 } });

  const lower = input.transcript.toLowerCase();
  const errors = fixes.slice(0, input.level === "beginner" ? 2 : 4).map((f) => ({
    category: "grammar" as const,
    type: "error" as const,
    original: f.original,
    improved: f.improved,
    explanation: f.why,
    example: "",
  }));
  // Models sometimes invent phrases. Check their claims against what was really said.
  const style = review.style
    .filter((s) => s.original && lower.includes(s.original.toLowerCase()) && plain(s.original) !== plain(s.improved))
    .filter((s) => !errors.some((e) => plain(e.original) === plain(s.original)))
    .map((s) => ({ ...s, category: "expression" as const, type: "style" as const }));

  return {
    corrected,
    polished: review.polished.trim() || corrected,
    meaning: input.language === "en" ? "" : review.meaning.trim(),
    items: [...errors, ...style]
      .slice(0, 4)
      .map((item) => {
        const at = lower.indexOf(item.original.toLowerCase());
        return { ...item, original: input.transcript.slice(at, at + item.original.length) };
      }),
    words: review.words
      .filter((w) => w.original && lower.includes(w.original.toLowerCase()))
      .map((w) => ({ ...w, alternatives: w.alternatives.slice(0, 3) })),
    strength: review.strength,
    nextStep: review.nextStep,
    // With a plan on the screen you always see how it went. Without one, only when the question asks for it.
    structure: input.freeTalk || (!input.technique && !review.structure.fits) ? null : {
      technique,
      said: stepsSaid(steps.map((s) => s.name), review.structure.steps, [input.transcript, corrected]),
      tip: review.structure.tip.trim(),
    },
  };
}

// A step counts only when its words were really said, and not already used for another step.
function stepsSaid(names: string[], found: Record<string, string>, texts: string[]): string[] {
  const said = texts.map(plain);
  const used = new Set<string>();
  return names.map((name) => {
    const quote = found[keyOf(name)] ?? "";
    const words = plain(quote);
    const real = words !== "" && !used.has(words) && said.some((t) => t.includes(words));
    used.add(words);
    return real ? quote.trim() : "";
  });
}

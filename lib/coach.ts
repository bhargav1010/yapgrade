// Runs in the browser: gets feedback on a talk, and remembers the numbers and the mistakes.
import type { Delivery } from "./delivery";
import { diffWords } from "./diff";
import { saveMistakes } from "./mistakes";
import { post } from "./post";
import type { AnalyzeRequest, Feedback } from "./schema";
import { saveTalk } from "./talks";

export const countFixes = (said: string, corrected: string) => diffWords(said, corrected).filter((c) => !("same" in c)).length;

export async function getFeedback(ask: AnalyzeRequest, delivery: Delivery | null): Promise<Feedback> {
  const { feedback } = await post<{ feedback: Feedback }>("/api/analyze", { ...ask, transcript: ask.transcript.slice(0, 3000) });
  saveMistakes(ask.language, feedback.items.filter((i) => i.type === "error").map((i) => ({ original: i.original, improved: i.improved, why: i.explanation })), feedback.corrected);
  if (delivery) saveTalk(ask.language, delivery, countFixes(ask.transcript, feedback.corrected));
  return feedback;
}

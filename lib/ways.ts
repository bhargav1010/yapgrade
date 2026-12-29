// The addresses of the other ways to practise, like /#role-play. A single role play is /#role-interview.
import { CORE_TOPICS } from "./topics";

export const WAYS = { role: "role-play", challenge: "challenge", again: "say-it-again", mistakes: "my-mistakes", progress: "progress" };

// Only the ones that make sense on their own, without knowing the topic.
const QUESTIONS = CORE_TOPICS.flatMap((t) => t.questions).filter((q) => /\?$|^(Describe|Tell|Talk) /.test(q) && !/\b(they|them|their|it)\b/i.test(q));
export function surprise(not?: string): string {
  const others = QUESTIONS.filter((q) => q !== not);
  return others[Math.floor(Math.random() * others.length)];
}

// The conversation with Yap. It lives outside the screen (like an Angular service), so it is still
// there after you visit a topic, and a reply can arrive while you look at something else.
import { LANGUAGES, type LanguageId } from "./languages";
import type { ChatReply } from "./schema";
import { getLanguage } from "./useLanguage";

export type Turn = { role: "user"; content: string } | ({ role: "assistant" } & ChatReply);
type State = { turns: Turn[]; busy: boolean; error: string };

export const EMPTY: State = { turns: [], busy: false, error: "" };
// One conversation per language, so switching never mixes them up.
const states: Partial<Record<LanguageId, State>> = {};
const listeners = new Set<() => void>();

function set(language: LanguageId, next: Partial<State>) {
  states[language] = { ...EMPTY, ...states[language], ...next };
  listeners.forEach((tell) => tell());
}

export const getChat = () => states[getLanguage()] ?? EMPTY;
export function subscribeToChat(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

// Yap also needs to remember which questions it already asked.
const said = (t: Turn) =>
  t.role === "user" ? t.content : [t.reply, t.topic && `Topic: ${t.topic}.`, ...t.questions, ...t.ideas, t.stories.length > 0 && `Stories to learn ${LANGUAGES[t.teach].name}: ${t.stories.map((s) => s.title).join("; ")}.`, t.phrase?.text].filter(Boolean).join(" ");

// Returns false when it failed, so the screen can put your words back in the box.
export async function sendToYap(content: string): Promise<boolean> {
  const language = getLanguage();
  const before = getChat().turns;
  const turns: Turn[] = [...before, { role: "user", content }];
  set(language, { turns, busy: true, error: "" });
  try {
    const messages = turns.slice(-9).map((t) => ({ role: t.role, content: said(t).slice(0, 1200) }));
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages, language }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    set(language, { turns: [...turns, { role: "assistant", ...(data as ChatReply) }], busy: false });
    return true;
  } catch (e) {
    const known = e instanceof Error && !(e instanceof TypeError) && !(e instanceof SyntaxError) && e.message;
    set(language, { turns: before, busy: false, error: known || "Could not reach the app. Is npm run dev running?" });
    return false;
  }
}

// A story: two or three short paragraphs in English and in the language you are learning.
// It can be about a topic, one of our situations, or something real from today (news or a fact).
import { LANGUAGE_IDS, type LanguageId } from "./languages";
import type { Lesson, Line } from "./lessons";
import type { StoryIdea } from "./schema";

export type Story = {
  title: string;
  paragraphs: Line[][]; // each paragraph is a list of sentences, so any sentence can be played on its own
  words: Line[]; // a few useful words from the story
  source?: string; // where a news story or fact comes from
};

// Something real from today's Wikipedia page. The id is also its address: /#news-123
export type TodayItem = { id: string; kind: "news" | "fact"; text: string; when: string };

export const TODAY_ID = /^(news|fact)-\d+$/;

// A story you picked in the chat. Everything about it is in its address, so Back and reload just work:
// /#tale-te-Finding a seat|You ask a passenger to move over.
export const taleId = (language: LanguageId, { title, about }: StoryIdea) => `tale-${language}-${encodeURIComponent(`${title}|${about}`)}`;

export function readTale(id: string | null): { language: LanguageId; idea: StoryIdea } | null {
  const [, code, rest] = id?.match(/^tale-([a-z]{2})-(.+)$/) ?? [];
  const language = LANGUAGE_IDS.find((x) => x === code);
  if (!language) return null;
  try {
    const [title, about] = decodeURIComponent(rest).split("|");
    return title && about ? { language, idea: { title: title.slice(0, 60), about: about.slice(0, 140) } } : null;
  } catch { return null; } // someone typed a broken address
}

const LINES = 5; // as many as our own situations have, so the stars add up to the same number

// The speaking game for a story: its shortest sentences, in the order you read them.
export function storyLesson(id: string, icon: string, story: Story): Lesson {
  const all = story.paragraphs.flat();
  const short = [...all].sort((a, b) => a.text.length - b.text.length).slice(0, LINES);
  return { id, icon, title: story.title, scene: story.title, lines: all.filter((line) => short.includes(line)) };
}

// Stories are kept in this browser, so opening one again costs nothing.
const KEY = "yapgrade-stories";
const keep = (language: LanguageId, id: string) => `${language}:${id}`;

function read(): Record<string, Story> {
  try { return JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, Story>; } catch { return {}; }
}

export const savedStory = (language: LanguageId, id: string): Story | null => read()[keep(language, id)] ?? null;

export function saveStory(language: LanguageId, id: string, story: Story) {
  const entries = Object.entries(read()).filter(([key]) => key !== keep(language, id)).slice(-150); // drop the oldest
  try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries([...entries, [keep(language, id), story]]))); } catch {}
}

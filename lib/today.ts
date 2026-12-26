// Server only: today's news and "on this day" facts from Wikipedia. Free, no key, and written by
// people, so the coach never has to make up news. We send nothing about you, only the date.
import type { TodayItem } from "./stories";

export type TodaySource = TodayItem & { url: string; notes: string }; // notes = what the coach may use

type Page = { pageid: number; extract?: string; titles: { normalized: string }; content_urls: { desktop: { page: string } } };
type Feed = { news?: { story: string; links: Page[] }[]; onthisday?: { year: number; text: string; pages: Page[] }[] };

const HOUR = 3_600_000;
const FACTS = 4;
// Wikipedia's list leans towards wars and disasters. Those are poor first reading.
const GRIM = /\b(war|wars|battle|kill\w*|die[sd]?|dead|deaths?|murder\w*|strangled|bomb\w*|attack\w*|earthquakes?|tsunami|tornado|crash\w*|massacre|troops|army|forces|sunk|fire|executed|assassinat\w*|hostages?)\b/i;

const ENTITIES: Record<string, string> = { amp: "&", quot: '"', nbsp: " ", lt: "<", gt: ">", "#39": "'", "#160": " " };
const plainText = (html: string) =>
  html.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]*>/g, "").replace(/&(#?\w+);/g, (all, name: string) => ENTITIES[name] ?? all)
    .replace(/\s*\([^)]*pictured[^)]*\)/gi, "").replace(/\s+/g, " ").trim();

const notes = (text: string, pages: Page[]) =>
  [text, ...pages.slice(0, 2).map((p) => `${p.titles.normalized}: ${p.extract ?? ""}`)].join("\n").slice(0, 2500);

async function load(date: Date): Promise<TodaySource[]> {
  const day = date.toISOString().slice(0, 10).replaceAll("-", "/");
  const res = await fetch(`https://en.wikipedia.org/api/rest_v1/feed/featured/${day}`, {
    headers: { "User-Agent": "yapgrade-local/1.0" },
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`Wikipedia error ${res.status}`);
  const feed = (await res.json()) as Feed;

  const news = (feed.news ?? []).flatMap(({ story, links }): TodaySource[] => {
    // The story is about the link in bold; the others are background.
    const bold = plainText(story.match(/<b[\s>][\s\S]*?<\/b>/)?.[0].match(/title="([^"]*)"/)?.[1] ?? "");
    const pages = [...links].sort((a, b) => Number(b.titles.normalized === bold) - Number(a.titles.normalized === bold));
    if (!pages[0]) return [];
    const text = plainText(story);
    return [{ id: `news-${pages[0].pageid}`, kind: "news", text, when: story.match(/<!--\s*([A-Z][a-z]{2} \d{1,2})\s*-->/)?.[1] ?? "", url: pages[0].content_urls.desktop.page, notes: notes(text, pages) }];
  });

  const facts = (feed.onthisday ?? []).filter((e) => e.pages[0] && !GRIM.test(e.text)).slice(0, FACTS).map((e): TodaySource => {
    const text = plainText(e.text);
    return { id: `fact-${e.pages[0].pageid}`, kind: "fact", text, when: `On this day in ${e.year}`, url: e.pages[0].content_urls.desktop.page, notes: notes(`On this day in ${e.year}: ${text}`, e.pages) };
  });
  return [...news, ...facts].filter((item, i, all) => all.findIndex((other) => other.id === item.id) === i);
}

let kept: { at: number; items: TodaySource[] } | null = null;

export async function today(): Promise<TodaySource[]> {
  const now = Date.now();
  if (kept && now - kept.at < HOUR) return kept.items;
  let items = await load(new Date(now));
  if (items.length === 0) items = await load(new Date(now - 24 * HOUR)); // the new day's page may not be ready yet
  kept = { at: now, items };
  return items;
}

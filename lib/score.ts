// How close was what we heard to the line? Compares letters, not whole words, because speech
// to text often splits or joins words differently in Indian languages.
import { diffWords } from "./diff";
import { plain } from "./plain";

export type Score = { stars: 0 | 1 | 2 | 3; words: { text: string; ok: boolean }[] };

export function score(target: string, heard: string): Score {
  const words = target.split(/\s+/).filter((w) => plain(w));
  const parts = words.map((w) => [...plain(w).replace(/ /g, "")]);
  const a = parts.flat();
  const b = [...plain(heard).replace(/ /g, "")];

  // Longest common subsequence, then walk it back to see which letters were matched.
  const len = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--) len[i][j] = a[i] === b[j] ? len[i + 1][j + 1] + 1 : Math.max(len[i + 1][j], len[i][j + 1]);
  const hit = new Array<boolean>(a.length).fill(false);
  for (let i = 0, j = 0; i < a.length && j < b.length; ) {
    if (a[i] === b[j]) { hit[i] = true; i++; j++; }
    else if (len[i + 1][j] >= len[i][j + 1]) i++;
    else j++;
  }

  const close = a.length + b.length ? (2 * len[0][0]) / (a.length + b.length) : 0;
  let at = 0;
  const marked = words.map((text, i) => {
    const letters = hit.slice(at, (at += parts[i].length));
    return { text, ok: letters.filter(Boolean).length >= letters.length * 0.75 };
  });
  const missed = marked.filter((w) => !w.ok).length;
  // One wrong word can turn a sentence around, so it always costs a star.
  const stars = close < 0.45 ? 0 : close < 0.65 || missed > 1 ? 1 : close < 0.8 || missed === 1 ? 2 : 3;
  return { stars, words: marked };
}

// A whole paragraph, said in one go. English is compared word by word. In Hindi and Telugu the letters are compared, as above.
export function scoreParagraph(target: string, heard: string, english: boolean): Score {
  let words = score(target, heard).words;
  if (english) {
    const all = target.split(/\s+/).filter(Boolean);
    let at = 0;
    words = diffWords(target, heard).flatMap((c) => {
      const ok = "same" in c;
      const count = ok ? 1 : c.removed.split(" ").filter(Boolean).length;
      return all.slice(at, (at += count)).map((text) => ({ text, ok }));
    }).filter((w) => plain(w.text));
  }
  const share = words.filter((w) => w.ok).length / (words.length || 1);
  return { stars: share >= 0.95 ? 3 : share >= 0.8 ? 2 : share >= 0.5 ? 1 : 0, words };
}

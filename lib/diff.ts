// Compares what you said with the corrected text, word by word.
// We compute this in code instead of asking the model, so it is always accurate.
import { plain } from "./plain";

export type Change = { removed: string; added: string } | { same: string };

// Capitals and punctuation do not count as changes.
const key = (word: string) => plain(word).replace(/[' ]/g, "");

export function diffWords(before: string, after: string): Change[] {
  const a = before.split(/\s+/).filter(Boolean);
  const b = after.split(/\s+/).filter(Boolean);

  // Longest common subsequence: len[i][j] = matching words from a[i] and b[j] onwards.
  const len = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      len[i][j] = key(a[i]) === key(b[j]) ? len[i + 1][j + 1] + 1 : Math.max(len[i + 1][j], len[i][j + 1]);
    }
  }

  const changes: Change[] = [];
  let removed: string[] = [];
  let added: string[] = [];
  const flush = () => {
    if (removed.length || added.length) changes.push({ removed: removed.join(" "), added: added.join(" ") });
    removed = [];
    added = [];
  };

  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && key(a[i]) === key(b[j])) {
      flush();
      changes.push({ same: b[j] });
      i++;
      j++;
    } else if (j >= b.length || (i < a.length && len[i + 1][j] >= len[i][j + 1])) {
      removed.push(a[i++]);
    } else {
      added.push(b[j++]);
    }
  }
  flush();
  return changes;
}

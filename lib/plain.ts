// Lower case, no punctuation: used to ask "are these really different words?"
// \p{M} keeps the vowel signs of Hindi and Telugu. Without it, गया and गयी would look the same.
// Spellings that sound alike (ज़/ज, ँ/ं, ళ్ళ/ళ్ల) count as equal, because speech to text mixes them up.
export const plain = (s: string) =>
  s.normalize("NFD").toLowerCase().replaceAll("’", "'").replaceAll("\u093c", "").replaceAll("ँ", "ं").replaceAll("ళ్ళ", "ళ్ల")
    .replace(/\u200c|\u200d/g, "").normalize("NFC").replace(/[^\p{L}\p{N}\p{M}']+/gu, " ").trim();

// A line of text with the word being said marked. at = its number, or -1.
export default function Spoken({ text, at }: { text: string; at: number }) {
  if (at < 0) return text;
  return text.split(/\s+/).filter(Boolean).map((word, i) => <span key={i}><span className="spoken" data-on={i === at}>{word}</span> </span>);
}

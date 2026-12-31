// A title with its last words in blue. A title that is too short for that stays as it is.
export default function Headline({ text, words = 1 }: { text: string; words?: number }) {
  const all = text.split(" ");
  return all.length <= words ? text : <>{all.slice(0, -words).join(" ")} <span className="hl">{all.slice(-words).join(" ")}</span></>;
}

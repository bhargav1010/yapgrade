// The Listen and Slowly buttons: plays lines out loud and says what is going on.
import { useEffect, useRef, useState } from "react";
import { isReady, Player } from "./voice";

// About which word is being said. The recording does not tell us, so we go by the length of the words and the stops between them.
function wordAt(text: string, part: number): number {
  const words = text.split(/\s+/).filter(Boolean);
  const size = words.map((w) => [...w].length + (/[.!?।]$/.test(w) ? 8 : /[,;:]$/.test(w) ? 4 : 1));
  let left = part * size.reduce((a, b) => a + b, 0);
  const at = size.findIndex((s) => (left -= s) < 0);
  return at < 0 ? words.length - 1 : at;
}

// script = every line in the recording. state: "wait" while the voice is being made, "on" while it speaks.
export function useListen(script: string[]) {
  const [state, setState] = useState<"" | "wait" | "on">("");
  const [error, setError] = useState("");
  const [word, setWord] = useState(-1); // the word being said, for a component that marks it
  const player = useRef(new Player());
  const latest = useRef(0); // which press of a Listen button we are on
  useEffect(() => { const p = player.current; return () => p.stop(); }, []);

  async function listen(lines: number[], slow = false) {
    const mine = ++latest.current;
    setError("");
    setState(isReady(script) ? "on" : "wait");
    try {
      await player.current.play(script, lines, slow, () => setState("on"), (part) => { if (mine === latest.current) setWord(wordAt(script[lines[0]].replace(/^\[[^\]]*\]\s*/, ""), part)); });
    } catch (e) {
      if (mine === latest.current) setError(e instanceof Error && !(e instanceof TypeError) ? e.message : "The voice could not be reached. Is npm run dev running?");
    }
    if (mine === latest.current) { setState(""); setWord(-1); }
  }

  return { state, word, error, listen, hush: () => player.current.stop() };
}

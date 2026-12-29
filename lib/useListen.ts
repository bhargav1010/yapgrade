// The Listen and Slowly buttons: plays lines out loud and says what is going on.
import { useEffect, useRef, useState } from "react";
import { isReady, Player } from "./voice";

// script = every line in the recording. state: "wait" while the voice is being made, "on" while it speaks.
export function useListen(script: string[]) {
  const [state, setState] = useState<"" | "wait" | "on">("");
  const [error, setError] = useState("");
  const player = useRef(new Player());
  const latest = useRef(0); // which press of a Listen button we are on
  useEffect(() => { const p = player.current; return () => p.stop(); }, []);

  async function listen(lines: number[], slow = false) {
    const mine = ++latest.current;
    setError("");
    setState(isReady(script) ? "on" : "wait");
    try {
      await player.current.play(script, lines, slow, () => setState("on"));
    } catch (e) {
      if (mine === latest.current) setError(e instanceof Error && !(e instanceof TypeError) ? e.message : "The voice could not be reached. Is npm run dev running?");
    }
    if (mine === latest.current) setState("");
  }

  return { state, error, listen, hush: () => player.current.stop() };
}

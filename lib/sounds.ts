// Runs in the browser: asks which words in a recording were said wrong.
import type { Sound } from "./schema";

export type SoundCheck = { first: Promise<Sound[] | string>; again: () => Promise<Sound[] | string> }; // text = why it did not work

// Starts right away and never throws, so it can run next to other work. "again" uses the same recording.
export function checkSounds(wav: Blob, text: string): SoundCheck {
  const again = async () => {
    try {
      const form = new FormData();
      form.append("audio", wav, "answer.wav");
      form.append("text", text.slice(0, 3000));
      const res = await fetch("/api/pronounce", { method: "POST", body: form });
      const data = await res.json();
      return res.ok ? (data.words as Sound[]) : String(data.error);
    } catch {
      return "Could not reach the app. Check your internet connection.";
    }
  };
  return { first: again(), again };
}

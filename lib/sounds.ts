// Runs in the browser: asks which words in a recording were said wrong.
import type { Sound } from "./schema";

// Never throws, so it can run next to other work. null = it could not be checked.
export async function checkSounds(wav: Blob, text: string): Promise<Sound[] | null> {
  try {
    const form = new FormData();
    form.append("audio", wav, "answer.wav");
    form.append("text", text.slice(0, 3000));
    const res = await fetch("/api/pronounce", { method: "POST", body: form });
    return res.ok ? (await res.json()).words : null;
  } catch {
    return null;
  }
}

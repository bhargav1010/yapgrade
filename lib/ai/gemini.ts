// Server only: every AI model is Google's Gemini, over the internet. Nothing heavy runs on this Mac.
// This is the one place that reads the API key. The key goes in a header, never in an address,
// a log or anything sent to the browser.

export class CoachError extends Error {}

// The light models with a free limit. Each has its own limit, so when one is used up, the next takes over.
// GEMINI_MODEL in .env.local puts another one in front.
export const TEXT_MODELS = [...(process.env.GEMINI_MODEL ? [process.env.GEMINI_MODEL] : []), "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];
// For pronunciation, the older light model hears single sounds better than the newer one. It also has its own free limit.
// It is there twice: when both are busy, a second go often works.
export const LISTEN_MODELS = ["gemini-3.1-flash-lite", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];
export const VOICE_MODELS = ["gemini-3.8-flash-lite-tts", "gemini-3.8-flash-tts", "gemini-3.1-flash-tts-preview"];

const URL = "https://generativelanguage.googleapis.com/v1beta/models";

export type Part = { text?: string; thought?: boolean; inlineData?: { mimeType: string; data: string } };

// Tries the models in order and returns the first real answer.
export async function askGoogle(models: string[], body: object, timeout = 45_000): Promise<Part[]> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new CoachError("Yapgrade needs a free Gemini key. Add GEMINI_API_KEY to .env.local and restart the app.");
  let problem = new CoachError("Gemini is busy right now. Please try again in a moment.");

  for (const model of models) {
    let res: Response;
    try {
      res = await fetch(`${URL}/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        signal: AbortSignal.timeout(timeout),
        body: JSON.stringify(body),
      });
    } catch (error) {
      if (error instanceof Error && error.name === "TimeoutError") {
        console.error("Gemini", model, `did not answer in ${timeout / 1000} seconds`);
        continue; // slow today: try the next one
      }
      throw new CoachError("Could not reach Gemini. Check your internet connection and try again.");
    }
    if (res.ok) {
      const data = await res.json().catch(() => null);
      const parts: Part[] = (data?.candidates?.[0]?.content?.parts ?? []).filter((p: Part) => !p.thought);
      if (parts.some((p) => p.text || p.inlineData)) return parts;
      console.error("Gemini", model, "sent nothing:", data?.candidates?.[0]?.finishReason ?? data?.promptFeedback?.blockReason);
      continue;
    }
    const reason = await res.json().then((d) => String(d?.error?.message ?? ""), () => "");
    console.error("Gemini", model, res.status, reason.replaceAll(key, "[key]").replace(/\s+/g, " ").slice(0, 400));
    if (res.status === 401 || res.status === 403 || /api key/i.test(reason)) throw new CoachError("Gemini did not accept the key. Check GEMINI_API_KEY in .env.local.");
    if (res.status === 429) problem = new CoachError("The free Gemini limit is used up for now. Wait a minute. If it still fails, it resets tomorrow.");
  }
  throw problem;
}

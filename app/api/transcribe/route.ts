// POST /api/transcribe with form fields "audio", "language" and "lesson" ("yes" when you repeat a line).
import { CoachError } from "@/lib/ai/gemini";
import { transcribe } from "@/lib/ai/transcribe";
import { LANGUAGE_IDS } from "@/lib/languages";
import { readRecording } from "@/lib/recording";
import { guard } from "@/lib/guard";

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const refused = await guard();
  if (refused) return refused;
  const sent = await readRecording(request);
  if (sent.error !== undefined) return fail(sent.error, sent.status);
  const language = LANGUAGE_IDS.find((id) => id === sent.form.get("language")) ?? "en";
  try {
    const text = await transcribe(sent.wav, language, sent.form.get("lesson") === "yes");
    if (!text) return fail("I could not hear any words. Check your microphone and record again.", 422);
    return Response.json({ text });
  } catch (error) {
    if (error instanceof CoachError) return fail(error.message, 502);
    console.error(error);
    return fail("Something went wrong. Please try again.", 500);
  }
}

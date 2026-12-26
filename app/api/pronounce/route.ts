// POST /api/pronounce with form fields "audio" and "text" (the words in it, in English): which words were said wrong?
import { CoachError } from "@/lib/ai/gemini";
import { pronounce } from "@/lib/ai/pronounce";
import { readRecording } from "@/lib/recording";
import { guard } from "@/lib/guard";

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const refused = await guard();
  if (refused) return refused;
  const sent = await readRecording(request);
  if (sent.error !== undefined) return fail(sent.error, sent.status);
  const text = String(sent.form.get("text") ?? "").trim();
  if (!text || text.length > 3000) return fail("Please send the words that go with the recording.", 400);
  try {
    return Response.json({ words: await pronounce(sent.wav, text) });
  } catch (error) {
    if (error instanceof CoachError) return fail(error.message, 502);
    console.error(error);
    return fail("Something went wrong. Please try again.", 500);
  }
}

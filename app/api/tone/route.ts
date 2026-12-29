// POST /api/tone { text, language }: the same thing said casually, politely and professionally.
import { CoachError } from "@/lib/ai/ask";
import { changeTone } from "@/lib/ai/tone";
import { guard } from "@/lib/guard";
import { toneRequestSchema } from "@/lib/schema";

export async function POST(request: Request) {
  const refused = await guard();
  if (refused) return refused;
  const body = toneRequestSchema.safeParse(await request.json().catch(() => null));
  if (!body.success) return Response.json({ error: "There is no text to change." }, { status: 400 });
  try {
    return Response.json({ tones: await changeTone(body.data.text, body.data.language) });
  } catch (error) {
    if (error instanceof CoachError) return Response.json({ error: error.message }, { status: 502 });
    console.error(error);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}

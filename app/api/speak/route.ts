// POST /api/speak { lines }: the lines read out loud, as one WAV. The X-Clips header says where each line starts and ends.
// It is sent in small pieces, because Vercel refuses a single answer over 4.5 MB, and a long story can be bigger.
import { z } from "zod";
import { CoachError } from "@/lib/ai/gemini";
import { speak } from "@/lib/ai/speak";
import { guard } from "@/lib/guard";

const PIECE = 256 * 1024;
const schema = z.object({ lines: z.array(z.string().trim().min(1).max(700)).min(1).max(20) });

export async function POST(request: Request) {
  const refused = await guard();
  if (refused) return refused;
  const body = schema.safeParse(await request.json().catch(() => null));
  if (!body.success) return Response.json({ error: "Nothing to say." }, { status: 400 });
  try {
    const { audio, clips } = await speak(body.data.lines);
    const wav = new Uint8Array(Buffer.from(audio, "base64"));
    let at = 0;
    const pieces = new ReadableStream<Uint8Array>({
      pull(out) {
        if (at >= wav.length) return out.close();
        out.enqueue(wav.slice(at, (at += PIECE)));
      },
    });
    return new Response(pieces, { headers: { "Content-Type": "audio/wav", "X-Clips": JSON.stringify(clips), "Cache-Control": "private, no-store" } });
  } catch (error) {
    if (error instanceof CoachError) return Response.json({ error: error.message }, { status: 502 });
    console.error(error);
    return Response.json({ error: "The voice did not work. Please try again." }, { status: 500 });
  }
}

// POST /api/chat: one turn of the conversation with Yap.
import { chat } from "@/lib/ai/chat";
import { CoachError } from "@/lib/ai/ask";
import { chatRequestSchema } from "@/lib/schema";
import { guard } from "@/lib/guard";

export async function POST(request: Request) {
  const refused = await guard();
  if (refused) return refused;
  const body = chatRequestSchema.safeParse(await request.json().catch(() => null));
  if (!body.success) return Response.json({ error: "Please send a message of up to 500 characters." }, { status: 400 });
  try {
    return Response.json(await chat(body.data));
  } catch (error) {
    if (error instanceof CoachError) return Response.json({ error: error.message }, { status: 502 });
    console.error(error);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}

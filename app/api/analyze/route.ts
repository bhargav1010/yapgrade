// POST /api/analyze. A "route handler" is a small backend endpoint inside the Next.js app.
// In Angular you would call a separate server; here the server ships with the UI.
import { analyze } from "@/lib/ai/analyze";
import { CoachError } from "@/lib/ai/ask";
import { analyzeRequestSchema } from "@/lib/schema";
import { guard } from "@/lib/guard";

export async function POST(request: Request) {
  const refused = await guard();
  if (refused) return refused;
  const body = analyzeRequestSchema.safeParse(await request.json().catch(() => null));
  if (!body.success) {
    return Response.json({ error: "Please give an answer of up to 3000 characters." }, { status: 400 });
  }
  try {
    return Response.json({ feedback: await analyze(body.data) });
  } catch (error) {
    if (error instanceof CoachError) return Response.json({ error: error.message }, { status: 502 });
    console.error(error);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}

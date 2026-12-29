// POST /api/quiz: questions about the story you read, or about your corrections.
import { CoachError } from "@/lib/ai/ask";
import { writeQuiz } from "@/lib/ai/quiz";
import { guard } from "@/lib/guard";
import { quizRequestSchema } from "@/lib/schema";

export async function POST(request: Request) {
  const refused = await guard();
  if (refused) return refused;
  const body = quizRequestSchema.safeParse(await request.json().catch(() => null));
  if (!body.success) return Response.json({ error: "There is nothing to make a quiz from." }, { status: 400 });
  try {
    return Response.json({ questions: await writeQuiz(body.data) });
  } catch (error) {
    if (error instanceof CoachError) return Response.json({ error: error.message }, { status: 502 });
    console.error(error);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}

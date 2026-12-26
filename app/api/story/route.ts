// POST /api/story { language, id, not?, about? }: a story about a topic, a situation, or something from today.
import { z } from "zod";
import { CoachError } from "@/lib/ai/ask";
import { writeStory, type StoryAsk } from "@/lib/ai/story";
import { LANGUAGE_IDS } from "@/lib/languages";
import { lessonsFor } from "@/lib/lessons";
import { TODAY_ID } from "@/lib/stories";
import { today } from "@/lib/today";
import { TOPICS } from "@/lib/topics";
import { guard } from "@/lib/guard";

const schema = z.object({ language: z.enum(LANGUAGE_IDS), id: z.string().max(200), not: z.string().max(100).optional(),
  about: z.string().trim().min(1).max(220).optional() }); // your own story, picked in the chat

export async function POST(request: Request) {
  const refused = await guard();
  if (refused) return refused;
  const body = schema.safeParse(await request.json().catch(() => null));
  if (!body.success) return Response.json({ error: "That story could not be found." }, { status: 400 });
  const { language, id, not, about } = body.data;
  try {
    let ask: StoryAsk | null = null;
    let source: string | undefined;
    if (about) ask = { about, not };
    else if (TODAY_ID.test(id)) {
      const item = (await today().catch(() => { throw new CoachError("Could not reach Wikipedia for today's stories. Check your internet connection."); })).find((x) => x.id === id);
      if (!item) return Response.json({ error: "This story is no longer in today's list. Pick a newer one." }, { status: 404 });
      ask = { about: item.text, notes: item.notes };
      source = item.url;
    } else {
      const lesson = lessonsFor(language).find((l) => `play-${l.id}` === id);
      const topic = TOPICS.find((t) => t.id === id);
      if (lesson) ask = { about: `${lesson.title}. ${lesson.scene}`, not };
      else if (topic) ask = { about: topic.name, not };
    }
    if (!ask) return Response.json({ error: "That story could not be found." }, { status: 404 });
    return Response.json({ story: { ...(await writeStory(language, ask)), source } });
  } catch (error) {
    if (error instanceof CoachError) return Response.json({ error: error.message }, { status: 502 });
    console.error(error);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}

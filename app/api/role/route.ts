// POST /api/role: Yap's next line in a role play (want: "reply"), or a look back at all of it (want: "review").
import { CoachError } from "@/lib/ai/ask";
import { playRole, reviewRole } from "@/lib/ai/role";
import { guard } from "@/lib/guard";
import { SCENES } from "@/lib/scenes";
import { roleRequestSchema } from "@/lib/schema";

export async function POST(request: Request) {
  const refused = await guard();
  if (refused) return refused;
  const body = roleRequestSchema.safeParse(await request.json().catch(() => null));
  const scene = body.success && SCENES.find((s) => s.id === body.data.scene);
  if (!body.success || !scene) return Response.json({ error: "This role play could not be read. Please start again." }, { status: 400 });
  const { want, language, turns } = body.data;
  try {
    return Response.json(want === "reply" ? await playRole(scene, language, turns) : await reviewRole(scene, language, turns));
  } catch (error) {
    if (error instanceof CoachError) return Response.json({ error: error.message }, { status: 502 });
    console.error(error);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}

// POST /api/enter { code }: the right access code gets a cookie that opens the app for 90 days.
import { cookies } from "next/headers";
import { z } from "zod";
import { COOKIE, isCode, isSetUp, pass } from "@/lib/access";

const schema = z.object({ code: z.string().max(200) });

export async function POST(request: Request) {
  if (!isSetUp()) return Response.json({ error: "The access code is not set up yet. Add ACCESS_CODE (12 characters or more) to the app’s settings." }, { status: 503 });
  const body = schema.safeParse(await request.json().catch(() => null));
  if (!body.success || !isCode(body.data.code)) {
    await new Promise((done) => setTimeout(done, 1000)); // makes guessing slow
    return Response.json({ error: "That code is not right. Please try again." }, { status: 401 });
  }
  (await cookies()).set(COOKIE, pass(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 90 * 24 * 60 * 60 });
  return Response.json({ ok: true });
}

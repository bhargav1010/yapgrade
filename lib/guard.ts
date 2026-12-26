// Server only: every API route calls this first. Returns the refusal, or null when you may go on.
import { cookies } from "next/headers";
import { COOKIE, mayEnter } from "./access";

export async function guard(): Promise<Response | null> {
  if (mayEnter((await cookies()).get(COOKIE)?.value)) return null;
  return Response.json({ error: "Please reload the page and enter your access code." }, { status: 401 });
}

// GET /api/today: the headlines and facts for the Learn section.
import { connection } from "next/server";
import type { TodayItem } from "@/lib/stories";
import { today } from "@/lib/today";
import { guard } from "@/lib/guard";

export async function GET() {
  const refused = await guard();
  if (refused) return refused;
  await connection(); // always ask for the current day, never one saved while building the app
  try {
    const items = (await today()).map(({ id, kind, text, when }): TodayItem => ({ id, kind, text, when }));
    return Response.json({ items });
  } catch (error) {
    console.error("Wikipedia:", error);
    return Response.json({ items: [] }, { status: 502 });
  }
}

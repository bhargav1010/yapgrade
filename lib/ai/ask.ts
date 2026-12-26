// Server only: asks the language model and gets back data in the shape we need.
import { z } from "zod";
import { askGoogle, CoachError, TEXT_MODELS } from "./gemini";

export { CoachError };

export type Message = { role: "system" | "user" | "assistant"; content: string; audio?: string }; // audio = a WAV, as base64

async function ask(messages: Message[], schema: z.ZodType, temperature: number, models: string[], timeout?: number): Promise<string> {
  const parts = await askGoogle(models, {
    systemInstruction: { parts: messages.filter((m) => m.role === "system").map((m) => ({ text: m.content })) },
    contents: messages.filter((m) => m.role !== "system").map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }, ...(m.audio ? [{ inlineData: { mimeType: "audio/wav", data: m.audio } }] : [])],
    })),
    generationConfig: { temperature, responseMimeType: "application/json", responseJsonSchema: z.toJSONSchema(schema) }, // the reply must fit this shape
  }, timeout);
  return parts.map((p) => p.text ?? "").join("");
}

// Models sometimes send one list item too many. Cut lists to size instead of refusing the whole reply.
function parse<T>(content: string, schema: z.ZodType<T>, limits: Record<string, number>): T | null {
  try {
    const data = JSON.parse(content);
    for (const [key, max] of Object.entries(limits)) if (Array.isArray(data[key])) data[key] = data[key].slice(0, max);
    const result = schema.safeParse(data);
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

// A model's output is never guaranteed, so validate it and retry once.
export async function askForJson<T>(messages: Message[], schema: z.ZodType<T>, { temperature = 0.2, limits = {}, models = TEXT_MODELS, timeout }: { temperature?: number; limits?: Record<string, number>; models?: string[]; timeout?: number } = {}): Promise<T> {
  for (let attempt = 0; attempt < 2; attempt++) {
    const reply = parse(await ask(messages, schema, temperature, models, timeout), schema, limits);
    if (reply) return reply;
  }
  throw new CoachError("The coach sent a reply I could not read. Please try again.");
}

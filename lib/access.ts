// Server only: the access code that keeps strangers from using up your free Gemini limit.
// Online, nothing works until ACCESS_CODE is set. On your own computer it is optional.
import { createHmac, timingSafeEqual } from "node:crypto";

export const COOKIE = "yapgrade-access";
const SHORTEST = 12; // a short code could be guessed

const code = () => process.env.ACCESS_CODE?.trim() ?? "";
export const needsCode = () => code() !== "" || process.env.NODE_ENV === "production";
export const isSetUp = () => code().length >= SHORTEST;

// The cookie holds this, never the code itself. A new code makes every old cookie useless.
export const pass = () => createHmac("sha256", code()).update("yapgrade access").digest("hex");

// Compares in constant time, so how long it takes says nothing about how close a guess was.
const same = (a: string, b: string) => {
  const hash = (s: string) => createHmac("sha256", "compare").update(s).digest();
  return timingSafeEqual(hash(a), hash(b));
};
export const isCode = (guess: string) => isSetUp() && same(guess.trim(), code());
export const mayEnter = (cookie: string | undefined) => !needsCode() || (isSetUp() && same(cookie ?? "", pass()));

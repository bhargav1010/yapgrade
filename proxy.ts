// Runs before every page: without the access code you only see the page that asks for it.
// This is just the way there. The API routes check the code again themselves (lib/guard.ts).
import { NextResponse, type NextRequest } from "next/server";
import { COOKIE, mayEnter } from "@/lib/access";

export function proxy(request: NextRequest) {
  const inside = mayEnter(request.cookies.get(COOKIE)?.value);
  const asking = request.nextUrl.pathname === "/enter";
  if (inside === asking) return NextResponse.redirect(new URL(inside ? "/" : "/enter", request.url));
}

// Not for the API, the app's own files, or the icons.
export const config = { matcher: ["/((?!api/|_next/|icon|apple-icon|favicon).*)"] };

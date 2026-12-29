import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
// Fonts are installed from npm and served by our own app, so no Google request is needed.
import "@fontsource/lato/400.css";
import "@fontsource/lato/700.css";
import "@fontsource/lato/900.css"; // headings
import "./fonts/icons.css"; // line icons for the topics, see scripts/emoji-font.py
import "./globals.css";

export const metadata: Metadata = {
  title: "Yapgrade: Daily English Speaking Coach",
  description: "Practise speaking richer, clearer, more natural English.",
  robots: { index: false, follow: false }, // a private app: keep it out of search engines
};

// The root layout wraps every page, like AppComponent with a <router-outlet> in Angular.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        {/* The gradient that fills the drawings. SVGs all over the app point to it by its id. */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <linearGradient id="blend" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--color-accent)" />
            <stop offset="0.5" stopColor="var(--color-mid)" />
            <stop offset="1" stopColor="var(--color-warm)" />
          </linearGradient>
        </svg>
        <SiteHeader />
        <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 lg:px-12">{children}</main>
      </body>
    </html>
  );
}

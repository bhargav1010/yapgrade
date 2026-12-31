import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
// Fonts are installed from npm and served by our own app, so no Google request is needed.
import "@fontsource/lato/400.css";
import "@fontsource/lato/700.css";
import "@fontsource/lato/900.css";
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
        <SiteHeader />
        <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 lg:px-12">{children}</main>
      </body>
    </html>
  );
}

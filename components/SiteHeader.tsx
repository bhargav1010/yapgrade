"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import LanguagePicker from "./LanguagePicker";
import Logo from "./Logo";
import Robot from "./Robot";
import { CHAT, openTopic, hopWithYap, TOPIC_EVENT } from "@/lib/openTopic";

function subscribe(changed: () => void) {
  window.addEventListener("popstate", changed);
  window.addEventListener(TOPIC_EVENT, changed);
  return () => {
    window.removeEventListener("popstate", changed);
    window.removeEventListener(TOPIC_EVENT, changed);
  };
}

// Stays at the top while the page scrolls, so Yap is one tap away.
export default function SiteHeader() {
  const pathname = usePathname();
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => "");
  const home = pathname === "/";
  const chatting = home && hash === `#${CHAT}`;

  // Already on the main screen: change what it shows instead of loading the page again.
  const stay = (e: React.MouseEvent, change: () => void) => {
    if (!home || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    change();
  };

  if (pathname === "/enter") return null; // nothing to open before the code is entered

  return (
    <header className="site-header sticky top-0 z-20 border-b border-line ">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center gap-3 px-4 sm:px-8 lg:px-12">
        <Link href="/" className="logo-link flex min-h-11 items-center gap-2 text-2xl font-black text-ink"
          onClick={(e) => stay(e, () => {
            if (chatting) return hopWithYap(null);
            openTopic(null);
            window.scrollTo(0, 0);
          })}>
          <Logo />Yapgrade
        </Link>
        <span className="hidden text-sm text-muted sm:block">Yap more, stumble less.</span>
        {/* Gone during the chat: Yap has hopped into it. The way back is "All topics" at the top left of the chat. */}
        {!chatting && (
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
          {/* A story from the chat has its own language, so there is nothing to pick. */}
          {!hash.startsWith("#tale-") && <LanguagePicker />}
          <Link href={`/#${CHAT}`} className="yap-button" onClick={(e) => stay(e, () => hopWithYap(CHAT))}>
            <Robot className="w-11" /><span>Chat<span className="hidden sm:inline"> with Yap</span></span>
          </Link>
          </div>
        )}
      </div>
    </header>
  );
}

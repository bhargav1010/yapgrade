import { flushSync } from "react-dom";

// What the main screen shows lives in the address: / is the list, /#travel a topic, /#chat the chat.
// Changing it with pushState does not tell anyone, so we send our own event for components to hear.
export const TOPIC_EVENT = "topicchange";
export const CHAT = "chat";

// "quiet" skips the usual screen animation, because hopWithYap below brings its own.
export function openTopic(id: string | null, quiet = false) {
  window.history.pushState(null, "", id ? `/#${id}` : "/");
  window.dispatchEvent(new CustomEvent(TOPIC_EVENT, { detail: { quiet } }));
}

// The robot on the screen right now: in the header, or the lowest one in the chat.
function findYap() {
  return [...document.querySelectorAll<SVGElement>(".robot")]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
    })
    .at(-1);
}

// Moves between the topics and the chat. The browser is told that the robot before and the robot
// after are the same thing, so Yap hops from one place to the other. The rest is in motion.css.
export function hopWithYap(id: string | null) {
  const change = () => {
    openTopic(id, true);
    window.scrollTo(0, 0);
  };
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return change();

  const root = document.documentElement;
  const before = findYap();
  let after: SVGElement | undefined;
  before?.style.setProperty("view-transition-name", "yap");
  root.dataset.hop = id ? "in" : "out";
  const hop = document.startViewTransition(() => {
    before?.style.removeProperty("view-transition-name");
    flushSync(change);
    after = findYap();
    after?.style.setProperty("view-transition-name", "yap");
  });
  // "finished" also settles when a second click cuts the animation short.
  hop.ready.catch(() => {});
  hop.finished.finally(() => {
    after?.style.removeProperty("view-transition-name");
    delete root.dataset.hop;
  });
}

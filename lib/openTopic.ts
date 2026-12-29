import { flushSync } from "react-dom";

// What the main screen shows lives in the address: / is the list, /#travel a topic, /#chat the chat.
// Changing it with pushState does not tell anyone, so we send our own event for components to hear.
export const TOPIC_EVENT = "topicchange";
export const CHAT = "chat";

// "quiet" skips the usual screen animation, because switchChat below brings its own.
export function openTopic(id: string | null, quiet = false) {
  window.history.pushState(null, "", id ? `/#${id}` : "/");
  window.dispatchEvent(new CustomEvent(TOPIC_EVENT, { detail: { quiet } }));
}

// Moves between the topics and the chat with a quick fade.
export function switchChat(id: string | null) {
  const change = () => {
    openTopic(id, true);
    window.scrollTo(0, 0);
  };
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return change();
  // "ready" fails when a second click cuts the fade short, which is fine.
  document.startViewTransition(() => flushSync(change)).ready.catch(() => {});
}

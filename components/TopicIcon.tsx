import TopicDoodle from "./TopicDoodle";
import type { Topic } from "@/lib/topics";

// The ten headliners have a drawn character. Every other topic has a line icon.
export default function TopicIcon({ topic, className = "" }: { topic: Topic; className?: string }) {
  if (!topic.icon) return <TopicDoodle id={topic.id} className={`shrink-0 ${className}`} />;
  return <span className={`glyph ${className}`} aria-hidden="true"><span className="glyph-char">{topic.icon}</span></span>;
}

import { Fragment } from "react";
import { diffWords } from "@/lib/diff";

export const removedStyle = "rounded-md bg-error-bg px-1.5 text-error line-through";
export const addedStyle = "rounded-md bg-success-bg px-1.5 font-bold text-success no-underline";

const TURN = 700; // milliseconds for one fix
const MOST = 4500; // for all of them, so a long answer does not keep you waiting

// Your words with the fixes marked: old words struck through, new ones beside them.
// play = one fix after the other: the mistake is crossed out, then the right words arrive.
export default function Fixed({ original, corrected, play }: { original: string; corrected: string; play?: boolean }) {
  const changes = diffWords(original, corrected);
  const fixes = changes.filter((c) => !("same" in c));
  const turn = Math.min(TURN, MOST / Math.max(1, fixes.length));
  return changes.map((change, i) => {
    const wait = 500 + fixes.indexOf(change) * turn;
    const at = (more: number) => ({ "--wait": `${Math.round(wait + more)}ms`, "--i": Math.min(i, 12) }) as React.CSSProperties;
    const come = play ? "fix-in" : "fix";
    return (
      <Fragment key={i}>
        {"same" in change ? (
          change.same
        ) : (
          <>
            {change.removed && <del className={`${removedStyle} ${play ? "undo" : ""}`} style={at(0)}>{change.removed}</del>}
            {change.removed && change.added && <span aria-label="becomes" className={play ? "fix-in" : undefined} style={at(turn * .4)}> → </span>}
            {change.added && <ins className={`${addedStyle} ${come}`} style={at(change.removed ? turn * .4 : 0)}>{change.added}</ins>}
          </>
        )}{" "}
      </Fragment>
    );
  });
}

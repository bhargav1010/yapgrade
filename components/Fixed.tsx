import { Fragment } from "react";
import { diffWords } from "@/lib/diff";

export const removedStyle = "rounded bg-error-bg px-1 text-error line-through";
export const addedStyle = "rounded bg-success-bg px-1 font-bold text-success no-underline";

// Your words with the fixes marked: old words struck through, new ones popping in.
export default function Fixed({ original, corrected }: { original: string; corrected: string }) {
  return diffWords(original, corrected).map((change, i) => (
    <Fragment key={i}>
      {"same" in change ? (
        change.same
      ) : (
        <>
          {change.removed && <del className={removedStyle}>{change.removed}</del>}
          {change.removed && change.added && <span aria-label="becomes"> → </span>}
          {change.added && <ins className={`${addedStyle} fix`} style={{ "--i": Math.min(i, 12) } as React.CSSProperties}>{change.added}</ins>}
        </>
      )}{" "}
    </Fragment>
  ));
}

// Did your voice do what the exercise asks? Everything is measured in the browser.
import { findPauses } from "./delivery";
import { ending, FLAT, LIVELY, peakAt, type Voice } from "./modulation";
import type { Take } from "./tunes";

const PAUSE = 0.6; // seconds

// yap = the same line said by Yap, or null when there is no recording of it.
export function checkTake(take: Take, samples: Int16Array, mine: Voice, yap: Voice | null): { ok: boolean; say: string } {
  const good = (say: string) => ({ ok: true, say });
  const again = (say: string) => ({ ok: false, say });
  switch (take.goal) {
    case "lively": {
      const wanted = Math.min(LIVELY, Math.max(FLAT + 1, (yap?.movement ?? LIVELY) * 0.7));
      return mine.movement >= wanted ? good("Your voice really moved.") : again("It still sounds a bit flat. Exaggerate: go much higher on the main word.");
    }
    case "calm":
      return mine.movement <= Math.max(LIVELY + 1, (yap?.movement ?? 0) * 1.2) ? good("Steady and calm.") : again("Your voice jumps around. Keep it lower and more even.");
    case "up":
      return ending(mine) > 3 ? good("Your voice climbed at the end.") : again("It did not climb at the end. Lift the last word more.");
    case "down":
      return ending(mine) < -0.5 ? good("Your voice came down at the end.") : again("It did not come down at the end. Drop the last word lower.");
    case "pause":
      return findPauses(samples, PAUSE).pauses.length ? good("That silence worked.") : again("I heard no real pause. Stop for a full second at the dots.");
    case "peak": {
      if (!yap) return mine.movement >= FLAT ? good(`Your voice moved. Was “${take.strong}” the highest word?`) : again(`Quite flat. Say “${take.strong}” much higher than the rest.`);
      const off = peakAt(mine) - peakAt(yap);
      return Math.abs(off) < 0.2 ? good("Your highest note is in the same place as Yap’s.") : again(`Your highest note came ${off < 0 ? "earlier" : "later"} than Yap’s. Lift only “${take.strong}”.`);
    }
  }
}

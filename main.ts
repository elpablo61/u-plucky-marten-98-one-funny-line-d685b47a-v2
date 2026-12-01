import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Funny Line — a single micro-anecdote, written fresh for this entry.
// Named person, a specific time and place, one sensory detail, one small
// reveal at the end. No metaphor, no explanation of the joke.
const LINE =
  "At 5:40, on the school bus, Pak Udin the driver folded his own jacket over your knees \u2014 you were seven, half-asleep on your mother's shoulder, and the jacket smelled of rain.";

// Guard: the entry is exactly one line — never write an empty or
// multi-line file if the constant is ever edited by mistake.
if (!LINE || LINE.includes("\n") || !LINE.endsWith(".")) {
  throw new Error("LINE must be a single non-empty sentence ending with a period.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

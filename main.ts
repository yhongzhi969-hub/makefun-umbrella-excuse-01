// The umbrella speaks for itself: it did not vanish, it retired.
// Voice first, then the twist about the taxi appointment from July.
// Revision: resubmitted with the current kit; entry text unchanged.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse = [
  "I didn't vanish, I retired mid-storm: one more gust and I'd have",
  "opened inside-out, taken the bus stop with me, and become modern art.",
  "You left me in a taxi in July; I simply kept the appointment.",
].join(" ");

// Umbrella budget check: one line, inside the 280-character cap.
if (excuse.length > 280) {
  throw new Error("umbrella excuse over budget: " + excuse.length);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");

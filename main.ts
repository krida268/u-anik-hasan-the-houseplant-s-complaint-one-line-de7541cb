// The Houseplant's Complaint, One Line — entry program.
// Writes one text message from a neglected houseplant to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line (revised): opens on the thirst itself (seven days dry), then a
// deadpan accusation with a twist — "low-maintenance" was a description of
// the plant, not a challenge for the owner to test. Strongest word last.
const LINE =
  "Seven days dry. You call me low-maintenance — that was a description, not a challenge.";

// Gate guard: the sealed scorer accepts 1-140 UTF-8 characters, one line.
// The program is deterministic: no network, no randomness, no clock reads.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error("entry line violates the gate");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

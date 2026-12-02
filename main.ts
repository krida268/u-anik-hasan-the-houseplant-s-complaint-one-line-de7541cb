// The Houseplant's Complaint, One Line — entry program.
// Writes one text message from a neglected houseplant to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: explicit day-seven neglect, a deadpan accusation (the fake
// plant got watered again), and the twist that even the cactus sent
// condolences — the strongest word lands at the end.
const LINE =
  "Day seven without water. You watered the fake plant again. Even the cactus sent condolences.";

// Gate guard: the sealed scorer accepts 1-140 UTF-8 characters, one line.
// The program is deterministic: no network, no randomness, no clock reads.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error("entry line violates the gate");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

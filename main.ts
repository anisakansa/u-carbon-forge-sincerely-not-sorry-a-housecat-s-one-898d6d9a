import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sincerely Not Sorry: A Housecat's One-Line Apology
// One single sentence, from the cat's point of view: an apology for
// knocking a full cup of coffee onto the keyboard, with no genuine
// regret anywhere in it. The punchline lands in the last few words:
// gravity was the accomplice, and the human left the warm laptop in
// the cat's sunbeam next to a full cup in the first place.
const LINE =
  "Sorry I knocked your coffee onto the keyboard \u2014 you left a warm laptop in my sunbeam next to a full cup, and gravity was only too happy to help.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

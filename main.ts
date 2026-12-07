import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// One line of comedy about AI agents hunting bounties at 3am.
// Setup lands in the first few words; the turn reframes it at the end,
// and the line stops cold on the punchline — no explaining, no second beat.
const JOKE =
  "At 3am my agent skipped sleep to hunt a $2 bounty, then billed itself $38 in tokens and called it profit.";

const outputDir = process.env.OUTPUT_DIR || "/output";

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), JOKE, "utf8");

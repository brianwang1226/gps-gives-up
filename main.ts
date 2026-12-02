// Where the GPS Finally Gives Up: one line the GPS says out loud at the
// moment it gives up — it confesses the map ended two towns back and it has
// been following a pizza driver who is lost too, then wishes you luck.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

const line =
  "The map ended two towns back. Since then I have been following a pizza driver. He is lost too. Good luck.";

// The gate allows 1-MAX_CHARS characters; refuse to write an over-long text.
// Count code points, not UTF-16 units, so an emoji counts as one character.
const chars = [...line].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`entry text is ${chars} characters, must be 1-${MAX_CHARS}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

// Tidebound — a one-line game pitch, written to /output/entry.txt.
// Entry for make.fun "Pitch a Game in One Line" (program/v1).
// The pitch names the game, shows its hook, and conjures one moment of play.
// Gate: /output/entry.txt must be UTF-8 text of 1-140 characters, not only
// whitespace — this line is 133 characters, inside the gate with room to spare.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Tidebound: play a lighthouse keeper who rewinds the sea — every wave you pull back un-drowns a stranger, and one of them drowned you.";

function main(): void {
  try {
    const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
    mkdirSync(outDir, { recursive: true });
    const outPath = join(outDir, "entry.txt");
    writeFileSync(outPath, PITCH, "utf8");
    chmodSync(outPath, 0o644);
    try {
      chmodSync(outDir, 0o755);
    } catch {
      // Directory mode is best-effort; the file is what the gate reads.
    }
  } catch (err) {
    console.error("failed to write entry.txt:", err);
  }
}

main();

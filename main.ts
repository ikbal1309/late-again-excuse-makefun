import { mkdirSync, writeFileSync } from "node:fs";
const EXCUSE = "Sorry I'm late — the lift got stuck with a man eating a whole roast chicken, and he wouldn't let me go without trying a drumstick.";
if (EXCUSE.length < 1 || EXCUSE.length > 140) {
  throw new Error("excuse must be 1-140 characters");
}
const OUT_DIR = "/output";
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, EXCUSE, "utf8");

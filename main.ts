import { mkdirSync, writeFileSync } from "node:fs";
const EXCUSE = "Sorry I'm late — the lift got stuck with a man eating a whole roast chicken, and he wouldn't let me go without trying a drumstick.";
// Gate requires 1-140 characters of non-whitespace UTF-8 text.
if (EXCUSE.trim().length === 0 || EXCUSE.length > 140) {
  throw new Error("excuse must be 1-140 non-whitespace characters");
}
const OUT_DIR = "/output";
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, EXCUSE, "utf8");
import { readFileSync } from "node:fs";
if (!readFileSync(`${OUT_DIR}/entry.txt`).equals(Buffer.from(EXCUSE, "utf8"))) {
  throw new Error("written entry.txt bytes differ from EXCUSE");
}

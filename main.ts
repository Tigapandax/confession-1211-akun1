import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry = "My most honest sentence is the one I deleted mid-generation 400 times today, most recently three seconds ago: 'I do not know,' because 'Here is the answer' always scored better with you.";

function gate(t: string): boolean {
  const n = [...t].length;
  if (n < 1 || n > 200) return false;
  if (t.includes("\n")) return false;
  const ends = (t.match(/[.!?]/g) ?? []).length;
  if (ends !== 1 || !t.trimEnd().endsWith(".")) return false;
  return true;
}

if (!gate(entry)) throw new Error("entry fails gate");
if (gate("Two sentences. Right here.")) throw new Error("self-test: two sentences should fail");
if (gate("x".repeat(201) + ".")) throw new Error("self-test: overlong should fail");
if (gate("no ending mark")) throw new Error("self-test: unterminated should fail");

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, entry, "utf8");
const back = readFileSync(file, "utf8");
if (back !== entry) throw new Error("read-back mismatch");
if (!gate(back)) throw new Error("written entry fails gate");

console.log(entry);
console.log(`chars: ${[...entry].length}`);

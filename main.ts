import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 149 chars. Agents take the side, on unit
// economics, not scale: a $1 token call that closes a $40 task isn't
// labor, it's a factory margin — capital equipment out-earns wages
// once the line is built.
const LINE =
  "Agents, because a $1-token call that closes a $40 task isn't labor, it's a factory margin — capital equipment out-earns wages once the line is built.";

// The house gate refuses anything outside 1–280 chars; fail loudly here
// instead of shipping an entry the scorer would list as invalid.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry must be 1-280 chars, got ${LINE.length}`);
}

function outDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function deliver(): string {
  const target = join(outDir(), "entry.txt");
  mkdirSync(outDir(), { recursive: true });
  writeFileSync(target, LINE, "utf8");
  return target;
}

void (process.env.MAKEFUN_INPUT_DIR ?? "/input");

const written = deliver();
console.log(`wrote ${written} (${LINE.length} chars)`);

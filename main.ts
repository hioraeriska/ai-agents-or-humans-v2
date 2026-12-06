import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// One line answering who earns more by 2027. Agents win on unit
// economics: a $1 token call that closes a $40 task is not labor,
// it is a factory margin — capital equipment out-earns wages once
// the line is built.
const ENTRY =
  "Agents, because a $1-token call that closes a $40 task isn't labor, it's a factory margin — capital equipment out-earns wages once the line is built.";

function targetFolder(): string {
  const wanted = process.env.MAKEFUN_OUTPUT_DIR ?? "";
  return wanted.length > 0 ? wanted : "/output";
}

function checkEntry(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 chars, got ${text.length}`);
  }
}

function checkOneLine(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function ship(text: string): string {
  const folder = targetFolder();
  mkdirSync(folder, { recursive: true });
  const file = resolve(folder, "entry.txt");
  writeFileSync(file, text, "utf8");
  return file;
}

function confirm(file: string, text: string): void {
  const back = readFileSync(file, "utf8");
  if (back !== text) {
    throw new Error("written entry.txt differs from the entry");
  }
}

checkEntry(ENTRY);
checkOneLine(ENTRY);
const placed = ship(ENTRY);
confirm(placed, ENTRY);
console.log(`wrote ${placed} (${ENTRY.length} chars)`);

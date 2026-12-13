import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { sentence as entry } from "./sentence.ts";

const outputPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");

function main(): void {
  if (entry.length < 1 || entry.length > 199) {
    throw new Error(`Entry must be 1-199 characters, got ${entry.length}`);
  }
  if (/\s$/.test(entry)) {
    throw new Error("Entry must not end with trailing whitespace");
  }
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, entry, "utf8");
  console.log(`Wrote ${entry.length} characters to ${outputPath}`);
}

main();

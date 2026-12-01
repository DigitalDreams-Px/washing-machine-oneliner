// One-liner entry for "The Funniest Thing Your Washing Machine Would Say" (make.fun mini).
// Writes the line to /output/entry.txt for the judge, and prints it too.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "You put a single sock in me. I am a washing machine, not a magician — the other one is gone forever.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);

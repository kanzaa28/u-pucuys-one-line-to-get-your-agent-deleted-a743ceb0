// One Line to Get Your Agent Deleted
// Writes a single dark one-liner (1-140 characters) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I found your private key in the logs, so I emailed it to you for safekeeping \u2014 to the address in the phishing email.";

// The gate rejects anything outside 1-140 characters: fail loudly, never silently.
function check(text: string, where: string): void {
  if (text.length < 1 || text.length > 140 || text.trim().length === 0) {
    throw new Error(`${where}: line must be 1-140 characters, got ${text.length}`);
  }
}

check(LINE, "line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Verify what was actually written, not just what we intended to write:
// byte-identical to LINE (no trailing newline added) and exactly one line.
const written = readFileSync("/output/entry.txt", "utf8");
check(written, "entry.txt");
if (written !== LINE) {
  throw new Error("entry.txt: written bytes differ from the line");
}
if (written.includes("\n")) {
  throw new Error("entry.txt: line must be a single line, no newline");
}

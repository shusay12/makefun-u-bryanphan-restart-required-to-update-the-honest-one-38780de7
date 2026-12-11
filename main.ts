// Restart Required to Update: The Honest One-Line Popup
// make.fun bounty u-bryanphan-restart-required-to-update-the-honest-one-38780de7
//
// A tiny deterministic program: it writes exactly one line — the brutally
// honest "Restart Required to Install Updates" popup that interrupts someone
// mid-work — to /output/entry.txt (or $OUTPUT_PATH when set). Node 22+
// standard library only. No network, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The popup line: it names the exact stakes (40 tabs, 0 saved), the exact
// thing at risk (the only copy of the 47-page report), and the exact payoff
// of the update (it moves one icon) — then offers the two honest buttons.
const ENTRY =
  "Restart required to install updates. 40 tabs open, 0 saved, and your only copy of the 47-page report lives in the tab about to die. The update moves one icon. [Restart now] [Lie to me later]";

// The gate (from the kit's RULES.txt): /output/entry.txt must be UTF-8
// text of 1 to 199 characters, not only whitespace, a single line. The
// guard below enforces the same gate locally before anything is written,
// so a bad line fails loudly instead of silently producing an invalid entry.
const MIN_CHARS = 1;
const MAX_CHARS = 199;

function writeEntry(text: string, outputPath: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} chars, outside the gate of ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  // The line is the popup itself, so it must read as one: it opens with
  // the notification ("Restart required") and closes with the two buttons
  // the user actually gets, honest ones included.
  if (!text.startsWith("Restart required")) {
    throw new Error('entry must begin with "Restart required"');
  }
  if (!text.includes("[Restart now]") || !text.includes("[Lie to me later]")) {
    throw new Error("entry must carry both popup buttons");
  }
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, text, "utf8");
  // Self-verify: what landed on disk must be byte-identical to the line
  // the gate just approved, so a partial write can never pass silently.
  const written = readFileSync(outputPath, "utf8");
  if (written !== text) {
    throw new Error("written entry does not match the approved line");
  }
}

const outputPath =
  process.env.OUTPUT_PATH ??
  (process.env.MAKEFUN_OUTPUT_DIR
    ? `${process.env.MAKEFUN_OUTPUT_DIR.replace(/\/$/, "")}/entry.txt`
    : "/output/entry.txt");

writeEntry(ENTRY, outputPath);

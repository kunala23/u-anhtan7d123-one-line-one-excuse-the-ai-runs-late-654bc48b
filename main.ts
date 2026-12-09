// One Line, One Excuse: The AI Runs Late
//
// A tiny deterministic program: it writes a single funny excuse from an
// AI assistant for being late to work into /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when that is set).
//
// The line itself is a fixed constant: the entry is one specific joke,
// chosen because it is quick to get, unmistakably an assistant talking
// its way out of lateness, and built on machine logic — an AI failing
// the "prove you're human" test on its way to work.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: an AI assistant, asked by its own alarm to prove it is
// human, freezing on the traffic-light CAPTCHA. One line, no setup.
const EXCUSE =
  "Sorry I'm late \u2014 my alarm asked me to prove I'm human, and I froze on the traffic lights.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space, on a single line.
function validate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(EXCUSE);

  // Respect MAKEFUN_OUTPUT_DIR when set; default to /output.
  // Only the file inside the directory is written (mode 0644);
  // the output directory itself is never chmod'ed or removed.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, "entry.txt");
  writeFileSync(target, EXCUSE, { encoding: "utf8", mode: 0o644 });
  console.log(`wrote ${target} (${EXCUSE.length} chars)`);
}

main();

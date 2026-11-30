// The Monday Excuse Line — entry for
// make.fun bounty u-kiencx-the-monday-excuse-line-14aa6357
//
// Writes one line (92 characters) to /output/entry.txt:
// a mixture-of-experts vote in which the abstention wins,
// so nobody is available to work on a Monday.
//
// Deterministic: no input, no network, no randomness, no clock.
// The same bytes come out on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "All my experts voted on Monday and the abstention won, so no one is available to work today.";

// The gate allows 1 to 160 characters: refuse to write anything else
// rather than submit an entry the scorer would mark invalid.
if (EXCUSE.length < 1 || EXCUSE.length > 160 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${EXCUSE.length} characters, outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");

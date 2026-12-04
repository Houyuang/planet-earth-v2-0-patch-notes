// main.ts — tiny launcher for this make.fun entry.
//
// Its single job is to hand the stored entry text to whoever runs
// it: find entry.txt in this file's own directory, load it as an
// opaque chunk of bytes, and push that chunk to stdout untouched.
//
// Node 22 runs this TypeScript source directly, and everything
// below comes from the Node standard library — no dependencies.
//
// Failure contract: if entry.txt cannot be read, nothing is
// written to stdout, an explanation goes to stderr, and the
// process exits with code 1.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Anchor the lookup to this module rather than to the caller's
// current directory, so the entry is found no matter where the
// process happens to be started from.
const here = dirname(fileURLToPath(import.meta.url));
const target = join(here, "entry.txt");

let payload: Buffer;

try {
  payload = readFileSync(target);
} catch (failure) {
  // Keep stdout clean on the error path: explain the problem on
  // stderr instead, then signal failure through the exit code.
  const reason =
    failure instanceof Error ? failure.message : String(failure);
  console.error(`main.ts: cannot read entry file (${target}): ${reason}`);
  process.exit(1);
}

// Write the buffer as-is. Decoding it into a string, trimming it,
// or appending a newline would all change the bytes, so none of
// that happens here — stdout receives exactly what the file holds.
process.stdout.write(payload);

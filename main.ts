// Entry printer for the Planet Earth v2.0 patch-notes submission.
//
// What this script does, in one sentence: it reads the entry.txt file
// sitting in the same folder as this script and copies those bytes
// to stdout exactly as they are stored on disk.
//
// The path is derived from this module's own location, so the
// working directory of whoever launches the script is irrelevant.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Turn this module's URL back into a plain filesystem path, then
// point at the data file that ships beside the source.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const entryPath = join(scriptDir, "entry.txt");

let bytes: Buffer;
try {
  bytes = readFileSync(entryPath);
} catch (err) {
  // Nothing may leak onto stdout when the read fails: diagnostics
  // belong on stderr, and the exit status must signal the failure.
  const detail = err instanceof Error ? err.message : `${err}`;
  console.error(`entry printer: unable to read ${entryPath}: ${detail}`);
  process.exit(1);
}

// Emit the buffer untouched — no decoding to a string, no trimming,
// and no trailing newline added on top of what the file contains.
// (Runs natively under Node 22, which executes TypeScript source
// directly; no build step and no third-party packages involved.)
process.stdout.write(bytes);

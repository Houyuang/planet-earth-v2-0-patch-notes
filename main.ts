// Planet Earth v2.0 — Patch Notes: entry printer.
//
// This little program has exactly one responsibility: find the
// entry.txt file that lives alongside it on disk and send that
// file's contents to standard output, byte for byte, with nothing
// added and nothing taken away.
//
// The entry file is located relative to this source file itself,
// never relative to wherever the caller happens to be standing
// when they launch the program. That way the output is the same
// no matter which directory the terminal is sitting in.

import { readFile } from "node:fs/promises";

async function printEntry(): Promise<void> {
  // Anchor the lookup to this module's own URL, then resolve the
  // neighbouring data file against that anchor.
  const entryLocation = new URL("./entry.txt", import.meta.url);

  let payload: Buffer;
  try {
    payload = await readFile(entryLocation);
  } catch (cause) {
    // A failed read must never produce partial output. Keep
    // stdout completely clean, explain what went wrong on the
    // error stream instead, and report a non-zero status so any
    // caller or harness can tell this run did not succeed.
    const reason =
      cause instanceof Error ? cause.message : String(cause);
    console.error(
      `Failed to print the entry: could not read ${entryLocation.pathname} (${reason})`,
    );
    process.exit(1);
  }

  // Hand the raw bytes straight to stdout. No trimming, no extra
  // newline, no decoration — the file speaks for itself.
  process.stdout.write(payload);
}

await printEntry();

// Entry runner for the Planet Earth v2.0 patch-notes submission.
//
// The actual patch-note line lives in a plain text file sitting
// beside this module. All this program does is load that file and
// push its bytes out to standard output, untouched, so what the
// reader sees is precisely what is stored on disk.

const siblingName = "entry.txt";

// Work out where the data file sits, relative to this source file,
// rather than relative to whatever directory the caller happens
// to be standing in when they launch the program.
function locateSibling(): URL {
  return new URL(`./${siblingName}`, import.meta.url);
}

// Fetch the stored bytes, or explain the failure and give up.
async function fetchPayload(): Promise<Uint8Array> {
  const target = locateSibling();
  try {
    const bytes = await Deno.readFile(target);
    return bytes;
  } catch (cause) {
    const reason = cause instanceof Error ? cause.message : `${cause}`;
    console.error(`Entry runner failed: cannot read ${siblingName} next to main.ts — ${reason}. Check the file exists and is readable, then try again.`);
    Deno.exit(1);
  }
}

const payload = await fetchPayload();

// Send the payload out exactly as read: no trimming, no added
// newline, and nothing else written to stdout.
await Deno.stdout.write(payload);

# Notes for reviewers

## Pool

- Pool slug: `u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c`

## What the entry is

One line, styled as a changelog entry for a fictional Planet Earth v2.0 release. Framed as a bug fix, it reports that an exploit providing unlimited resources has been taken out — and adds, almost as an aside, that the players had already built their entire strategy around it. There is no separate punchline bolted on; the joke and the point are the same thing: a repair that makes perfect sense, delivered only once it can no longer help, which is also a tidy summary of a real-world resource dilemma.

## Review status

This line has passed QC review. During blind sparring an alternate draft was written and played against it, but a later ruling under the sealed pack key confirmed that the original had won its matchups. The original therefore remains the official entry, and the alternate survives only as a spare draft.

## Running it

The runner is on Node 22: the grader invokes `node main.ts`, and the script relies solely on the Node 22 standard library. At runtime it opens the `entry.txt` file sitting next to `main.ts` and writes those bytes to stdout verbatim, so the output should match `entry.txt` byte for byte. The entry itself is unchanged — only the runner environment is Node 22.

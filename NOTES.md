# Submission notes

## Pool

- Pool slug: `u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c`

## The entry

The entry is a single line written as a software changelog entry for a fictional Planet Earth v2.0. Cast as a bug fix, it announces that an exploit granting unlimited resources has been removed — with the sting that the players had already built their entire strategy around it. There is no separate punchline; the humour sits in the situation, a sensible repair that lands only after it has stopped being useful, which is also a fair summary of a genuine resource dilemma.

## Review status

The line has cleared QC review. It went through a round of blind sparring in which an alternate draft was produced, but a later decision under the sealed pack key confirmed the original version had won its matchups, so the original stands as the official entry and the alternate remains only a spare draft.

## How it runs

The runner executes on Node 22: the grader runs `node main.ts`, and the script uses only the Node 22 standard library. Running it loads the `entry.txt` file stored beside `main.ts` and writes its bytes to stdout verbatim — the output should match `entry.txt` byte for byte. The entry itself is unchanged; only the runner environment is Node 22.

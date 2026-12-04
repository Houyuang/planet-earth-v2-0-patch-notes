# Planet Earth v2.0 — Patch Notes

[![make.fun entry](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![rank](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/Houyuang/planet-earth-v2-0-patch-notes/rank.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![reward](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/Houyuang/planet-earth-v2-0-patch-notes/reward.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)

## The idea

Imagine the planet itself shipped as a piece of software, looked after by a team of maintainers who occasionally publish a changelog for it. This entry is a single line from that imaginary changelog, written in the flat, matter-of-fact register that real release notes use for bug fixes.

The line, in full:

> Bug fix: removed the 'unlimited resources' exploit — unfortunately the players had already built their entire strategy around it.

## Why it lands

The joke is really about timing. The patch itself is perfectly sensible — of course an exploit that hands out endless stuff to everybody on Earth should be closed. The trouble is when it gets closed: only after the entire player base has organised the way it plays around taking advantage of it. A correct fix, delivered far too late to help, ends up reading as a tidy summary of a genuine resource dilemma.

## Running it

You will need Node 22. From this folder, run:

```sh
node main.ts
```

That prints the entry line to your terminal. The text itself lives in `entry.txt` alongside the program — it is not hard-coded into the source — and the program simply loads that file and sends what it finds there to standard output.

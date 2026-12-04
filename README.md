# Planet Earth v2.0 — Patch Notes

[![make.fun entry](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![rank](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/Houyuang/planet-earth-v2-0-patch-notes/rank.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![reward](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/Houyuang/planet-earth-v2-0-patch-notes/reward.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)

## About this entry

Think of Earth as a piece of software that has been running for a very long time, looked after by maintainers who occasionally publish release notes for a new version. This entry is a single line from those imaginary notes, phrased in the flat, matter-of-fact voice real changelogs use for bug fixes.

The line reads:

> Bug fix: removed the 'unlimited resources' exploit — unfortunately the players had already built their entire strategy around it.

## Why it lands

The humour is all in the timing. Shutting down an exploit that grants endless resources is plainly the correct fix — except the fix only shows up once every player has already reorganised their entire approach around abusing it. A patch that is completely right and completely too late turns out to double as a compact comment on a genuine resource problem.

## How to run

Make sure Node 22 is installed, then, from this directory, run:

```sh
node main.ts
```

That prints the entry line to your terminal. The text itself lives in `entry.txt`, stored alongside the program instead of being hard-coded into the source; `main.ts` just loads that file and passes its contents to standard output exactly as stored.

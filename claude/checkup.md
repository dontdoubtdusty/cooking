# Checkup results

Procedure: root `claude/checkup.md`. Bench: `node suite/claude/bench.js cooking` (headless Edge; shared by all Big apps). Save check: `node suite/claude/check-unreadable.js`.

## Baseline (2026-11-29, v0.74)
| Number | Value |
|---|---|
| Total size (no .git) | 878 KB (535 KB is 90+ flag SVGs) |
| index.html | 248 KB, 1,917 lines (biggest of the Big apps) |
| Inline script syntax | OK (node --check) |
| Named functions with no callers | 0 |
| Empty catch blocks | 38 |
| fetch calls without a timeout | 5 (Discover feeds, images, share site) |
| Unreferenced files | badge.png |
| TODO/FIXME, console.log, debugger | 0 / 0 / 0 |
| Start-up errors and warnings | 0 (5 runs) |
| Cold first paint / load (ms) | 620 / 351 |
| Warm first paint / load, avg (ms) | 142 (worst 264) / 177 (worst 416) |
| R() redraw avg / p99 / worst (ms, 300 calls) | 0.52 / 1.10 / 1.30 |
| JS heap | 1.4 MB |
| DOM nodes after 60 redraws (counts discarded nodes too) | 15,362 |

Speed measured on the PC in headless Edge with the app's seed data, not a phone and not real data.

## Open list
Nothing open.

## Log
| Date | Version | Parts | Fixed | Worst finding |
|---|---|---|---|---|
| 2026-11-29 | v0.74 | bloat, health, speed | 0.74.1: feed fetches time out after 15 s; badge.png removed; unreadable save kept; three-part version; mexican, spanish, salvadoran flags through svgo at precision 0 (245 KB to 102 KB, screenshot-checked) | feed fetches with no timeout |

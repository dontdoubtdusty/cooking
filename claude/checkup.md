# Checkup results

Procedure: root `claude/checkup.md`. Bench: `node suite/claude/bench.js cooking` (headless Edge; shared by all Big apps). Save checks: `node suite/claude/check-unreadable.js`, `node suite/claude/check-bad-shape.js cooking`. Phone check: `node claude/kit/mobile/tools/app-check.js cooking`. Sync: `node claude/kit/mobile/tools/sync-sim.js cooking/sync.js`.

## Baseline (2026-12-21, v0.87.0; last run 2026-12-16, v0.82.0)
| Number | Value | Last run |
|---|---|---|
| Total size (no .git, du) | 819 KB: flags 298, index.html 253, share 68, claude 62, img 40 | 920 KB |
| index.html | 253 KB, 1,985 lines | 247 KB, 1,884 lines |
| Inline script syntax | OK (node --check) | OK |
| Named functions with no callers | 0 of 325 | 1 (`addD`, removed) |
| Empty catch blocks | 41 (index.html 29, shared files 12) | 38 |
| Network fetches without a timeout | 0: feeds and link import use `feedOpts()`, photo fetches read local data; `sw.js` now goes through net.js (1.5 s) | 1 (`sw.js`) |
| Unreferenced files | 0 (`flags/LICENSE` is the flags' licence) | 0 |
| TODO/FIXME, console.log, debugger | 0 / 0 / 0 | 0 / 0 / 0 |
| Shared files vs kit master (sync, feedback, guard, net) | identical | identical |
| Start-up errors and warnings | 1 warning, new: manifest `share_target` has no `enctype` (5 opens) | 0 |
| Cold first paint / load (ms) | 1,164 / 331 | 812 / 682 |
| Warm first paint / load, avg (ms) | 131 (worst 244) / 128 (worst 219) | 268 (worst 612) / 351 (worst 667) |
| R() redraw avg / p99 / worst (ms, 300 calls) | 0.54 / 1.20 / 1.80 | 0.65 / 1.80 / 2.90 |
| JS heap | 1.5 MB | 1.5 MB |
| DOM nodes after 60 redraws | 15,500 | 15,364 |
| app-check (CPU 4x slower), every tab | PASS, no findings (139 controls) | 70 controls under 48 px (older check) |
| check-link-import / check-recipe-link / check-small | ALL PASS / ALL PASS / ALL PASS | new |
| check-unreadable / check-bad-shape | PASS 7 of 7 / PASS 48 of 48 (all apps) | PASS / PASS |

Speed measured on the PC in headless Edge with the app's seed data, not a phone and not real data. No phone was attached. Feature checks take `<app folder> <empty output folder>`; run without them they stop at once with a "path" error, which is not a failure of the app.

## Open list
1. Big recipe box: the All list and Filters redraw the whole list on every change (23 to 43 ms on the PC with 400 recipes, so about 90 to 170 ms on a budget phone). Expected gain from drawing only the visible rows or caching list HTML: most of that.
2. 41 empty catch blocks, not reviewed one by one; most guard storage and optional browser features.
3. Light theme contrast and small text (Contrast Connie 2026-12-16): now covered by the accessibility plan (`claude/kit/mobile/accessibility-plan.md`).
4. Copy-paste: the phone back-button block is the same in Big Saucy, Big Skinny and Big Minty but is not one of the kit's shared files. Move it to `claude/kit/mobile/shared/` the next time it changes.
5. Flags drawn as small tiles are still large: dominican 40 KB, guatemalan 32 KB, middle-eastern 25 KB, afghan 19 KB. svgo needs a screenshot check, so not zero-risk.
(Done since last run: `sw.js` timeout, through net.js. The slower bench of 2026-12-16 was noise: warm numbers are back under last run's.)
(Fixed 2026-12-22 in 0.87.1: two copies open at once no longer overwrite each other (storage listener; check: suite/claude/check-two-windows.js); a broken backup no longer replaces the data (check: suite/claude/check-bad-backup.js); manifest share_target names its enctype.)

## Log
| Date | Version | Parts | Fixed | Worst finding |
|---|---|---|---|---|
| 2026-11-29 | v0.74 | bloat, health, speed | 0.74.1: feed fetches time out after 15 s; badge.png removed; unreadable save kept; three-part version; mexican, spanish, salvadoran flags through svgo at precision 0 (245 KB to 102 KB, screenshot-checked) | feed fetches with no timeout |
| 2026-12-16 | v0.82.0 | bloat, health, speed | 0.82.1: unused `addD` date helper removed (no callers since 0.75.0) | a failed backup import wipes the real data |
| 2026-12-21 | v0.87.0 | bloat, health, speed | nothing zero-risk found | a failed backup import still wipes the real data |

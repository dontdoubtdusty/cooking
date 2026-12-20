# Checkup results

Procedure: root `claude/checkup.md`. Bench: `node suite/claude/bench.js cooking` (headless Edge; shared by all Big apps). Save checks: `node suite/claude/check-unreadable.js`, `node suite/claude/check-bad-shape.js cooking`. Phone check: `node claude/kit/mobile/tools/app-check.js cooking`. Sync: `node claude/kit/mobile/tools/sync-sim.js cooking/sync.js`.

## Baseline (2026-12-16, v0.82.0; previous run 2026-11-29, v0.74)
| Number | Value | Last run |
|---|---|---|
| Total size (no .git, du) | 920 KB (399 KB is 57 flag SVGs) | 878 KB |
| index.html | 247 KB, 1,884 lines (after the fix below) | 248 KB, 1,917 lines |
| Inline script syntax | OK (node --check) | OK |
| Named functions with no callers | 1 (`addD`, removed in 0.82.1) | 0 |
| Empty catch blocks | 38 (27 in index.html, 11 in the shared files) | 38 |
| Network fetches without a timeout | 1 (`sw.js` network-first fetch) | 5 |
| Unreferenced files | 0 | badge.png |
| TODO/FIXME, console.log, debugger | 0 / 0 / 0 | 0 / 0 / 0 |
| Shared files vs kit master (sync, feedback, guard) | identical | not checked |
| Start-up errors and warnings | 0 (6 bench runs, 5 opens each) | 0 |
| Cold first paint / load (ms), median of 5 runs | 812 / 682 (runs: FCP 720 to 1,388) | 620 / 351 |
| Warm first paint / load, avg (ms), median of 5 runs | 268 (worst 612) / 351 (worst 667) | 142 (worst 264) / 177 (worst 416) |
| R() redraw avg / p99 / worst (ms, 300 calls), two runs | 0.65 / 1.80 / 2.90 and 0.60 / 1.60 / 2.00 | 0.52 / 1.10 / 1.30 |
| JS heap | 1.5 MB | 1.4 MB |
| DOM nodes after 60 redraws | 15,364 | 15,362 |
| Phone check (4x slower CPU): cold first paint / load, warm worst (ms) | 860 / 1,586, 804 | new |
| Phone check: controls under 48 px / under 24 px / text under 12 px | 70 / 1 / 6 | new |
| Big box (400 recipes, 60 kitchen items) R() avg / worst: All list, Filters | 23.0 / 31.3, 26.9 / 42.8 ms; long tasks up to 172 ms | new |
| check-unreadable / check-bad-shape / sync-sim | PASS 7 of 7 / PASS 7 of 7 / PASS 5 scenarios | PASS |

Speed measured on the PC in headless Edge with the app's seed data, not a phone and not real data. The bench was noisy this run (warm first paint 166 to 346 ms across five runs; Big Skinny run beside it as a control was close to its own last numbers). Big box numbers are from the Stress Test soak, PC speed.

## Open list
1. A failed backup import wipes the real data: `useBackup` sets `S=j` before `migrate()` can throw, so the bad file replaces everything in memory and is saved on the next save or reload (Chaos Chick 2026-12-16, finding 1). Fix: migrate and shape-check a copy first. Behaviour change, owner to approve.
2. Two copies open (installed app and a tab) overwrite each other's saves; no `storage` listener (Chaos Chick, finding 2).
3. `sw.js` fetches network-first with no timeout, so on a weak signal the app waits for the network before using the saved copy. Not measured. Fix: race the network against the cache after about 3 s. Shared pattern: check the other Big apps' `sw.js` too.
4. Bench slower than at v0.74 (warm first paint 268 vs 142 ms, cold load 682 vs 351 ms), within a noisy run. Re-measure on a quiet PC before acting; 8 releases of features since then (Shopping tab, store view, use-by, Discover search).
5. Big recipe box: the All list and Filters redraw the whole list on every change (23 to 43 ms on the PC with 400 recipes, so about 90 to 170 ms on a budget phone at 4x). Expected gain from drawing only the visible rows or caching list HTML: most of that, measured the same way.
6. 38 empty catch blocks, not reviewed one by one; most guard storage and optional browser features.
7. Phone check: 70 controls under 48 px, "+ Link one of your recipes" 19 px high, 6 texts under 12 px (Contrast Connie 2026-12-16, barriers 4 and 5).
8. Light theme contrast: 16 sure pairs under 4.5:1 (`contrast-check.js`; Contrast Connie, barrier 1).
9. Copy-paste: the phone back-button block is the same in Big Saucy, Big Skinny and Big Minty (its own comment says so) but is not one of the kit's shared files. Worth moving to `claude/kit/mobile/shared/` the next time it changes.
10. Flags drawn as small tiles are still large: dominican 40 KB, guatemalan 32 KB, middle-eastern 25 KB, afghan 19 KB. svgo at precision 0 halved the last three it ran on; needs a screenshot check, so not zero-risk.

## Log
| Date | Version | Parts | Fixed | Worst finding |
|---|---|---|---|---|
| 2026-11-29 | v0.74 | bloat, health, speed | 0.74.1: feed fetches time out after 15 s; badge.png removed; unreadable save kept; three-part version; mexican, spanish, salvadoran flags through svgo at precision 0 (245 KB to 102 KB, screenshot-checked) | feed fetches with no timeout |
| 2026-12-16 | v0.82.0 | bloat, health, speed | 0.82.1: unused `addD` date helper removed (no callers since 0.75.0) | a failed backup import wipes the real data |

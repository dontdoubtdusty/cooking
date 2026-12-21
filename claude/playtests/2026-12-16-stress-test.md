Stress Test | Big Saucy Recipes 0.82.0 (0.82.1 for part of seed 2; the only difference is an unused helper) | a 400-recipe box, then random taps on every visible control | 3 completed runs: 500, 300 and 400 taps

How it was run: Big Saucy has no soak of its own, so this used a one-off script (not kept in the repo): headless Edge as a phone, PC speed (no CPU slow-down), the app's own data filled with 400 generated recipes (6 to 15 ingredients, timed steps), 60 kitchen items and 25 recipes on Up next (save size 205 KB, about 20% of sync's 1 MB limit). It times R() on each tab, then taps random visible controls with a fixed seed, types into a focused box now and then, and presses Back now and then. Skipped on purpose: share, backup export and import, photos, sign-in, erase-all. Errors, guard.js log, long tasks and heap were journaled. Also run: `sync-sim.js` (PASS, 5 scenarios) and `app-check.js` (PASS).

## Walls and errors, worst first
1. No script errors in 1,200 taps across three seeds; guard.js logged nothing. Tap mix in one run: tabs 69, open recipe 28, check ingredient 27, take off Up next 25, filters 19, ingredient edit 18, and 40 other actions.
2. Slow redraws with a big box (PC speed; a budget phone at 4x is roughly four times slower):

   | Screen | R() avg / worst (ms) | DOM nodes |
   |---|---|---|
   | Recipes (tiles) | 2.9 to 3.3 / 5.2 | 359 |
   | Shopping (25 recipes merged) | 3.6 to 4.0 / 5.5 | 370 |
   | Kitchen (60 items) | 3.9 to 4.2 / 5.6 | 489 |
   | All recipes list (400) | 21 to 23 / 31 | 2,887 |
   | Filters open (400) | 22 to 27 / 43 | |

   Long tasks over 50 ms: 7 to 16 per run, worst 172 ms (PC). Every tap on the All list or Filters rebuilds all 400 rows.
3. Load with the big box: 2.6 s from writing the save to the reloaded page settling (PC, includes the reload wait).
4. Two earlier attempts (seed 2 with 700 taps, seed 3 the first time) stalled after about 100 taps with nothing in the error log or guard.js, while two runs shared the PC. Both seeds finished cleanly when re-run one at a time. Not reproduced; the stall may be the test script, not the app.

## Numbers to compare next time
- Heap stayed between 3.4 and 18.6 MB with no steady climb (samples every 100 taps).
- Save size with 400 recipes: about 205 KB.
- Nothing ran away: Up next, the shopping list and the kitchen grew and shrank with the taps; no duplicate recipes appeared.

## Not covered
Days of real use (cook logs over months, the weekly backup nag, use-by dates passing), sync between two devices with this box size, photos, and the real phone.

PLAYTEST PASS

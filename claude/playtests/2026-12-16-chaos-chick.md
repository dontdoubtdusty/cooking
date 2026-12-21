Chaos Chick | Big Saucy Recipes 0.82.0 | Add form, recipe page, cook mode, timers, Kitchen, Shopping, backup import, reloads, offline, two copies open | about 25 minutes

How it was run: headless Edge as a phone, real touch events, error log and the guard.js log read after each part. Not tried: rotating, the real Android back button (history.back() stood in), a real screen lock (a hidden-page event stood in), photos and the crop sheet, sign-in and sync, share links.

## Breaks, worst first
1. Lost data: importing a bad backup file wipes everything. Settings > Import backup file with a file whose recipe list holds a broken entry (`{"recipes":[null,{"title":"x"}]}`): the app asks "Replace everything...?", then says "That file is not a valid Big Saucy backup". It looks refused, but the bad data has already replaced everything in memory. The next taps throw errors (`Cannot read properties of undefined (reading 'rids')`, `S.pantry is not iterable`, both in guard.js's log), and on the next reload the bad data is written over the real save, found to be the wrong shape, kept aside and the app starts fresh. The real recipes, kitchen and list are gone, and the "kept aside" copy holds the bad file, not them. 1 of 1 (it follows from `useBackup` in index.html setting `S=j` before `migrate()` can fail).
   Repeat: have some recipes, import a backup file with `{"recipes":[null]}`, accept, dismiss the alert, tap any tab, reload.
   Likelihood: low (needs a damaged or hand-edited file), cost: total. Fix: check the backup on a copy (migrate it and run the same shape check `load()` uses) before it replaces anything.
2. Lost data: two copies open at once lose edits silently. The installed app and a browser tab (or two tabs) each hold their own copy in memory; whichever saves last overwrites the other's change in storage. Tab A added "Saffron" to the Kitchen, tab B then changed the theme: Saffron was gone from the save. Reloading A then wrote A's copy back and B's theme change was lost instead. 1 of 1. The app does not listen for the other copy's saves (no `storage` event).
   Repeat: open the app in two tabs, add a kitchen item in one, change a setting in the other, reload the first.
   Likelihood: low on a phone, higher on a PC with the installed app and a tab. Fix: on a `storage` event for `saucy-v1`, reload the newer copy (or warn "open in another window").
3. Ugly: a long unbroken recipe name runs out of the title card on the recipe page (clipped at the right edge, under the edit pencil). Repeat: save a recipe whose name is one 60+ letter word or a pasted link. Fix: `overflow-wrap:anywhere` on the title.
4. Wrong: Serves accepts a negative number. Serves -3 saves, the recipe says "serves -3" and the scaler starts at "Serves 0". Fix: treat below 1 as blank.
5. Wrong: odd amounts read oddly. "0.0001 tsp salt" shows as "1/8 tsp" (rounded up to the smallest fraction); "1e309 cups milk" shows "1 e309 cups". Real recipes will not hit these; noted only.
6. Ugly: the toast's Undo is offered on a different tab (see Lost Larry's report, finding 2), and the toast sits on top of the sticky Save recipe / Done shopping bar (Larry, finding 1).

## What held up
- Empty name and spaces-only name: "Give it a name first", nothing saved. A time it can't read (-30, "99999 hours"): "Couldn't read that time", nothing saved.
- HTML, quotes, backslashes and Arabic in a name and ingredients are shown as text, never run (`<img onerror>` stayed text). No sideways scrolling at 412 px with a 2,000-letter name.
- Up next tapped 7 times fast ends on (odd), Cooked tapped 5 times logs once a day ("Already logged for today").
- Kitchen: ",,,", spaces, duplicates ("egg, egg, EGG") are ignored or merged; a 400-letter item is kept and wraps.
- Shopping: empty and spaces-only items ignored; tags shown as text.
- 40 bottom-bar taps 20 ms apart: no errors.
- A half-typed new recipe survives a reload and a hidden page (the draft is saved).
- A timer survives a reload with the right time left; moving the clock 2 hours ahead shows "Time's up" in the dock and as a toast.
- Opens offline from the service worker with the saved recipes.
- Unreadable or wrong-shape save at start: kept aside, app opens (check-bad-shape.js 7 of 7, check-unreadable.js PASS).

CHAOS FAIL

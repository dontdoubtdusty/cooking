Contrast Connie | Big Saucy Recipes 0.82.0 | Recipes, recipe page and cook mode, Kitchen with use-by dates, Shopping, Settings; dark and light themes | about 20 minutes

How it was run: headless Edge as a phone, Tab / Enter / Space / Escape key events, Chrome's colour-blind emulation (deuteranopia, protanopia), `contrast-check.js` and `app-check.js`. Not checked: a real screen reader (TalkBack), the phone's own font-size setting, a hardware keyboard on a real phone.

## Blockers
None.

## Barriers
1. Light theme: small coloured labels are faint. `contrast-check.js`: recipe pills (Dinner, Vegan...) #ff4d5e on #ffe2e1 at 2.65:1, tag pills (#weeknight) 2.67:1, timer chips in steps 2.65:1, use-by badges "1d" / "past" 2.21 to 3.39:1, the "!" heads-up badge 2.77:1 (needs 4.5:1). Dark theme is better on most of these; its use-by badges are 2.95 to 3.37:1. Affects low vision and anyone in a bright kitchen. Fix: darker text on the same tints (the dark theme's colours already pass for most).
2. Keyboard focus is lost after every action. Enter on a category tile or a recipe redraws the screen and focus goes back to the page itself, so the next Tab starts again from the gear at the top (24 stops to reach the bottom bar on the first screen). Affects keyboard and switch users. Fix: after a redraw, put focus on the new screen's heading or Back button.
3. Escape on the recipe page does nothing (popups not tried). Fix: Escape = Back.
4. Small text: bottom-bar labels 11 px, the "Add" label 9 px, the version 10 px (`app-check.js`). Fix: 12 px minimum.
5. Touch targets: 70 controls under 48 px (Settings gear 40x40, Filters 40 high, Dismiss 34x39, Add a recipe 42 high); "+ Link one of your recipes" is 19 px high, under the 24 px floor. Affects shaky hands and wet, floury fingers in a kitchen. Fix: pad the link and the row buttons.

## Rough spots
1. Text is set in px throughout; pinch zoom works (the page allows it), but the browser's own text-size setting may not enlarge it on every phone. Not tested on the phone.

## What already works for her
- Use-by dates say "past", "1d", "9d" in words, so red/green blindness does not hide them (checked in deuteranopia and protanopia).
- Tags, Kitchen groups and Shopping aisles are all labelled in text; nothing is told apart by colour alone.
- A finished timer shows "Time's up" in the timer dock and as a toast, so the sound is not the only cue (vibration too).
- Ingredient check boxes sit inside a label with the ingredient text; step check boxes are named "Step 1 done" and so on.
- Every first-screen control is reachable with Tab in a sensible order, with the browser's focus ring, and has a name (`app-check.js` found no unnamed controls).
- Reduced motion is honoured (`prefers-reduced-motion` turns transitions off). Works at 320 px wide with nothing running off the side.
- Cook mode keeps the screen on, so slow cooks do not lose the page.

CONNIE CAN PLAY

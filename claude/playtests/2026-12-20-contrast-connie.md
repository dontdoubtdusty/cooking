Contrast Connie | Big Saucy Recipes 0.82.1 (plus the uncommitted version label fix) | re-run after the 2026-12-16 run (0.82.0): the 12-16 Connie script again (keyboard, colour-blind Kitchen, timer cue), app-check, contrast-check | about 15 minutes

How it was run: headless Edge as a 412 px phone, Tab / Enter / Space / Escape key events, Edge's deuteranopia and protanopia emulation, `app-check.js cooking`, `claude/tools/contrast-check.js cooking`. Since 0.82.0 the app changed only behind the scenes (an unused helper removed, the version label). Not checked: TalkBack, Android's font size setting, a hardware keyboard on a phone.

## Blockers
None.

## Barriers
All five from 2026-12-16 are still there, with the same numbers:
1. Light theme small coloured labels under contrast: recipe pills 2.65:1, tag pills 2.67:1, timer chips 2.65:1, use-by "soon" 2.21:1, "late" 3.39:1, the "!" badge 2.77:1. Dark: use-by badges 2.95 to 3.37:1, "!" badge 1.76:1.
2. Keyboard focus is lost after Enter on a category tile or recipe: focus goes to the page body, and the next Tab starts from the gear again.
3. Escape on the recipe page does nothing (it only closes a sheet).
4. Small text: bottom-bar labels 11 px, "Add" 9 px, version 10 px.
5. Touch targets: 70 under 48 px; "+ Link one of your recipes" is 19 px tall, under the 24 px floor.

## Rough spots
1. Text set in px throughout; pinch zoom works, the phone's own text size setting is untested.

## What already works for her
- Use-by dates say "past", "1d", "9d" in words (checked again under deuteranopia and protanopia).
- Tags, Kitchen groups and Shopping aisles are all labelled; nothing by colour alone.
- A finished timer shows "Time's up" in the dock and a toast, so sound is not the only cue.
- Ingredient check boxes sit inside a label with the ingredient text.
- Every first-screen control is reachable by Tab, has a name and shows the focus ring. Reduced motion honoured. Fits 320 px. Cook mode keeps the screen on.

CONNIE CAN PLAY

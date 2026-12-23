# Changelog

## 0.87.3 (2026-12-23)
- The app's fonts now come with it instead of from Google, so it looks the same with no connection.

## 0.87.2 (2026-12-22)
- A big recipe box is much quicker: with 400 recipes, opening All recipes, switching a filter or tapping in the list takes about a third of the time it did on a slower phone (rows below the screen are drawn only when you scroll to them, and parts of the screen that did not change are skipped).

## 0.87.1 (2026-12-22)
- If the app is open twice (the installed app and a browser tab, or inside Big Juicy Suite), a change made in one no longer gets wiped out when the other saves: each picks up the other's changes.
- A backup file that turns out to be broken no longer replaces your data: the restore stops with a message and everything stays as it was.
- Sharing a recipe link to Big Saucy from another app is set up the way the phone expects (no change in how it works).

## 0.87.0 (2026-12-21)
- Opens faster on a weak signal: if the internet hasn't answered within 1.5 seconds, the app opens from the copy saved on your phone (it used to wait as long as the signal took). A newer version still shows up the next time it loads.
- Opens to your last screen at once: the app shows how its start screen looked last time while it loads, then the real one replaces it. On a weak signal Big Minty's screen filled in at 1.6 seconds instead of 3.1.
- **Days on Up next**: give a recipe on Up next a day of the week. Up next shows them as Today, Tomorrow, then by weekday, then Any day; the Shopping tab shows the day on each recipe. The shopping list still has every recipe's ingredients.
- **Several timers at once**: up to four run side by side, soonest first. Tapping one that's already running doesn't start a copy. Before, a new timer replaced the old one.

## 0.86.0 (2026-12-21)
- Long-press the Big Saucy icon on your phone for a **Shopping list** shortcut: it opens straight to Shopping.

## 0.85.0 (2026-12-21)
- New way to add a recipe: **Add > From a link**. Paste a link to a recipe page and tap Get recipe. Big Saucy fills in the name, ingredients (with their headings), steps, total time, servings, cuisine, meal, tags, nutrition and the video link, and you check it all before saving. Most recipe sites work; if one doesn't, Paste text is still there.
- Times in the steps become timers you can tap: "simmer 10 minutes" gets a 10 min timer, "bake 25-30 minutes" a 30 min one. Times like "stir every 5 minutes" are left alone.
- Big Saucy now shows up in Chrome's **Share** menu. Share a recipe page to it and it opens straight to the recipe, ready to check. (After this update, you may need to reinstall the app once for it to appear in the menu.)

## 0.84.0 (2026-12-21)
- Buttons, boxes and chips are all at least 48 px tall, easier to hit with a thumb. "+ Link one of your recipes" was only 19 px tall.
- The bottom bar's labels, the Add button's label and the version number are 12 px now, up from 9 to 11.
- Small labels read more clearly: use-by "soon" and "late", timer and holiday chips, the "!" badge, recipe pills and the greeting are darker against their backgrounds.
- With a keyboard: opening a recipe puts you on its title, Escape goes back, and you land back on the recipe you came from. Opening a category puts you on its Back button instead of the top of the page.

## 0.83.1 (2026-12-21)
- Colors follow the new color bible rules: each tab's buttons, chips, count badges and the round Add button are flat Ink or two Inks, so white text passes everywhere (was 4.22:1 on red Main, and 2.0 to 2.83:1 on the dark-mode Soft ends).
- Text in a tab's color uses a text tone: Ink in light mode, Soft in dark. Kitchen section names (Carbs, Proteins, Produce, sauces, Misc) follow the same rule.
- Category and cuisine placeholder colors use Inks instead of the lighter Main shades.
- Done marks use the done token, so they show in dark mode (were graphite, 1.75:1).
- One shared two-tone focus ring replaces the browser default and the field glows, so it shows on every background.

## 0.83.0 (2026-12-20)
- Big Saucy keeps its red and lines up with the Big apps rainbow: the wordmark stays all red, and the background, tabs, recipe tiles and categories use the shared Big apps colors.
- "Done", "in the kitchen" and the cooking-now bar are graphite, the same in every Big app; green now belongs to Big Minty.

## 0.82.1 (2026-12-16)
- Behind-the-scenes fixes.

## 0.82.0 (2026-12-13)
- When two devices change your data before they sync, the newer change still wins, but the other one is no longer lost: it is kept on the device as a spare copy you can put back from Settings (Restore it). Restoring keeps what it replaced, so it can be undone.
- A phone whose clock runs slow no longer loses its newest changes to another device.

## 0.81.1 (2026-12-12)
- If the app’s saved data is ever damaged, the app still opens (keeping a copy of the damaged data) instead of showing a blank screen.

## 0.81.0 (2026-12-12)
- Everything fits on narrow phones, with nothing running off the right edge.
- Settings shows whether your phone is keeping the app’s saved data, and lists recent problems.

## 0.80.1 (2026-12-10)
- Recipe photos on the recipe page are now a clean circle, with no square edge around them.

## Earlier versions
- Recipes, meal planning, shopping lists, cooking history and syncing between devices.

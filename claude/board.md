# Big Saucy Recipes board

## Doing
## Needs testing
- **Recipe from a link, 0.85.0** [Catch Up M3]: built 2026-12-21, not pushed. Pushing also deploys the share site's new `?recipe=` (Cloudflare builds from git), which it needs. On the phone: Add > From a link, paste a recipe page and tap Get recipe; check the name, ingredients, headings, steps with timers, time and servings, then save. Then share a recipe page from Chrome's Share menu to Big Saucy (you may need to reinstall the app once for it to show in the menu). Try one site that fails: the message points to Paste text. Checks: `node cooking/claude/check-recipe-link.js` (add `--live <url>` to try a real page) and `node cooking/claude/check-link-import.js cooking <empty folder>`.
- **Connie fixes, 0.84.0** [Accessibility]: on the phone: buttons, boxes and chips are all 48 px (the Add tab's chips are taller pills now; say if they feel too big), bar labels 12 px, small chips (soon, late, timer, holiday, "!") darker. Keyboard: Enter on a recipe lands on its title, Escape goes back to the tile; a category tile lands on its Back button.
- **Connie color fixes** [Accessibility]: built in 0.83.1. Flat Ink buttons and chips, Soft text in dark mode, Kitchen section names readable, shared two-tone focus ring. Check: every tab in both themes, the Add button, a picked filter chip, a done recipe mark in dark mode, and Tab through a screen to see the ring.
## Up next
- **Accessibility from award-winning apps** [Accessibility]: after the Connie cards. Steps for this app: 1 Easier to use panel, 2 read aloud in cook mode (first app for it), 4 high contrast, 5 landscape, 6 reorder without dragging, 9 vibration switch. Plan, heaviest first: GitHub root `claude/kit/mobile/accessibility-plan.md`.
- **Catch Up App Upgrade Plan** [Upgrade]: the owner approves or rejects each line, then the approved ones get built heaviest first. Lines for this app: shared L1 S1 S2 T1 T2 T3; own M3 import from a link, S18 days on Up next, S19 more than one timer. Plan and decisions: GitHub root `claude/kit/mobile/catch-up-app-upgrade-plan.md`. Remove this card when the plan is archived.
## Ideas

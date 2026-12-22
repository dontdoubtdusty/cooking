# Big Saucy Recipes board

## Doing
## Needs testing
- **Small pieces, 0.87.0** [Catch Up S1, S2, S18, S19]: built, not pushed. On the phone: give Up next recipes days; start three timers in cook mode and check the bar doesn't cover the steps. Open it on a weak signal (it should open from the phone in about 1.5 s), and close and reopen: the start screen should be there at once.
- **Recipe from a link, 0.85.0** [Catch Up M3]: live 2026-12-21 (share site `?recipe=` live too). On the phone: Add > From a link, paste a recipe page and tap Get recipe; check the name, ingredients, headings, steps with timers, time and servings, then save. Then share a recipe page from Chrome's Share menu to Big Saucy (you may need to reinstall the app once for it to show in the menu). Try one site that fails: the message points to Paste text. Checks: `node cooking/claude/check-recipe-link.js` (add `--live <url>` to try a real page) and `node cooking/claude/check-link-import.js cooking <empty folder>`.
## Up next
- **Accessibility from award-winning apps** [Accessibility]: after the Connie cards. Steps for this app: 1 Easier to use panel, 2 read aloud in cook mode (first app for it), 4 high contrast, 5 landscape, 6 reorder without dragging, 9 vibration switch. Plan, heaviest first: GitHub root `claude/kit/mobile/accessibility-plan.md`.
- **Catch Up App Upgrade Plan** [Upgrade]: the owner approves or rejects each line, then the approved ones get built heaviest first. Lines for this app: shared L1 S1 S2 T1 T2 T3; own M3 import from a link, S18 days on Up next, S19 more than one timer. Plan and decisions: GitHub root `claude/kit/mobile/catch-up-app-upgrade-plan.md`. Remove this card when the plan is archived.
## Ideas

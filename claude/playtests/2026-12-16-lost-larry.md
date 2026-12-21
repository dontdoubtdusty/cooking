Lost Larry | Big Saucy Recipes 0.82.0 | fresh install: welcome card, sample recipe, cook mode, Up next, typed and pasted recipes, Surprise me, Shopping and the in-store view, Kitchen, Discover, Settings | about 30 minutes of app time

How it was run: headless Edge as a phone (412 x 915), real touch events through the DevTools protocol, screenshots read by Claude after every step. Not a fully fresh session: the same Claude ran the checkup first and had read parts of the code, so some guesses below were made knowing too much.

## Timeline
1. First screen. Welcome card, then "All recipes 1" with two tiles, Dinner and All. Thought "All recipes" was the list and the recipe would be under it; it was not. Guessed the Dinner tile; right. Confused about 15 seconds.
2. Sample recipe. Three buttons under Start cooking: Cooked, Up next, Share. Thought "Up next" meant the next step. Tapped it: toast "Added to Up next", button turns to "On Up next". Still did not know what Up next was for until the Shopping tab showed the recipe's ingredients. About 40 seconds.
3. Start cooking. Expected a big step-by-step screen. Got the same page with a green "Cooking, screen stays on" bar and a toast "Check things off as you go". Tapped step 1, it dropped out and "1 of 5 done" showed. Worked once he saw it.
4. Shopping. List built from the recipe, grouped by aisle, "12 left". Tapped an item: amount and aisle open in place. Start shopping: big list with amounts. Checked two, Done shopping: "Put it away?" asked to add them to the Kitchen. All clear.
5. Kitchen. Long intro card, five empty groups with "+ Add". Typed a comma list; each landed in a group. Clear.
6. Add > Type it. Filled name, ingredients and steps, saved. Recipe page opened with "Recipe saved". Clear.
7. Add > Paste text. Pasted a recipe that said "Ready in 30 minutes". It found 5 ingredients and 3 steps, put the name and Serves 4 in, but left Total time empty and offered "Steps mention about 20 min. Use that". Larry expected 30.
8. Saved the pasted one: nothing happened. The "Recipe saved" toast from the first save was sitting on top of the Save recipe button, and his tap hit the toast. He went back to Recipes thinking it had saved; it had not (the list still said 2 recipes). The draft was still waiting on the Add tab.
9. Grandma's Pancakes got a yellow "Heads up: This mentions egg" card. He has no diet set anywhere and did not know why it was warning him. About 30 seconds, then ignored it.
10. Discover: a small empty teal pill next to the "Discover" heading. It looks like a badge with nothing in it. Settings: the Recipes tab stays lit in the bottom bar.

## Confusions, worst first
1. Toast covers the bottom action bar. Add tab (Save recipe), Shopping (Done shopping) and the in-store view all have a sticky bar right where the toast sits; a 5-second toast with or without Undo eats the tap. Seen twice: "Recipe saved" over Save recipe, "Step 1 done / Undo" over Done shopping after switching tabs. Repeat: save a recipe, go straight to Add, fill it, tap Save within 5 s. Fix: lift the toast above the sticky bar when one is showing, or let taps pass through the toast's empty edges.
2. The Undo toast follows you to other tabs. Checking off step 1 and moving to Shopping still offers "Step 1 done / Undo" there for 5 s, on a screen that has nothing to do with steps. Fix: drop the toast (or its Undo) when the tab changes.
3. "Up next" is not explained where it is tapped. The welcome card explains it, but the recipe page button says only "Up next". Fix: the toast could say "Added to Up next: its ingredients are on your shopping list".
4. Heads up for eggs and meat with no reason given. On any recipe with egg, meat or fish, with no diet chosen. Fix: say why ("You cook vegetarian: this mentions egg") or only show it when a diet is set. (If this is on purpose for the owner's own cooking, it is fine for him; Larry is a stranger.)
5. Pasted "Ready in 30 minutes" is not read as Total time; the step sum (20 min) is offered instead. Repeat: paste the text in this report's step 7. Fix: read "Ready in", "Total time" lines when pasting.
6. First screen shows "All recipes 1" as a heading but no recipes under it, only tiles. Fix: a line under the tiles, or the heading "Browse".
7. Discover's empty count pill (it shows the number of sources and is drawn even at 0). Fix: hide it at 0.
8. Shopping list says "Cooked rice" (the sample's "To serve" line), which you cannot buy. Fix: none needed for real recipes; the sample could say "Rice, to serve".

## Guesses that were right
- Category tiles open their recipes; Back goes back.
- Start shopping, ticking items, Done shopping and "Put it away?" read as a real shopping trip.
- Kitchen's comma list and the groups.
- Type it and Paste text; "Found 5 ingredients and 3 steps. Check below" told him what to do.
- Settings is the gear; the sign-in card says what sync is for.

LARRY FOUND IT

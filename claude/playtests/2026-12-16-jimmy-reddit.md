Jimmy Reddit | Big Saucy Recipes 0.82.0 | README, CHANGELOG, every tab in dark and light, Settings, cuisine flags and protein icons, the share page, all toast text | about 20 minutes

How it was run: `wording-check.js cooking` first (WORDING WARN (1)), then headless Edge as a phone with screenshots read by Claude. The share site page was opened from the repo copy (`share/public/index.html`), not the live site.

## The review
"Recipe app. Settings is a purple-to-pink gradient on every button and heading, Start shopping is a blue-to-purple gradient bar, every card has a glowing gradient strip on top and the whole thing is set in the same bubbly rounded font as every app a chatbot has ever spat out. To be fair the text is plain and the paste-a-recipe thing actually read my recipe. But I've seen this exact colour scheme on 400 Show HN posts. Downvote."

## Tells, worst first
1. The default "AI app" look, strongest on Settings and Shopping. Settings: purple-to-pink gradient buttons, purple headings, gradient strips on each card (screen: gear > Settings, both themes). Shopping: "Start shopping" is a blue-to-purple gradient (`TC.shop`, #2f7fe0 to #7a4fd6), the exact pairing people screenshot. Rounded everything, Fredoka plus Nunito. This is shared by every Big app (the same tell is in the Suite, Habits and Tidy reports of 2026-12-12). Smallest change: give Settings the app's own red instead of its own purple gradient, and make the Shopping colour one flat colour.
2. Initials tiles for every recipe without a photo ("OP", "GP", "BQ" on a gradient square). Reads like a generated placeholder avatar. Smallest change: the protein or category line icon the tiles already use on the Recipes tab instead of letters.
3. Small consistency slips a person making it by hand would have caught: the Recipes tab stays lit while Settings is open; Discover draws an empty count pill next to its heading when there are no sources; apostrophes are curly in most messages ("Couldn’t save that photo") and straight in a few ("Couldn't read that time"). Smallest change: fix the three.
4. README: one long Features list where the Discover bullet is a 70-word sentence with two stacked lists (the one `wording-check.js` hit, README.md line 22). Smallest change: split it into two bullets.

## What he could not fault
- The words. Toasts are short and plain ("Give it a name first", "Nice haul. List updated.", "Already logged for today"); no "delve", no "seamless", no "unleash" anywhere (wording check found none).
- The changelog reads like a person wrote it for a person ("Recipe photos on the recipe page are now a clean circle, with no square edge around them").
- The cuisine flags (flag-icons) and the line icons on the category and protein tiles match each other: same stroke, same white-on-colour look, no melted generated art.
- The sample recipe is a real, cookable recipe with real amounts.
- Paste text actually works on messy recipe text, which is the thing a downvoter would try first.

JIMMY DOWNVOTE

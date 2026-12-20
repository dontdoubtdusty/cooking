Contrast Connie | Big Saucy Recipes 0.83.0 (color build, not committed) | Recipes, Discover, Shopping and Kitchen in light and dark, keyboard focus, deuteranopia and protanopia, after the move to the color bible | about 20 minutes

How it was run:
- `app-check.js cooking`, plain and with `--vision deuteranopia` / `--vision protanopia`.
- `a11y-check.js cooking --skip Add`, starting from the sample recipe. It covers every bottom tab in light and dark, text against every gradient stop, and 25 Tab stops per tab with the focus mark measured.
- `contrast-check.js` on the CSS.
- Every close-up was looked at before this was written.

## Blockers
None.

## Barriers
1. **White on the red buttons and tabs: 4.22:1.** Add a recipe, Surprise me, the picked Category chip and the count badges are white on Main `#e8333f`. The text is 15 px bold, which needs 4.5. The bible says white text sits on Ink, not Main.
2. **Dark tab gradients fade to Soft behind white text.**
   - Recipes: white on `#ff6b6b`, 2.78:1.
   - Discover and Shopping Add: white on `#4a9bff`, 2.83:1.
   - Kitchen Add: white on `#ffa24a`, 2.0:1.
   The bible lets tab pairs run Ink to Soft. That rule is the cause.
3. **Kitchen's section names use Main, not Ink, as text color.**
   - Light: Carbs orange on white 2.77:1, Produce green 3.15:1, Proteins and Prepared sauces red 4.22:1.
   - Dark: Proteins 3.8:1, Misc violet 2.68:1.
   Produce also keeps green as a category color, which was raised before.
4. **Focus is nearly invisible in dark mode.** There is no `:focus-visible` rule. On 19 buttons the browser's default ring is near-black on the dark page (1.06 to 1.19:1). The search box on Recipes shows no mark at all. The other text fields only glow at 18% (1.28 to 1.45:1).
5. **Small labels under contrast** (contrast-check, unchanged by the color build in kind):
   - the "!" badge, white on `#e08600`: 2.77:1 (1.76:1 dark)
   - recipe pills: 2.65:1
   - use-by "soon" and timer chips: 2.21:1
   - holiday label: 2.27:1
   - "late": 3.39:1
   - greeting name: 2.62:1
   - New with graphite: the dark done marks (`.dsk.ok`, `.kn.ok`) are `#3d4651` on the dark card, 1.75 and 1.87:1. The bible's dark done color `#c9d1da` is not being used there.

## Still there from 2026-12-20 (not re-run this time)
- Focus is lost after Enter on a tile.
- Escape does nothing on the recipe page.
- Text under 12 px: bar labels 11 px, Add 9 px, version 10 px.
- 70 targets under 48 px. "+ Link one of your recipes" is 19 px tall.

## What already works for her
- Body text, headings and cards pass in both themes.
- Flags and cuisine colors are always named. The color-blind views lose nothing.

## Not checked
- a real phone
- Android's font size setting
- TalkBack
- holds and timing

CONNIE CAN PLAY

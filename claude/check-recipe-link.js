// The share site's /feed?recipe=<link> (Big Saucy 0.85.0+, Catch Up M3), run in plain Node with made-up pages instead
// of the internet: steps as text, HowToStep and HowToSection (headings), an @graph page, yield as a number or a list,
// nutrition lines, ISO times in minutes, entities decoded, a page without a recipe (404), a bad link (400).
// Optional: --live <url> also fetches one real page and prints what came back (needs the internet).
// Run: node cooking/claude/check-recipe-link.js [--live https://...]
"use strict";
const path = require("path"), { pathToFileURL } = require("url");
let fails = 0; const ok = (c, m, x) => { console.log((c ? "PASS " : "FAIL ") + m + (c || x === undefined ? "" : "  got " + JSON.stringify(x))); if (!c) fails++; };

const PAGES = {
  "https://a.example/soup": `<html><head><script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"WebPage","name":"x"},
    {"@type":["Recipe"],"name":"Tomato &amp; Basil Soup","recipeIngredient":["2 tbsp olive oil","1 can (28 oz) tomatoes","&frac12; cup cream"],
     "recipeInstructions":[{"@type":"HowToSection","name":"For the soup","itemListElement":[{"@type":"HowToStep","text":"Warm the oil."},{"@type":"HowToStep","text":"Simmer the tomatoes 10-15 minutes."}]},
       {"@type":"HowToSection","name":"To finish:","itemListElement":[{"@type":"HowToStep","text":"Stir in the cream."}]}],
     "prepTime":"PT10M","cookTime":"PT25M","totalTime":"PT35M","recipeYield":["4","4 bowls"],"recipeCuisine":"Italian","recipeCategory":["Soup","Dinner"],
     "keywords":"easy, weeknight","nutrition":{"@type":"NutritionInformation","calories":"220 kcal","proteinContent":"4g","sodiumContent":"480 mg"},
     "image":["/img/soup.jpg"],"video":{"@type":"VideoObject","contentUrl":"https://www.youtube.com/watch?v=abc"}}]}</script></head><body>hi</body></html>`,
  "https://b.example/bread": `<script type="application/ld+json">{"@type":"Recipe","name":"Bread","recipeIngredient":["3 cups flour"],"recipeInstructions":"Mix.\\nKnead 10 minutes.\\nBake 1 hour.","recipeYield":2,"totalTime":"PT1H30M"}</script>`,
  "https://c.example/blog": `<html><body><p>Just a blog post.</p></body></html>`
};
const realFetch = global.fetch;
global.fetch = async u => { const s = String(u); if (!(s in PAGES)) throw new Error("no page"); return { ok: true, url: s, text: async () => PAGES[s] }; };

(async () => {
  const F = await import(pathToFileURL(path.join(__dirname, "..", "share", "functions", "feed.js")).href);
  const call = async u => { const r = await F.onRequest({ request: new Request("https://big-saucy.pages.dev/feed?recipe=" + encodeURIComponent(u)) }); return { status: r.status, j: await r.json(), cors: r.headers.get("access-control-allow-origin") }; };

  const a = await call("https://a.example/soup"), j = a.j;
  ok(a.status === 200 && a.cors === "*", "a recipe page answers 200 with CORS open", a.status);
  ok(j.title === "Tomato & Basil Soup", "title, entities decoded", j.title);
  ok(j.ing.join("|") === "2 tbsp olive oil|1 can (28 oz) tomatoes|\u00bd cup cream", "ingredients", j.ing);
  ok(j.steps.join("|") === "For the soup:|Warm the oil.|Simmer the tomatoes 10-15 minutes.|To finish:|Stir in the cream.", "sections become headings ending in a colon", j.steps);
  ok(j.total === 35 && j.prep === 10 && j.cook === 25, "ISO times in minutes", [j.total, j.prep, j.cook]);
  ok(j.serves === 4, "yield from a list", j.serves);
  ok(j.cuisine.join() === "Italian" && j.course.join() === "Soup,Dinner" && j.kw.join() === "easy,weeknight", "cuisine, course and keywords as lists", [j.cuisine, j.course, j.kw]);
  ok(j.nut.join("|") === "Calories: 220|Protein: 4 g|Sodium: 480 mg", "nutrition lines", j.nut);
  ok(j.img === "https://a.example/img/soup.jpg" && j.vid === "https://www.youtube.com/watch?v=abc" && j.src === "https://a.example/soup", "photo made absolute, video and source", [j.img, j.vid, j.src]);

  const b = (await call("https://b.example/bread")).j;
  ok(b.steps.join("|") === "Mix.|Knead 10 minutes.|Bake 1 hour." && b.serves === 2 && b.total === 90, "steps as one text block, yield as a number, PT1H30M", b);

  const c = await call("https://c.example/blog");
  ok(c.status === 404 && /No recipe/.test(c.j.error), "a page with no recipe: 404 and a message", c);
  const d = await call("http://localhost/x");
  ok(d.status === 400, "a local address is refused", d.status);
  const e = await call("https://gone.example/x");
  ok(e.status === 502 && /Couldn't reach it/.test(e.j.error), "a site that can't be reached: 502", e);
  // The Discover checks still answer as before
  const p = await F.onRequest({ request: new Request("https://big-saucy.pages.dev/feed?post=" + encodeURIComponent("https://a.example/soup")) });
  const pj = await p.json();
  ok(pj.r === 1 && pj.tm === 35 && pj.cu === "Italian", "the Discover post check is unchanged", pj);

  const li = process.argv.indexOf("--live");
  if (li > 0) {   // one real page, printed for a look (not counted)
    global.fetch = (u, o) => realFetch(u, { ...o, cf: undefined });
    const L = await call(process.argv[li + 1]);
    console.log("  live:", L.status, JSON.stringify({ ...L.j, steps: (L.j.steps || []).slice(0, 4), ing: (L.j.ing || []).slice(0, 4) }));
  }
  console.log(fails ? `RESULT: ${fails} FAILED` : "RESULT: ALL PASS");
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });

// Add > From a link in Big Saucy 0.85.0+ (Catch Up M3): drives the app in headless Edge, with the share site's answer
// made up in the page (no internet). Step times become timer tags (and the ones that shouldn't, don't); a recipe from a
// link fills the Add form (title, ingredients, headings, steps with timers, time, serves, cuisine, meal, tags,
// nutrition, source, video); errors show in the card; a link shared from Chrome (?sx=...) opens Add and gets the
// recipe, and the address is cleaned; the three-way switch fits 320px; screenshots.
// Run: node cooking/claude/check-link-import.js <cooking folder> <empty output folder for screenshots>
"use strict";
const cp = require("child_process"), fs = require("fs"), path = require("path"), http = require("http");
const APP = process.argv[2], OUT = process.argv[3];
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", PORT = 9362, WEB = 8808;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml" };
let fails = 0; const ok = (c, m, x) => { console.log((c ? "PASS " : "FAIL ") + m + (c || x === undefined ? "" : "  got " + JSON.stringify(x))); if (!c) fails++; };

const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]), f = path.join(APP, u === "/" ? "index.html" : u); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "text/plain" }); r.end(b); }); }).listen(WEB);

// What the share site answers for the made-up soup page (the same shape check-recipe-link.js checks on the server)
const SOUP = { title: "Tomato & Basil Soup", ing: ["2 tbsp olive oil", "1 can (28 oz) tomatoes", "\u00bd cup cream"],
  steps: ["For the soup:", "Warm the oil 2 minutes.", "Simmer the tomatoes 10-15 minutes, stirring every 5 minutes.", "To finish:", "Stir in the cream and rest 1 hour 30 minutes."],
  total: 35, prep: 10, cook: 25, serves: 4, cuisine: ["Italian"], course: ["Soup", "Dinner"], kw: ["Easy", "weeknight"], nut: ["Calories: 220", "Protein: 4 g"],
  img: "https://a.example/img/soup.jpg", vid: "https://www.youtube.com/watch?v=abc", src: "https://a.example/soup" };
// Replaces fetch for the share site only: ?recipe= answers SOUP for a.example, a 404 for anything else
const MOCK = `(()=>{const real=window.fetch;window.__asked=[];window.fetch=(u,o)=>{u=String(u);if(!u.includes('big-saucy.pages.dev/feed?recipe='))return real(u,o);
 const link=decodeURIComponent(u.split('recipe=')[1]);window.__asked.push(link);
 const body=link.startsWith('https://a.example/')?${JSON.stringify(JSON.stringify(SOUP))}:JSON.stringify({error:'No recipe found on that page'});
 return Promise.resolve(new Response(body,{status:link.startsWith('https://a.example/')?200:404,headers:{'content-type':'application/json'}}))}})()`;

(async () => {
  const prof = fs.mkdtempSync(path.join(OUT, "prof-"));
  const ed = cp.spawn(EDGE, ["--headless=new", "--disable-features=msWindowTabManagerPublic", "--disable-gpu", `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`, "about:blank"]);
  // Deletes the throwaway browser profile however the script ends; retries because Edge holds its files for a moment after it closes
  process.on("exit", () => { ed.kill(); for (let i = 0; i < 40 && fs.existsSync(prof); i++) { try { fs.rmSync(prof, { recursive: true, force: true }); } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250); } } });
  let tabs; for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (tabs.length) break; } catch (e) {} await sleep(250); }
  const ws = new WebSocket(tabs.find(t => t.type === "page").webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const wait = new Map(); ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async x => { const r = await send("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(x + "\n" + JSON.stringify(r.result.exceptionDetails)); return r.result.result.value; };
  const size = async w => { await send("Emulation.setDeviceMetricsOverride", { width: w, height: 1400, deviceScaleFactor: 1, mobile: true }); await sleep(300); };
  const shot = async (name, js) => { const b = await ev(`(()=>{const c=${js};c.scrollIntoView();const r=c.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}})()`);
    const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: Math.max(0, b.x - 8), y: Math.max(0, b.y - 8), width: b.w + 16, height: b.h + 16, scale: 2 } }); fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.result.data, "base64")); };
  await send("Page.enable"); await send("Runtime.enable"); await size(412);
  await send("Page.addScriptToEvaluateOnNewDocument", { source: MOCK });
  const go = async (q = "") => { await send("Page.navigate", { url: `http://127.0.0.1:${WEB}/index.html${q}` }); await sleep(1500);
    for (let i = 0; i < 20 && !(await ev(`typeof S=='object'&&!!S&&!!document.querySelector('#app')`).catch(() => false)); i++) await sleep(250); };
  await go(); await ev(`S.set.theme='light';S.set.welcome=0;R()`);

  // 1. Step times -> timer tags
  const T = [["Simmer 10 minutes.", "Simmer @10 minutes."], ["Bake 25-30 minutes", "Bake 25 to @30 minutes"], ["Bake 25 to 30 mins", "Bake 25 to @30 mins"],
    ["Stir every 5 minutes", "Stir every 5 minutes"], ["Cook up to 3 hours", "Cook up to 3 hours"], ["Rest @5m, then 10 minutes", "Rest @5m, then 10 minutes"],
    ["Roast 1 hour 30 minutes", "Roast @1 hour 30 minutes"], ["Roast 1 hour and 15 minutes", "Roast @1 hour and 15 minutes"], ["Let it sit (about 5 minutes).", "Let it sit (about @5 minutes)."],
    ["A 5-minute rest", "A 5-minute rest"], ["Whisk 30 seconds", "Whisk @30 seconds"], ["Bake at 350 degrees", "Bake at 350 degrees"]];
  const got = await ev(`${JSON.stringify(T.map(t => t[0]))}.map(stepTimers)`);
  T.forEach((t, i) => ok(got[i] === t[1], `timers: "${t[0]}" -> "${t[1]}"`, got[i]));
  ok((await ev(`tagsIn(stepTimers('Roast 1 hour 30 minutes'))[0].sec`)) === 5400, "\"1 hour 30 minutes\" is one 90-minute timer");

  // 2. The switch has three ways in and fits 320px
  await ev(`goTab('add')`); await sleep(300);
  await ev(`document.querySelector('#app [data-a=am][data-m=link]').click()`); await sleep(250);
  ok((await ev(`AM`)) === "link" && !!(await ev(`!!document.getElementById('lk')`)), "From a link shows the link box");
  await size(320); await ev(`R()`); await sleep(200);
  const f = await ev(`(()=>{const b=[...document.querySelectorAll('#app [data-a=am]')].map(x=>x.getBoundingClientRect());return {sw:document.documentElement.scrollWidth,right:Math.max(...b.map(x=>x.right)),minH:Math.min(...b.map(x=>x.height)),wrap:b.some(x=>x.top!==b[0].top)}})()`);
  console.log("  320:", JSON.stringify(f));
  ok(f.sw <= 320 && f.right <= 320 && f.minH >= 44 && !f.wrap, "the three-way switch fits 320px in one row, 44 px+ tall");
  await shot("1-link-320", `document.querySelector('#app .card.wide')`);
  await size(412); await ev(`R()`);

  // 3. Errors show in the card
  await ev(`LK='not a link';ACT.fromLink()`); await sleep(200);
  ok(/doesn.t look like a link/.test(await ev(`document.querySelector('#app .lke')?.textContent||''`)), "not a link: says so in the card");
  await ev(`LK='https://b.example/blog';ACT.fromLink()`); await sleep(400);
  const e404 = await ev(`document.querySelector('#app .lke')?.textContent||''`);
  ok(/No recipe found on that page\. You can copy the recipe and use Paste text instead\./.test(e404) && (await ev(`AM`)) === "link", "no recipe on the page: the server's message plus the Paste text way out", e404);
  await shot("2-link-error", `document.querySelector('#app .card.wide')`);

  // 4. A recipe from a link fills the form
  await ev(`LK='Look at this https://a.example/soup';ACT.fromLink()`); await sleep(500);
  const d = await ev(`S.draft`);
  ok((await ev(`AM`)) === "type" && d.title === "Tomato & Basil Soup", "a recipe fills the form and switches to it", d.title);
  ok(d.ingT === "2 tbsp olive oil\n1 can (28 oz) tomatoes\n\u00bd cup cream", "ingredients", d.ingT);
  ok(d.stepT === "For the soup:\nWarm the oil @2 minutes.\nSimmer the tomatoes 10 to @15 minutes, stirring every 5 minutes.\nTo finish:\nStir in the cream and rest @1 hour 30 minutes.", "steps keep their headings and get timers", d.stepT);
  ok(d.time === "35 min" && d.serves === 4, "time and serves", [d.time, d.serves]);
  ok(d.cuisine === "Italian" && d.meal.includes("Dinner"), "cuisine and meal from the page", [d.cuisine, d.meal]);
  ok(d.tags.join() === "easy,weeknight" && d.nutT === "Calories: 220\nProtein: 4 g", "tags and nutrition", [d.tags, d.nutT]);
  ok(d.src === "https://a.example/soup" && d.vid === "https://www.youtube.com/watch?v=abc", "source and video links", [d.src, d.vid]);
  const msg = await ev(`document.querySelector('#app .okc b')?.textContent||''`);
  ok(msg === "Got 3 ingredients and 3 steps from a.example, with 3 timers", "the summary line", msg);
  await shot("3-filled", `document.querySelector('#app .okc')`);

  // 5. Shared from Chrome: ?sx= with the link in the text
  await ev(`S.draft=blankD();save();flush()`);
  await go("?st=Soup&sx=" + encodeURIComponent("Try this https://a.example/soup"));
  await sleep(600);
  ok((await ev(`T`)) === "add" && (await ev(`S.draft.title`)) === "Tomato & Basil Soup", "a shared link opens Add and fills the recipe");
  ok((await ev(`location.search`)) === "" && (await ev(`window.__asked.join()`)) === "https://a.example/soup", "the address is cleaned; the link was asked for once");
  const man = JSON.parse(fs.readFileSync(path.join(APP, "manifest.webmanifest"), "utf8"));
  ok(man.share_target && man.share_target.method === "GET" && man.share_target.params.url === "su" && man.share_target.params.text === "sx", "the manifest offers Big Saucy in the Share menu");

  // 6. Dark mode screenshot of the link card
  await ev(`S.draft=blankD();S.set.theme='dark';AM='link';LK='https://a.example/soup';R()`); await sleep(200);
  await shot("4-link-dark", `document.querySelector('#app .card.wide')`);

  console.log(fails ? `RESULT: ${fails} FAILED` : "RESULT: ALL PASS");
  ws.close(); ed.kill(); srv.close(); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });

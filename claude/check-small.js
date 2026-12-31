// Catch Up in Big Saucy 0.87.0+: S18 a day of the week for recipes on Up next (by day on Browse, on the Shopping chips,
// still feeding the shopping list), S19 up to four timers at once (soonest first, room made for the dock), S2 snapshot.
// Run: node cooking/claude/check-small.js <cooking folder> <empty output folder for screenshots>
"use strict";
const cp = require("child_process"), fs = require("fs"), path = require("path"), http = require("http");
const APP = process.argv[2], OUT = process.argv[3];
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", PORT = 9369, WEB = 8815;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png" };
let fails = 0; const ok = (c, m) => { console.log((c ? "PASS " : "FAIL ") + m); if (!c) fails++; };

// Serve the app folder over http so localStorage behaves as on the real site
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split("?")[0]), f = path.join(APP, u === "/" ? "index.html" : u); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); r.end(b); }); });

(async () => {
  await new Promise(r => srv.listen(WEB, r));
  fs.mkdirSync(OUT, { recursive: true });
  const prof = fs.mkdtempSync(path.join(OUT, "prof-"));
  const ed = cp.spawn(EDGE, ["--headless=new", "--disable-features=msWindowTabManagerPublic", "--disable-gpu", `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`, "about:blank"]);
  // Deletes the throwaway browser profile however the script ends; retries because Edge holds its files for a moment after it closes
  process.on("exit", () => { ed.kill(); for (let i = 0; i < 40 && fs.existsSync(prof); i++) { try { fs.rmSync(prof, { recursive: true, force: true }); } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250); } } });
  let tabs; for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (tabs.length) break; } catch (e) {} await sleep(250); }
  const ws = new WebSocket(tabs.find(t => t.type === "page").webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const wait = new Map(); ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async x => { const r = await send("Runtime.evaluate", { expression: x, returnByValue: true, awaitPromise: true }); if (r.result.exceptionDetails) throw new Error(x + "\n" + JSON.stringify(r.result.exceptionDetails)); return r.result.result.value; };
  const size = async w => { await send("Emulation.setDeviceMetricsOverride", { width: w, height: 1800, deviceScaleFactor: 1, mobile: true }); await sleep(300); };
  const card = t => t[0]=='#'?`document.querySelector(${JSON.stringify(t)})`:`[...document.querySelectorAll('#app .card')].find(c=>c.querySelector('h3')?.textContent.replace(/^!/,'').startsWith(${JSON.stringify(t)}))`;
  // Screenshot of one card, found by its heading
  const shot = async (t, name) => { const b = await ev(`(()=>{const c=${card(t)};if(!c)return null;scrollTo(0,0);const r=c.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}})()`);
    if (!b) { ok(false, "card for screenshot: " + t); return; }
    const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: Math.max(0, b.x - 8), y: b.y - 8, width: b.w + 16, height: b.h + 16, scale: 2 } }); fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.result.data, "base64")); };
  const open = async () => { await send("Page.navigate", { url: `http://127.0.0.1:${WEB}/index.html` }); await sleep(1200);
    for (let i = 0; i < 20 && !(await ev(`typeof S=='object'&&!!S&&!!document.querySelector('#app .card')`).catch(() => false)); i++) await sleep(250); };
  await send("Page.enable"); await send("Runtime.enable"); await size(412);
  await open();
  await ev(`S.set.theme='light';S.set.welcome=0;S.set.lastBk=Date.now();save();R()`);
  ok((await ev(`MIGRATIONS.length`)) === 22 && (await ev(`JSON.stringify(S.shop.day)`)) === "{}", "data version 22 gives Up next an empty day list");
  const mg = await ev(`(()=>{const x={shop:{day:[1]}};MIGRATIONS[21](x);const y={shop:{}};MIGRATIONS[21](y);return JSON.stringify([x.shop.day,y.shop.day])})()`);
  ok(mg === '[{},{}]', "a broken or missing day list becomes empty: " + mg);

  // S18: three recipes on Up next, two with days
  const dow = await ev(`new Date().getDay()`);
  await ev(`(()=>{const a=S.recipes[0];['b','c'].forEach((k,i)=>S.recipes.push({...JSON.parse(JSON.stringify(a)),id:'rx'+k,title:['Bean chili','Corn soup'][i],short:''}));
   S.shop=blankShop();shopOn(a.id);shopOn('rxb');shopOn('rxc');T='browse';R()})()`);
  const ingN0 = await ev(`shopItems().length`);
  // Corn soup tomorrow, Bean chili today, the first recipe on no day
  const tomorrow = (dow + 1) % 7;
  await ev(`(()=>{const s=document.querySelector('select[data-a="rDay"][data-id="rxc"]');s.value='${tomorrow}';s.dispatchEvent(new Event('change',{bubbles:true}))})()`);
  await ev(`(()=>{const s=document.querySelector('select[data-a="rDay"][data-id="rxb"]');s.value='${dow}';s.dispatchEvent(new Event('change',{bubbles:true}))})()`);
  ok((await ev(`JSON.stringify(S.shop.day)`)) === JSON.stringify({ rxc: tomorrow, rxb: dow }), "picking days saves them: " + (await ev(`JSON.stringify(S.shop.day)`)));
  const order = await ev(`[...[...document.querySelectorAll('.card')].find(c=>c.querySelector('h3')?.textContent.startsWith('Up next')).querySelectorAll('.sec.upd, .rcn b')].map(x=>x.textContent)`);
  ok(order.slice(0,4).join('|').replace(/\|[^|]*$/,'') === 'Today|Bean chili|Tomorrow' && order[3] === 'Corn soup' && order[4] === 'Any day', "Up next by day: Today, Tomorrow, then Any day: " + order.join(" | "));
  ok((await ev(`shopItems().length`)) === ingN0 && ingN0 > 0, "the shopping list still has every recipe's ingredients (" + ingN0 + ")");
  await size(320); await shot("Up next", "upnext-320"); await size(412);
  await ev(`T='shop';R()`);
  ok(await ev(`[...document.querySelectorAll('.chip .cn')].some(b=>/^${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][dow]} Bean chili/.test(b.textContent))`), "the Shopping tab's Up next chips show the day");
  await ev(`T='browse';R()`);
  // Any day clears it; taking it off Up next drops its day
  await ev(`(()=>{const s=document.querySelector('select[data-a="rDay"][data-id="rxc"]');s.value='';s.dispatchEvent(new Event('change',{bubbles:true}))})()`);
  ok((await ev(`JSON.stringify(S.shop.day)`)) === JSON.stringify({ rxb: dow }), "Any day clears the day");
  await ev(`ACT.rOff({id:'rxb'})`);
  ok((await ev(`JSON.stringify(S.shop.day)`)) === "{}", "taking a recipe off Up next drops its day");
  await ev(`document.querySelector('#toast [data-a="undo"],#toast button')?.click()`); await sleep(200);
  ok((await ev(`JSON.stringify(S.shop.day)`)) === JSON.stringify({ rxb: dow }) && (await ev(`S.shop.rids.includes('rxb')`)), "Undo puts it back with its day");

  // S19: several timers
  await ev(`ACT.timer({s:'600',l:'Simmer'})`); await ev(`ACT.timer({s:'120',l:'Toast nuts'})`);
  ok((await ev(`TM.length`)) === 2 && /Another timer started/.test(await ev(`document.querySelector('#toast').textContent`)), "a second timer runs beside the first");
  await ev(`ACT.timer({s:'600',l:'Simmer'})`);
  ok((await ev(`TM.length`)) === 2 && /already running/.test(await ev(`document.querySelector('#toast').textContent`)), "the same timer again doesn't start a copy");
  await ev(`ACT.timer({s:'300',l:'Rest the dough'})`); await ev(`ACT.timer({s:'45',l:'Blanch'})`); await ev(`ACT.timer({s:'30',l:'Fifth'})`);
  ok((await ev(`TM.length`)) === 4 && /Four timers are running/.test(await ev(`document.querySelector('#toast').textContent`)), "four at most");
  const dk = await ev(`[...document.querySelectorAll('#tdock .tp span')].map(x=>x.textContent)`);
  ok(dk.join() === "Blanch,Toast nuts,Rest the dough,Simmer", "the dock lists them soonest first: " + dk);
  ok(JSON.parse(await ev(`localStorage.getItem('saucy-timers')`)).length === 4, "all four are saved, so a reload keeps them");
  await size(320); await sleep(200);
  const g = await ev(`(()=>{const d=document.getElementById('tdock').getBoundingClientRect(),n=document.getElementById('nav').getBoundingClientRect(),pb=parseFloat(getComputedStyle(document.body).paddingBottom);return {top:d.top,h:d.height,navTop:n.top,pb,vh:innerHeight}})()`);
  ok(g.h > 50 && g.pb >= g.h + 82, `at 320 px the dock wraps (${Math.round(g.h)} px) and the page leaves room for it (padding ${Math.round(g.pb)} px)`);
  ok(g.top + g.h <= g.navTop + 1, "the dock sits above the nav");
  const sw = await ev(`document.documentElement.scrollWidth`); ok(sw <= 320, "no sideways scroll at 320 px with four timers (" + sw + ")");
  await ev(`scrollTo(0,0)`);
  const shotR = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: g.top - 10, width: 320, height: g.vh - g.top + 10, scale: 2 } }); fs.writeFileSync(path.join(OUT, "timers-320.png"), Buffer.from(shotR.result.data, "base64"));
  await size(412);
  // One finishes: it moves to the top as Time's up
  await ev(`(()=>{const t=TM.find(x=>x.l=='Simmer');t.end=Date.now()-1;tick()})()`);
  ok((await ev(`document.querySelector('#tdock .tp').textContent`)).startsWith("Simmer") && (await ev(`document.querySelector('#tdock .tp').classList.contains('done')`)), "a finished timer moves to the front as Time's up");
  await ev(`ACT.timer({s:'90',l:'Sauce'})`);
  ok((await ev(`TM.length`)) === 4 && !(await ev(`TM.some(t=>t.done)`)), "starting another clears the finished one and keeps the three running");
  await ev(`TM=[];saveT();dock()`);
  ok((await ev(`document.body.classList.contains('hast')`)) === false, "no timers: dock gone");

  // S2 snapshot of Browse
  await ev(`T='browse';BC=null;R()`); await sleep(900);
  ok(await ev(`(()=>{const q=JSON.parse(localStorage.getItem('saucy-v1-snap')||'null');return !!q&&q.v==document.querySelector('.ver').textContent&&/Up next/.test(q.h.app)&&!!q.h.nav})()`), "Browse snapshot saved with this version");
  await ev(`T='shop';R()`); await sleep(900);
  ok(await ev(`/Up next/.test(JSON.parse(localStorage.getItem('saucy-v1-snap')).h.app)&&!/Start shopping/.test(JSON.parse(localStorage.getItem('saucy-v1-snap')).h.app)`), "another tab doesn't replace the snapshot");

  await size(320);
  for (const t of ["browse", "shop"]) { await ev(`T='${t}';R()`); await sleep(150);
    const w = await ev(`document.documentElement.scrollWidth`); ok(w <= 320, `${t}: no sideways scroll at 320 px (${w})`); }
  await ev(`T='browse';R()`);

  // 0.87.2 big recipe box: off-screen rows are skipped, but the list must stay exactly as tall (scroll bar and jumps),
  // and a redraw that changes nothing keeps the very same rows
  await size(412);
  const big = await ev(`(()=>{const base=S.recipes.slice();for(let i=S.recipes.length;i<400;i++){const a=JSON.parse(JSON.stringify(base[i%base.length]));a.id='bx'+i;a.title=a.title+' '+i;S.recipes.push(a)}
    T='browse';BC={k:'all'};RK='';R();scrollTo(0,0);const rows=[...document.querySelectorAll('#app .card>.rc')],first=rows[0],cv=getComputedStyle(first).contentVisibility;
    const h=first.offsetHeight,card=first.parentElement,real=card.scrollHeight;
    R();const same=document.querySelector('#app .card>.rc')===first;
    const st=document.createElement('style');st.textContent='.card>.rc{content-visibility:visible!important}';document.head.appendChild(st);const full=card.scrollHeight;st.remove();
    const out=[rows.length,cv,h,real,full,same];S.recipes.length=base.length;BC=null;RK='';R();return out})()`);
  ok(big[0] === 400 && big[1] === "auto", "400-recipe list: rows skip layout off screen: " + big.slice(0, 2));
  ok(Math.abs(big[3] - big[4]) <= 2, `the list is as tall with skipping as without (${big[3]} vs ${big[4]} px, rows ${big[2]} px)`);
  ok(big[5], "a redraw that changes nothing keeps the same row elements");

  ws.close(); ed.kill(); srv.close();
  console.log(fails ? `Verdict: FAIL (${fails})` : "Verdict: ALL PASS");
  process.exit(fails ? 1 : 0);
})().catch(e => { console.log("Verdict: FAIL " + e.message); process.exit(1); });

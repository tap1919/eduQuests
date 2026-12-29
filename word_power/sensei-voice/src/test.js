const { chromium } = require('playwright');
const F = 'file:///tmp/wp1/out/index.html';
const OUT = '/tmp/wp1/shots/'; require('fs').mkdirSync(OUT, { recursive: true });
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const R = {};
  // --- main flow at 1024x768
  const ctx = await b.newContext({ viewport: { width: 1024, height: 768 } });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type()==='error') errs.push(m.text()); });
  await p.goto(F); await wait(800);
  await p.mouse.click(5, 5); await wait(900);
  R.welcome = await p.evaluate(() => ({ log: SV._log.slice(), toast: document.getElementById('svToast').className, txt: document.querySelector('#svToast .sv-txt').textContent }));
  // mouth moves during welcome
  const seen = new Set(); for (let i=0;i<20;i++){ await wait(100); const c = await p.evaluate(()=>{const c=SV._cur(); return c?c.v:'-';}); seen.add(c); }
  R.welcomeMouths = [...seen].join('');
  await p.screenshot({ path: OUT + 'toast-1024.png' });
  await wait(2500);
  R.toastHiddenAfter = await p.evaluate(() => document.getElementById('svToast').className);
  // practice quiz: open tests, start practice set 1, answer wrong then right
  await p.click('#coClose').catch(()=>{}); await wait(400); await p.click('#testsBtn'); await wait(400);
  await p.click('[data-start="1"][data-kind="practice"]'); await wait(300);
  const ans = await p.evaluate(() => { const q = document.querySelectorAll('.ts-opt'); return q.length; });
  // find wrong + right through the run object is private: use text compare via QB? pick each until right
  const r1 = await p.evaluate(async () => {
    const out = [];
    const opts = [...document.querySelectorAll('.ts-opt')];
    for (const o of opts){ o.click(); await new Promise(r=>setTimeout(r,120)); const fb = document.querySelector('.ts-fb'); out.push(fb ? fb.textContent.slice(0,20) : ''); if (fb && /Yes!/.test(fb.textContent)) break; }
    return { out, log: SV._log.slice() };
  });
  R.practice = r1;
  await p.screenshot({ path: OUT + 'practice-1024.png' });
  // toast must not cover answer buttons / feedback
  R.overlap = await p.evaluate(() => {
    const t = document.getElementById('svToast').getBoundingClientRect();
    const hit = [...document.querySelectorAll('.ts-opt, .ts-fb button, .gbtn')].filter(e => { const r = e.getBoundingClientRect(); return r.width && !(r.right < t.left || r.left > t.right || r.bottom < t.top || r.top > t.bottom); }).map(e => e.textContent.trim().slice(0,30));
    return { toast: [Math.round(t.left), Math.round(t.top), Math.round(t.right), Math.round(t.bottom)], covers: hit, pointerEvents: getComputedStyle(document.getElementById('svToast')).pointerEvents };
  });
  // graded test start line
  await p.evaluate(() => { SV.stop(); });
  await p.click('[data-quit]').catch(()=>{}); await wait(300);
  await p.click('[data-start="1"][data-kind="pre"]').catch(e => R.preErr = e.message.slice(0,80)); await wait(500);
  R.preStart = await p.evaluate(() => SV._log.slice(-1)[0]);
  // in a graded test, picking an answer says nothing
  const before = await p.evaluate(() => SV._log.length);
  await p.evaluate(() => { SV.stop(); document.querySelector('.ts-opt').click(); }); await wait(500);
  R.gradedSilent = (await p.evaluate(() => SV._log.length)) === before;
  // mute: game mute silences the voice audio but caption still shows
  await p.evaluate(() => { FX.setMuted(true); SV.stop(); SV.say('06-level-up', true); });
  await wait(300);
  R.muted = await p.evaluate(() => ({ audioMuted: SV._cur() && SV._cur().a.muted, toast: document.getElementById('svToast').className }));
  await p.evaluate(() => FX.setMuted(false));
  R.errors = errs;
  await ctx.close();
  // --- reduced motion
  const c2 = await b.newContext({ viewport: { width: 1024, height: 768 }, reducedMotion: 'reduce' });
  const p2 = await c2.newPage(); await p2.goto(F); await wait(600); await p2.mouse.click(5,5); await wait(1200);
  R.reduced = await p2.evaluate(() => ({ log: SV._log.slice(), mouth: SV._cur() ? SV._cur().v : '-', toast: document.getElementById('svToast').className }));
  await c2.close();
  // --- sizes: toast fits
  const sizes = [[1024,768],[1366,768],[1920,1080],[768,1024],[1024,600],[844,390],[390,844]];
  R.sizes = [];
  for (const [w,h] of sizes){
    const c = await b.newContext({ viewport: { width: w, height: h } }); const pg = await c.newPage(); const e2=[]; pg.on('pageerror', e => e2.push(e.message));
    await pg.goto(F); await wait(500); await pg.mouse.click(5,5); await wait(700);
    const r = await pg.evaluate(() => { const t = document.getElementById('svToast').getBoundingClientRect(); return { inView: t.left >= 0 && t.right <= innerWidth && t.bottom <= innerHeight && t.top >= 0, w: Math.round(t.width), h: Math.round(t.height) }; });
    R.sizes.push({ w, h, ...r, errs: e2 });
    await pg.screenshot({ path: OUT + `vp-${w}x${h}.png` });
    await c.close();
  }
  console.log(JSON.stringify(R, null, 1));
  await b.close();
})();

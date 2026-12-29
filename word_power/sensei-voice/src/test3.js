const { chromium } = require('playwright');
const F = 'file:///tmp/wp1/out/index.html';
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const R = [];
  for (const [w,h] of [[1024,768],[1366,768],[1920,1080],[768,1024],[1024,600],[844,390],[390,844]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h } });
    const p = await ctx.newPage(); const errs=[]; p.on('pageerror', e => errs.push(e.message));
    await p.goto(F); await wait(500); await p.mouse.click(5,5); await wait(300);
    await p.evaluate(()=>SV.stop());
    await p.click('#coClose').catch(()=>{}); await wait(300);
    await p.click('#testsBtn'); await wait(300);
    await p.click('[data-start="2"][data-kind="practice"]'); await wait(300);
    await p.evaluate(async () => { const o = [...document.querySelectorAll('.ts-opt')]; for (const x of o.reverse()){ x.click(); await new Promise(r=>setTimeout(r,120)); if (document.querySelector('.ts-fb')) break; } SV.stop(); SV.say('03-try-again', true); });
    await wait(400);
    const r = await p.evaluate(() => {
      const t = document.getElementById('svToast').getBoundingClientRect();
      const ov = el => { const r = el.getBoundingClientRect(); return r.width && !(r.right <= t.left || r.left >= t.right || r.bottom <= t.top || r.top >= t.bottom); };
      const covers = [...document.querySelectorAll('.ts-opt, .ts-fb, .ts-prompt, .ts-card, .gbtn, .g-close, .ts-say')].filter(ov).map(e => (e.className.split(' ')[0]) + ':' + e.textContent.trim().slice(0,18));
      return { toast:[Math.round(t.left),Math.round(t.top),Math.round(t.right),Math.round(t.bottom)], inView: t.left>=0 && t.top>=0 && t.right<=innerWidth && t.bottom<=innerHeight, covers };
    });
    await p.screenshot({ path: `/tmp/wp1/shots/try-${w}x${h}.png` });
    R.push({ w, h, ...r, errs });
    await ctx.close();
  }
  console.log(JSON.stringify(R));
  await b.close();
})();

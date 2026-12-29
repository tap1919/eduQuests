const { chromium } = require('playwright');
const F = 'file:///tmp/wp1/out/index.html';
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await (await b.newContext({ viewport: { width: 1024, height: 768 } })).newPage(); const errs=[]; p.on('pageerror', e => errs.push(e.message));
  await p.goto(F); await wait(500); await p.mouse.click(5,5); await wait(200); await p.evaluate(()=>SV.stop());
  await p.click('#coClose').catch(()=>{}); await wait(300);
  await p.evaluate(()=>G.open()); await wait(600);
  // a picker may come first: click the Word Tag card if present
  const vis = await p.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent && /word tag/i.test(b.textContent)).map(b=>b.textContent.trim().slice(0,30)));
  if (vis.length) await p.evaluate(()=>{ const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /word tag/i.test(b.textContent)); b.click(); });
  await wait(600);
  const r = await p.evaluate(async () => {
    SV.stop(); const miss = []; const order = 'ZQXJKVWYFGBP'.split('');
    for (const c of order){ const k = document.querySelector('#gKeys [data-k="'+c+'"]'); if (!k || k.disabled) continue; k.click(); await new Promise(r=>setTimeout(r,150)); if (k.classList.contains('no')) miss.push(c); if (miss.length===2) break; }
    return { miss, log: SV._log.slice(), toast: document.querySelector('#svToast .sv-txt').textContent };
  });
  await p.screenshot({ path: '/tmp/wp1/shots/wordtag-hint-1024.png' });
  console.log(JSON.stringify({ picker: vis, ...r, errs }));
  await b.close();
})();

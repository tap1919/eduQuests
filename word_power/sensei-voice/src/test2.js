const { chromium } = require('playwright');
const F = 'file:///tmp/wp1/out/index.html';
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const R = {};
  for (const [w,h] of [[1024,768],[844,390]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h } });
    const p = await ctx.newPage(); const errs=[]; p.on('pageerror', e => errs.push(e.message));
    await p.goto(F); await wait(600); await p.mouse.click(5,5); await wait(3800);
    await p.click('#coClose').catch(()=>{}); await wait(300);
    await p.click('#testsBtn'); await wait(300);
    await p.click('[data-start="2"][data-kind="practice"]'); await wait(300);
    const seq = [];
    for (let qn=0; qn<8; qn++){
      // click from the LAST option backwards so first tries are often wrong
      const r = await p.evaluate(async () => {
        const opts = [...document.querySelectorAll('.ts-opt')].reverse(); const tries = [];
        for (const o of opts){ if (o.disabled) continue; o.click(); await new Promise(r=>setTimeout(r,150)); const fb = document.querySelector('.ts-fb'); const t = fb ? fb.textContent : ''; tries.push(/Yes!/.test(t) ? 'R' : /answer is/.test(t) ? 'S' : 'W'); if (/Yes!|answer is/.test(t)) break; }
        return { tries: tries.join(''), said: SV._log.slice(-1)[0] };
      });
      seq.push(r);
      if (qn===0 && w===844) await p.screenshot({ path: '/tmp/wp1/shots/practice-844x390.png' });
      if (qn===0 && w===1024) await p.screenshot({ path: '/tmp/wp1/shots/practice-1024.png' });
      await wait(3600);
      const nx = await p.$('[data-nextq]'); if (nx) await nx.click(); else break; await wait(250);
    }
    R['practice_'+w] = { seq, log: await p.evaluate(()=>SV._log.slice()), errs };
    await ctx.close();
  }
  console.log(JSON.stringify(R, null, 1));
  await b.close();
})();

// Games pack test: Battle 09/10/11, Unscramble 12/03/04/05, toast on top, no errors. node test5.js <index.html> <tag>
const { chromium } = require('playwright');
const F = 'file://' + process.argv[2], TAG = process.argv[3] || 'wp';
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const out = {};
  for (const vp of [{ width: 1024, height: 768 }, { width: 844, height: 390 }]) {
    const p = await (await b.newContext({ viewport: vp })).newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(F); await wait(500); await p.mouse.click(5, 5); await wait(200); await p.evaluate(() => SV.stop());
    await p.click('#coClose').catch(() => {}); await wait(300);
    const R = {};
    // ---- Battle: win the first rival with right answers
    await p.evaluate(() => { SV._log.length = 0; BT.open(); });
    await wait(300);
    await p.evaluate(() => document.querySelector('#bRivals .rival:not(:disabled)').click());
    await wait(400);
    R.battleStart = await p.evaluate(() => ({ log: SV._log.slice(), toast: document.querySelector('#svToast').className, z: [getComputedStyle(document.getElementById('battle')).zIndex, getComputedStyle(document.getElementById('svToast')).zIndex] }));
    await p.screenshot({ path: `/tmp/tshots/${TAG}-battle-start-${vp.width}.png` });
    R.during = [];
    for (let k = 0; k < 12; k++) {
      const st = await p.evaluate(() => {
        if (!document.getElementById('bEnd').hidden) return 'end';
        const ask = document.getElementById('bAsk'), w = ask.querySelector('b').textContent.toLowerCase(), same = !!ask.querySelector('.same');
        const ok = BATTLE.words[w][same ? 'syn' : 'ant'];
        const btn = [...document.querySelectorAll('#bChoices .choice')].find(x => ok.includes(x.dataset.c)) || document.querySelector('#bChoices .choice');
        const before = SV._log.length; btn.click(); return SV._log.slice(before).join(',') || 'silent';
      });
      if (st === 'end') break; R.during.push(st); await wait(1700);
    }
    await wait(500);
    R.battleWin = await p.evaluate(() => ({ head: document.getElementById('bEndHead').textContent, log: SV._log.slice(), toast: document.querySelector('#svToast .sv-txt').textContent }));
    await p.screenshot({ path: `/tmp/tshots/${TAG}-battle-win-${vp.width}.png` });
    // ---- Battle: lose (pick wrong answers) on rematch
    await p.evaluate(() => { SV.stop(); SV._log.length = 0; document.querySelector('#bEndBtns [data-rival]:last-of-type'); const bs=[...document.querySelectorAll('#bEndBtns [data-rival]')]; bs[bs.length-1].click(); });
    await wait(400);
    for (let k = 0; k < 6; k++) {
      const st = await p.evaluate(() => {
        if (!document.getElementById('bEnd').hidden) return 'end';
        const ask = document.getElementById('bAsk'), w = ask.querySelector('b').textContent.toLowerCase(), same = !!ask.querySelector('.same');
        const ok = BATTLE.words[w][same ? 'syn' : 'ant'];
        const btn = [...document.querySelectorAll('#bChoices .choice')].find(x => !ok.includes(x.dataset.c)); btn.click(); return 'ok';
      });
      if (st === 'end') break; await wait(2600);
    }
    await wait(400);
    R.battleLose = await p.evaluate(() => ({ head: document.getElementById('bEndHead').textContent, log: SV._log.slice(), toast: document.querySelector('#svToast .sv-txt').textContent }));
    await p.screenshot({ path: `/tmp/tshots/${TAG}-battle-lose-${vp.width}.png` });
    await p.evaluate(() => { SV.stop(); BT.close(); });
    // ---- Unscramble
    await p.evaluate(() => { SV._log.length = 0; UN.open(); });
    await wait(300);
    R.un = await p.evaluate(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms));
      const res = [];
      const fill = (good) => { const w = UN.__state().word.toUpperCase();
        const el = document.getElementById('unscr');
        for (let k = 0; k < w.length; k++) {
          const slot = el.querySelector(`[data-slot="${k}"]`); if (slot.classList.contains('lock') || slot.classList.contains('fill')) continue;
          const tiles = [...el.querySelectorAll('[data-tile]:not(.used)')];
          const t = good ? tiles.find(x => x.textContent === w[k]) : (tiles.find(x => x.textContent !== w[k]) || tiles[0]);
          t.click();
        }
        el.querySelector('[data-check]').click(); };
      // two wrong tries
      for (let n = 0; n < 2; n++) { SV.stop(); const before = SV._log.length; const greenBefore = document.querySelectorAll('#unSlots .lock').length; fill(false); await sleep(200);
        res.push({ miss: n + 1, said: SV._log.slice(before).join(','), green: document.querySelectorAll('#unSlots .lock').length, fb: (document.getElementById('unFb')||{}).textContent }); }
      // now solve 3 in a row
      SV.stop(); fill(true); await sleep(300);
      for (let n = 0; n < 2; n++) { document.querySelector('#unscr [data-next]').click(); await sleep(150); SV.stop(); const before = SV._log.length; fill(true); await sleep(300); res.push({ win: n + 2, said: SV._log.slice(before).join(',') }); }
      return { res, log: SV._log.slice() };
    });
    await p.screenshot({ path: `/tmp/tshots/${TAG}-unscramble-${vp.width}.png` });
    R.errs = errs; out[vp.width] = R; await p.close();
  }
  console.log(JSON.stringify(out, null, 1));
  await b.close();
})();

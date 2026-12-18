'use strict';
// "The climbers around you": the student's own board on the results screens.
// Shows their rank this week and the 2 climbers above and below them, never the whole bottom of the list.
(() => {
  const RANGE = { today: 'TODAY', week: 'THIS WEEK', all: 'ALL TIME' };
  function el(tag, attrs, kids) {
    const e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(k => { if (k === 'class') e.className = attrs[k]; else if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); });
    (kids || []).forEach(k => { if (k) e.append(k); });
    return e;
  }
  async function render(box, game, call, games) {
    if (!box) return;
    box.textContent = '';
    box.className = 'around';
    games = games || { classic: true, dash: true };
    const tabs = el('div', { class: 'atabs', role: 'tablist' });
    [['classic', 'CLASSIC'], ['dash', 'WALL DASH']].forEach(([k, t]) => {
      if (!games[k]) return;
      const b = el('button', { type: 'button', class: 'atab' + (k === game ? ' on' : ''), role: 'tab', 'aria-selected': String(k === game), text: t });
      b.onclick = () => render(box, k, call, games);
      tabs.append(b);
    });
    box.append(tabs);
    let d;
    try { const r = await call('/api/around', { game: game, range: 'week' }); if (!r.ok) return; d = r.data; } catch (e) { return; }
    const card = el('div', { class: 'arank' }, [
      el('div', { class: 'k', text: 'YOUR RANK ' + RANGE[d.range] }),
      el('div', { class: 'big', text: d.rank ? '#' + d.rank : '—' }),
      el('div', { class: 'of', text: d.rank ? 'out of ' + d.total + ' climber' + (d.total === 1 ? '' : 's') + ' with a score' : 'Finish a run to get on the board' })]);
    box.append(card);
    if (d.around.length) {
      const ol = el('ol', { class: 'alist' });
      d.around.forEach(r => ol.append(el('li', { class: r.me ? 'me' : '' }, [
        el('span', { class: 'r', text: String(r.rank) }), el('span', { class: 'n', text: r.me ? 'You · ' + r.name : r.name }),
        el('span', { class: 'lv', text: 'LVL ' + r.level }), el('span', { class: 's', text: String(r.best) })])));
      box.append(el('div', { class: 'alab', text: 'THE CLIMBERS AROUND YOU' }), ol);
    }
    const msg = d.ahead ? ['Just ', el('b', { text: d.ahead.diff + ' point' + (d.ahead.diff === 1 ? '' : 's') }), ' to pass ', el('b', { text: d.ahead.name }), (/\.$/.test(d.ahead.name) ? ' ' : '. ') + 'You can do it!']
      : d.rank === 1 ? ['You are ', el('b', { text: '#1' }), ' ' + RANGE[d.range].toLowerCase() + '. Can you beat your own best?']
      : ['Play a run to climb onto the board!'];
    const sn = el('div', { class: 'sn', 'aria-hidden': 'true' });
    const p = el('p', {}); msg.forEach(m => p.append(typeof m === 'string' ? document.createTextNode(m) : m));
    box.append(el('div', { class: 'agoal' }, [sn, p]));
    if (typeof WCArt !== 'undefined') WCArt.sensei(sn, 'happy');
  }
  window.WCAround = { render: render };
})();

// Room to Grow: Rival owner mood strip shown on the Rivals screen. Drawing only; reads from moodView() in mood.js.
TABS.mood = U => {
  const esc = x => String(x).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  return {
    html: o => {
      if (!o || !RIV.includes(o)) return '';
      const v = moodView(U.S, o);
      const cls = v.k === 'friendly' ? 'good' : v.k === 'hostile' ? 'bad' : 'soft';
      return `<div class="rmood rmood-${v.k}">
        <div class="rmood-top"><b class="${cls}">${esc(v.label)}</b><span class="soft">${v.v > 0 ? '+' : ''}${v.v} rating</span></div>
        <p class="rmood-why">${esc(v.why)}</p>
        <p class="soft rmood-fx">${esc(v.desc)}${v.stakePct >= 5 ? ` You hold ${v.stakePct.toFixed(1)}% of their shares.` : ''}</p>
      </div>`;
    },
    act: {},
  };
};

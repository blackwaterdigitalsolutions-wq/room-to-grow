// Room to Grow: the board for owning a whole street, on a hotel's Run tab. Drawing only; numbers come from yoursView() in yours.js.
TABS.yours = U => {
  const { sec, btn } = U, esc = x => String(x).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  return {
    // it stays out of the way until you own two hotels on the street
    html: h => {
      if (!h || h.o !== 'you') return ''; const v = yoursView(U.S, h.d); if (!v.yours && v.have < 2) return '';
      const law = v.over ? `<p class="bad">${v.yours ? 'You own' : 'That would make you the owner of'} ${v.share}% of the rooms in ${esc(v.city)}. Past half, the city opens an inquiry.</p>` : '';
      if (v.yours) return `${sec('street', 'Your street', `${v.pct}% more guests`)}<div class="yours-board"><p>Every hotel ${esc(v.on)} is yours.${v.rival ? ' A rival is building here. When it opens, the arch and the extra guests go.' : ' It lasts until you sell one or a rival opens here.'}</p>
        <label for="streetname">Name on the arch</label><div class="row"><input type="text" id="streetname" maxlength="${YOURS_NAME}" autocomplete="off" value="${esc(v.name)}">${btn('Put it up', 'streetname', h.d)}</div>${law}</div>`;
      const todo = [v.left.length ? `buy ${esc(list(v.left))}` : '', v.build ? `open ${v.build} more` : ''].filter(Boolean).join(', and ');
      return `${sec('street', 'Own the street', `${v.have} of ${v.of}`)}<div class="yours-board"><p>To own all of ${esc(v.street)}, ${todo}. You get an arch with a name you choose, your banners on the lamps, and ${v.pct}% more guests here.</p>${law}</div>`;
    },
    act: { streetname: d => { const e = document.getElementById('streetname'); if (e) nameStreet(U.S, +d, e.value); } },
  };
};

// The existing Rival and Buyouts pages share the same current offer and deadline.
function rivalDealNotice(s, o) {
    const p = rivalPending(s, o), tier = { 'First target': 'The smallest of your rivals, so the cheapest one to buy.', 'Mid-game target': 'Neither the smallest nor the largest of your rivals.', 'Major rival': 'The largest of your rivals, and the most expensive to buy.' }[rivalTier(s, o)];
    return '<p class="soft">' + tier + '</p>' + (p ? `<p class="hint"><b>${CO[p.buyer]} has made a bid.</b> You have ${Math.max(0, p.at - s.week + 1)} weeks to bid first at ${Math.round(p.pct * 100)}% of net worth or more. Their offer is worth ${usd(group(s, o).eq * p.pct)} today.</p>` : '');
}
// The giant's warning on the Rivals page: when it comes, and which hotels in your cities it wants
function giantNotice(s) {
    const g = giantComing(s); if (!g) return '';
    return `<h3>${CO[GIANT.o]} is coming</h3><p class="hint">The biggest hotel company in the country will buy ${s.entry.big.pick.length} hotels in ${g.weeks} week${g.weeks === 1 ? '' : 's'}. ${g.hs.length ? `In your cities it wants ${andList(g.hs.map(h => String(h.name).replace(/[&<>"']/g, '')))}. Buy one first and it has to look elsewhere.` : 'None of them are in your cities, but it may build there.'}</p>`;
}

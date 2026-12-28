// The existing Rival and Buyouts pages share the same current offer and deadline.
function rivalDealNotice(s, o) {
    const p = rivalPending(s, o), tier = rivalTier(s, o);
    return '<p class="soft">' + tier + '.</p>' + (p ? `<p class="hint"><b>${CO[p.buyer]} has made a bid.</b> You have ${Math.max(0, p.at - s.week + 1)} weeks to bid first at ${Math.round(p.pct * 100)}% of net worth or more. Their offer is worth ${usd(group(s, o).eq * p.pct)} today.</p>` : '');
}

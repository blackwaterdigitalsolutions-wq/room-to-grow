// Room to Grow: what guests can pay extra for. Rules only, no drawing.
// Nothing is on sale until the player prices it, and until then every function here changes nothing.
const extrasStart = s => { };
const extrasWeek = s => { };
const extraPull = h => 1; // guests who pick or skip this hotel because of its extras
const extraNight = (s, h) => 0; // income for each night sold
const extraCost = (s, h, n) => 0; // what the extras cost to provide in a week with n nights sold
const extraRep = h => 0; // points on reputation

// Room to Grow: what guests think, by category, and the bill for each hotel's week. Rules only, no drawing.
const voiceStart = s => { };
const voiceWeek = s => { };
// h.bill: where last week's money came from and went, line by line. h.bill0 is the week before
function billWeek(s, h, free, q, n, cs) { h.bill0 = h.bill; h.bill = { rooms: Math.round(free * roomRate(s, h, rt(s, h))), con: Math.round(q ? q * h.con.rate : 0), extras: Math.round(n * perNight(s, h)), nights: Math.round(n), ...Object.fromEntries(Object.entries(cs).map(([k, v]) => [k, Math.round(v)])) }; }

// Room to Grow: rival owner mood (friendly, neutral, or hostile). Rules only, no drawing.
// Keeps it simple: one rating (-100 to +100) per rival with the reason it last moved.
// No truces or joint projects. Starts at 0 (neutral), so ignoring this feature leaves the game fair.
// Buying up a rival's shares turns them hostile; friendly rivals ease off price wars and poaching.
const MOOD_MIN = -100, MOOD_MAX = 100, MOOD_HI = 25, MOOD_LO = -25;
const MOOD_TIER = [
  { k: 'hostile', n: 'Hostile', dare: 1.45, d: 'Pushes harder with price wars and poaching.' },
  { k: 'neutral', n: 'Neutral', dare: 1, d: 'Watches you like any other rival.' },
  { k: 'friendly', n: 'Friendly', dare: .35, d: 'Leaves you alone and avoids price wars.' },
];

function moodStart(s) {
  const src = s.rmood && typeof s.rmood === 'object' ? s.rmood : {};
  const out = {};
  for (const o of RIV) {
    const e = src[o];
    const v = e && Number.isFinite(e.v) ? clamp(Math.round(e.v), MOOD_MIN, MOOD_MAX) : 0;
    const why = e && typeof e.why === 'string' && e.why.trim() ? e.why.slice(0, 120) : 'No history yet.';
    const band = e && Number.isInteger(e.band) ? clamp(e.band, 0, 3) : 0;
    out[o] = { v, why, band };
  }
  s.rmood = out;
}
function moodOf(s, o) {
  if (!s.rmood || !s.rmood[o]) moodStart(s);
  return s.rmood[o] || { v: 0, why: 'No history yet.', band: 0 };
}
function moodTier(v) {
  if (v >= MOOD_HI) return MOOD_TIER[2];
  if (v <= MOOD_LO) return MOOD_TIER[0];
  return MOOD_TIER[1];
}
function moodMove(s, o, delta, why) {
  if (!RIV.includes(o) || !Number.isFinite(delta)) return false;
  if (!s.rmood) moodStart(s);
  const m = s.rmood[o];
  const was = moodTier(m.v).k;
  m.v = clamp(Math.round(m.v + delta), MOOD_MIN, MOOD_MAX);
  if (typeof why === 'string' && why.trim()) m.why = why.trim().slice(0, 120);
  const now = moodTier(m.v);
  if (now.k !== was && CO[o]) {
    say(s, `${CO[o]} turned ${now.n.toLowerCase()}: ${m.why}`, now.k === 'friendly' ? 'good' : now.k === 'hostile' ? 'bad' : '');
  }
  return true;
}
const moodDare = (s, o) => moodTier(moodOf(s, o).v).dare;
const moodFriendly = (s, o) => moodTier(moodOf(s, o).v).k === 'friendly';
// Subtle takeover/stake pricing nudge: hostile rivals dig in slightly, friendly ones are slightly more open.
const moodTakeX = (s, o) => {
  const k = moodTier(moodOf(s, o).v).k;
  return k === 'hostile' ? 1.04 : k === 'friendly' ? .97 : 1;
};
// what buying a hotel does: a rival you buy from warms to you, most of all when it needed the cash, and one you beat to a hotel does not
const MOODDEAL = { help: 20, fair: 10, beat: -15 };
function moodDeal(s, h) {
  if (RIV.includes(h.o)) { const short = s.co[h.o].cash < 2e5; moodMove(s, h.o, short ? MOODDEAL.help : MOODDEAL.fair, short ? `You bought ${h.name} when they needed the cash.` : `You did a deal with them for ${h.name}.`); }
  for (const o of RIV) { const p = s.co[o] && !s.co[o].gone && s.co[o].plan; if (p && p.k === 'buy' && p.h === h.id) moodMove(s, o, MOODDEAL.beat, `You bought ${h.name} before they could.`); }
}
function stakeBand(pct) {
  if (pct >= .25) return 3;
  if (pct >= .10) return 2;
  if (pct >= .05) return 1;
  return 0;
}
function moodWeek(s) {
  if (!s.rmood) moodStart(s);
  for (const o of RIV) {
    if (!s.co[o] || s.co[o].gone) continue;
    const m = s.rmood[o];
    // Buying up a rival's shares turns them hostile
    const pct = typeof stakeOf === 'function' ? stakeOf(s, symOf(o)) : heldPct(s, o);
    const band = stakeBand(pct);
    if (band > m.band) {
      const msg = band === 3 ? 'You own a quarter of their shares.'
        : band === 2 ? 'You built a 10% stake in them.'
          : 'You started buying their shares.';
      const hit = band === 3 ? -30 : band === 2 ? -20 : -15;
      m.band = band;
      moodMove(s, o, hit, msg);
    } else if (band < m.band) {
      m.band = band;
    }
    // Gentle drift back toward neutral over a long time only when stake is gone
    if (band === 0 && m.v !== 0 && s.week % 26 === 0) {
      m.v += m.v > 0 ? -Math.min(2, m.v) : Math.min(2, -m.v);
    }
  }
}
function moodView(s, o) {
  const m = moodOf(s, o), t = moodTier(m.v);
  const pct = typeof stakeOf === 'function' ? stakeOf(s, symOf(o)) : heldPct(s, o);
  return {
    v: m.v,
    k: t.k,
    label: t.n,
    desc: t.d,
    why: m.why,
    dare: t.dare,
    takeX: moodTakeX(s, o),
    stakePct: Math.round(pct * 1000) / 10,
  };
}

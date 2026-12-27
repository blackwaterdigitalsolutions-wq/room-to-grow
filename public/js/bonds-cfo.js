// Room to Grow: lets the finance chief run the company's bonds (#451). Rules only, no drawing.
// Loaded after duties.js so DUTY, EXEC and DO are already defined.
DUTY.cfo.bonds = ['Company bonds', 'Buys back due or pricey bonds when cash allows, and sells safe 5-year bonds only when rates beat the bank.'];
EXEC.cfo.jobs.bonds = DUTY.cfo.bonds;
DO.cfo.bonds = (s, x) => {
  // First: buy back due-soon, pricey, or high-LTV bonds when cash stays well above the reserve.
  for (const b of [...s.bond.list].sort((a, q) => a.due - q.due)) {
    if (backWhy(s, b, b.amt)) continue;
    const dueSoon = b.due - s.week <= 52, pricey = couponOf(b) > rateOf(s) + .01, heavy = ltv(s) > .5;
    if (!dueSoon && !pricey && !heavy) continue;
    const cost = redeemCost(s, b, b.amt);
    if (spare(s) - cost < 25e4 || !may(s, x, cost, 'bond', b.id)) continue;
    if (buyBond(s, b.id, 1)) { spend(s, x, cost); note_(s, x, `bought back ${usd(b.amt)} of bonds`, cost); return; }
  }
  // Second: sell conservative 5-year bonds only if public, investment-grade, low debt, cash is tight, and cheaper than the bank.
  if (bondWhy(s) || s.bond.g >= JUNK || ltv(s) >= .35 || spare(s) >= 5e5) return;
  const amt = Math.min(bondMost(s), 1e6, Math.floor(soloMax(s, x) / 1e4) * 1e4); // never past the line you set
  if (amt < BOND.min || !bondVote(s, amt) || amt > execLeft(s, x)) return;
  const q = quote(s, amt, 5, 0);
  if (q.g >= JUNK || q.r >= rateOf(s) - .002) return;
  if (sellBond(s, amt, 5, 0)) { spend(s, x, amt); note_(s, x, `sold ${usd(amt)} of 5-year bonds`, amt); }
};

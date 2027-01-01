// Room to Grow: borrowing part of the price where you buy a rental, put one up, build a hotel (#654), or start or buy a business (#702). One choice of loan for all of them, kept while you look around. Drawing only: the rules are finPlan and finTake in capital.js
TABS.finance = U => {
  const { usd, wks, btn, hint, seg } = U; let part = 0, years = 10, bank = '';
  const NAMES = ['No loan', 'A quarter', 'Half', 'The most'], S = () => U.S, open = k => termBankOpen(S(), k), lender = () => open(bank) ? bank : S().bank.k, on = () => part > 0 && U.OPEN.bank(S());
  // the most this lender gives today is slow to work out, and a page asks for it once for every price on it
  let memo = ['', 0]; const most = () => { const s = S(), k = JSON.stringify([s.week, years, lender(), s.co.you.debt, s.co.you.cash, s.termLoans, owed(s), s.hold, mine(s).length]); if (memo[0] !== k) memo = [k, termMax(s, years, lender())]; return memo[1]; };
  const pick = () => on() ? { part: FINPART[part], years, bank: lender() } : null, plan = price => finPlan(S(), price, pick(), on() ? most() : 0);
  // what this bank would charge on what it would lend for the last price asked about
  let asked = 0; const rate = k => { const s = S(), q = asked && termQuote(s, Math.max(1, Math.min(asked * FINPART[part], asked * (1 - BANKS[k].down), termMax(s, years, k))), years, k); return q && !q.why ? `${(q.r * 100).toFixed(2)}% a year. ` : ''; };
  return {
    pick, plan: price => { asked = price; return plan(price); },
    // what the loan is for one price, under that price
    line: price => { const p = plan(price); return !on() ? '' : p.amt ? ` ${BANKS[p.bank].n} lends ${usd(p.amt)}, and you pay back ${usd(p.pay)} a week.` : ` No loan for this one.${most() >= FINMIN ? ` Loans here start at ${usd(FINMIN)}.` : ''}`; },
    // adds: false when what you buy adds nothing to what the bank will lend you
    html: (adds = true) => {
      const s = S(); if (!U.OPEN.bank(s)) return ''; const k = lender(), m = on() ? most() : 0, why = !on() || m >= FINMIN ? '' : s.hold ? 'The bank is waiting for payments, so nobody lends you more.' : `${BANKS[k].n} will not lend you more now. Your hotels have to earn more, or you have to owe less.`;
      return `<h4>Borrow part of it?</h4>${seg('finpart', NAMES, part, [0, 1, 2, 3])}${!on() ? '' : `<h4>From whom?</h4><div class="terms bank-choices">${Object.keys(BANKS).filter(open).map(b => `<button data-a="finbank" data-v="${b}" aria-pressed="${b === k}"><b>${BANKS[b].n}</b><span>${rate(b)}${Math.round(BANKS[b].down * 100)}% of the price must be paid in cash</span></button>`).join('')}</div><h4>For how long?</h4>${seg('finyears', TERM_YEARS.map(y => `${y} years`), years, TERM_YEARS)}${why ? `<p class="bad">${why}</p>` : hint(`${BANKS[k].n} lends you up to ${usd(m)} over ${years} years at a fixed rate. The hotels you own back the loan, and the payments start next week.${adds ? '' : ' What you buy here adds nothing to your borrowing limit.'}`)}`}`;
    },
    act: { finpart: i => { part = +i; U.sfx.tap(); }, finbank: k => { bank = k; U.sfx.tap(); }, finyears: y => { years = +y; U.sfx.tap(); } } };
};

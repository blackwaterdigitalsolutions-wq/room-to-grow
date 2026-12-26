// Room to Grow: board meetings you call. You choose what is on the agenda, and each item gets a vote of its own. Rules only, no drawing.
// The votes are the ones in board.js: boardAsk decides, boardLean says which way each director goes. This file only gathers the items, holds the meeting and keeps the minutes
// s.board.ag: items for the next meeting. s.board.call: no called meeting before this week. s.board.min: { w, called, r: [{ k, yes, won, v: who said yes, by seat }] } the last meeting that voted, or null
const CALLGAP = 8;
// why an item cannot be voted on now: 'ok' it is already approved, 'no' they refused it a short while ago
const agendaWhy = (s, k) => !Object.hasOwn(BASK, k) || !s.pub.on || holdsVote(s) ? 'none' : boardOk(s, k) ? 'ok' : (s.board.no[k] || 0) > s.week ? 'no' : '', agendaOf = s => (s.board.ag || []).filter(k => !agendaWhy(s, k));
function setAgenda(s, k) { if (agendaWhy(s, k)) return false; const b = s.board; b.ag = b.ag.includes(k) ? b.ag.filter(x => x !== k) : [...b.ag, k]; return true; }
// 'own': your shares decide everything already. 'soon': you called one a short while ago
const callWhy = s => !s.pub.on || holdsVote(s) ? 'own' : (s.board.call || 0) > s.week ? 'soon' : !agendaOf(s).length ? 'empty' : '';
// one item at a time, each with the votes it would have had on its own
function voteAgenda(s, called) {
  const b = s.board, items = agendaOf(s); if (!items.length) return false; const r = items.map(k => { const v = b.seats.map(x => boardLean(s, x, k)), won = boardAsk(s, k); return { k, yes: v.filter(Boolean).length + 1, won, v }; });
  b.min = { w: s.week, called: called ? 1 : 0, r }; b.ag = []; const yes = r.filter(x => x.won).map(x => BASK[x.k].n), no = r.filter(x => !x.won).map(x => BASK[x.k].n); b.log = `${yes.length ? `Approved: ${yes.join(', ')}.` : ''}${no.length ? `${yes.length ? ' ' : ''}Refused: ${no.join(', ')}.` : ''}`; return true;
}
function callMeeting(s) { if (callWhy(s)) return false; s.board.call = s.week + CALLGAP; return voteAgenda(s, true); }
function agendaStart(s) {
  const b = s.board; b.ag = Array.isArray(b.ag) ? [...new Set(b.ag.filter(k => typeof k === 'string' && Object.hasOwn(BASK, k)))] : []; if (!(b.call >= 0 && b.call < 1e6)) b.call = 0;
  const m = b.min, ok = x => x && Object.hasOwn(BASK, x.k) && x.yes >= 1 && x.yes <= 5 && Array.isArray(x.v) && x.v.length === 4; b.min = m && m.w >= 0 && m.w < 1e6 && Array.isArray(m.r) && m.r.length && m.r.every(ok) ? { w: m.w, called: m.called ? 1 : 0, r: m.r.map(x => ({ k: x.k, yes: Math.round(x.yes), won: !!x.won, v: x.v.map(Boolean) })) } : null;
}

// Room to Grow: a pet in the lobby (#192). Rules only, no drawing.
// Just for charm: it costs nothing, changes no number, and never rolls the game's dice. One for each hotel, and it stays with the building.
// h.pet = { k: cat or dog, c: coat, n: name }. A hotel without one has no h.pet at all.
const PETNAME = 14, PETS = {
  cat: { n: 'cat', coats: { ginger: 'Ginger', black: 'Black and white', gray: 'Gray', calico: 'Calico' }, names: ['Biscuit', 'Pickles', 'Mabel', 'Olive', 'Duchess'] },
  dog: { n: 'dog', coats: { gold: 'Golden', brown: 'Brown', spots: 'Spotted', gray: 'Gray' }, names: ['Walnut', 'Gus', 'Waffles', 'Otis', 'Pepper'] } };
// what guests write. @ is the name
const PETSAY = {
  cat: ['@ sat on my suitcase and I nearly missed my train.', 'Checked in for one night. Stayed a second one for @.', 'I rang the bell. @ looked at me. Then someone came.', '@ let me scratch behind one ear. Twice. Best part of the trip.', 'My kids still ask how @ is doing.'],
  dog: ['@ walked me to the elevator. Slowly.', 'Long day, late flight, and then @ put a paw on my shoe.', '@ slept through my whole check-in. Goals.', 'We came back for @. The room was nice too.', 'My kids still ask how @ is doing.'] };

// letters, numbers and a few marks only, so a name can never carry markup
const cleanPet = t => String(t).replace(/[^A-Za-z0-9 '.-]/g, '').replace(/\s+/g, ' ').trim().slice(0, PETNAME).trim();
const petKind = k => typeof k === 'string' && Object.hasOwn(PETS, k), petCoat = (k, c) => petKind(k) && typeof c === 'string' && Object.hasOwn(PETS[k].coats, c);
const petName = (h, k) => PETS[k].names[h.id % PETS[k].names.length]; // what it is called until the player says otherwise
const petIn = h => h.o === 'you' && h.pet && !shut(h) ? h.pet : null; // building work sends it home with the staff
function petsStart(s) { for (const h of s.hotels) { const p = h.pet; if (p === undefined) continue; if (!p || typeof p !== 'object' || !petCoat(p.k, p.c)) { delete h.pet; continue; } h.pet = { k: p.k, c: p.c, n: typeof p.n === 'string' && cleanPet(p.n) || petName(h, p.k) }; } }
function setPet(h, k, c, n) { if (!h || h.o !== 'you' || !petCoat(k, c)) return false; h.pet = { k, c, n: cleanPet(n) || petName(h, k) }; return true; }
function dropPet(h) { if (!h || h.o !== 'you' || !h.pet) return false; delete h.pet; return true; }
// one more review now and then, on top of the others, so it never hides what guests think of the hotel
function petReview(s, h) {
  const p = petIn(h), q = Math.floor(s.week / 3); if (!p || (q + h.id) % 2) return null; const l = PETSAY[p.k];
  return { stars: 5, t: l[((q + h.id) / 2) % l.length].replace('@', () => p.n), by: FIRST[(q * 5 + h.id * 3 + 21) % FIRST.length], pet: 1 };
}

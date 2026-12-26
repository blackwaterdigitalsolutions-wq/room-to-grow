// Room to Grow: the kinds of room a hotel sells, and what each costs a night. Rules only, no drawing.
// A hotel nobody has touched sells one kind of room, and every function here then changes nothing, so older games play on exactly as before.
const roomsStart = s => { };
const roomsWeek = s => { };
const openRooms = h => h.rooms; // rooms you can sell this week, without floors being rebuilt
const roomPull = (h, r, i, f) => Math.exp(ELA[i] * (1 - r / f)); // how much guest group i likes this hotel's rooms at base rate r, where f is the fair rate
const roomRate = (s, h, rate) => rate; // what a room sells for on average when the base rate is this
const roomWare = h => 1; // supplies and cleaning for a sold room, against a standard one
const roomRep = h => 0; // points on reputation

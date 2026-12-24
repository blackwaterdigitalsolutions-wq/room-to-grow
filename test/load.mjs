import { readFileSync } from 'node:fs';
const read = f => readFileSync(new URL('../public/js/' + f + '.js', import.meta.url), 'utf8');
const NAMES = 'newGame,step,resolve,evView,migrate,stake,worth,value,mine,room,rateOf,ltv,noi,fair,cityOf,lowest,doWork,workCost,offer,takeover,group,groupNeed,openCity,hire,canList,goPublic,talkOpen,talkOffer,counterPct,inspect,canBrand,launch,askFlag,flagNeed,flags,flagMax,fees,campaign,campCost,takeBid,legacy,goalHint,WALT,coverage,rnd,D,T,AM,CITY,RIV,CO,GO,SCEN,GOAL,END';
export const game = new Function(read('engine') + read('systems') + `;return {${NAMES}}`)();
export const bad = s => !Number.isFinite(game.stake(s)) || s.hotels.some(h => ![h.val, h.rate, h.rep, h.cond, h.rooms].every(Number.isFinite));

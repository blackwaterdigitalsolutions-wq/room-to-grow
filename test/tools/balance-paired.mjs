// Same outcomes, seeds, horizon and median calculation as balance.mjs.
// Parallel paired Standard Starlite audit, with progress by strategy.
// Usage: node test/tools/balance-paired.mjs /path/to/baseline [games=60] [workers=7] [rivals=4] [strategy1,strategy2,...]
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
if (!isMainThread) {
  const { dir, bot, from, count, rivals } = workerData;
  const { run } = await import(pathToFileURL(resolve(dir, 'test/tools/bots.mjs')));
  const rows = [];
  for (let i = from; i < from + count; i++) {
    const { win, bust, worth } = run(bot, i * 7919 + 3, 'normal', 'starlite', 260, undefined, rivals);
    rows.push({ win, bust, worth });
  }
  parentPort.postMessage(rows);
} else {
  const baseline = resolve(process.argv[2]), n = +process.argv[3] || 60, parallel = +process.argv[4] || 7, rivals = +process.argv[5] || 4;
  const { bots } = await import('./bots.mjs');
  const names = process.argv[6]?.split(',') || ['steady','full','credit','everything','reckless','idle', ...Object.keys(bots).filter(x=>!['steady','full','credit','everything','reckless','idle'].includes(x))];
  const tasks = names.flatMap(bot => Array.from({length:Math.ceil(n/10)},(_,i)=>[baseline,process.cwd()].map((dir,side)=>({dir,bot,side,rivals,from:i*10,count:Math.min(10,n-i*10)}))).flat());
  const data = new Map(), med = a => a.sort((x,y)=>x-y)[a.length>>1];
  const summary = a => ({ win:Math.round(a.filter(x=>x.win).length/n*100), week:med(a.filter(x=>x.win).map(x=>x.win))||null, bust:Math.round(a.filter(x=>x.bust).length/n*100), worthM:+(med(a.map(x=>x.worth))/1e6).toFixed(1) });
  const work = async () => { while(tasks.length) {
    const t = tasks.shift(), rows = await new Promise((ok,no)=>{ const w = new Worker(new URL(import.meta.url),{workerData:t}); w.on('message',ok); w.on('error',no); w.on('exit',c=>{if(c)no(Error('Worker '+c));}); });
    const key=t.bot+':'+t.side, a=data.get(key)||[];a.push(...rows);data.set(key,a);
    const both=[data.get(t.bot+':0'),data.get(t.bot+':1')]; if(both.every(a=>a?.length===n)&&!data.has(t.bot)){data.set(t.bot,true);console.log(JSON.stringify({bot:t.bot,n,main:summary(both[0]),trial:summary(both[1])}));}
  }};
  await Promise.all(Array.from({length:parallel},work));
}

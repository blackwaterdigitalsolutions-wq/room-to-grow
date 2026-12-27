// Draws a new-style city's plan flat and lists anything that finds no room: node test/tools/plan-city.mjs avalon [out.png]
const q=new Proxy({}, {get:(t,k)=>k==='measureText'?()=>({width:10}):k in t?t[k]:()=>({addColorStop(){}}),set:(t,k,v)=>(t[k]=v,true)});globalThis.document={createElement:()=>({getContext:()=>q,width:1,height:1})};
globalThis.LOOSE = 1;
const {V,U}=await import('../../models/tools.js');const m=await import(`../../models/cities/${process.argv[2] || 'avalon'}.js`);
const c=m.city.plan,P=(p)=>V(p[0],p[1]).map(x=>x.toFixed(1)).join();
let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-680 -450 1360 800" width="1700" height="1000"><rect x="-680" y="-450" width="1360" height="800" fill="#49a3c5"/>`;
for(const l of m.LAND)s+=`<polygon points="${l.map(P).join(' ')}" fill="#9c7"/>`;
for(const r of m.N.all)s+=`<polyline points="${r.lane.P.map(P).join(' ')}" fill="none" stroke="#ddd" stroke-width="${r.w+8.8}"/>`;
for(const r of m.N.all)s+=`<polyline points="${r.lane.P.map(P).join(' ')}" fill="none" stroke="#556" stroke-width="${r.w}"/><text x="${V(...r.at(r.len/2,0)).map(Math.round)[0]}" y="${V(...r.at(r.len/2,0)).map(Math.round)[1]}" font-size="10" fill="#fff">${r.name}</text>`;
const box=(x,z,w,d,ry,f)=>{const q=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([i,j])=>[x+i*w/2*Math.cos(ry)+j*d/2*Math.sin(ry),z-i*w/2*Math.sin(ry)+j*d/2*Math.cos(ry)]);return `<polygon points="${q.map(P).join(' ')}" fill="${f}" stroke="#000" stroke-width=".6"/>`};
for(const t of m.G.taken)s+=box(t.x,t.z,t.w,t.d,t.ry,t.w>88&&t.w<89?'#e44':t.w===46?'#fb3':'#b7d');
for(let u=-600;u<=600;u+=100)s+=`<text x="${u}" y="-440" font-size="10">${u}</text>`;for(let v=-400;v<=300;v+=100)s+=`<text x="-678" y="${v}" font-size="10">${v}</text>`;
for(const j of m.N.joints)s+=`<circle cx="${P(j.at).split(',')[0]}" cy="${P(j.at).split(',')[1]}" r="3" fill="red"/>`;
const {chromium}=await import('playwright-core');const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage({viewport:{width:1700,height:1000}});await p.setContent('<body style="margin:0">'+s+'</svg>');await p.screenshot({path:process.argv[3]||'/tmp/plan.png'});await b.close();

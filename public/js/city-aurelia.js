import{T as dt,clamp as ua,mix as ia,rough as fr,random as os,solid as Le,spread as hr,crowd as Ki,drift as bu,network as _u,mergeGeometries as yu,inside as vu,figure as Mu}from"./street3d.js";import{T as lt,Kit as xa,make as ba,clamp as cs,rough as _a,random as wr,solid as Ve,crowd as Er,neon as ya,pools as va,drawRoads as Ma,strip as Sa,ground as wa,inside as Ea,flat as Aa,matte as Ar,bridge as Ta,house as Ca,EYE as xn,eyeAt as Tr}from"./street3d.js";var gt=Math.PI,Nt=gt/2,Ee=(i,t)=>t[Math.floor(i()*t.length)],Ra=xn.y/Math.hypot(xn.x,xn.z),Ge=(i,t,e,n,s,r,o)=>i.add(new lt.PlaneGeometry(t,e),n,s+e/2,r,o);var Cr=(i,t,e,n,s,r)=>{let o=new lt.BufferGeometry;return o.setAttribute("position",new lt.Float32BufferAttribute(r?[...e,...n,...s,...e,...s,...r]:[...e,...n,...s],3)),o.computeVertexNormals(),i.raw(o,t)};var Rr=(i,t,e,n,s=1.2,r=1.7,{trim:o="#f4ead2",dark:a=0,pane:c="#7d9cab"}={})=>(o&&Ge(i,s+.4,r+.44,t,e-.22,n+.03,o),a?Ge(i,s,r,t,e,n+.07,c):i.pane(t,e+r/2,n+.07,s,r));var Ia=(i,t,e,n,s,r,o="#f4ead2",a=1.7)=>{let c=Math.max(2,Math.round(t/1.2)),l=t/c;for(let f=0;f<c;f++){let h=e-t/2+f*l,u=f%2?o:r;Cr(i,u,[h,n-.9,s+a],[h+l,n-.9,s+a],[h+l,n,s],[h,n,s]),Cr(i,u,[h,n-1.25,s+a],[h+l,n-1.25,s+a],[h+l,n-.9,s+a],[h,n-.9,s+a])}return i},ls=(i,t,e,n,s,{trim:r="#fbf7ec",lit:o=1,b:a,y:c=.1}={})=>{Ge(i,t,3.1,e,c,n+.04,r);let l=(t-1.9)/2;for(let f of[-1,1]){let h=e+f*(l/2+.8);o?i.pane(h,c+1.7,n+.1,l,2):Ge(i,l,2,h,c+.7,n+.1,"#7d9cab")}return Ge(i,1.1,2.4,e,c,n+.1,s),Ia(i,t+.2,e,c+3.7,n,s,a)};var Ir=(i,t,e,n,s)=>{let r=new lt.Vector3(...t),o=new lt.Vector3(...e).sub(r),a=o.length();o.normalize();let c=new lt.Vector3(0,0,1).cross(o);return c.lengthSq()<1e-6&&c.set(1,0,0),c.normalize(),i.add(new lt.BoxGeometry(n,a,n).translate(0,a/2,0).applyMatrix4(new lt.Matrix4().makeBasis(c,o,new lt.Vector3().crossVectors(c,o))),...t,s)};var Pa={s:[0,"se"],e:[Nt,"sw"],n:[gt,"nw"],w:[-Nt,"en"],back:[0,"se"]},ai=(i,t,e,n,s)=>{let[r,o]=Pa[n];return i.at(0,0,0,r,a=>s(a,r%gt?e:t,r%gt?t:e,n!=="n"&&n!=="w",o))};var Pr=(i,t,e)=>{let n=1e9;for(let s=0;s<i.length;s++){let r=i[s][0]-t,o=i[s][1]-e,a=r*r+o*o;a<n&&(n=a)}return Math.sqrt(n)};function Lr(i,t,e=0){let n=Tr(e).x/Math.hypot(xn.x,xn.z),s=Tr(e).z/Math.hypot(xn.x,xn.z),r=wa(i,t),o={G:r},a=[],c=new Map;return o.box=(l,f,h,u,d=0)=>(globalThis.LOOSE&&!r.free(l,f,h,u,d)&&console.log("NOT FREE",[l,f,h,u].map(Math.round).join()),r.take(l,f,h,u,d)),o.lots=l=>{let f=l.map(h=>h.map(u=>r.lot(...u)));return a=f.flat().map(([h,u,d=0])=>[h-14.8*Math.cos(d),u+14.8*Math.sin(d),d]),f},o.rent=(l,f={})=>l.map(([h,u,d])=>r.on(h,u,46,34,{reach:120,...f,...d})),o.on=(l,f,h,u,d={})=>r.on(l,f,h,u,{reach:120,...d}),o.wet=(l,f)=>!t.some(h=>Ea(h,l,f)),o.sight=(l,f,h=a,u=16.4)=>{let d=c.get(h);(!d||d.length!==h.length)&&c.set(h,d=h.map(([p,m,x])=>[p,m,Math.cos(x),Math.sin(x)]));for(let p=0;p<=150;p+=5){let m=l-p*n,x=f-p*s;for(let[y,w,b,S]of d){let T=m-y,D=x-w;if(Math.abs(T*b-D*S)<22.5&&Math.abs(T*S+D*b)<17.5)return u+Math.max(0,p-5)*Ra}}return 200},o.high=(l,f,h,u,d=0,p,m)=>{let x=200,y=Math.cos(d),w=Math.sin(d);for(let b of[-1,0,1])for(let S of[-1,0,1])x=Math.min(x,o.sight(l+b*h/2*y+S*u/2*w,f-b*h/2*w+S*u/2*y,p,m));return x},o.plan=(l,f,h,u,{far:d={},small:p=110}={})=>{let m=(y,w=0)=>{let[b,S]=d[y.name]||[0,y.len];return{d:y.d,len:S-b,at:(T,D)=>y.at(b+T,D+w)}},x=i.all.filter(y=>y.len>p&&y.w>7.5&&!y.o.quiet);return{lots:l,hq:[0,0,0],view:u,roads:x.map(y=>m(y)),walks:x.flatMap(y=>[m(y,y.w/2+2.4),m(y,-y.w/2-2.4)]),rentals:f,big:h}},o}var Fn=(i,t)=>[i[0],i[1],t],Ur=(i,t,e,n)=>({...n,big:Fn(t,8),...Object.fromEntries(i.map((s,r)=>["rent"+r,Fn(s,r<e?16:6)]))}),La=`float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float soft(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
`;function Ua({color:i="#2f93b5",pale:t="#ffffff",glint:e=.3,stretch:n=[.34,.09]}={}){let s={time:{value:0},ice:{value:0},pale:{value:new lt.Color(t)},glint:{value:e}},r=new lt.MeshStandardMaterial({color:i,roughness:.4});return r.customProgramCacheKey=()=>"parts-water",r.onBeforeCompile=o=>{Object.assign(o.uniforms,s),o.uniforms.stretch={value:new lt.Vector2(...n)},o.vertexShader=`varying vec2 vAt;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAt = (modelMatrix * vec4(position, 1.)).xz;`),o.fragmentShader=`varying vec2 vAt; uniform float time, ice, glint; uniform vec3 pale; uniform vec2 stretch;
`+La+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec2 q = vec2(vAt.x + vAt.y, vAt.y - vAt.x) * .7071; float a = soft(q * vec2(.03, .011) + time * .02), b = soft(q * stretch + vec2(a * 3., time * .1));
diffuseColor.rgb *= .9 + .2 * a; diffuseColor.rgb = mix(diffuseColor.rgb, pale, step(.8, b) * step(.46, a) * glint);
if (ice > 0.) { float f = soft(q * .03 + 5.) * .7 + soft(q * .11) * .3, g = smoothstep(1. - ice, 1.08 - ice, f); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .88, .93) * (.93 + .1 * soft(q * .4)), g); }`)},r.userData.u=s,r}function Nr({town:i,scene:t,bag:e,calm:n},{N:s,LAND:r,P:o,seed:a=41,cell:c=150,height:l=()=>0}){let{G:f}=o,h=f.taken.length,u=e(c),d=wr(a),p={},m=new lt.Group,x={B:u,r:d,G:f,group:m,town:i,at:l},y=[],w=[],b=[],S=[],T=[],D=[],U=[],B=[];t.add(m);let L=P=>(P.receiveShadow=!0,i.add(P),P),V=P=>Array.isArray(P)?P:[P,P,P,P];x.still=L,x.put=(P,G,O,Y=0,Q=.02,nt=1)=>u.add(p[P]=p[P]||(typeof P=="string"?ba(P):P),G,O,Y,Q,nt),x.kit=(P,G=0,O=0,Y=0,Q=0)=>u.kit(P,G,O,Y,Q),x.on=(P,G,O=.02)=>u.kit(G,P[0],P[1],P[2]||0,O),x.tint=(P,G)=>(y.push([P,V(G)]),P),x.step=P=>T.push(P),x.water=(P=-2.6,G="#2f93b5",O={})=>{let Y=L(new lt.Mesh(new lt.PlaneGeometry(4200,4200).rotateX(-Nt).translate(0,P,0),Ua(O)));return w.push([Y.material,V(G),O]),Y},x.lay=(P,G,O)=>{let Y=L(new lt.Mesh(Aa(P,G),Ar(V(O)[2])));return Array.isArray(O)?x.tint(Y,O):Y},x.shore=(P,G,{open:O=0,fade:Y=0,dry:Q}={})=>{let nt=0;O||P.forEach((X,tt)=>{let rt=P[(tt+1)%P.length];nt+=X[0]*rt[1]-rt[0]*X[1]});let K=nt<0?-1:1,k=P.length,H=P.map((X,tt)=>{let rt=O?P[Math.max(0,tt-1)]:P[(tt+k-1)%k],mt=O?P[Math.min(k-1,tt+1)]:P[(tt+1)%k],It=Math.hypot(mt[0]-rt[0],mt[1]-rt[1])||1;return[(mt[1]-rt[1])/It*K,-(mt[0]-rt[0])/It*K]}),Z=[],it=[],W=new lt.Color;for(let X=0;X<(O?k-1:k);X++){let tt=(X+1)%k;if(!(Q&&(Q(...P[X])||Q(...P[tt]))))for(let rt=0;rt<G.length-1;rt++){let mt=(Tt,$t)=>{let[re,Ct]=G[$t];return[P[Tt][0]+H[Tt][0]*re,Ct,P[Tt][1]+H[Tt][1]*re]},It=[mt(X,rt),mt(X,rt+1),mt(tt,rt+1),mt(tt,rt)],Ot=K<0||O?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(let Tt of Ot){Z.push(...It[Tt]);let $t=Tt===1||Tt===2?rt+1:rt;W.set(G[Y?$t:rt][2]),it.push(W.r,W.g,W.b,...Y?[G[$t][3]??1]:[])}}}if(!Z.length)return null;let J=new lt.BufferGeometry;return J.setAttribute("position",new lt.Float32BufferAttribute(Z,3)),J.setAttribute("color",new lt.Float32BufferAttribute(it,Y?4:3)),J.computeVertexNormals(),L(new lt.Mesh(J,new lt.MeshStandardMaterial({vertexColors:!0,roughness:.95,side:lt.DoubleSide,transparent:!!Y,depthWrite:!Y})))},x.hills=(P,G,{x0:O=-900,x1:Y=900,z0:Q=-800,z1:nt=760,step:K=16,parts:k=6}={})=>{let H=Math.round((Y-O)/K),Z=Math.round((nt-Q)/K),it=new Float32Array((H+1)*(Z+1));for(let tt=0;tt<=H;tt++)for(let rt=0;rt<=Z;rt++)it[tt*(Z+1)+rt]=P(O+tt*K,Q+rt*K);let W=(tt,rt)=>[O+tt*K,it[tt*(Z+1)+rt]-.14,Q+rt*K],J=new lt.Color;for(let tt=0;tt<k;tt++)for(let rt=0;rt<k;rt++){let mt=[],It=[[],[],[],[]],Ot=(Ct,Ft,jt)=>{if(Math.max(Ct[1],Ft[1],jt[1])<-.1||Math.min(Ct[1],Ft[1],jt[1])<-50)return;let qe=(Ct[0]+Ft[0]+jt[0])/3,mn=(Ct[2]+Ft[2]+jt[2])/3,gn=(Ct[1]+Ft[1]+jt[1])/3,g=(Math.max(Ct[1],Ft[1],jt[1])-Math.min(Ct[1],Ft[1],jt[1]))/K,_=.95+.05*_a(qe*3,mn*3);mt.push(...Ct,...Ft,...jt),It.forEach((v,M)=>{J.set(G(M,qe,mn,gn,g));for(let E=0;E<3;E++)v.push(J.r*_,J.g*_,J.b*_)})};for(let Ct=Math.floor(H*tt/k);Ct<Math.floor(H*(tt+1)/k);Ct++)for(let Ft=Math.floor(Z*rt/k);Ft<Math.floor(Z*(rt+1)/k);Ft++){let jt=W(Ct,Ft),qe=W(Ct,Ft+1),mn=W(Ct+1,Ft+1),gn=W(Ct+1,Ft);Ot(jt,qe,mn),Ot(jt,mn,gn)}if(!mt.length)continue;let Tt=new lt.BufferGeometry;Tt.setAttribute("position",new lt.Float32BufferAttribute(mt,3)),Tt.computeVertexNormals();let $t=It.map(Ct=>new lt.Float32BufferAttribute(Ct,3));Tt.setAttribute("color",$t[0]);let re=L(new lt.Mesh(Tt,new lt.MeshStandardMaterial({vertexColors:!0,roughness:.96})));re.castShadow=!0,re.userData.dress=$t,U.push(re)}let X=(tt,rt)=>it[cs(tt,0,H)*(Z+1)+cs(rt,0,Z)];x.at=(tt,rt)=>{let mt=(tt-O)/K,It=(rt-Q)/K,Ot=Math.floor(mt),Tt=Math.floor(It),$t=mt-Ot,re=It-Tt,Ct=X(Ot,Tt),Ft=X(Ot+1,Tt+1),jt=re>=$t?Ct+re*(X(Ot,Tt+1)-Ct)+$t*(Ft-X(Ot,Tt+1)):Ct+$t*(X(Ot+1,Tt)-Ct)+re*(Ft-X(Ot+1,Tt));return Math.max(0,jt-.14)}},x.roads=({over:P,deck:G=-.3,extra:O=6,far:Y=640,...Q}={})=>{let nt=Ma(i,s,Q);x.curb=nt.curb,x.bridges=[];for(let K of s.all){let k=null;for(let H=0;H<=K.len;H+=1.5){let Z=K.at(H,0),it=o.wet(Z[0],Z[1]);if(it&&k===null&&(k=H),(!it||H+1.5>K.len)&&k!==null){let[W,J,X]=K.at((k+H)/2,0),tt=H-k;tt>3&&Math.abs(W)<Y&&Math.abs(J)<Y&&(x.bridges.push([W,J,X,tt,K]),u.kit((P||((rt,mt)=>Ta(rt,mt,{road:Q.road})))(tt+O,K.w+8.4,K,tt),W,J,X,G)),k=null}}}return nt},x.ribbon=(P,G,O,Y,Q,nt=0,K=P.len)=>{let k=[];Sa({tri:(W,J,X)=>{let tt=(J[1]-W[1])*(X[0]-W[0])-(J[0]-W[0])*(X[1]-W[1])>0;for(let rt of tt?[W,J,X]:[W,X,J])k.push(rt[0],rt[2],rt[1])}},{...P,w:0},G,O,Y,nt,K);let Z=new lt.BufferGeometry;Z.setAttribute("position",new lt.Float32BufferAttribute(k,3)),Z.computeVertexNormals();let it=L(new lt.Mesh(Z,Ar(V(Q)[2])));return Array.isArray(Q)?x.tint(it,Q):it},x.rows=(P,G=1)=>{for(let O=0;O<G;O++)for(let Y of s.all)for(let Q of[-1,1])for(let nt=3;nt<Y.len-3;){let[K,k]=Y.at(nt,0),H=P(K,k,Y,Q);if(!H||O>=(H.rows||1)){nt+=6;continue}let Z=(H.wide||12)*(H.even?1:.8+d()*.45),it=(H.deep||11)*(H.even?1:.88+d()*.22),W=Y.w/2+4.4+(H.set??.5)+O*(H.deep*1.08+(H.yard??7))+it/2,[J,X,tt]=Y.at(Math.min(Y.len-.1,nt+Z/2),Q*W);if(!f.free(J,X,Z,it,tt,{gap:H.gap??.3,dry:H.dry??2})){nt+=2.5;continue}f.take(J,X,Z,it,tt),nt+=Z+(H.space??.6),x.stand(H,J,X,Z,it,tt,Q,O)}},x.stand=(P,G,O,Y,Q,nt,K=1,k=0)=>{let H=Math.round(nt/Nt),Z=nt-H*Nt;H%2&&([Y,Q]=[Q,Y]);let it=-K*Math.sin(nt),W=-K*Math.cos(nt),J=it*Math.sin(Z)+W*Math.cos(Z),X=it*Math.cos(Z)-W*Math.sin(Z),tt=Math.abs(J)>Math.abs(X)?J>0?"s":"n":X>0?"e":"w",rt=o.high(G,O,Y,Q,Z),mt=Math.min(P.tall||3,Math.max(1,(rt-2.5)/(P.floor||3.2))),It=1+Math.floor(d()*99999);u.kit(Ot=>(P.make||Ca)(Ot,wr(It),Y,Q,mt,P.look,k?"back":tt),G,O,Z,.02+Math.max(0,x.at(G,O)))},x.one=(P,G,O,Y,Q,nt={})=>{let K=f.maybe(G,O,Y,Q,{reach:60,...nt});if(K){let k=Math.round(K[2]/Nt);x.stand(P,K[0],K[1],Y,Q,K[2],-1)}return K},x.fill=(P,[G,O,Y,Q],nt,K,k,{gap:H=.6,road:Z=5.4,when:it,dry:W=2,turn:J}={})=>{let X=0;for(let tt=0;tt<P;tt++){let rt=G+d()*(Y-G),mt=O+d()*(Q-O),It=J===void 0?0:typeof J=="function"?J(rt,mt):J;it&&!it(rt,mt)||!f.free(rt,mt,nt,K,It,{gap:H,road:Z,dry:W})||(f.take(rt,mt,nt,K,It),k(rt,mt,It,tt),X++)}return X},x.lot=(P,G,O,Y,{ground:Q="#d3b98a",post:nt="#5b7f96",bg:K="#24568a"}={})=>u.kit(k=>{k.box(G,.12,O,0,0,0,Q);for(let H of[-O/2+.4,O/2-.4]){k.box(G,.14,.14,0,.9,H,nt);for(let Z=0;Z<=Math.round(G/5);Z++)k.box(.3,1.2,.3,-G/2+.3+Z*(G-.6)/Math.round(G/5),0,H,nt)}for(let H of[-G/2+.4,G/2-.4]){k.box(.14,.14,O,H,.9,0,nt);for(let Z=0;Z<=Math.round(O/5);Z++)k.box(.3,1.2,.3,H,0,-O/2+.3+Z*(O-.6)/Math.round(O/5),nt)}for(let H=0;H<G*O/130;H++)k.bush((d()-.5)*(G-6),(d()-.5)*(O-6),.4+d()*.5,.1);k.box(.4,4,.4,-4,0,O/2-3,"#5b3a24").box(.4,4,.4,4,0,O/2-3,"#5b3a24").box(11,3.4,.3,0,2.4,O/2-3,"#ffffff").sign(Y,10.4,2.8,K,"#ffffff",0,4.1,O/2-2.8)},...P,.03),x.lots=(P,G,O,Y)=>{P.slice(G).forEach(Q=>x.lot(Q,46,34,"TO BUILD",Y)),x.lot(O,100,84,"BIG SITE",Y)};let q=new lt.MeshStandardMaterial({vertexColors:!0,roughness:.85});q.onBeforeCompile=P=>{P.vertexShader=P.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_INSTANCING_COLOR
vColor.rgb = mix(color.rgb, color.rgb * instanceColor.rgb, step(.2, color.r) * step(abs(color.r - color.b), .004));
#endif`)},q.customProgramCacheKey=()=>"parts-dye",x.dye=q;let st={};x.kind=(P,G,O,Y=4)=>{st[P]={shapes:V(G),tones:Array.isArray(O[0])?O:[O,O,O,O],list:[],size:Y}},x.tree=(P,G,O,Y=1,Q)=>{st[P].list.push([G,x.at(G,O),O,Y,d()*6,Q??Math.floor(d()*97)])},x.avenue=(P,{step:G=11,s:O=.85,off:Y=1.5,start:Q=9,when:nt,from:K=0}={})=>{for(let k of s.all)for(let H of[-1,1])for(let Z=Q+(H>0?G/2:0);Z<k.len-6;Z+=G){let[it,W]=k.at(Z,H*(k.w/2+Y)),J=typeof P=="function"?P(it,W,k,H):P;!J||nt&&!nt(it,W,k,H)||s.clear(it,W)<1.3||o.wet(it,W)||s.joints.some(X=>Math.hypot(X.at[0]-it,X.at[1]-W)<k.w/2+8)||St.some(([X,tt])=>Math.abs(X-it)+Math.abs(tt-W)<3)||x.tree(J,it,W,O*(.9+d()*.2))}},x.scatter=(P,[G,O,Y,Q],nt,{room:K=4,road:k=6.5,dry:H=3,take:Z=1}={})=>{for(let it=0;it<P;it++){let W=G+d()*(Y-G),J=O+d()*(Q-O),X=nt(W,J);if(!X)continue;let[tt,rt=1]=Array.isArray(X)?X:[X];f.free(W,J,K,K,0,{road:k,dry:H})&&(x.tree(tt,W,J,rt*(.8+d()*.45)),Z&&f.take(W,J,K,K))}},x.dyed=(P,G,O)=>{let Y=new lt.InstancedMesh(P,q,G.length),Q=new lt.Object3D,nt=new lt.Color;return G.forEach(([K,k,H,Z=1,it=0],W)=>{Q.position.set(K,k,H),Q.rotation.set(0,it,0),Q.scale.setScalar(Z),Q.updateMatrix(),Y.setMatrixAt(W,Q.matrix),Y.setColorAt(W,nt.set(O[W%O.length]))}),Y.castShadow=Y.receiveShadow=!0,Y.computeBoundingSphere(),i.add(Y),Y};let pt=()=>{let P=new lt.Object3D,G=new lt.Color;for(let O in st){let{shapes:Y,tones:Q,list:nt}=st[O],K=new Map;for(let k of nt){let H=Math.floor(k[0]/180)+","+Math.floor(k[2]/180);K.has(H)||K.set(H,[]),K.get(H).push(k)}for(let k of K.values()){let H=new lt.InstancedMesh(Y[2],q,k.length);k.forEach(([W,J,X,tt,rt],mt)=>{P.position.set(W,J,X),P.rotation.set(0,rt,0),P.scale.set(tt,tt*(.93+mt%5*.05),tt),P.updateMatrix(),H.setMatrixAt(mt,P.matrix),H.setColorAt(mt,G.set("#fff"))});let Z=H.instanceColor.constructor,it=Q.map(W=>{let J=new Float32Array(k.length*3);return k.forEach((X,tt)=>G.set(W[X[5]%W.length]).toArray(J,tt*3)),new Z(J,3)});H.castShadow=H.receiveShadow=!0,H.computeBoundingSphere(),i.add(H),B.push([H,Y,it])}}},St=[];return x.lampAt=St,x.lamps=(P,{step:G=24,color:O="#ffc98a",reach:Y=9,off:Q=1.5,when:nt,turn:K}={})=>{let k=new xa;P(k);let H=k.done("post");for(let Z of s.all)for(let it of[-1,1])for(let W=10+(it>0?G/2:0);W<Z.len-6;W+=G){let[J,X,tt]=Z.at(W,it*(Z.w/2+Q));if(s.clear(J,X)<1.1||o.wet(J,X)||Math.abs(J)>640||Math.abs(X)>560||nt&&!nt(J,X,Z,it))continue;let rt=Math.round(tt/Nt),mt=K?tt+(it>0?gt:0):0;u.add(H,J,X,mt,.02),St.push([J,X]),b.push([J,X,Y,O])}},x.light=(...P)=>b.push(...P),x.glow=(P,G=1.2,O=0)=>{let Y=ya(i,P,O);return S.push([Y,G,O]),Y},x.only=(P,G)=>{let O=new lt.Mesh(Ve(G),q);return O.castShadow=O.receiveShadow=!0,i.add(O),D.push([O,[].concat(P)]),O},x.fleet=(P,G,O,{speed:Y=5,y:Q=0,off:nt=0,colors:K,ring:k=0,bob:H=0,size:Z=1,when:it,lead:W=0}={})=>{let J=Er(m,P,O,{material:q,colors:K}),X=G.len;return T.push((tt,rt)=>{let mt=!it||it(rt);for(let It=0;It<O;It++){let Ot=(It*X*(k?1:2)/O+W+tt*Y*(1+It*7%5*.03))%(X*(k?1:2)),Tt=!k&&Ot>X;Tt&&(Ot=X*2-Ot);let[$t,re,Ct]=G.at(cs(Ot,.1,X-.1),Tt?-nt:nt),Ft=k===2?1:Math.min(1,Ot/8,(X-Ot)/8);J.set(It,$t,Q+(H&&tt?Math.sin(tt*1.3+It*2)*H:0),re,Ct+(Tt?gt:0),mt?Z*Math.max(.01,Ft):0,H&&tt?Math.sin(tt*1.1+It)*H*.3:0)}J.flush()}),J},x.smoke=(P,{color:G="#eef0f2",opacity:O=.6,rise:Y=17,size:Q=1.4,when:nt}={})=>{let K=P.length*8,k=Er(m,Ve(H=>H.ball(1,0,0,0,"#ffffff",1)),K,{material:new lt.MeshStandardMaterial({color:G,transparent:!0,opacity:O,depthWrite:!1})});return T.push((H,Z)=>{let it=!nt||nt(Z);for(let W=0;W<K;W++){let J=P[W%P.length],X=(Math.floor(W/P.length)/8+H*.05)%1;k.set(W,J[0]+X*7+Math.sin(X*6+W)*.7,J[1]+X*Y,J[2]-X*2,W,it?Q*(J[3]||1)*(.6+X*1.8)*Math.min(1,(1-X)*3,X*12):0)}k.flush()}),k},x.done=({rides:P,walker:G,mood:O,move:Y,curb:Q}={})=>{pt(),u.done(),f.taken.length=h;let nt=va(i,b,.36),K={season:2,night:!1,snow:!1,calm:n},k=(H,Z,it,W,J)=>{for(let[X]of w)X.userData.u.time.value=H%4e3;for(let X of T)X(H,K,Z,it,W,J);Y&&Y(H,Z,it,W,J,K)};return{group:m,curb:Q||x.curb,rides:P,walker:G,move:k,mood(H){Object.assign(K,H);let Z=H.season,it=H.night;for(let W of U)W.geometry.setAttribute("color",W.userData.dress[Z]);for(let[W,J]of y)W.material.color.set(J[Z]);for(let[W,J,X]of B)W.geometry=J[Z],W.instanceColor=X[Z],W.instanceColor.needsUpdate=!0;for(let[W,J]of D)W.visible=J.includes(Z);for(let[W,J,X]of w)W.color.set(J[Z]),it&&W.color.multiplyScalar(X.night??.8),W.userData.u.ice.value=X.ice?X.ice[Z]:0,W.userData.u.glint.value=(X.glint??.3)*(it?.5:1);for(let[W,J,X]of S)W.power(it?J:X);nt.visible=it,O&&O(K),k(0,0,0,0,[1,1,1])}}},x}var Zu={round:Ve(i=>{i.add(new lt.CylinderGeometry(.22,.44,3,4,1,!0),0,1.5,0,"#8d7566");for(let[t,e,n,s,r]of[[2.1,0,4.6,-.2,"#e9e9e9"],[1.7,1.4,4.1,.7,"#f4f4f4"],[1.6,-1.3,4.2,.6,"#ffffff"],[1.4,.2,6.1,-.3,"#ffffff"]])i.ball(t,e,n,s,r,0)}),small:Ve(i=>{i.add(new lt.CylinderGeometry(.16,.3,2.6,4,1,!0),0,1.3,0,"#7f6a55"),i.ball(1.7,0,3.7,0,"#f0f0f0",0).ball(1.15,.5,4.9,-.2,"#ffffff",0)}),tall:Ve(i=>{i.add(new lt.CylinderGeometry(.16,.34,3,4,1,!0),0,1.5,0,"#8d7566"),i.add(new lt.IcosahedronGeometry(1,1).scale(1.35,4.2,1.35),0,6.2,0,"#ffffff",.72)}),bare:Ve(i=>{i.cyl(.2,.4,3.4,0,0,0,"#7f6a5c",4);for(let t=0;t<7;t++)i.at(0,2.4+t%3*.6,0,t*.95,e=>e.add(new lt.ConeGeometry(.17,3.6,3,1,!0).translate(0,1.7,0).rotateZ(-.42-t%3*.24),0,0,0,"#7f6a5c"))}),fir:Ve(i=>{i.add(new lt.CylinderGeometry(.2,.3,1.4,4,1,!0),0,.7,0,"#6b4a30");for(let t=0;t<3;t++)i.add(new lt.ConeGeometry(2.2-t*.55,3,7,1,!0),0,2.6+t*1.75,0,t%2?"#ffffff":"#ededed",.72)}),spire:Ve(i=>{i.add(new lt.CylinderGeometry(.16,.24,1.2,4,1,!0),0,.6,0,"#5d4431");for(let t=0;t<4;t++)i.add(new lt.ConeGeometry(1.5-t*.3,3,6,1,!0),0,2.4+t*1.9,0,t%2?"#ffffff":"#ececec",.72)}),cypress:Ve(i=>{i.cyl(.14,.18,.7,0,0,0,"#6b4a30",4).add(new lt.IcosahedronGeometry(1,1).scale(.78,3.5,.78),0,3.8,0,"#ffffff",.66)})};import{T as wt,random as Wa,mix as Xa,ease as ad}from"./street3d.js";import{T as He,Kit as Na,mix as Ku,ease as ju,dress as Da}from"./street3d.js";var oe=Math.PI/2,ds="#8a5a38";var fs="#3f2a1e";var Oe="#e9b949",hs="#7f8b92",ie="#c93a26";var bn="#22313a",Si="#fff3cf";var Dr=-50,ps=50,Or=-42,ms=42,Oa=Dr,Fa=ps,Ba=Or,za=ms;function tn(i,t,e,n,s=8,r=.3){return i.lamp(r,t,e,n),(i.glims=i.glims||[]).push([...new He.Vector3(t,e,n).applyMatrix4(i.m).toArray(),s]),i}var en=(i,t,e,n,s)=>{(i.glims=i.glims||[]).push([...new He.Vector3(t,e,n).applyMatrix4(i.m).toArray(),s])},gs=(i,t,e,n,s=9,r=3.6)=>tn(i.cyl(.09,.14,r,t,e,n,bn,6),t,e+r+.2,n,s,.34);function Va(i){let t=i.glims||[];if(!t.length)return;let e=14,n=new Map;for(let s of t)for(let r=Math.floor((s[0]-s[3])/e);r<=Math.floor((s[0]+s[3])/e);r++)for(let o=Math.floor((s[2]-s[3])/e);o<=Math.floor((s[2]+s[3])/e);o++){let a=r+","+o;n.has(a)||n.set(a,[]),n.get(a).push(s)}for(let s of i.b){let r=s.attributes.position,o=s.attributes.color;for(let a=0;a<r.count;a++){let c=r.getX(a),l=r.getY(a),f=r.getZ(a),h=n.get(Math.floor(c/e)+","+Math.floor(f/e));if(!h)continue;let u=0;for(let[d,p,m,x]of h)u=Math.max(u,1-Math.hypot(c-d,(l-p)*.8,f-m)/x);u>0&&o.setW(a,1-Math.min(.82,u*u*.55+u*.5))}}}function Ga(i,t,e){let n=new He.BufferGeometry;n.setAttribute("position",new He.Float32BufferAttribute(t,3)),n.setAttribute("color",new He.BufferAttribute(new Uint8Array(e.map(s=>Math.max(0,Math.min(255,s)))),4,!0)),n.computeVertexNormals(),n.applyMatrix4(i.m),i.b.push(n)}var us=8,Ha=(i,t)=>{let e=Math.atan2(t,i);return(Math.abs(i/(ps+us))**3.4+Math.abs(t/(ms+us))**3.4)**(1/3.4)*(1+.03*Math.sin(e*5+1)+.02*Math.sin(e*11))};function Fr(i,t,e,n,s,r,o,a,c){let l=c?us:0,f=Oa-l,h=Fa+l,u=Ba-l,d=za+l,p=Math.round((h-f)/e),m=Math.round((d-u)/e),x=[],y=[],w=[],b=new He.Color,S=new He.Vector3,T=new He.Vector3,D=new He.Vector3;for(let L=0;L<=p;L++){x.push([]);for(let V=0;V<=m;V++){let q=L&&V&&L<p&&V<m?.7:0,st=f+L*(h-f)/p+(t()-.5)*q*e,pt=u+V*(d-u)/m+(t()-.5)*q*e;q&&a&&([st,pt]=a(st,pt,e)),x[L].push([st,n(st,pt),pt])}}let U=(L,V,q)=>{S.set(V[0]-L[0],V[1]-L[1],V[2]-L[2]),T.set(q[0]-L[0],q[1]-L[1],q[2]-L[2]),D.crossVectors(S,T).normalize(),b.set(s((L[0]+V[0]+q[0])/3,(L[2]+V[2]+q[2])/3,(L[1]+V[1]+q[1])/3,D.y)).multiplyScalar(.975+t()*.05);for(let st of[L,V,q])y.push(...st),w.push(b.r*255,b.g*255,b.b*255,255)};for(let L=0;L<p;L++)for(let V=0;V<m;V++){let q=x[L][V],st=x[L][V+1],pt=x[L+1][V+1],St=x[L+1][V];c&&[q,st,pt,St].every(P=>Ha(P[0],P[2])>1.01)||((L+V)%2?(U(q,st,pt),U(q,pt,St)):(U(q,st,St),U(st,pt,St)))}let B=(L,V)=>{let q=0;for(let[st,pt]of r){let St=q+pt,P=(nt,K)=>Math.max(o,nt[1]-K);b.set(st);let G=[L[0],P(L,q),L[2]],O=[V[0],P(V,q),V[2]],Y=[V[0],P(V,St),V[2]],Q=[L[0],P(L,St),L[2]];for(let nt of[G,Q,Y,G,Y,O])y.push(...nt),w.push(b.r*255,b.g*255,b.b*255,255);q=St}};if(!c)for(let L=0;L<p;L++)B(x[L][m],x[L+1][m]);if(!c)for(let L=0;L<m;L++)B(x[p][L+1],x[p][L]);Ga(i,y,w)}var ci=(i,t,e,n)=>i.box(6,2.8,2.6,t,e,n,"#e9a820").box(6.1,.2,2.7,t,e+2.8,n,"#f3ead6").box(1.6,1.2,.1,t-1,e+1,n+1.32,"#33424b"),wi=(i,t,e,n)=>{for(let s=0;s<9;s++)i.box(8,.6,.6,t,e+Math.floor(s/3)*.7,n+s%3*.8,s%2?"#c99a62":"#d9b27c")},Br=(i,t,e,n,s="FOR SALE")=>i.box(.2,2.6,.2,t-2,e,n,fs).box(.2,2.6,.2,t+2,e,n,fs).sign(s,5,1.5,"#f3ead6",ie,t,e+2.5,n+.15),zr=(i,t,e,n,s,r,o=1.15)=>i.at(t,e,n,s,a=>a.box(.42*o,.75*o,.32*o,0,0,0,"#2b3944").cyl(.25*o,.32*o,.8*o,0,.7*o,0,r,7).ball(.26*o,0,1.75*o,0,["#f0c9a4","#a86f4a","#e3b083","#6f4630"][Math.abs(Math.round(t*7+n*3))%4],1)),Vr=(i,t,e,n,s,r,o)=>i.at(t,e,n,o,a=>{let c="#e2a820";for(let[l,f]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]])a.box(.2,s,.2,l,0,f,c);for(let l=0;l<s/1.6;l++)for(let f of[-.7,.7]){let h=l%2?1:-1;a.slab([[-.7*h,0],[-.55*h,0],[.7*h,1.6],[.55*h,1.6]],.1,0,l*1.6,f,c),a.box(.1,.1,1.4,f,l*1.6,0,c)}a.box(2,2,1.8,0,s,0,"#f3ead6").box(r,.24,.24,r/2-1,s+2,-.5,c).box(r,.24,.24,r/2-1,s+2,.5,c).box(r,.2,.2,r/2-1,s+3.2,0,c);for(let l=0;l<r;l+=1.6)a.slab([[0,0],[.14,0],[.94,1.2],[.8,1.2]],.1,l-1,s+2,0,c).slab([[.8,1.2],[.94,1.2],[1.6,0],[1.46,0]],.1,l-1,s+2,0,c);a.box(8,.3,1.2,-4.5,s+2,0,c).box(2.4,2,1.6,-7.4,s+.8,0,"#8d9298").box(.08,s*.45,.08,r*.7,s*.55+2,0,"#33424b").box(3.4,.4,.5,r*.7,s*.55+1.4,0,ds)}),Gr=(i,t,e,n,s,r,o=0)=>i.at(n,s,r,o,a=>{let c=Math.max(1,Math.round(t/3)),l=Math.max(1,Math.round(e/2.6));for(let f=0;f<=c;f++)for(let h of[0,1.5])a.box(.16,e+.8,.16,-t/2+f*t/c,0,h,hs);for(let f=1;f<=l;f++)a.box(t+.4,.16,1.6,0,f*e/l-.2,.75,"#d2a866").box(t,.1,.1,0,f*e/l+.7,1.5,hs)});var Hr=["#d8412c","#e9a820","#2a7f9e","#7b3560","#2f8a5c","#ef7f3a","#31526e"];function Wr(i,t,e,n){let s=Math.max(0,Math.min(3,n.st|0)),r=new Na,o=[0,1,2].map(c=>n.pick&&n.pick[c]?1:0);i.draw(r,{night:e.night?1:0,dest:t,st:s,busy:s<3&&n.busy?1:0,pick:o,shut:n.shut?1:0,bare:n.bare||0,season:n.season},"NAME"),Va(r);let a=r.done(t);for(let c of r.more||[])a.add(c);return Da(a,{name:n.name||"Somewhere far",color:e.color||ie,mark:e.mark||null}),a.userData={size:[ps-Dr,ms-Or,i.high],live:[]},a}var Ya=new wt.MeshBasicMaterial({vertexColors:!0,side:wt.DoubleSide,toneMapped:!1}),fd=new wt.MeshBasicMaterial({vertexColors:!0,side:wt.DoubleSide,transparent:!0,blending:wt.AdditiveBlending,depthWrite:!1,toneMapped:!1}),ka=(i,t,e,n)=>{let s=new wt.BufferGeometry;s.setAttribute("position",new wt.Float32BufferAttribute(t,3)),s.setAttribute("color",new wt.Float32BufferAttribute(e,3)),(i.more=i.more||[]).push(new wt.Mesh(s,n))};function _n(i,t,e,n){t=t.index?t.toNonIndexed():t,t.computeVertexNormals(),t.applyMatrix4(i.m),t.computeBoundingBox();let s=t.attributes.position,r=t.attributes.normal,{min:o,max:a}=t.boundingBox,c=new wt.Color(e),l=new wt.Color(n),f=new wt.Color,h=[];for(let u=0;u<s.count;u++)f.lerpColors(c,l,(s.getY(u)-o.y)/(a.y-o.y||1)).multiplyScalar(.62+.3*Math.max(0,r.getZ(u))+.16*Math.max(0,r.getX(u))+.12*Math.max(0,r.getY(u))),h.push(f.r,f.g,f.b);ka(i,Array.from(s.array),h,Ya)}var Za=[];for(let[i,t,e]of[[5,30,4.18],[6,39.5,3.95],[7,49,3.8]])for(let n=0;n<i;n++){let s=e+n*8.6/t,r=25+Math.cos(s)*t,o=25+Math.sin(s)*t*.93;Za.push([r,o,Math.atan2(24-r,26-o)*.5+.35])}var Xr=(i,t,e)=>[(i()-.5)*t,(i()-.5)*e];var xs="#5d666b",$r="#35bcd8",$a="#dff6fa",Yr="#1d8f94",Ae="#ffffff",ys=["#4f9a4a","#5fae52","#3f8a4d","#79b34a"],Ja=(i,t,e)=>[[i,1],[t,1.6],[e,99]],bs={[$r]:"#2fc4dc","#8fe0ea":"#8fe6ee","#2aa6c4":"#22a9cc","#1f8fb4":"#1a8cc0"},Jr=(i,t,e)=>i.night&&bs[e]?_n(i,t,bs[e],bs[e]):i.add(t,0,0,0,e);function kr(i,t,e,n,s,r=0){let o=t.length,a=[],c=h=>t[r?(h+o)%o:Math.max(0,Math.min(o-1,h))];for(let h=0;h<o;h++){let u=c(h-1),d=c(h+1),p=Math.hypot(d[0]-u[0],d[1]-u[1])||1,m=(d[1]-u[1])/p*e/2,x=(d[0]-u[0])/p*e/2;a.push([[t[h][0]-m,t[h][1]+x],[t[h][0]+m,t[h][1]-x]])}let l=[];for(let h=0;h<(r?o:o-1);h++){let[u,d]=a[h],[p,m]=a[(h+1)%o];for(let x of[u,m,d,u,p,m])l.push(x[0],n,x[1])}let f=new wt.BufferGeometry;return f.setAttribute("position",new wt.Float32BufferAttribute(l,3)),f.computeVertexNormals(),Jr(i,f,s)}var Ka=(i,t,e,n,s=40,r=0)=>Array.from({length:s},(o,a)=>{let c=a/s*Math.PI*2,l=1+r*Math.sin(c*3+1)+r*.6*Math.sin(c*5);return[i+Math.cos(c)*e*l,t+Math.sin(c)*n*l]}),vs=(i,t,e,n,s,r,o,a,c=32)=>Jr(i,new wt.CylinderGeometry(1,1,n,c).scale(t,1,e).translate(s,r+n/2,o),a),ja=(i,t,e,n,s,r,o)=>i.add(new wt.PlaneGeometry(t,e,Math.ceil(t/3),Math.ceil(e/3)).rotateX(-oe),n,s,r,o),_s=(i,t,e,n,s,r,o)=>i.add(new wt.RingGeometry(.02,1,40,7).rotateX(-oe).scale(t,1,e),n,s,r,o),Ei=(i,t,e,n,s,r,o)=>{Vr(i,t,e,n,s,r,o);for(let a of[.2,.6])tn(i,t+1,e+s*a,n+1,13,.3);return i};function We(i,t,e,n,s){let r=new wt.Vector3(...t),o=new wt.Vector3(...e),a=r.distanceTo(o),c=new wt.BoxGeometry(n,n,a);return c.lookAt(o.clone().sub(r)),i.add(c,(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2,s)}var Qa=(i,t,e,n,s,r)=>i.at(t,e,n,s,o=>{o.box(4.2,.75,1.8,0,.35,0,r).box(2.3,.6,1.6,-.2,1.1,0,"#2b3f4c").box(2.1,.1,1.5,-.2,1.7,0,r);for(let a of[-1.3,1.3])o.box(.7,.7,1.9,a,0,0,bn)});var qa=(i,t,e,n,s,r)=>i.cyl(.16*s,.26*s,2.2*s,t,e,n,"#7a5636",5).ball(1.5*s,t,e+3*s,n,ys[r()*4|0],1).ball(1.05*s,t+.7*s,e+3.8*s,n-.3*s,ys[r()*4|0],0);function tc(i,t,e,n,s,{y:r=0,fh:o=3.1,gap:a=2.6,ww:c=1.7,wh:l=1.7,trim:f=Ae,bal:h="",top:u=1}={}){let d=n*o;i.box(t,d,e,0,r,0,s);for(let p=0;p<=n;p++)i.box(t+.3,.22,e+.3,0,r+p*o-.11,0,f);for(let[p,m,x]of[[0,t,e/2],[oe,e,t/2]])i.at(0,0,0,p,y=>{let w=Math.max(1,Math.floor((m-.6)/a));for(let b=0;b<n;b++)for(let S=0;S<w;S++)y.pane((S-(w-1)/2)*a,r+b*o+o*.52,x+.06,c,l);if(h)for(let b=1;b<n;b++)y.box(m,.75,.1,0,r+b*o+.1,x+.95,h).box(m,.14,1,0,r+b*o-.05,x+.5,f)});return u&&i.box(t-1,.1,e-1,0,r+d+.1,0,"#c4c8c4").box(t*.3,2,e*.4,-t*.2,r+d+.1,0,"#d8dcda").box(2.4,1.2,1.8,t*.22,r+d+.1,0,"#a9b1b4"),d}var ec=(i,t,e,n,s)=>i.at(t,e,n,s,r=>r.box(4,1.2,2.4,0,.9,0,Oe).box(1.8,1.8,2,-.8,2.1,0,Oe).box(1.6,1,2.1,-.7,2.6,0,"#33424b").box(4.4,.9,.6,0,0,-1.2,bn).box(4.4,.9,.6,0,0,1.2,bn).slab([[1,2],[1.4,2],[4,4.6],[3.7,4.9]],.5,0,0,0,Oe).slab([[3.7,4.8],[4.1,4.6],[5.2,1.2],[4.8,1.2]],.4,0,0,0,Oe).box(1.2,1,1.2,5,.3,0,"#33424b")),hd=new wt.MeshStandardMaterial({color:"#c9eef7",transparent:!0,opacity:.2,roughness:.1,side:wt.DoubleSide,depthWrite:!1});var ud=Ka(-17,23,14,9,44,.05);var yn=[-8,-8],Qt=92,nn=i=>3.1+6.4*(1-i)**3;function nc(i,t,e,n){let s=Qt*n;i.at(yn[0],3,yn[1],0,r=>{if(e){let c=(l,f)=>{let h=f/20,u=nn(h)+1.3,d=(l+f%2/2)/12*Math.PI*2;return[Math.cos(d)*u,h*Qt,Math.sin(d)*u]};for(let l=0;l<20*n;l++)for(let f=0;f<12;f++)We(r,c(f,l),c(f+l%2,l+1),.42,ie),We(r,c(f,l),c(f+l%2-1,l+1),.42,ie),l%2===0&&We(r,c(f,l),c(f+1,l),.3,"#f3e2c2");r.cyl(2,2.4,s,0,0,0,"#dfe4e2",12)}else{let o=Array.from({length:25},(a,c)=>new wt.Vector2(nn(c/24*n),c/24*s));r.add(new wt.LatheGeometry(o,20),0,0,0,"#dcdad2",1);for(let a=0;a<3;a++)r.at(0,0,0,a*Math.PI*2/3+.5,c=>c.slab([[0,0],[15,0],[10.6,7],[7,17],[4.8,32],[3.6,52],[0,52]].filter(l=>l[1]<=s),1.8,0,0,0,"#ebe8df"));for(let a=1;a<12*n;a++){let c=a/12,l=new wt.TorusGeometry(nn(c)+.05,.14,4,24);l.rotateX(oe),r.add(l,0,c*Qt,0,"#b9b6ac")}}for(let o of[.35,1.25])r.at(0,0,0,o,a=>{for(let c=0;c<23*n;c++){let l=c/23,f=nn(l)+(e?1.5:.2);a.box(.9,Qt/23,1.1,f+.1,l*Qt,0,"#7fb3c4"),c%6===3&&a.box(1.6,2.2,1.6,f+.7,l*Qt,0,Oe)}});if(t.night)for(let o=1;o<11*n;o++)en(r,nn(o/11)+3,o/11*Qt,nn(o/11)+3,11);if(t.night)for(let o=1;o<7*n;o++){let a=o/7,c=new wt.TorusGeometry(nn(a)+(e?1.5:.3),.2,5,36);c.rotateX(oe),_n(r,c.translate(0,a*Qt,0),"#7fe8ff","#7fe8ff")}if(t.night)for(let o=0;o<4;o++)en(r,8*Math.cos(o*1.4-.6),4,8*Math.sin(o*1.4-.6),13)})}function Zr(i,t,e,n,s){i.at(yn[0],3+Qt,yn[1],0,r=>{let o=e?[[3,-8],[6,-4],[12.4,5],[13.4,8],[12,11],[7.4,17],[3.4,20]]:[[3,-7],[9,-3.4],[13,0],[13,9.6],[10.4,10.2],[10.4,14.4],[6,15.6],[2.4,19]],a=e?10:28;if(!n){for(let f=0;f<12;f++){let h=f/12*Math.PI*2;for(let u=0;u+1<4;u++)We(r,[Math.cos(h)*o[u][0],o[u][1],Math.sin(h)*o[u][0]],[Math.cos(h)*o[u+1][0],o[u+1][1],Math.sin(h)*o[u+1][0]],.4,"#c46a4a")}for(let f of[0,3.2])vs(r,12.4,12.4,.4,0,f,0,"#c6cac8");return}let c=new wt.LatheGeometry(o.map(f=>new wt.Vector2(...f)),a);if(e){let f=c.toNonIndexed();f.computeVertexNormals(),t.night?_n(r,f,"#2fb6c9","#1c4f86"):r.add(f,0,0,0,"#8fc3d6");for(let h=0;h<a;h++){let u=h/a*Math.PI*2+0,d=(h+1)/a*Math.PI*2,p=(m,x)=>[Math.sin(x)*o[m][0]*1.01,o[m][1],Math.cos(x)*o[m][0]*1.01];for(let m=0;m+1<o.length;m++)We(r,p(m,u),p(m+1,u),.3,Ae),m&&We(r,p(m,u),p(m,d),.26,Ae)}}else r.add(c,0,0,0,"#eceff0");let l=f=>{for(let h=0;h+1<o.length;h++)if(f>=o[h][1]&&f<=o[h+1][1])return Xa(o[h][0],o[h+1][0],(f-o[h][1])/(o[h+1][1]-o[h][1]));return 3};for(let f of e?[1.4,4,6.6,9.4,12]:[1.6,4.8,8,12.4]){let h=Math.round(l(f)*2.1);for(let u=0;u<h;u++){let d=(e?Math.floor(u/h*a)+.5:0)/a*Math.PI*2*(e?1:0)+(e?0:u/h*Math.PI*2);e||r.at(0,0,0,d,p=>p.pane(0,f,l(f)+.08,Math.PI*2*l(f)/h-.5,2.1))}if(!e&&f<12){let u=new wt.TorusGeometry(l(f)+.5,.16,4,40);u.rotateX(oe),r.add(u,0,f-1.6,0,Oe)}}if(e)for(let f=0;f<a;f++){let h=(f+.5)/a*Math.PI*2,u=Math.cos(Math.PI/a);for(let d of[2,5.4,8.6,12,14.6]){let p=2*l(d)*Math.sin(Math.PI/a);for(let m of p>5?[-1,1]:[0])r.at(0,0,0,h,x=>x.at(m*p*.24,d,l(d)*u+.5,0,y=>y.pane(0,0,0,p>5?p*.34:p*.5,1.5)))}}if(r.cyl(.9,1.5,9,0,e?19:18,0,Ae,10).cyl(.24,.6,11,0,27,0,ie,8),t.night){_n(r,new wt.IcosahedronGeometry(.6,1).translate(0,38.4,0),"#ff5a45","#ff5a45");for(let[f,h]of e?[[8,"#ffd27a"]]:[[0,"#7fe8ff"],[10.4,"#ffd27a"]]){let u=new wt.TorusGeometry(l(f)+.25,.26,5,e?a:44);e&&u.rotateZ(oe),u.rotateX(oe),_n(r,u.translate(0,f,0),h,h)}}r.at(0,0,0,oe/2,f=>{f.box(15,3,.4,0,e?-13.6:-11.6,6,"#22313a").box(.4,.4,6,-5,e?-12.4:-10.4,3,bn).box(.4,.4,6,5,e?-12.4:-10.4,3,bn).brand(s,14.4,2.6,"#1f3f52",Si,0,e?-12.1:-10.1,6.26)});for(let f=0;f<6;f++){let h=f*.5-.5;en(r,14*Math.cos(h),-2,14*Math.sin(h),9),en(r,9*Math.cos(h),17,9*Math.sin(h),9)}})}var Kr={draw:ic,high:124};function ic(i,t,e){let{st:n,busy:s,pick:r}=t,o=Wa(1e3),a=3,c=n>0||s,l=n>2,f=r[0],h=r[1],u=r[2];i.night=t.night;let d=t.bare;d||Fr(i,o,2.5,()=>a,()=>"#cfc8ba",Ja("#c4bcae","#968f85","#77716a"),-4),d?kr(i,[[4,-12],[18,-32],[22,-66],[25,-137]],7,a+.1,xs):i.box(100,.06,7.4,0,a,34.5,xs).box(7.4,.06,84,42.5,a,0,xs).box(100,.04,.3,0,a+.05,34.5,"#f3ead6").box(.3,.04,84,42.5,a+.05,0,"#f3ead6"),c&&(ja(i,76,57,-1,a+.08,-.5,d&&!t.season?"#e6ebec":"#8cc466"),_s(i,25,24,yn[0],a+.14,yn[1],"#e2dac9"),kr(i,[[-4,-4],[6,6],[14,14],[24,24],[29,29]],7,a+.16,"#e2dac9"));let p=["#c98a5a","#e9dcc0","#b5614a","#d9c39a","#8fa9ae","#f0e6d2"];if(d||[[-43,-34,11,11,8],[-29,-36,13,9,11],[-13,-37,12,8,7],[3,-37,13,8,10],[20,-36,14,9,6],[32,-35,8,10,9],[-44,-18,9,13,6],[-45,-2,8,12,9],[-45,13,8,11,5],[33,-20,8,11,5]].forEach(([b,S,T,D,U],B)=>i.at(b,a,S,0,L=>{let V=tc(L,T,D,U,p[B%6],{gap:2.7,ww:1.4,wh:1.6,trim:"#f3ead6"});L.box(T+.5,.7,D+.5,0,V-.2,0,B%2?"#f3ead6":"#7d6650"),en(L,0,2,D/2+2,7)})),!d)for(let[b,S,T,D]of[[-36,33,0,"#f0b51f"],[-6,36,0,Ae],[12,33,0,ie],[32,36,0,"#2c5d8f"],[41,14,oe,"#f0b51f"],[44,-12,oe,"#2f8a5c"]])Qa(i,b,a,S,T,D);for(let b=0;b<8;b++)gs(i,-44+b*11.4,a,d?26:30,10,5);if(!d)for(let b=0;b<4;b++)gs(i,38,a,-26+b*15,10,5);if(!c){i.box(58,.1,48,-6,a,1,"#bba888");for(let b=0;b<30;b++){let[S,T]=Xr(o,54,44);i.ball(.5+o()*.8,S-6,a+.3,T+1,ys[b%4],0)}return Br(i,2,a,26)}let[m,x]=yn;if(_s(i,17,17,m,a+.3,x,"#cfc4ad"),_s(i,15.6,15.6,m,a+.36,x,"#efe7d6"),nc(i,t,f,n?1:.42),!n){Ei(i,m+11,a,x-6,56,28,2.9),Ei(i,m-14,a,x+8,34,24,.5),ci(i,22,a,20),wi(i,8,a,22),ec(i,-26,a,20,.4),Gr(i,14,8,m,a,x+14);return}if(n>1?Zr(i,t,h,1,e):s?(Zr(i,t,h,0,e),i.at(m,a+Qt,x,0,b=>Ei(b,0,0,0,18,16,.3)),ci(i,22,a,20),wi(i,8,a,22)):(i.cyl(3.6,3.6,1.2,m,a+Qt,x,ie,16),t.night&&_n(i,new wt.IcosahedronGeometry(.6,1).translate(m,a+Qt+2,x),"#ff5a45","#ff5a45"),tn(i,m+3,a+Qt+1.4,x+3,9,.3),ci(i,22,a,20)),n>1&&i.at(m+1,a,x+1,oe/2,b=>{b.box(20,5.4,9,0,0,13,"#bfe0e8").box(22,.7,11,0,5.4,13,Ae).box(20.6,.3,9.6,0,6,13,"#79b34a");for(let S=0;S<7;S++)b.pane(-8.4+S*2.8,2.6,17.56,2.4,4).box(.24,5.4,.3,-9.8+S*2.8,0,17.6,Ae);b.box(10,.4,5,0,4,20,ie);for(let S of[-4.6,4.6])b.cyl(.2,.2,4,S,0,22,Ae,8),tn(b,S,3.6,22.6,9,.28)}),!l){s&&(wi(i,8,a,24),ci(i,24,a,22),u&&Ei(i,-26,a,14,30,24,2.6));return}for(let b=0;b<44;b++){let[S,T]=Xr(o,78,64);S<36&&T<29&&S>-39&&T>-30&&Math.hypot(S-m,T-x)>21&&Math.abs(S-T)>7&&!(S>8&&T>(u?0:8)&&S<34)&&!(S<-14&&T>8)&&qa(i,S,a,T,.8+o()*.4,o)}let y=u?24:-26,w=u?9:20;if(i.at(y,a,w,0,b=>{vs(b,9,6.4,.4,0,0,0,Ae),vs(b,8.4,5.8,.44,0,0,0,$r);for(let S=0;S<9;S++)for(let T=0;T<4;T++)b.ball(.34-T*.05,Math.cos(S*.7)*5.4,.8+T*.8,Math.sin(S*.7)*3.6,$a,0);for(let S=0;S<6;S++)en(b,Math.cos(S*1.05)*6,1.4,Math.sin(S*1.05)*4,6)}),u)i.at(-25,a,17,0,b=>{b.at(0,15.4,0,oe/2,D=>{for(let U of[-1.1,1.1]){for(let B=0;B<24;B++){let L=B/24*Math.PI*2,V=(B+1)/24*Math.PI*2;We(D,[Math.cos(L)*13,Math.sin(L)*13,U],[Math.cos(V)*13,Math.sin(V)*13,U],.3,Ae),B%2===0&&We(D,[0,0,U],[Math.cos(L)*13,Math.sin(L)*13,U],.14,"#dfe6e8")}for(let B of[-1,1])We(D,[0,0,U*2.2],[B*7,-15.4,U*3.4],.7,ie)}for(let U=0;U<12;U++){let B=U/12*Math.PI*2;D.box(2,1.9,2,Math.cos(B)*13,Math.sin(B)*13-2.4,0,[ie,Oe,Yr,"#ef7f3a"][U%4]).box(2.1,.8,2.1,Math.cos(B)*13,Math.sin(B)*13-1.7,0,"#cfeaf2")}if(t.night)for(let U=0;U<48;U++){let B=U/48*Math.PI*2;_n(D,new wt.IcosahedronGeometry(.26,0).translate(Math.cos(B)*13,Math.sin(B)*13,1.5),["#ffd27a","#7fe8ff","#ff8a70"][U%3],["#ffd27a","#7fe8ff","#ff8a70"][U%3])}D.cyl(1,1,.1,0,0,0,Oe,12)});for(let[D,U]of[[4,4],[-4,6],[7,-2]])en(b,D,2,U,9);b.box(5,2.6,3,-3,0,7.4,Si).box(5.6,.3,3.8,-3,2.6,7.6,ie),tn(b,-1,2.4,9.6,7,.22)});else{i.at(m,a,x,0,b=>{b.at(0,0,0,-.55,S=>{for(let T=0;T<23;T++){let D=T/23,U=nn(D)+(f?1.5:.2);S.box(1.1,Qt/23,1.6,U+.1,D*Qt,0,"#9fd6e4"),T%5===1&&S.box(1.8,2.6,2.2,U+.8,D*Qt,0,ie)}S.box(8,4.4,8,15,0,0,"#bfe0e8").box(9,.6,9,15,4.4,0,ie),tn(S,19,3.4,4,8,.26)})});for(let b=0;b<8;b++)i.at(14+b%4*5.6,a,14+(b>>2)*9,0,S=>{S.box(3.8,1.1,1.6,0,0,0,ds).box(4.4,.24,3,0,2.9,0,[ie,Si,Yr,Oe][(b+(b>>2))%4]);for(let T of[-1.9,1.9])S.box(.14,2.9,.14,T,0,1.1,Ae);for(let T=0;T<4;T++)S.ball(.28,-1.2+T*.8,1.3,.2,["#e4586a","#f0b429","#5fae52","#ef7f3a"][(b+T)%4],0);b%2&&tn(S,0,2.5,1.7,7,.2)})}if(!t.shut)for(let b=0;b<80;b++){let S=-36+o()*72,T=-4+o()*33;Math.hypot(S-m,T-x)<19||Math.hypot((S-y)/9.6,(T-w)/7)<1||zr(i,S,a,T,o()*6,Hr[b%7],1.05)}}import{T as Hd,Kit as Wd,mergeGeometries as Xd}from"./street3d.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ls=0;var jr=1;var Qr=100;var qr=204,to=205;var eo=0,no=1,io=2,Oi=3,so=4,ro=5,oo=6,ao=7;var Lo=300;var co=1e3,Ai=1001,lo=1002;var sc=1006;var rc=1008;var oc=1009;var ac=1015;var cc=1023;var Fi=2300,Us=2301,Ms=2302,fo=2400,ho=2401,uo=2402;var lc=0;var Uo="",ye="srgb",No="srgb-linear",Do="linear",Ns="srgb";var Bn=7680;var po=519;var mo=35044;var Ti=2e3,go=2001,Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pd=Math.PI/180,md=180/Math.PI;function gi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[t&255]+qt[t>>8&255]+"-"+qt[t>>16&15|64]+qt[t>>24&255]+"-"+qt[e&63|128]+qt[e>>8&255]+"-"+qt[e>>16&255]+qt[e>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function fc(i,t){return(i%t+t)%t}function Ss(i,t,e){return(1-e)*i+e*t}function li(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],h=n[7],u=n[2],d=n[5],p=n[8],m=s[0],x=s[3],y=s[6],w=s[1],b=s[4],S=s[7],T=s[2],D=s[5],U=s[8];return r[0]=o*m+a*w+c*T,r[3]=o*x+a*b+c*D,r[6]=o*y+a*S+c*U,r[1]=l*m+f*w+h*T,r[4]=l*x+f*b+h*D,r[7]=l*y+f*S+h*U,r[2]=u*m+d*w+p*T,r[5]=u*x+d*b+p*D,r[8]=u*y+d*S+p*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=f*o-a*l,u=a*c-f*r,d=l*r-o*c,p=e*h+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(s*l-f*n)*m,t[2]=(a*n-s*o)*m,t[3]=u*m,t[4]=(f*e-s*c)*m,t[5]=(s*r-a*e)*m,t[6]=d*m,t[7]=(n*c-l*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ws.makeScale(t,e)),this}rotate(t){return this.premultiply(ws.makeRotation(-t)),this}translate(t,e){return this.premultiply(ws.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ws=new xt;function hc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var _e={enabled:!0,workingColorSpace:No,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ns&&(i.r=ke(i.r),i.g=ke(i.g),i.b=ke(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ns&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Uo?Do:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ke(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $n(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bo=[.64,.33,.3,.6,.15,.06],_o=[.2126,.7152,.0722],yo=[.3127,.329],vo=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mo=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_e.define({[No]:{primaries:bo,whitePoint:yo,transfer:Do,toXYZ:vo,fromXYZ:Mo,luminanceCoefficients:_o,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:bo,whitePoint:yo,transfer:Ns,toXYZ:vo,fromXYZ:Mo,luminanceCoefficients:_o,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}});var zn,Ds=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zn===void 0&&(zn=xo("canvas")),zn.width=t.width,zn.height=t.height;let n=zn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=zn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ke(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ke(e[n]/255)*255):e[n]=ke(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},uc=0,Os=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uc++}),this.uuid=gi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Es(s[o].image)):r.push(Es(s[o]))}else r=Es(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Es(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ds.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dc=0,pi=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=sc,o=rc,a=cc,c=oc,l=i.DEFAULT_ANISOTROPY,f=Uo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dc++}),this.uuid=gi(),this.name="",this.source=new Os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case co:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case co:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=Lo;pi.DEFAULT_ANISOTROPY=1;var cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],h=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],m=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=m;return}if(h!==m||c!==u||l!==d||f!==p){let x=1-a,y=c*u+l*d+f*p+h*m,w=y>=0?1:-1,b=1-y*y;if(b>Number.EPSILON){let T=Math.sqrt(b),D=Math.atan2(T,y*w);x=Math.sin(x*D)/T,a=Math.sin(a*D)/T}let S=a*w;if(c=c*x+u*S,l=l*x+d*S,f=f*x+p*S,h=h*x+m*S,x===1-a){let T=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=T,l*=T,f*=T,h*=T}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],h=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+f*h+c*d-l*u,t[e+1]=c*p+f*u+l*h-a*d,t[e+2]=l*p+f*d+a*u-c*h,t[e+3]=f*p-a*h-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),h=a(r/2),u=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*f*h+l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h+u*d*p;break;case"YZX":this._x=u*f*h+l*d*p,this._y=l*d*h+u*f*p,this._z=l*f*p-u*d*h,this._w=l*f*h-u*d*p;break;case"XZY":this._x=u*f*h-l*d*p,this._y=l*d*h-u*f*p,this._z=l*f*p+u*d*h,this._w=l*f*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],h=e[10],u=n+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(f-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-e)*f)/l,u=Math.sin(e*f)/l;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(So.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(So.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),f=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*f,this.y=n+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return As.copy(this).projectOnVector(t),this.sub(As)}reflect(t){return this.sub(As.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},As=new z,So=new cn,wn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Te.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Te.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Te.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Te):Te.fromBufferAttribute(r,o),Te.applyMatrix4(t.matrixWorld),this.expandByPoint(Te);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ci.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ci.copy(n.boundingBox)),Ci.applyMatrix4(t.matrixWorld),this.union(Ci)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Te),Te.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fi),Ri.subVectors(this.max,fi),Vn.subVectors(t.a,fi),Gn.subVectors(t.b,fi),Hn.subVectors(t.c,fi),sn.subVectors(Gn,Vn),rn.subVectors(Hn,Gn),vn.subVectors(Vn,Hn);let e=[0,-sn.z,sn.y,0,-rn.z,rn.y,0,-vn.z,vn.y,sn.z,0,-sn.x,rn.z,0,-rn.x,vn.z,0,-vn.x,-sn.y,sn.x,0,-rn.y,rn.x,0,-vn.y,vn.x,0];return!Ts(e,Vn,Gn,Hn,Ri)||(e=[1,0,0,0,1,0,0,0,1],!Ts(e,Vn,Gn,Hn,Ri))?!1:(Ii.crossVectors(sn,rn),e=[Ii.x,Ii.y,Ii.z],Ts(e,Vn,Gn,Hn,Ri))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Te).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Te).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xe),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xe=[new z,new z,new z,new z,new z,new z,new z,new z],Te=new z,Ci=new wn,Vn=new z,Gn=new z,Hn=new z,sn=new z,rn=new z,vn=new z,fi=new z,Ri=new z,Ii=new z,Mn=new z;function Ts(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Mn.fromArray(i,r);let a=s.x*Math.abs(Mn.x)+s.y*Math.abs(Mn.y)+s.z*Math.abs(Mn.z),c=t.dot(Mn),l=e.dot(Mn),f=n.dot(Mn);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var pc=new wn,hi=new z,Cs=new z,Fs=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pc.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hi.subVectors(t,this.center);let e=hi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hi.copy(t.center).add(Cs)),this.expandByPoint(hi.copy(t.center).sub(Cs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}};var Re=class i{constructor(t,e,n,s,r,o,a,c,l,f,h,u,d,p,m,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,f,h,u,d,p,m,x)}set(t,e,n,s,r,o,a,c,l,f,h,u,d,p,m,x){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=s,y[1]=r,y[5]=o,y[9]=a,y[13]=c,y[2]=l,y[6]=f,y[10]=h,y[14]=u,y[3]=d,y[7]=p,y[11]=m,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Wn.setFromMatrixColumn(t,0).length(),r=1/Wn.setFromMatrixColumn(t,1).length(),o=1/Wn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*f,d=o*h,p=a*f,m=a*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=d+p*l,e[5]=u-m*l,e[9]=-a*c,e[2]=m-u*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*f,d=c*h,p=l*f,m=l*h;e[0]=u+m*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=d*a-p,e[6]=m+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*f,d=c*h,p=l*f,m=l*h;e[0]=u-m*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*f,e[9]=m-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*f,d=o*h,p=a*f,m=a*h;e[0]=c*f,e[4]=p*l-d,e[8]=u*l+m,e[1]=c*h,e[5]=m*l+u,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,p=a*c,m=a*l;e[0]=c*f,e[4]=m-u*h,e[8]=p*h+d,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=d*h+p,e[10]=u-m*h}else if(t.order==="XZY"){let u=o*c,d=o*l,p=a*c,m=a*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=u*h+m,e[5]=o*f,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*f,e[10]=m*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mc,t,gc)}lookAt(t,e,n){let s=this.elements;return de.subVectors(t,e),de.lengthSq()===0&&(de.z=1),de.normalize(),on.crossVectors(n,de),on.lengthSq()===0&&(Math.abs(n.z)===1?de.x+=1e-4:de.z+=1e-4,de.normalize(),on.crossVectors(n,de)),on.normalize(),Pi.crossVectors(de,on),s[0]=on.x,s[4]=Pi.x,s[8]=de.x,s[1]=on.y,s[5]=Pi.y,s[9]=de.y,s[2]=on.z,s[6]=Pi.z,s[10]=de.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],h=n[5],u=n[9],d=n[13],p=n[2],m=n[6],x=n[10],y=n[14],w=n[3],b=n[7],S=n[11],T=n[15],D=s[0],U=s[4],B=s[8],L=s[12],V=s[1],q=s[5],st=s[9],pt=s[13],St=s[2],P=s[6],G=s[10],O=s[14],Y=s[3],Q=s[7],nt=s[11],K=s[15];return r[0]=o*D+a*V+c*St+l*Y,r[4]=o*U+a*q+c*P+l*Q,r[8]=o*B+a*st+c*G+l*nt,r[12]=o*L+a*pt+c*O+l*K,r[1]=f*D+h*V+u*St+d*Y,r[5]=f*U+h*q+u*P+d*Q,r[9]=f*B+h*st+u*G+d*nt,r[13]=f*L+h*pt+u*O+d*K,r[2]=p*D+m*V+x*St+y*Y,r[6]=p*U+m*q+x*P+y*Q,r[10]=p*B+m*st+x*G+y*nt,r[14]=p*L+m*pt+x*O+y*K,r[3]=w*D+b*V+S*St+T*Y,r[7]=w*U+b*q+S*P+T*Q,r[11]=w*B+b*st+S*G+T*nt,r[15]=w*L+b*pt+S*O+T*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],h=t[6],u=t[10],d=t[14],p=t[3],m=t[7],x=t[11],y=t[15];return p*(+r*c*h-s*l*h-r*a*u+n*l*u+s*a*d-n*c*d)+m*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*f-r*c*f)+x*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*f-n*l*f)+y*(-s*a*f-e*c*h+e*a*u+s*o*h-n*o*u+n*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],p=t[12],m=t[13],x=t[14],y=t[15],w=h*x*l-m*u*l+m*c*d-a*x*d-h*c*y+a*u*y,b=p*u*l-f*x*l-p*c*d+o*x*d+f*c*y-o*u*y,S=f*m*l-p*h*l+p*a*d-o*m*d-f*a*y+o*h*y,T=p*h*c-f*m*c-p*a*u+o*m*u+f*a*x-o*h*x,D=e*w+n*b+s*S+r*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return t[0]=w*U,t[1]=(m*u*r-h*x*r-m*s*d+n*x*d+h*s*y-n*u*y)*U,t[2]=(a*x*r-m*c*r+m*s*l-n*x*l-a*s*y+n*c*y)*U,t[3]=(h*c*r-a*u*r-h*s*l+n*u*l+a*s*d-n*c*d)*U,t[4]=b*U,t[5]=(f*x*r-p*u*r+p*s*d-e*x*d-f*s*y+e*u*y)*U,t[6]=(p*c*r-o*x*r-p*s*l+e*x*l+o*s*y-e*c*y)*U,t[7]=(o*u*r-f*c*r+f*s*l-e*u*l-o*s*d+e*c*d)*U,t[8]=S*U,t[9]=(p*h*r-f*m*r-p*n*d+e*m*d+f*n*y-e*h*y)*U,t[10]=(o*m*r-p*a*r+p*n*l-e*m*l-o*n*y+e*a*y)*U,t[11]=(f*a*r-o*h*r-f*n*l+e*h*l+o*n*d-e*a*d)*U,t[12]=T*U,t[13]=(f*m*s-p*h*s+p*n*u-e*m*u-f*n*x+e*h*x)*U,t[14]=(p*a*s-o*m*s-p*n*c+e*m*c+o*n*x-e*a*x)*U,t[15]=(o*h*s-f*a*s+f*n*c-e*h*c-o*n*u+e*a*u)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,h=a+a,u=r*l,d=r*f,p=r*h,m=o*f,x=o*h,y=a*h,w=c*l,b=c*f,S=c*h,T=n.x,D=n.y,U=n.z;return s[0]=(1-(m+y))*T,s[1]=(d+S)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(d-S)*D,s[5]=(1-(u+y))*D,s[6]=(x+w)*D,s[7]=0,s[8]=(p+b)*U,s[9]=(x-w)*U,s[10]=(1-(u+m))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Wn.set(s[0],s[1],s[2]).length(),o=Wn.set(s[4],s[5],s[6]).length(),a=Wn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ce.copy(this);let l=1/r,f=1/o,h=1/a;return Ce.elements[0]*=l,Ce.elements[1]*=l,Ce.elements[2]*=l,Ce.elements[4]*=f,Ce.elements[5]*=f,Ce.elements[6]*=f,Ce.elements[8]*=h,Ce.elements[9]*=h,Ce.elements[10]*=h,e.setFromRotationMatrix(Ce),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ti){let c=this.elements,l=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s),d,p;if(a===Ti)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===go)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ti){let c=this.elements,l=1/(e-t),f=1/(n-s),h=1/(o-r),u=(e+t)*l,d=(n+s)*f,p,m;if(a===Ti)p=(o+r)*h,m=-2*h;else if(a===go)p=r*h,m=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=m,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Wn=new z,Ce=new Re,mc=new z(0,0,0),gc=new z(1,1,1),on=new z,Pi=new z,de=new z,wo=new Re,Eo=new cn,mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eo.setFromEuler(this),this.setFromQuaternion(Eo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xc=0,Ao=new z,Xn=new cn,Ye=new Re,Li=new z,ui=new z,bc=new z,_c=new cn,To=new z(1,0,0),Co=new z(0,1,0),Ro=new z(0,0,1),Io={type:"added"},yc={type:"removed"},Yn={type:"childadded",child:null},Rs={type:"childremoved",child:null},Kn=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xc++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new mi,n=new cn,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new xt}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xn.setFromAxisAngle(t,e),this.quaternion.multiply(Xn),this}rotateOnWorldAxis(t,e){return Xn.setFromAxisAngle(t,e),this.quaternion.premultiply(Xn),this}rotateX(t){return this.rotateOnAxis(To,t)}rotateY(t){return this.rotateOnAxis(Co,t)}rotateZ(t){return this.rotateOnAxis(Ro,t)}translateOnAxis(t,e){return Ao.copy(t).applyQuaternion(this.quaternion),this.position.add(Ao.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(To,t)}translateY(t){return this.translateOnAxis(Co,t)}translateZ(t){return this.translateOnAxis(Ro,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ye.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Li.copy(t):Li.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ui.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ye.lookAt(ui,Li,this.up):Ye.lookAt(Li,ui,this.up),this.quaternion.setFromRotationMatrix(Ye),s&&(Ye.extractRotation(s.matrixWorld),Xn.setFromRotationMatrix(Ye),this.quaternion.premultiply(Xn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Io),Yn.child=t,this.dispatchEvent(Yn),Yn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yc),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ye.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ye.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ye),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Io),Yn.child=t,this.dispatchEvent(Yn),Yn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ui,t,bc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ui,_c,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),h=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Kn.DEFAULT_UP=new z(0,1,0);Kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},an={h:0,s:0,l:0},Ui={h:0,s:0,l:0};function Is(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=fc(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Is(o,r,t+1/3),this.g=Is(o,r,t),this.b=Is(o,r,t-1/3)}return _e.toWorkingColorSpace(this,s),this}setStyle(t,e=ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){let n=Oo[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ke(t.r),this.g=ke(t.g),this.b=ke(t.b),this}copyLinearToSRGB(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return _e.fromWorkingColorSpace(te.copy(this),t),Math.round(le(te.r*255,0,255))*65536+Math.round(le(te.g*255,0,255))*256+Math.round(le(te.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.fromWorkingColorSpace(te.copy(this),e);let n=te.r,s=te.g,r=te.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=_e.workingColorSpace){return _e.fromWorkingColorSpace(te.copy(this),e),t.r=te.r,t.g=te.g,t.b=te.b,t}getStyle(t=ye){_e.fromWorkingColorSpace(te.copy(this),t);let e=te.r,n=te.g,s=te.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(an),this.setHSL(an.h+t,an.s+e,an.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(an),t.getHSL(Ui);let n=Ss(an.h,Ui.h,e),s=Ss(an.s,Ui.s,e),r=Ss(an.l,Ui.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},te=new Vt;Vt.NAMES=Oo;var vc=0,zs=class extends Jn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vc++}),this.uuid=gi(),this.name="",this.blending=jr,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qr,this.blendDst=to,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=po,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bn,this.stencilZFail=Bn,this.stencilZPass=Bn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==jr&&(n.blending=this.blending),this.side!==Ls&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qr&&(n.blendSrc=this.blendSrc),this.blendDst!==to&&(n.blendDst=this.blendDst),this.blendEquation!==Qr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==po&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}};var Xt=new z,Ni=new Gt,Ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mo,this.updateRanges=[],this.gpuType=ac,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ni.fromBufferAttribute(this,e),Ni.applyMatrix3(t),this.setXY(e,Ni.x,Ni.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xt.fromBufferAttribute(this,e),Xt.applyMatrix3(t),this.setXYZ(e,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xt.fromBufferAttribute(this,e),Xt.applyMatrix4(t),this.setXYZ(e,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xt.fromBufferAttribute(this,e),Xt.applyNormalMatrix(t),this.setXYZ(e,Xt.x,Xt.y,Xt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xt.fromBufferAttribute(this,e),Xt.transformDirection(t),this.setXYZ(e,Xt.x,Xt.y,Xt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=li(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=li(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=li(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mo&&(t.usage=this.usage),t}};var Vs=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gs=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var kt=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mc=0,be=new Re,Ps=new Kn,kn=new z,pe=new wn,di=new wn,Jt=new z,ln=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mc++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hc(t)?Gs:Vs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return be.makeRotationFromQuaternion(t),this.applyMatrix4(be),this}rotateX(t){return be.makeRotationX(t),this.applyMatrix4(be),this}rotateY(t){return be.makeRotationY(t),this.applyMatrix4(be),this}rotateZ(t){return be.makeRotationZ(t),this.applyMatrix4(be),this}translate(t,e,n){return be.makeTranslation(t,e,n),this.applyMatrix4(be),this}scale(t,e,n){return be.makeScale(t,e,n),this.applyMatrix4(be),this}lookAt(t){return Ps.lookAt(t),Ps.updateMatrix(),this.applyMatrix4(Ps.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kn).negate(),this.translate(kn.x,kn.y,kn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pe.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,pe.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,pe.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(pe.min),this.boundingBox.expandByPoint(pe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(pe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];di.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(pe.min,di.min),pe.expandByPoint(Jt),Jt.addVectors(pe.max,di.max),pe.expandByPoint(Jt)):(pe.expandByPoint(di.min),pe.expandByPoint(di.max))}pe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Jt.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Jt));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Jt.fromBufferAttribute(a,l),c&&(kn.fromBufferAttribute(t,l),Jt.add(kn)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new z,c[B]=new z;let l=new z,f=new z,h=new z,u=new Gt,d=new Gt,p=new Gt,m=new z,x=new z;function y(B,L,V){l.fromBufferAttribute(n,B),f.fromBufferAttribute(n,L),h.fromBufferAttribute(n,V),u.fromBufferAttribute(r,B),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,V),f.sub(l),h.sub(l),d.sub(u),p.sub(u);let q=1/(d.x*p.y-p.x*d.y);isFinite(q)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(q),x.copy(h).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(q),a[B].add(m),a[L].add(m),a[V].add(m),c[B].add(x),c[L].add(x),c[V].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let B=0,L=w.length;B<L;++B){let V=w[B],q=V.start,st=V.count;for(let pt=q,St=q+st;pt<St;pt+=3)y(t.getX(pt+0),t.getX(pt+1),t.getX(pt+2))}let b=new z,S=new z,T=new z,D=new z;function U(B){T.fromBufferAttribute(s,B),D.copy(T);let L=a[B];b.copy(L),b.sub(T.multiplyScalar(T.dot(L))).normalize(),S.crossVectors(D,L);let q=S.dot(c[B])<0?-1:1;o.setXYZW(B,b.x,b.y,b.z,q)}for(let B=0,L=w.length;B<L;++B){let V=w[B],q=V.start,st=V.count;for(let pt=q,St=q+st;pt<St;pt+=3)U(t.getX(pt+0)),U(t.getX(pt+1)),U(t.getX(pt+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,f=new z,h=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),m=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),a.add(f),c.add(f),l.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Jt.fromBufferAttribute(t,e),Jt.normalize(),t.setXYZ(e,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f),d=0,p=0;for(let m=0,x=c.length;m<x;m++){a.isInterleavedBufferAttribute?d=c[m]*a.data.stride+a.offset:d=c[m]*f;for(let y=0;y<f;y++)u[p++]=l[d++]}return new Ze(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){let u=l[f],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],h=r[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};function Sc(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ce(i){let t={};for(let e=0;e<i.length;e++){let n=Sc(i[e]);for(let s in n)t[s]=n[s]}return t}var wc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ec=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ac=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ic=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Pc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lc=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Uc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Oc=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Fc=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bc=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zc=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kc=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zc=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$c=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jc=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Kc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tl="gl_FragColor = linearToOutputTexel( gl_FragColor );",el=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nl=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,il=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sl=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,rl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ol=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,al=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ll=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hl=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ul=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pl=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ml=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,gl=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,xl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bl=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_l=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yl=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vl=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ml=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Sl=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wl=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,El=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Al=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tl=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cl=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rl=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Il=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ll=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ul=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ol=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zl=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Vl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hl=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kl=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Zl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$l=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ql=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ql=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ef=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,of=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,af=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,cf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,lf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ff=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,uf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,df=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_f=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Sf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ef=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,If=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Pf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Uf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Df=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Of=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ff=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Wf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Yf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,kf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$f=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,qf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,th=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eh=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nh=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ih=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,yt={alphahash_fragment:wc,alphahash_pars_fragment:Ec,alphamap_fragment:Ac,alphamap_pars_fragment:Tc,alphatest_fragment:Cc,alphatest_pars_fragment:Rc,aomap_fragment:Ic,aomap_pars_fragment:Pc,batching_pars_vertex:Lc,batching_vertex:Uc,begin_vertex:Nc,beginnormal_vertex:Dc,bsdfs:Oc,iridescence_fragment:Fc,bumpmap_pars_fragment:Bc,clipping_planes_fragment:zc,clipping_planes_pars_fragment:Vc,clipping_planes_pars_vertex:Gc,clipping_planes_vertex:Hc,color_fragment:Wc,color_pars_fragment:Xc,color_pars_vertex:Yc,color_vertex:kc,common:Zc,cube_uv_reflection_fragment:$c,defaultnormal_vertex:Jc,displacementmap_pars_vertex:Kc,displacementmap_vertex:jc,emissivemap_fragment:Qc,emissivemap_pars_fragment:qc,colorspace_fragment:tl,colorspace_pars_fragment:el,envmap_fragment:nl,envmap_common_pars_fragment:il,envmap_pars_fragment:sl,envmap_pars_vertex:rl,envmap_physical_pars_fragment:gl,envmap_vertex:ol,fog_vertex:al,fog_pars_vertex:cl,fog_fragment:ll,fog_pars_fragment:fl,gradientmap_pars_fragment:hl,lightmap_pars_fragment:ul,lights_lambert_fragment:dl,lights_lambert_pars_fragment:pl,lights_pars_begin:ml,lights_toon_fragment:xl,lights_toon_pars_fragment:bl,lights_phong_fragment:_l,lights_phong_pars_fragment:yl,lights_physical_fragment:vl,lights_physical_pars_fragment:Ml,lights_fragment_begin:Sl,lights_fragment_maps:wl,lights_fragment_end:El,logdepthbuf_fragment:Al,logdepthbuf_pars_fragment:Tl,logdepthbuf_pars_vertex:Cl,logdepthbuf_vertex:Rl,map_fragment:Il,map_pars_fragment:Pl,map_particle_fragment:Ll,map_particle_pars_fragment:Ul,metalnessmap_fragment:Nl,metalnessmap_pars_fragment:Dl,morphinstance_vertex:Ol,morphcolor_vertex:Fl,morphnormal_vertex:Bl,morphtarget_pars_vertex:zl,morphtarget_vertex:Vl,normal_fragment_begin:Gl,normal_fragment_maps:Hl,normal_pars_fragment:Wl,normal_pars_vertex:Xl,normal_vertex:Yl,normalmap_pars_fragment:kl,clearcoat_normal_fragment_begin:Zl,clearcoat_normal_fragment_maps:$l,clearcoat_pars_fragment:Jl,iridescence_pars_fragment:Kl,opaque_fragment:jl,packing:Ql,premultiplied_alpha_fragment:ql,project_vertex:tf,dithering_fragment:ef,dithering_pars_fragment:nf,roughnessmap_fragment:sf,roughnessmap_pars_fragment:rf,shadowmap_pars_fragment:of,shadowmap_pars_vertex:af,shadowmap_vertex:cf,shadowmask_pars_fragment:lf,skinbase_vertex:ff,skinning_pars_vertex:hf,skinning_vertex:uf,skinnormal_vertex:df,specularmap_fragment:pf,specularmap_pars_fragment:mf,tonemapping_fragment:gf,tonemapping_pars_fragment:xf,transmission_fragment:bf,transmission_pars_fragment:_f,uv_pars_fragment:yf,uv_pars_vertex:vf,uv_vertex:Mf,worldpos_vertex:Sf,background_vert:wf,background_frag:Ef,backgroundCube_vert:Af,backgroundCube_frag:Tf,cube_vert:Cf,cube_frag:Rf,depth_vert:If,depth_frag:Pf,distanceRGBA_vert:Lf,distanceRGBA_frag:Uf,equirect_vert:Nf,equirect_frag:Df,linedashed_vert:Of,linedashed_frag:Ff,meshbasic_vert:Bf,meshbasic_frag:zf,meshlambert_vert:Vf,meshlambert_frag:Gf,meshmatcap_vert:Hf,meshmatcap_frag:Wf,meshnormal_vert:Xf,meshnormal_frag:Yf,meshphong_vert:kf,meshphong_frag:Zf,meshphysical_vert:$f,meshphysical_frag:Jf,meshtoon_vert:Kf,meshtoon_frag:jf,points_vert:Qf,points_frag:qf,shadow_vert:th,shadow_frag:eh,sprite_vert:nh,sprite_frag:ih},j={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},Po={basic:{uniforms:ce([j.common,j.specularmap,j.envmap,j.aomap,j.lightmap,j.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:ce([j.common,j.specularmap,j.envmap,j.aomap,j.lightmap,j.emissivemap,j.bumpmap,j.normalmap,j.displacementmap,j.fog,j.lights,{emissive:{value:new Vt(0)}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:ce([j.common,j.specularmap,j.envmap,j.aomap,j.lightmap,j.emissivemap,j.bumpmap,j.normalmap,j.displacementmap,j.fog,j.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:ce([j.common,j.envmap,j.aomap,j.lightmap,j.emissivemap,j.bumpmap,j.normalmap,j.displacementmap,j.roughnessmap,j.metalnessmap,j.fog,j.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:ce([j.common,j.aomap,j.lightmap,j.emissivemap,j.bumpmap,j.normalmap,j.displacementmap,j.gradientmap,j.fog,j.lights,{emissive:{value:new Vt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:ce([j.common,j.bumpmap,j.normalmap,j.displacementmap,j.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:ce([j.points,j.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:ce([j.common,j.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:ce([j.common,j.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:ce([j.common,j.bumpmap,j.normalmap,j.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:ce([j.sprite,j.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distanceRGBA:{uniforms:ce([j.common,j.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distanceRGBA_vert,fragmentShader:yt.distanceRGBA_frag},shadow:{uniforms:ce([j.lights,j.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Po.physical={uniforms:ce([Po.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var Sn=(1+Math.sqrt(5))/2,Zn=1/Sn,gd=[new z(-Sn,Zn,0),new z(Sn,Zn,0),new z(-Zn,0,Sn),new z(Zn,0,Sn),new z(0,Sn,-Zn),new z(0,Sn,Zn),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];var xd=new Float32Array(16),bd=new Float32Array(9),_d=new Float32Array(4);var yd={[eo]:no,[io]:oo,[so]:ao,[Oi]:ro,[no]:eo,[oo]:io,[ao]:so,[ro]:Oi};var Bi=class i extends ln{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new z,f=new Gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[u]/t+1)/2,f.y=(o[u+1]/t+1)/2,c.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yt=class i extends ln{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],p=0,m=[],x=n/2,y=0;w(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new kt(h,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(d,2));function w(){let S=new z,T=new z,D=0,U=(e-t)/n;for(let B=0;B<=r;B++){let L=[],V=B/r,q=V*(e-t)+t;for(let st=0;st<=s;st++){let pt=st/s,St=pt*c+a,P=Math.sin(St),G=Math.cos(St);T.x=q*P,T.y=-V*n+x,T.z=q*G,h.push(T.x,T.y,T.z),S.set(P,U,G).normalize(),u.push(S.x,S.y,S.z),d.push(pt,1-V),L.push(p++)}m.push(L)}for(let B=0;B<s;B++)for(let L=0;L<r;L++){let V=m[L][B],q=m[L+1][B],st=m[L+1][B+1],pt=m[L][B+1];(t>0||L!==0)&&(f.push(V,q,pt),D+=3),(e>0||L!==r-1)&&(f.push(q,st,pt),D+=3)}l.addGroup(y,D,0),y+=D}function b(S){let T=p,D=new Gt,U=new z,B=0,L=S===!0?t:e,V=S===!0?1:-1;for(let st=1;st<=s;st++)h.push(0,x*V,0),u.push(0,V,0),d.push(.5,.5),p++;let q=p;for(let st=0;st<=s;st++){let St=st/s*c+a,P=Math.cos(St),G=Math.sin(St);U.x=L*G,U.y=x*V,U.z=L*P,h.push(U.x,U.y,U.z),u.push(0,V,0),D.x=P*.5+.5,D.y=G*.5*V+.5,d.push(D.x,D.y),p++}for(let st=0;st<s;st++){let pt=T+st,St=q+st;S===!0?f.push(St,St+1,pt):f.push(St+1,St,pt),B+=3}l.addGroup(y,B,S===!0?1:2),y+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jn=class i extends Yt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hs=class i extends ln{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),f(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let b=new z,S=new z,T=new z;for(let D=0;D<e.length;D+=3)d(e[D+0],b),d(e[D+1],S),d(e[D+2],T),c(b,S,T,w)}function c(w,b,S,T){let D=T+1,U=[];for(let B=0;B<=D;B++){U[B]=[];let L=w.clone().lerp(S,B/D),V=b.clone().lerp(S,B/D),q=D-B;for(let st=0;st<=q;st++)st===0&&B===D?U[B][st]=L:U[B][st]=L.clone().lerp(V,st/q)}for(let B=0;B<D;B++)for(let L=0;L<2*(D-B)-1;L++){let V=Math.floor(L/2);L%2===0?(u(U[B][V+1]),u(U[B+1][V]),u(U[B][V])):(u(U[B][V+1]),u(U[B+1][V+1]),u(U[B+1][V]))}}function l(w){let b=new z;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(w),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function f(){let w=new z;for(let b=0;b<r.length;b+=3){w.x=r[b+0],w.y=r[b+1],w.z=r[b+2];let S=x(w)/2/Math.PI+.5,T=y(w)/Math.PI+.5;o.push(S,1-T)}p(),h()}function h(){for(let w=0;w<o.length;w+=6){let b=o[w+0],S=o[w+2],T=o[w+4],D=Math.max(b,S,T),U=Math.min(b,S,T);D>.9&&U<.1&&(b<.2&&(o[w+0]+=1),S<.2&&(o[w+2]+=1),T<.2&&(o[w+4]+=1))}}function u(w){r.push(w.x,w.y,w.z)}function d(w,b){let S=w*3;b.x=t[S+0],b.y=t[S+1],b.z=t[S+2]}function p(){let w=new z,b=new z,S=new z,T=new z,D=new Gt,U=new Gt,B=new Gt;for(let L=0,V=0;L<r.length;L+=9,V+=6){w.set(r[L+0],r[L+1],r[L+2]),b.set(r[L+3],r[L+4],r[L+5]),S.set(r[L+6],r[L+7],r[L+8]),D.set(o[V+0],o[V+1]),U.set(o[V+2],o[V+3]),B.set(o[V+4],o[V+5]),T.copy(w).add(b).add(S).divideScalar(3);let q=x(T);m(D,V+0,w,q),m(U,V+2,b,q),m(B,V+4,S,q)}}function m(w,b,S,T){T<0&&w.x===1&&(o[b]=w.x-1),S.x===0&&S.z===0&&(o[b]=T/2/Math.PI+.5)}function x(w){return Math.atan2(w.z,-w.x)}function y(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var zi=class i extends Hs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Vi=class i extends ln{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,f=[],h=new z,u=new z,d=[],p=[],m=[],x=[];for(let y=0;y<=n;y++){let w=[],b=y/n,S=0;y===0&&o===0?S=.5/e:y===n&&c===Math.PI&&(S=-.5/e);for(let T=0;T<=e;T++){let D=T/e;h.x=-t*Math.cos(s+D*r)*Math.sin(o+b*a),h.y=t*Math.cos(o+b*a),h.z=t*Math.sin(s+D*r)*Math.sin(o+b*a),p.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),x.push(D+S,1-b),w.push(l++)}f.push(w)}for(let y=0;y<n;y++)for(let w=0;w<e;w++){let b=f[y][w+1],S=f[y][w],T=f[y+1][w],D=f[y+1][w+1];(y!==0||o>0)&&d.push(b,S,D),(y!==n-1||c<Math.PI)&&d.push(S,T,D)}this.setIndex(d),this.setAttribute("position",new kt(p,3)),this.setAttribute("normal",new kt(m,3)),this.setAttribute("uv",new kt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ve=class i extends ln{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],f=new z,h=new z,u=new z;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let m=p/s*r,x=d/n*Math.PI*2;h.x=(t+e*Math.cos(x))*Math.cos(m),h.y=(t+e*Math.cos(x))*Math.sin(m),h.z=e*Math.sin(x),a.push(h.x,h.y,h.z),f.x=t*Math.cos(m),f.y=t*Math.sin(m),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let m=(s+1)*d+p-1,x=(s+1)*(d-1)+p-1,y=(s+1)*(d-1)+p,w=(s+1)*d+p;o.push(m,x,w),o.push(x,y,w)}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var En=class extends zs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Di(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ws=class extends Qn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fo,endingEnd:fo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ho:r=t,a=2*e-n;break;case uo:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ho:o=t,c=2*n-e;break;case uo:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),m=p*p,x=m*p,y=-u*x+2*u*m-u*p,w=(1+u)*x+(-1.5-2*u)*m+(-.5+u)*p+1,b=(-1-d)*x+(1.5+d)*m+.5*p,S=d*x-d*m;for(let T=0;T!==a;++T)r[T]=y*o[f+T]+w*o[l+T]+b*o[c+T]+S*o[h+T];return r}},Xs=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(n-e)/(s-e),h=1-f;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*f;return r}},Ys=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ie=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Di(e,this.TimeBufferType),this.values=Di(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Di(t.times,Array),values:Di(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ys(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ws(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fi:e=this.InterpolantFactoryMethodDiscrete;break;case Us:e=this.InterpolantFactoryMethodLinear;break;case Ms:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fi;case this.InterpolantFactoryMethodLinear:return Us;case this.InterpolantFactoryMethodSmooth:return Ms}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&sh(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ms,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let m=e[h+p];if(m!==e[u+p]||m!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ie.prototype.TimeBufferType=Float32Array;Ie.prototype.ValueBufferType=Float32Array;Ie.prototype.DefaultInterpolation=Us;var An=class extends Ie{constructor(t,e,n){super(t,e,n)}};An.prototype.ValueTypeName="bool";An.prototype.ValueBufferType=Array;An.prototype.DefaultInterpolation=Fi;An.prototype.InterpolantFactoryMethodLinear=void 0;An.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends Ie{};ks.prototype.ValueTypeName="color";var Zs=class extends Ie{};Zs.prototype.ValueTypeName="number";var $s=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)cn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Gi=class extends Ie{InterpolantFactoryMethodLinear(t){return new $s(this.times,this.values,this.getValueSize(),t)}};Gi.prototype.ValueTypeName="quaternion";Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Tn=class extends Ie{constructor(t,e,n){super(t,e,n)}};Tn.prototype.ValueTypeName="string";Tn.prototype.ValueBufferType=Array;Tn.prototype.DefaultInterpolation=Fi;Tn.prototype.InterpolantFactoryMethodLinear=void 0;Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Ie{};Js.prototype.ValueTypeName="vector";var Ks=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null}}},rh=new Ks,js=class{constructor(t){this.manager=t!==void 0?t:rh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};js.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs="\\[\\]\\.:\\/",oh=new RegExp("["+qs+"]","g"),tr="[^"+qs+"]",ah="[^"+qs.replace("\\.","")+"]",ch=/((?:WC+[\/:])*)/.source.replace("WC",tr),lh=/(WCOD+)?/.source.replace("WCOD",ah),fh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tr),hh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tr),uh=new RegExp("^"+ch+lh+fh+hh+"$"),dh=["material","materials","bones","map"],Qs=class{constructor(t,e,n){let s=n||Dt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Dt=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(oh,"")}static parseTrackName(t){let e=uh.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Qs;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vd=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Hi=["tile","slate","seam","brick","log","deck","slab","tar","felt",,,"lawn","sand","thatch",,"stone","plaster","panel","gravel"];var mh={tile:[.82,1.15,0,.16,0,.1,-.2,.16,.1,-.13,0,0],slate:[1.4,.95,.7,.24,-.1,.09,-.17,.13,.12,0,0,0],seam:[9,1.5,0,0,0,.1,.18,.16,-.14,0,0,.06],brick:[1.2,.5,.6,.26,0,.1,.16,.07,0,0,0,.12],log:[5,.62,0,.13,0,.1,-.2,.08,0,0,-.12,0],deck:[3.6,.55,1.7,.22,-.14,.08,-.2,.07,0,0,0,0],slab:[2,2,0,.075,-.1,.09,-.1,.09,0,0,0,.06],tar:[.3,.3,0,.12,0,.1,0,.1,0,0,0,.19],felt:[3.1,9,1.55,.12,-.17,.14,-.12,.14,0,0,0,.17],lawn:[4.6,99,0,0,0,.1,0,.1,0,.04,0,.2],sand:[99,99,0,0,0,.1,0,.1,0,0,0,.16],thatch:[.3,1.5,.1,.26,0,.1,-.16,.2,.16,0,0,.1],stone:[1.7,.85,.63,.24,-.12,.09,-.15,.09,0,0,0,0],plaster:[99,99,0,0,0,.1,0,.1,0,0,0,.09],panel:[3,1.6,0,.06,-.1,.08,-.1,.08,0,0,0,0],gravel:[.36,.36,0,.2,0,.1,0,.1,0,0,0,.1]},er=(i,t)=>`const vec4 ${i}[${Hi.length+1}] = vec4[${Hi.length+1}](${["",...Array.from(Hi)].map(e=>`vec4(${(mh[e]||Array(12).fill(1)).slice(t,t+4).map(n=>n.toFixed(3)).join(", ")})`).join(", ")});`,Fo=`varying vec3 vSpot;
varying vec3 vFace;`,Bo="vSpot = position; vFace = normal;",zo=`varying vec3 vSpot;
varying vec3 vFace;
float hash2(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float soft2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash2(i), hash2(i + vec2(1., 0.)), f.x), mix(hash2(i + vec2(0., 1.)), hash2(i + 1.), f.x), f.y); }
${er("PIECE",0)}
${er("EDGE",4)}
${er("SHADE",8)}
// how much lighter or darker this dot is
float made(int kind) {
  vec3 n = normalize(vFace); vec2 h = abs(n.y) > .985 ? vec2(1., 0.) : normalize(vec2(n.z, -n.x)); bool bent = fwidth(n.x) + fwidth(n.z) > 1e-4;
  vec2 p = vec2(dot(vSpot.xz, h), bent ? vSpot.y : abs(n.y) > .985 ? -vSpot.z : dot(vSpot, vec3(n.y * h.y, n.z * h.x - n.x * h.y, -n.y * h.x))), w = max(fwidth(p), vec2(1e-4)), on = vec2(bent ? 0. : 1., 1.); // across, and up the slope. Something round has no columns
  if (${Hi.indexOf("seam")+1} == kind) { p = p.yx; w = w.yx; on = on.yx; }
  vec4 a = PIECE[kind], e = EDGE[kind], c = SHADE[kind]; vec2 q = p / a.xy; q.x += floor(q.y) * a.z / a.x; vec2 f = fract(q), d = (.5 - abs(f - .5)) * a.xy, see = on * (1. - smoothstep(.3, .62, w / a.xy)); // see: 0 once a piece is only a dot or two wide
  vec2 line = clamp((min(d + w * .5, e.yw * .5) - max(d - w * .5, -e.yw * .5)) / w, 0., 1.) * see, wave = cos(q * 6.2832) * see;
  float k = (hash2(floor(q)) - .5) * a.w * see.x * see.y + dot(line * vec2(see.y, 1.), e.xz) + (f.y - .5) * c.x * see.y + dot(wave, c.yz);
  if (c.w > 0.) k += (soft2(p * .3) + .6 * soft2(p * 1.3) - .8) * c.w;
  return k;
}`,Vo=`int kind = vColor.a > .9 ? int(floor((1. - vColor.a) * 255. + .5)) : 0;
if (kind > 0 && kind != 10 && kind != 11) diffuseColor.rgb *= 1. + made(kind);
if (vColor.a > .9 && kind != 10 && kind != 11 && abs(vFace.y) < .5) diffuseColor.rgb *= 1.03 - .2 * exp(-max(vSpot.y, 0.) * .32);`,Go="(kind == 10 || kind == 11 ? 0. : step(.9, vColor.a))",Ho="(kind > 0 && kind != 10 && kind != 11 ? 0. : 1. - vColor.a)";var Wo=`attribute vec4 color;
varying vec4 vPane;`,Xo=`varying vec4 vPane;
// 1 where a curtain or a blind hangs
float drawn(vec2 q, float own) { float kind = fract(own * 7.31), side = min(q.x, 1. - q.x), e = max(fwidth(q.x), .02); if (kind < .42) return 1. - smoothstep(-e, e, side - (.12 + .16 * fract(own * 13.7))); if (kind < .62) return smoothstep(-e, e, q.y - (.35 + .5 * fract(own * 17.3))); return 0.; }`,Yo="if (vPane.a < .9) { vec2 q = vPane.xy; float own = vPane.b, c = drawn(q, own); diffuseColor.rgb *= .74 + .5 * fract(own * 5.17) + .28 * (q.y - .5); diffuseColor.rgb = mix(diffuseColor.rgb, fract(own * 23.) < .7 ? vec3(.8, .75, .65) : vec3(.62, .66, .68), c * .72); }",ko="if (vPane.a < .9) { float own = vPane.b, c = drawn(vPane.xy, own); totalEmissiveRadiance *= mix(vec3(1.), vec3(1.05, .82, .62), step(.55, fract(own * 3.7))) * (.72 + .5 * fract(own * 5.17)) * mix(1., .72, c) * (.86 + .28 * vPane.y); }";var Zo=11,vt=()=>(Zo=Zo*16807%2147483647)/2147483647,Pt=i=>i[Math.floor(vt()*i.length)],R=Math.PI;var or={body:new En({name:"body",vertexColors:!0,roughness:.82}),glass:new En({name:"glass",color:"#6fa3b8",roughness:.18,metalness:.15}),lit:new En({name:"lit",color:"#000",emissive:"#ffc873",emissiveIntensity:1,roughness:1}),lamps:new En({name:"lamps",color:"#fff3d6",emissive:"#ffd88a",emissiveIntensity:0,roughness:.5})},gh={value:0},xh={value:0};or.body.onBeforeCompile=i=>{i.uniforms.night=gh,i.uniforms.snow=xh,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying float vUp;
`+Fo).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+Bo+`
#ifdef USE_INSTANCING
vUp = 0.;
#else
vUp = normalize(mat3(modelMatrix) * objectNormal).y;
#endif`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float night;
uniform float snow;
varying float vUp;
`+zo).replace("#include <color_fragment>",`#include <color_fragment>
`+Vo+`
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .87, .93), snow * smoothstep(.4, .58, vUp) * (1. - .55 * step(vColor.r * 2.5, vColor.g) * step(vColor.b * 1.7, vColor.g) * step(vColor.g, .22)) * `+Go+" * (1. - step(.4, vColor.b) * step(vColor.r * 2., vColor.b)));").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vColor.rgb * vec3(1., .8, .55) * `+Ho+" * night;")};var qo=(i,t,e)=>{i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Wo).replace("#include <begin_vertex>",`#include <begin_vertex>
vPane = color;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+Xo).replace(t,t+`
`+e)},i.customProgramCacheKey=()=>i.name};qo(or.glass,"#include <color_fragment>",Yo);qo(or.lit,"#include <emissivemap_fragment>",ko);var nr=new z(.575,.581,.575).normalize(),bh=(i=0,t=new z)=>{let e=Math.PI/4-i*Math.PI/180,n=Math.hypot(nr.x,nr.z);return t.set(n*Math.cos(e),nr.y,n*Math.sin(e))},Od=bh();var Fd=new Re;var hn="YOUR NAME",I="#d63d2a",ct="#1d8f94",qn="#fbf0da",ft="#e9a820",se="#24415c",Ke="#79bd58|lawn",Pe="#d8d0c1|slab",Pn="#565b62|tar",Ut=(i,t=Pe)=>i.box(42,.15,32,0,0,0,t),_h=(i,t,e,n,s="#fff")=>{for(let r=0;r<=t;r++)i.box(.12,.03,4.6,e+r*2.8,.15,n,s)};function $o(i,t){let e=t?qn+"|plaster":"#b9a88b|plaster",n=t?ct:"#7d6c58",s=t?I:"#6f5b48",r=t?"#1a7d82":"#6d5f50",o=t?"#ffffff":"#cfc4ae";Ut(i,Pn);let a=(l,f)=>{let h=u=>8.25-(u+3.9)*.126;for(let u=0;u<Math.floor(l/7);u++){let d=-l/2+4+u*7;u%2?i.box(1.5,.9,1.3,d,h(-1.4)-.1,-1.4,t?"#e8ece9":"#9b978c").cyl(.42,.42,.08,d,h(-1.4)+.8,-1.4,"#50585d",10).box(.3,.3,1.5,d+.9,h(-.6)-.1,-.6,"#b9c0c0"):i.box(1.9,.3,1.5,d,h(1.6)-.1,1.6,t?"#ffffff":"#a79f8e").box(1.6,.08,1.2,d,h(1.6)+.2,1.6,t?"#9fd3e0":"#7d8c90"),i.cyl(.12,.12,.8,d+3,h(-2.6)-.1,-2.6,"#d5dad7",6)}i.box(l+1.5,.22,.5,0,8.2,-4,t?"#fff3cf":"#8a7c66"),t&&i.box(l+1.42,.14,.1,0,6.86,6.16,ft).glow(l+1.2,.1,.1,0,6.42,6.12),i.box(l,6.4,7,0,.15,0,e).box(l+.02,.5,7.04,0,.15,0,n).slab([[-4.2,0],[6,0],[6,.45],[-3.9,1.7],[-4.2,1.7]],l+1.4,0,0,0,r).fixLast(0,6.55,0);for(let u=1;u<l/1.6;u++)i.slab([[-4.1,1.7],[-3.9,1.7],[6.02,.45],[6.02,.57],[-3.9,1.84],[-4.1,1.84]],.12,0,0,0,t?"#23959b":"#7b6c5b").fixLast(-l/2-.7+u*1.6,6.55,0);i.box(l+1.4,.5,.15,0,6.5,6.05,n).box(l,.25,2.2,0,3.35,4.6,"#d9d2c5"),i.rail(l,0,3.6,5.55,n);for(let u=0;u<=f;u++)i.box(.22,6.4,.22,-l/2+.2+u*(l-.4)/f,.15,5.6,n);for(let u of[.15,3.6])for(let d=0;d<f;d++){let p=-l/2+(d+.5)*l/f;i.door(p-.95,u,3.55,s).win(p+.75,u+.95,3.52,1.4,1.2,{frame:o}).box(1,.45,.4,p+.75,u+.25,3.65,"#c3c8c8").lamp(.11,p-.1,u+2.3,3.72)}for(let u=0;u<f;u++)i.at(-l/2+(u+.5)*l/f,0,0,R,d=>d.win(0,1.4,3.52,.9,.8,{frame:o,bar:0}).win(0,4.8,3.52,.9,.8,{frame:o,bar:0}))};i.at(2,0,-10.5,0,()=>a(31,9)),i.at(-15.5,0,0,R/2,()=>a(26,7));for(let l=0;l<9;l++)i.box(1.6,.22,.4,17.4-.02*l,.2+l*.39,-4.2+l*0-l*.42,"#cfc8ba");i.box(1.7,1.9,.8,-7.3,.15,5.2,t?"#2c5d8f":"#5b6d7c").box(1.3,1,.06,-7.3,.9,5.63,"#dcebf2"),_h(i,7,-5,-2.4);let c=t?I:"#6f665b";if(i.box(.5,9.6,.5,12.6,.15,12.5,c).box(.5,9.6,.5,18.4,.15,12.5,c).box(9.4,3.8,.5,15.5,7.5,12.5,t?ft:"#8a7c66").box(7,1.6,.4,15.5,5.6,12.5,t?ct:"#5c5346"),i.brand("STARLITE",8.6,3,t?I:"#8b7d68",t?"#fff3cf":"#ddd2b8",15.5,9.4,12.77,.54).sign(t?"WELCOME":"VACANCY",6.4,1.2,t?ct:"#5c5346","#fff3cf",15.5,6.4,12.72,.44),i.slab([[-1,0],[0,1.6],[1,0],[.4,0],[.4,-1.4],[-.4,-1.4],[-.4,0]].map(([l,f])=>[l,-f]),.4,15.5,13.2,12.5,t?ft:"#8a7c66"),t){for(let l=0;l<13;l++)i.lamp(.16,11.1+l*.733,11.3,12.8).lamp(.16,11.1+l*.733,7.5,12.8);i.box(14,.12,9.5,4.5,.15,9,Ke).box(1.6,.05,9.5,4.5,.27,9,Pe).box(14,.05,1.6,4.5,.27,9,Pe).cyl(1.7,1.7,.3,4.5,.27,9,"#eaddc2",16);for(let l=0;l<7;l++)i.bush(4.5+Math.cos(l*.9)*1,9+Math.sin(l*.9)*1,.5,.5,["#e4586a","#f0b429","#ffffff"][l%3]);for(let[l,f,h]of[[.4,6.6,I],[8.6,11.4,ct],[.4,11.4,ct]])i.table(l,f,.27,fe).parasol(l,f,h,.27);i.at(4.5,0,14,0,l=>l.rail(14,0,.15,0,"#ffffff")),i.palm(-4.5,13,1,.1).palm(12,4.5,.85,.1).palm(19.4,6,.95,.1);for(let l=0;l<6;l++)i.bush(-19.3+l*1.5,14.6,.6,.15,Pt(["#e4586a","#f0b429","#ffffff"]))}else{for(let l=0;l<9;l++)i.cyl(.6+vt(),.6+vt(),.02,vt()*24-6,.15,1+vt()*12,"#474c52",9);i.box(3,1.7,1.8,19,.15,0,"#4d6b52").box(3.1,.2,1.9,19,1.85,0,"#3b5440");for(let l=0;l<5;l++)i.ball(.3+vt()*.3,-18+l*1.7,.4,14.4,"#a3a05c",0);i.box(2,1.4,.1,6.9,.15,9,"#a98560|deck").box(1.4,.5,.8,8.5,.15,9.6,"#a98560|deck")}}function yh(i){Ut(i,Ke);for(let e of[-1,1])i.hedge(16.4,.5,e*12.4,12.6,.15).box(.12,.06,12,e*4,.2,8.6,"#b9ae9b");i.box(8,.06,14,0,.15,9,Pe).box(42,.06,3,0,.15,14.3,Pe),i.box(30,13.4,13,0,.15,-3,"#a9573d|brick").box(30.2,.9,13.2,0,.15,-3,"#d9cfbc");for(let e of[3.7,13.1])i.box(30.5,.4,13.5,0,e,-3,"#f3ead6");i.at(0,0,-3,0,e=>e.grid(30,13,4,3,3.05,{gap:3.6,ww:1.4,wh:1.7,on:"enw"}).grid(30,13,.6,1,3,{gap:3.6,ww:1.5,wh:1.8,on:"enw"}));for(let e of[-11.5,-5.8,5.8,11.5]){i.slab([[1.9,.2],[-1.9,.2],[-1.3,-1.3],[1.3,-1.3]],12.6,0,0,0,"#f3ead6");let n=i.b.pop();n.rotateX(-R/2),n.translate(e,6.8,3.5),i.b.push(n),n.applyMatrix4(i.m);for(let s=0;s<4;s++)i.win(e,.9+s*3.15,4.84,1.9,1.9,{awn:s?0:"#2f5d46"}).box(3.9,.18,1.5,e,.3+s*3.15,4.2,"#c9b897")}for(let e=1;e<4;e++)i.win(-1.7,1+e*3.1,3.52,1.1,1.7).win(1.7,1+e*3.1,3.52,1.1,1.7);i.taper(31,14,3.6,25,8,0,13.5,-3,"#4a5861|slate").box(25.4,.3,8.4,0,17.1,-3,"#f3ead6").box(24.6,.1,7.6,0,17.4,-3,"#8b9297|felt").box(25.5,.55,.35,0,17.4,1.05,"#f3ead6").box(25.5,.55,.35,0,17.4,-7.05,"#f3ead6").box(.35,.55,8.4,12.6,17.4,-3,"#f3ead6").box(.35,.55,8.4,-12.6,17.4,-3,"#f3ead6").loft(-7,17.5,-4.2,"#c9b897").skylights(4,-2.4,17.5,-1.4,2.7).ac(4.6,17.5,-4.6).ac(7.6,17.5,-4.6).pipes(-10.8,17.5,-1.6),i.at(0,0,-3,0,e=>e.dentils(30.4,13.4,12.68,"#f3ead6",1.2).quoins(30,13,1.2,11.6,"#e6d8bd"));for(let e of[-11.5,-5.8,0,5.8,11.5])i.box(2,2.2,3,e,13.9,1.6,"#f3ead6").gable(2.6,3.4,1,e,16.1,1.7,"#4a5861|slate").win(e,14.2,3.12,1.1,1.4);for(let e of[-13,13])i.box(1.5,5,1.5,e,14,-5,"#8f4731|brick").box(1.8,.3,1.8,e,19,-5,"#d9cfbc").cyl(.24,.3,.8,e-.4,19.3,-5,"#c98a5e",8).cyl(.24,.3,.8,e+.4,19.3,-5,"#c98a5e",8);i.door(-.55,.75,3.6,"#2f5d46").door(.55,.75,3.6,"#2f5d46").box(5,.3,3.4,0,.15,5,"#cfc6b4").box(6,.3,.8,0,.15,7,"#cfc6b4").box(5,.45,3.6,0,3.7,5.2,"#f3ead6");for(let e of[-2.2,2.2])i.cyl(.17,.2,3.3,e,.45,6.6,"#ffffff").lamp(.2,e,3,6.95).bush(e*1.7,7,.7,.15,"#e4586a");i.brand("THE LINDEN",4.6,.9,"#2f5d46","#fff3cf",0,4.65,7.04,.1),i.tree(-17,9,1.1,.15).tree(17,9,1,.15).tree(18,-6,1.2,.15).tree(-18.5,-4,1,.15);for(let e=0;e<5;e++)i.bush(-14+e*1.7,11.5,.55,.15,"#ffffff").bush(7+e*1.7,11.5,.55,.15,"#ffffff")}function vh(i){Ut(i);let t=26,e=13,n=15,s=3.1,r=5.4;i.box(35,5,20,0,.15,-4,"#e9e4d8|panel"),i.at(0,0,-4,0,o=>o.roof(35,20,5.1,"#c96a35","#a9c08a|lawn"));for(let o=0;o<4;o++)i.box(3,.7,1.2,14.6,5.6,-11.4+o*4.4,"#d9cfbc").bush(13.8,-11.4+o*4.4,.5,6.3).bush(15.2,-11.4+o*4.4,.55,6.3);for(let o=0;o<5;o++)i.box(3,.7,1.1,-13.6+o*5.2,5.6,4.4,"#d9cfbc").bush(-14.3+o*5.2,4.4,.5,6.3,o%2?"#f0b429":"#ffffff").bush(-12.9+o*5.2,4.4,.5,6.3);i.at(0,0,-5,0,o=>{o.box(t,n*s,e,-2,r,0,"#dfe3e0|panel").box(4.5,n*s+9,e+1.4,t/2+.2,r,0,"#c96a35|panel").glow(.2,n*s+7,.2,t/2+2.3,r+1,e/2+.8).box(30,.5,15,-1,r+n*s+6.5,0,"#ffffff").glow(29.6,.12,14.6,-1,r+n*s+6.36,0).box(.5,6.6,.5,-15,r+n*s,6.8,"#ffffff");for(let a=0;a<8;a++)for(let c=0;c<3;c++)o.box(2.7,.16,3.4,-12.6+a*3.1,r+n*s+7,-4.4+c*4.2,"#2a4d78");o.box(.5,6.6,.5,-15,r+n*s,-6.8,"#ffffff").box(27,3.4,13.6,-2,r+7*s-.1,0,"#2d4a5c").glow(27.1,.12,13.7,-2,r+7*s-.1,0),o.at(-2,0,0,0,a=>{for(let c=0;c<=n;c++)a.box(t+.5,.3,e+.5,0,r+c*s-.1,0,"#ffffff");for(let c of[e/2,-e/2])for(let l=0;l<=9;l++)a.box(.3,n*s,.5,-t/2+l*t/9,r,c,"#ffffff");a.grid(t,e,r,n,s,{gap:t/9,ww:2.3,wh:2,sill:.6,frame:"#7f8f96",on:"snw"}),a.at(0,0,0,0,c=>c.roof(t,e,r+n*s,"#ffffff")),a.ac(-8,r+n*s+.45,-2).ac(-4.5,r+n*s+.45,-2).box(6,2.6,5,4,r+n*s+.4,-2,"#cdd3d1").duct(6,-6.4,r+n*s+.45,3.4).pipes(8.4,r+n*s+.45,3)}),o.at(t/2+.2,0,0,R/2,a=>{for(let c=0;c<n;c++)a.win(0,r+c*s+.7,2.27,1.6,1.8,{frame:"#f3d9c4"})})});for(let o=0;o<9;o++)o!==4&&i.pane(-15+o*3.75,2.6,6.06,3.2,3.6).box(.3,4.6,.5,-16.9+o*3.75,.15,6.1,"#c96a35");i.pane(0,1.7,6.08,3,2.9).box(.12,2.9,.2,0,.25,6.1,"#ffffff").box(3.6,.3,.4,0,3.15,6.1,"#c96a35"),i.box(12,.5,7.4,0,4.2,9.6,"#ffffff").box(12.2,.2,7.6,0,4.7,9.6,"#c96a35");for(let o of[-5,5])i.cyl(.25,.25,4,o,.15,12.4,"#f7f3ea");for(let o=0;o<5;o++)i.lamp(.14,-4+o*2,4.12,11.5);i.box(5,.05,7,0,.15,9.5,"#7c3a2a"),i.brand("HARBOR LIGHT",14,2.4,"#c96a35","#ffffff",-2,r+n*s+2.6,1.9,.3),i.box(14,2.4,.2,-2,r+n*s+1.4,1.75,"#8f4a22").box(.2,1.4,.2,-7,r+n*s+.3,1.6,"#555").box(.2,1.4,.2,3,r+n*s+.3,1.6,"#555");for(let o of[-18,-13.5,-9,9,13.5,18])i.box(2.4,.6,2.4,o,.15,12.8,"#c9c1b0").tree(o,12.8,.75,.6)}function Mh(i){Ut(i,"#eadfc6|sand");let t=18,e=3,n=30,s=9,r=.165;for(let o=0;o<s;o++){let a=(o-(s-1)/2)*r;i.at(Math.sin(a)*n,.15,-22+Math.cos(a)*n*.55+0,a*.55,c=>{let l=Math.abs(o-4)===4,f=t*e+4.6-(Math.abs(o-4)>2?(Math.abs(o-4)-2)*3:0),h=Math.round((f-4.6)/e),u=5.05;c.box(u,f,8,0,0,-5,"#ffffff").pane(0,2.3,-.94,u-.5,3.4).box(u+.1,.5,9.6,0,4.1,-4.4,ct);for(let d=0;d<h;d++){let p=4.6+d*e;c.box(u+.06,.24,2,0,p,-.2,"#f1e6cf").box(.14,e,1.7,-u/2+.1,p,-.2,"#ffffff").box(u-.3,.85,.06,0,p+.24,.72,"#8fd0d6").box(u,.1,.12,0,p+1.08,.72,"#ffffff").pane(.2,p+1.45,-.95,3.4,2.1).box(.08,2.1,.06,.2,p+.4,-.93,"#ffffff"),c.at(0,0,-5,R,m=>m.win(0,p+1,4.02,1.6,1.4)),l&&c.at(0,0,-5,Math.sign(a)*R/2,m=>m.win(0,p+.9,u/2+.02,1.6,1.6))}c.glow(u,.12,.12,0,f-.1,1.12).glow(u,.1,.1,0,4.05,.45).box(u+.1,.7,10.4,0,f,-4.1,ct).box(u-.4,.1,8,0,f+.7,-4.6,"#c9c3b4|felt"),o%2?c.ac(0,f+.8,-5.6):c.pipes(-1,f+.8,-6.4).skylights(1,.6,f+.8,-3.4)})}i.at(0,t*e+5.4,-11,0,o=>o.box(13,3,6,0,0,0,qn).box(15,.4,8,0,3,0,I).box(16,3.4,.3,0,3.8,2,"#8f2a1d").brand("STARLITE",15.6,3.1,I,"#fff3cf",0,5.5,2.17).pane(0,1.5,3.05,11,2.2)),i.box(9,.4,6,0,4.2,0,I).box(9.2,.15,6.2,0,4.6,0,ft);for(let o of[-4,4])i.cyl(.2,.2,4.1,o,.15,2.5,"#ffffff");for(let o of[-7.5,7.5])i.box(.3,3,.3,o,t*e+5.4,-7.5,"#ffffff");i.glow(9.3,.12,6.3,0,4.1,0);for(let o=-4;o<=4;o++)i.at(o*1.05,4.7,2.8,0,a=>a.box(.7,3.4-Math.abs(o)*.5,.3,0,0,0,o%2?ft:qn));i.water(13,5.5,-11,.15,7.5).cyl(3.6,3.6,.35,6,.15,8,"#f3ead6",26).cyl(3.1,3.1,.06,6,.49,8,"#35bcd8",26).cyl(1,1.2,.4,6,.4,8,"#f3ead6",14);for(let o=0;o<6;o++)i.lounger(-17+o*2.2,12.7,.15);for(let o of[-15.9,-11.5,-7.1])i.parasol(o,13.6,Pt([I,ct]),.15);i.at(14.5,.15,9,0,o=>{o.cyl(2.6,2.6,1.1,0,0,0,"#a98560|deck",14).cyl(2.8,2.8,.12,0,1.1,0,"#f3ead6",14);for(let a=0;a<5;a++)o.cyl(.09,.09,2.8,2.4*Math.cos(a*1.257),0,2.4*Math.sin(a*1.257),"#7a5636",6);o.add(new jn(3.6,1.9,12),0,3.6,0,"#c9a45c",.7),o.lamp(.2,0,2.6,0)});for(let[o,a,c]of[[-19.5,5,1.05],[-19.5,12,.9],[-2,13,1],[1.5,4.8,.8],[10.5,13.5,.9],[19,13,1.05],[19.5,4,.9]])i.palm(o,a,c,.15);for(let o=0;o<9;o++)i.bush(-18+o*1.6,3.6,.55,.15,Pt(["#e4586a","#f0b429"]))}function Sh(i){Ut(i);let t="#ecd9b2|stone",e="#fff7e6",n="#4f9187|seam",s="#e9b949",r=(o,a,c,l,f)=>i.at(o,0,a,0,h=>{let u=f*3.4+1.6;h.box(c,u,l,0,.15,0,t).box(c+.4,1.7,l+.4,0,.15,0,"#cdb88d").box(c+.6,.4,l+.6,0,4.9,0,e).box(c+.5,.3,l+.5,0,u-3.6,0,e).box(c+1.1,.6,l+1.1,0,u,0,e),h.grid(c,l,1.7,f,3.4,{gap:2.7,ww:1.15,wh:2,sill:.8,frame:e}),h.sides(c,l,(d,p,m)=>{let x=Math.round(m*1.2);for(let y=0;y<x;y++)d.box(.32,.35,.35,-m/2+(y+.5)*m/x,u-.35,p+.32,e);for(let y of[-m/2+.3,m/2-.3])for(let w=0;w<f*2;w++)d.box(w%2?.7:1.1,.9,.1,y,1.9+w*1.7,p+.03,e)},"se"),h.taper(c+.8,l+.8,4.2,c-2.8,l-2.8,0,u+.6,0,n).box(c-2.4,.3,l-2.4,0,u+4.8,0,e).box(c-3.2,.08,l-3.2,0,u+5.1,0,"#8f979a|felt").skylights(Math.floor((c-6)/3),-(Math.floor((c-6)/3)-1)*1.5,u+5.15,0,3).glow(c-1.4,.12,.12,0,u+.62,l/2+.5),h.sides(c-2.6,l-2.6,(d,p,m)=>d.rail(m,0,u+5,p,s),"se"),h.sides(c,l,(d,p,m)=>{let x=Math.max(1,Math.floor(m/3.4));for(let y=0;y<x;y++){let w=(y-(x-1)/2)*3.4;d.box(1.6,2.2,1.8,w,u+.7,p-.8,e).arch(w,u+1,p+.12,.9,1.1,e).add(new Yt(.95,.95,2,12,1,!1,-R/2,R).rotateX(-R/2),w,u+2.75,p-.75,n)}},"se")});r(0,-9,38,11.5,9),r(-14,1,9.5,12,7),r(14,1,9.5,12,7);for(let o of[-18.6,18.6,-9.4,9.4])i.at(o,0,6.8,0,a=>{a.cyl(1.9,1.9,28.5,0,.15,0,t,16).cyl(2.1,2.1,1.7,0,.15,0,"#cdb88d",16).cyl(2.2,2.2,.5,0,28.5,0,e,16).cyl(2.05,2.05,.3,0,4.9,0,e,16).cone(2.45,5.6,0,28.5+.5,0,n).finial(0,28.5+5.9,0,1.1);for(let l=0;l<8;l++)for(let f of[0,R/2])a.at(0,0,0,f,h=>h.win(0,2.5+l*3.3,1.88,.9,1.9,{frame:e,bar:0}))});i.at(0,0,-5.5,0,o=>{o.box(12,37,9,0,.15,0,t).box(13,.7,10,0,37,0,e).box(12.8,.5,9.8,0,31,0,e);for(let c of[-5.6,-2,2,5.6])o.cyl(.38,.42,24,c,6,4.8,e,10).box(1.1,.5,1,c,30,4.8,e);for(let c=1;c<9;c++)for(let l of[-3.8,0,3.8])o.win(l,c*3.3+1.9,4.54,1.4,2,{frame:e});for(let c of[-3.8,0,3.8])o.arch(c,37-4.8,4.56,1.8,2.2,e);o.at(0,0,0,R/2,c=>{for(let l of[-2.2,2.2])c.arch(l,37-4.8,6.06,1.8,2.2,e);c.win(0,34,6.02,.1,.1,{bar:0})});for(let c of[-5.7,5.7])for(let l of[-4.2,4.2])o.finial(c,37+.7,l,1.3);o.cyl(4.6,4.9,3.6,0,37+.7,0,e,20);for(let c=0;c<14;c++){let l=c*R/7;o.cyl(.24,.24,3.2,5*Math.cos(l),37+.7,5*Math.sin(l),t,8),o.at(0,0,0,l,f=>f.pane(0,37+2.4,4.96,.9,2))}o.cyl(5.4,5.4,.4,0,41,0,e,24).glow(.1,.1,.1,0,41,0).dome(5.1,0,37+4.4,0,n);for(let c=0;c<8;c++)o.at(0,37+4.4,0,c*R/4,l=>l.add(new ve(5.12,.1,5,12,R/2),0,0,0,s));o.cyl(1,1.2,2.2,0,37+9.3,0,e).dome(1.15,0,37+11.5,0,s).cyl(.06,.06,4.5,0,37+12.4,0,"#ffffff",6).box(2.6,1.4,.06,1.35,37+15.3,0,I)}),i.box(18,.5,5.4,0,.15,2.4,e).box(16,.35,6.6,0,.15,2.6,"#e2d6bd");for(let o=0;o<4;o++)i.box(9+o*.9,.28,.7,0,.15,5.4+o*.6,"#efe6d3").box(9+o*.3,.28*(3-o),.7,0,.15,5.4+o*.6,"#e2d6bd");for(let o of[-7,-4.6,-2.3,2.3,4.6,7])i.cyl(.4,.47,5.6,o,.6,4.4,e,14).box(1.1,.35,1.1,o,6.1,4.4,e).box(1.1,.3,1.1,o,.6,4.4,e);i.box(16.6,1.1,6,0,6.4,1.9,e).slab([[-8.6,0],[8.6,0],[0,2.7]],6.2,0,7.5,1.9,"#e2d6bd").ball(.7,0,8.6,5.1,s,1);for(let o of[-4.4,0,4.4])i.arch(o,.7,-.9,2.4,3,s);i.lamp(.4,0,5.4,3.2).lamp(.25,-3.4,5.4,3.2).lamp(.25,3.4,5.4,3.2);for(let o of[-8.6,0,8.6])i.finial(o,o?7.5:10.1,4.6,1);i.brand("PALM COURT",9,.95,"#4a2338","#f3d58c",0,6.95,4.93).box(3.6,.05,8.6,0,.16,11.4,"#8c2f3c");for(let o of[-12,12]){i.box(15,.08,5.6,o,.15,12,Ke).hedge(15,.5,o,9.4,.2).hedge(15,.5,o,14.7,.2).cyl(2.1,2.3,.6,o,.2,12,e,20).cyl(1.8,1.8,.05,o,.76,12,"#4fb9d3",20).cyl(.2,.35,1.3,o,.7,12,e).cyl(.9,.2,.35,o,1.9,12,e,14).finial(o,2.2,12,.7);for(let a of[-5,5])i.topiary(o+a,12,1,.2);for(let a=0;a<4;a++)i.bush(o-3.6+a*.5,10.6+a%2*.7,.35,.2,"#e4586a").bush(o+2.2+a*.5,12.9+a%2*.5,.35,.2,"#ffffff")}for(let o of[9.5,14.5])for(let a of[-2.9,2.9])i.cyl(.1,.18,3,a,.15,o,"#2c363d",8).lamp(.32,a,3.4,o)}function wh(i){Ut(i,Ke);let t="#a4553f|brick",e="#f7efdd",n="#4d5a66|slate",s="#e6dcc4|gravel";i.cyl(9,9,.06,0,.15,9,s,30).box(7,.06,8,0,.15,12,s);let r=(o,a,c,l,f,h)=>i.at(o,0,a,0,u=>{let d=f*3.6+1.2;u.box(c,d,l,0,.15,0,t).box(c+.3,1.2,l+.3,0,.15,0,"#d9cfbc").box(c+.4,.3,l+.4,0,4.7,0,e).box(c+1.2,.6,l+1.2,0,d,0,e),u.grid(c,l,1.3,f,3.6,{gap:3.1,ww:1.4,wh:2.1,sill:.75,frame:e}),u.sides(c,l,(p,m,x)=>{for(let y of[-1,1])for(let w=0;w<f*2;w++)p.box(w%2?.8:1.2,1.1,.12,y*(x/2-.5),1.5+w*1.75,m+.03,e)},"se"),u.hip(c+1.2,l+1.2,5,h,0,d+.6,0,n).dentils(c+.5,l+.5,d-.42,e,1.2),c>l?u.ridge(h+.5,0,d+5.45,0,"#3f4a55"):u.ridge(h+.5,0,d+5.45,0,"#3f4a55","z"),u.sides(c,l,(p,m,x)=>{let y=Math.floor(x/5);for(let w=0;w<y;w++){let b=(w-(y-1)/2)*5;p.box(1.7,1.8,2.2,b,d+.8,m-1.5,e).gable(2.3,2.6,1,b,d+2.6,m-1.5,n).win(b,d+1.1,m-.37,1,1.2,{frame:e})}},"se")});r(0,-7,27,11,3,15),r(-14.5,-3.5,9,15,3,6),r(14.5,-3.5,9,15,3,6);for(let[o,a]of[[-11,-9],[-6,-10.5],[6,-10.5],[11,-9],[-14.5,-7],[14.5,-7]])i.box(2.2,6.6,1.3,o,12.6,a,"#8f4633|brick").box(2.5,.35,1.6,o,19.2,a,e).cyl(.25,.3,.8,o-.5,19.5,a,"#c98a5e",8).cyl(.25,.3,.8,o+.5,19.5,a,"#c98a5e",8);i.box(11,1,4,0,.15,.3,e);for(let o=0;o<3;o++)i.box(10,.3*(3-o),.6,0,.15,2.5+o*.55,"#e2d6bd");for(let o of[-4.4,-1.6,1.6,4.4])i.cyl(.42,.5,8.2,o,1.1,1.6,"#ffffff",14).box(1.2,.35,1.2,o,9.3,1.6,"#ffffff");i.box(11,1.1,4,0,9.6,.3,"#ffffff").slab([[-5.9,0],[5.9,0],[0,2.8]],4.4,0,10.7,.3,"#ffffff").cyl(.8,.8,.1,0,11.6,2.5,"#ffffff"),i.arch(0,1.2,-1.42,2,2.6,"#2f5d46").lamp(.35,0,8.4,1),i.brand("FOXGLOVE",7.5,.8,"#2f4a3c","#f3d58c",0,10.15,2.33);for(let o=0;o<26;o++)i.ball(.45+vt()*.35,-18.6+vt()*2.4,.8+o*.32,4.05,Pt(["#3f7a45","#4f9a4a","#5f8f4a"]),1);i.cyl(3,3.2,.7,0,.2,9.4,e,24).cyl(2.6,2.6,.06,0,.85,9.4,"#4fb9d3",24).cyl(.3,.5,1.6,0,.8,9.4,e).cyl(1.3,.3,.4,0,2.3,9.4,e,16).finial(0,2.7,9.4);for(let o of[-1,1]){i.hedge(9,.8,o*15.5,14.5,.15).hedge(.8,7,o*11,11,.15).hedge(6,.6,o*15.5,9.2,.15);for(let a of[7,12])i.topiary(o*9.5,a,.9,.15);for(let a=0;a<6;a++)i.bush(o*(13+a),11.8,.45,.15,Pt(["#e4586a","#ffffff","#f0b429"]));i.tree(o*19.3,7,1,.15)}i.at(-6.4,.2,9.6,-R/2,o=>ee(o,"#1f3a34"))}function Eh(i){Ut(i,Ke);let t="#e9e2d2|stone",e="#ffffff",n="#625c66|slate";i.box(18,.06,9,0,.15,11.5,"#e6dcc4|gravel");let s=(o,a,c,l,f=7)=>i.at(o,0,a,0,h=>{h.cyl(c,c,l,0,.15,0,t,18).cyl(c+.35,c,.9,0,l-.7,0,e,18).cone(c+.7,f,0,l+.2,0,n,18).finial(0,l+f-.1,0,1.2);for(let u=0;u<Math.floor(l/3.6);u++)for(let d of[0,R/2])h.at(0,0,0,d,p=>p.arch(0,1.4+u*3.6,c+.01,.9,1.4,e))}),r=(o,a,c,l,f,h)=>i.at(o,0,a,0,u=>{let d=f*3.6+.6;if(u.box(c,d,l,0,.15,0,t).box(c+.3,1,l+.3,0,.15,0,"#c9c0ac").box(c+.9,.5,l+.9,0,d,0,e).hip(c+.9,l+.9,h,c*.5,0,d+.5,0,n).dentils(c+.4,l+.4,d-.42,e,1.3),c>l){u.ridge(c*.5+.3,0,d+h+.35,0,"#514b55");for(let p=0;p<=c*.5;p+=1.6)u.cyl(.03,.1,.9,p-c*.25,d+h+.65,0,"#e9b949",5)}u.sides(c,l,(p,m,x)=>{let y=Math.floor(x/2.9);for(let w=0;w<y;w++)for(let b=0;b<f;b++)p.arch((w-(y-1)/2)*2.9,1.4+b*3.6,m+.02,1.2,1.5,e);for(let w=1;w<y;w+=2)p.box(1.7,2.6,2,(w-(y-1)/2)*2.9,d+.5,m-.9,t).cone(1.5,2.6,(w-(y-1)/2)*2.9,d+3.1,m-.9,n,4).arch((w-(y-1)/2)*2.9,d+.9,m+.12,.8,1,e)},"senw")});r(0,-8,32,11,5,8),r(0,-4.5,11,13,6,9),s(-16.5,-2.5,3,24,9),s(16.5,-2.5,3,24,9),s(-5.7,2.2,1.7,26,7),s(5.7,2.2,1.7,26,7),s(16.5,-13,2.4,28,8),s(-16.5,-13,2.4,28,8),s(0,-11,3,37,11),i.arch(0,.8,2.06,2.6,3,"#7a5230").box(8,.5,3.4,0,.15,3.6,e).box(7,.25,1,0,.15,5.7,"#e2d6bd").brand("SWAN HOUSE",5,.7,"#2a3c58","#f3d58c",0,5.7,2.2);for(let o of[-3.4,3.4])i.lamp(.28,o,3.4,2.7);i.flag(0,48,-11,"#2c5d8f",4);for(let o of[-1,1]){i.box(10,.3,6,o*15,.15,10.8,"#efe6d3").box(9.2,.05,5.2,o*15,.43,10.8,"#4fb9d3"),i.hedge(11,.6,o*15,15,.15).hedge(11,.6,o*15,6.9,.15),i.cypress(o*8.8,7,.9,.15).cypress(o*8.8,14.5,.9,.15).cypress(o*20.2,3,1,.15);for(let a=0;a<5;a++)i.bush(o*(4.5+a*.75),6.8,.4,.15,"#a86bc8")}i.cyl(1.4,1.6,.5,0,.2,11,e,18).ball(1,0,1.6,11,"#e4586a",1)}function Ah(i){Ut(i,"#e4e6e4|slab");let t=23,e=3,n=t*e+8,s="#f4f7f7";i.box(38,7,18,0,.15,-5,"#2d4a5c");for(let o=0;o<12;o++)i.pane(-17.2+o*3.13,3.6,4.06,2.8,5.8);i.box(40,.7,20,0,7.1,-5,s).box(38.6,.1,18.6,0,7.8,-5,"#8cc66b|lawn").glow(40.1,.14,.1,0,7.05,5.02);for(let o=0;o<9;o++)i.bush(-18+o*1.1,3.4,.45,7.9,o%3?"":"#ffffff").bush(9.4+o*1.1,3.4,.45,7.9,o%3?"":"#ffffff");i.box(3,.06,7.6,0,7.9,.2,"#e6e4dc|slab").box(8,.06,2,0,7.9,2.6,"#e6e4dc|slab").lounger(-2.6,1.8,7.95).lounger(2.6,1.8,7.95);for(let o of[-1,1])i.at(o*11.5,0,-5,0,a=>{a.box(12,n-7,12,0,7.8,0,"#4b7c98"),a.sides(12,12,(c,l,f)=>{for(let h=0;h<t;h++){let u=7.9+h*e,d=Math.sin(h*.55+(o>0?1.6:0))*.8;c.box(f+1.2,.28,1.5+d,0,u,l+.1,s);for(let p=0;p<5;p++)c.pane((p-2)*f/5,u+1.65,l+.05,f/5-.16,2.5)}});for(let[c,l]of[[-6,6],[6,6],[6,-6]])a.box(.6,n-7,.6,c,7.8,l,s)});i.at(0,n+.8,-5,0,o=>{o.box(41,2.2,13.5,0,0,0,s).box(41.6,.3,14.1,0,2.2,0,"#c89a62|deck").glow(41.2,.16,13.7,0,-.12,0).box(24,.5,4,-3,2.5,3.8,"#f3ead6").box(23,.06,3.2,-3,2.96,4,"#35bcd8").box(8,3.2,6,14,2.5,-2.4,"#2d4a5c").box(10,.4,8,14,5.7,-2,s).pane(14,4.1,.64,7,2.6),o.sides(41,13.5,(a,c,l)=>a.box(l,.9,.06,0,2.5,c-.1,"#a9d9e0"),"se");for(let a=0;a<6;a++)o.palm(-18+a*4.6,-2.8,.6,2.5);for(let a=0;a<7;a++)o.lounger(-13+a*3.2,.6,2.5);for(let a of[-11.4,-5,1.4])o.parasol(a,.2,"#2d4a5c",2.5)});for(let o of[27,47])i.box(12,3,5,0,o,-5,"#9cc7d8").box(12,.3,5.6,0,o-.3,-5,s).box(12,.3,5.6,0,o+3,-5,s).pane(0,o+1.5,-2.46,11.6,2.5);i.at(17.6,0,0,R/2,o=>0),i.brand("QUILL",7,2.4,"#1c3140","#ffffff",11.5,n-2.2,2.5),i.slab([[-9,0],[9,0],[7,.5],[-7,.5]],8,0,4.4,9,s).glow(13,.08,6,0,4.32,9).cyl(.3,.3,4.3,-6,.15,11.5,s).cyl(.3,.3,4.3,6,.15,11.5,s);for(let o of[-1,1]){i.box(10,.3,5,o*14.5,.15,11,"#c5ccca").box(9.6,.05,4.6,o*14.5,.43,11,"#4fb4cc");for(let a=0;a<4;a++)i.cyl(.07,.12,1.4,o*(11.5+a*2),.45,11,"#d6f2f7",6);for(let a of[10.5,14.5,18.5])i.tree(o*a,14.9,.65,.15)}}function Th(i){Ut(i,"#dfe2df|slab");let t="#ffffff",e="#b27a45";i.box(24,5,15,0,.15,-5,"#33424b");for(let s=0;s<8;s++)i.pane(-10.4+s*2.97,2.7,2.56,2.7,4.2);i.at(0,0,-5,R/2,s=>{for(let r=0;r<5;r++)s.pane(-5.8+r*2.9,2.7,12.05,2.6,4.2)}),[[-2,-5,32,17,2],[3,-6.5,27,15,3],[-4,-5,25,16,2],[2,-6.5,26,14,3],[-2,-6,19,13,2]].reduce((s,[r,o,a,c,l],f)=>{let h=l*3.4+.9;return i.at(r,0,o,0,u=>{u.box(a,.5,c,0,s,0,t).box(a,.5,c,0,s+h-.5,0,t).box(.5,h,c,-a/2+.25,s,0,t).box(.5,h,c,a/2-.25,s,0,t).box(a-1,h-1,c-2.6,0,s+.5,0,f%2?e+"|deck":"#d9dedd|panel").glow(a-1,.1,.1,0,s+h-.62,c/2-.3);for(let p=0;p<l;p++){let m=Math.floor((a-1.4)/3.3),x=s+.5+p*3.4;p&&u.box(a-1,.25,c-.4,0,x,0,t);for(let[y,w]of[[0,1],[R,1]])u.at(0,0,0,y,b=>{for(let S=0;S<m;S++){let T=(S-(m-1)/2)*3.3;b.pane(T,x+1.6,c/2-1.24,2.7,2.6).box(.12,3,1.1,T+1.65,x,c/2-.7,e)}b.box(a-1,.8,.05,0,x+.25,c/2-.15,"#a9d9e0")});u.sides(a,c,(y,w,b)=>{for(let S of[-b/4,b/4])y.box(3.2,2.2,.1,S,x+.6,w,e).pane(S,x+1.7,w+.07,2.9,1.9)},"ew")}for(let p=0;p<7;p++)u.bush(-a/2+1.4+p*.8,c/2-1.1,.5,s+h,Pt(["#ffffff","#f0b429",""])).bush(a/2-1.2,c/2-1.6-p*.9,.5,s+h);f<4&&u.tree(a/2-1.8,c/2-2,.5,s+h);let d=[-12.3,8.6,-9.8,8.4][f];u.box(a-1,.07,c-1,0,s+h,0,"#c99a66|deck"),d&&(u.parasol(d,-1.6,Pt([e,"#33424b"]),s+h).lounger(d-1.6,-.4,s+h).lounger(d+1.4,-.4,s+h),a>25&&u.lounger(d-1.6,-4.4,s+h).lounger(d+1.4,-4.4,s+h))}),s+h},5.1);let n=5.1+12*3.4+4.5;i.box(8,3,7,-2,n,-7.5,"#33424b").box(11,.35,9,-2,n+3,-7,e+"|deck").water(6,3,0,n,-2.4).brand("JUNIPER",5.4,1.7,"#33424b","#ffffff",-2,n+1.55,-3.95),i.box(9,.4,6,0,4,5.6,e+"|deck").glow(8,.06,5,0,3.94,5.6).box(.3,3.9,.3,-4,.15,8,t).box(.3,3.9,.3,4,.15,8,t);for(let s=0;s<4;s++)i.box(6,.06,1.2,0,.15,9.5+s*1.6,"#ffffff");i.box(12,.3,4.6,-13,.15,11,"#b9c2c0").box(11.4,.05,4,-13,.43,11,"#4fb4cc").hedge(12,1,13,9,.15).hedge(12,1,13,11.2,.15).hedge(12,1,13,13.4,.15);for(let s of[-19,-7,6.6,19.6])i.tree(s,14.3,.8,.15);i.ball(1.1,-13,1.4,11,"#cfd6d8",2).ball(.7,-12.4,2.8,11,"#cfd6d8",2)}function Ch(i){Ut(i,"#cfc8bb|slab");let t="#e6d6b4|stone",e="#fff6e0",n="#e0a83a",s="#23414a";i.box(38,1.2,25,0,.15,-3,s).box(37,10.5,24,0,.15,-3,t).box(37.8,.6,24.8,0,10.6,-3,n).box(37,.12,24,0,11.2,-3,"#a89d86|felt");for(let o=0;o<7;o++)for(let a of[-1,1])i.box(1.7,.7,1.2,a*16.2,11.3,-12+o*3.2,"#4f9a4a");for(let o=0;o<9;o++)i.box(2.2,.7,1.1,-13+o*3.25,11.3,7.6,o%2?"#5fae52":"#4f9a4a");i.at(0,0,-3,0,o=>o.sides(37,24,(a,c,l)=>{let f=Math.floor(l/4);for(let h=0;h<f;h++){let u=(h-(f-1)/2)*4;a.pane(u,3.7,c+.07,2.6,4.4).box(2.9,.3,.3,u,6,c+.1,n).box(.16,4.4,.16,u,1.5,c+.05,n).pane(u,8.6,c+.07,2,2.2),a.box(.6,10.6,.5,u+2,.15,c+.1,e)}}));let r=(o,a,c,l)=>i.at(0,0,-4,0,f=>{let h=l*3.2+1.4;return f.box(o,h,a,0,c,0,t),f.sides(o,a,(u,d,p)=>{let m=Math.floor((p-1)/2.7),x=(p-1)/m;for(let y=0;y<=m;y++){let w=-p/2+.5+y*x;if(u.box(.55,h+1+(y%2?0:.7),.55,w,c,d+.15,e),y<m)for(let b=0;b<l;b++)u.box(x-.5,.9,.12,w+x/2,c+.3+b*3.2,d+.03,s).lite(w+x/2,c+1.4+b*3.2,d+.03,1.25,1.75,n)}u.glow(p-1,.14,.14,0,c+.1,d+.6)}),f.box(o+.3,.45,a+.3,0,c+h,0,n).box(o-.3,.1,a-.3,0,c+h+.45,0,"#a89d86|felt"),h});r(28,18,11.2,9),r(21,14,41.4,7),r(14,10.5,65.2,4),i.at(0,79.9,-4,0,o=>{for(let a=0;a<5;a++){let c=11-a*2,l=8.6-a*1.5;(a%2?o.box(c,2.4,l,0,a*2.4,0,s):o.glow(c,2.4,l,0,a*2.4,0)).box(c+.4,.25,l+.4,0,a*2.4+2.2,0,n).glow(c+.5,.16,l+.5,0,a*2.4+2.05,0),o.sides(c,l,(f,h,u)=>{for(let d=0;d<3&&u>2;d++)f.add(new jn(.4,1.7,3),(d-1)*u/3.4,a*2.4+1.2,h+.02,n)})}o.cyl(.5,1.1,5,0,12,0,n,10).cyl(.12,.4,9,0,17,0,"#f3ead6",8).ball(.45,0,17.4,0,n,1).lamp(.35,0,26.2,0)});for(let[o,a,c]of[[42.8,11.6,5.8],[66.6,8.4,3.6]])for(let l of[-1,1])i.at(l*a,o-.6,c-2,0,f=>f.box(1.4,2.6,1.4,0,0,0,e).cone(.95,1.8,0,2.6,0,n,4));i.box(15,1.7,6,0,5.6,11.4,s).box(15.3,.3,6.3,0,5.4,11.4,n).box(15.3,.3,6.3,0,7.2,11.4,n).glow(14,.08,5,0,5.34,11.4);for(let o=0;o<17;o++)i.lamp(.15,-7.2+o*.9,5.8,14.55).lamp(.15,-7.2+o*.9,7.1,14.55);i.brand("THE ELLERY",12,1.1,s,"#ffdf95",0,6.45,14.47);for(let o=-3;o<=3;o++)i.box(.5,4.6-Math.abs(o)*.9,.4,o*.9,7.5,11,n);i.brand("ELLERY",2.3,15,"#8c2f3c","#ffdf95",20.1,20.4,7.2,.5).box(2.7,15.6,.4,20.1,12.6,6.95,n).box(1.6,.4,.4,18.7,14,6.9,s).box(1.6,.4,.4,18.7,26,6.9,s),i.box(4.4,.05,6.6,0,.16,12.6,"#8c2f3c");for(let o of[-17,-12,12,17])i.box(1.5,.8,1.5,o,.15,13,s).ball(.95,o,1.8,13,"#3f8a4d",2);i.at(-9,.15,14.6,0,o=>ee(o,"#1c2328"));for(let o of[-5.5,5.5])i.flag(o,7.5,13.6,"#8c2f3c",3.4)}function Rh(i){Ut(i,"#cfc8bb|slab");let t="#9c4a38|brick",e="#f3e6cd",n="#26343c",s=9,r=6+s*3.2,o=(l,f)=>{};i.box(28,r,20,-5,.15,-5,t).box(8,r,13,13,.15,-8.5,t).cyl(7,7,r,9,.15,-2,t,28),i.box(28.4,5.4,20.4,-5,.15,-5,e).box(8.2,5.4,13.2,13.1,.15,-8.5,e).cyl(7.2,7.2,5.4,9,.15,-2,e,28);let a=(l,f,h,u,d)=>i.at(l,0,f,h,p=>{for(let m=0;m<u;m++){let x=(m-(u-1)/2)*d;for(let y=0;y<s;y++)p.win(x,6.9+y*3.2,.03,1.4,1.9,{frame:e}),y%3===1&&p.box(2.3,.16,1.1,x,6.6+y*3.2,.5,"#2c363d").rail(2.2,x,6.7+y*3.2,1,"#2c363d")}});a(-6.5,5,0,7,3.4),a(17,-9.4,R/2,4,3),a(-5,-15,R,7,3.6),a(-19,-5,-R/2,5,3.6),i.at(9,0,-2,0,l=>{for(let f of[.3,.79,1.27])l.at(0,0,0,f,h=>{for(let u=0;u<s;u++)h.win(0,6.9+u*3.2,7,1.7,1.9,{frame:e})})});let c=(l,f,h,u)=>i.box(28+h*2,f,20+h*2,-5,l,-5,u).box(8+h*2,f,13+h*2,13,l,-8.5,u).cyl(7+h,7+h,f,9,l,-2,u,28);c(5.6,.5,.5,e),c(r-3.5,.35,.35,e),c(r,.9,.9,e),c(r+.9,.5,.6,"#7d828a|felt"),i.store(6,-14.5,.15,5.3,"#8c2f3c","#f3d58c",2.6).store(6,-7.4,.15,5.3,"#8c2f3c","#f3d58c",2.6).store(5,-.4,.15,5.3,"#8c2f3c","#f3d58c",2.6),i.at(17.2,0,-9,R/2,l=>l.store(8,0,.15,.1,"#8c2f3c","#f3d58c",2.6)),i.at(9,0,-2,R/4,l=>{l.arch(0,.3,7.24,2.6,2.5,"#d9a441").box(6,.5,4,0,4.6,8.6,n).box(6.2,.15,4.2,0,5.1,8.6,"#d9a441").glow(5,.06,3,0,4.55,8.6);for(let f=0;f<8;f++)l.lamp(.13,-2.6+f*.75,4.8,10.7);l.box(3,.05,5,0,.16,9.4,"#8c2f3c"),l.box(2.8,17.4,.5,0,11,7.9,n).brand("MARLOW",2.4,16.8,n,"#ffcf70",0,19.7,8.18);for(let f=0;f<14;f++)l.lamp(.13,-1.35,11.4+f*1.26,8.2).lamp(.13,1.35,11.4+f*1.26,8.2)}),i.at(-7,r+1.3,1.5,0,l=>{for(let f of[-7,-2.4,2.4,7])l.box(.2,3,.2,f,0,0,n).slab([[0,0],[.15,0],[2,3],[1.85,3]],.12,0,0,0,n).spin(f,0,-1);l.box(16,.2,.2,0,2.8,0,n).brand("THE MARLOW",16,3,"#8c2f3c","#ffdf95",0,4.6,.15,.3)}),i.cyl(2.2,2.2,3.6,-14,r+3.2,-9,"#a98560|deck",16).cone(2.5,1.7,-14,r+6.8,-9,"#6f5a44").ac(0,r+1.4,-9).ac(-4,r+1.4,-10).box(6,3,4,12,r+1.4,-12,"#b7a68a").box(6.3,.25,4.3,12,r+4.4,-12,"#8b8f90").box(1.1,2.1,.1,11,r+1.4,-9.96,"#5b6b74").skylights(4,-6,r+1.4,-5.4,2.8).duct(7,3.4,r+1.4,-12.6).pipes(7,r+1.4,-3).pipes(-8.8,r+1.4,-12.4,4),c(r-.42,.42,.55,"#e0cfb0");for(let l of[-1.4,1.4])for(let f of[-1.4,1.4])i.box(.25,2,.25,-14+l,r+1.3,-9+f,"#6f4428");for(let l of[-17,-11,-4])i.box(2,.12,2,l,.15,12.5,"#8a6a48").tree(l,12.5,.9,.2);i.table(-14,9,.15,"#8c2f3c").table(-9,9.2,.15,"#8c2f3c").parasol(-14,9,"#8c2f3c",.15),i.box(2,.12,2,18.5,.15,5,"#8a6a48").tree(18.5,5,.8,.2),i.at(6,.15,13.6,0,l=>{ee(l,"#f0b51f"),l.box(.35,.25,.9,-.2,1.62,0,"#ffffff")})}function Ih(i){Ut(i,"#eadcc0|slab");let t="#f2c99a|plaster",e="#fff4e0",n="#c05f38|tile",s="#a84f2d",r=(o,a,c,l,f)=>i.at(o,0,a,0,h=>{let u=5+(f-1)*3.5;h.box(c,u,l,0,.15,0,t).box(c+.3,.4,l+.3,0,4.9,0,e).box(c+1.8,.3,l+1.8,0,u,0,e).hip(c+2,l+2,2.6,Math.abs(c-l)*.8+1,0,u+.3,0,n).dentils(c+.4,l+.4,u-.42,e,1.3);let d=Math.abs(c-l)*.8+1.2;c>l?h.ridge(d,0,u+2.75,0,s):h.ridge(d,0,u+2.75,0,s,"z");for(let p of[-1,1]){let[m,x]=c>l?[p*c*.22,-l*.22]:[-c*.2,p*l*.2];h.box(1,2.2,1,m,u+1,x,t).box(1.3,.25,1.3,m,u+3.2,x,e).box(.9,.4,.9,m,u+3.45,x,s)}h.sides(c,l,(p,m,x)=>{let y=Math.max(1,Math.floor(x/3.2));for(let w=0;w<y;w++){let b=(w-(y-1)/2)*3.2;p.arch(b,.5,m+.02,1.9,2.4,e);for(let S=1;S<f;S++)p.arch(b,2.4+S*3.5,m+.02,1.1,1.4,e).box(.45,1.8,.12,b-.95,2.4+S*3.5,m+.05,ct).box(.45,1.8,.12,b+.95,2.4+S*3.5,m+.05,ct),S===1&&p.box(2.2,.16,.9,b,5.6,m+.45,e).rail(2.1,b,5.75,m+.85,"#5c4632")}})});r(0,-10,38,9,5),r(-15.5,1.5,8,15,4),r(15.5,1.5,8,15,4),i.at(-9,0,-9,0,o=>{o.box(6,31,6,0,.15,0,t).box(6.8,.5,6.8,0,23,0,e).box(7,.6,7,0,30.6,0,e).hip(7.6,7.61,3.4,.2,0,31.2,0,n).finial(0,34.4,0,1.3),o.sides(6,6,(a,c)=>{for(let l of[-1.4,1.4])a.arch(l,24.4,c+.02,1.5,3,e);a.cyl(.01,.01,.01,0,20,c,e).add(new Yt(1.3,1.3,.16,20).rotateX(R/2),0,20.2,c+.05,e).box(.12,.9,.1,0,20.2,c+.16,"#3a2a22").box(.7,.12,.1,.3,20.15,c+.16,"#3a2a22")}),o.lamp(.5,0,28,0)}),i.at(6,0,-8,0,o=>{o.box(9,21.6,9,0,.15,0,t).box(9.8,.6,9.8,0,21.4,0,e).cyl(3.9,4.1,2,0,22,0,e,20).dome(4,0,24,0,"#2f8f96|slate").finial(0,27.8,0,1.6);for(let a of[-2.6,0,2.6])o.arch(a,16.6,4.52,1.5,2.6,e)}),i.box(22,.4,3.4,0,5.2,-3.4,e).hip(23,4.4,1.2,18,0,5.6,-3.4,n).ridge(18.2,0,6.65,-3.4,s);for(let o=0;o<7;o++)i.cyl(.28,.34,4.8,-10.5+o*3.5,.15,-1.9,e,10);i.brand("SANDPIPER",8,1,ct,"#fff3cf",0,5.55,-.95,.1),i.water(10,6.4,0,.15,4.6).cyl(1.3,1.5,.5,0,.5,4.6,e,16).cyl(.2,.3,1.3,0,.9,4.6,e).cyl(.8,.2,.3,0,2.1,4.6,e,14).finial(0,2.4,4.6,.8);for(let o of[-1,1]){for(let a of[2,5,8])i.at(o*7.9,0,a,-o*R/2,c=>c.lounger(0,0,.15));i.cypress(o*9.8,10.8,1.1,.15).cypress(o*19.4,11.8,1.2,.15).cypress(o*14.6,12.4,1,.15).palm(o*6,11.8,.9,.15);for(let a=0;a<5;a++)i.bush(o*(11+a*.9),11.5,.5,.15,Pt(["#d6458b","#f0b429"]));i.box(1.4,2.6,1.4,o*3.4,.15,14.6,t).box(1.8,.3,1.8,o*3.4,2.75,14.6,e).lamp(.35,o*3.4,3.4,14.6).box(16.5,1.2,.5,o*12.4,.15,14.9,t).box(16.5,.2,.8,o*12.4,1.35,14.9,e)}}function Ph(i){Ut(i,"#93b56a|lawn");let t="#8a5630|log",e="#5e3a22",n="#9a968c|stone",s="#3d5a4c|slate",r="#2f483d";i.box(12,.06,14,0,.15,9,"#c9bda4|gravel");let o=(l,f,h,u,d)=>i.at(u,0,d,0,p=>{p.box(l,3.8,f,0,.15,0,n).box(l-.3,h-3.8,f-.3,0,3.95,0,t),p.sides(l,f,(m,x,y)=>{for(let w=4.4;w<h;w+=.8)m.box(y,.16,.14,0,w,x-.06,e);for(let w=0;w<y*1.1;w++)m.ball(.42+vt()*.25,-y/2+vt()*y,.4+vt()*3,x-.12,Pt(["#8b877d","#aaa69b","#7f7b72"]),0)},"se")}),a=l=>{let f=l*12.5;o(16,11,13.6,f,-6),i.ridge(18.5,f,19.85,-6,r),i.at(f,0,-6,0,h=>{h.at(0,0,0,R/2,u=>u.slab([[-7.2,0],[7.2,0],[0,6.6]],18.4,0,13.4,0,s)).at(0,0,0,R/2,u=>u.slab([[-5.4,0],[5.4,0],[0,4.9]],16.2,0,13.4,l*.01,t));for(let u=0;u<4;u++)for(let d of[-5.4,-1.8,1.8,5.4])h.win(d,1.2+u*3.3,5.53,1.6,1.8,{frame:c,bar:1});for(let u=1;u<4;u++)h.box(15,.25,1.8,0,.4+u*3.3,6.3,e).rail(15,0,.65+u*3.3,7.1,c);for(let u of[-7.4,-3.6,0,3.6,7.4])h.cyl(.2,.24,13.4,u,.15,7.1,e,8);h.at(0,0,0,l*R/2,u=>{for(let d=0;d<4;d++)for(let p of[-3,0,3])u.win(p,1.2+d*3.3,8.03,1.4,1.7,{frame:c});u.win(0,14.6,8.2,1.8,1.8,{frame:c})});for(let u of[-4.6,0,4.6])h.box(2.2,2.4,3.4,u,14.6,3.6,t).gable(3,4.4,1.5,u,17,3.6,s).win(u,15,5.32,1.3,1.5,{frame:c})})},c="#f0dcb4";a(-1),a(1),i.ridge(16.9,0,24.85,-4.6,r,"z"),o(13,16,14,0,-4.5),i.at(0,0,-4.5,0,l=>{l.slab([[-9.4,0],[9.4,0],[0,13.6]],16.8,0,11.4,-.1,s).slab([[-7.6,0],[7.6,0],[0,11]],16.2,0,11.4,0,t);for(let f of[-4.2,-1.4,1.4,4.2]){l.pane(f,7.6,8.17,2.5,6.6);let h=9.6-Math.abs(f)*1.45;l.pane(f,11.4+h/2-.2,8.17,2.5,h-.6)}for(let f of[-5.6,-2.8,0,2.8,5.6])l.box(.4,7.4+(Math.abs(f)>5?3:11-Math.abs(f)*1.45),.4,f,4,8.25,e);l.box(12,.5,.5,0,11,8.3,e).at(0,0,8.6,0,f=>{f.slab([[-9.7,-.2],[-9.1,-.2],[0,13],[0,13.9]],.5,0,11.4,0,e).slab([[9.7,-.2],[9.1,-.2],[0,13],[0,13.9]].reverse(),.5,0,11.4,0,e).box(9,.5,.4,0,18,0,e).box(.5,6,.4,0,18,0,e)})});for(let[l,f,h]of[[-6.6,-11,27],[6.6,-11,27],[-19,-9,21],[19,-9,21]])i.box(2.8,h,2.2,l,.15,f,n).box(3.2,.5,2.6,l,h,f,"#7f7b72").cyl(.4,.5,.8,l,h+.5,f,e,8);i.slab([[-6,0],[6,0],[0,2.2]],6,0,4.4,7.6,s).slab([[-5,0],[5,0],[0,1.8]],5.8,0,4.4,7.85,t).box(11,.5,6,0,4,7.6,e);for(let l of[-5.2,5.2])i.box(1.3,2,1.3,l,.15,10,n).cyl(.35,.4,2,l,2.1,10,e,8).lamp(.3,l*.72,3.6,10);i.brand("NORTHLIGHT",8.4,1.1,e,"#ffdf95",0,4.35,10.85).door(-.6,.2,3.6,"#2f5d46").door(.6,.2,3.6,"#2f5d46");for(let[l,f,h]of[[-19.4,6,1.4],[-16,12,1.2],[19.2,5,1.5],[17,13,1.2],[-11.8,14,.8],[12,4.4,.8],[-19.6,13.4,.9]])i.pine(l,f,h,.15);i.cyl(1.4,1.6,.7,11,.15,10.5,n,12).lamp(.55,11,1.1,10.5);for(let l=0;l<5;l++){let f=l*1.257;i.at(11+3*Math.cos(f),.15,10.5+3*Math.sin(f),-f-R/2,h=>h.box(1.2,.4,1,0,0,0,t).box(1.2,.9,.25,0,0,.5,t))}i.cyl(2,2.1,.8,-10,.15,8,t,16).cyl(1.7,1.7,.06,-10,.92,8,"#7ddbe8",16)}var ti="#8a5630|log",Ht="#5e3a22",Rn="#9a968c|stone",bi="#3d5a4c|slate",Je="#f0dcb4";function un(i,t,e,n,s,r,o={}){let a=1+r*3.2,c=o.rh??n*.42,l=o.eave??1.6,f=Math.max(1,Math.floor((n-1)/3.1));return i.at(t,0,e,o.ry??0,h=>{h.box(n+.3,3.9,s+.3,0,.15,0,Rn).box(n,a-3.9,s,0,4.05,0,ti).gable(n,s,c,0,a+.15,0,ti).slab([[-n/2-l,-l*c/n*2+.1],[0,c+.1],[n/2+l,-l*c/n*2+.1],[n/2+l,-l*c/n*2+.9],[0,c+1],[-n/2-l,-l*c/n*2+.9]],s+3.4,0,a+.15,0,bi).ridge(s+3.5,0,a+c+1.02,0,"#2f483d","z");for(let u of[s/2+1.75,-s/2-1.75])h.slab([[-n/2-l,-l*c/n*2-.1],[0,c-.1],[n/2+l,-l*c/n*2-.1],[n/2+l,-l*c/n*2+.5],[0,c+.6],[-n/2-l,-l*c/n*2+.5]],.3,0,a+.15,u,Ht);for(let[u,d,p]of[[0,n,s],[R/2,s,n]])h.at(0,0,0,u,m=>{for(let x=4.6;x<a;x+=1.6)m.box(d,.16,.14,0,x,p/2+.04,Ht)});for(let u=0;u<r;u++){for(let d=0;d<f;d++)(u||!o.open)&&h.win((d-(f-1)/2)*3.1,1.3+u*3.2,s/2+(u?.03:.18),1.5,1.7,{frame:Je});if(u&&o.deck!==0){h.box(n-.6,.22,1.7,0,.4+u*3.2,s/2+.85,Ht).rail(n-.8,0,.62+u*3.2,s/2+1.6,Je);for(let d=0;d<f;d++)(d+u)%2&&h.box(1.8,.4,.35,(d-(f-1)/2)*3.1,1.2+u*3.2,s/2+1.75,"#c8402c")}h.at(0,0,0,R/2,d=>{let p=Math.max(1,Math.floor((s-1)/3.2));for(let m=0;m<p;m++)d.win((m-(p-1)/2)*3.2,1.3+u*3.2,n/2+(u?.03:.18),1.4,1.6,{frame:Je})})}c>4&&h.win(0,a+c*.24,s/2+.03,1.7,1.8,{frame:Je})}),i}var ki=(i,t,e,n)=>i.box(2.2,n,1.8,t,.15,e,Rn).box(2.6,.4,2.2,t,n,e,"#7f7b72").cyl(.32,.4,.7,t,n+.4,e,Ht,8),ar=(i,t,e,n=6)=>{i.box(n*.55+.6,.12,.12,t,1.05,e,Ht);for(let s=0;s<n;s++)i.box(.16,2.1,.06,t+(s-(n-1)/2)*.55,.2,e+.1,["#d63d2a","#2c5d8f","#e9a820","#1d8f94"][s%4]);return i};function Lh(i){Ut(i,"#93b56a|lawn"),i.box(41,.06,8.5,0,.15,11.2,Pn).box(5,.07,4.6,-10,.15,5,"#c9bda4|gravel"),un(i,9.5,-6.5,12,20,2,{ry:R/2,rh:4.6}),un(i,-10,-5.5,15,16,3,{rh:7}),ki(i,-15.2,-9,18.4),ki(i,16.4,-9.6,13),i.at(9.5,0,-.5,0,t=>{for(let e=0;e<5;e++){let n=-8+e*4;t.door(n-.9,.3,.2,"#2f5d46").win(n+.9,1.3,.2,1.4,1.6,{frame:Je}).win(n,4.5,.03,1.6,1.6,{frame:Je})}t.box(19.4,.22,1.7,0,3.6,.9,Ht).rail(19,0,3.8,1.65,Je);for(let e=0;e<6;e++)t.cyl(.14,.16,3.5,-9.4+e*3.76,.15,1.6,Ht,8)}),i.box(6,.4,3.4,-10,3.3,4.2,Ht).door(-10.6,.25,2.72,"#2f5d46").door(-9.4,.25,2.72,"#2f5d46");for(let t of[-12.7,-7.3])i.cyl(.2,.22,3.2,t,.15,5.6,Ht,8).lamp(.22,t,2.9,5.9);i.brand("SNOWDROP",7,1,Ht,"#ffdf95",-10,4.1,5.95);for(let t=0;t<7;t++)i.box(.12,.03,4,-2+t*3.3,.2,9.4,"#ffffff");i.at(1.4,.2,9.6,R/2,t=>ee(t,"#2c5d8f")).at(11.2,.2,9.6,R/2,t=>ee(t,I)),ar(i,-16.6,4.2,5);for(let[t,e,n]of[[-19,8,1.2],[-18.8,13.4,1],[19.6,3.4,1.2],[-13.6,14.4,.7]])i.pine(t,e,n,.15)}function Uh(i){Ut(i,"#93b56a|lawn"),i.box(15,.06,13,0,.15,9.4,"#c9bda4|gravel"),un(i,-13,-7,13,15,8,{rh:8,eave:1.3}),un(i,13,-7,13,15,8,{rh:8,eave:1.3}),un(i,0,-9,15,13,11,{rh:12,eave:1.8}),i.at(0,0,0,0,t=>{t.box(14,9.5,9,0,.15,-1.2,Rn).gable(14,9,8.6,0,9.5+.15,-1.2,ti).slab([[-14/2-1.8,-2.2],[0,8.7],[14/2+1.8,-2.2],[14/2+1.8,-1.3],[0,9.7],[-14/2-1.8,-1.3]],12,0,9.5+.15,-.4,bi);for(let r of[-4.8,-1.6,1.6,4.8]){let o=7.4-Math.abs(r)*1.25;t.pane(r,7,3.4,2.8,4.6).pane(r,9.5+.3+o/2,3.4,2.8,o)}for(let r of[-6.6,-3.2,0,3.2,6.6])t.box(.45,9.5+7.6-Math.abs(r)*1.2,.5,r,.15,3.4+.1,Ht);t.box(14,.5,.6,0,9.5,3.4+.1,Ht).box(14,.4,.5,0,4.4,3.4+.1,Ht).slab([[-14/2-1.9,-2.5],[0,8.4],[14/2+1.9,-2.5],[14/2+1.9,-1.7],[0,9.3],[-14/2-1.9,-1.7]],.4,0,9.5+.15,5.6,Ht)}),i.at(17.4,0,1.6,0,t=>{t.cyl(3.4,3.7,33,0,.15,0,Rn,18).cyl(3.9,3.9,3.4,0,31,0,ti,18).cyl(4.2,4.2,.3,0,31,0,Ht,18).cone(5.2,8.6,0,34.4,0,bi,18).finial(0,42.8,0,1.4);for(let e of[0,R/4,R/2])t.at(0,0,0,e,n=>{for(let s=0;s<8;s++)n.win(0,2.4+s*3.5,3.62-s*.035,1.2,1.7,{frame:Je});n.pane(0,32.7,3.96,2.2,2.2)})});for(let[t,e,n]of[[-18.4,-10,33],[-5.6,-13.4,47],[5.6,-13.4,47]])ki(i,t,e,n);i.box(10,.5,5,0,4.5,6.4,Ht).slab([[-6.4,-.3],[0,2.6],[6.4,-.3],[6.4,.3],[0,3.2],[-6.4,.3]],5.4,0,5.1,6.5,bi);for(let t of[-4.7,4.7])i.box(1.4,2.2,1.4,t,.15,8.4,Rn).cyl(.36,.42,2.3,t,2.3,8.4,Ht,10).lamp(.32,t*.7,4,8.6);i.brand("NORTHLIGHT",9,1.2,Ht,"#ffdf95",0,4.7,9.1).door(-.65,.2,3.7,"#2f5d46").door(.65,.2,3.7,"#2f5d46"),i.water(8.5,4.4,-13.4,.15,7.4).cyl(1.7,1.9,.8,-6.4-1.5,.15,12.6,ti,16).cyl(1.4,1.4,.06,-7.9,.92,12.6,"#7ddbe8",16);for(let t=0;t<3;t++)i.lounger(-16+t*2.6,11.6,.15);ar(i,8.6,9.6,8),i.cyl(1.3,1.5,.7,12.6,.15,11.6,Rn,12).lamp(.5,12.6,1.1,11.6);for(let[t,e,n]of[[-19.6,13,1.5],[-19.4,4.4,1.1],[19.4,9.4,1.5],[17.4,14,1.1],[-11.6,14.4,.8]])i.pine(t,e,n,.15)}function Nh(i){At(i,34,30,"#93b56a|lawn"),un(i,-1,-4,15,14,3,{rh:7.4,eave:2.2}),un(i,10.4,-5.4,9,10,1,{rh:3.6,deck:0}),ki(i,5.4,-7,18.4),i.box(5,.06,8,-1,.15,9.6,"#c9bda4|gravel").door(-1,.25,3.3,"#2f5d46").box(13,.4,7,-1,.15,7,"#b48a5e").cyl(1.6,1.8,.9,-5.4,.5,7.6,ti,16).cyl(1.3,1.3,.06,-5.4,1.36,7.6,"#7ddbe8",16),ar(i,3.6,9,4);for(let[t,e,n]of[[-14,6,1.3],[-13,-9,1.6],[15,7,1.1],[13.6,11.6,.8]])i.pine(t,e,n,.15)}function Dh(i){At(i,26,26,Pe),un(i,0,-4,15,14,2,{rh:6.4,deck:0}),i.at(0,0,4.6,0,t=>{t.box(5.6,19,5.6,0,.15,0,"#efe6d3").box(6,1,6,0,.15,0,Rn).box(6.2,.4,6.2,0,13,0,Ht).box(6.2,.4,6.2,0,19,0,Ht).taper(8,8,9.6,.2,.2,0,19.4,0,bi).finial(0,28.6,0,1.5),t.sides(5.6,5.6,(e,n)=>e.add(new Yt(1.9,1.9,.16,24).rotateX(R/2),0,16.2,n+.06,Ht).add(new Yt(1.6,1.6,.16,24).rotateX(R/2),0,16.2,n+.12,"#fffaf0").box(.16,1.2,.1,0,16.2,n+.22,"#2c363d").box(.85,.16,.1,.38,16.12,n+.22,"#2c363d").win(0,8.6,n+.03,1.2,2.4,{frame:Je}),"se"),t.arch(0,.3,2.83,2,2.4,"#2f5d46")})}function Oh(i){Ut(i,Ke);let t="#d8cbb0|stone",e="#f7efdd",n="#57616b|slate",s="#e6dcc4|gravel";i.box(12,.06,17,3,.15,7.4,s).cyl(6.5,6.5,.06,3,.15,7,s,26);let r=(o,a,c,l,f,h,u=0)=>i.at(o,0,a,u,d=>{d.box(c,f,l,0,.15,0,t).box(c+.2,.9,l+.2,0,.15,0,"#b8ab8e").gable(c+.02,l+.02,h,0,f+.14,0,t),d.slab([[-c/2-.9,-.8],[-c/2-.5,-1],[0,h-.1],[c/2+.5,-1],[c/2+.9,-.8],[0,h+.5]],l+1.2,0,f+.3,0,n).ridge(l+1.3,0,f+h+.68,0,"#48515a","z"),d.sides(c,l,(p,m,x,y)=>{let w=Math.floor(x/3);for(let b=0;b<w;b++)for(let S=0;S<Math.floor(f/3.1);S++)p.win((b-(w-1)/2)*3,1.2+S*3.1,m+.02,1.5,1.4,{frame:e});"sn".includes(y)&&p.arch(0,f+.8,m+.02,1.1,1,e)})});r(-2,-8,11,24,6.4,5,R/2),r(-13,1,9,15,6.4,4.4),r(14.5,-5,8,11,6.4,4),r(3,-1.6,6,4.4,6.4,3.4),i.arch(3,.3,.68,2,2.2,"#2f5d46").lamp(.24,1.2,3,.9).lamp(.24,4.8,3,.9);for(let[o,a]of[[-13,-9],[-4,-10],[6,-10],[16.5,-8]])i.box(1.7,6,1.4,o,8,a,"#b8ab8e|stone").box(2,.3,1.7,o,13.8,a,e).cyl(.25,.3,.8,o,14,a,"#c98a5e",8);for(let o=0;o<34;o++)i.ball(.25+vt()*.25,.2+vt()*.9+o%2*4.9,1+vt()*4.6,.8,o%3?"#4f9a4a":"#e4586a",0);i.box(17,1.3,.7,-12.4,.15,14.6,t).box(9,1.3,.7,16.4,.15,14.6,t).box(17,.2,1,-12.4,1.45,14.6,e).box(9,.2,1,16.4,1.45,14.6,e);for(let o of[-3.4,11.4])i.box(1.4,2.8,1.4,o,.15,14.6,t).box(1.8,.3,1.8,o,2.95,14.6,e).ball(.5,o,3.7,14.6,e,1);i.brand("LANTERN HOUSE",4.4,.9,"#2f4a3c","#f3d58c",-8.4,1,14.98).cyl(1.6,1.8,.6,3,.2,7,e,18).ball(1.1,3,1.5,7,"#e4586a",1);for(let o=0;o<7;o++)i.bush(-18+o*1.6,11.6,.55,.15,Pt(["#e4586a","#ffffff","#a86bc8"]));i.tree(18.5,6.5,1.2,.15).tree(-19.2,-11,1.1,.15).topiary(-1,3,.8,.15).topiary(7,3,.8,.15),i.at(9,.2,10,-R/2,o=>ee(o,"#1f3a34"))}function Fh(i){Ut(i,"#dfe2df|slab");let t="#33424b",e="#ffffff",n="#b27a45";i.box(42,.05,9,0,.15,3,Pn);for(let s=0;s<6;s++)i.at(-16.6+s*6.65,0,-9,0,r=>{let o=s%2;r.box(6.2,.5,11,0,.15,0,t).box(6.2,3.7,9.6,0,.65,-.4,o?n+"|deck":t).box(6.5,.45,11.4,0,4.3,0,e).pane(-.7,2.4,4.44,3.6,3.1).box(1.1,3,.14,2.1,.75,4.42,I).box(.3,4,11,-3.1,.4,0,e).lamp(.12,1.2,3.6,4.6),r.at(0,0,0,R,a=>a.win(0,2,5.24,3,1.2,{frame:t})),o?r.box(6.4,3.4,8,0,5,-1,e).pane(0,6.7,3.03,5.4,2.6).box(6.8,.3,8.8,0,8.4,-1,t).box(6.2,.08,8.2,0,8.7,-1,"#5d6b74|felt").skylights(2,-1.4,8.78,1).ac(.6,8.78,-3.4).box(5.8,.7,.06,0,5,4.6,"#a9d9e0").at(0,0,0,R,a=>a.win(0,6,5.04,3,1.4,{frame:t})):r.box(5.4,.15,9,0,4.75,0,"#8cc66b|lawn").bush(-1.4,3,.5,4.8,"#ffffff").bush(1.2,1.6,.5,4.8)});for(let s=0;s<7;s++)i.box(.12,.03,4.4,-19.9+s*6.65,.2,.6,e);i.at(-13.6,.2,.4,R/2,s=>ee(s,"#ffffff")).at(6.4,.2,.4,R/2,s=>ee(s,"#2c5d8f")),i.water(16,3.6,-9,.15,11.6).box(18,.1,1.6,-9,.15,14.6,n+"|deck");for(let s=0;s<5;s++)i.lounger(-15+s*2.8,14.4,.2);i.box(9,4.2,7,14,.15,11,t).box(10.4,.5,8.4,14,4.35,11,e).box(9.4,.08,7.4,14,4.85,11,"#c9cfcc|felt").skylights(3,11.6,4.93,9.6,2.4).ac(16,4.93,12.6).pane(14,2.3,14.53,8,3.6).at(14,0,11,R/2,s=>s.pane(0,2.3,4.53,6,3.6)),i.box(1.2,12,.7,6.4,.15,13,I).brand("BLUEBIRD",1.9,8.6,t,e,6.4,7.2,13.4);for(let s of[2.4,4])i.tree(s,11.8,.6,.15);i.hedge(1,6,20.2,10,.15)}function Bh(i){Ut(i,"#cfc8bb|slab");let t="#8f4a3a|brick",e="#f3e6cd",n="#26343c";i.at(-6,0,-4,0,s=>{s.box(24,17.6,17,0,.15,0,t).box(24.2,4,17.2,0,.15,0,e).box(24.4,.4,17.4,0,4.2,0,n).roof(24,17,17.6,e),s.grid(24,17,4.6,4,3.2,{gap:3.7,ww:1.6,wh:2,sill:.7,frame:e});for(let r=0;r<12;r++)s.box(.9,.7,.4,-11.5+r*2.09,17.1,8.7,e);s.store(8,-6.4,.15,8.65,n,"#f3d58c").store(6.4,7.4,.15,8.65,n,"#f3d58c").door(-.4,.4,8.66,I).door(.9,.4,8.66,I).box(4.4,.35,2.4,.2,3.5,9.8,I).glow(4,.06,2,.2,3.44,9.8).box(4,.25,1.4,.2,.15,9.4,"#b9b1a3"),s.at(12,0,0,R/2,r=>{for(let o=0;o<4;o++){let a=4.5+o*3.2;r.box(8,.12,1.5,0,a,.9,n).rail(8,0,a+.1,1.6,n),o<3&&r.slab([[o%2?3:-3,0],[o%2?3.5:-2.5,0],[o%2?-2.5:3.5,3.2],[o%2?-3:3,3.2]].sort(()=>0),.6,0,a,.9,n)}}),s.box(.5,9,1.7,-12.3,6.4,9.6,n).sign("ROOMS",1.7,8.4,n,"#ff8a6b",-12.2,10.9,10.5),s.cyl(1.8,1.8,3,7,19.6,-4,"#a98560|deck",14).cone(2.1,1.4,7,22.6,-4,"#6f5a44",14);for(let r of[-1.1,1.1])for(let o of[-1.1,1.1])s.box(.2,1.6,.2,7+r,18.1,-4+o,"#6f4428");s.ac(-6,18.1,-3).ac(-2.5,18.1,-3).loft(-9,18.1,4,"#a4604c").skylights(3,-3.6,18.1,4.6,2.7).pipes(-10.6,18.1,-6).duct(6,1.6,18.1,-6.2).box(6.4,.12,4.6,7.4,18.1,4.4,"#b78a58|deck").table(6,4.2,18.2,I).table(9,5,18.2,I).parasol(6,4.2,I,18.2).quoins(24,17,4.8,12.4,e).brand("THE PORTER",10,1.4,e,n,0,16.4,8.75)}),i.box(12.6,.1,17,14,.15,-4,"#b98f62|deck").table(11.5,1,.25,I).table(16,1.6,.25,I).table(12.4,-4,.25,I).table(17,-4.4,.25,I).parasol(11.5,1,I,.25).parasol(17,-4.4,I,.25).box(12.6,2.6,.4,14,.15,-12.4,t).hedge(12.4,.7,14,4.6,.15);for(let s=0;s<3;s++)for(let r=0;r<9;r++)i.lamp(.11,8.4+r*1.42,4-.5*Math.sin(r/8*R),-9+s*5.4);for(let s of[-9,-3.6,1.8])i.cyl(.07,.07,4,19.9,.15,s,n,6);for(let s of[-17,-9.5,9,17])i.box(1.8,.1,1.8,s,.15,12,"#8a6a48").tree(s,12,.8,.2);i.at(0,.15,13.6,0,s=>{ee(s,"#f0b51f"),s.box(.35,.25,.9,-.2,1.62,0,"#ffffff")})}function zh(i){Ut(i,"#f0dfb6|sand");let t="#c9a04f|thatch",e="#fff6e3",n="#8a5f38";i.box(42,.3,7,0,.15,12.6,"#f6e8c6|sand").box(34,.18,2,-2,.15,-1.4,"#b78a58|deck").box(2,.18,13,-2,.15,5,"#b78a58|deck");let s=(r,o,a,c=0)=>i.at(r,0,o,c,l=>{for(let f of[-2.8,2.8])for(let h of[-2.4,3.6])l.cyl(.16,.16,1,f,.15,h,n,6);l.box(7,.25,8,0,1,.4,"#b78a58|deck").box(5.8,3,5,0,1.25,-.6,e).box(5.85,.5,5.05,0,1.25,-.6,a).win(-1.4,2.2,1.92,1.5,1.4,{frame:a}).door(1.3,1.25,1.95,a).rail(3.6,-1.6,1.25,4.3,"#ffffff").box(1.6,.5,.9,2.2,.15,4.9,"#b78a58|deck").box(1.6,.3,.9,2.2,.65,4.6,"#b78a58|deck");for(let f of[-3.1,3.1])l.cyl(.12,.12,3,f,1.25,4.1,n,6);l.hip(9,10.4,3.4,2,0,4.2,.4,t).box(1.2,.3,2.6,0,7.5,.4,"#a9823a").lamp(.18,0,3.8,3.6),l.at(0,0,-.6,R/2,f=>f.win(0,2.2,2.92,1.6,1.4,{frame:a})).at(0,0,-.6,-R/2,f=>f.win(0,2.2,2.92,1.6,1.4,{frame:a}))});[[-16,ct],[-6.6,I],[2.8,ft],[12.2,"#2c5d8f"]].forEach(([r,o])=>s(r,-9,o)),s(-15,5,I,R/2),i.at(14,0,4,0,r=>{r.cyl(3.4,3.4,1.1,0,.15,0,n,16).cyl(3.7,3.7,.14,0,1.25,0,"#f3ead6",16);for(let o=0;o<6;o++)r.cyl(.13,.13,3.6,3.2*Math.cos(o*R/3),.15,3.2*Math.sin(o*R/3),n,6).cyl(.3,.3,.1,4.6*Math.cos(o*R/3),.95,4.6*Math.sin(o*R/3),I).cyl(.05,.14,.8,4.6*Math.cos(o*R/3),.15,4.6*Math.sin(o*R/3),n,6);r.cone(5.2,3,0,3.6,0,t,14).lamp(.24,0,3.4,0)}),i.water(9,5,4.4,.15,5);for(let r of[2,4.4,6.8])i.lounger(r,9.6,.3);i.parasol(3.2,10.4,ct,.4).parasol(-8,13,I,.4).parasol(9,13.4,ft,.4);for(let r of[-10,-7,8,11])i.lounger(r,12.8,.45);[[I,-.2],[ct,0],[ft,.2]].forEach(([r,o],a)=>{let c=new zi(1,2);c.scale(.36,1.6,.09),c.rotateZ(o),i.add(c,-3.8+a*.9,1.9,10.4,r)}),i.box(.25,4,.25,-19.6,.15,13.6,n).box(.25,4,.25,-14.6,.15,13.6,n).box(5.6,1.5,.25,-17.1,2.9,13.6,n).brand("GULL HOUSE",5.2,1.2,ct,"#fff3cf",-17.1,3.65,13.76);for(let[r,o,a]of[[19.4,-3,1.1],[19.4,10.6,.95],[-19.6,-2.6,1],[-7.6,7.6,.85],[17.6,-13.5,.9]])i.palm(r,o,a,.15)}function Vh(i){At(i),i.box(13,11.4,10,0,.15,-1.6,"#c9805c|brick").box(13.2,.4,10.2,0,4,-1.6,"#f3ead6"),i.at(0,0,-1.6,0,t=>{t.roof(13,10,11.5,"#f3ead6").ac(-3,12,-2).skylights(2,1.6,12,.6).pipes(3.6,12,-3).loft(-3.6,12,2.2,"#c9805c").grid(13,10,4.3,2,3.4,{gap:3,ww:1.6,wh:1.9,on:"snew"})}),i.store(8,-2,.15,3.45,"#2f5d46").door(4.6,.15,3.46,I).box(2,.2,1,4.6,2.9,3.9,I).lamp(.14,5.7,2.6,3.7).sign(hn,2.2,.5,se,"#ffffff",4.6,3.5,3.52).sign("TAILOR",3.6,.7,"#2f5d46","#ffffff",-2,4.65,3.6);for(let t=0;t<4;t++)i.bush(-4+t*1,3.75,.28,7.9,"#e4586a");i.box(4.4,.4,.5,-2.5,7.6,3.8,"#6f4428").tree(-7.2,5,.7,.15).tree(7.2,5,.65,.15)}function Gh(i){At(i,22,18),i.box(18,9*3.3+5,13,0,.15,-1.5,"#cfc3ae|stone").box(18+.3,4.6,13+.3,0,.15,-1.5,"#4c4f55"),i.at(0,0,-1.5,0,s=>{s.sides(18,13,(r,o,a)=>{let c=Math.floor(a/2.9);for(let l=0;l<9;l++){let f=l===5,h=5.2+l*3.3;for(let u=0;u<c;u++)r.lite((u-(c-1)/2)*2.9,h+.8,o+.03,2.1,1.9,f?I:"#f7f3ea");r.box(a+.2,.3,.3,0,h-.1,o,f||l===6?I:"#b5a88f"),f&&r.glow(a,.1,.12,0,h+3.05,o+.14)}for(let l=0;l<c;l++)r.pane((l-(c-1)/2)*2.9,2.5,o+.19,2.4,3.6)}),s.roof(18,13,9*3.3+5.1,"#b5a88f").ac(-4,9*3.3+5.6,-2).ac(-1,9*3.3+5.6,-2).duct(7,-2.4,9*3.3+5.6,3).pipes(6,9*3.3+5.6,3).box(4.4,2.6,4,5,9*3.3+5.5,-1.6,"#b5a88f")}),i.box(6,.4,3,0,3.8,6.4,"#4c4f55").glow(5,.06,2,0,3.74,6.4).sign(hn,2.4,.7,I,"#ffffff",5.4,2,5.38).box(2.7,.95,.1,5.4,1.52,5.27,"#ffffff");for(let s of[-9,9])i.box(1.8,.6,1.8,s,.15,7.2,"#c9c1b0").tree(s,7.2,.7,.6)}function Jo(i,t){Ut(i,"#d3d6d4|slab");let e=24,n=3.2,s=e*n+8,r="#f1f4f4",o=t?"#315f7d":"#55707f";i.box(36,6.4,20,0,.15,-4,"#dfe3e2");for(let a=0;a<11;a++)i.pane(-15.8+a*3.16,3.3,6.06,2.8,5.4);i.at(18,0,-4,R/2,a=>{for(let c=0;c<6;c++)a.pane(-7.8+c*3.12,3.3,.06,2.8,5.4)}),i.box(37,.6,21,0,6.5,-4,r).box(35.4,.1,19.4,0,7.1,-4,"#8cc66b|lawn"),i.at(0,0,-5,0,a=>{let c=(l,f,h,u,d)=>a.at(d,0,0,0,p=>{p.box(l,u*n,f,0,h,0,o),p.sides(l,f,(m,x,y)=>{let w=Math.round(y/2.4);for(let b=0;b<=w;b++)m.box(.22,u*n+.4,.5,-y/2+b*y/w,h,x+.1,r);for(let b=0;b<u;b++){m.box(y,.5,.16,0,h+b*n,x,"#24475f");for(let S=0;S<w;S++)m.pane((S+.5)*y/w-y/2,h+b*n+1.85,x+.05,y/w-.3,2.4)}}),p.box(l+.8,.5,f+.8,0,h+u*n,0,r).box(l,.1,f,0,h+u*n+.5,0,"#8d989b|felt")});c(17,13,7.1,e,4),c(10,11,7.1,e-7,-9.4),a.at(4,s-.3,0,0,l=>{l.box(8,3,6,0,0,-1.5,"#c3ccce").ac(-6,0,-2).ac(-6,0,1),t&&(l.box(18.6,5.4,.5,0,.6,6.4,I).box(18.6,.3,.8,0,6,6.4,r).box(18.6,.3,.8,0,.4,6.4,r).sign(hn,18,4.8,I,"#ffffff",0,3.3,6.68).at(8.9,0,0,R/2,f=>f.box(13.6,5.4,.5,0,.6,.4,I).box(13.6,.3,.8,0,6,.4,r).box(13.6,.3,.8,0,.4,.4,r).sign(hn,13,4.6,I,"#ffffff",0,3.3,.68)),l.glow(18.8,.16,.3,0,6.32,6.4).cyl(.12,.3,9,0,3,-1.5,r,8).lamp(.3,0,12.2,-1.5))})}),i.box(10,.5,6,0,4.6,8.4,t?I:"#5d6a70").glow(9,.06,5,0,4.54,8.4);for(let a of[-4.4,4.4])i.cyl(.25,.25,4.5,a,.15,10.8,r);if(t){i.cyl(3.4,3.6,.7,-13,.15,11,"#e9ecea",24).cyl(3,3,.06,-13,.8,11,"#4fb4cc",24).add(new ve(1.7,.4,8,22),-13,3,11,I);for(let a of[8.5,11,13.5])i.flag(a,.15,12.4,a===11?I:"#ffffff",6.5)}else i.box(4.6,1.5,.5,9.6,.15,9.6,"#ffffff").sign(hn,3,.6,I,"#ffffff",9.6,.8,9.87);for(let a of[-19,-6.8,6.8,19])i.tree(a,13.6,.75,.15);i.hedge(6,.8,17,8.6,.15).hedge(6,.8,-17.4,7.2,.15)}var cr=(i,t,e,n,s,r,o,a)=>{for(let c=0;c<t;c++){let l=n-e/2+c*e/(t-1);i.cyl(.5,.58,r,l,o,s,a,14).box(1.4,.4,1.4,l,o+r,s,a).box(1.4,.3,1.4,l,o,s,a)}},lr=(i,t,e,n,s,r)=>{for(let o=0;o<s;o++)i.box(t+o*.5,.3*(s-o),.7,e,.15,n+o*.65,r)};function Hh(i){Ut(i);let t="#e6e0d2|stone",e="#faf6ec",n="#d9a441";i.at(0,0,-4,0,s=>{s.box(30,13,18,0,.15,0,t).box(30.4,2,18.4,0,.15,0,"#bdb5a2").box(31,.8,19,0,13,0,e).box(30,2.4,18,0,13.8,0,t).box(30.6,.4,18.6,0,16.2,0,e).box(29.6,.1,17.6,0,16.55,0,"#9aa09e|felt"),s.sides(30,18,(r,o,a,c)=>{if(c==="s")return;let l=Math.floor(a/4.4);for(let f=0;f<l;f++)r.arch((f-(l-1)/2)*4.4,3,o+.03,2.2,5.4,e)}),s.cyl(5,5.4,2.4,0,16.6,0,e,24).dome(5,0,19,0,"#6d9a92|seam").finial(0,23.8,0,1.4)}),i.box(24,1.5,6,0,.15,6.4,e),lr(i,20,0,9.7,5,"#d8d1c0"),cr(i,6,20,0,7.8,9.6,1.65,e),i.box(23.4,1.7,6,0,11.7,6.4,e).slab([[-12.4,0],[12.4,0],[0,4.4]],6.4,0,13.4,6.4,e).cyl(.01,.01,.01,0,14,9,e).add(new Yt(1.3,1.3,.3,22).rotateX(R/2),0,14.9,9.6,n),i.sign("HARBOR BANK",13,1.2,"#e6e0d2","#4a4030",0,12.55,9.43),i.box(4,6,.3,0,1.6,5.1,"#7a5a2a").box(3.4,5.4,.34,0,1.6,5.12,n).box(.12,5.4,.4,0,1.6,5.14,"#7a5a2a");for(let s of[-6,6])i.arch(s,3,5.05,2.4,5,e);for(let s of[-15,15])i.cyl(.12,.2,3.4,s,.15,11,"#2c363d",8).lamp(.36,s,3.9,11).tree(s*1.2,12.6,.9,.15).hedge(5,.8,s*1.05,8.4,.15)}function Wh(i){Ut(i,Ke);let t="#efe7d6|stone",e="#ffffff",n="#5f8f86|seam",s="#e0a83a";i.box(12,.06,9,0,.15,11.4,Pe);let r=(o,a,c,l,f)=>i.at(o,0,a,0,h=>{h.box(c,f,l,0,.15,0,t).box(c+.3,1.6,l+.3,0,.15,0,"#cfc5ae").box(c+.9,.6,l+.9,0,f,0,e).grid(c,l,1.4,3,3.7,{gap:3,ww:1.4,wh:2.2,sill:.6,frame:e}).hip(c+.9,l+.9,3.4,c*.55,0,f+.6,0,n)});r(-13,-6,15,12,13),r(13,-6,15,12,13),i.at(0,0,-5,0,o=>{o.box(15,16,15,0,.15,0,t).box(16,.7,16,0,16,0,e).box(9,18,9,0,16.7,-1,t).box(10,.6,10,0,34.7,-1,e).box(9.6,.4,9.6,0,26,-1,e),o.at(0,0,-1,0,a=>a.sides(9,9,(c,l)=>{c.add(new Yt(2.7,2.7,.3,28).rotateX(R/2),0,30.4,l+.1,s).pane(0,30.4,l+.3,.01,.01);let f=new Bi(2.35,26).toNonIndexed();f.deleteAttribute("uv"),f.translate(0,30.4,l+.28),f.applyMatrix4(c.m),c.l.push(f),c.box(.22,1.9,.1,0,30.4,l+.32,"#2a2422").box(1.4,.22,.1,.6,30.3,l+.32,"#2a2422");for(let h of[-2.4,0,2.4])c.arch(h,18.2,l+.03,1.3,4.4,e)})),o.cyl(3.6,4,3.4,0,35.3,-1,e,16);for(let a=0;a<8;a++)o.at(0,0,-1,a*R/4,c=>c.pane(0,37,4.02,1,2.2));o.dome(4,0,38.7,-1,n).flag(0,42.6,-1,I,5)}),i.box(16,1.6,4,0,.15,4,e),lr(i,13,0,6.3,5,"#ddd5c4"),cr(i,6,13.6,0,5,9.4,1.75,e),i.box(16,1.5,4.4,0,11.5,3.9,e).slab([[-8.6,0],[8.6,0],[0,3.2]],4.6,0,13,3.9,e),i.sign("CITY HALL",8,1,t,"#4a4030",0,12.25,6.13);for(let o of[-4,0,4])i.arch(o,1.8,2.54,2,4,"#7a5a2a");for(let o of[-1,1]){i.flag(o*8,.15,11,o>0?"#2c5d8f":I,8).hedge(9,.8,o*13.5,4.2,.15).tree(o*18.6,7,1.1,.15).tree(o*13,12,1,.15);for(let a=0;a<6;a++)i.bush(o*(8.6+a*1.1),6.4,.45,.15,Pt(["#e4586a","#f0b429","#ffffff"]))}}function Xh(i){Ut(i);let t="#7f3444|brick",e="#f7ecd6",n="#d9a441";i.at(0,0,-4,0,s=>{s.box(30,12.4,18,0,.15,0,t).box(30.3,1.4,18.3,0,.15,0,e).box(31,.8,19,0,12.4,0,e).box(30.4,.4,18.4,0,7,0,e).box(29,.3,17,0,13.2,0,"#8d8f90|felt"),s.at(0,13.4,0,R/2,r=>{r.slab([[-4,0],[4,0],[4,1.2],[0,3.8],[-4,1.2]],22,0,0,0,"#dfe8ea")});for(let r=0;r<9;r++)for(let o of[-1,1])s.at(-9.8+r*2.45,0,0,0,a=>a.box(.16,1.2,8.2,0,13.5,0,e));s.sides(30,18,(r,o,a,c)=>{let l=Math.floor(a/4.2);for(let f=0;f<l;f++){let h=(f-(l-1)/2)*4.2;(c!=="s"||Math.abs(h)>3)&&r.arch(h,1.8,o+.03,2.3,3,e),r.win(h,8,o+.03,1.9,2.7,{frame:e})}})});for(let s of[-2.9,2.9])i.cyl(.45,.5,6.4,s,.5,6.4,e,14);i.box(8.4,.5,4,0,.15,6.6,e).box(8,1,3.4,0,6.9,6.2,e).slab([[-4.4,0],[4.4,0],[0,2]],3.6,0,7.9,6.2,e).arch(0,.7,5.04,2.6,3.6,n).lamp(.3,0,6,6.4),i.sign("AUCTION HOUSE",13,1.3,"#3c1a24","#f3d58c",0,12,5.16);for(let s of[-9.4,9.4])i.box(1.9,6.4,.12,s,5.4,5.3,n).box(1.6,6,.16,s,5.6,5.32,"#3c1a24").box(.9,.4,.2,s,9,5.36,n).box(.22,1.3,.2,s,7.6,5.36,n);i.box(3.4,.05,7,0,.16,11.6,"#8c2f3c");for(let s of[-2.4,2.4])for(let r of[9.6,12,14.4])i.cyl(.07,.16,1.1,s,.15,r,n,8).ball(.13,s,1.3,r,n,0);i.topiary(-6,7,1.1,.15).topiary(6,7,1.1,.15),i.at(12,.15,12,0,s=>ee(s,"#1c2328"));for(let s of[-18,18])i.tree(s,11,.9,.15);i.at(-10,.15,11,0,s=>s.box(2.4,.1,1.6,0,.4,0,ta).box(.1,2.2,1.7,-1,.5,0,n).box(1.7,.1,1.3,.2,.5,0,"#ffffff"))}var ta="#6f4428";function Yh(i){Ut(i,Ke);let t="#d9c7a3|stone",e="#fbf5e6",n="#7a4a3a|tile";i.box(8,.06,9,0,.15,11.4,Pe),i.at(0,0,-5,0,s=>{for(let r of[-1,1])s.at(r*12,0,0,0,o=>{o.box(14,10,14,0,.15,0,t).box(14.3,1.2,14.3,0,.15,0,"#b9a57e").box(14.8,.5,14.8,0,10,0,e).hip(14.8,14.81,3.6,5,0,10.5,0,n),o.sides(14,14,(a,c)=>{for(let l of[-4.4,0,4.4])a.arch(l,2,c+.03,2.6,5.2,e)})});s.box(12,14,16,0,.15,0,t).box(12.8,.7,16.8,0,14,0,e).cyl(5,5.2,3,0,14.7,0,e,24);for(let r=0;r<12;r++)s.at(0,0,0,r*R/6,o=>o.pane(0,16.2,5.28,1.2,2));s.dome(5.1,0,17.7,0,"#6d9a92").finial(0,22.6,0,1.2).arch(0,1.6,8.05,3,4.4,"#7a5a2a").arch(-4,1.6,8.05,1.5,4,e).arch(4,1.6,8.05,1.5,4,e)}),i.box(12,1.2,3,0,.15,4.4,e),lr(i,10,0,6.1,4,"#e2d6bd"),cr(i,4,9.6,0,5,7.6,1.35,e),i.box(12,1.3,3.4,0,9.3,4.4,e).slab([[-6.4,0],[6.4,0],[0,2.6]],3.6,0,10.6,4.4,e),i.sign(hn+" LIBRARY",9.6,.95,t,"#4a3426",0,9.95,6.13),[[I,0],["#2c5d8f",.8],[ft,1.5]].forEach(([s,r],o)=>i.at(-13,.15,11,o*.3,a=>a.box(3.2,.7,2.3,0,.8+r*.95,0,s).box(3,.5,2.2,.14,.9+r*.95,0,"#fffaf0"))),i.box(4,.8,3.4,-13,.15,11,"#c9c1b0").box(2.4,.1,.7,12,.6,11,ta).box(.2,.5,.6,11.1,.15,11,"#2c363d").box(.2,.5,.6,12.9,.15,11,"#2c363d").tree(17.6,9.6,1.2,.15).tree(-18.4,6.4,1,.15).tree(8.4,13,.8,.15)}function kh(i){Ut(i);let t="#f6f7f4",e="#2f7fa6",n=6;i.at(0,0,-6,0,s=>{let r=(o,a,c,l,f=0)=>s.at(o,0,f,0,h=>{h.box(a,l*3.5+1,c,0,.15,0,t);for(let u=0;u<l;u++)h.box(a+.16,.5,c+.16,0,1+u*3.5-.3,0,u%2?"#dbe6ea":e);h.grid(a,c,.9,l,3.5,{gap:2.9,ww:2,wh:1.7,sill:.8,frame:"#c4d3d9"}).roof(a,c,l*3.5+1.1,"#dbe6ea")});r(-7,24,14,n),r(12.6,15,16,4,1),s.box(12,6,.6,-7,23,5,e).cyl(5.6,5.6,.5,12.6,15.8,1,"#5b666c",28).cyl(4.8,4.8,.06,12.6,16.3,1,"#e9b949",28).cyl(4.4,4.4,.06,12.6,16.33,1,"#5b666c",28).box(.8,.06,4,11.2,16.4,1,"#ffffff").box(.8,.06,4,14,16.4,1,"#ffffff").box(2.4,.06,.8,12.6,16.4,1,"#ffffff");for(let o=0;o<8;o++)s.lamp(.16,12.6+5.4*Math.cos(o*.785),16.5,1+5.4*Math.sin(o*.785));s.sign("HOSPITAL",11.4,2.4,e,"#ffffff",-7,27,5.33).sign(hn+" WING",10,1.2,I,"#ffffff",12.6,13.9,9.2)}),i.box(13,.5,7,-7,4.2,4.6,e).glow(12,.06,6,-7,4.14,4.6);for(let s of[-12.6,-1.4])i.box(.5,4.1,.5,s,.15,7.4,t);i.pane(-7,2.2,1.1,7,3.2).box(.12,3.2,.1,-7,.6,1.14,"#ffffff"),i.box(16,.05,6,-7,.15,10,Pn),i.at(-6,.2,9.6,0,s=>{s.box(3.6,2.1,2,-.8,.6,0,"#ffffff").box(3.64,.35,2.04,-.8,1.3,0,I).slab([[1,.45],[2.7,.45],[2.7,1.2],[2.1,2.1],[1,2.1]],1.9,0,0,0,"#ffffff",.06).box(.6,.25,1.4,.6,2.7,0,I).box(.7,.6,.04,1.6,1.3,.98,"#2b3f4c"),Un(s,1.7,.95)}),i.box(12,.1,6,13,.15,11,Ke).cyl(1.6,1.8,.6,13,.2,11,"#efe6d3",18).ball(1,13,1.5,11,"#e4586a",1).tree(8.6,11,.8,.2).tree(17.6,11,.8,.2).hedge(12,.6,13,14.2,.2)}function Zh(i){i.box(98,.15,78,0,0,0,"#cfc8bb");let t=-27,e=-19,n=(c,l,f)=>{let h=new Yt(c,c,.06,48,1,!1,0,R/2);i.add(h,t,l,e,f)};n(57,.2,"#b9855a"),n(54,.24,"#67b04e");for(let c=0;c<6;c++)i.add(new Yt(52-c*6.4,52-c*6.4,.05,40,1,!1,0,R/2),t,.27+c*.012,e,c%2?"#67b04e":"#76bd59");n(25,.37,"#c08a5c"),i.at(t+9.2,0,e+9.2,0,c=>c.box(15.4,.05,15.4,0,.39,0,"#76bd59").cyl(1.7,2.2,.35,0,.4,0,"#c08a5c",18).box(.8,.08,.25,0,.75,0,"#ffffff")),i.cyl(3.4,3.4,.05,t+1,.4,e+1,"#c08a5c",20);for(let[c,l]of[[.8,.8],[18.4,.8],[18.4,18.4],[.8,18.4]])i.box(1,.14,1,t+c,.43,e+l,"#ffffff");i.box(54,.03,.25,t+27.4,.44,e+.2,"#ffffff").box(.25,.03,54,t+.2,.44,e+27.4,"#ffffff");for(let c=0;c<26;c++){let l=(c+.5)/26*R/2;i.at(t+56.6*Math.sin(l),0,e+56.6*Math.cos(l),l,f=>{Math.abs(e+56.6*Math.cos(l))<37.5&&t+56.6*Math.sin(l)<47.5&&f.box(3.5,1.9,.3,0,.15,0,se).box(3.5,.18,.4,0,2.05,0,ft)})}let s=["#2c5d8f","#2f6699"],r=[I,"#ffffff",ft,ct,"#f4c7a1","#2c3e50"],o=(c,l)=>{for(let f=0;f<9;f++)if(l.box(c,1+f*.95,1.35,0,.15,-f*1.35,f===5?"#c9d2d6":s[f%2]),f!==5)for(let h=0;h<c/1.05;h++)vt()<.6&&l.box(.55,.85,.5,-c/2+.6+h*1.05,1.15+f*.95,-f*1.35+.1,Pt(r));l.box(c,11,1,0,.15,-12.6,"#a5523c").box(c+.4,.5,1.4,0,11,-12.6,"#f3ead6");for(let f=0;f<=c/7;f++)l.box(.4,6,.4,-c/2+.4+f*(c-.8)/Math.floor(c/7),8.4,-10.4,"#ffffff");l.slab([[-4.6,0],[4.4,1.6],[4.4,2],[-4.6,.5]],c+.6,0,0,0,ct).fixLast(0,13.6,-9.2),l.box(c,1,.2,0,.15,.8,se)};i.at(t+31,0,e-4.4,0,c=>o(58,c)),i.at(t-4.4,0,e+26,R/2,c=>o(50,c)),i.box(15,15.6,13,t-11.4,.15,e-11.6,"#a5523c").box(15.6,.6,13.6,t-11.4,15.6,e-11.6,"#f3ead6").at(t-11.4,0,e-11.6,0,c=>{c.sides(15,13,(l,f,h)=>{for(let u=-2;u<3;u++)l.arch(u*2.7,1,f+.03,1.7,3,"#f3ead6").win(u*2.7,10.6,f+.03,2.3,2.8,{frame:"#f3ead6"})})}),i.at(t+38,13.4,e-16.5,0,c=>{for(let l of[-10,10])c.box(.8,8,.8,l,-2,-.6,se);c.box(27,10,1,0,4,0,se).box(27.6,.4,1.4,0,14,0,ft).sign("THE GULLS",24,3.6,se,"#ffffff",0,11.6,.55).sign("HOME 4  AWAY 2",24,3,"#16283a","#ffd34d",0,7,.55).glow(24,.12,.1,0,9.2,.55)});for(let[c,l]of[[t-17,e+10],[t-17,e+42],[t+12,e-18],[t+62,e-18],[-45,35]]){i.box(.8,26,.8,c,.15,l,"#8b9498");let f=Math.atan2(t+20-c,e+20-l);i.at(c,26,l,f,h=>{h.box(8,4.2,.4,0,0,0,"#5b666c");for(let u=0;u<6;u++)for(let d=0;d<3;d++)h.glow(1,1,.2,-3.3+u*1.32,.3+d*1.3,.3)})}let a=(c,l,f)=>i.at(t+c,.42,e+l,0,h=>h.box(.5,.8,.4,0,0,0,"#ffffff").box(.6,.8,.45,0,.8,0,f).ball(.28,0,1.85,0,"#c68a5e",1).dome(.3,0,1.9,0,f));[[9.2,9.2],[18,3],[16,13],[9,19],[3,18.6],[44,14],[33,33],[13,45],[-.6,-.6]].forEach(([c,l])=>a(c,l,se)),a(1.9,0,I);for(let[c,l]of[[-40,35],[40,34],[45,27],[33,36]])i.tree(c,l,1.2,.15);i.table(44,34,.15,se).parasol(44,34,I,.15)}var Zi=(i,t,e,n=0)=>{for(let s=0;s<5;s++){let r=s*1.257,o=t+Math.cos(r)*.55,a=n+3.2+s%3*.5,c=e+Math.sin(r)*.55;i.cyl(.015,.015,a-n,(t+o)/2,n,(e+c)/2,"#8b9498",4).ball(.42,o,a+.3,c,[I,ft,"#ffffff",ct,I][s],2)}},$e=(i,t,e,n,s,r="#2c4a66",o="#3b2a20",a="#c68a5e",c=0)=>i.at(t,c,e,n,l=>Yi(l,s,r,o,a));function $h(i){i.box(11,.06,8,0,0,0,"#8c2f3c").box(8,.5,3,0,.06,-1.6,"#efe6d3");for(let t of[-4.4,4.4])i.cyl(.09,.22,1.3,t,.06,1,ft).ball(.16,t,1.45,1,ft,1);i.box(8.8,.3,.06,0,.95,1,I).ball(.32,0,1.1,1.05,I,1).slab([[-.1,0],[.5,-.9],[.2,-.95],[-.3,0]],.05,.1,1.05,1.1,I),$e(i,-.9,-.6,0,"#24303a","#24303a","#2c221e","#8d5b3c",.56),$e(i,.9,-.6,0,I,"#24303a","#8b5a2b","#f0c9a4",.56),$e(i,2.4,-1.4,0,ct,"#2c4a66","#1c1c22","#d79f74",.56),$e(i,-2.6,-1.4,0,ft,"#2c4a66","#8b8b8b","#c68a5e",.56),i.at(.1,1.3,-.1,.3,t=>t.box(1,.09,.12,.3,0,0,"#dfe5e8").box(1,.09,.12,.3,.16,0,"#dfe5e8").ball(.16,-.3,.02,0,ft,1).ball(.16,-.3,.22,0,ft,1)),Zi(i,-4.6,-2.6),Zi(i,4.6,-2.6);for(let t of[-4.4,4.4])i.cyl(.1,.12,5,t,.06,-3.3,"#ffffff",8);i.box(9,1.3,.12,0,3.8,-3.3,I).sign("GRAND OPENING",8.8,1.2,I,"#ffffff",0,4.45,-3.2);for(let t=0;t<7;t++)$e(i,-3.9+t*1.3,3+t%2*.8,R,Pt(["#2c5d8f",ft,ct,"#c86b8a","#ffffff"]),"#2c4a66",Pt(["#2c221e","#a5632f","#8b8b8b"]),Pt(["#8d5b3c","#f0c9a4","#d79f74"]));for(let t=0;t<60;t++)i.box(.14,.03,.1,vt()*10-5,.07+(t%3?0:1+vt()*4),vt()*6-2.6,Pt([I,ft,ct,"#ffffff"]))}function Jh(i){i.box(5.6,.2,2.5,-1,.75,0,"#3a4147").box(5.6,2.9,.12,-1,.95,-1.2,"#ffffff").box(5.6,.12,2.5,-1,3.8,0,"#ffffff").box(.12,2.9,2.5,1.8,.95,0,"#ffffff").box(5.6,.7,.12,-1,.95,1.2,ct).box(5.6,.5,.12,-1,3.35,1.2,ct).box(.12,2.9,.12,-1,.95,1.2,"#ffffff").slab([[2,.45],[4,.45],[4,1.4],[3.4,2.7],[2,2.7]],2.3,0,0,0,ct,.07);for(let e of[1.17,-1.17])i.box(.9,.8,.04,2.8,1.6,e,"#2b3f4c");i.slab([[4.01,1.45],[3.46,2.6],[3.52,2.62],[4.06,1.47]],2,.02,0,0,"#2b3f4c"),Un(i,2.5,1.15),i.sign("MOVING DAY",3.6,.46,ct,"#ffffff",-1,1.3,1.28),i.slab([[-6.4,0],[-3.8,.85],[-3.8,.97],[-6.4,.12]],1.6,0,0,0,"#cfd6d8");let t=(e,n,s,r)=>i.box(r,r*.8,r,e,n,s,"#c99a5e").box(r+.01,.02,.14,e,n+r*.8,s,"#e9d8b0");t(-3,.95,-.4,1),t(-3,1.75,-.4,.8),t(-1.8,.95,-.5,1.1),t(-.4,.95,-.5,.9),t(-7.4,0,.9,.9),t(-8.4,0,.4,.8),t(-7.5,.72,.9,.7),i.at(-6.6,0,2.7,.3,e=>e.box(2.2,.45,.9,0,.15,0,I).box(2.2,.7,.25,0,.5,-.4,I).box(.25,.55,.9,-1,.4,0,I).box(.25,.55,.9,1,.4,0,I)),i.cyl(.05,.2,1.6,-4.4,0,2.6,ft,8).cyl(.22,.42,.5,-4.4,1.5,2.6,"#fff3d6",12),$e(i,-5.2,1.2,R/2,"#2c5d8f","#3a4652"),i.at(-4.75,0,1.2,0,e=>e.box(.6,.5,.6,0,.9,0,"#c99a5e")),$e(i,.4,2.2,0,ft,"#3a4652","#a5632f","#f0c9a4")}function Kh(i){let t="#f0b51f";i.box(8,.8,2.4,0,.7,0,t).slab([[2.6,.7],[4.6,.7],[4.6,1.5],[4.1,2.9],[2.6,2.9]],2.3,0,0,0,"#ffffff",.07).box(1,.9,.04,3.5,1.7,1.17,"#2b3f4c"),i.slab([[4.61,1.55],[4.16,2.8],[4.22,2.82],[4.66,1.57]],2,.02,0,0,"#2b3f4c"),Un(i,2.9,1.15),Un(i,1.6,1.15);for(let e of[-3.4,1.8])for(let n of[-2.4,2.4])i.box(.3,.3,2.4,e,.8,n*.55,"#5b666c").cyl(.14,.14,.9,e,.1,n,"#cfd6d8").cyl(.42,.42,.1,e,0,n,"#5b666c");i.cyl(1,1.1,.5,-1.6,1.5,0,"#5b666c",16).box(2.2,1.5,1.5,-2,2,-.3,t).box(1.1,1.4,.8,-.9,2,.9,"#ffffff").box(.8,.8,.04,-.9,2.5,1.32,"#2b3f4c"),i.slab([[-2.2,0],[-1.4,-.2],[10.4,19.6],[9.8,20]],.7,0,3,0,t).slab([[4,9.6],[4.4,9.3],[13.4,24.4],[13,24.7]],.45,0,3,0,"#ffffff").slab([[-1.2,-.4],[-.9,-.6],[3.4,6],[3.1,6.2]],.3,.9,3,0,"#cfd6d8").box(.08,8.4,.08,13.2,19,0,"#2c363d").box(.5,.6,.4,13.2,18.5,0,I),i.at(13.2,13,0,0,e=>{e.slab([[-4,2.6],[0,5.5],[0,5.35],[-3.8,2.6]],.06,0,0,0,"#2c363d").slab([[4,2.6],[3.8,2.6],[0,5.35],[0,5.5]],.06,0,0,0,"#2c363d").box(9,2.6,.5,0,0,0,I).sign(hn,8.7,2.3,I,"#ffffff",0,1.3,.27);for(let n=0;n<10;n++)e.lamp(.12,-4.2+n*.93,2.72,0)}),$e(i,6.4,2.4,.8,"#f08a24","#3a4652",ft),$e(i,8,3,-.6,"#f08a24","#3a4652",ft);for(let[e,n]of[[6,-2],[9.4,1],[6,4.4],[-5.4,2]])i.cone(.3,.8,e,0,n,"#f08a24",10).box(.7,.05,.7,e,0,n,"#f08a24")}var At=(i,t=18,e=15,n=Pe)=>i.box(t,.15,e,0,0,0,n),fe="#b58250|deck",Ko="#fbf3e2",Cn="#2f4a5e";function Ln(i,t,e,n,s,r=0,o=-1,a="#ffffff"){i.box(t,.25,e,r,.15,o,s).box(t,3.6,.3,r,.4,o-e/2+.15,n).box(.3,3.6,e,r-t/2+.15,.4,o,n).box(t,.5,.16,r,.4,o+e/2,a).box(.16,.5,e,r+t/2,.4,o,a);let c=Math.round(t/3),l=Math.round(e/3);for(let f=0;f<=c;f++)i.box(.2,3.6,.2,r-t/2+f*t/c,.4,o+e/2,a);for(let f=0;f<l;f++)i.box(.2,3.6,.2,r+t/2,.4,o-e/2+f*e/l,a);i.box(t+.5,.35,.4,r,4,o+e/2,a).box(t+.5,.35,.4,r,4,o-e/2,a).box(.4,.35,e,r+t/2,4,o,a).box(.4,.35,e,r-t/2,4,o,a);for(let f=1;f<c;f++)i.box(.16,.2,e,r-t/2+f*t/c,4.1,o,a);i.room(r,.39,o,t,3.62,e)}var fn=(i,t,e,n,s,r=.4)=>i.at(t,r,e,n,o=>o.box(.55,.45,.55,0,0,0,s).box(.55,.6,.12,0,.45,-.24,s)),Wi=(i,t,e,n,s,r,o=.4)=>i.at(e,o,n,s,a=>a.box(t,.45,1,0,0,0,r).box(t,.55,.28,0,.45,-.4,r).box(.25,.3,1,-t/2+.12,.45,0,r).box(.25,.3,1,t/2-.12,.45,0,r)),me=(i,t,e,n=.4,s=1)=>i.cyl(.32*s,.24*s,.55*s,t,n,e,"#c97b4a",10).ball(.5*s,t,n+.95*s,e,"#4f9a4a",1).ball(.34*s,t+.2,n+1.4*s,e,"#5fae52",1),jh=(i,t,e,n,s=.4)=>{i.cyl(.65,.65,.08,t,s+.72,e,"#ffffff",16).cyl(.06,.22,.72,t,s,e,"#55606a",6).cyl(.09,.07,.14,t+.2,s+.8,e,n,8).cyl(.16,.16,.03,t-.22,s+.8,e+.1,"#dfe8ea",10);for(let r=0;r<4;r++)fn(i,t+Math.sin(r*R/2)*1.05,e+Math.cos(r*R/2)*1.05,r*R/2+R,n,s)},In=(i,t,e,n,s=.22)=>i.cyl(.02,.02,4.1-e,t,e,n,"#55606a",4).lamp(s,t,e,n),$i=(i,t,e,n,s,r,o,a)=>i.box(t,1,e,n,s,r,o).box(t+.2,.1,e+.2,n,s+1,r,a);function Qh(i,t){At(i);let e=t?15:11,n=t?10:8,s="#e2a23a";Ln(i,e,n,"#f7e3b4","#d9b27c");let r=-e/2;$i(i,t?8:5,1,r+(t?5.2:3.6),.4,-1-n/2+1.2,fe,"#ffffff");for(let o=0;o<(t?9:5);o++)i.cyl(.26,.2,.16,r+1.7+o*.86,1.5,-1-n/2+1.2,"#ffffff",10).ball(.2,r+1.7+o*.86,1.72,-1-n/2+1.2,["#e8b26a",I,"#79b34a","#f08a24","#8a5a34"][o%5],1);for(let[o,a]of t?[[-5,-1],[-1.4,-1],[2.2,-1],[-5,2.3],[-1.4,2.3],[2.2,2.3],[5.6,.6]]:[[-3.4,-.6],[0,.8],[3.4,-.6]])jh(i,o,a,s),In(i,o,3,a,.18);if(t){i.box(3,2.4,.5,5.4,.4,-5.5,"#7a4a32").cyl(.6,.6,1.3,5.4,1.5,-4.6,"#cfd6d8",14).box(3.2,1,.8,5.4,.4,-4.6,"#7a4a32");for(let o of[-6,0,6])i.table(o,5.8,.15,s).parasol(o,5.8,s,.15);for(let o of[-8.2,8.2])me(i,o,6.6,.15,1.2);i.sign("BREAKFAST",6,.9,s,"#ffffff",0,4.75,4.1).box(6.2,1.1,.12,0,4.2,4,s)}else i.table(0,5.2,.15,s).parasol(0,5.2,s,.15),me(i,7,4,.15)}function qh(i,t){if(t){At(i,18,15,"#eaddc2"),i.water(10,5.5,-1,.15,-1).cyl(1.9,1.9,.3,6.7,.15,-4,"#f3ead6",18).cyl(1.5,1.5,.06,6.7,.44,-4,"#7ddbe8",18);for(let e=0;e<5;e++)i.lounger(-6.5+e*2.6,5,.15);i.parasol(-5.2,6,I,.15).parasol(0,6,ct,.15).parasol(5.2,6,I,.15),i.box(.1,1.2,.1,4.9,.3,-2,"#cfd6d8").box(.1,1.2,.1,4.9,.3,-1.2,"#cfd6d8"),i.palm(-7.8,-5.5,.8,.15).palm(7.8,1,.75,.15);for(let e=0;e<6;e++)i.bush(-4+e*1.5,-6.6,.5,.15,"#e4586a");i.box(1.3,.12,2,-6.8,1,-1,"#ffffff").box(.7,.9,.5,-7.3,.15,-1,"#cfd6d8"),i.box(4.2,.1,2.6,6,.15,-6,fe);for(let e of[4.2,7.8])i.box(.14,2.4,.14,e,.15,-4.9,"#ffffff").box(.14,2.4,.14,e,.15,-7.1,"#ffffff");i.box(4.2,.12,2.7,6,2.5,-6,I),i.slab([[-1.6,0],[1.8,3],[1.8,3.25],[-1.6,.25]],.9,-4,.5,-4.6,"#f0b51f").box(1.2,.14,1.2,-1.6,3.4,-4.6,"#ffffff");for(let e of[-2.1,-1.1])for(let n of[-5.1,-4.1])i.box(.12,3.3,.12,e,.15,n,"#cfd6d8");return}At(i,18,15,"#eaddc2"),i.water(8,4.4,-1,.15,-1);for(let e=0;e<3;e++)i.lounger(-4+e*2.8,4,.15);i.parasol(-2.6,4.9,ct,.15).at(0,0,7,0,e=>e.rail(18,0,.15,0,"#ffffff")).at(8.6,0,0,R/2,e=>e.rail(14,0,.15,0,"#ffffff")),i.palm(-7,-4.6,.7,.15)}function tu(i,t){if(At(i),!t){Ln(i,11,8,"#dfe6ea","#7d93a3"),i.box(5.4,.12,1.9,0,1.1,-.6,fe).box(3,.7,.3,0,.4,-.6,"#6f4428");for(let e=0;e<4;e++)fn(i,-2.1+e*1.4,-2.1,0,Cn),fn(i,-2.1+e*1.4,.9,R,Cn);i.box(4,2,.1,0,1.4,-4.6,"#24343f").box(3.6,1.6,.02,0,1.6,-4.54,"#dff0f5"),In(i,-1.4,3,-.6),In(i,1.4,3,-.6),me(i,4.6,-3.8),me(i,-7,4.4,.15);return}Ln(i,16,11,"#dfe6ea","#7d93a3"),i.box(.2,3.4,11,1.2,.4,-1,"#ffffff").box(5.6,.4,2,-3.4,.4,-5,fe).box(5,2.2,.1,-3.4,1.5,-6.2,"#24343f").box(4.6,1.8,.02,-3.4,1.7,-6.14,"#dff0f5").box(.7,1.1,.5,-5.6,.8,-4.6,"#6f4428");for(let e=0;e<4;e++)for(let n=0;n<6;n++)fn(i,-6.6+n*1.25,-2.4+e*1.55,R,e%2?Cn:"#3d6079");i.box(4.2,.12,1.8,4.7,1.1,-3.6,fe).box(2,.7,.3,4.7,.4,-3.6,"#6f4428");for(let e=0;e<3;e++)fn(i,3.4+e*1.3,-5,0,ct),fn(i,3.4+e*1.3,-2.2,R,ct);$i(i,4,.8,4.8,.4,2.6,Cn,"#ffffff");for(let e=0;e<4;e++)i.cyl(.12,.1,.2,3.4+e*.9,1.5,2.6,"#ffffff",8);for(let e of[-5,-2,3.4,6])In(i,e,3.2,-1);i.box(7,1.3,.14,0,4.2,4.6,Cn).sign("MEETINGS",6.6,1.1,Cn,"#ffffff",0,4.85,4.7);for(let e of[-7.6,7.6])me(i,e,6,.15,1.2)}function eu(i,t){if(!t){At(i),i.box(9,4.1,6.4,-1,.15,-3,"#b85c3c|brick"),i.at(-1,0,-3,0,e=>{e.roof(9,6.4,4.2,"#f3ead6").ac(-2,4.7,-1).at(4.5,0,0,R/2,n=>n.win(0,1,.02,2,1.9))}),i.store(5,-2.4,.15,.25,I).door(1.6,.15,.25,"#2f5d46").sign("BISTRO",3.6,.8,"#3a2a22","#ffd98a",-1,4.75,.62),i.table(-4,4,.15,I).table(1,4.6,.15,I).parasol(-4,4,I,.15),me(i,6,2,.15);return}At(i),i.box(12,4.3,8,-2,.15,-3,"#b85c3c|brick"),i.at(-2,0,-3,0,e=>e.roof(12,8,4.4,"#f3ead6").ac(-3,4.9,-1).cyl(.4,.4,1.4,3,4.9,-2,"#9aa3a6").cyl(.6,.6,.2,3,6.3,-2,"#7b8589").at(6,0,0,R/2,n=>n.win(-1.8,1,.02,1.7,1.9).win(1.8,1,.02,1.7,1.9))),i.store(4.6,-5.4,.15,1.05,I).store(4.6,1.4,.15,1.05,I).door(-2,.15,1.05,"#2f5d46").sign("BISTRO",4.4,1.1,"#3a2a22","#ffd98a",-2,4.95,1.4,0),i.box(17,.1,5.4,0,.15,4.6,"#a98560|deck");for(let e of[-6,-1.5,3,7])i.table(e,4.8,.25,Pt([I,ct]));i.parasol(-6,4.8,I,.25).parasol(3,4.8,I,.25);for(let e of[-8.3,8.3])i.cyl(.08,.08,3.6,e,.15,7,"#3a2a22",6);for(let e=0;e<15;e++)i.lamp(.12,-8.3+e*1.186,3.7-.7*Math.sin(e/14*R),7);i.box(11,.1,7,-2,5.2,-3,fe);for(let e of[-2,2.2])i.table(e,-2,5.3,ft);for(let e of[-7,3])for(let n of[-5.6,-.4])i.box(.16,2.8,.16,e,5.3,n,"#ffffff");for(let e=0;e<9;e++)i.box(.14,.16,6.2,-7+e*1.25,8.1,-3,"#ffffff");for(let e=0;e<8;e++)i.lamp(.12,-6.4+e*1.25,7.9,-.4)}function nu(i,t){if(t){At(i,14,11,"#a98560|deck");for(let e=0;e<13;e++)i.box(.05,.02,11,-6.5+e*1.08,.15,0,"#8a6a48");i.sides(14,11,(e,n,s)=>{e.box(s,.9,.06,0,.15,n-.1,"#a9d9e0").box(s,.1,.14,0,1.05,n-.1,"#ffffff")}),i.box(5.4,1.1,.8,-3.6,.15,-1.8,"#3a2a22").box(5.7,.12,1.1,-3.6,1.25,-1.7,"#f3ead6").box(5.4,2.4,.5,-3.6,.15,-4.6,"#3a2a22");for(let e=0;e<12;e++)i.cyl(.09,.09,.42,-5.9+e*.42,1.4+e%2*.5,-4.25,Pt(["#4f9a4a",ft,I,"#5fb3c4"]),6);for(let e=0;e<4;e++)i.cyl(.26,.26,.1,-5.6+e*1.35,.85,-.6,I).cyl(.05,.15,.7,-5.6+e*1.35,.15,-.6,"#cfd6d8",6);for(let e of[-6.4,-.8])for(let n of[-5,-.2])i.box(.2,3.2,.2,e,.15,n,"#ffffff");for(let e=0;e<9;e++)i.box(.18,.22,5.6,-6.4+e*.7,3.35,-2.6,"#ffffff");i.table(2.6,-2.6,.15,ct).table(5,1.4,.15,ct).table(1.6,3,.15,I).parasol(2.6,-2.6,ct,.15),i.box(4,.45,1,-4.2,.15,4,"#f3ead6").box(4,.9,.3,-4.2,.15,4.6,"#f3ead6").cyl(.6,.6,.4,-4.2,.15,2.4,"#6d7478").lamp(.32,-4.2,.65,2.4);for(let e=0;e<12;e++)i.lamp(.1,-6.4+e*1.16,3.5-.5*Math.sin(e/11*R),5.2);i.cyl(.07,.07,3.4,6.5,.15,5.2,"#ffffff",6).cyl(.07,.07,3.4,-6.5,.15,5.2,"#ffffff",6).palm(5.8,-4.4,.45,.15),i.box(3.4,.12,2.6,3.4,.15,3.6,"#c9a27a").water(2.6,1.6,4.2,.15,4);return}At(i,14,11,"#a98560|deck"),i.sides(14,11,(e,n,s)=>e.rail(s,0,.15,n-.1,"#ffffff")),i.box(4,1.1,.8,-3.6,.15,-2.6,"#3a2a22").box(4.3,.12,1.1,-3.6,1.25,-2.5,"#f3ead6").parasol(-3.6,-3.4,I,.15);for(let e=0;e<3;e++)i.cyl(.26,.26,.1,-4.9+e*1.3,.85,-1.4,I).cyl(.05,.15,.7,-4.9+e*1.3,.15,-1.4,"#cfd6d8",6);i.table(2.4,-1.6,.15,ct).table(3.4,2.4,.15,ct),me(i,-5.6,3.8,.15),me(i,5.8,-4.2,.15)}function iu(i,t){if(t){At(i,18,15,"#8fbf6b|lawn"),i.box(11,.5,9,-2,.15,-2.5,"#a98560|deck").box(9.4,3,7,-2,.65,-2.8,"#f6efe0");for(let e of[-6.6,-3.5,-.5,2.6])i.box(.3,3,.3,e,.65,.8,"#6f4428");for(let e of[-5,-2,1])i.pane(e,2.1,.74,2.2,2.3).box(2.3,.08,.1,e,2.1,.78,"#6f4428").box(.08,2.3,.1,e,.95,.78,"#6f4428");i.taper(13.4,11,1.7,8,5.5,-2,3.65,-2.6,"#35584e|slate").box(7,1.1,4.4,-2,5.3,-2.6,"#f6efe0").taper(9.6,7,1.7,3.6,1.2,-2,6.3,-2.6,"#35584e|slate").box(4,.3,.5,-2,8,-2.6,"#6f4428"),i.cyl(2.7,2.9,.3,5.6,.15,3.6,"#9aa19c",14).cyl(2.4,2.4,.06,5.6,.42,3.6,"#5cc3c9",14);for(let e=0;e<9;e++)i.ball(.35+vt()*.2,5.6+2.8*Math.cos(e*.7),.35,3.6+2.8*Math.sin(e*.7),"#8b918d",0);for(let e=0;e<5;e++)i.cyl(.6,.6,.1,-2+e*.4,.15,2.8+e*1,"#d9d4c6",9);for(let e=0;e<12;e++){let n=6+e%6*.45,s=-5+(e>5)*.7;i.cyl(.09,.09,4+vt()*1.4,n,.15,s,"#7fa84a",6).ball(.45,n,4.4+vt(),s,"#6cae4d",0)}i.box(.7,.9,.7,1.8,.15,5.4,"#9aa19c").lamp(.3,1.8,1.25,5.4).taper(1.2,1.2,.5,.2,.2,1.8,1.5,5.4,"#7f8783"),i.tree(-7,5,.7,.15);return}At(i,18,15,"#8fbf6b|lawn"),i.box(9,.3,7,-1.6,.15,-2.6,fe).box(6,2.9,4.4,-2.6,.45,-3.4,"#a86f42");for(let e=0;e<7;e++)i.box(6.04,.06,4.44,-2.6,.8+e*.38,-3.4,"#8a5832");i.taper(7.4,5.8,1.5,4,.3,-2.6,3.35,-3.4,"#35584e|slate").door(-3.8,.45,-1.16,"#6f4428").win(-1.4,1.5,-1.18,1.2,1,{frame:"#6f4428"}).cyl(.2,.2,1.4,-4.4,4,-4,"#7f8783",8),i.cyl(1.7,1.8,.9,4.6,.15,-1,fe,16).cyl(1.5,1.5,.06,4.6,1,-1,"#7ddbe8",16);for(let e=0;e<4;e++)i.cyl(.55,.55,.1,-2.6+e*.5,.15,1.8+e*1.2,"#d9d4c6",9);i.lamp(.26,1.2,1.1,2.2).box(.5,.8,.5,1.2,.15,2.2,"#9aa19c").tree(-7,4,.7,.15).bush(6.6,4.6,.6,.15)}var ir=(i,t,e)=>i.at(t,.4,e,0,n=>n.box(.8,.22,2,0,0,0,"#2c363d").box(.62,.03,1.7,0,.22,.05,"#59656c").box(.08,1.2,.08,-.36,.2,-.8,"#cfd6d8").box(.08,1.2,.08,.36,.2,-.8,"#cfd6d8").box(.9,.4,.1,0,1.3,-.8,"#2c363d")),jo=(i,t,e)=>i.at(t,.4,e,0,n=>n.add(new Yt(.42,.42,.12,16).rotateZ(R/2),0,.45,-.5,I).box(.1,.9,.1,0,.2,.35,"#2c363d").box(.3,.1,.4,0,1.1,.35,"#2c363d").box(.1,1,.1,0,.3,-.4,"#cfd6d8").box(.6,.08,.1,0,1.3,-.4,"#2c363d").box(.7,.08,1.3,0,0,0,"#2c363d")),Qo=(i,t,e)=>{i.box(2.6,.1,.5,t,.8,e,"#2c363d").box(2.6,.1,.5,t,1.4,e,"#2c363d").box(.1,1.2,.5,t-1.25,.4,e,"#2c363d").box(.1,1.2,.5,t+1.25,.4,e,"#2c363d");for(let n=0;n<2;n++)for(let s=0;s<4;s++)i.box(.42,.24,.34,t-.95+s*.62,.9+n*.6,e,[I,ft,ct,Cn][s])};function su(i,t){At(i);let e="#dfe8d8";if(!t){Ln(i,11,8,e,"#6d7a80"),ir(i,-3.6,-3),ir(i,-2.1,-3),jo(i,-.2,-3),Qo(i,3.4,-4.2),i.box(1.8,.06,.8,.6,.4,.8,ct).box(1.8,.06,.8,3,.4,.8,I).ball(.45,-3.8,.85,.8,ft,2),me(i,7,4.4,.15);return}Ln(i,16,11,e,"#6d7a80");for(let n=0;n<5;n++)ir(i,-6.4+n*1.5,-4.4);for(let n=0;n<3;n++)jo(i,2+n*1.3,-4.4);Qo(i,-5.6,-.6),i.box(1,.5,2,-2.6,.4,-.4,I).box(2.2,.08,.08,-2.6,1.7,-1.1,"#cfd6d8").box(.08,1.3,.08,-3.3,.4,-1.1,"#2c363d").box(.08,1.3,.08,-1.9,.4,-1.1,"#2c363d");for(let n of[-3.6,-1.6])i.add(new Yt(.4,.4,.16,14).rotateZ(R/2),n,1.74,-1.1,"#2c363d");i.box(6,.08,6,4.4,.4,.8,"#2c5d8f");for(let n of[2,6.8])for(let s of[-1.6,3.2])i.box(.2,1.5,.2,n,.4,s,n===s?I:"#ffffff");for(let n of[.8,1.2,1.6])i.box(4.8,.06,.06,4.4,n,-1.6,"#ffffff").box(4.8,.06,.06,4.4,n,3.2,"#ffffff").box(.06,.06,4.8,2,n,.8,"#ffffff").box(.06,.06,4.8,6.8,n,.8,"#ffffff");i.cyl(.36,.36,1.2,-.2,1.9,1,I,12).box(.04,1,.04,-.2,3.1,1,"#2c363d");for(let n=0;n<3;n++)i.box(1.8,.06,.8,-6,.4,1.6+n*1,[ct,ft,I][n]);for(let n of[-6,-3,0,3,6])i.glow(.2,.08,9,n,3.95,-1);i.box(6,1.3,.14,0,4.2,4.6,I).sign("FITNESS",5.6,1.1,I,"#ffffff",0,4.85,4.7);for(let n of[-7.6,7.6])me(i,n,6,.15,1.2)}function ru(i,t){if(t){At(i,18,15,Pn);for(let e=1;e<4;e++){let n=e*3;i.box(17.4,.4,14.4,0,n,0,"#c4c6c2"),i.sides(17.4,14.4,(s,r,o)=>s.box(o,.9,.2,0,n+.4,r-.1,e===3?ft:"#e6e4dc"))}for(let e of[-8.3,-2.8,2.8,8.3])for(let n of[-6.8,0,6.8])i.box(.55,9,.55,e,.15,n,"#aeb1ad");for(let e=0;e<6;e++)i.box(.1,.03,4.4,-7+e*2.8,9.4,-4.6,"#ffffff");[[-5.6,I],[0,"#f4f1ea"],[2.8,"#2c5d8f"]].forEach(([e,n])=>i.at(e,9.4,-4.4,R/2,s=>ee(s,n))),[[-5.4,0],[.2,0],[5.6,0],[-3,1],[3,1]].forEach(([e,n])=>i.at(e,n?3.4:.15,3.4,R/2,s=>ee(s,Pt(["#5a6670","#1d8f94","#e9a820","#ffffff"])))),i.box(3,3.4,3,7,9.4,5.4,"#e6e4dc").box(3.3,.3,3.3,7,12.8,5.4,ft).sign("P",1.8,1.8,"#2c5d8f","#ffffff",7,11.2,6.94);return}At(i,18,15,Pn);for(let e=0;e<=5;e++)i.box(.12,.03,5,-7+e*2.8,.15,-3,"#ffffff");[[-5.6,I],[-2.8,"#ffffff"],[2.8,"#2c5d8f"]].forEach(([e,n])=>i.at(e,.15,-3,R/2,s=>ee(s,n)));for(let e of[-7.4,0,7.4])i.box(.3,3.2,.3,e,.15,-5.8,"#cfd6d8");i.slab([[-3.6,0],[3.2,.9],[3.2,1.2],[-3.6,.3]],16,0,0,0,ct).fixLast(0,3.3,-3),i.box(.24,3,.24,7.6,.15,5,"#cfd6d8").sign("P",1.5,1.5,"#2c5d8f","#ffffff",7.6,3.4,5.2,.16).hedge(12,.8,-1.6,6.6,.15)}function ou(i,t){At(i,18,15,"#8fcb6b|lawn");let e="#a86bc8";if(i.box(t?7:6,3.2,t?7:5.4,-4.8,.15,-3.2,"#fbe3a0"),i.at(-4.8,0,-3.2,0,s=>{let r=t?7:6,o=t?7:5.4;s.hip(r+1,o+1.01,2,.3,0,3.35,0,I+"|tile").door(-1.4,.15,o/2+.02,ct).win(1.2,1,o/2+.02,1.7,1.4,{frame:"#ffffff"}).at(r/2,0,0,R/2,a=>a.win(-1.1,1,.02,1.3,1.4).win(1.1,1,.02,1.3,1.4))}),i.cyl(1.7,1.8,.3,3.2,.15,4.4,fe,6).cyl(1.5,1.5,.06,3.2,.4,4.4,"#f0dca4",6).cone(.3,.4,3.4,.45,4.2,"#e2c27c",8).cyl(.16,.12,.3,2.7,.45,4.8,I,8),(s=>{i.at(s,.15,-4.6,0,r=>{for(let o of[-1.8,1.8])r.slab([[-.9,0],[-.75,0],[.08,2.8],[-.08,2.8]],.12,0,0,0,ct).fixLast(o,0,0).slab([[.9,0],[.75,0],[-.08,2.8],[.08,2.8]].reverse(),.12,0,0,0,ct).fixLast(o,0,0);r.box(3.8,.14,.14,0,2.75,0,ct);for(let o of[-.8,.8])r.box(.7,.08,.3,o,.7,0,I).box(.04,2,.04,o-.3,.75,0,"#55606a").box(.04,2,.04,o+.3,.75,0,"#55606a")})})(4.4),t){i.box(7.4,.06,5,3.6,.15,0,"#e9b36b");for(let[s,r]of[[1.4,I],[5,e]]){for(let o of[-.8,.8])for(let a of[-.8,.8])i.box(.16,3.4,.16,s+o,.15,a,"#ffffff");i.box(1.9,.14,1.9,s,1.7,0,ft).cone(1.6,1.4,s,3.5,0,r,4)}i.box(1.8,.14,.9,3.2,1.7,0,fe),i.at(5,0,1,-R/2,s=>s.slab([[0,0],[2.6,-1.5],[2.6,-1.3],[0,.2]],.8,0,1.75,0,ct));for(let s=0;s<5;s++)i.box(.7,.08,.12,.2,.4+s*.32,0,"#ffffff");i.cyl(1.6,1.6,.16,-3.2,.3,4.6,"#ffffff",18).cyl(1.62,1.62,.08,-3.2,.4,4.6,e,18);for(let s=0;s<4;s++)i.box(.08,.7,.08,-3.2+Math.cos(s*1.57)*1.2,.46,4.6+Math.sin(s*1.57)*1.2,I);for(let s of[4.6,8])i.box(.16,2.6,.16,s,.15,6.4,"#ffffff");i.box(4.4,1.2,.16,6.3,1.9,6.4,e).sign("KIDS CLUB",4.2,1,e,"#ffffff",6.3,2.5,6.5),Zi(i,-8,1.6,.15)}for(let s=0;s<15;s++)i.box(.7,.9,.12,-8+s*1.15,.15,7.2,[I,ft,ct,e][s%4]);i.tree(-7.8,4.6,.7,.15)}function au(i,t){At(i);let e=t?"#22394a":"#3f5a53",n=t?"#a5673f":"#c49a6c";if(!t){Ln(i,11,8,e,"#7a4f35",0,-1,"#d9a441"),Wi(i,2.8,-2.6,-3.4,0,n),Wi(i,2.8,-2.6,.4,R,n),i.box(1.6,.4,.9,-2.6,.4,-1.5,"#3a2a22"),$i(i,3,.8,3.2,.4,-3.6,"#3a2a22",Ko);for(let s=0;s<3;s++)i.cyl(.24,.24,.08,2.2+s,1.1,-2.4,n,10).cyl(.04,.14,.7,2.2+s,.4,-2.4,ft,6);In(i,-2.6,2.9,-1.5),In(i,3.2,2.9,-3.2),me(i,4.6,1.6),me(i,-7,4.4,.15);return}Ln(i,16,11,e,"#7a4f35",0,-1,"#d9a441"),i.box(6.4,.03,4.6,-4,.4,-.6,"#8c2f3c"),Wi(i,3.4,-4,-2.6,0,n),Wi(i,3.4,-4,1.4,R,n),fn(i,-6.6,-.6,R/2,n),fn(i,-1.4,-.6,-R/2,n),i.box(2,.4,1,-4,.4,-.6,"#3a2a22"),$i(i,5.6,.9,4,.4,-4,"#3a2a22",Ko),i.box(5.6,2.8,.4,4,.4,-6,"#3a2a22");for(let s=0;s<3;s++){i.glow(5.2,.05,.2,4,1.35+s*.7,-5.72);for(let r=0;r<12;r++)i.cyl(.08,.08,.36,1.6+r*.43,1.4+s*.7,-5.72,Pt(["#4f9a4a",ft,I,"#5fb3c4"]),6)}for(let s=0;s<5;s++)i.cyl(.24,.24,.08,1.9+s*1.05,1.1,-2.8,n,10).cyl(.04,.14,.7,1.9+s*1.05,.4,-2.8,ft,6);i.at(4.6,.4,1.2,-.4,s=>s.slab([[-1.2,0],[1.1,0],[1.1,.7],[.2,1.6],[-1.2,1.5]].map(([r,o])=>[r,-o]),.35,0,0,0,"#1c2328"));{let s=i.b.pop();s.applyMatrix4(i.m.clone().invert()),s.computeBoundingBox();let r=s.boundingBox.getCenter(new z);s.translate(-r.x,-r.y,-r.z),s.rotateX(-R/2),s.translate(4.6,1.3,1.2),s.applyMatrix4(i.m),i.b.push(s)}i.box(.12,.8,.12,3.8,.4,.7,"#1c2328").box(.12,.8,.12,5.4,.4,.7,"#1c2328").box(.12,.8,.12,4.6,.4,2,"#1c2328").box(1.7,.08,.4,4.6,1.2,2.5,"#ffffff").box(1,.5,.45,4.6,.4,3.2,"#1c2328");for(let[s,r]of[[-4,-.6],[3,-3.4],[5,-3.4],[4.6,1.2]])In(i,s,3,r,.28);i.box(7,1.2,.14,0,4.2,4.6,"#22394a").sign("LOUNGE",6.6,1,"#22394a","#f3d58c",0,4.8,4.7);for(let s of[-7.6,7.6])i.topiary(s,6,.9,.15)}function cu(i,t){if(!t){At(i),i.box(16,4.4,10,0,.15,-2,"#e9e4d8").box(16.3,.4,10.3,0,4.5,-2,se),i.at(0,4.9,-2,0,r=>{r.add(new Yt(4.6,4.6,14.6,20,1,!1,0,R).rotateZ(R/2).scale(1,.62,1),0,0,0,"#5f8fae");for(let o=0;o<7;o++)r.add(new ve(4.65,.13,5,16,R).scale(1,.62,1).rotateY(R/2),-7.2+o*2.4,0,0,"#ffffff")});for(let r=0;r<7;r++)r!==3&&i.pane(-6.6+r*2.2,2.3,3.06,1.8,3.2).box(.2,4.2,.4,-7.7+r*2.2,.15,3.1,se);i.box(4.4,.35,3,0,3.7,4.4,se).pane(0,1.7,3.07,2.4,2.8).box(.1,2.8,.1,0,.3,3.12,"#ffffff").sign("BALLROOM",4.2,.8,se,"#ffffff",0,4.5,5.6,.1);for(let r of[-7.5,-5,5,7.5])i.box(1.4,.7,1.4,r,.15,5.8,"#c9c1b0").bush(r,5.8,.75,.7,"#ffffff");i.sides(16,10,(r,o,a)=>{for(let c of[-3,0,3])r.win(c,1.3,o+.02,1.6,1.9)},"n");return}At(i,18,15,"#e7dcc6");let e="#f1e3c6",n="#ffffff",s="#d9a441";i.box(16,7,10,0,.15,-2,e).box(16.3,.9,10.3,0,.15,-2,"#cdb88d").box(17,.5,11,0,7,-2,n).box(16,.8,10,0,7.5,-2,e).box(16.4,.2,10.4,0,8.3,-2,n),i.at(0,0,-2,0,r=>{r.sides(16,10,(o,a,c,l)=>{let f=l==="s"||l==="n"?5:3;for(let h=0;h<f;h++){let u=(h-(f-1)/2)*3;l==="s"&&!u||o.arch(u,1.2,a+.03,1.8,3.4,n).box(.4,6,.25,u+1.5,.9,a+.05,n).box(.4,6,.25,u-1.5,.9,a+.05,n)}}),r.cyl(3.9,4.1,1.6,0,8.4,0,n,24);for(let o=0;o<12;o++)r.at(0,0,0,o*R/6,a=>a.pane(0,9.2,4.12,1.1,1));r.dome(3.9,0,10,0,"#4f9187");for(let o=0;o<8;o++)r.at(0,10,0,o*R/4,a=>a.add(new ve(3.92,.08,5,12,R/2),0,0,0,s));r.finial(0,13.8,0,1.1).glow(15.8,.1,.1,0,6.88,5.4);for(let o of[-7.6,7.6])for(let a of[-4.6,4.6])r.finial(o,8.5,a,.9)});for(let r of[-2.6,2.6])i.cyl(.3,.35,4.6,r,.5,5,n,12);i.box(7,.35,3,0,.15,4.6,n).box(6.6,.7,3,0,5.1,4.4,n).box(6.8,.2,3.2,0,5.8,4.4,s).arch(0,.5,3.06,2,2.8,s).lamp(.34,0,4.3,4.4).sign("BALLROOM",5,.6,e,"#6b4a1e",0,5.45,5.94).box(2.4,.05,3,0,.16,6,"#8c2f3c");for(let r of[-7.4,-5,5,7.4])i.topiary(r,5.6,.8,.15)}var Xi=["#e4586a","#f0b429","#ffffff","#a86bc8","#f08aa8"],sr=(i,t,e,n,s,r=.15,o=1.7)=>{i.box(t,.4,e,n,r,s,"#a8653f").box(t-.2,.06,e-.2,n,r+.38,s,"#5a3d2a");for(let a=0;a<t*e*o;a++){let c=n+(vt()-.5)*(t-.4),l=s+(vt()-.5)*(e-.4),f=.2+vt()*.35;i.cyl(.03,.03,f,c,r+.42,l,"#3f8a4d",4).ball(.15+vt()*.07,c,r+.5+f,l,Pt(Xi),0)}},lu=(i,t,e,n,s,r,o=9)=>{for(let a=0;a<=o;a++){let c=a/o;i.lamp(.1,t+(n-t)*c,r-.6*Math.sin(c*R),e+(s-e)*c)}};function fu(i,t){let e="#c27a55";if(!t){At(i,18,15,"#7cbc5b"),i.box(11,.1,8,-1,.15,-1,e);for(let r=0;r<10;r++)i.box(11,.02,.06,-1,.25,-4.6+r*.8,"#a8643f");for(let r=0;r<5;r++)i.cyl(.6,.6,.08,-1+Math.sin(r)*.3,.15,3.8+r*.85,"#d9d4c6",9);for(let r=0;r<10;r++)i.box(.1,2.6,.08,-6+r*1.1,.2,-5.1,"#ffffff");for(let r=0;r<4;r++)i.box(10.1,.1,.08,-1,.7+r*.6,-5.06,"#ffffff");for(let r=0;r<34;r++)i.ball(.24+vt()*.2,-6+vt()*10,.5+vt()*2.3,-4.95,r%3?"#4f9a4a":Pt(Xi),0);sr(i,1.3,7,-7.4,-1),sr(i,1.3,7,5.4,-1),i.table(-3.6,-1.8,.25,"#2f5d46").table(1.6,-2,.25,"#2f5d46").table(-1,1.4,.25,"#2f5d46").parasol(-3.6,-1.8,"#2f5d46",.25).tree(7.4,-5,.8,.15);for(let[r,o]of[[-6.2,2.8],[4.2,2.8]])i.cyl(.07,.07,3.5,r,.15,o,"#2c363d",6);lu(i,-6.2,2.8,4.2,2.8,3.6,11),i.cyl(.12,.3,.9,6.4,.15,4.6,"#e9e4da",10).cyl(.65,.3,.22,6.4,1.05,4.6,"#e9e4da",16).cyl(.52,.52,.03,6.4,1.25,4.6,"#5cc3d6",16);for(let r=0;r<5;r++)i.bush(-7.6+r*1.1,6.4,.42,.15,Pt(Xi));return}At(i,18,15,"#7cbc5b");let n="#eadfc6",s="#ffffff";i.hedge(17.4,.7,0,-7,.15).hedge(.7,13.4,-8.5,0,.15).hedge(6,.7,-5.7,7,.15).hedge(6,.7,5.7,7,.15),i.box(2.2,.06,14,0,.15,.2,n).box(16.2,.06,2,0,.15,.6,n).cyl(3.2,3.2,.07,0,.15,.6,n,28),i.at(-4.9,0,-3.7,0,r=>{r.cyl(2.7,2.8,.4,0,.15,0,"#e9e4da",8).box(1.4,.2,.7,1.6,.15,2.2,"#e9e4da");for(let o=0;o<8;o++){let a=(o+.5)*R/4;r.cyl(.11,.11,2.8,2.35*Math.sin(a),.5,2.35*Math.cos(a),s,8),o!==0&&r.at(0,0,0,o*R/4,c=>c.box(1.8,.08,.08,0,1.3,2.2,s).box(1.8,.5,.04,0,.6,2.2,s))}r.cyl(2.8,2.8,.25,0,3.3,0,s,8).cone(3.1,1.9,0,3.55,0,"#4f9187",8).finial(0,5.3,0,.8).lamp(.22,0,3,0),r.cyl(.5,.5,.08,0,1.2,0,s,12).cyl(.06,.16,.7,0,.5,0,"#55606a",6)}),i.at(4.7,0,-3.4,0,r=>{let o=new Yt(1,1,.1,26);o.scale(3.2,1,2.3),r.add(o,0,.2,0,"#4fb0cf");for(let a=0;a<20;a++){let c=a*R/10;r.ball(.32+vt()*.16,3.25*Math.cos(c),.4,2.35*Math.sin(c),Pt(["#9aa19c","#8b918d","#b0b5ae"]),0)}for(let[a,c]of[[-2,.6],[-1.4,-1],[2,.9],[1.8,-.7]])r.cyl(.4,.4,.03,a,.27,c,"#4f9a4a",10).ball(.14,a,.38,c,"#f08aa8",0);r.slab([[-2.9,0],[-1.4,.75],[0,1],[1.4,.75],[2.9,0],[2.9,-.2],[1.4,.55],[0,.8],[-1.4,.55],[-2.9,-.2]].reverse(),1.3,0,0,0,I);{let a=r.b[r.b.length-1];a.applyMatrix4(r.m.clone().invert()),a.rotateY(R/2),a.translate(0,.3,0),a.applyMatrix4(r.m)}for(let a of[-.6,.6])for(let c of[-2.2,-1.1,0,1.1,2.2])r.box(.1,.8,.1,a,1.2-c*c*.16,c,I)}),i.cyl(1.5,1.6,.5,0,.2,.6,"#e9e4da",20).cyl(1.25,1.25,.05,0,.67,.6,"#4fb0cf",20).cyl(.3,.5,1,0,.6,.6,"#e9e4da").cyl(.75,.2,.3,0,1.6,.6,"#e9e4da",14).finial(0,1.8,.6,.8);for(let[r,o]of[[-5.4,3.9],[5,3.9]])sr(i,4.8,2.6,r,o,.15,2.2),i.topiary(r,o,.7,.5);for(let r=0;r<4;r++){let o=3.6+r*1.1;i.box(.14,2.7,.14,-1.35,.15,o,s).box(.14,2.7,.14,1.35,.15,o,s).at(0,2.8,o,0,a=>a.add(new ve(1.35,.09,5,12,R),0,0,0,s));for(let a=0;a<11;a++){let c=a*R/10;i.ball(.22+vt()*.14,1.4*Math.cos(c),2.85+1.4*Math.sin(c),o+(vt()-.5)*.7,a%2?"#4f9a4a":Pt(Xi),0)}}for(let[r,o]of[[-2.7,2.2],[2.7,2.2],[-2.7,-1],[2.7,-1]])i.cyl(.06,.12,1.6,r,.15,o,"#2c363d",6).lamp(.2,r,1.95,o);for(let r of[-1,1])i.at(r*7.3,.2,.6,-r*R/2,o=>{o.box(1.8,.1,.5,0,.4,0,fe).box(1.8,.5,.08,0,.6,-.26,fe).box(.1,.4,.5,-.8,0,0,"#2c363d").box(.1,.4,.5,.8,0,0,"#2c363d")})}var rr=(i,t,e)=>{i.cyl(.05,.3,1.7,t,.15,e,"#55606a",8);for(let n=0;n<3;n++)for(let s=0;s<4;s++)i.at(t,.65+n*.45,e,s*R/2+.4,r=>r.box(.34,.3,.03,0,0,.24,Pt([I,ft,ct,"#ffffff","#5fb3c4"])))},xi=(i,t,e,n,s,r,o)=>i.box(t,t*.8,t,e,n,s,r).box(t+.03,t*.82,t*.18,e,n,s,o).box(t*.18,t*.82,t+.03,e,n,s,o).ball(t*.14,e-t*.12,n+t*.9,s,o,1).ball(t*.14,e+t*.12,n+t*.9,s,o,1);function hu(i,t){let e="#2f4a5e";if(!t){At(i),i.box(8.4,3.7,6.4,0,.15,-2,qn).box(8.6,.8,6.6,0,.15,-2,e),i.at(0,0,-2,R/2,n=>n.slab([[-3.9,0],[3.9,0],[0,2.7]],9.4,0,3.8,0,I));for(let n=0;n<9;n++)i.at(-4.2+n*1.05,0,-2,R/2,s=>s.slab([[-3.98,.05],[0,2.86],[3.98,.05],[3.8,-.03],[0,2.66],[-3.8,-.03]],.1,0,3.8,0,"#b8321f"));i.at(-1.6,0,1.4,0,n=>{n.box(4.2,.9,1.2,0,.15,.3,e).box(4.4,.16,1.4,0,1.05,.3,"#ffffff").pane(0,2.1,.92,3.9,1.9).box(4.4,.2,1.4,0,3.05,.3,"#ffffff");for(let r of[-2,-.7,.7,2])n.box(.12,1.9,.14,r,1.15,.92,"#ffffff");n.at(2.02,0,.3,R/2,r=>r.pane(0,2.1,.02,1.1,1.9));let s=7;for(let r=0;r<s;r++)n.slab([[0,0],[1.3,-.6],[1.3,-.85],[0,-.2]],4.6/s,0,0,0,r%2?I:"#ffffff").fixLast(-2.3+(r+.5)*4.6/s,4,.8)}),i.door(2.6,.15,1.24,I).lamp(.16,3.7,2.8,1.5),i.at(0,0,-2,R/2,n=>n.win(0,1.5,4.22,1.8,1.4)),i.box(3.6,.9,.14,2.2,3.1,1.95,e).sign("GIFTS",3.4,.75,e,"#ffdf95",2.2,3.55,2.04),i.box(1.4,3,1.1,-2.4,4.2,-3.2,"#a8553f").box(1.6,.2,1.3,-2.4,7.2,-3.2,qn),rr(i,5.4,2.4),xi(i,.8,-5.6,.15,1.6,ct,ft),xi(i,.55,-5.4,.15,2.7,ft,I),i.box(1.5,.05,1.2,2.6,.15,2.4,"#8c2f3c"),me(i,4.2,1.9,.15,.9),i.tree(-7.2,-4,.7,.15);return}At(i),i.box(15,4.6,9,0,.15,-2.2,qn).box(15.3,.8,9.3,0,.15,-2.2,e).box(15.6,.4,9.6,0,4.7,-2.2,"#ffffff").box(15,.1,9,0,5.1,-2.2,"#8b8f90").at(0,0,-2.2,0,n=>{n.sides(15.6,9.6,(s,r,o)=>{s.box(o,.7,.2,0,5.05,r-.1,e)}),n.at(7.5,0,0,R/2,s=>{for(let r of[-2.6,0,2.6])s.arch(r,1.2,.03,1.6,1.9,"#ffffff")}).at(0,0,0,R,s=>{for(let r of[-5,-1.7,1.7,5])s.win(r,1.4,4.52,1.8,1.9)})});for(let n of[-5,5])i.store(4.4,n,.75,2.4,I,"#ffffff",2.4);i.box(5.6,7.2,3,0,.15,1.6,"#ffffff").pane(0,2.4,3.13,4.4,3.9).pane(0,5.6,3.13,4.4,1.6);for(let n of[-2.2,-.75,.75,2.2])i.box(.14,6.2,.16,n,.4,3.16,e);i.box(4.6,.3,.2,0,4.4,3.18,e).add(new Yt(2.8,2.8,3.2,22,1,!1,-R/2,R).rotateX(-R/2),0,7.35,1.6,"#8fc4d4").at(0,7.35,0,0,n=>{for(let s of[.02,1.6,3.2])n.add(new ve(2.85,.13,5,20,R),0,0,s,"#ffffff");for(let s=1;s<6;s++){let r=-2.8+s*.933;n.box(.07,Math.sqrt(2.8*2.8-r*r),.05,r,0,3.22,e)}}),i.box(6.4,1.3,.3,0,5.1,3.5,e).box(6.6,.12,.4,0,6.4,3.5,ft).box(6.6,.12,.4,0,5,3.5,ft).sign("GIFTS",6,1.1,e,"#ffdf95",0,5.75,3.67);for(let n=0;n<9;n++)i.lamp(.12,-2.8+n*.7,6.62,3.6);i.at(4.8,5.2,-3,0,n=>{n.cyl(1.9,2.2,.8,0,0,0,fe,20).cyl(1.95,1.95,.15,0,.8,0,ft,20).cyl(1.7,1.7,.12,0,.95,0,"#ffffff",20).cyl(.34,.44,1.9,.3,1,0,"#ffffff",12).cyl(.4,.42,.4,.3,1.5,0,I,12).cyl(.36,.38,.4,.3,2.3,0,I,12).cone(.5,.5,.3,3,0,I,12).pine(-.8,.1,.3,1).pine(.2,-1,.24,1),n.lamp(.2,.3,2.95,0);for(let s=0;s<10;s++)n.at(0,2.35,0,s*R/5,r=>r.add(new ve(1.85,.035,4,20,R*1.32).rotateZ(-R*.16),0,0,0,"#d5eef5"));for(let s=0;s<26;s++){let r=vt()*6.28,o=vt()*1.4;n.ball(.07,o*Math.cos(r),1.3+vt()*2.2,o*Math.sin(r),"#ffffff",0)}}),i.ac(-4.6,5.2,-4),rr(i,-3.3,4.6),rr(i,3.3,4.6),xi(i,1.1,-7,.15,4.4,I,ft),xi(i,.7,-5.9,.15,5.2,ct,"#ffffff"),xi(i,.6,-6.9,1.03,4.4,ft,I),i.box(2.6,.05,3,0,.15,5,"#8c2f3c"),Zi(i,7,4.6,.15);for(let n of[-1.9,1.9])i.topiary(n,6.3,.7,.15)}var uu={bfast:["Breakfast room",Qh],pool:["Pool",qh],conf:["Meeting rooms",tu],dine:["Restaurant",eu],roof:["Rooftop bar",nu],spa:["Spa",iu],gym:["Gym",su],park:["Parking garage",ru],kids:["Kids club",ou],lounge:["Executive lounge",au],ball:["Ballroom",cu],garden:["Garden terrace",fu],shop:["Gift shop",hu]},du={motelWorn:["Worn motel","Starter",i=>$o(i,!1)],motelNew:["Refreshed motel","Starter",i=>$o(i,!0)],inn:["Corner inn","Starter",yh],business:["Business hotel","Starter",vh],grand:["Palace hotel","Old money",Sh],chateau:["Chateau","Old money",Eh],manor:["Country manor","Old money",wh],gatehouse:["Gatehouse inn","Old money",Oh],skybridge:["Sky pool towers","Modern",Ah],stacked:["Stacked boutique","Modern",Th],designMotel:["Design motel","Modern",Fh],deco:["Art deco tower","City style",Ch],corner:["Corner hotel","City style",Rh],walkUp:["Walk-up hotel","City style",Bh],resort:["Beach tower","Resort",Mh],palazzo:["Mediterranean palace","Resort",Ih],lodge:["Mountain lodge","Alpine",Ph],skiInn:["Ski inn","Alpine",Lh],summitLodge:["Summit lodge","Alpine",Uh],bungalows:["Beach bungalows","Resort",zh],officeShop:["Rooms above a shop","Your office",Vh],officeFloor:["A floor downtown","Your office",Gh],towerRent:["Tower, rented","Your office",i=>Jo(i,!1)],towerOwn:["Tower, bought","Your office",i=>Jo(i,!0)],bank:["Bank","Places",Hh],chalet:["Ski chalet","Places",Nh],clockHall:["Clock hall","Places",Dh],ballpark:["Ballpark","Places",Zh],auction:["Auction house","Places",Xh],cityHall:["City hall","Places",Wh],library:["Library you gave","Places",Yh],hospital:["Hospital wing you gave","Places",kh],ribbon:["Ribbon cutting","Big moments",$h],moving:["Moving day","Big moments",Jh],signLift:["Your sign goes up","Big moments",Kh],...Object.fromEntries(Object.entries(uu).flatMap(([i,[t,e]])=>[[i,[t,"Add-ons",n=>e(n,!1)]],[i+"2",[t+", improved","Add-ons",n=>e(n,!0)]]])),cafe:["Coffee house","Buildings",i=>{At(i,12,14),i.box(10,7.6,9,0,.15,-1.5,"#5b7f86").box(10.2,.4,9.2,0,4,-1.5,"#f3ead6"),i.at(0,0,-1.5,0,t=>t.roof(10,9,7.7,"#f3ead6").grid(10,9,4.2,1,3,{gap:3,ww:1.5,wh:1.8}).ac(-2,8.2,-1)),i.store(4.6,-2.2,.15,3.05,"#8a5a34").store(1.9,3.8,.15,3.05,"#8a5a34").door(1.55,.15,3.05,"#8a5a34").sign("COFFEE",4,.8,"#3a2a22","#fff3cf",-2,4.75,3.2),i.table(-3.6,5,.15,"#8a5a34").table(0,5.2,.15,"#8a5a34").parasol(-3.6,5,"#8a5a34",.15),i.cyl(.6,.45,1.1,3.4,8.8,1.6,"#ffffff",16).cyl(.5,.5,.05,3.4,9.85,1.6,"#6b3f22",16).add(new ve(.32,.09,6,12),4.1,9.35,1.6,"#ffffff").box(1.6,.15,1.6,3.4,8.65,1.6,"#8a5a34"),i.bush(4.8,4.2,.5,.15,"#f0b429")}],shops:["Row of shops","Buildings",i=>{At(i,26,15),[[-8.5,8,7.4,"#d98f6c",I,"BOOKS"],[0,9,10.4,"#e8d7b4",ct,"MARKET"],[8.6,8.2,7.4,"#8fa7b5","#2c5d8f","FLOWERS"]].forEach(([t,e,n,s,r,o],a)=>i.at(t,0,-1.5,0,c=>{c.box(e,n,10,0,.15,0,s).box(e+.1,.4,10.1,0,3.9,0,"#f3ead6").grid(e,10,4.1,n>9?2:1,3,{gap:2.4,ww:1.2,wh:1.7,on:"sn"+(a===2?"e":a?"":"w")}).roof(e,10,n+.1,"#f3ead6"),c.ac(vt()*3-1.5,n+.55,-2),c.store(e-2.6,-.9,.15,5.05,r).door(e/2-1,.15,5.05,r).sign(o,3.6,.7,r,"#ffffff",-.6,4.65,5.2)}));for(let t=0;t<4;t++)i.box(1,.5,.7,6+t*1.2,.15,5.6,"#8a5a34").bush(6+t*1.2,5.6,.4,.6,["#e4586a","#f0b429","#ffffff","#a86bc8"][t]);for(let t=0;t<3;t++){i.box(1,.7,.8,-2.6+t*1.2,.15,5.6,"#a98560|deck");for(let e=0;e<6;e++)i.ball(.17,-2.9+t*1.2+e%3*.3,.95,5.45+(e>2)*.3,[I,"#f08a24","#79b34a"][t],0)}}],townhouses:["Townhouses","Buildings",i=>{At(i,26,15),["#b8674a","#d9b778","#8f5a48","#a9b5a0"].forEach((t,e)=>i.at(-9.6+e*6.4,0,-1.5,0,n=>{let s=10.6+e%2*.8;n.box(6.3,s,10,0,.15,0,t).box(6.4,.9,10.1,0,.15,0,"#cfc4b0").box(6.5,.5,10.4,0,s,0,"#f3ead6").box(6,.2,9.6,0,s+.5,0,"#777d80");for(let r=0;r<3;r++)r?n.win(-1.7,1.9+r*3.2,5.02,1.2,1.8).win(1.7,1.9+r*3.2,5.02,1.2,1.8):n.win(1.3,1.9,5.02,1.8,1.9).box(2.2,.4,.4,1.3,1.4,5.3,"#6f4428").bush(.8,5.4,.3,1.7,"#e4586a").bush(1.8,5.4,.3,1.7,"#e4586a"),n.at(0,0,0,R,o=>o.win(-1.5,1.9+r*3.2,5.02,1.2,1.6).win(1.5,1.9+r*3.2,5.02,1.2,1.6));n.door(-1.7,1.2,5.05,Pt([I,"#2f5d46",se])).box(2.2,.3,1,-1.7,3.8,5.4,"#f3ead6");for(let r=0;r<4;r++)n.box(1.7,.28,.4,-1.7,.15+(3-r)*.26,5.2+r*.4,"#d9d2c5").box(1.7,(3-r)*.26,.4,-1.7,.15,5.2+r*.4,"#c9c1b2");n.box(.9,1.7,.9,2,s+.5,-3,"#8f4731").lamp(.14,-.75,3,5.3),e===3&&n.at(0,0,0,R/2,r=>{for(let o=0;o<3;o++)r.win(-2,1.9+o*3.2,3.17,1.2,1.7).win(2,1.9+o*3.2,3.17,1.2,1.7)})}));for(let t of[-6.4,0,6.4])i.tree(t,6,.7,.15)}],office:["Office tower","Buildings",i=>{At(i,20,18);let t=14;i.box(15,t*3.1+5,13,0,.15,-1,"#4b7c98").box(16,4.6,14,0,.15,-1,"#dfe8ea"),i.at(0,0,-1,0,e=>{e.sides(15,13,(n,s,r)=>{let o=Math.round(r/1.9);for(let a=0;a<t;a++){n.box(r+.2,.28,.3,0,5+a*3.1,s,"#dfe8ea");for(let c=0;c<o;c++)n.pane((c-(o-1)/2)*r/o,6.8+a*3.1,s+.04,r/o-.25,2.4)}for(let a=0;a<=o;a++)n.box(.14,t*3.1,.26,-r/2+a*r/o,5,s,"#dfe8ea")}),e.roof(15,13,t*3.1+5.1,"#dfe8ea").ac(-3,t*3.1+5.6,-2).ac(0,t*3.1+5.6,-2).box(5,2.4,4,3.6,t*3.1+5.5,-1,"#b7c4c8").cyl(.08,.14,7,4,t*3.1+7.9,-1,I,6).lamp(.2,4,t*3.1+15,-1),e.sides(16,14,(n,s,r)=>{for(let o=0;o<4;o++)n.pane((o-1.5)*r/4,2.4,s+.04,r/4-.5,3.6)})}),i.box(5,.3,2.6,0,3.6,7.2,se);for(let e of[-7.5,7.5])i.box(2,.6,2,e,.15,7.7,"#c9c1b0").tree(e,7.7,.65,.6)}],flats:["Apartments","Buildings",i=>{At(i,22,17,"#8fbf6b|lawn"),i.box(22,.06,3,0,.15,6.9,Pe).box(18,19.4,11,0,.15,-1.5,"#e2c9a6").box(18.2,.8,11.2,0,.15,-1.5,"#b99a70"),i.at(0,0,-1.5,0,t=>{t.grid(18,11,.6,6,3.15,{gap:3,ww:1.4,wh:1.7,on:"enw"}).roof(18,11,19.5,"#a5583c").ac(3,20,-2);for(let e=0;e<6;e++)for(let n=0;n<5;n++){let s=-7.2+n*3.6,r=.5+e*3.15;!e&&n===2||(e&&n%2===0?(t.box(3.1,.2,1.5,s,r,6.2,"#f7f0e2").rail(3,s,r+.2,6.85,"#a5583c").pane(s,r+1.3,5.54,1.9,2.2).box(.08,2.2,.1,s,r+.2,5.56,"#fff"),vt()>.4&&t.bush(s+1,6.4,.3,r+.2,Pt(["#e4586a","#f0b429"]))):t.win(s,r+1,5.52,1.4,1.7))}t.cyl(1.7,1.7,2.6,-5.5,21,-1.5,"#a98560|deck",14).add(new jn(2,1.2,14),-5.5,24.2,-1.5,"#6f5a44");for(let[e,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.box(.2,1.4,.2,-5.5+e,19.8,-1.5+n,"#6f4428");t.door(-.55,.3,5.6,"#2f5d46").door(.55,.3,5.6,"#2f5d46").box(3.6,.3,1.8,0,2.9,6.3,"#a5583c")}),i.tree(-9,6,.8,.15).tree(9,6,.75,.15)}],gas:["Gas station","Buildings",i=>{At(i,24,17,Pn),i.box(9,3.9,6.5,-6,.15,-4.6,"#f3ead6").box(9.4,.8,6.9,-6,4,-4.6,I).ac(-7,4.8,-5).pane(-7.4,2,-1.3,4.4,2.4).box(.1,2.4,.1,-7.4,.8,-1.27,"#fff").door(-3.4,.15,-1.25,se).sign("SNACKS",3.6,.6,I,"#fff3cf",-6.6,4.4,-1.13),i.box(14,.9,8,3.6,5,2.4,"#ffffff").box(14.1,.35,8.1,3.6,5.15,2.4,I);for(let t of[-.6,7.8]){i.box(.5,4.9,.5,t,.15,2.4,"#cfd6d8").box(3.4,.2,1.4,t,.15,2.4,"#d9d2c5");for(let e of[-1,1])i.box(.8,1.7,.7,t+e,.35,2.4,I).box(.6,.5,.74,t+e,1.2,2.4,"#24343f");i.lamp(.25,t+1.5,4.95,2.4).lamp(.25,t-1.5,4.95,2.4)}i.at(3.4,.15,4.6,0,t=>ee(t,"#2c5d8f")),i.box(.3,6,.3,10.8,.15,7,"#cfd6d8").box(2.6,2.6,.3,10.2,5.5,7,"#ffffff").sign("GAS",2.4,1.4,I,"#ffffff",10.2,7.2,7.17,.34)}],sedan:["Car","Vehicles",i=>ee(i,I)],taxi:["Taxi","Vehicles",i=>{ee(i,"#f0b51f"),i.box(.35,.25,.9,-.2,1.62,0,"#ffffff");for(let t of[.97,-.97])for(let e=0;e<12;e++)i.box(.18,.14,.02,-1.2+e*.2,.78+e%2*.14,t,"#22272c")}],shuttle:["Hotel shuttle","Vehicles",i=>{i.slab([[-2.9,.4],[2.9,.4],[2.95,1.3],[2.3,2.5],[2.1,2.6],[-2.9,2.6]],2.1,0,0,0,"#ffffff",.08).box(5.7,.35,2.14,0,.85,0,ct);for(let t of[1.07,-1.07])for(let e=0;e<5;e++)i.box(.85,.8,.04,-2.3+e*.98,1.5,t,"#2b3f4c");i.slab([[2.96,1.35],[2.36,2.42],[2.42,2.44],[3,1.37]],1.8,.02,0,0,"#2b3f4c"),Un(i,1.9,1.05),i.box(.06,.22,.4,2.97,.8,.7,"#fff7d6").box(.06,.22,.4,2.97,.8,-.7,"#fff7d6").box(2.4,.3,1.5,-.6,2.6,0,"#cfd6d8").brand("STARLITE",2.6,.34,ct,"#ffffff",0,1.03,1.1)}],truck:["Delivery truck","Vehicles",i=>{i.box(4.4,2.5,2.2,-1.1,.75,0,"#f3ead6").box(4.42,.4,2.22,-1.1,1.6,0,"#e07a2e").slab([[1.2,.45],[3,.45],[3.05,1.3],[2.5,2.3],[1.2,2.3]],2,0,0,0,"#e07a2e",.07);for(let t of[1.02,-1.02])i.box(.8,.7,.04,1.9,1.4,t,"#2b3f4c");i.slab([[3.06,1.35],[2.56,2.2],[2.62,2.22],[3.11,1.37]],1.7,.02,0,0,"#2b3f4c").box(6,.25,1.8,-.2,.5,0,"#3a4147"),Un(i,2,1.05)}],guest:["Guest with suitcase","People",i=>{Yi(i,"#e9a820","#2c4a66","#6b4026","#c68a5e"),i.box(.42,.6,.24,.55,.1,.1,I).box(.05,.5,.05,.42,.7,.1,"#55606a").box(.05,.5,.05,.68,.7,.1,"#55606a").box(.3,.05,.05,.55,1.18,.1,"#55606a").cyl(.33,.33,.04,0,1.68,0,"#f3e2b8",14).cyl(.2,.22,.16,0,1.7,0,"#f3e2b8",12)}],bellhop:["Bellhop with cart","People",i=>{Yi(i,I,"#24303a","#2c221e","#8d5b3c"),i.cyl(.17,.17,.16,0,1.68,0,I,12).box(.06,.5,.02,0,.92,.19,ft),i.at(1.4,0,0,0,t=>{t.box(1.5,.1,.8,0,.22,0,"#8c2f3c");for(let e of[-.7,.7]){t.cyl(.035,.035,1.4,e,.3,0,ft,6);for(let n of[-.3,.3])t.ball(.11,e*.85,.11,n,"#22272c",1)}t.add(new ve(.7,.035,5,14,R),0,1.7,0,ft).box(.55,.5,.4,-.3,.32,0,"#2c5d8f").box(.45,.36,.4,.32,.32,0,"#a98560|deck").box(.4,.3,.35,-.25,.82,0,ct)})}],housekeeper:["Housekeeper with cart","People",i=>{Yi(i,ct,ct,"#8b8b8b","#f0c9a4"),i.box(.36,.5,.05,0,.72,.27,"#ffffff").at(1.3,0,0,0,t=>{t.box(1.2,.8,.6,0,.2,0,"#e6e4dc").box(1.24,.06,.64,0,1,0,"#8b9498").box(.45,.28,.45,-.3,1.06,0,"#ffffff").box(.4,.2,.4,.3,1.06,0,"#a9d9e0").cyl(.05,.05,.3,.1,1.06,.2,"#5fae52",6).box(.3,.7,.5,.75,.3,0,"#e9a820");for(let e of[-.45,.45])t.ball(.1,e,.1,.25,"#22272c",1).ball(.1,e,.1,-.25,"#22272c",1)})}],tree:["Street tree","Street",i=>i.box(2.2,.12,2.2,0,0,0,"#8a6a48").tree(0,0,1,.1)],palm:["Palm","Street",i=>i.palm(0,0,1)],pine:["Pine","Street",i=>i.pine(0,0,1)],lamp:["Street lamp","Street",i=>i.cyl(.22,.3,.5,0,0,0,"#2c363d").cyl(.07,.1,4.4,0,.5,0,"#2c363d",8).box(1.8,.08,.08,0,4.7,0,"#2c363d").cyl(.1,.26,.22,-.85,4.45,0,"#2c363d").cyl(.1,.26,.22,.85,4.45,0,"#2c363d").lamp(.22,-.85,4.36,0).lamp(.22,.85,4.36,0).ball(.13,0,5,0,ft)],bench:["Bench and planter","Street",i=>{for(let t=0;t<4;t++)i.box(2.2,.07,.13,0,.48,-.22+t*.16,"#a8713f");for(let t=0;t<3;t++)i.box(2.2,.13,.06,0,.66+t*.18,-.33,"#a8713f");for(let t of[-.9,.9])i.box(.08,.48,.6,t,0,0,"#2c363d").box(.08,.7,.07,t,.48,-.37,"#2c363d");i.box(1.1,.6,.9,2,0,0,"#c9c1b0").bush(2,0,.55,.55,"#e4586a")}],fountain:["Fountain","Street",i=>{i.cyl(3.8,4,.8,0,0,0,"#efe6d3",28).cyl(3.4,3.4,.06,0,.76,0,"#4fb9d3",28).cyl(.4,.7,1.7,0,.7,0,"#efe6d3",14).cyl(1.8,.5,.5,0,2.3,0,"#efe6d3",20).cyl(1.6,1.6,.04,0,2.79,0,"#7fd3e4",20).cyl(.2,.35,1,0,2.7,0,"#efe6d3").cyl(.8,.25,.35,0,3.6,0,"#efe6d3",16).ball(.26,0,4.15,0,ft);for(let t=0;t<8;t++){let e=t*R/4;i.at(0,0,0,e,n=>n.slab([[1.7,2.7],[2.2,2.5],[2.5,1.7],[2.6,.8],[2.45,.8],[2.3,1.7],[2.05,2.35],[1.7,2.55]],.16,0,0,0,"#c9eff6"))}}],busstop:["Bus stop","Street",i=>{i.box(5,.12,2,0,0,0,Pe);for(let t of[-2.2,2.2])i.box(.12,2.6,.12,t,.12,-.8,"#2c363d").box(.12,2.6,.12,t,.12,.5,"#2c363d");i.box(5,.14,1.9,0,2.7,-.1,ct).box(4.2,1.9,.05,0,.5,-.82,"#a9d9e0").box(2.8,.1,.5,-.5,.55,-.5,"#a8713f").box(.1,.45,.4,-1.6,.12,-.5,"#2c363d").box(.1,.45,.4,.6,.12,-.5,"#2c363d").box(.1,3.2,.1,2.9,0,.7,"#2c363d").sign("BUS",.9,.7,"#2c5d8f","#ffffff",2.9,2.9,.77,.14)}],hydrant:["Hydrant and mailbox","Street",i=>{i.cyl(.2,.22,.7,0,0,0,I).dome(.21,0,.7,0,I).cyl(.28,.28,.07,0,.1,0,I).box(.62,.16,.16,0,.4,0,"#cfd6d8"),i.box(.75,1,.65,1.6,.25,0,"#2c5d8f").add(new Yt(.325,.325,.75,14,1,!1,0,R).rotateZ(R/2),1.6,1.25,0,"#2c5d8f").box(.5,.07,.05,1.6,1.1,.33,"#16283a");for(let t of[1.3,1.9])for(let e of[-.25,.25])i.box(.07,.25,.07,t,0,e,"#16283a")}],crane:["Tower crane","Building work",i=>{i.box(5,.8,5,0,0,0,"#aeb1ad");let t="#f0b51f",e=(n,s,r)=>{for(let o=0;o<n;o++)r(o,s)};for(let n of[-.7,.7])for(let s of[-.7,.7])i.box(.18,34,.18,n,.8,s,t);for(let n=0;n<17;n++)for(let s=0;s<4;s++)i.at(0,.8+n*2,0,s*R/2,r=>r.box(1.4,.1,.1,0,0,.7,t).slab([[-.7,0],[-.58,0],[.7,2],[.58,2]],.08,0,0,.7,t));i.box(2.4,.5,2.4,0,34.8,0,"#55606a").box(1.6,1.9,1.5,1.3,35.3,1.2,"#ffffff").pane(1.3,36.4,1.98,1.2,1),i.box(26,.16,.16,10,35.4,.6,t).box(26,.16,.16,10,35.4,-.6,t).box(24,.16,.16,9,37,0,t);for(let n=0;n<13;n++)i.slab([[0,0],[.14,0],[1,1.6],[.86,1.6]],.1,-2.8+n*2,35.4,.3,t).slab([[1,1.6],[1.14,1.6],[2,0],[1.86,0]],.1,-2.8+n*2,35.4,.3,t).box(.1,.1,1.2,-2.8+n*2,35.4,0,t);i.box(.3,4.6,.3,0,35.3,0,t).box(7,.3,1.4,-5,35.3,0,t).box(2.4,2.2,1.6,-7.4,33.4,0,"#8b9498").slab([[0,0],[.1,0],[15,-2.8],[14.8,-2.8]],.08,0,39.8,0,"#3a4147").slab([[0,0],[-.1,0],[-7.6,-4.2],[-7.4,-4.2]],.08,0,39.8,0,"#3a4147").box(.07,14,.07,17,21.4,0,"#3a4147").box(1,.5,.5,17,21,0,I).box(3.6,.3,.5,17,19.6,0,"#d8553e").lamp(.22,0,40.1,0)}]};function Un(i,t,e){for(let n of[-t,t])for(let s of[-e,e])i.add(new Yt(.4,.4,.24,14).rotateX(R/2),n,.4,s-Math.sign(s)*.08,"#22272c").add(new Yt(.2,.2,.26,10).rotateX(R/2),n,.4,s-Math.sign(s)*.07,"#cfd6d8")}function ee(i,t){i.slab([[-2.15,.35],[2.15,.35],[2.2,.75],[1.95,.98],[1.05,1.08],[-1.7,1.12],[-2.15,1]],1.86,0,0,0,t,.08).slab([[-1.65,1.05],[1.15,1.05],[.5,1.62],[-1.15,1.62]],1.62,0,0,0,"#2b3f4c",.05).box(1.55,.07,1.5,-.33,1.63,0,t).box(.09,.55,1.68,-.3,1.07,0,t),Un(i,1.35,.92);for(let e of[-.62,.62])i.box(.07,.16,.36,2.22,.68,e,"#fff7d6").box(.07,.16,.36,-2.22,.78,e,"#b3261a");i.box(.08,.14,1.7,2.2,.4,0,"#cfd6d8")}function Yi(i,t,e,n,s){for(let r of[-.11,.11])i.box(.17,.68,.2,r,.05,0,e).box(.18,.08,.3,r,0,.04,"#2a2422");i.cyl(.2,.26,.62,0,.7,0,t,10).ball(.2,0,1.52,0,s,2).add(new Vi(.215,12,6,0,R*2,0,R*.5),0,1.54,-.03,n);for(let r of[-.3,.3])i.cyl(.065,.06,.55,r,.72,.03,t,7).ball(.07,r,.7,.03,s,1)}var pu={motelWorn:1,motelNew:1,inn:2,business:3,gatehouse:1,manor:2,grand:3,chateau:3,designMotel:1,stacked:2,skybridge:3,walkUp:1,corner:2,deco:3,bungalows:1,palazzo:2,lodge:2,resort:3,skiInn:1,summitLodge:3};var Bd=Object.entries(du).map(([i,[t,e]])=>({id:i,name:t,group:e,size:pu[i]})).sort((i,t)=>i.group===t.group&&i.size&&t.size?i.size-t.size:0);var mu=Math.PI/2,gu={avalon:{arch:[[-76.2,-236,0,19.4],[-150,-55.1,0,25.4],[-31.3,81.5,1.73,18.4]]},pine:{arch:[[-56.2,71.5,0,20.5],[-67.2,11.5,0,20.5],[82.8,-106.5,0,16.4]],lamps:{"1,3":[-6,15,37],"2,3":[-7,15]}},kings:{arch:[[-5.2,-55.5,0,18.4],[-150.2,50.5,0,14.5],[131.8,99.5,0,12.4]],lamps:{"0,1":[-7,15,41],"0,4":[-7,15,37.5],"1,1":[-7,15,37.5],"2,1":[-7,15,37.5],"2,2":[-7,15,37.5]}},millbrook:{arch:[[-16.74,-112,0,17.4],[-109.5,61.03,1.69,16.4],[-26.86,234.84,1.51,14.4]]},calder:{arch:[[-20.2,16,0,13.5],[38.8,-104.5,0,12.4],[275.8,16,0,13.5]],lamps:{"1,3":[-7,15,41]}},merrin:{arch:[[-140.2,-32.5,0,20.5],[97.8,-95.5,0,26.4],[232.8,53.5,0,24.5]],lamps:{"2,2":[-7,19,37]}},mesa:{arch:[[119.8,-103.5,0,10.4],[365.8,16.5,0,22.5],[119.8,79.5,0,28.5]],lamps:{"0,0":[-7,13,37],"0,1":[-7,13,37],"1,0":[-7,13,37],"1,1":[-7,13,37],"1,2":[-7,13,37],"1,3":[-7,13,37],"1,4":[-7,13,37],"2,0":[-7,13,37],"2,1":[-7,13,37],"2,2":[-7,13,37],"2,3":[-7,13,37],"2,4":[-7,13,37]}},halden:{arch:[[-58.2,-100.5,0,12.4],[224.8,70.5,0,14.5],[-36.2,70.5,0,14.5]],lamps:{"0,0":[-7,15,36],"0,2":[-7,15,37.5],"1,1":[-7,15,37.5],"2,2":[-7,15,43.5],"2,3":[-7,15,37.5]}},frost:{arch:[[-156.2,-108.5,0,12.4],[-37.2,-108.5,0,12.4],[-11.2,93.5,0,12.4]],lamps:{"2,1":[-7,14,37]}},vine:{arch:[[-6.2,-82.5,0,12.4],[49.8,132.5,0,14.4],[229.8,25.5,0,12.5]],lamps:{"0,2":[-7,15,38],"2,1":[-7,14,37]}},brisa:{arch:[[67.8,18.5,0,14.5],[-72.2,-108.5,0,12.4],[-47.2,148.5,0,14.4]],lamps:{"1,2":[-7,16,37],"2,3":[-7,15,41]}},carrow:{arch:[[59.5,-122,1,12.5],[-56.2,-10.5,0,12.5],[43.5,22,1,12.5]],lamps:{"0,0":[-7,13,37],"0,1":[-7,13,37],"0,2":[-7,13,37],"0,4":[-7,13,37],"1,0":[-7,13,37],"1,2":[-7,13,37],"1,3":[-7,13,37],"1,4":[-7,13,37],"2,0":[-7,13,37],"2,1":[-7,13,37],"2,3":[-7,13,37],"2,4":[-7,13,37]}},silver:{arch:[[-13,-44,1,21],[240.5,-101,1,26.4],[-115,81,1,21]]},coral:{arch:[[-38.2,-96.5,0,12.4],[131.8,97.5,0,12.4],[381.8,-76.5,0,12.4]],lamps:{"0,0":[-7,15,40]}},aurelia:{arch:[[-60.2,-108.5,0,12.4],[-40.2,46,0,15.5],[188.8,-56.5,0,12.4]],lamps:{"0,4":[-7,15,37.5],"1,3":[-7,15,37.5],"2,0":[-7,15,37.5]}}},xu=[-7,15,37],Ji=19.7;var ea=([i,t,e,n])=>[-n/2,n/2].map(s=>e===1?[i+s,t]:e?[i+s*Math.cos(e),t-s*Math.sin(e)]:[i,t+s]),na=(i,t,e,n,s=gu[i].lamps)=>{let[r,o,a=0]=t[e][n];return((s||{})[e+","+n]||xu).map(c=>a===mu?[r+Ji,o-c,a]:a?[r+c*Math.cos(a)+Ji*Math.sin(a),o-c*Math.sin(a)+Ji*Math.cos(a),a]:[r+c,o+Ji,a])};var ht=gt/4,ts=Math.SQRT1_2,as=(i,t)=>[(i+t)*ts,(t-i)*ts],ge=(i,t)=>[(i-t)*ts,(i+t)*ts],_t=Math.sin,Et=Math.cos,ut=-.05,Ue=[0,92],A=(i,t=0)=>as(Ue[0]+i*Et(ut)-t*_t(ut),Ue[1]+i*_t(ut)+t*Et(ut)),pn=[[250,172],[470,300]],Rt=(i,t,e=0)=>A((pn[i][0]+e)*_t(t),-(pn[i][1]+e)*Et(t)),je=[0,112,224,336,448,560],dr=[92,182,272],Mt=40,Ne=i=>-238+i/272*268,sa=(i,t=90)=>Array.from({length:15},(n,s)=>Rt(i,(-t+2*t*s/14)*gt/180)),we=_u([["avenue",0,17,[A(-1100),A(-600),A(0),A(600),A(1100)]],["ring1",1,12,sa(0)],["ring2",1,12,sa(1)],["ring3",1,10,Array.from({length:15},(i,t)=>Rt(1,(-70+t*10)*gt/180,124))],...[-64,-24,24,64].map((i,t)=>["ray"+t,1,9,[Rt(1,i*gt/180),Rt(1,i*gt/180,124),Rt(1,i*gt/180,300),Rt(1,i*gt/180,540)]]),["spoke0",1,9,[Rt(0,-1.12),Rt(1,-1.12)]],["spoke1",1,9,[Rt(0,1.12),Rt(1,1.12)]],["broad",2,13,[A(Ne(0),0),A(Ne(136),136),A(Ne(272),272),A(Ne(330),330)]],...dr.map((i,t)=>["g"+t,2,9,[A(Ne(i),i),A(Mt+je[2],i),A(Mt+je[5],i)]]),...je.map((i,t)=>["h"+t,2,9,t?[A(Mt+i,0),A(Mt+i,92),A(Mt+i,182),A(Mt+i,272)]:[A(Mt,0),A(Mt,92),A(Mt,182),A(Mt,272)]]),["villa",2,9,[A(-560,0),A(-566,90),A(-520,180),A(-420,232),A(-300,262),A(-170,300),A(-40,330),A(Ne(330),330)]],["garden",2,8,[A(-330,0),A(-322,80),A(-300,170),A(-300,262)]],...[250,385,520].map((i,t)=>["oring"+t,1,10,Array.from({length:17},(e,n)=>Rt(1,(-1+n/8)*[74,79,84][t]*gt/180,i))]),...[-44,0,44].map((i,t)=>["oray"+t,1,9,[Rt(1,i*gt/180,124),Rt(1,i*gt/180,300),Rt(1,i*gt/180,540)]]),...[395,490,585,680,775,870].map((i,t)=>["os"+t,2,t?9:13,[A(-930,i),A(-300,i),A(300,i),A(930,i)]]),...[-790,-650,-510,-370,-230,-90,50,190,330,470,610,750].map((i,t)=>["ov"+t,2,9,[A(i,395),A(i,640),A(i,870)]]),["olink0",2,9,[A(Mt+je[1],272),A(190,395)]],["olink1",2,9,[A(Mt+je[3],272),A(330,395)]],["olink2",2,9,[A(Mt+je[5],272),A(610,395)]],["olink3",2,9,[A(Ne(330),330),A(50,395)]],["owest",2,9,[A(-930,0),A(-930,395),A(-930,870)]],["oeast",2,9,[A(930,0),A(930,395),A(930,870)]],["omid",2,9,[A(800,0),A(800,200),A(800,395)]],["ocross",2,9,[A(Mt+je[5],182),A(800,210),A(930,210)]]]),pr=[[[-1900,-1900],[1900,-1900],[1900,1900],[-1900,1900]].map(i=>as(...i))],da=42,Bt=Lr(we,pr,da),bt=Bt.G,es=A(0,-74);Bt.box(es[0],es[1]+2,86,62,0);var pa=as(-545,425);bt.take(...pa,92,70,ht);bt.take(...as(-521,340),14,104,ht);var ur=Bt.box(...Rt(0,.13,54),52,42,ht-ut),mr=Bt.lots([[-720,-624,-528,-406,-310,310,406,528,624,720].map(i=>["avenue",A(i)]),[...[-.95,-.53,.53,.95].map(i=>["ring1",Rt(0,i)]),...[-.57,-.19,.19,.57,.79].map(i=>["ring2",Rt(1,i)])],[["g0",A(Mt+56,92)],["g0",A(Mt+168,92)],["g0",A(Mt+392,92)],["g1",A(Mt+56,182)],["g1",A(Mt+280,182)],["g1",A(Mt+504,182)],["g2",A(Mt+168,272)],["g2",A(Mt+392,272)],["villa",A(-180,300)]]]),br=Bt.box(...A(-446,132),100,84,ht-ut),ns=Bt.rent([["g0",A(Mt+280,92)],["g1",A(Mt+168,182)],["ring2",Rt(1,-.335)],["g0",A(Mt+504,92)],["g1",A(Mt+392,182)],["g2",A(Mt+56,272)],["g2",A(Mt+280,272)],["g2",A(Mt+504,272)],["ring2",Rt(1,.335)],["villa",A(-360,246)],["villa",A(-250,280)],["villa",A(-60,326)]]),ue={hall:Bt.on("ring2",Rt(1,0),72,38),bank:Bt.on("ring2",Rt(1,-.8),72,38),deals:Bt.box(...A(-186,172),72,38,ht-ut),school:Bt.box(...A(-392,44),34,32,ht-ut),library:Bt.box(...A(-440,44),34,32,ht-ut),wing:Bt.box(...A(-488,44),34,32,ht-ut)},ji=Bt.box(...A(-254,66),72,38,ht-ut),dn=[A(-752,176),118,62],Su=Bt.box(...A(706,120),118,84,ht-ut);Bt.box(...A(-752,176),262,150,ht-ut);var wu=Bt.plan(mr,ns,br,[A(-60,-60),A(100,-240),A(200,160)],{far:{}}),Lt="#e6dac0",et="#f3ead6",ze="#a9763f",ot="#e3b04b",Be="#1e2a36",_r="#6fa253",Zt="#6b2f56",Wt="#c22f3a",De="#dccfb4",yi={night:{value:0},snow:{value:0},green:{value:new dt.Color(_r)},haze:{value:new dt.Color("#ecdcb8")}},qi=new dt.MeshStandardMaterial({vertexColors:!0,roughness:.85,shadowSide:dt.DoubleSide});function is(i){let t=[],e=[],n=[],s=new dt.Color,r=(l,f,h,u,d,p=1,m=0,x=1)=>{s.set(u);for(let[y,w]of[l,f,h].entries()){let b=p+(1-p)*Math.min(1,(w[1]-m)/x);t.push(...w),e.push(s.r*b,s.g*b,s.b*b),n.push(...d[y])}},o=(l,f,h,u,d,p=0,m=1,x=1)=>{let y=[[0,0,p,x],[m,0,p,x],[m,x,p,x],[0,x,p,x]],w=l[1],b=u[1]-l[1]||1,S=b>6?.84:1;r(l,f,h,d,[y[0],y[1],y[2]],S,w,b),r(l,h,u,d,[y[0],y[2],y[3]],S,w,b)},a={box(l,f,h,u,d,p,m,x=0,{top:y=x?6:0,roof:w=m,pitch:b=3.2,floor:S=3.6,east:T=!0}={}){let D=u+l/2,U=p+h/2,B=u-l/2,L=p-h/2,V=d+f,q=pt=>Math.max(1,Math.round(pt/b)),st=x?Math.max(1,Math.round(f/S)):1;return o([B,d,U],[D,d,U],[D,V,U],[B,V,U],m,x,q(l),st),T&&o([D,d,U],[D,d,L],[D,V,L],[D,V,U],m,x,q(h),st),y!==null&&o([B,V,U],[D,V,U],[D,V,L],[B,V,L],w,y),a},taper(l,f,h,u,d,p,m,x,y,w=0){let b=(S,T,D)=>D?[p+S*u/2,m+h,x+T*d/2]:[p+S*l/2,m,x+T*f/2];return o(b(-1,1),b(1,1),b(1,1,1),b(-1,1,1),y,w),o(b(1,1),b(1,-1),b(1,-1,1),b(1,1,1),y,w),u>.4&&o(b(-1,1,1),b(1,1,1),b(1,-1,1),b(-1,-1,1),y,w),a},add(l,f,h=0){l=l.index?l.toNonIndexed():l;let u=l.attributes.position,d=[0,0,h,0],p=m=>[u.getX(m),u.getY(m),u.getZ(m)];for(let m=0;m<u.count;m+=3)r(p(m),p(m+1),p(m+2),f,[d,d,d]);return a},cyl(l,f,h,u,d,p,m,x=8,y=0){return a.add(new dt.CylinderGeometry(l,f,h,x,1,!0).translate(u,d+h/2,p),m,y).add(new dt.CircleGeometry(l,x).rotateX(-Math.PI/2).translate(u,d+h,p),m,y)},tank(l,f,h,u=1){return a.cyl(1.5*u,1.5*u,2.6*u,l,f+1.5*u,h,"#8a5f3c",6).taper(3.2*u,3.2*u,1.3*u,.1,.1,l,f+4.1*u,h,"#5d4632").box(2*u,1.5*u,2*u,l,f,h,"#4c4038",0,{top:null})}};i(a);let c=new dt.BufferGeometry;return c.setAttribute("position",new dt.Float32BufferAttribute(t,3)),c.setAttribute("color",new dt.Float32BufferAttribute(e,3)),c.setAttribute("win",new dt.Float32BufferAttribute(n,4)),c.computeVertexNormals(),c}var Kt="#ffffff",he="#fff2d8",Nn="#b98a52",ra=[i=>{i.box(35,12,33,0,0,0,Kt,1).box(28.8,34,25.6,0,12,-1,Kt,1).box(22.4,24,19.2,0,46,-2,Kt,1).box(16,16,12.8,0,70,-3,Kt,1).taper(16,12.8,14,2,2,0,86,-3,Nn);for(let[t,e,n,s]of[[35.8,11,33.8,0],[29.6,45,26.4,-1],[23.2,69,20,-2],[16.8,85,13.6,-3]])i.box(t,1.6,n,0,e,s,he,0,{top:6});i.box(.9,9,.9,0,98,-3,ot)},i=>{i.box(34,9,30,0,0,0,he,3,{floor:4.5,pitch:4}).box(32,83,19,0,9,-3,Kt,1).box(12.8,91,3,0,9,7,Kt,1).box(33,1.4,20,0,92,-3,he,0,{top:6,roof:"#b5aa98"}).box(12,.4,12,9,93.2,-2,_r,4);for(let t of[-16.2,-6.8,6.8,16.2])i.box(1.2,87,1.6,t,9,6.8,he);i.box(9,6,8,5,93,-5,Kt,0,{top:6}).tank(-9,93,-4,1.4)},i=>{i.box(26,16,26,0,0,0,Kt,1).box(19.2,58,19.2,0,16,0,Kt,1).box(16,16,16,0,74,0,Kt,1);for(let t of[-1,1])i.box(1.6,74,1.6,t*9.8,16,9.8,Nn).box(1.6,74,1.6,9.8,16,t*9.8,Nn);i.box(9.6,8,9.6,0,90,0,Kt,1).taper(9.6,9.6,12,.6,.6,0,98,0,ot).box(.7,12,.7,0,108,0,Nn)},i=>{i.box(30,7,28,0,0,0,"#d8c6a4",3,{floor:3.5,pitch:4}).box(25,84,22,0,7,-1,"#8fa9b4",2,{pitch:3.2,floor:4}).box(14,9,13,0,91,-2,"#8fa9b4",2,{floor:4.5});for(let[t,e]of[[-12.6,10.2],[12.6,10.2],[12.6,-12],[0,10.2]])i.box(1.1,88,1.1,t,7,e,Nn);i.box(26,1.2,23,0,90.4,-1,Nn,0,{top:4,roof:Kt})}].map(is),oa=[i=>{i.box(15,12,13,0,0,0,Kt,1,{floor:3.4}).box(15.6,.6,13.6,0,11.7,0,he).taper(15.2,13.2,3.6,12.4,10.4,0,12.3,0,"#6d7c89").box(12,.2,10,0,15.9,0,"#8d969c",0,{top:6}).box(1,2.2,1.4,-5,14.6,-1,"#c79a74").box(14.6,1,1.2,0,3.2,6.9,Wt);for(let t of[-4.4,0,4.4])i.box(1.7,1.7,1.2,t,12.8,5.9,he)},i=>{i.box(15,14,13,0,0,0,Kt,1,{floor:3.4,top:6,roof:"#e4d7bd"}).box(15.6,.5,13.6,0,13.6,0,he,0,{top:6,roof:"#e4d7bd"}).box(8,.5,7,-2,14.1,0,_r,4).box(3,2,3,5,14.1,-3,he);for(let t of[-4,4])i.box(2.4,11,.9,t,2.6,6.8,he,1,{floor:3.4});i.box(14.6,.9,1.3,0,2.6,7,"#2f6a72")},i=>{i.box(15,11,13,0,0,0,Kt,1,{floor:3.4,top:6,roof:"#e9dcc0"}).box(15.6,.6,13.6,0,10.8,0,he,0,{top:6,roof:"#e9dcc0"}).box(9,3,8,0,11.4,-1,Kt,1).taper(9.6,8.6,1.6,7,6,0,14.4,-1,Nn);for(let t of[-7,-3.5,0,3.5,7])i.box(.7,10,.7,t,.4,6.8,he);i.box(14.6,.8,1.3,0,3,7,ot)},i=>{i.box(15,12,13,0,0,0,Kt,1,{floor:3.4}).box(15.6,.6,13.6,0,11.7,0,he).taper(15,13,2.6,11,9,0,12.3,0,"#7c6a72").cyl(2.7,2.7,14,5.4,0,4.4,he,8).cyl(.2,3,4,5.4,14,4.4,ot,8)},i=>{i.box(11,9,8,0,0,-1,Kt,1,{floor:4.5}).taper(12,9,4.6,5,.5,0,9,-1,"#6d7c89").box(4,6,3,-2,0,4,he,1,{floor:6}).taper(4.6,3.6,2.4,.5,3,-2,6,4,"#8a5a48").box(15,1,.6,0,0,6.3,"#4a8a4c").box(1,11,1,3.6,0,-2,"#b98f6a")}].map(is),Eu=i=>{let t="#b07c44",e=(n,s,r,o,a)=>{for(let c=0;c<=a;c++){let l=-1+2*c/a;i.box(.9,o,1,l*n/2,r,s/2+.3,t).box(1,o,.9,n/2+.3,r,l*s/2,t),(c%2===0||a<3)&&i.taper(1.5,1.5,4.4,.1,.1,l*n/2,r+o,s/2+.3,ot).taper(1.5,1.5,4.4,.1,.1,n/2+.3,r+o,l*s/2,ot)}};i.box(48,1,36,0,0,0,et).box(44,.8,33,0,1,0,et).box(35.2,13,28.8,0,1.8,0,Lt,3,{floor:13,pitch:5}).box(36.6,1.6,30.2,0,14.4,0,et,0,{top:6}),[[28.8,25.6,16,38,6],[22.4,19.2,54,30,4],[16,16,84,24,4],[9.6,9.6,108,15,2]].forEach(([n,s,r,o,a])=>{i.box(n,o,s,0,r,0,"#fff3da",7).box(n+1.2,1.3,s+1.2,0,r+o-1,0,et,0,{top:6}),e(n,s,r,o+.4,a)}),i.box(7.2,5,7.2,0,123,0,ot,5).box(8.6,.9,8.6,0,128,0,ot);for(let[n,s]of[[-1,1],[1,1],[1,-1],[0,1],[1,0]])i.taper(1.4,1.4,11,.1,.1,n*3.7,128.6,s*3.7,ot,5);i.taper(5.6,5.6,15,.8,.8,0,128.8,0,ot,5).add(new dt.IcosahedronGeometry(1.5,1).translate(0,145,0),ot,5).box(.5,13,.5,0,145,0,ot,5)};var On=(i,t,e,n,s,r=.7,o=et)=>i.add(new dt.CylinderGeometry(r*.85,r,s,7,1,!0),t,e+s/2,n,o,.85).box(r*2.5,.5,r*2.5,t,e+s-.3,n,o),ss=(i,t,e,n,s,r,o=3.2,a=1.5,c=2.1,l="se")=>i.sides(t,e,(f,h,u)=>{let d=Math.floor((u-1)/o);for(let p=0;p<s;p++)for(let m=0;m<d;m++)f.pane((m-(d-1)/2)*o,n+p*r+r*.5,h+.06,a,c)},l),Qe=(i,t,e,n,s,r,o,a=Lt,c="#b9ad95")=>i.box(t,e,n,s,r,o,a).box(t+.8,.8,n+.8,s,r+e,o,et).box(t-.6,.1,n-.6,s,r+e+.8,o,c),ma=(i,t,e,n=1,s=0)=>i.box(1.1*n,.8*n,1.1*n,t,s,e,Lt).cone(.8*n,3*n,t,s+.8*n,e,"#4a7a4a",7),gr=(i,t,e,n,s,r)=>i.box(.16,r,.16,t,e,n,et).box(2.2,1.3,.08,t+1.1,e+r-1.4,n,s).box(.3,.3,.3,t,e+r,n,ot),yr=(i,t,e,n,s,r,o,a=et)=>{for(let c=0;c<n;c++)i.box(t,.4*(n-c),e,s,r,o+c*e,a)};function Au(i){i.box(72,.15,37,0,0,0,De),Qe(i,48,13,25,0,.1,-4.5),yr(i,48,1,5,0,.1,9.4),i.box(48,1.6,4.4,0,11,10,et).slab([[-25,0],[25,0],[0,5.6]],4.6,0,12.6,10,Lt).ball(1.5,0,14.6,12.4,ot,1);for(let t=0;t<10;t++)On(i,-22+t*4.89,1.6,10.8,9.6,.85);for(let t=0;t<9;t++)i.pane(-19.6+t*4.89,6,8.1,2.4,6.4);i.at(24,0,-4.5,Math.PI/2,t=>{for(let e=0;e<5;e++)t.pane(-9.6+e*4.8,7,.08,2.2,6)}),i.add(new dt.CylinderGeometry(8.5,8.5,38,14,1,!1,-Math.PI/2,Math.PI).rotateX(-Math.PI/2).rotateY(Math.PI/2).scale(1,.85,1),0,13.8,-5.4,"#8fb4bf");for(let t=0;t<9;t++)i.add(new dt.TorusGeometry(8.6,.22,4,12,Math.PI).rotateY(Math.PI/2).scale(1,.86,1),-19+t*4.75,13.8,-5.4,ze);i.box(38.4,.4,.5,0,21,-5.4,ze);for(let t of[-1,1]){Qe(i,8.6,9,20,t*29.4,.1,-5);for(let e=0;e<2;e++)i.pane(t*29.4-1.8+e*3.6,5,5.06,1.6,4.4);i.cyl(1.2,1.5,1,t*29.4,.1,11,et,8).ball(1.7,t*29.4,2.2,11,"#4a7a4a",1)}}function Tu(i){i.box(72,.15,37,0,0,0,De),Qe(i,42,11,21,-13,1.7,-7),i.box(44,1.7,23,-13,.1,-7,et),yr(i,30,1.05,8,-13,.1,4.2);for(let t=0;t<9;t++)i.arch(-30.2+t*4.3,3.4,3.62,2.2,4.4,et);i.at(8,0,-7,Math.PI/2,t=>{for(let e=0;e<4;e++)t.arch(-7+e*4.6,3.4,.1,2,4.4,et)}),i.cyl(8.4,8.4,4,-13,13,-7.5,Lt,18).cyl(8.9,8.9,.6,-13,16.8,-7.5,et,18).dome(7.8,-13,17.2,-7.5,"#5f7a80");for(let t=0;t<10;t++){let e=-.7+t*.35;i.at(-13,0,-7.5,e,n=>n.pane(0,15,8.36,1.3,2.2))}i.finial(-13,24.8,-7.5,1.6);for(let t of[-29.6,3.6])i.box(2.6,2,5,t,.1,8.5,Lt).ball(1.3,t,2.9,8.4,ze,0).ball(.8,t,4,9.3,ze,0);Qe(i,17,9.6,14,23,.1,-6,"#efe3cb"),i.at(23,0,-6,0,t=>{ss(t,17,14,4.4,1,4.6,3.2,1.9,2.8),t.pane(-4.8,2.1,7.06,4.4,2.8).pane(4.8,2.1,7.06,4.4,2.8).door(0,.1,7.1,Zt).box(17.4,.5,1.8,0,3.9,7.6,Zt)}),i.sign("PROPERTY",9.4,1.4,Zt,"#fff3dc",23,11.6,.9).box(10,1.8,.3,23,10.6,.7,ze),i.box(1.6,3.4,.2,15.6,.1,8,Be).box(6,.4,1.4,25,.5,9,"#a8713f");for(let t of[14,32])ma(i,t,4,1.4,.1)}var ei=[],vr=(i,t,e,n,s)=>{let r=new dt.Vector3(t,e,n).applyMatrix4(i.m);ei.push([r.x,r.y,r.z,s])},rs=(i,t,e,n,s,r=0)=>{let o=Math.round(t*2.6);for(let a=0;a<=o;a++){let c=Math.PI*a/o;vr(i,r+Math.cos(c)*t,e,n+Math.sin(c)*s,a)}},xr=(i,t,e,n,s,r,o,a)=>i.add(new dt.CylinderGeometry(t,t,n,16,1,!1,-Math.PI/2,Math.PI).scale(1,1,e/t),s,r+n/2,o,a);function Cu(i){i.box(72,.15,37,0,0,0,"#d9c8aa"),Qe(i,44,13,17,0,.1,-9.6,"#ead9b8"),Qe(i,22,24,11,0,.1,-12,Lt,ze),i.at(0,0,-9.6,0,e=>ss(e,44,17,.6,2,6,3.8,1.7,3.6));for(let e=0;e<5;e++)i.box(1.2,8,.5,-8.4+e*4.2,14.8,-6.5,et);let t=15.6;i.cyl(t,t,12.6,0,.5,-3,"#ead9b8",22).cyl(t+1.6,t+1.6,.5,0,.1,-3,et,28).cyl(t+2.6,t+2.6,.3,0,.1,-3,et,28).cyl(t+.9,t+.9,1,0,13,-3,et,28).cyl(t+.5,t+.5,.5,0,7,-3,et,28).cyl(t-4,t,3.4,0,14,-3,"#8a5a34",28).cyl(5,t-4,2,0,17.4,-3,ze,28).cyl(2.4,2.8,2,0,19.4,-3,et,10).finial(0,21.2,-3,1.6);for(let e=0;e<13;e++){let n=-1.32+e*.22;i.at(0,0,-3,n+.11,s=>{On(s,0,7.6,t+.5,5.2,.36),On(s,0,.8,t+.5,6,.4),e<12&&s.at(0,0,0,.11,r=>r.pane(0,10,t+.1,1.9,3.8).pane(0,3.4,t+.1,1.9,4.2))})}xr(i,8,3.6,1.2,0,5.6,t-3.4,Wt),i.at(0,0,0,0,e=>{rs(e,8.1,6.8,t-3.4,3.7),rs(e,8.1,5.6,t-3.4,3.7)}),i.box(12,2.2,.5,0,6.9,t-.6,Wt).sign("OPERA",11.4,1.9,Wt,"#ffe7b0",0,8,t-.3);for(let e=0;e<12;e++)vr(i,-6+e*1.09,9.3,t-.3,e);i.room(0,.3,6,34,13.6,14.6,.32),i.box(4,.1,5,0,.16,16.4,Wt);for(let e of[-1,1]){i.cyl(3.4,3.7,.7,e*26,.1,9,Lt,14).cyl(3,3,.1,e*26,.75,9,"#5fb4c4",14).cyl(.3,.6,2.4,e*26,.4,9,Lt,7).ball(.6,e*26,3.2,9,ot,1);for(let n of[19.5,33])ma(i,e*n,14.6,1.5,.1)}}function Ru(i,t,e,n,s,r,o){i.box(t,n,e,0,.1,-e/2,s).box(t+.6,.7,e+.5,0,n,-e/2,et).box(t*.56,n*.22,e*.4,0,n+.6,-e*.72,s).slab([[-t*.34,0],[t*.34,0],[t*.26,1.4],[0,2.4],[-t*.26,1.4]],.8,0,n+.6,.1,et);for(let a of[-1,0,1])i.arch(a*t*.27,6.6,.06,t*.15,n-11,et);for(let a of[-1,1])i.box(1,n,.6,a*(t/2-.5),.1,.2,et);xr(i,t*.42,4,1.5,0,4.3,0,r),xr(i,t*.42+.2,4.2,.3,0,4,0,ot),rs(i,t*.42+.25,5.4,0,4.25),rs(i,t*.42+.25,4.3,0,4.25),i.glow(t*.7,.2,2.4,0,4,1.4);for(let a=-2;a<3;a++)i.pane(a*t*.15,2,.08,t*.12,3);i.box(t*.7,.08,4,0,.1,2.2,Wt),i.at(t*.5-1.6,0,.9,0,a=>{let c=n-5.4;a.box(2.5,c+.5,.7,0,6.6,0,r).sign(o,2,c,r,"#ffe9b8",0,6.9+c/2,.42);let l=Math.round(c/.8);for(let f=0;f<=l;f++)for(let h of[-1,1])vr(a,h*1.25,6.7+f*c/l,.5,h<0?f:f+4)})}var vi=(i,t)=>Le(e=>{let n=(s,r)=>e.box(.8,.7,r,s,.06,0,"#1b1e22");if(t){e.box(8.4,2.5,2.3,0,.5,0,i).box(8.42,.5,2.32,0,1,0,ot).box(8,.9,2.36,0,1.75,0,"#22333f").box(7.6,.16,2,0,3,0,et),n(-2.7,2.36),n(2.7,2.36),e.box(.1,.3,1.7,4.2,.8,0,"#fff2c0");return}e.box(4.4,.75,1.86,0,.4,0,i).taper(2.7,1.7,.72,1.7,1.4,-.25,1.15,0,"#22333f").box(1.6,.08,1.4,-.25,1.86,0,i).box(.1,.22,1.6,2.2,.72,0,"#fff2c0").box(.1,.2,1.6,-2.2,.75,0,"#d0342c"),n(-1.35,1.92),n(1.35,1.92)}),aa=()=>{let i=vi(Zt),t=Le(e=>e.box(.5,.32,1,-.2,1.94,0,"#ffd86a").box(4.44,.2,1.9,0,.72,0,ot));return yu([i,t].map(e=>(e=e.toNonIndexed(),e)))};qi.onBeforeCompile=i=>{Object.assign(i.uniforms,yi),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 win;
varying vec3 vWin;
varying vec2 vSeed;
varying float vFar;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWin = win.xyz; vSeed = vec2(normal.x * 7., 0.); vFar = 0.;
#ifdef USE_INSTANCING
if (win.w > 0.) vWin.y = win.y / win.w * max(1., floor(win.w * length(instanceMatrix[1].xyz) + .5));
vSeed += instanceMatrix[3].xz; vFar = smoothstep(620., 1300., -instanceMatrix[3].x - instanceMatrix[3].z);
#endif`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float night; uniform float snow; uniform vec3 green; uniform vec3 haze; varying vec3 vWin; varying vec2 vSeed; varying float vFar;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float span(float a, float b, float x, float w) { return smoothstep(a - w, a + w, x) - smoothstep(b - w, b + w, x); }`).replace("#include <color_fragment>",`#include <color_fragment>
float kind = floor(vWin.z + .5), pane = 0., on = 0.; vec3 shine = vec3(0.);
float flood = kind > 6.5 ? 1. : 0.; if (flood > .5) kind = 1.;
if (kind > .5 && kind < 3.5) {
  vec2 c = floor(vWin.xy), f = fract(vWin.xy), w = clamp(fwidth(vWin.xy) * .6, .01, .45); float a = kind < 1.5 ? .25 : .08, strip = span(a, 1. - a, f.x, w.x);
  pane = strip * (kind < 1.5 ? span(.24, .82, f.y, w.y) : span(.14, .92, f.y, w.y)); float r = hash(c + floor(vSeed)); on = kind > 2.5 ? 1. : step(kind < 1.5 ? .5 : .58, r);
  shine = mix(vec3(1., .62, .24), vec3(1., .86, .6), hash(c.yx + 3.1 + floor(vSeed))) * (.65 + .5 * r);
  diffuseColor.rgb *= 1. - strip * .16; diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(.075, .13, .17), vec3(.2, .33, .4), step(.7, r)), pane * .88);
}
if (kind > 3.5 && kind < 4.5) diffuseColor.rgb = green;
if (kind > 5.5 && kind < 6.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.82, .87, .92), snow);
diffuseColor.rgb = mix(diffuseColor.rgb, haze, vFar * .4);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += night * (shine * pane * on * (1. - vFar * .35) + (kind > 4.5 && kind < 5.5 ? vColor.rgb * 1.5 : vec3(0.)) + flood * (1. - pane) * vColor.rgb * vec3(1., .72, .38) * (.12 + .95 * exp(-vWin.y * .42)));`)};var Me=(i,t,e,n,s)=>{let r=new dt.Shape(t.map(([o,a])=>new dt.Vector2(o,-a)));return s&&r.holes.push(new dt.Path(s.map(([o,a])=>new dt.Vector2(o,-a)))),i.add(new dt.ShapeGeometry(r).rotateX(-gt/2),0,e,0,n)},Se=(i,t,e,n=e,s=24,r=0)=>Array.from({length:s},(o,a)=>{let c=a/s*gt*2,l=Math.cos(c)*e,f=Math.sin(c)*n;return[i+l*Math.cos(r)-f*Math.sin(r),t+l*Math.sin(r)+f*Math.cos(r)]}),_i=(i,t,e,n,s=.3,r=26,o=0)=>Array.from({length:r},(a,c)=>{let l=c/r*gt*2,f=Math.cos(l)*e,h=Math.sin(l)*n+s*n*(f*f/e/e-.4);return[i+f*Math.cos(o)-h*Math.sin(o),t+f*Math.sin(o)+h*Math.cos(o)]});var ca=(i,t,e,n)=>{let s=new dt.BufferGeometry;return s.setAttribute("position",new dt.Float32BufferAttribute(t,3)),s.computeVertexNormals(),i.raw(s,e,n)},Iu="#5c5f68",Mr="#5f7180",ga=Iu;var Fe="#4aa3b4",Dn="#1f5d6b",Pu=["#eef2f2","#92c36a","#7db45a","#a3ae62"],la=["#e6ecec","#9cc472","#8cba63","#a3b16c"],Sr=["#efe3c8","#e6d3ae","#f4ead6","#dcc7a0","#e9d9c4","#f0dcc0"],Lu=["#b3664c","#c9835f","#a3563f","#d2a079"],ne=([i,t,e=0],n,s)=>[i+n*Et(e)+s*_t(e),t-n*_t(e)+s*Et(e)],fa=["#e2e6e4","#aed081","#9cc06f","#b3b27c"],ha={rise:40,order:[2,0,1],styles:[["old","old","city"],["city","modern","old"],["city","old","city"]],plan:wu,road:ga,curb:De,dash:"#f3e6c4",lot:"#a9b878",cars:1.5,folk:1.5,site:{at:[...es,ht-ut],y:0},snow:i=>+(i===0),gates:{arch:[[677.9,-612.36,-.74,20.4],[355.25,-299.45,.93,15.4],[207.29,178.33,-.74,12.4]],lamps:{"0,1":[-6.5,15.5,37.5],"0,3":[-6.5,15.5,37.5],"1,2":[-7,15.5,37],"2,0":[-8,14,37],"2,3":[-8,16.5,36]}},sky:(i,t)=>t?{bg:"#262a40",hemi:["#9a9dcc","#5c4c50",1.75],sun:["#a3b0ee",.75]}:{bg:["#dfe6e8","#adca86","#9cc176","#b3ba80"][i],hemi:[i?"#eef2ff":"#e2ecff","#c9b490",2.05],sun:[["#ffeed8","#fff3dc","#fff6e2","#ffe2ae"][i],i?3.1:2.6]},green:i=>{i.box(34,.1,32,0,0,0,De);for(let t of[-9,9])for(let e of[-8.4,8.4])i.box(13,.3,12,t,.1,e,"#86b065").box(13.4,.5,.5,t,.1,e+6,"#3f7a49").box(.5,.5,12,t+6.5,.1,e,"#3f7a49"),i.cyl(.16,.3,3,t,.3,e,"#7a5636",5).ball(2.1,t,4.4,e,"#5f9a4a",1);i.cyl(3.4,3.6,.7,0,.1,0,Lt,16).cyl(3,3,.1,0,.75,0,"#5fb4c4",16).cyl(.3,.6,2,0,.3,0,Lt,8).ball(.6,0,2.6,0,ot,1)},open:(globalThis.innerWidth||0)>700?[...A(0,-60),430]:[...A(-20,-90),235],lim:{x:[-430,560],z:[-500,640]},spots:()=>Ur(ns,br,3,{bank:Fn(ue.bank,24),hall:Fn(ue.hall,38),deals:Fn(ue.deals,26)}),dest:{k:"tower",at:[...pa,ht],down:2.95,size:1,lit:[[-8,14,18,"#ffd9a0"],[18,18,16,"#ffd9a0"],[-28,18,15,"#ffd9a0"]],draw:(i,t)=>Wr(Kr,"tower",i,t)},gifts:()=>({school:ue.school,library:ue.library,wing:ue.wing}),turn:da,build:Gu};function ni(i,t,e,n,s,r,o){let a=ua(Math.floor(s),2,6),c=1.2+a*3.5,l=Ee(t,Sr),f=Ee(t,[Zt,Wt,Dn,"#3f7a5a",Be]),h=t()<.75?Mr:"#7a6a72";ai(i,e,n,o,(u,d,p,m,x)=>{u.box(d,c,p,0,0,0,l).box(d+.7,.6,p+.7,0,c-.3,0,et).taper(d+.1,p+.1,3.6,d-2.6,p-2.6,0,c+.3,0,h).box(d-2.4,.3,p-2.4,0,c+3.8,0,"#8d969c");for(let b of[-1,1])u.box(1,2.6,1.4,b*d*.32,c+3.4,-p*.12,"#b98f6a");let y=Math.max(2,Math.round(d/2.9)),w=d/y;if(m){let b=p/2;for(let S=1;S<a;S++)for(let T=0;T<y;T++)u.pane((T-(y-1)/2)*w,1.2+S*3.5+1.5,b+.06,1.05,2.3);for(let S of[1,a-1])if(u.box(d-.4,.2,.8,0,1.2+S*3.5+.1,b+.4,et).box(d-.5,.7,.08,0,1.2+S*3.5+.3,b+.76,Be),a<3)break;for(let S=0;S<y;S+=1)u.box(1.3,1.6,.5,(S-(y-1)/2)*w,c+.8,b-.3,et).pane((S-(y-1)/2)*w,c+1.6,b-.02,.8,1);if(r)ls(u,d*.92,0,b,f,{b:"#fff4de",trim:"#4a3b34"});else{Ge(u,1.6,3,0,.1,b+.07,f);for(let S=0;S<y;S++)Math.abs(S-(y-1)/2)>.6&&u.pane((S-(y-1)/2)*w,2.4,b+.06,1.05,2.2)}t()<.4&&u.box(d*.3,.5,.2,0,c-.9,b+.3,ot)}u.sides(d,p,(b,S,T,D)=>{if(m&&D==="s")return;let U=Math.max(1,Math.round(T/3.4));for(let B=0;B<a;B++)for(let L=0;L<U;L++)t()<.85&&b.pane((L-(U-1)/2)*T/U,2.4+B*3.5,S+.06,1,2)},x)})}function Uu(i,t,e,n,s,r,o){let a=Ee(t,Sr),c=Ee(t,[Wt,Zt,Dn,ot]);ai(i,e,n,o,(l,f,h,u,d)=>{l.box(f,4.6,h,0,0,0,a).box(f+.5,.5,h+.5,0,4.6,0,et).box(f-1,.1,h-1,0,5.1,0,"#d9b98c");for(let m of[-1,1])l.box(f-.6,.8,.5,0,5.1,m*(h/2-.4),"#5f9a4a");let p=Math.max(2,Math.round(f/4.6));for(let m=0;m<p;m++)l.parasol((m-(p-1)/2)*f/p,(m%2-.5)*2.4,m%2?"#fff4de":c,5.2).table((m-(p-1)/2)*f/p,(m%2-.5)*2.4,5.2,"#b98f6a");l.sides(f,h,(m,x,y)=>{let w=Math.max(1,Math.round(y/3.4));for(let b=0;b<w;b++)m.pane((b-(w-1)/2)*y/w,2.2,x+.06,2,2.8);for(let b=0;b<=w;b++)m.box(.5,4.4,.5,(b/w-.5)*(y-.5),0,x+.3,et)},d)})}function Mi(i,t,e,n,s,r,o){let a=ua(Math.floor(s),2,6),c=.8+a*3.3,l=t()<.55,f=l?Ee(t,Lu):Ee(t,Sr),h=l?et:Ee(t,["#c9835f",ze,et]),u=Ee(t,[Wt,Dn,ot,Zt,"#3f7a5a"]);ai(i,e,n,o,(d,p,m,x,y)=>{d.box(p,c,m,0,0,0,f).box(p+.5,.5,m+.5,0,c,0,h);let w=t();if(w<.45)d.box(p*.7,.2,m*.6,0,c+.5,0,"#8dbb62").ball(1,-p*.2,c+1.2,0,"#5f9a4a",0).ball(.8,p*.15,c+1.1,-m*.1,"#76b356",0);else if(w<.7){d.cyl(1.4,1.4,2.4,p*.2,c+1.6,-m*.15,"#8a5f3c",8).cone(1.7,1,p*.2,c+4,-m*.15,"#5d4632",8);for(let b of[-1,1])d.box(.2,1.2,.2,p*.2+b,c+.5,-m*.15+.8,Be)}else d.box(3.4,2.2,3,-p*.18,c+.5,-m*.1,et);if(x){let b=m/2,S=Math.max(2,Math.round(p/3.4)),T=p/S;for(let D=1;D<a;D++)for(let U=0;U<S;U++){let B=(U-(S-1)/2)*T;U%2?Rr(d,B,.8+D*3.3+.7,b,1.2,1.7,{trim:h}):d.box(1.9,2.6,.8,B,.8+D*3.3+.2,b+.4,h).pane(B,.8+D*3.3+1.6,b+.84,1.4,1.8)}if(r)ls(d,p*.9,0,b,u,{b:"#fff4de"});else{Ge(d,1.4,2.6,0,.1,b+.07,u);for(let D of[-1,1])d.pane(D*p*.28,2,b+.06,1.6,1.8)}}d.sides(p,m,(b,S,T,D)=>{if(x&&D==="s")return;let U=Math.max(1,Math.round(T/3.8));for(let B=0;B<a;B++)for(let L=0;L<U;L++)t()<.8&&b.pane((L-(U-1)/2)*T/U,2.3+B*3.3,S+.06,1.1,1.6)},y)})}function Qi(i,t,e,n,s,r,o){let a=Ee(t,["#fbf5e6","#f3e6cc","#e9d3b8","#fff9ee"]),c=Ee(t,[Mr,"#8a5a48","#6f7f74"]),l=t()<.5;ai(i,e,n,o,(f,h,u,d)=>{f.box(h*.62,6.8,u*.62,0,.1,-u*.12,a).hip(h*.68,u*.7,3.2,h*.26,0,6.8,-u*.12,c);for(let p of l?[-1,1]:[1])f.box(h*.26,4,u*.5,p*h*.37,.1,-u*.1,a).hip(h*.3,u*.56,1.8,1,p*h*.37,4,-u*.1,c),d&&f.pane(p*h*.37,2.2,u*.15+.06,h*.13,1.8);if(d){let p=u*.19;for(let m of[-.22,0,.22])f.pane(m*h,5,p+.06,1.2,1.7),m&&f.pane(m*h,2.1,p+.06,1.4,2);f.box(h*.2,.4,2,0,3.3,p+1,et);for(let m of[-1,1])f.cyl(.16,.2,3.2,m*h*.08,.1,p+1.7,et,6);Ge(f,1.4,2.6,0,.1,p+.07,Zt)}f.at(h*.31,0,-u*.12,Nt,p=>p.pane(0,5,.06,1.2,1.6)),f.box(h,1,.7,0,0,u*.47,"#4a8a4c")})}var Nu=i=>{i.box(46,.1,34,0,0,0,De);let t=os(5);i.at(-11.6,.1,-5,0,e=>Mi(e,t,22,17,5,1,"s")),i.at(11.6,.1,-5,0,e=>Mi(e,t,22,17,4,1,"s"))},Du=i=>{i.box(46,.1,34,0,0,0,De);let t=os(9);for(let e=0;e<3;e++)i.at(-15+e*15,.1,-5,0,n=>Mi(n,t,14.6,17,4+e%2,1,"s"))},Ou=i=>{i.box(46,.1,34,0,0,0,De);let t=os(26);i.at(0,.1,-5,0,e=>ni(e,t,42,18,4,1,"s"))};function Fu(i){i.box(72,.15,37,0,0,0,De);let t=1.4;i.box(66,t,17,0,.1,-9.4,et);for(let e of[-1,1]){Qe(i,19,11,13,e*19.5,t,-10),i.at(e*19.5,0,-10,0,n=>ss(n,19,13,t+.4,2,5.2,3.4,1.6,3)),Qe(i,11,13,22,e*29,t,-5),i.at(e*29,0,-5,0,n=>ss(n,11,22,t+.6,2,5.8,3.4,1.7,3.4)),i.taper(11.4,22.4,4.6,5,15,e*29,t+13.8,-5,"#56707a").finial(e*29,t+18.2,2,1.4).finial(e*29,t+18.2,-11,1.4);for(let n=0;n<4;n++)On(i,e*29-4.2+n*2.8,t,6.9,10.6,.5);i.box(10.6,1.4,2,e*29,t+10.6,7,et).box(12,t,4,e*29,.1,7,et)}Qe(i,22,15.5,16,0,t,-8.5),yr(i,17,.9,5,0,.1,2.6);for(let e=0;e<6;e++)On(i,-7.6+e*3.04,2,2.2,11.6,.72);i.box(18.4,1.6,3.4,0,13.6,1.6,et).slab([[-9.8,0],[9.8,0],[0,3.8]],3.6,0,15.2,1.6,Lt).ball(1.1,0,16.4,3.5,ot,1);for(let e=0;e<5;e++)i.pane(-6.1+e*3.04,7.4,-.44,1.5,7);i.cyl(8,8,1.2,0,17.6,-8.5,et,18).cyl(6.6,6.6,6.4,0,18.8,-8.5,Lt,18);for(let e=0;e<9;e++){let n=-.75+e*.39;i.at(0,0,-8.5,n,s=>{On(s,0,18.8,7.3,6,.34),s.at(0,0,0,.195,r=>r.pane(0,22,6.62,1.1,3.8))})}i.cyl(7.9,7.9,.9,0,25,-8.5,et,18).add(new dt.SphereGeometry(7,16,7,0,Math.PI*2,0,Math.PI/2).scale(1,1.12,1),0,25.9,-8.5,ot);for(let e=0;e<8;e++)i.add(new dt.TorusGeometry(7.08,.2,4,8,Math.PI/2).scale(1,1.12,1).rotateY(e*Math.PI/4),0,25.9,-8.5,et);i.cyl(1.5,1.7,2.6,0,33.4,-8.5,et,8).lamp(.9,0,34.8,-8.5).cone(1.7,2.4,0,36,-8.5,ot,8).finial(0,38,-8.5,1.4),i.room(0,25.8,-8.5,15,9,15,.5).room(0,1.6,1.4,18,12.2,4.6,.3),i.sign("CITY HALL",9,1.1,Lt,"#5b3b1c",0,14.4,3.36);for(let e of[-1,1]){i.box(12.6,.25,9.6,e*12.4,.12,12,"#7fa85c").box(13,.7,.6,e*12.4,.12,16.8,"#3f7a49").box(13,.7,.6,e*12.4,.12,7.4,"#3f7a49").box(.6,.7,9.6,e*6,.12,12,"#3f7a49").box(.6,.7,9.6,e*18.8,.12,12,"#3f7a49").cyl(2.2,2.4,.8,e*12.4,.3,12,Lt,12).cyl(1.9,1.9,.1,e*12.4,1.06,12,"#5fb4c4",12).cyl(.2,.4,1.8,e*12.4,.5,12,Lt,6),gr(i,e*21,.1,15.6,e<0?Zt:ot,9),gr(i,e*25,.1,15.6,e<0?ot:Zt,9);for(let n of[8.6,15.2])for(let s of[8,16.8])i.cone(.7,2.2,e*s,.3,n,"#3f7a49",6)}}var Bu=i=>{let t=(e,n,s,r,o)=>{let a=new dt.Shape([[-e,0],[e,0],[e,n],[-e,n]].map(l=>new dt.Vector2(...l))),c=new dt.Path;return c.moveTo(-s,0),c.lineTo(-s,r),c.absarc(0,r,s,gt,0,!0),c.lineTo(s,0),a.holes.push(c),new dt.ExtrudeGeometry(a,{depth:o,bevelEnabled:!1,curveSegments:10}).translate(0,0,-o/2)};i.add(t(21,27,13.4,9,15),0,0,0,Lt),i.box(43,1.4,17,0,24,0,et).box(39,7,14,0,27,0,Lt).box(42,1.2,16.6,0,34,0,et).box(9,2,8,0,35.2,0,Lt);for(let e of[-7.8,7.8]){i.add(new dt.TorusGeometry(13.6,.5,5,20,gt),0,9,e,ot);for(let n of[-1,1])i.at(0,0,0,0,()=>On(i,n*17.4,1,e*1.1,22,.9)),i.box(4.6,1.4,1.6,n*17.4,0,e*1.06,et).box(4.4,5,.5,n*17.4,28,e*.92,ze)}i.at(-5,37.2,0,0,e=>{e.cyl(1.6,1.6,.3,-1.6,1.2,0,ot,10).box(3,1.6,2,-1.4,1.2,0,ot);for(let n of[-1.8,-.6,.6,1.8])e.taper(3.4,.8,1.4,2.6,.7,3.4,1.6,n,ot).box(.8,1.7,.5,5,2.6,n,ot).box(.3,1.6,.3,4.4,0,n,ot).box(.3,1.6,.3,2.4,0,n,ot);e.box(.7,2.6,.8,-1.4,2.8,0,ot).ball(.5,-1.4,5.8,0,ot,0)})},zu=i=>{i.box(46,.6,18,0,0,0,et);for(let[t,e]of[[14,-15.6],[16,0],[14,15.6]]){let n=e?5:8,s=e?6:8;i.box(t,n,s*2,e,.6,0,"#b9dcd8"),i.add(new dt.CylinderGeometry(s,s,t,14,1,!1,-Nt,gt).rotateZ(Nt).rotateX(-Nt*0),e,.6+n,0,"#cfeae4");for(let r=0;r<=4;r++)i.box(.24,n,.2,e-t/2+r*t/4,.6,s+.08,et)}i.box(4,4.4,2,0,.6,8.6,et).pane(0,2.8,9.66,2.4,3.2)},Vu=i=>{for(let t=0;t<7;t++)i.box(74,1.1*(t+1),2,0,0,6-t*2,t%2?"#d9cdb4":Zt);i.box(78,.5,17,0,13.6,-1.6,et).box(78,1.6,.5,0,13,7,ot);for(let t=0;t<9;t++)i.box(.4,13.6,.4,-36+t*9,0,-8,et).box(.3,1.4,.3,-36+t*9,12.4,6.6,et);for(let t of[-1,1])i.box(7,17,9,t*41,0,-4,Lt).hip(8.4,10.4,4,.4,t*41,17,-4,Mr),gr(i,t*41,21,-4,t>0?Wt:Zt,6)};function Gu(i){ei.length=0;let t=Nr(i,{N:we,LAND:pr,P:Bt,seed:88}),{B:e,r:n,group:s,town:r}=t;t.lay(pr[0],-.34,la),t.lay([...Array.from({length:45},(g,_)=>Rt(1,(-90+_*90/22)*gt/180,268)),A(1500,0),A(1500,338),A(-1500,338),A(-1500,0)],-.15,la);let o=(g,_,v,M=0)=>t.lay([...Array.from({length:41},(E,C)=>Rt(M,(-90+C*4.5)*gt/180,g)),A(pn[M][0]+g,-15),A(-pn[M][0]-g,-15)],_,v);t.lay([A(Ne(0)+6,8),A(Mt+566,8),A(Mt+566,280),A(Ne(278)+6,280)],-.03,["#dcdcd6","#c9bb96","#c9ba93","#c6b48c"]),o(-12,-.02,Pu),o(536,-.2,fa,1),t.lay([A(-1010,0),A(1010,0),A(1010,885),A(-1010,885)],-.22,fa);let a=[0,-60],c=(g,_,v,M,E,C)=>{let F=(N,$)=>{let at=_t(N)*$,zt=-Et(N)*$*.78;return A(a[0]+at,a[1]+zt)};t.lay([F(g,v),F(g,M),F((g+_)/2,M+3),F(_,M),F(_,v)],E,C)};for(let g=-6;g<=6;g++){let _=g*.25,v=Math.min(104,104-Math.abs(g)*-9);if(c(_-.042,_+.042,58,Math.min(v,150),0,"#ead9b0"),g<6){let M=_+.125;c(M-.05,M+.05,74,Math.min(v-6,138),.02,["#d5dedd",g%2?"#f7a8c0":"#ffe08a",g%2?"#e8596a":ot,g%2?"#d9742e":"#c94f3a"])}}t.lay(Se(...A(...a),60,52,48,0).map(g=>g),-.005,"#ead9b0");let l=(g,_,v,M)=>{let E=(C,F)=>A(g+C,_+F);t.lay([E(-v/2-1.4,-M/2-1.4),E(v/2+1.4,-M/2-1.4),E(v/2+1.4,M/2+1.4),E(-v/2-1.4,M/2+1.4)],.03,et),t.lay([E(-v/2,-M/2),E(v/2,-M/2),E(v/2,M/2),E(-v/2,M/2)],.07,["#a9d3e2",Fe,Fe,"#4391a0"])};l(-58,-26,54,9),l(58,-26,54,9);let f=g=>_i(0,0,46+g,21+g,.35,34).map(([_,v])=>A(-166+_,-62+v));t.lay(f(2),.03,et),t.lay(f(0),.07,["#a9d3e2",Fe,Fe,"#4391a0"]),t.lay(Se(...A(-150,-64),8,7,18),.12,"#86b95e"),Bt.G.take(...A(-166,-62),100,50,ht-ut);for(let g of[-58,58])bt.take(...A(g,-26),58,13,ht-ut);let h=t.roads({road:ga,walk:De,line:"#f3e6c4"});{let g=we.roads.avenue,_=we.joints.map(M=>we.near(g,...M.at)).filter(M=>M[0]<12).map(M=>M[1]);t.strips=[];let v=null;for(let M=260;M<=g.len-260;M+=4){let E=!_.some(C=>Math.abs(C-M)<17);E&&v===null&&(v=M),(!E||M+4>g.len-260)&&v!==null&&(M-v>16&&(t.ribbon(g,-1.9,1.9,.1,"#efe2c6",v,M),t.ribbon(g,-1.3,1.3,.16,["#cfd8cc","#93c56b","#7fb65c","#b3a955"],v,M),t.strips.push([v,M])),v=null)}}for(let g of dr.slice(0,3))for(let _ of je){let[v,M]=A(Mt+_,g);we.clear(v,M)>0||t.lay(Array.from({length:8},(C,F)=>{let N=F*gt/4+gt/8;return A(Mt+_+Et(N)*17.5,g+_t(N)*17.5)}),-.012,De)}let u=ra.map(()=>[]),d=["#f3e2b6","#e8c98a","#f6ead0","#dcb473","#ead9b8","#d9a85c","#e9dcbf"],p=0,m=[],x=(g,_,v,M=1)=>{let E=[0,2,3,1,0,2,3,2,0,1,3][p++%11];u[E].push([g,.1,_,[M,v/100,M],ht,E===3?"#ffffff":d[Math.floor(n()*7)]]),m.push([g,_,v])},y=(g,_,v,M=.82,E=1.5)=>{for(let C=0;C<g;C++){let[F,N,$]=_(),at=36*M;if(!bt.free(F,N,at+3,at+1,ht,{road:7,gap:E}))continue;let zt=v(F,N,$),xe=Bt.high(F,N,at,at,ht);if(xe<zt){if(xe<34)continue;bt.take(F,N,at+3,at+1,ht),x(F,N,xe-2,M);continue}bt.take(F,N,at+3,at+1,ht),x(F,N,zt,M)}};y(500,()=>{let g=(n()-.5)*2.5,_=44+n()*170;return[...Rt(1,g,_),Math.abs(g)]},(g,_,v)=>104-v*40-n()*40,.74,15),y(260,()=>{let g=(n()-.5)*1.9;return[...Rt(0,g,58+n()*34),Math.abs(g)]},()=>54-n()*18,.6,12),y(160,()=>{let g=n()<.5?-640+n()*370:280+n()*440;return[...A(g,-60-n()*60),1]},()=>50+n()*26,.68,14),hr(r,is(Eu),[[ur[0],.15,ur[1],.92,ht-ut]],{material:qi});let w=(g,_)=>e.kit(v=>v.at(_[0],.02,_[1],_[2],g),0,0,0,0);w(g=>{Fu(g)},ue.hall),w(Au,ue.bank),w(Tu,ue.deals),w(Cu,ji),[Nu,Du,Ou].forEach((g,_)=>t.on(ns[_],g)),t.lots(ns,3,br,{ground:"#d9c79e",post:ze,bg:Zt}),w(Bu,[...A(-196),ht-ut+Nt]),bt.take(...A(-196),20,46,ht-ut);let b=[];{let g=[["#efdcb6",Wt,"TONIGHT"],["#d9b890",Zt,"MUSIC"],["#ead9b8",Dn,"COMEDY"],["#e4c79c","#b8452f","TONIGHT"],["#f0e0c0","#2f5d7a","MUSIC"],["#e6c9a0",Wt,"COMEDY"]],_=0;for(let[v,M]of[[-14,84],[13,84],[-52,84],[-88,84],[14,174],[-12,174],[-40,174],[10,264]]){let E=A(v,M-21),C=23;if(!bt.free(E[0],E[1],C+1,20,ht-ut,{road:4.6,gap:.2}))continue;bt.take(E[0],E[1],C+1,20,ht-ut);let[F,N,$]=g[_%6],at=13+_%3*1.4;w(zt=>{zt.box(C+1,.12,22,0,0,1,"#d9c8aa"),zt.at(0,.1,8,0,xe=>Ru(xe,C,17,at,F,N,$))},[...E,ht-ut]),b.push([...E,N]),_++}}let S=(g,_)=>_>0?Math.abs(g)<945&&_<890:Math.hypot(g/(pn[1][0]+530),_/(pn[1][1]+530))<1;for(let g of dr)for(let _ of je)for(let[v,M]of[[1,1],[-1,1],[1,-1],[-1,-1]]){let[E,C]=A(Mt+_+v*19.4,g+M*19.4),F=ht-ut+gt/4;!bt.free(E,C,12.5,12.5,F,{road:4.6,gap:.1})||Bt.high(E,C,13,13,F)<10||(bt.take(E,C,12.5,12.5,F),t.stand({make:Mi,tall:4+n()*2,floor:3.4,look:1},E,C,12.5,12.5,F,M<0?1:-1))}let T=(g,_)=>{let v=g.at(g.len/2,0),M=g.at(g.len/2,_*9),E=A(0);return Math.hypot(M[0]-E[0],M[1]-E[1])<Math.hypot(v[0]-E[0],v[1]-E[1])},D=(g,_,v,M)=>{let E=v.name;if(E[0]==="o")return null;if(/^ring/.test(E)&&T(v,M))return{make:ni,look:1,wide:15,deep:12,tall:2,floor:3.4,space:7,set:1.4,gap:.3};if(E==="avenue"&&Math.abs(ge(g,_)[0])<780){let C=ge(...v.at(900,0));if(ge(...v.at(900,M*9))[1]>C[1])return{make:Uu,look:1,wide:17,deep:11,tall:1,floor:5,space:1.4,set:.6,gap:.1};if(Math.abs(ge(g,_)[0])<252)return null}if(E==="avenue"||E[0]==="r"&&E[1]==="i"){let[C]=ge(g,_);return Math.abs(C)>900?null:{make:ni,look:n()<.8?1:0,wide:16,deep:14,tall:4+n()*2,floor:3.7,space:.3,set:.5,gap:.1}}if(E==="broad"||E[0]==="g"&&E!=="garden"||E[0]==="h")return{make:n()<.3?ni:Mi,look:1,wide:13,deep:12.5,tall:3.2+n()*2.4,floor:3.5,space:.3,set:.4,gap:.1};if(E[0]==="s"||E[0]==="r"){let C=we.clear(g,_);return Math.hypot(...ge(g,_).map((N,$)=>N-[0,92][$]))>420?{make:Qi,wide:19,deep:15,tall:2,space:6,set:4}:{make:ni,look:1,wide:14,deep:13,tall:3.6+n()*1.6,floor:3.7,space:.4,set:.5}}return{make:Qi,wide:18,deep:14.5,tall:2,space:5,set:3.4}};t.rows(D,1),t.rows((g,_,v,M)=>{let E=v.name;if(E[0]==="o"||E==="avenue"&&Math.abs(ge(g,_)[0])<252)return null;if(E==="avenue"){let C=ge(...v.at(900,0));if(ge(...v.at(900,M*9))[1]>C[1])return null}return E==="avenue"||E.startsWith("ring")?{make:ni,look:0,wide:15,deep:12,tall:3+n()*2,floor:3.7,space:1.4,set:5,gap:.3}:E==="villa"||E==="garden"||E[0]==="r"?{make:Qi,wide:18,deep:14.5,tall:2,space:7,set:9}:null},2);for(let g=0;g<700;g++){let[_,v]=[-1300+n()*2600,-1050+n()*2150],[M,E]=A(_,v),C=ht-ut+(n()-.5)*.3;S(_,v)||!bt.free(M,E,30,26,C,{road:9,gap:3})||(bt.take(M,E,30,26,C),e.kit(F=>{F.box(29,.08,25,0,0,0,"#a9cf80"),F.at(0,.05,-4,0,N=>Qi(N,n,19,15,2,0,"s")),g%2&&(Me(F,_i(6,8.6,5,2.6,.3),.16,et),Me(F,_i(6,8.6,4.4,2.1,.3),.2,"#59c1d0")),F.box(3,.06,9,-4,.06,8,De)},M,E,C,0))}{let[g,_]=dn[0],v=dn[1],M=dn[2],E=C=>Se(g,_,v+C,M+C,60,-(ht-ut));t.lay(E(3),.01,["#c9cdbb","#8fc066","#7cb357","#a9a75a"]),t.lay(E(0),.03,"#d9b483"),t.lay(E(-13),.05,["#cfd6c4","#9ccf74","#86bf5f","#b5b062"]),t.lay(E(-40).map(C=>C),.07,["#a9d3e2",Fe,Fe,"#4391a0"]);for(let C of[.4,-13.4]){let F=E(C);e.kit(N=>{for(let $=0;$<60;$++){let at=F[$],zt=F[($+1)%60];Ir(N,[at[0],1.1,at[1]],[zt[0],1.1,zt[1]],.14,"#fffaf0"),N.box(.16,1.1,.16,at[0],0,at[1],"#fffaf0")}},0,0,0,0)}t.on([...ne([g,_,ht-ut],0,-72),ht-ut],Vu)}t.on(Su,g=>{g.box(118,.08,84,0,0,0,"#a9cf80"),g.box(112,.08,78,0,.06,0,"#e6d7b4");let _=os(3),v=[Nt,2.4,4.1,.4,5.2];for(let M=0;M<5;M++){let E=100-M*19,C=68-M*13,F=Math.floor(_()*4);for(let[N,$,at,zt,xe]of[[0,E,0,-C/2,0],[1,E,0,C/2,0],[2,C,-E/2,0,1],[3,C,E/2,0,1]]){let ii=N===F||M===0&&N===1?(_()-.5)*$*.5:null,si=(ri,oi)=>{oi-ri>1&&(xe?g.box(2,2.2,oi-ri,at,.1,(ri+oi)/2,"#4a8a4c"):g.box(oi-ri,2.2,2,(ri+oi)/2,.1,zt,"#4a8a4c"))};ii===null?si(-$/2-1,$/2+1):(si(-$/2-1,ii-2.4),si(ii+2.4,$/2+1))}}g.cyl(4.4,4.8,.8,0,.1,0,Lt,16).cyl(.8,1.2,4,0,.8,0,et,8).ball(1.4,0,5.6,0,ot,1);for(let M of[-1,1])for(let E of[-1,1])g.at(M*53,.1,E*36,0,C=>C.cone(2,5.4,0,0,0,"#3f7a49",8).ball(1,0,5.6,0,"#4a8a4c",0))});{let g=A(150,-58),_=ht-ut;bt.free(...g,50,22,_,{road:4})&&(bt.take(...g,50,22,_),t.on([...g,_],zu))}let U=A(0,-27);bt.take(...U,30,26,0),e.kit(g=>{for(let _=-232;_<=232;_+=3.2){if(Math.abs(_)<9||Math.abs(_+196)<24)continue;let[v,M]=A(_,-15.4);g.at(v,0,M,ht-ut,E=>{E.box(3.3,.7,.5,0,0,0,et).box(3.2,.1,.1,0,2,0,Be);for(let C=0;C<4;C++)E.box(.09,1.5,.09,-1.2+C*.8,.7,0,Be).box(.16,.3,.16,-1.2+C*.8,2.1,0,ot);Math.round(_/3.2)%6===0&&E.box(1,2.8,1,0,0,0,Lt).ball(.6,0,3.3,0,ot,0)})}},0,0,0,0),e.kit(g=>{Me(g,Se(0,0,14,11,30),.05,et),Me(g,Se(0,0,12.6,9.7,30),.5,Fe);for(let _=0;_<18;_++){let v=_*gt/9;g.at(Et(v)*13.3,0,_t(v)*10.3,-v,M=>M.box(1,.8,4,0,0,0,Lt))}g.cyl(3,3.4,1.6,0,0,0,Lt,14).cyl(1.4,2.4,1.8,0,1.6,0,et,10).cyl(2.8,1.2,.5,0,3.4,0,Lt,14);for(let _=0;_<16;_++){let v=_*gt/8;ca(g,[Et(v-.1)*1.2,6.4+_t(v-.1)*1.2,.1,Et(v+.1)*1.2,6.4+_t(v+.1)*1.2,.1,Et(v)*(_%2?2.3:3),6.4+_t(v)*(_%2?2.3:3),.1],ot)}g.add(new dt.CylinderGeometry(1.3,1.3,.5,18).rotateX(Nt),0,6.4,0,"#ffd65c").cyl(.2,.3,1.6,0,3.8,0,ot,6)},...U,ht-ut,.05);let B=t.glow(g=>{for(let _=0;_<12;_++){let v=_*gt/6,[M,E]=ne([...U,ht-ut],Et(v)*9.6,_t(v)*7.2),[C,F]=ne([...U,ht-ut],Et(v)*4,_t(v)*3);for(let N=0;N<6;N++){let $=N/5;g.ball(.34+.1*(N%2),ia(M,C,$),.8+11*$*(1-$),ia(E,F,$),"#e9f8fb",0)}}},.95,.92);{let g=we.roads.broad,_=[Wt,ot,"#3f9fb4","#d9569a","#7a5ac8","#e8873a"];t.glow(v=>{let M=0;for(let E=26;E<g.len-20;E+=34)for(let C of[-1,1]){let[F,N]=g.at(E,C*9.4);we.joints.some($=>Math.hypot($.at[0]-F,$.at[1]-N)<15)||v.at(F,0,N,ht,$=>{let at=_[M++%6];$.box(6.4,4,.2,0,6.6,0,at).box(5.8,.7,.1,0,9.4,.14,"#fff4de").box(3.6,.5,.1,-1,8.4,.14,"#ffe08a").ball(.8,1.9,7.6,.16,"#fff4de",1)})}},1.25,.95),e.kit(v=>{for(let M=26;M<g.len-20;M+=34)for(let E of[-1,1]){let[C,F]=g.at(M,E*9.4);we.joints.some(N=>Math.hypot(N.at[0]-C,N.at[1]-F)<15)||v.at(C,0,F,ht,N=>N.cyl(.2,.26,6.6,0,0,-.3,Be,5).box(7,4.6,.3,0,6.3,-.24,Be))}},0,0,0,0)}[[17,11,g=>{g.box(17,.08,11,0,0,0,"#93c56b"),Me(g,Se(0,0,5.4,3.6,20),.14,"#ead9b0",Se(0,0,4,2.4,20)),g.cyl(.2,.34,2.4,0,0,0,"#74543a",5).ball(2,0,3.8,0,"#5f9a4a",1);for(let _ of[-1,1])g.box(15,.7,.7,0,.08,_*5,"#4f9150").ball(1.1,_*6.6,1,2.4,"#76b356",0)}],[13,9,g=>{g.box(13,.1,9,0,0,0,"#dccba6");for(let[_,v,M]of[[-3.4,-1.6,Wt],[3,1.8,ot],[3.6,-2.4,Dn]])g.parasol(_,v,M,.1).table(_,v,.1,"#b98f6a")}],[10,8,g=>{g.box(10,.08,8,0,0,0,"#8dbb62");for(let[_,v,M]of[[-2.6,0,1],[2.4,1,.85]])g.cyl(.16*M,.3*M,2.2*M,_,0,v,"#74543a",4).ball(1.8*M,_,3.5*M,v,"#5d9448",1)}],[15,10,g=>{g.box(15,.06,10,0,0,0,"#8d9097");for(let[_,v]of[[-1.5,"#20262d"],[-.5,Wt],[.5,"#d9d2c2"],[1.5,"#b8922f"]])g.box(1.9,.8,4,_*3.3,.2,-1.6,v).box(1.7,.7,2.2,_*3.3,1,-1.8,"#33414b")}]].forEach(([g,_,v],M)=>{for(let E=0;E<260;E++){let[C,F]=A(-150+n()*750,14+n()*262),N=ht-ut+(n()<.5?0:Nt);!vu([A(Ne(0),0),A(Mt+566,0),A(Mt+566,278),A(Ne(278),278)],C,F)||!bt.free(C,F,g,_,N,{road:5.4,gap:.5})||(bt.take(C,F,g,_,N),e.kit(v,C,F,N,0))}}),[[40,26,g=>{g.box(40,.06,26,0,0,0,"#ead9b0");for(let _ of[-1,1])for(let v of[-1,1])g.at(_*10.2,0,v*6.6,0,M=>{M.box(18,.2,11.4,0,.05,0,"#93c56b").box(18.4,.7,.6,0,.05,5.6,"#4a8a4c").box(18.4,.7,.6,0,.05,-5.6,"#4a8a4c").box(.6,.7,11,9,.05,0,"#4a8a4c").box(.6,.7,11,-9,.05,0,"#4a8a4c"),Me(M,Se(0,0,5.6,3.4,20),.3,_*v>0?"#e8596a":ot),M.cone(1.1,3.4,0,.3,0,"#3f7a49",7)});g.cyl(3,3.2,.7,0,0,0,Lt,14).cyl(2.7,2.7,.1,0,.66,0,Fe,14).cyl(.3,.5,1.8,0,.4,0,et,6)}],[26,15,g=>{g.box(26,.08,15,0,0,0,"#c9714f").box(22,.04,.18,0,.08,5.2,"#fffaf0").box(22,.04,.18,0,.08,-5.2,"#fffaf0").box(.18,.04,10.4,-11,.08,0,"#fffaf0").box(.18,.04,10.4,11,.08,0,"#fffaf0").box(.12,1,11.4,0,.08,0,"#fffaf0")}],[22,16,g=>{Me(g,_i(0,0,10,6,.3),.05,et),Me(g,_i(0,0,9,5.2,.3),.1,Fe),g.box(2.4,.3,13,1,.3,0,"#c79a68");for(let[_,v]of[[-9,-5],[9,5],[-8,6]])g.cyl(.18,.3,2.2,_,0,v,"#74543a",4).ball(1.8,_,3.4,v,"#76b356",1)}]].forEach(([g,_,v],M)=>{for(let E=0;E<300;E++){let[C,F]=A(-560+n()*600,14+n()*300),N=ht-ut;if(!bt.free(C,F,g,_,N,{road:7,gap:2}))continue;let[$,at]=ge(C,F);at>330||(bt.take(C,F,g,_,N),e.kit(v,C,F,N,0))}});let q=[],st=oa.map(()=>[]),pt=["#fff4dc","#f3e2c2","#fbeed2","#ecd8b4","#f6dfc6","#fffaf0"],St=["#c98a6a","#b9735a","#d9a986","#cf9a6c"],P=g=>{let _=gt/4-.05,v=Math.round((g-_)/Nt);return[g-v*Nt,v%2]},G=(g,_,v,M,E,C,F)=>{let[N,$]=P(E);if(!bt.free(g,_,v,M,E,{road:4.6,gap:.15}))return!1;let at=Bt.high(g,_,v,M,E);if(at<9)return!1;C=Math.min(C,at-3.5),C<7&&(F=4),bt.take(g,_,v,M,E);let[zt,xe]=$?[M,v]:[v,M];return st[F].push([g,.05,_,[zt/15,C/15,xe/13],N,F===1?St[Math.floor(n()*4)]:pt[Math.floor(n()*6)]]),!0},O=()=>{let g=n();return g<.5?0:g<.74?1:g<.88?2:3},Y=[[-300,632],[260,537],[680,727],[-720,537]];for(let[g,_]of Y){let v=A(g,_),M=ht-ut;if(!bt.free(...v,126,80,M,{road:5}))continue;let E=Se(0,0,25,14,30);e.kit(C=>{C.box(126,.08,80,0,0,0,"#8fc266"),C.box(126,.06,3.4,0,.06,0,et).box(3.4,.06,80,0,.06,0,et),Me(C,Se(0,0,33,21,36),.13,et),Me(C,Se(0,0,29,17.4,36),.16,"#8fc266"),Me(C,E,.19,Fe),C.cyl(2.4,2.8,1,0,.1,0,Lt,12).cyl(.4,.7,2.6,0,1,0,et,7).ball(.7,0,4,0,ot,1);for(let F of[-1,1])for(let N of[-1,1])Me(C,Se(F*44,N*26,9,5,20),.12,F*N>0?"#e8596a":ot)},...v,M,0);for(let C=0;C<90;C++){let F=n()*122-61,N=n()*76-38,[$,at]=ne([...v,M],F,N);Math.hypot(F/36,N/24)<1||Math.abs(F)<3.4||Math.abs(N)<3.4||Math.hypot((Math.abs(F)-44)/11,(Math.abs(N)-26)/7)<1||!bt.free($,at,3.4,3.4,0,{road:5,gap:.2})||(q.push([C%4?"elm":"cherry",$,at,1+n()*.4]),bt.take($,at,3,3,0))}bt.take(...v,126,80,M)}for(let g of we.all)if(g.name[0]==="o")for(let _ of[-1,1])for(let v=7;v<g.len-7;){let M=13+n()*6,E=12+n()*2,[C,F,N]=g.at(Math.min(g.len-1,v+M/2),_*(g.w/2+4.6+E/2));if(n()<.035){v+=16;continue}v+=G(C,F,M,E,N,13+n()*9,O())?M+.4:3}let Q=(g,_,v)=>{let M=Rt(g,_-.01,v),E=Rt(g,_+.01,v);return Math.atan2(-(E[1]-M[1]),E[0]-M[0])};for(let[g,_,v,M]of[[0,30,130,1.42],[1,28,520,1.46]])for(let E=_;E<v;E+=19)for(let C=-M;C<M;){let F=13+n()*6,[N,$]=Rt(g,C,E),at=(F+1.4)/Math.hypot((pn[g][0]+E)*Et(C),(pn[g][1]+E)*_t(C));C+=at,!(fr(N*.9,$*.9)>.1||n()<.16||E>275&&Math.floor(E/19)%3===0)&&(Bt.high(N,$,F,12,0)<16||G(N,$,F,12,Q(g,C,E),11+n()*8,O()))}for(let g=30;g<385;g+=21)for(let _=-920;_<920;){let v=12+n()*6,[M,E]=A(_,g+n()*2);_+=v+1.6+(n()<.12?14:0),!(g<300&&_<-110&&n()<.45||fr(M*.9,E*.9)>.2)&&G(M,E,v,12,ht-ut,9+n()*8,g<340&&_<-110?4:O())}for(let g=0,_=0;g<700&&_<26;g++){let[v,M]=n()<.55?[-860+n()*1720,420+n()*420]:ge(...Rt(1,(n()-.5)*2.6,270+n()*240)).map((F,N)=>F-Ue[N]),[E,C]=A(v,M);!bt.free(E,C,27,25,ht,{road:6,gap:1})||Bt.high(E,C,26,24,ht)<70||(bt.take(E,C,27,25,ht),x(E,C,42+n()*34,.72),_++)}oa.forEach((g,_)=>{st[_].length&&hr(r,g,st[_],{cell:260,material:qi})}),ra.forEach((g,_)=>{u[_].length&&hr(r,g,u[_],{cell:420,material:qi})});let nt=[...ha.gates.arch.flatMap(ea),...mr.flatMap((g,_)=>g.flatMap((v,M)=>na("aurelia",mr,_,M,ha.gates.lamps)))],K=(g,_)=>nt.every(([v,M])=>Math.hypot(v-g,M-_)>4),k=(g,_,v=1)=>Le(M=>M.cyl(.18,.34,2.4,0,0,0,"#74543a",4).ball(1.9*v,0,3.8,0,g,1).ball(1.2*v,.9,4.7,.5,_,0)),H=g=>Le(_=>_.cyl(.16,.26,2.6,0,0,0,"#74543a",4).box(2.6,2.4,2.6,0,2.5,0,g)),Z=g=>Le(_=>_.cone(1.1,5.4,0,.2,0,g,7)),it=g=>Le(_=>_.cyl(.16,.3,2,0,0,0,"#74543a",4).add(new dt.SphereGeometry(1.5,6,4).scale(1,2.9,1),0,5.2,0,g)),W=Le(g=>{g.cyl(.18,.32,2.8,0,0,0,"#6d5a4c",4);for(let _=0;_<6;_++)g.at(0,2.2,0,_*1.05,v=>v.add(new dt.ConeGeometry(.2,3.2,3,1,!0).translate(0,1.5,0).rotateZ(-.4-_%3*.2),0,0,0,"#6d5a4c"))});t.kind("plane",[W,k("#a6c46a","#b7cf74"),k("#5d9448","#6fa84f"),k("#e0a234","#ecbb4d")],["#ffffff"]),t.kind("elm",[W,k("#8fbd5c","#a5cd70"),k("#5f9a4a","#76b356"),k("#c8452e","#dd7a34")],["#ffffff"]),t.kind("cherry",[W,k("#f2a9bf","#f7c4d2"),k("#6fae5a","#84bd6a"),k("#c9803a","#dd9a45")],["#ffffff"]),t.kind("box",[H("#5f8a62"),H("#6fae5a"),H("#4f9150"),H("#7f9a4a")],["#ffffff"]),t.kind("poplar",[W,it("#9cc05a"),it("#578f46"),it("#e3b23e")],["#ffffff"]),t.kind("cypress",[Z("#456f52"),Z("#4b8455"),Z("#3f7a49"),Z("#477a48")],["#ffffff"]);for(let g of q)t.tree(...g);t.avenue((g,_,v)=>{let M=v.name;return K(g,_)?M==="avenue"?"plane":M.startsWith("ring")?"box":M==="broad"?null:M[0]==="g"&&M!=="garden"||M[0]==="h"?n()<.7?"plane":null:n()<.5?"elm":"cherry":null},{step:11,s:.84,off:2});for(let[g,_]of[[.98,44],[.86,36]])for(let v=0;v<_;v++){let M=v/_*gt*2,[E,C]=A(a[0]+Et(M)*60*g,a[1]+_t(M)*52*g);_t(M)>.72||!bt.free(E,C,2.6,2.6,0,{road:5,gap:.1})||(t.tree(v%3?"box":"cherry",E,C,.9),bt.take(E,C,2.6,2.6,0))}for(let g=-6;g<=6;g++)for(let _ of[-.052,.052])for(let v=64;v<128;v+=9){let M=g*.25+_*(1+4/v),[E,C]=[a[0]+_t(M)*v,a[1]-Et(M)*v*.78],[F,N]=A(E,C);Math.hypot(E/236,C/158)>.88||C>-8||!bt.free(F,N,1.8,1.8,0,{road:5,gap:.1})||(t.tree("cypress",F,N,.8),bt.take(F,N,1.8,1.8,0))}let J=(g,_,v=.95)=>{let[M,E]=ge(g,_),C=(M-Ue[0])*Et(ut)+(E-Ue[1])*_t(ut),F=-(M-Ue[0])*_t(ut)+(E-Ue[1])*Et(ut);return F<-10&&Math.hypot(C/250,F/172)<v?[C,F]:null};for(let g=0;g<2600;g++){let[_,v]=A(-240+n()*480,-165+n()*155),M=J(_,v);!M||Math.hypot(M[0],(M[1]+60)*1.28)<152&&Math.abs(M[0])<150||Pr(f(4),_,v)<3||!bt.free(_,v,3.4,3.4,0,{road:6,gap:.2})||(t.tree(n()<.6?"elm":n()<.5?"cherry":"plane",_,v,.95+n()*.5),bt.take(_,v,3,3,0))}t.scatter(24e3,[-1e3,-1e3,1e3,1e3],(g,_)=>{let v=n();return[v<.5?"elm":v<.8?"plane":"cherry",.95]},{room:3.2,road:5.6});for(let g=0;g<900;g++){let[_,v]=[-1300+n()*2600,-1050+n()*2150],M=7+Math.floor(n()*12),E=n()<.5?"elm":n()<.5?"plane":"cherry";if(!(S(_,v)&&!(v>20&&v<390&&_<-110)&&n()<.75))for(let C=0;C<M;C++){let F=C*2.4,N=3.3*Math.sqrt(C),[$,at]=A(_+Et(F)*N,v+_t(F)*N);bt.free($,at,3,3,0,{road:6.4,gap:.4})&&(t.tree(E,$,at,.95+n()*.5),bt.take($,at,2.6,2.6,0))}}t.scatter(9e3,[-1250,-1250,1250,1250],(g,_)=>{let[v,M]=ge(g,_),E=(v-Ue[0])*Et(ut)+(M-Ue[1])*_t(ut),C=-(v-Ue[0])*_t(ut)+(M-Ue[1])*Et(ut);return!S(E,C)&&fr(g*.5,_*.5)>-.3?["elm",1.2]:null},{room:5,road:7}),t.lamps(g=>{g.cyl(.12,.22,4.8,0,0,0,"#3a3f45",6).box(1.9,.12,.12,0,4.7,0,ot);for(let _ of[-1,1])g.lamp(.34,_*.85,5,0);g.ball(.2,0,5,0,ot,0)},{step:25,color:"#ffc874",reach:10}),t.light([...ne(ue.hall,0,12),38,"#ffc266",.2],[...ne(ue.bank,0,14),32,"#ffc266",.2],[...ne(ue.deals,0,12),28,"#ffc266",.2],[...ne(ji,0,14),34,"#ffb04a",.2],[...ne(ur,4,24),40,"#ffb84a",.2],[...es,62,"#ffd07a",.15],[...U,26,"#ffe2a0",.3],[...A(-196),30,"#ffcc7a",.2],...b.map(([g,_,v])=>[...ne([g,_,ht-ut],0,14),20,v===Wt?"#ff7a6a":"#ffb04a",.2]),...[-140,-90,-40,40,90,140,190].map(g=>[...A(g,0),22,"#ffc874",.15]));let X={value:0},tt={value:0},rt=new dt.MeshBasicMaterial({vertexColors:!0});if(rt.onBeforeCompile=g=>{g.uniforms.chase=X,g.uniforms.dusk=tt,g.vertexShader=`attribute float place;
varying float vOn;
uniform float chase;
uniform float dusk;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vOn = mix(.8, .3 + 1.2 * step(mod(place - floor(chase), 4.), 1.5), dusk);`),g.fragmentShader=`varying float vOn;
`+g.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= vOn;`)},ei.length){let g=is(v=>{for(let[M,E,C]of ei)v.box(.5,.5,.5,M,E-.25,C,"#ffd98a",0,{top:null})}),_=new Float32Array(ei.length*12);ei.forEach((v,M)=>_.fill(v[3]%4,M*12,M*12+12)),g.setAttribute("place",new dt.BufferAttribute(_,1)),r.add(new dt.Mesh(g,rt))}let mt=(g,_)=>{for(let[v,M]of t.strips)for(let E=v+6;E<M-4;E+=g)_(we.roads.avenue.at(E,0),Math.round(E/g))},It=A(-60,34),Ot=t.glow(g=>{mt(27,([M,E,C],F)=>g.at(M,0,E,C+Nt,N=>{for(let $=0;$<=12;$++){let at=$/12;N.ball(.42,-12+at*24,11.6-4.4*4*at*(1-at)*.5,0,$%3?"#ffd98a":"#ffffff",0)}for(let $=0;$<8;$++){let at=$*gt/4;N.ball(.36,Et(at)*1.5,8.2+_t(at)*1.5,0,F%2?"#ffd98a":"#ff9a8a",0)}}));let[_,v]=It;for(let M=0;M<90;M++){let E=(M+.5)/90,C=M*2.4;g.ball(.36,_+Et(C)*(6.2-E*5.7),2+E*18,v+_t(C)*(6.2-E*5.7),M%3?"#ffce5a":"#ff6a6a",0)}g.ball(1,_,21.4,v,"#ffe9a0",1)},1.25,.9);bt.take(...It,16,16,0),t.only(0,g=>{let[_,v]=It;g.cyl(5,5.4,1.4,_,0,v,Wt,14);for(let M=0;M<6;M++)g.cone(6.4-M*.98,5.4,_,1.4+M*2.8,v,M%2?"#2f6b4c":"#285f43",10);mt(27,([M,E,C])=>g.at(M,0,E,C+Nt,F=>{for(let N of[-1,1])F.cyl(.14,.2,11.8,N*12.2,0,0,Be,5)}))}),t.only(1,g=>mt(9,([_,v,M],E)=>g.at(_,0,v,M,C=>{for(let F of[-3,3])C.box(4,.36,1.6,F*1.1,.16,0,["#e4586a","#f0c62e","#e98fae","#fff4de"][(E+(F>0?1:0))%4])}))),t.only(2,g=>{for(let _=0;_<18;_++){let v=-.35+_*.225,[M,E]=A(Et(v)*55,a[1]+_t(v)*46);Math.hypot(M-U[0],E-U[1])>17&&g.parasol(M,E,[Wt,"#fff4de",ot][_%3],.05).table(M,E,.05,"#b98f6a")}}),t.only(3,g=>mt(36,([_,v,M],E)=>g.at(_,0,v,M+Nt,C=>{for(let F of[-1,1])C.box(.4,10,.4,F*12.2,0,0,Be);C.box(24.4,2.4,.3,0,7.4,0,E%2?Wt:Zt).box(24.6,.4,.5,0,9.8,0,ot);for(let F=0;F<7;F++)C.ball(.5,-9+F*3,8.6,.2,ot,0)})));let Tt=new dt.Mesh(Le(g=>{g.add(new dt.SphereGeometry(1,14,8).scale(19,4.8,4.8),0,0,0,"#f3e3bd",.6);for(let[_,v,M]of[[0,4.72,Zt],[9,4.2,ot],[-9,4.2,ot]])g.add(new dt.TorusGeometry(v,.26,3,14).rotateY(Nt),_,0,0,M);for(let _=0;_<4;_++)g.add(new dt.BoxGeometry(6,5,.4).translate(0,4.6,0).rotateX(_*Nt+Nt/2),-15.4,0,0,Zt);g.box(8,1.7,2.2,1,-6.4,0,et).box(7,.7,2.26,1,-5.8,0,"#33414b")}),t.dye);s.add(Tt);let $t=(()=>{let g=new dt.CylinderGeometry(5.5,.7,105,12,6,!0).translate(0,52.5,0),_=g.attributes.position,v=new Float32Array(_.count*3);for(let M=0;M<_.count;M++){let E=(1-_.getY(M)/105)**1.8*.24;v.set([E,E*.88,E*.62],M*3)}return g.setAttribute("color",new dt.BufferAttribute(v,3)),Ki(s,g,6,{material:new dt.MeshBasicMaterial({vertexColors:!0,transparent:!0,blending:dt.AdditiveBlending,depthWrite:!1})})})(),re=[ne(ji,-26,14),ne(ji,26,14),...b.slice(0,2),ne(ue.hall,-30,12),ne(ue.hall,30,12)],Ct=Ki(s,Le(g=>{g.box(2.2,.9,.7,0,1.3,0,"#7a4a30").box(.5,1.3,.4,1.2,1.9,0,"#7a4a30").box(.9,.4,.36,1.6,2.9,0,"#6a3f28");for(let _ of[-.8,.8])for(let v of[-.22,.22])g.box(.2,1.4,.18,_,0,v,"#5a3420");g.box(.5,.9,.5,0,2.2,0,"#ffffff").ball(.26,.1,3.3,0,"#ffffff",0)}),9,{material:t.dye,colors:[Wt,ot,"#3f7fae","#ffffff",Zt,"#4f9a5a","#e8873a","#d9569a",Dn]}),Ft=Ki(s,Le(g=>g.slab([[-2.6,0],[2.4,0],[3.4,.9],[-2.9,.9]],1.7,0,0,0,"#ffffff",.1).box(4.4,.1,1.2,0,.85,0,"#8a5a34").box(.45,.9,.5,-.6,.8,0,Dn).ball(.28,-.6,2,0,"#d9a57e",0).box(.4,.8,.5,1.1,.8,0,Wt).ball(.26,1.1,1.9,0,"#c48a62",0)),5,{material:t.dye,colors:["#fff4de","#c4452f","#3f7a5a","#e3b04b",Zt]}),jt=Ki(s,Le(g=>{for(let _=0;_<8;_++){let v=_*gt/4,M=v+gt/4,E=_%2?"#fff4de":ot,C=(N,$)=>[[Et(v)*$,N,_t(v)*$],[Et(M)*$,N,_t(M)*$]],F=[[2.4,.7],[5,3.8],[8.6,5.2],[12,4],[14,.1]].map(N=>C(...N));for(let N=0;N<4;N++)ca(g,[...F[N][0],...F[N+1][0],...F[N+1][1],...F[N][0],...F[N+1][1],...F[N][1]],E)}g.box(1.8,1.4,1.8,0,0,0,"#a8713f")}),5,{material:t.dye}),qe=2,mn=g=>{X.value=g*5;let _=g*.02+.4,v=330*Et(_),[M,E]=A(v,-150+90*_t(_*2));Tt.position.set(M,104+_t(g*.2)*2,E),Tt.rotation.y=ht-ut+(_t(_)>0?gt:0),$t.visible&&(re.forEach(([N,$],at)=>$t.set(at,N,2,$,0,1,_t(g*.23+at*1.3)*.22,-.06+Et(g*.17+at*2)*.14)),$t.flush());let[C,F]=dn[0];for(let N=0;N<9;N++){let $=g*.16+N*.055+.03*_t(g*.3+N*2),at=3.4+N*5%9,[zt,xe]=ne([C,F,ht-ut],Et($)*(dn[1]-at),_t($)*(dn[2]-at)),[ii,si]=ne([C,F,ht-ut],Et($+.02)*(dn[1]-at),_t($+.02)*(dn[2]-at));Ct.set(N,zt,Math.abs(_t(g*7+N))*.4,xe,Math.atan2(-(si-xe),ii-zt),1.25)}Ct.flush();for(let N=0;N<5;N++){let $=g*.05*(N%2?1:-1)+N*1.3,[at,zt]=A(-166+Et($)*33,-61+_t($)*12);Ft.set(N,at,.1,zt,Math.atan2(-Et($)*12,-_t($)*33)+(N%2?0:gt),qe?1:0)}Ft.flush();for(let N=0;N<5;N++){let $=(g*.012+N*.2)%1,[at,zt]=A(-120+N*70+$*120,-120-N%2*40-$*60);jt.set(N,at,6+$*150,zt,N,qe===2?Math.min(1,$*12,(1-$)*8)*1.2:0)}jt.flush()},gn=bu(s,{n:90,color:"#f7bfd0",size:2.6,speed:5,wind:4,high:60});return t.done({rides:[vi("#20262d"),aa(),vi("#d9d2c2"),aa(),vi("#8f2436",1),vi("#b8922f")],move:(g,_,v,M)=>{mn(g),gn.visible&&gn.fall(_||0,v||0,M||0)},walker:Mu("#a83a3a"),mood({season:g,night:_,calm:v}){qe=g,yi.night.value=tt.value=_?1:0,yi.snow.value=g?0:.85,yi.green.value.set(["#dfe6e8","#8fbf62","#5f9a48","#a8933f"][g]),yi.haze.value.set(_?"#2a3050":"#e9d9b6"),Ot.visible=g===0,$t.visible=!!_,gn.visible=g===1&&!_&&!v}})}export{bt as G,pr as LAND,we as N,pn as RINGS,Rt as RP,ha as city};

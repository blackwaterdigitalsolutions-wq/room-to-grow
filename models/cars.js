// A small photo studio for the cars. It runs in a page, only when test/tools/cars.mjs makes the pictures, never in the game.
// Each car is three outlines (side, top and end, in metres, front at +x) rounded into one solid, then paint, wheels and extras. Shapes are in car-shapes.js
const X0 = -3.2, XW = 6.4, Y0 = -.3, YW = 3.2, ZW = 1.6;
// corners [x, y, r]: r is how far along each edge the corner starts to bend
function rounded(p, r0 = .08, n = 26) { const o = []; p.forEach((c, i) => { const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length], r = c[2] ?? r0, la = Math.hypot(a[0] - c[0], a[1] - c[1]), lb = Math.hypot(b[0] - c[0], b[1] - c[1]), ra = Math.min(r, la * .5), rb = Math.min(r, lb * .5); if (r < .001) return o.push([c[0], c[1]]); const A = [c[0] + (a[0] - c[0]) / la * ra, c[1] + (a[1] - c[1]) / la * ra], B = [c[0] + (b[0] - c[0]) / lb * rb, c[1] + (b[1] - c[1]) / lb * rb]; for (let k = 0; k <= n; k++) { const t = k / n, u = 1 - t; o.push([u * u * A[0] + 2 * u * t * c[0] + t * t * B[0], u * u * A[1] + 2 * u * t * c[1] + t * t * B[1]]); } }); return o; }
function sdf(poly, w, h, x0, y0, xw, yw) { const d = new Float32Array(w * h), n = poly.length; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = x0 + (i + .5) / w * xw, y = y0 + (j + .5) / h * yw; let m = 1e9, s = 1; for (let a = 0, b = n - 1; a < n; b = a++) { const ex = poly[b][0] - poly[a][0], ey = poly[b][1] - poly[a][1], wx = x - poly[a][0], wy = y - poly[a][1], t = Math.max(0, Math.min(1, (wx * ex + wy * ey) / (ex * ex + ey * ey || 1e-9))), q = (wx - ex * t) ** 2 + (wy - ey * t) ** 2; if (q < m) m = q; const c1 = y >= poly[a][1], c2 = y < poly[b][1], c3 = ex * wy > ey * wx; if (c1 && c2 && c3 || !c1 && !c2 && !c3) s = -s; } d[j * w + i] = s * Math.sqrt(m); } return d; }
const VERT = '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0,1);}';
const FRAG = car => `#version 300 es
precision highp float; precision highp sampler2D; out vec4 O;
uniform vec2 res, off; uniform float zoom; uniform vec2 pan; uniform sampler2D bs, bt, bc, cs, ct, cc, ps, pt, pf, ms, mt, mf;
const float X0=${X0.toFixed(2)}, XW=${XW.toFixed(2)}, Y0=${Y0.toFixed(2)}, YW=${YW.toFixed(2)}, ZW=${ZW.toFixed(2)};
float smax(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;} float smin(float a,float b,float k){return -smax(-a,-b,k);}
float B(sampler2D t,vec2 u){ vec2 s=vec2(textureSize(t,0)),p=u*s-.5,i=floor(p),f=p-i,g=1.-f; vec2 w0=g*g*g/6.,w3=f*f*f/6.,w1=2./3.-.5*f*f*(2.-f),w2=1.-w0-w1-w3,a=w0+w1,b=w2+w3,h0=(i-.5+w1/a)/s,h1=(i+1.5+w3/b)/s; return a.y*(a.x*texture(t,h0).r+b.x*texture(t,vec2(h1.x,h0.y)).r)+b.y*(a.x*texture(t,vec2(h0.x,h1.y)).r+b.x*texture(t,h1).r); }
float S(sampler2D t,float x,float y){vec2 u=vec2((x-X0)/XW,(y-Y0)/YW),c=clamp(u,.002,.998);return B(t,c)+length((u-c)*vec2(XW,YW));}
float T(sampler2D t,float x,float z){vec2 u=vec2((x-X0)/XW,z/ZW),c=clamp(u,.002,.998);return B(t,c)+length((u-c)*vec2(XW,ZW));}
float C(sampler2D t,float z,float y){vec2 u=vec2(z/ZW,(y-Y0)/YW),c=clamp(u,.002,.998);return B(t,c)+length((u-c)*vec2(ZW,YW));}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
float cylz(vec3 p,float r,float h,float e){vec2 d=vec2(length(p.xy)-r,abs(p.z)-h)+e;return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}
float cylx(vec3 p,float r,float h,float e){return cylz(p.zyx,r,h,e);} float cyly(vec3 p,float r,float h,float e){return cylz(p.xzy,r,h,e);}
float ell(vec3 p,vec3 r){float k=length(p/r),g=length(p/(r*r));return k*(k-1.)/max(g,1e-4);}
float tor(vec3 p,float R,float r){return length(vec2(length(p.xy)-R,p.z))-r;}
float z2(float a){return a*a;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
// materials: 0 paint, 1 glass, 2 chrome, 3 rubber, 4 rim, 5 dark, 6 lamp, 7 second paint, 8 leather, 9 wood, 10 red lamp, 11 brass
struct H{float d;int m;}; H U(H a,float d,int m){if(d<a.d){a.d=d;a.m=m;}return a;}
const float WR=${car.wr.toFixed(3)}, WF=${car.wf.toFixed(3)}, WB=${car.wb.toFixed(3)}, WZ=${car.wz.toFixed(3)}, WT=${car.wt.toFixed(3)}, RIM=${(car.rim ?? .68).toFixed(3)}, ARCH=${(car.arch ?? 1.13).toFixed(3)};
H wheel(H h,vec3 p,float wx){ vec3 q=vec3(p.x-wx,p.y-WR,abs(p.z)-WZ); if(length(q)>WR+.35) return U(h,length(q)-WR-.2,3); // q.z>0 is the outside face
  float R=WR*RIM, t=max(cylz(q,WR,WT*.5,.05),-(length(q.xy)-R)); t=max(t,-(max(abs(length(q.xy)-WR*.86)-.006,.0)+ (WT*.5-.006-q.z)*1.)); h=U(h,t,3);
  h=U(h,max(abs(length(q.xy)-R)-.014,abs(q.z)-WT*.5-.004),${car.lip ?? 4}); h=U(h,max(length(q.xy)-R,abs(q.z+.02)-.02),5);
  float n=${(car.spokes ?? 5).toFixed(1)}, a0=atan(q.y,q.x), a=a0+.3, s=6.28318/n; a=mod(a+s*.5,s)-s*.5; float l=length(q.xy); vec2 e=l*vec2(cos(a),sin(a));
  float face=WT*.5-.045+.03*smoothstep(0.,R,l); ${car.rimSdf || `float w=mix(.055,.034,l/R); float sp=max(max(abs(e.y)-w,l-R),abs(q.z-face)-.018); h=U(h,sp*.8,4);`} h=U(h,cylz(q-vec3(0,0,WT*.5-.04),.055,.03,.012),${car.hub ?? 4}); ${car.white ? 'h=U(h,max(abs(length(q.xy)-WR*.79)-WR*.07,abs(q.z-WT*.5+.004)-.012),12);' : ''} return h; }
float bodyD(vec3 p){ float z=abs(p.z), y=p.y+${(car.crown ?? .05).toFixed(3)}*z*z; float d=smax(smax(S(bs,p.x,y),T(bt,p.x,z),${(car.kt ?? .16).toFixed(3)}),C(bc,z,p.y),${(car.k ?? .12).toFixed(3)});
  ${car.shape || ''} return d; }
float cabD(vec3 p){ ${car.noCab ? 'return 9.;' : `float z=abs(p.z), y=p.y+${(car.crownC ?? .06).toFixed(3)}*z*z; return smax(smax(S(cs,p.x,y),T(ct,p.x,z),${(car.kc ?? .14).toFixed(3)}),C(cc,z,p.y),${(car.kcs ?? .1).toFixed(3)});`} }
H map(vec3 p){ float b=bodyD(p), c=cabD(p), z=abs(p.z); float d=smin(b,c,${(car.join ?? .03).toFixed(3)});
  ${car.noArch ? '' : `for(int i=0;i<2;i++){ float wx=i==0?WF:WB; if(i==1&&${car.skirt ? 'true' : 'false'}) continue; float a=max(length(vec2(p.x-wx,p.y-WR))-WR*ARCH,-(z-(WZ-WT*.5-.12))); d=smax(d,-a,.02); }`}
  H h=H(d,0); h=wheel(h,p,WF); h=wheel(h,p,WB); vec3 s=vec3(p.xy,z); ${car.extra || ''} return h; }
vec3 N(vec3 p){vec2 e=vec2(.004,-.004);return normalize(e.xyy*map(p+e.xyy).d+e.yyx*map(p+e.yyx).d+e.yxy*map(p+e.yxy).d+e.xxx*map(p+e.xxx).d);}
float soft(vec3 r){ vec2 q=r.xz/max(r.y,.08); return smoothstep(1.3,1.,abs(q.x-.1))*smoothstep(.34,.26,abs(q.y-.55))*step(.08,r.y)+.55*smoothstep(1.3,1.,abs(q.x-.1))*smoothstep(.10,.05,abs(q.y-1.25))*step(.08,r.y); }
vec3 env(vec3 r){ // a studio: pale ceiling, one long softbox, darker floor
  float u=r.y; vec3 c=mix(vec3(.10,.13,.16),vec3(.36,.44,.50),smoothstep(-.15,.12,u)); c=mix(c,vec3(.80,.88,.93),smoothstep(.12,.9,u)); vec2 q=r.xz/max(u,.05); float bx=smoothstep(1.02,.94,abs(q.x-.55))*smoothstep(.42,.36,abs(q.y+1.15))*step(.05,u); return c+bx*vec3(1.6,1.55,1.45); }
float shadow(vec3 o,vec3 l){float r=1.,t=.03;for(int i=0;i<36;i++){float d=map(o+l*t).d;r=min(r,9.*d/t);t+=clamp(d,.02,.25);if(r<.01||t>5.)break;}return smoothstep(0.,1.,clamp(r,0.,1.));}
float ao(vec3 p,vec3 n){float s=0.,w=1.;for(int i=1;i<6;i++){float h=.05*float(i)*float(i)*.6;s+=w*(h-map(p+n*h).d);w*=.55;}return clamp(1.-1.6*s,0.,1.);}
vec4 paintAt(vec3 p,vec3 n,out int m){ vec4 c=vec4(0); vec4 k=vec4(0); vec3 a=abs(n); float z=abs(p.z);
  float fx=n.x>0.?1.:0.; if(a.z>.62){vec2 u=vec2((p.x-X0)/XW,(p.y-Y0)/YW);c=texture(ps,u);k=texture(ms,u);} else if(a.x>${(car.faceAt ?? .72).toFixed(2)}){vec2 u=vec2(p.z/ZW*.25+(n.x>0.?.25:.75),(p.y-Y0)/YW);c=texture(pf,u);k=texture(mf,u);} else {vec2 u=vec2((p.x-X0)/XW,p.z/ZW*.5+.5);c=texture(pt,u);k=texture(mt,u);}
  m=c.a>.5?int(k.r*255./16.+.5):0; return c; }
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
vec4 shade(vec2 px){ vec3 D=normalize(vec3(.612,.5,-.612)), R=normalize(vec3(D.z,0,-D.x)), Up=cross(D,R); vec2 v=(px-.5*res)/res.x*zoom+pan; vec3 o=R*v.x+Up*v.y+D*7.+vec3(0,.6,0), rd=-D; float t=2.; H h; bool hit=false;
  for(int i=0;i<170;i++){ h=map(o+rd*t); if(h.d<.0012){hit=true;break;} t+=h.d*.8; if(t>12.||(o+rd*t).y<-.001)break; }
  vec3 L=normalize(vec3(.35,.86,-.50));
  if(!hit){ float g=-o.y/rd.y; vec3 p=o+rd*g; if(g<0.) return vec4(0); float a=1.-ao(p+vec3(0,.004,0),vec3(0,1,0)); vec3 q=vec3(p.x,0,abs(p.z)); float s=1.-shadow(p+vec3(0,.01,0),L); float al=clamp(a*.62+s*.34,0.,.86); return vec4(vec3(.015,.05,.06)*al,al); }
  vec3 p=o+rd*t,n=N(p); int m=h.m, pm; vec3 A=vec3(.5); float gl=.0,f0=.04,rough=0.; 
  if(m==0){ vec4 c=paintAt(p,n,pm); vec3 base=lin(${car.base}); ${car.tint || ''} A=mix(base,lin(c.rgb/max(c.a,.001)),c.a); m=pm; gl=1.; }
  else if(m==7){A=lin(${car.second || 'vec3(.9,.86,.78)'});gl=1.;} else if(m==8)A=lin(${car.leather || 'vec3(.45,.2,.14)'}); else if(m==9){A=lin(vec3(.72,.5,.3))*(.86+.14*sin(p.y*90.+sin(p.x*9.)*2.));gl=.3;}
  if(m==1){A=vec3(.004,.016,.024);gl=2.;} if(m==2||m==4||m==11){A=m==11?lin(vec3(.93,.72,.32)):m==4?lin(${car.rimCol || 'vec3(.80,.83,.85)'}):vec3(.72,.76,.78);} if(m==3)A=vec3(.012,.013,.015); if(m==5)A=vec3(.010,.012,.014); if(m==6)A=vec3(.9,.92,.86); if(m==10)A=vec3(.55,.02,.015); if(h.m==12)A=lin(vec3(.95,.92,.84)); if(m==13)A=lin(vec3(.88,.50,.42)); if(m==14){A=lin(vec3(.95,.92,.84)); if(n.x>.7)A=lin(texture(pf,vec2(p.z/ZW*.25+.25,(p.y-Y0)/YW)).rgb);}
  float nv=max(dot(n,D),0.), df=max(dot(n,L),0.), s=df>0.?shadow(p+n*.012,L):0., O_=ao(p,n), sky=.5+.5*n.y; vec3 r=reflect(-D,n), e=env(r); float fr=.04+.96*pow(1.-nv,5.);
  vec3 c=A*(df*s*vec3(1.42,1.36,1.24)+mix(vec3(.16,.16,.18),vec3(.42,.47,.52),sky)*O_);
  float ro=mix(.35,1.,O_);
  if(m==0||m==7) c+=e*(fr*1.0+.012)*ro+(A*.55+.09)*soft(r)*O_+vec3(1)*(pow(max(dot(r,L),0.),300.)*1.3+pow(max(dot(r,L),0.),30.)*.10)*s;
  if(m==1){ float g=smoothstep(-.2,1.,n.y); float q=smoothstep(.55,1.25,p.y+.12*sin(p.x*3.+p.z*2.)); c=mix(vec3(.05,.17,.20),vec3(.004,.018,.03),q)*(.45+.55*O_)+e*(.02+fr*.8)*ro+vec3(.05,.085,.10)*soft(r); }
  if(m==2||m==11) c=A*e*1.15*ro+pow(max(dot(r,L),0.),90.)*s*vec3(1.); if(m==4) c=c*.55+A*e*.5*ro+pow(max(dot(r,L),0.),50.)*s*.5;
  if(m==3) c+=e*.02*O_+.01; if(m==5) c+=e*fr*.3*O_; if(m==6) c=c*.55+e*.2+vec3(.22,.24,.2); if(m==10) c=c+e*.05+vec3(.12,.0,.0); if(m==9) c+=e*fr*.5;
  c=c/(1.+max(c-vec3(.75),0.)*.55); return vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.); }
void main(){ vec4 s=vec4(0); for(int i=0;i<AA;i++)for(int j=0;j<AA;j++) s+=shade(gl_FragCoord.xy+off+(vec2(i,j)+.5)/float(AA)-.5); O=s/float(AA*AA); }`;
// draw(pen): pen.side / pen.top / pen.front / pen.back take real metres
function paintMaps(car) { const make = (w, h, tf) => { const mk = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c.getContext('2d', { willReadFrequently: true }); }, C = mk(), M = mk(); return { C, M, tf }; }, Wd = 2048, side = make(Wd, 1024), top = make(Wd, 1024), face = make(Wd, 1024);
  const pen = (m, map) => { const both = f => { f(m.C, 0); f(m.M, 1); }, trace = (c, pts, close = true, r = 0) => { c.beginPath(); const q = r ? rounded(pts, r) : pts; q.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](...map(p))); if (close) c.closePath(); }, code = k => `rgb(${k * 16},0,0)`;
    const o = { poly: (pts, col, mat = 0, r = 0) => (both((c, k) => { trace(c, pts, true, r); c.fillStyle = k ? code(mat) : col; c.fill(); }), o), line: (pts, col = 'rgba(0,0,0,.62)', w = .012, mat = 0, close = false, r = 0) => (both((c, k) => { trace(c, pts, close, r); c.strokeStyle = k ? code(mat) : col; c.lineWidth = w * Wd / 6.4 * (map.k || 1); c.lineJoin = c.lineCap = 'round'; c.stroke(); }), o), dot: (x, y, r, col, mat = 0) => o.poly(Array.from({ length: 40 }, (_, i) => [x + Math.cos(i / 20 * Math.PI) * r, y + Math.sin(i / 20 * Math.PI) * r]), col, mat), ring: (x, y, r, w, col, mat = 0) => o.line(Array.from({ length: 40 }, (_, i) => [x + Math.cos(i / 20 * Math.PI) * r, y + Math.sin(i / 20 * Math.PI) * r]), col, w, mat, true), text: (t, x, y, h, col, flip) => { const [a, b] = map([x, y]), k = Wd / XW; m.C.save(); m.C.translate(a, b); m.C.scale(flip ? -1 : 1, -1); m.C.fillStyle = col; m.C.font = `800 ${h * k}px Figtree, sans-serif`; m.C.textAlign = 'center'; m.C.textBaseline = 'middle'; m.C.fillText(t, 0, 0); m.C.restore(); return o; } }; return o; };
  const sm = p => [(p[0] - X0) / XW * Wd, (p[1] - Y0) / YW * 1024], tm = p => [(p[0] - X0) / XW * Wd, (p[1] / ZW * .5 + .5) * 1024], fm = at => { const f = p => [(p[0] / ZW * .25 + at) * Wd, (p[1] - Y0) / YW * 1024]; return f; };
  car.draw({ side: pen(side, sm), top: pen(top, tm), front: pen(face, fm(.25)), back: pen(face, fm(.75)), both: null }); return [side.C, top.C, face.C, side.M, top.M, face.M].map(c => c.canvas); }
export async function shoot(car, W = 1200, HH = 800, AA = 2) {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = HH; const gl = cv.getContext('webgl2', { preserveDrawingBuffer: true, premultipliedAlpha: true, alpha: true }); gl.getExtension('OES_texture_float_linear');
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x; }, pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG(car).replace('out vec4 O;', `out vec4 O;\n#define AA ${AA}`))); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(pr)); gl.useProgram(pr);
  const bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
  let u = 0; const set = (name, f) => { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); f(); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.uniform1i(gl.getUniformLocation(pr, name), u++); };
  const mir = p => { const r = rounded(p); return r; }, fl = (n, d, w, h) => set(n, () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.R32F, w, h, 0, gl.RED, gl.FLOAT, d)), side = (n, p) => fl(n, sdf(mir(p), 1024, 512, X0, Y0, XW, YW), 1024, 512), top = (n, p) => fl(n, sdf(mir([...p, ...p.slice().reverse().map(q => [q[0], -q[1], q[2]])]), 1024, 256, X0, 0, XW, ZW), 1024, 256), end = (n, p) => fl(n, sdf(mir([...p, ...p.slice().reverse().map(q => [-q[0], q[1], q[2]])]), 256, 512, 0, Y0, ZW, YW), 256, 512);
  side('bs', car.side); top('bt', car.top); end('bc', car.end); const none = [[-.1, 0], [.1, 0], [0, .1]]; side('cs', car.cab || none); top('ct', car.cabTop || [[-.1, .1], [.1, .1]]); end('cc', car.cabEnd || [[.1, 0], [.1, .1]]);
  paintMaps(car).forEach((c, i) => set(['ps', 'pt', 'pf', 'ms', 'mt', 'mf'][i], () => { gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); }));
  const un = n => gl.getUniformLocation(pr, n); gl.uniform2f(un('res'), W, HH); gl.uniform1f(un('zoom'), car.zoom ?? 5.4); gl.uniform2f(un('pan'), ...(car.pan || [0, 0])); gl.uniform2f(un('off'), 0, 0); gl.enable(gl.SCISSOR_TEST);
  const B = 100; for (let y = 0; y < HH; y += B) { gl.scissor(0, y, W, B); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.finish(); await new Promise(r => setTimeout(r)); } return cv.toDataURL('image/webp', .95); }

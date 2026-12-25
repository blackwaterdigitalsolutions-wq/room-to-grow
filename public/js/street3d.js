/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ch=0,ul=1,Rh=2;var Tf=1,Bc=2,Vn=3,hi=0,je=1,Gn=2,ci=0,gs=1,dl=2,pl=3,ml=4,Ih=5,Ei=100,Ph=101,Lh=102,Uh=103,Dh=104,Nh=200,Fh=201,Oh=202,Bh=203,fa=204,ha=205,zh=206,Vh=207,Hh=208,Gh=209,Wh=210,kh=211,Xh=212,Yh=213,Zh=214,ua=0,da=1,pa=2,ys=3,ma=4,ga=5,xa=6,_a=7,Ef=0,Jh=1,$h=2,li=0,qh=1,Kh=2,jh=3,Qh=4,tu=5,eu=6,zc=7;var Af=300,vs=301,Ms=302,ba=303,ya=304,xo=306,va=1e3,Ri=1001,Ma=1002,rn=1003,nu=1004;var fr=1005;var wn=1006,Io=1007;var Ii=1008;var Xn=1009,Cf=1010,Rf=1011,Js=1012,Vc=1013,Pi=1014,Tn=1015,or=1016,Hc=1017,Gc=1018,Ss=1020,If=35902,Pf=1021,Lf=1022,bn=1023,Uf=1024,Df=1025,xs=1026,ws=1027,Wc=1028,kc=1029,Nf=1030,Xc=1031;var Yc=1033,Br=33776,zr=33777,Vr=33778,Hr=33779,Sa=35840,wa=35841,Ta=35842,Ea=35843,Aa=36196,Ca=37492,Ra=37496,Ia=37808,Pa=37809,La=37810,Ua=37811,Da=37812,Na=37813,Fa=37814,Oa=37815,Ba=37816,za=37817,Va=37818,Ha=37819,Ga=37820,Wa=37821,Gr=36492,ka=36494,Xa=36495,Ff=36283,Ya=36284,Za=36285,Ja=36286;var Wr=2300,$a=2301,Po=2302,gl=2400,xl=2401,_l=2402;var iu=3200,su=3201;var Of=0,ru=1,ai="",Ke="srgb",Rs="srgb-linear",_o="linear",pe="srgb";var Qi=7680;var bl=519,ou=512,au=513,cu=514,Bf=515,lu=516,fu=517,hu=518,uu=519,yl=35044;var vl="300 es",Wn=2e3,kr=2001,ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lo=Math.PI/180,qa=180/Math.PI;function Is(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]).toLowerCase()}function Ve(n,t,e){return Math.max(t,Math.min(e,n))}function du(n,t){return(n%t+t)%t}function Uo(n,t,e){return(1-e)*n+e*t}function Fs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],h=i[7],u=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],y=s[1],M=s[4],_=s[7],U=s[2],R=s[5],I=s[8];return r[0]=o*x+a*y+c*U,r[3]=o*m+a*M+c*R,r[6]=o*p+a*_+c*I,r[1]=l*x+f*y+h*U,r[4]=l*m+f*M+h*R,r[7]=l*p+f*_+h*I,r[2]=u*x+d*y+g*U,r[5]=u*m+d*M+g*R,r[8]=u*p+d*_+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-i*r*f+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=f*o-a*l,u=a*c-f*r,d=l*r-o*c,g=e*h+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(s*l-f*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(f*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Do.makeScale(t,e)),this}rotate(t){return this.premultiply(Do.makeRotation(-t)),this}translate(t,e){return this.premultiply(Do.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Do=new jt;function zf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Xr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pu(){let n=Xr("canvas");return n.style.display="block",n}var Ml={};function Ws(n){n in Ml||(Ml[n]=!0,console.warn(n))}function mu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function gu(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function xu(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var oe={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(n.r=kn(n.r),n.g=kn(n.g),n.b=kn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(n.r=_s(n.r),n.g=_s(n.g),n.b=_s(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ai?_o:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function kn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _s(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Sl=[.64,.33,.3,.6,.15,.06],wl=[.2126,.7152,.0722],Tl=[.3127,.329],El=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Al=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[Rs]:{primaries:Sl,whitePoint:Tl,transfer:_o,toXYZ:El,fromXYZ:Al,luminanceCoefficients:wl,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:Sl,whitePoint:Tl,transfer:pe,toXYZ:El,fromXYZ:Al,luminanceCoefficients:wl,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}});var ts,Ka=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ts===void 0&&(ts=Xr("canvas")),ts.width=t.width,ts.height=t.height;let i=ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=kn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(kn(e[i]/255)*255):e[i]=kn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_u=0,Yr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Is(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(No(s[o].image)):r.push(No(s[o]))}else r=No(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function No(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ka.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bu=0,Qe=class n extends ui{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ri,s=Ri,r=wn,o=Ii,a=bn,c=Xn,l=n.DEFAULT_ANISOTROPY,f=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Is(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Af)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case va:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case va:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Af;Qe.DEFAULT_ANISOTROPY=1;var Te=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(d+1)/2,U=(p+1)/2,R=(f+u)/4,I=(h+x)/4,D=(g+m)/4;return M>_&&M>U?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=R/i,r=I/i):_>U?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=R/s,r=D/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=I/r,s=D/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(u-f)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends ui{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Qe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Yr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends ja{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Zr=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],f=i[s+2],h=i[s+3],u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(h!==x||c!==u||l!==d||f!==g){let m=1-a,p=c*u+l*d+f*g+h*x,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let U=Math.sqrt(M),R=Math.atan2(U,p*y);m=Math.sin(m*R)/U,a=Math.sin(a*R)/U}let _=a*y;if(c=c*m+u*_,l=l*m+d*_,f=f*m+g*_,h=h*m+x*_,m===1-a){let U=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=U,l*=U,f*=U,h*=U}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],f=i[s+3],h=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+f*h+c*d-l*u,t[e+1]=c*g+f*u+l*h-a*d,t[e+2]=l*g+f*d+a*u-c*h,t[e+3]=f*g-a*h-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(s/2),h=a(r/2),u=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*f*h+l*d*g,this._y=l*d*h-u*f*g,this._z=l*f*g+u*d*h,this._w=l*f*h-u*d*g;break;case"YXZ":this._x=u*f*h+l*d*g,this._y=l*d*h-u*f*g,this._z=l*f*g-u*d*h,this._w=l*f*h+u*d*g;break;case"ZXY":this._x=u*f*h-l*d*g,this._y=l*d*h+u*f*g,this._z=l*f*g+u*d*h,this._w=l*f*h-u*d*g;break;case"ZYX":this._x=u*f*h-l*d*g,this._y=l*d*h+u*f*g,this._z=l*f*g-u*d*h,this._w=l*f*h+u*d*g;break;case"YZX":this._x=u*f*h+l*d*g,this._y=l*d*h+u*f*g,this._z=l*f*g-u*d*h,this._w=l*f*h-u*d*g;break;case"XZY":this._x=u*f*h-l*d*g,this._y=l*d*h-u*f*g,this._z=l*f*g+u*d*h,this._w=l*f*h+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],h=e[10],u=i+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(f-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-i*l,this._z=r*f+o*l+i*c-s*a,this._w=o*f-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-e)*f)/l,u=Math.sin(e*f)/l;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),f=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*f,this.y=i+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fo.copy(this).projectOnVector(t),this.sub(Fo)}reflect(t){return this.sub(Fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fo=new O,Cl=new di,hn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hr.copy(i.boundingBox)),hr.applyMatrix4(t.matrixWorld),this.union(hr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),ur.subVectors(this.max,Os),es.subVectors(t.a,Os),ns.subVectors(t.b,Os),is.subVectors(t.c,Os),ei.subVectors(ns,es),ni.subVectors(is,ns),bi.subVectors(es,is);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-bi.z,bi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,bi.z,0,-bi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-bi.y,bi.x,0];return!Oo(e,es,ns,is,ur)||(e=[1,0,0,0,1,0,0,0,1],!Oo(e,es,ns,is,ur))?!1:(dr.crossVectors(ei,ni),e=[dr.x,dr.y,dr.z],Oo(e,es,ns,is,ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Nn=[new O,new O,new O,new O,new O,new O,new O,new O],gn=new O,hr=new hn,es=new O,ns=new O,is=new O,ei=new O,ni=new O,bi=new O,Os=new O,ur=new O,dr=new O,yi=new O;function Oo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){yi.fromArray(n,r);let a=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),c=t.dot(yi),l=e.dot(yi),f=i.dot(yi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var yu=new hn,Bs=new O,Bo=new O,pi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):yu.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);let e=Bs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Bs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(Bo)),this.expandByPoint(Bs.copy(t.center).sub(Bo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fn=new O,zo=new O,pr=new O,ii=new O,Vo=new O,mr=new O,Ho=new O,$s=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){zo.copy(t).add(e).multiplyScalar(.5),pr.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(zo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(pr),a=ii.dot(this.direction),c=-ii.dot(pr),l=ii.lengthSq(),f=Math.abs(1-o*o),h,u,d,g;if(f>0)if(h=o*c-a,u=o*a-c,g=r*f,h>=0)if(u>=-g)if(u<=g){let x=1/f;h*=x,u*=x,d=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(zo).addScaledVector(pr,u),d}intersectSphere(t,e){Fn.subVectors(t.center,this.origin);let i=Fn.dot(this.direction),s=Fn.dot(Fn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),f>=0?(r=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,i,s,r){Vo.subVectors(e,t),mr.subVectors(i,t),Ho.crossVectors(Vo,mr);let o=this.direction.dot(Ho),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ii.subVectors(this.origin,t);let c=a*this.direction.dot(mr.crossVectors(ii,mr));if(c<0)return null;let l=a*this.direction.dot(Vo.cross(ii));if(l<0||c+l>o)return null;let f=-a*ii.dot(Ho);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class n{constructor(t,e,i,s,r,o,a,c,l,f,h,u,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,f,h,u,d,g,x,m)}set(t,e,i,s,r,o,a,c,l,f,h,u,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),o=1/ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*f,d=o*h,g=a*f,x=a*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=d+g*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*f,d=c*h,g=l*f,x=l*h;e[0]=u+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=d*a-g,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*f,d=c*h,g=l*f,x=l*h;e[0]=u-x*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*f,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*f,d=o*h,g=a*f,x=a*h;e[0]=c*f,e[4]=g*l-d,e[8]=u*l+x,e[1]=c*h,e[5]=x*l+u,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*f,e[4]=x-u*h,e[8]=g*h+d,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=d*h+g,e[10]=u-x*h}else if(t.order==="XZY"){let u=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=u*h+x,e[5]=o*f,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*f,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vu,t,Mu)}lookAt(t,e,i){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),si.crossVectors(i,en),si.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),si.crossVectors(i,en)),si.normalize(),gr.crossVectors(en,si),s[0]=si.x,s[4]=gr.x,s[8]=en.x,s[1]=si.y,s[5]=gr.y,s[9]=en.y,s[2]=si.z,s[6]=gr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],h=i[5],u=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],M=i[7],_=i[11],U=i[15],R=s[0],I=s[4],D=s[8],T=s[12],S=s[1],P=s[5],$=s[9],W=s[13],J=s[2],rt=s[6],k=s[10],ht=s[14],q=s[3],gt=s[7],_t=s[11],At=s[15];return r[0]=o*R+a*S+c*J+l*q,r[4]=o*I+a*P+c*rt+l*gt,r[8]=o*D+a*$+c*k+l*_t,r[12]=o*T+a*W+c*ht+l*At,r[1]=f*R+h*S+u*J+d*q,r[5]=f*I+h*P+u*rt+d*gt,r[9]=f*D+h*$+u*k+d*_t,r[13]=f*T+h*W+u*ht+d*At,r[2]=g*R+x*S+m*J+p*q,r[6]=g*I+x*P+m*rt+p*gt,r[10]=g*D+x*$+m*k+p*_t,r[14]=g*T+x*W+m*ht+p*At,r[3]=y*R+M*S+_*J+U*q,r[7]=y*I+M*P+_*rt+U*gt,r[11]=y*D+M*$+_*k+U*_t,r[15]=y*T+M*W+_*ht+U*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],h=t[6],u=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*a*u+i*l*u+s*a*d-i*c*d)+x*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*f-r*c*f)+m*(+e*l*h-e*a*d-r*o*h+i*o*d+r*a*f-i*l*f)+p*(-s*a*f-e*c*h+e*a*u+s*o*h-i*o*u+i*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=h*m*l-x*u*l+x*c*d-a*m*d-h*c*p+a*u*p,M=g*u*l-f*m*l-g*c*d+o*m*d+f*c*p-o*u*p,_=f*x*l-g*h*l+g*a*d-o*x*d-f*a*p+o*h*p,U=g*h*c-f*x*c-g*a*u+o*x*u+f*a*m-o*h*m,R=e*y+i*M+s*_+r*U;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return t[0]=y*I,t[1]=(x*u*r-h*m*r-x*s*d+i*m*d+h*s*p-i*u*p)*I,t[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*I,t[3]=(h*c*r-a*u*r-h*s*l+i*u*l+a*s*d-i*c*d)*I,t[4]=M*I,t[5]=(f*m*r-g*u*r+g*s*d-e*m*d-f*s*p+e*u*p)*I,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*I,t[7]=(o*u*r-f*c*r+f*s*l-e*u*l-o*s*d+e*c*d)*I,t[8]=_*I,t[9]=(g*h*r-f*x*r-g*i*d+e*x*d+f*i*p-e*h*p)*I,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*p+e*a*p)*I,t[11]=(f*a*r-o*h*r-f*i*l+e*h*l+o*i*d-e*a*d)*I,t[12]=U*I,t[13]=(f*x*s-g*h*s+g*i*u-e*x*u-f*i*m+e*h*m)*I,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*m-e*a*m)*I,t[15]=(o*h*s-f*a*s+f*i*c-e*h*c-o*i*u+e*a*u)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+i,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,h=a+a,u=r*l,d=r*f,g=r*h,x=o*f,m=o*h,p=a*h,y=c*l,M=c*f,_=c*h,U=i.x,R=i.y,I=i.z;return s[0]=(1-(x+p))*U,s[1]=(d+_)*U,s[2]=(g-M)*U,s[3]=0,s[4]=(d-_)*R,s[5]=(1-(u+p))*R,s[6]=(m+y)*R,s[7]=0,s[8]=(g+M)*I,s[9]=(m-y)*I,s[10]=(1-(u+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ss.set(s[0],s[1],s[2]).length(),o=ss.set(s[4],s[5],s[6]).length(),a=ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);let l=1/r,f=1/o,h=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=f,xn.elements[5]*=f,xn.elements[6]*=f,xn.elements[8]*=h,xn.elements[9]*=h,xn.elements[10]*=h,e.setFromRotationMatrix(xn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Wn){let c=this.elements,l=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),u=(i+s)/(i-s),d,g;if(a===Wn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===kr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Wn){let c=this.elements,l=1/(e-t),f=1/(i-s),h=1/(o-r),u=(e+t)*l,d=(i+s)*f,g,x;if(a===Wn)g=(o+r)*h,x=-2*h;else if(a===kr)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ss=new O,xn=new ce,vu=new O(0,0,0),Mu=new O(1,1,1),si=new O,gr=new O,en=new O,Rl=new ce,Il=new di,En=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Il.setFromEuler(this),this.setFromQuaternion(Il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Su=0,Pl=new O,rs=new di,On=new ce,xr=new O,zs=new O,wu=new O,Tu=new di,Ll=new O(1,0,0),Ul=new O(0,1,0),Dl=new O(0,0,1),Nl={type:"added"},Eu={type:"removed"},os={type:"childadded",child:null},Go={type:"childremoved",child:null},Ae=class n extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new En,i=new di,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new jt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(Ll,t)}rotateY(t){return this.rotateOnAxis(Ul,t)}rotateZ(t){return this.rotateOnAxis(Dl,t)}translateOnAxis(t,e){return Pl.copy(t).applyQuaternion(this.quaternion),this.position.add(Pl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ll,t)}translateY(t){return this.translateOnAxis(Ul,t)}translateZ(t){return this.translateOnAxis(Dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xr.copy(t):xr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(zs,xr,this.up):On.lookAt(xr,zs,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(On),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nl),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eu),Go.child=t,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nl),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,wu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Tu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),h=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ae.DEFAULT_UP=new O(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new O,Bn=new O,Wo=new O,zn=new O,as=new O,cs=new O,Fl=new O,ko=new O,Xo=new O,Yo=new O,Zo=new Te,Jo=new Te,$o=new Te,Ai=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_n.subVectors(t,e),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_n.subVectors(s,e),Bn.subVectors(i,e),Wo.subVectors(t,e);let o=_n.dot(_n),a=_n.dot(Bn),c=_n.dot(Wo),l=Bn.dot(Bn),f=Bn.dot(Wo),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(l*c-a*f)*u,g=(o*f-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(o,zn.y),c.addScaledVector(a,zn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Zo.setScalar(0),Jo.setScalar(0),$o.setScalar(0),Zo.fromBufferAttribute(t,e),Jo.fromBufferAttribute(t,i),$o.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zo,r.x),o.addScaledVector(Jo,r.y),o.addScaledVector($o,r.z),o}static isFrontFacing(t,e,i,s){return _n.subVectors(i,e),Bn.subVectors(t,e),_n.cross(Bn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),_n.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;as.subVectors(s,i),cs.subVectors(r,i),ko.subVectors(t,i);let c=as.dot(ko),l=cs.dot(ko);if(c<=0&&l<=0)return e.copy(i);Xo.subVectors(t,s);let f=as.dot(Xo),h=cs.dot(Xo);if(f>=0&&h<=f)return e.copy(s);let u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(as,o);Yo.subVectors(t,r);let d=as.dot(Yo),g=cs.dot(Yo);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(cs,a);let m=f*g-d*h;if(m<=0&&h-f>=0&&d-g>=0)return Fl.subVectors(r,s),a=(h-f)/(h-f+(d-g)),e.copy(s).addScaledVector(Fl,a);let p=1/(m+x+u);return o=x*p,a=u*p,e.copy(i).addScaledVector(as,o).addScaledVector(cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},_r={h:0,s:0,l:0};function qo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=du(t,1),e=Ve(e,0,1),i=Ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=qo(o,r,t+1/3),this.g=qo(o,r,t),this.b=qo(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ke){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let i=Vf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return oe.fromWorkingColorSpace(ze.copy(this),t),Math.round(Ve(ze.r*255,0,255))*65536+Math.round(Ve(ze.g*255,0,255))*256+Math.round(Ve(ze.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(ze.copy(this),e);let i=ze.r,s=ze.g,r=ze.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Ke){oe.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,i=ze.g,s=ze.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(_r);let i=Uo(ri.h,_r.h,e),s=Uo(ri.s,_r.s,e),r=Uo(ri.l,_r.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new $t;$t.NAMES=Vf;var Au=0,mi=class extends ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Is(),this.name="",this.blending=gs,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fa,this.blendDst=ha,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(i.blending=this.blending),this.side!==hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fa&&(i.blendSrc=this.blendSrc),this.blendDst!==ha&&(i.blendDst=this.blendDst),this.blendEquation!==Ei&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ts=class extends mi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new O,br=new xt,Le=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yl,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)br.fromBufferAttribute(this,e),br.applyMatrix3(t),this.setXY(e,br.x,br.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Fs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=qe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=qe(e,this.array),i=qe(i,this.array),s=qe(s,this.array),r=qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yl&&(t.usage=this.usage),t}};var Jr=class extends Le{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $r=class extends Le{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ie=class extends Le{constructor(t,e,i){super(new Float32Array(t),e,i)}},Cu=0,fn=new ce,Ko=new Ae,ls=new O,nn=new hn,Vs=new hn,Oe=new O,Se=class n extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zf(t)?$r:Jr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,i){return fn.makeTranslation(t,e,i),this.applyMatrix4(fn),this}scale(t,e,i){return fn.makeScale(t,e,i),this.applyMatrix4(fn),this}lookAt(t){return Ko.lookAt(t),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vs.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(nn.min,Vs.min),nn.expandByPoint(Oe),Oe.addVectors(nn.max,Vs.max),nn.expandByPoint(Oe)):(nn.expandByPoint(Vs.min),nn.expandByPoint(Vs.max))}nn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Oe.fromBufferAttribute(a,l),c&&(ls.fromBufferAttribute(t,l),Oe.add(ls)),s=Math.max(s,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<i.count;D++)a[D]=new O,c[D]=new O;let l=new O,f=new O,h=new O,u=new xt,d=new xt,g=new xt,x=new O,m=new O;function p(D,T,S){l.fromBufferAttribute(i,D),f.fromBufferAttribute(i,T),h.fromBufferAttribute(i,S),u.fromBufferAttribute(r,D),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,S),f.sub(l),h.sub(l),d.sub(u),g.sub(u);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(P),m.copy(h).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(P),a[D].add(x),a[T].add(x),a[S].add(x),c[D].add(m),c[T].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,T=y.length;D<T;++D){let S=y[D],P=S.start,$=S.count;for(let W=P,J=P+$;W<J;W+=3)p(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let M=new O,_=new O,U=new O,R=new O;function I(D){U.fromBufferAttribute(s,D),R.copy(U);let T=a[D];M.copy(T),M.sub(U.multiplyScalar(U.dot(T))).normalize(),_.crossVectors(R,T);let P=_.dot(c[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,P)}for(let D=0,T=y.length;D<T;++D){let S=y[D],P=S.start,$=S.count;for(let W=P,J=P+$;W<J;W+=3)I(t.getX(W+0)),I(t.getX(W+1)),I(t.getX(W+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,f=new O,h=new O;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(f),c.add(f),l.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*f;for(let p=0;p<f;p++)u[g++]=l[d++]}return new Le(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){let u=l[f],d=t(u,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],h=r[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ol=new ce,vi=new $s,yr=new pi,Bl=new O,vr=new O,Mr=new O,Sr=new O,jo=new O,wr=new O,zl=new O,Tr=new O,Ee=class extends Ae{constructor(t=new Se,e=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){wr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],h=r[c];f!==0&&(jo.fromBufferAttribute(h,t),o?wr.addScaledVector(jo,f):wr.addScaledVector(jo.sub(e),f))}e.add(wr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yr.copy(i.boundingSphere),yr.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!(yr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(yr,Bl)===null||vi.origin.distanceToSquared(Bl)>(t.far-t.near)**2))&&(Ol.copy(r).invert(),vi.copy(t.ray).applyMatrix4(Ol),!(i.boundingBox!==null&&vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,U=M;_<U;_+=3){let R=a.getX(_),I=a.getX(_+1),D=a.getX(_+2);s=Er(this,p,t,i,l,f,h,R,I,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=Er(this,o,t,i,l,f,h,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,U=M;_<U;_+=3){let R=_,I=_+1,D=_+2;s=Er(this,p,t,i,l,f,h,R,I,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,M=m+1,_=m+2;s=Er(this,o,t,i,l,f,h,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ru(n,t,e,i,s,r,o,a){let c;if(t.side===je?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===hi,a),c===null)return null;Tr.copy(a),Tr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Tr);return l<e.near||l>e.far?null:{distance:l,point:Tr.clone(),object:n}}function Er(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,vr),n.getVertexPosition(c,Mr),n.getVertexPosition(l,Sr);let f=Ru(n,t,e,i,vr,Mr,Sr,zl);if(f){let h=new O;Ai.getBarycoord(zl,vr,Mr,Sr,h),s&&(f.uv=Ai.getInterpolatedAttribute(s,a,c,l,h,new xt)),r&&(f.uv1=Ai.getInterpolatedAttribute(r,a,c,l,h,new xt)),o&&(f.normal=Ai.getInterpolatedAttribute(o,a,c,l,h,new O),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new O,materialIndex:0};Ai.getNormal(vr,Mr,Sr,u.normal),f.face=u,f.barycoord=h}return f}var Ze=class n extends Se{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],h=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(h,2));function g(x,m,p,y,M,_,U,R,I,D,T){let S=_/I,P=U/D,$=_/2,W=U/2,J=R/2,rt=I+1,k=D+1,ht=0,q=0,gt=new O;for(let _t=0;_t<k;_t++){let At=_t*P-W;for(let Ht=0;Ht<rt;Ht++){let qt=Ht*S-$;gt[x]=qt*y,gt[m]=At*M,gt[p]=J,l.push(gt.x,gt.y,gt.z),gt[x]=0,gt[m]=0,gt[p]=R>0?1:-1,f.push(gt.x,gt.y,gt.z),h.push(Ht/I),h.push(1-_t/D),ht+=1}}for(let _t=0;_t<D;_t++)for(let At=0;At<I;At++){let Ht=u+At+rt*_t,qt=u+At+rt*(_t+1),tt=u+(At+1)+rt*(_t+1),dt=u+(At+1)+rt*_t;c.push(Ht,qt,dt),c.push(qt,tt,dt),q+=6}a.addGroup(d,q,T),d+=q,u+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Es(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ye(n){let t={};for(let e=0;e<n.length;e++){let i=Es(n[e]);for(let s in i)t[s]=i[s]}return t}function Iu(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Pu={clone:Es,merge:Ye},Lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends mi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lu,this.fragmentShader=Uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Iu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},qr=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},oi=new O,Vl=new xt,Hl=new xt,sn=class extends qr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,Vl,Hl),e.subVectors(Hl,Vl)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fs=-90,hs=1,tc=class extends Ae{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(fs,hs,t,e);s.layers=this.layers,this.add(s);let r=new sn(fs,hs,t,e);r.layers=this.layers,this.add(r);let o=new sn(fs,hs,t,e);o.layers=this.layers,this.add(o);let a=new sn(fs,hs,t,e);a.layers=this.layers,this.add(a);let c=new sn(fs,hs,t,e);c.layers=this.layers,this.add(c);let l=new sn(fs,hs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Kr=class extends Qe{constructor(t,e,i,s,r,o,a,c,l,f){t=t!==void 0?t:[],e=e!==void 0?e:vs,super(t,e,i,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ec=class extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Kr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:wn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ze(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:ci});r.uniforms.tEquirect.value=e;let o=new Ee(s,r),a=e.minFilter;return e.minFilter===Ii&&(e.minFilter=wn),new tc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Qo=new O,Du=new O,Nu=new jt,Hn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Qo.subVectors(i,e).cross(Du.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Qo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Nu.getNormalMatrix(t),s=this.coplanarPoint(Qo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mi=new pi,Ar=new O,Ks=class{constructor(t=new Hn,e=new Hn,i=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],f=s[5],h=s[6],u=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],y=s[13],M=s[14],_=s[15];if(i[0].setComponents(c-r,u-l,m-d,_-p).normalize(),i[1].setComponents(c+r,u+l,m+d,_+p).normalize(),i[2].setComponents(c+o,u+f,m+g,_+y).normalize(),i[3].setComponents(c-o,u-f,m-g,_-y).normalize(),i[4].setComponents(c-a,u-h,m-x,_-M).normalize(),e===Wn)i[5].setComponents(c+a,u+h,m+x,_+M).normalize();else if(e===kr)i[5].setComponents(a,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ar.x=s.normal.x>0?t.max.x:t.min.x,Ar.y=s.normal.y>0?t.max.y:t.min.y,Ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Fu(n){let t=new WeakMap;function e(a,c){let l=a.array,f=a.usage,h=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let f=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,f);else{h.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<h.length;d++){let g=h[u],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,h[u]=x)}h.length=u+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];n.bufferSubData(l,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Li=class n extends Se{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,f=c+1,h=t/a,u=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<f;p++){let y=p*u-o;for(let M=0;M<l;M++){let _=M*h-r;g.push(_,-y,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let M=y+l*p,_=y+l*(p+1),U=y+1+l*(p+1),R=y+1+l*p;d.push(M,_,R),d.push(_,U,R)}this.setIndex(d),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ou=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bu=`#ifdef USE_ALPHAHASH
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
#endif`,zu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wu=`#ifdef USE_AOMAP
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
#endif`,ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xu=`#ifdef USE_BATCHING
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
#endif`,Yu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ju=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$u=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qu=`#ifdef USE_IRIDESCENCE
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
#endif`,Ku=`#ifdef USE_BUMPMAP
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
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,od=`#define PI 3.141592653589793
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
} // validated`,ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cd=`vec3 transformedNormal = objectNormal;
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
#endif`,ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",pd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,_d=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Md=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wd=`#ifdef USE_GRADIENTMAP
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
}`,Td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cd=`uniform bool receiveShadow;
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
#endif`,Rd=`#ifdef USE_ENVMAP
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
#endif`,Id=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dd=`PhysicalMaterial material;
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
#endif`,Nd=`struct PhysicalMaterial {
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
}`,Fd=`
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
#endif`,Od=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yd=`#if defined( USE_POINTS_UV )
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
#endif`,Zd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$d=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jd=`#ifdef USE_MORPHTARGETS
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
#endif`,Qd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rp=`#ifdef USE_NORMALMAP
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
#endif`,op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vp=`float getShadowMask() {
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
}`,Mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ap=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Op=`uniform sampler2D t2D;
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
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
}`,Wp=`#if DEPTH_PACKING == 3200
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
}`,kp=`#define DISTANCE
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
}`,Xp=`#define DISTANCE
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`uniform float scale;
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
}`,$p=`uniform vec3 diffuse;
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
}`,qp=`#include <common>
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
}`,Kp=`uniform vec3 diffuse;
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
}`,jp=`#define LAMBERT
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
}`,Qp=`#define LAMBERT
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
}`,tm=`#define MATCAP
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
}`,em=`#define MATCAP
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
}`,nm=`#define NORMAL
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
}`,im=`#define NORMAL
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
}`,sm=`#define PHONG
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
}`,rm=`#define PHONG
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
}`,om=`#define STANDARD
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
}`,am=`#define STANDARD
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
}`,cm=`#define TOON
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
}`,lm=`#define TOON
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
}`,fm=`uniform float size;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,dm=`uniform vec3 color;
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
}`,pm=`uniform float rotation;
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
}`,mm=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Ou,alphahash_pars_fragment:Bu,alphamap_fragment:zu,alphamap_pars_fragment:Vu,alphatest_fragment:Hu,alphatest_pars_fragment:Gu,aomap_fragment:Wu,aomap_pars_fragment:ku,batching_pars_vertex:Xu,batching_vertex:Yu,begin_vertex:Zu,beginnormal_vertex:Ju,bsdfs:$u,iridescence_fragment:qu,bumpmap_pars_fragment:Ku,clipping_planes_fragment:ju,clipping_planes_pars_fragment:Qu,clipping_planes_pars_vertex:td,clipping_planes_vertex:ed,color_fragment:nd,color_pars_fragment:id,color_pars_vertex:sd,color_vertex:rd,common:od,cube_uv_reflection_fragment:ad,defaultnormal_vertex:cd,displacementmap_pars_vertex:ld,displacementmap_vertex:fd,emissivemap_fragment:hd,emissivemap_pars_fragment:ud,colorspace_fragment:dd,colorspace_pars_fragment:pd,envmap_fragment:md,envmap_common_pars_fragment:gd,envmap_pars_fragment:xd,envmap_pars_vertex:_d,envmap_physical_pars_fragment:Rd,envmap_vertex:bd,fog_vertex:yd,fog_pars_vertex:vd,fog_fragment:Md,fog_pars_fragment:Sd,gradientmap_pars_fragment:wd,lightmap_pars_fragment:Td,lights_lambert_fragment:Ed,lights_lambert_pars_fragment:Ad,lights_pars_begin:Cd,lights_toon_fragment:Id,lights_toon_pars_fragment:Pd,lights_phong_fragment:Ld,lights_phong_pars_fragment:Ud,lights_physical_fragment:Dd,lights_physical_pars_fragment:Nd,lights_fragment_begin:Fd,lights_fragment_maps:Od,lights_fragment_end:Bd,logdepthbuf_fragment:zd,logdepthbuf_pars_fragment:Vd,logdepthbuf_pars_vertex:Hd,logdepthbuf_vertex:Gd,map_fragment:Wd,map_pars_fragment:kd,map_particle_fragment:Xd,map_particle_pars_fragment:Yd,metalnessmap_fragment:Zd,metalnessmap_pars_fragment:Jd,morphinstance_vertex:$d,morphcolor_vertex:qd,morphnormal_vertex:Kd,morphtarget_pars_vertex:jd,morphtarget_vertex:Qd,normal_fragment_begin:tp,normal_fragment_maps:ep,normal_pars_fragment:np,normal_pars_vertex:ip,normal_vertex:sp,normalmap_pars_fragment:rp,clearcoat_normal_fragment_begin:op,clearcoat_normal_fragment_maps:ap,clearcoat_pars_fragment:cp,iridescence_pars_fragment:lp,opaque_fragment:fp,packing:hp,premultiplied_alpha_fragment:up,project_vertex:dp,dithering_fragment:pp,dithering_pars_fragment:mp,roughnessmap_fragment:gp,roughnessmap_pars_fragment:xp,shadowmap_pars_fragment:_p,shadowmap_pars_vertex:bp,shadowmap_vertex:yp,shadowmask_pars_fragment:vp,skinbase_vertex:Mp,skinning_pars_vertex:Sp,skinning_vertex:wp,skinnormal_vertex:Tp,specularmap_fragment:Ep,specularmap_pars_fragment:Ap,tonemapping_fragment:Cp,tonemapping_pars_fragment:Rp,transmission_fragment:Ip,transmission_pars_fragment:Pp,uv_pars_fragment:Lp,uv_pars_vertex:Up,uv_vertex:Dp,worldpos_vertex:Np,background_vert:Fp,background_frag:Op,backgroundCube_vert:Bp,backgroundCube_frag:zp,cube_vert:Vp,cube_frag:Hp,depth_vert:Gp,depth_frag:Wp,distanceRGBA_vert:kp,distanceRGBA_frag:Xp,equirect_vert:Yp,equirect_frag:Zp,linedashed_vert:Jp,linedashed_frag:$p,meshbasic_vert:qp,meshbasic_frag:Kp,meshlambert_vert:jp,meshlambert_frag:Qp,meshmatcap_vert:tm,meshmatcap_frag:em,meshnormal_vert:nm,meshnormal_frag:im,meshphong_vert:sm,meshphong_frag:rm,meshphysical_vert:om,meshphysical_frag:am,meshtoon_vert:cm,meshtoon_frag:lm,points_vert:fm,points_frag:hm,shadow_vert:um,shadow_frag:dm,sprite_vert:pm,sprite_frag:mm},Mt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Sn={basic:{uniforms:Ye([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Ye([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Ye([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Ye([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Ye([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Ye([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Ye([Mt.points,Mt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Ye([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Ye([Mt.common,Mt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Ye([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Ye([Mt.sprite,Mt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Ye([Mt.common,Mt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Ye([Mt.lights,Mt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Sn.physical={uniforms:Ye([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Cr={r:0,b:0,g:0},Si=new En,gm=new ce;function xm(n,t,e,i,s,r,o){let a=new $t(0),c=r===!0?0:1,l,f,h=null,u=0,d=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function x(y){let M=!1,_=g(y);_===null?p(a,c):_&&_.isColor&&(p(_,1),M=!0);let U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,M){let _=g(M);_&&(_.isCubeTexture||_.mapping===xo)?(f===void 0&&(f=new Ee(new Ze(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Es(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(U,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Si.copy(M.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),f.material.uniforms.envMap.value=_,f.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(Si)),f.material.toneMapped=oe.getTransfer(_.colorSpace)!==pe,(h!==_||u!==_.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ee(new Li(2,2),new An({name:"BackgroundMaterial",uniforms:Es(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=oe.getTransfer(_.colorSpace)!==pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(Cr,Hf(n)),i.buffers.color.setClear(Cr.r,Cr.g,Cr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m}}function _m(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(S,P,$,W,J){let rt=!1,k=h(W,$,P);r!==k&&(r=k,l(r.object)),rt=d(S,W,$,J),rt&&g(S,W,$,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(rt||o)&&(o=!1,_(S,P,$,W),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function h(S,P,$){let W=$.wireframe===!0,J=i[S.id];J===void 0&&(J={},i[S.id]=J);let rt=J[P.id];rt===void 0&&(rt={},J[P.id]=rt);let k=rt[W];return k===void 0&&(k=u(c()),rt[W]=k),k}function u(S){let P=[],$=[],W=[];for(let J=0;J<e;J++)P[J]=0,$[J]=0,W[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:$,attributeDivisors:W,object:S,attributes:{},index:null}}function d(S,P,$,W){let J=r.attributes,rt=P.attributes,k=0,ht=$.getAttributes();for(let q in ht)if(ht[q].location>=0){let _t=J[q],At=rt[q];if(At===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(At=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(At=S.instanceColor)),_t===void 0||_t.attribute!==At||At&&_t.data!==At.data)return!0;k++}return r.attributesNum!==k||r.index!==W}function g(S,P,$,W){let J={},rt=P.attributes,k=0,ht=$.getAttributes();for(let q in ht)if(ht[q].location>=0){let _t=rt[q];_t===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor));let At={};At.attribute=_t,_t&&_t.data&&(At.data=_t.data),J[q]=At,k++}r.attributes=J,r.attributesNum=k,r.index=W}function x(){let S=r.newAttributes;for(let P=0,$=S.length;P<$;P++)S[P]=0}function m(S){p(S,0)}function p(S,P){let $=r.newAttributes,W=r.enabledAttributes,J=r.attributeDivisors;$[S]=1,W[S]===0&&(n.enableVertexAttribArray(S),W[S]=1),J[S]!==P&&(n.vertexAttribDivisor(S,P),J[S]=P)}function y(){let S=r.newAttributes,P=r.enabledAttributes;for(let $=0,W=P.length;$<W;$++)P[$]!==S[$]&&(n.disableVertexAttribArray($),P[$]=0)}function M(S,P,$,W,J,rt,k){k===!0?n.vertexAttribIPointer(S,P,$,J,rt):n.vertexAttribPointer(S,P,$,W,J,rt)}function _(S,P,$,W){x();let J=W.attributes,rt=$.getAttributes(),k=P.defaultAttributeValues;for(let ht in rt){let q=rt[ht];if(q.location>=0){let gt=J[ht];if(gt===void 0&&(ht==="instanceMatrix"&&S.instanceMatrix&&(gt=S.instanceMatrix),ht==="instanceColor"&&S.instanceColor&&(gt=S.instanceColor)),gt!==void 0){let _t=gt.normalized,At=gt.itemSize,Ht=t.get(gt);if(Ht===void 0)continue;let qt=Ht.buffer,tt=Ht.type,dt=Ht.bytesPerElement,It=tt===n.INT||tt===n.UNSIGNED_INT||gt.gpuType===Vc;if(gt.isInterleavedBufferAttribute){let pt=gt.data,Ot=pt.stride,Gt=gt.offset;if(pt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<q.locationSize;Wt++)p(q.location+Wt,pt.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Wt=0;Wt<q.locationSize;Wt++)m(q.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let Wt=0;Wt<q.locationSize;Wt++)M(q.location+Wt,At/q.locationSize,tt,_t,Ot*dt,(Gt+At/q.locationSize*Wt)*dt,It)}else{if(gt.isInstancedBufferAttribute){for(let pt=0;pt<q.locationSize;pt++)p(q.location+pt,gt.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let pt=0;pt<q.locationSize;pt++)m(q.location+pt);n.bindBuffer(n.ARRAY_BUFFER,qt);for(let pt=0;pt<q.locationSize;pt++)M(q.location+pt,At/q.locationSize,tt,_t,At*dt,At/q.locationSize*pt*dt,It)}}else if(k!==void 0){let _t=k[ht];if(_t!==void 0)switch(_t.length){case 2:n.vertexAttrib2fv(q.location,_t);break;case 3:n.vertexAttrib3fv(q.location,_t);break;case 4:n.vertexAttrib4fv(q.location,_t);break;default:n.vertexAttrib1fv(q.location,_t)}}}}y()}function U(){D();for(let S in i){let P=i[S];for(let $ in P){let W=P[$];for(let J in W)f(W[J].object),delete W[J];delete P[$]}delete i[S]}}function R(S){if(i[S.id]===void 0)return;let P=i[S.id];for(let $ in P){let W=P[$];for(let J in W)f(W[J].object),delete W[J];delete P[$]}delete i[S.id]}function I(S){for(let P in i){let $=i[P];if($[S.id]===void 0)continue;let W=$[S.id];for(let J in W)f(W[J].object),delete W[J];delete $[S.id]}}function D(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:U,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function bm(n,t,e){let i;function s(l){i=l}function r(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function o(l,f,h){h!==0&&(n.drawArraysInstanced(i,l,f,h),e.update(f,i,h))}function a(l,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,h);let d=0;for(let g=0;g<h;g++)d+=f[g];e.update(d,i,1)}function c(l,f,h,u){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],f[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,f,0,u,0,h);let g=0;for(let x=0;x<h;x++)g+=f[x]*u[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ym(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==bn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let D=I===or&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Xn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Tn&&!D)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:U,maxSamples:R}}function vm(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Hn,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?f(null):l();else{let y=r?0:i,M=y*4,_=p.clippingState||null;c.value=_,_=f(g,u,M,d);for(let U=0;U!==M;++U)_[U]=e[U];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=d;M!==x;++M,_+=4)o.copy(h[M]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Mm(n){let t=new WeakMap;function e(o,a){return a===ba?o.mapping=vs:a===ya&&(o.mapping=Ms),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ba||a===ya)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ec(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var As=class extends qr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ps=4,Gl=[.125,.215,.35,.446,.526,.582],Ci=20,ta=new As,Wl=new $t,ea=null,na=0,ia=0,sa=!1,Ti=(1+Math.sqrt(5))/2,us=1/Ti,kl=[new O(-Ti,us,0),new O(Ti,us,0),new O(-us,0,Ti),new O(us,0,Ti),new O(0,Ti,-us),new O(0,Ti,us),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],jr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ea=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ea,na,ia),this._renderer.xr.enabled=sa,t.scissorTest=!1,Rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ea=this._renderer.getRenderTarget(),na=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:or,format:bn,colorSpace:Rs,depthBuffer:!1},s=Xl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xl(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sm(r)),this._blurMaterial=wm(r,t,e)}return s}_compileMaterial(t){let e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,ta)}_sceneToCubeUV(t,e,i,s){let a=new sn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(Wl),f.toneMapping=li,f.autoClear=!1;let d=new Ts({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new Ee(new Ze,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Wl),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let M=this._cubeSize;Rr(s,y*M,p>2?M:0,M,M),f.setRenderTarget(s),x&&f.render(g,a),f.render(t,a)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=h,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===vs||t.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Rr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ta)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kl[(s-r-1)%kl.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new Ee(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ci-1),x=r/g,m=isFinite(r)?1+Math.floor(f*x):Ci;m>Ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ci}`);let p=[],y=0;for(let I=0;I<Ci;++I){let D=I/x,T=Math.exp(-D*D/2);p.push(T),I===0?y+=T:I<m&&(y+=2*T)}for(let I=0;I<p.length;I++)p[I]=p[I]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-i;let _=this._sizeLods[s],U=3*_*(s>M-ps?s-M+ps:0),R=4*(this._cubeSize-_);Rr(e,U,R,3*_,2*_),c.setRenderTarget(e),c.render(h,ta)}};function Sm(n){let t=[],e=[],i=[],s=n,r=n-ps+1+Gl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-ps?c=Gl[o-n+ps-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),M=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let R=0;R<d;R++){let I=R%3*2/3-1,D=R>2?0:-1,T=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];y.set(T,x*g*R),M.set(u,m*g*R);let S=[R,R,R,R,R,R];_.set(S,p*g*R)}let U=new Se;U.setAttribute("position",new Le(y,x)),U.setAttribute("uv",new Le(M,m)),U.setAttribute("faceIndex",new Le(_,p)),t.push(U),s>ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Xl(n,t,e){let i=new Yn(n,t,e);return i.texture.mapping=xo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Rr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function wm(n,t,e){let i=new Float32Array(Ci),s=new O(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Yl(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Zl(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Zc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Tm(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===ba||c===ya,f=c===vs||c===Ms;if(l||f){let h=t.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new jr(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new jr(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Em(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ws("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Am(n,t,e,i){let s={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(h){let u=h.attributes;for(let g in u)t.update(u[g],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function l(h){let u=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let M=0,_=y.length;M<_;M+=3){let U=y[M+0],R=y[M+1],I=y[M+2];u.push(U,R,R,I,I,U)}}else if(g!==void 0){let y=g.array;x=g.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let U=M+0,R=M+1,I=M+2;u.push(U,R,R,I,I,U)}}else return;let m=new(zf(u)?$r:Jr)(u,1);m.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function f(h){let u=r.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function Cm(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function l(u,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,u*o,g),e.update(d,i,g))}function f(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function h(u,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function Rm(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Im(n,t,e){let i=new WeakMap,s=new Te;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(a);if(u===void 0||u.count!==h){let T=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,U=1;_>t.maxTextureSize&&(U=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let R=new Float32Array(_*U*4*h),I=new Zr(R,_,U,h);I.type=Tn,I.needsUpdate=!0;let D=M*4;for(let S=0;S<h;S++){let P=m[S],$=p[S],W=y[S],J=_*U*4*S;for(let rt=0;rt<P.count;rt++){let k=rt*D;d===!0&&(s.fromBufferAttribute(P,rt),R[J+k+0]=s.x,R[J+k+1]=s.y,R[J+k+2]=s.z,R[J+k+3]=0),g===!0&&(s.fromBufferAttribute($,rt),R[J+k+4]=s.x,R[J+k+5]=s.y,R[J+k+6]=s.z,R[J+k+7]=0),x===!0&&(s.fromBufferAttribute(W,rt),R[J+k+8]=s.x,R[J+k+9]=s.y,R[J+k+10]=s.z,R[J+k+11]=W.itemSize===4?s.w:1)}}u={count:h,texture:I,size:new xt(_,U)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Pm(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,f=c.geometry,h=t.get(c,f);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Qr=class extends Qe{constructor(t,e,i,s,r,o,a,c,l,f=xs){if(f!==xs&&f!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===xs&&(i=Pi),i===void 0&&f===ws&&(i=Ss),super(null,s,r,o,a,c,f,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:rn,this.minFilter=c!==void 0?c:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wf=new Qe,Jl=new Qr(1,1),kf=new Zr,Xf=new Qa,Yf=new Kr,$l=[],ql=[],Kl=new Float32Array(16),jl=new Float32Array(9),Ql=new Float32Array(4);function Ps(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=$l[s];if(r===void 0&&(r=new Float32Array(s),$l[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function De(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function bo(n,t){let e=ql[t];e===void 0&&(e=new Int32Array(t),ql[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Lm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Um(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),De(e,t)}}function Dm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),De(e,t)}}function Nm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),De(e,t)}}function Fm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ue(e,i))return;Ql.set(i),n.uniformMatrix2fv(this.addr,!1,Ql),De(e,i)}}function Om(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ue(e,i))return;jl.set(i),n.uniformMatrix3fv(this.addr,!1,jl),De(e,i)}}function Bm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ue(e,i))return;Kl.set(i),n.uniformMatrix4fv(this.addr,!1,Kl),De(e,i)}}function zm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Vm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),De(e,t)}}function Hm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),De(e,t)}}function Gm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),De(e,t)}}function Wm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function km(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),De(e,t)}}function Xm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),De(e,t)}}function Ym(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),De(e,t)}}function Zm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Jl.compareFunction=Bf,r=Jl):r=Wf,e.setTexture2D(t||r,s)}function Jm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Xf,s)}function $m(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Yf,s)}function qm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||kf,s)}function Km(n){switch(n){case 5126:return Lm;case 35664:return Um;case 35665:return Dm;case 35666:return Nm;case 35674:return Fm;case 35675:return Om;case 35676:return Bm;case 5124:case 35670:return zm;case 35667:case 35671:return Vm;case 35668:case 35672:return Hm;case 35669:case 35673:return Gm;case 5125:return Wm;case 36294:return km;case 36295:return Xm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return qm}}function jm(n,t){n.uniform1fv(this.addr,t)}function Qm(n,t){let e=Ps(t,this.size,2);n.uniform2fv(this.addr,e)}function t0(n,t){let e=Ps(t,this.size,3);n.uniform3fv(this.addr,e)}function e0(n,t){let e=Ps(t,this.size,4);n.uniform4fv(this.addr,e)}function n0(n,t){let e=Ps(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function i0(n,t){let e=Ps(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function s0(n,t){let e=Ps(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function r0(n,t){n.uniform1iv(this.addr,t)}function o0(n,t){n.uniform2iv(this.addr,t)}function a0(n,t){n.uniform3iv(this.addr,t)}function c0(n,t){n.uniform4iv(this.addr,t)}function l0(n,t){n.uniform1uiv(this.addr,t)}function f0(n,t){n.uniform2uiv(this.addr,t)}function h0(n,t){n.uniform3uiv(this.addr,t)}function u0(n,t){n.uniform4uiv(this.addr,t)}function d0(n,t,e){let i=this.cache,s=t.length,r=bo(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Wf,r[o])}function p0(n,t,e){let i=this.cache,s=t.length,r=bo(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xf,r[o])}function m0(n,t,e){let i=this.cache,s=t.length,r=bo(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Yf,r[o])}function g0(n,t,e){let i=this.cache,s=t.length,r=bo(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kf,r[o])}function x0(n){switch(n){case 5126:return jm;case 35664:return Qm;case 35665:return t0;case 35666:return e0;case 35674:return n0;case 35675:return i0;case 35676:return s0;case 5124:case 35670:return r0;case 35667:case 35671:return o0;case 35668:case 35672:return a0;case 35669:case 35673:return c0;case 5125:return l0;case 36294:return f0;case 36295:return h0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}var nc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Km(e.type)}},ic=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x0(e.type)}},sc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ra=/(\w+)(\])?(\[|\.)?/g;function tf(n,t){n.seq.push(t),n.map[t.id]=t}function _0(n,t,e){let i=n.name,s=i.length;for(ra.lastIndex=0;;){let r=ra.exec(i),o=ra.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){tf(e,l===void 0?new nc(a,n,t):new ic(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new sc(a),tf(e,h)),e=h}}}var bs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);_0(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function ef(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var b0=37297,y0=0;function v0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var nf=new jt;function M0(n){oe._getMatrix(nf,oe.workingColorSpace,n);let t=`mat3( ${nf.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case _o:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function sf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+v0(n.getShaderSource(t),o)}else return s}function S0(n,t){let e=M0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function w0(n,t){let e;switch(t){case qh:e="Linear";break;case Kh:e="Reinhard";break;case jh:e="Cineon";break;case Qh:e="ACESFilmic";break;case eu:e="AgX";break;case zc:e="Neutral";break;case tu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ir=new O;function T0(){oe.getLuminanceCoefficients(Ir);let n=Ir.x.toFixed(4),t=Ir.y.toFixed(4),e=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function A0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function C0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ks(n){return n!==""}function rf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function of(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R0=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(n){return n.replace(R0,P0)}var I0=new Map;function P0(n,t){let e=Qt[t];if(e===void 0){let i=I0.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return rc(e)}var L0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function af(n){return n.replace(L0,U0)}function U0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function D0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Tf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Bc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function N0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vs:case Ms:t="ENVMAP_TYPE_CUBE";break;case xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function F0(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ms&&(t="ENVMAP_MODE_REFRACTION"),t}function O0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ef:t="ENVMAP_BLENDING_MULTIPLY";break;case Jh:t="ENVMAP_BLENDING_MIX";break;case $h:t="ENVMAP_BLENDING_ADD";break}return t}function B0(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function z0(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=D0(e),l=N0(e),f=F0(e),h=O0(e),u=B0(e),d=E0(e),g=A0(r),x=s.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ks).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ks).join(`
`),p.length>0&&(p+=`
`)):(m=[cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),p=[cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?Qt.tonemapping_pars_fragment:"",e.toneMapping!==li?w0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,S0("linearToOutputTexel",e.outputColorSpace),T0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ks).join(`
`)),o=rc(o),o=rf(o,e),o=of(o,e),a=rc(a),a=rf(a,e),a=of(a,e),o=af(o),a=af(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=y+m+o,_=y+p+a,U=ef(s,s.VERTEX_SHADER,M),R=ef(s,s.FRAGMENT_SHADER,_);s.attachShader(x,U),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(P){if(n.debug.checkShaderErrors){let $=s.getProgramInfoLog(x).trim(),W=s.getShaderInfoLog(U).trim(),J=s.getShaderInfoLog(R).trim(),rt=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(rt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,U,R);else{let ht=sf(s,U,"vertex"),q=sf(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+$+`
`+ht+`
`+q)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(W===""||J==="")&&(k=!1);k&&(P.diagnostics={runnable:rt,programLog:$,vertexShader:{log:W,prefix:m},fragmentShader:{log:J,prefix:p}})}s.deleteShader(U),s.deleteShader(R),D=new bs(s,x),T=C0(s,x)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,b0)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=R,this}var V0=0,oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ac(t),e.set(t,i)),i}},ac=class{constructor(t){this.id=V0++,this.code=t,this.usedTimes=0}};function H0(n,t,e,i,s,r,o){let a=new qs,c=new oc,l=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,S,P,$,W){let J=$.fog,rt=W.geometry,k=T.isMeshStandardMaterial?$.environment:null,ht=(T.isMeshStandardMaterial?e:t).get(T.envMap||k),q=ht&&ht.mapping===xo?ht.image.height:null,gt=g[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let _t=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,At=_t!==void 0?_t.length:0,Ht=0;rt.morphAttributes.position!==void 0&&(Ht=1),rt.morphAttributes.normal!==void 0&&(Ht=2),rt.morphAttributes.color!==void 0&&(Ht=3);let qt,tt,dt,It;if(gt){let re=Sn[gt];qt=re.vertexShader,tt=re.fragmentShader}else qt=T.vertexShader,tt=T.fragmentShader,c.update(T),dt=c.getVertexShaderID(T),It=c.getFragmentShaderID(T);let pt=n.getRenderTarget(),Ot=n.state.buffers.depth.getReversed(),Gt=W.isInstancedMesh===!0,Wt=W.isBatchedMesh===!0,it=!!T.map,V=!!T.matcap,Z=!!ht,A=!!T.aoMap,ct=!!T.lightMap,Y=!!T.bumpMap,ft=!!T.normalMap,st=!!T.displacementMap,vt=!!T.emissiveMap,at=!!T.metalnessMap,E=!!T.roughnessMap,v=T.anisotropy>0,H=T.clearcoat>0,j=T.dispersion>0,et=T.iridescence>0,nt=T.sheen>0,Lt=T.transmission>0,bt=v&&!!T.anisotropyMap,Ct=H&&!!T.clearcoatMap,te=H&&!!T.clearcoatNormalMap,ut=H&&!!T.clearcoatRoughnessMap,Pt=et&&!!T.iridescenceMap,Vt=et&&!!T.iridescenceThicknessMap,kt=nt&&!!T.sheenColorMap,Ut=nt&&!!T.sheenRoughnessMap,ne=!!T.specularMap,Jt=!!T.specularColorMap,de=!!T.specularIntensityMap,F=Lt&&!!T.transmissionMap,yt=Lt&&!!T.thicknessMap,Q=!!T.gradientMap,ot=!!T.alphaMap,Tt=T.alphaTest>0,St=!!T.alphaHash,Yt=!!T.extensions,_e=li;T.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(_e=n.toneMapping);let Fe={shaderID:gt,shaderType:T.type,shaderName:T.name,vertexShader:qt,fragmentShader:tt,defines:T.defines,customVertexShaderID:dt,customFragmentShaderID:It,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Wt,batchingColor:Wt&&W._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&W.instanceColor!==null,instancingMorph:Gt&&W.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:pt===null?n.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Rs,alphaToCoverage:!!T.alphaToCoverage,map:it,matcap:V,envMap:Z,envMapMode:Z&&ht.mapping,envMapCubeUVHeight:q,aoMap:A,lightMap:ct,bumpMap:Y,normalMap:ft,displacementMap:u&&st,emissiveMap:vt,normalMapObjectSpace:ft&&T.normalMapType===ru,normalMapTangentSpace:ft&&T.normalMapType===Of,metalnessMap:at,roughnessMap:E,anisotropy:v,anisotropyMap:bt,clearcoat:H,clearcoatMap:Ct,clearcoatNormalMap:te,clearcoatRoughnessMap:ut,dispersion:j,iridescence:et,iridescenceMap:Pt,iridescenceThicknessMap:Vt,sheen:nt,sheenColorMap:kt,sheenRoughnessMap:Ut,specularMap:ne,specularColorMap:Jt,specularIntensityMap:de,transmission:Lt,transmissionMap:F,thicknessMap:yt,gradientMap:Q,opaque:T.transparent===!1&&T.blending===gs&&T.alphaToCoverage===!1,alphaMap:ot,alphaTest:Tt,alphaHash:St,combine:T.combine,mapUv:it&&x(T.map.channel),aoMapUv:A&&x(T.aoMap.channel),lightMapUv:ct&&x(T.lightMap.channel),bumpMapUv:Y&&x(T.bumpMap.channel),normalMapUv:ft&&x(T.normalMap.channel),displacementMapUv:st&&x(T.displacementMap.channel),emissiveMapUv:vt&&x(T.emissiveMap.channel),metalnessMapUv:at&&x(T.metalnessMap.channel),roughnessMapUv:E&&x(T.roughnessMap.channel),anisotropyMapUv:bt&&x(T.anisotropyMap.channel),clearcoatMapUv:Ct&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&x(T.sheenRoughnessMap.channel),specularMapUv:ne&&x(T.specularMap.channel),specularColorMapUv:Jt&&x(T.specularColorMap.channel),specularIntensityMapUv:de&&x(T.specularIntensityMap.channel),transmissionMapUv:F&&x(T.transmissionMap.channel),thicknessMapUv:yt&&x(T.thicknessMap.channel),alphaMapUv:ot&&x(T.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(ft||v),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!rt.attributes.uv&&(it||ot),fog:!!J,useFog:T.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ot,skinning:W.isSkinnedMesh===!0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Ht,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:_e,decodeVideoTexture:it&&T.map.isVideoTexture===!0&&oe.getTransfer(T.map.colorSpace)===pe,decodeVideoTextureEmissive:vt&&T.emissiveMap.isVideoTexture===!0&&oe.getTransfer(T.emissiveMap.colorSpace)===pe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Gn,flipSided:T.side===je,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Yt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&T.extensions.multiDraw===!0||Wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function p(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let P in T.defines)S.push(P),S.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(y(S,T),M(S,T),S.push(n.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function y(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function M(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function _(T){let S=g[T.type],P;if(S){let $=Sn[S];P=Pu.clone($.uniforms)}else P=T.uniforms;return P}function U(T,S){let P;for(let $=0,W=f.length;$<W;$++){let J=f[$];if(J.cacheKey===S){P=J,++P.usedTimes;break}}return P===void 0&&(P=new z0(n,S,T,r),f.push(P)),P}function R(T){if(--T.usedTimes===0){let S=f.indexOf(T);f[S]=f[f.length-1],f.pop(),T.destroy()}}function I(T){c.remove(T)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:U,releaseProgram:R,releaseShaderCache:I,programs:f,dispose:D}}function G0(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function W0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function lf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ff(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,u,d,g,x,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),t++,p}function a(h,u,d,g,x,m){let p=o(h,u,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,u,d,g,x,m){let p=o(h,u,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,u){e.length>1&&e.sort(h||W0),i.length>1&&i.sort(u||lf),s.length>1&&s.sort(u||lf)}function f(){for(let h=t,u=n.length;h<u;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function k0(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new ff,n.set(i,[o])):s>=r.length?(o=new ff,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function X0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new $t};break;case"SpotLight":e={position:new O,direction:new O,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function Y0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Z0=0;function J0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $0(n){let t=new X0,e=Y0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let s=new O,r=new ce,o=new ce;function a(l){let f=0,h=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,M=0,_=0,U=0,R=0,I=0;l.sort(J0);for(let T=0,S=l.length;T<S;T++){let P=l[T],$=P.color,W=P.intensity,J=P.distance,rt=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=$.r*W,h+=$.g*W,u+=$.b*W;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],W);I++}else if(P.isDirectionalLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ht=P.shadow,q=e.get(P);q.shadowIntensity=ht.intensity,q.shadowBias=ht.bias,q.shadowNormalBias=ht.normalBias,q.shadowRadius=ht.radius,q.shadowMapSize=ht.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=rt,i.directionalShadowMatrix[d]=P.shadow.matrix,y++}i.directional[d]=k,d++}else if(P.isSpotLight){let k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy($).multiplyScalar(W),k.distance=J,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[x]=k;let ht=P.shadow;if(P.map&&(i.spotLightMap[U]=P.map,U++,ht.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[x]=ht.matrix,P.castShadow){let q=e.get(P);q.shadowIntensity=ht.intensity,q.shadowBias=ht.bias,q.shadowNormalBias=ht.normalBias,q.shadowRadius=ht.radius,q.shadowMapSize=ht.mapSize,i.spotShadow[x]=q,i.spotShadowMap[x]=rt,_++}x++}else if(P.isRectAreaLight){let k=t.get(P);k.color.copy($).multiplyScalar(W),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=k,m++}else if(P.isPointLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let ht=P.shadow,q=e.get(P);q.shadowIntensity=ht.intensity,q.shadowBias=ht.bias,q.shadowNormalBias=ht.normalBias,q.shadowRadius=ht.radius,q.shadowMapSize=ht.mapSize,q.shadowCameraNear=ht.camera.near,q.shadowCameraFar=ht.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=rt,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=k,g++}else if(P.isHemisphereLight){let k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(W),k.groundColor.copy(P.groundColor).multiplyScalar(W),i.hemi[p]=k,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let D=i.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==y||D.numPointShadows!==M||D.numSpotShadows!==_||D.numSpotMaps!==U||D.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+U-R,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=I,D.directionalLength=d,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=y,D.numPointShadows=M,D.numSpotShadows=_,D.numSpotMaps=U,D.numLightProbes=I,i.version=Z0++)}function c(l,f){let h=0,u=0,d=0,g=0,x=0,m=f.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let M=l[p];if(M.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(M.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function hf(n){let t=new $0(n),e=[],i=[];function s(f){l.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function q0(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new hf(n),t.set(s,[a])):r>=o.length?(a=new hf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var cc=class extends mi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lc=class extends mi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},K0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Q0(n,t,e){let i=new Ks,s=new xt,r=new xt,o=new Te,a=new cc({depthPacking:su}),c=new lc,l={},f=e.maxTextureSize,h={[hi]:je,[je]:hi,[Gn]:Gn},u=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:K0,fragmentShader:j0}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Se;g.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ee(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tf;let p=this.type;this.render=function(R,I,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let T=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),$=n.state;$.setBlending(ci),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let W=p!==Vn&&this.type===Vn,J=p===Vn&&this.type!==Vn;for(let rt=0,k=R.length;rt<k;rt++){let ht=R[rt],q=ht.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let gt=q.getFrameExtents();if(s.multiply(gt),r.copy(q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/gt.x),s.x=r.x*gt.x,q.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/gt.y),s.y=r.y*gt.y,q.mapSize.y=r.y)),q.map===null||W===!0||J===!0){let At=this.type!==Vn?{minFilter:rn,magFilter:rn}:{};q.map!==null&&q.map.dispose(),q.map=new Yn(s.x,s.y,At),q.map.texture.name=ht.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let _t=q.getViewportCount();for(let At=0;At<_t;At++){let Ht=q.getViewport(At);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),$.viewport(o),q.updateMatrices(ht,At),i=q.getFrustum(),_(I,D,q.camera,ht,this.type)}q.isPointLightShadow!==!0&&this.type===Vn&&y(q,D),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(T,S,P)};function y(R,I){let D=t.update(x);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Yn(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(I,null,D,u,x,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(I,null,D,d,x,null)}function M(R,I,D,T){let S=null,P=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)S=P;else if(S=D.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let $=S.uuid,W=I.uuid,J=l[$];J===void 0&&(J={},l[$]=J);let rt=J[W];rt===void 0&&(rt=S.clone(),J[W]=rt,I.addEventListener("dispose",U)),S=rt}if(S.visible=I.visible,S.wireframe=I.wireframe,T===Vn?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:h[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let $=n.properties.get(S);$.light=D}return S}function _(R,I,D,T,S){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===Vn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let W=t.update(R),J=R.material;if(Array.isArray(J)){let rt=W.groups;for(let k=0,ht=rt.length;k<ht;k++){let q=rt[k],gt=J[q.materialIndex];if(gt&&gt.visible){let _t=M(R,gt,T,S);R.onBeforeShadow(n,R,I,D,W,_t,q),n.renderBufferDirect(D,null,W,_t,R,q),R.onAfterShadow(n,R,I,D,W,_t,q)}}}else if(J.visible){let rt=M(R,J,T,S);R.onBeforeShadow(n,R,I,D,W,rt,null),n.renderBufferDirect(D,null,W,rt,R,null),R.onAfterShadow(n,R,I,D,W,rt,null)}}let $=R.children;for(let W=0,J=$.length;W<J;W++)_($[W],I,D,T,S)}function U(R){R.target.removeEventListener("dispose",U);for(let D in l){let T=l[D],S=R.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var t1={[ua]:da,[pa]:xa,[ma]:_a,[ys]:ga,[da]:ua,[xa]:pa,[_a]:ma,[ga]:ys};function e1(n,t){function e(){let F=!1,yt=new Te,Q=null,ot=new Te(0,0,0,0);return{setMask:function(Tt){Q!==Tt&&!F&&(n.colorMask(Tt,Tt,Tt,Tt),Q=Tt)},setLocked:function(Tt){F=Tt},setClear:function(Tt,St,Yt,_e,Fe){Fe===!0&&(Tt*=_e,St*=_e,Yt*=_e),yt.set(Tt,St,Yt,_e),ot.equals(yt)===!1&&(n.clearColor(Tt,St,Yt,_e),ot.copy(yt))},reset:function(){F=!1,Q=null,ot.set(-1,0,0,0)}}}function i(){let F=!1,yt=!1,Q=null,ot=null,Tt=null;return{setReversed:function(St){if(yt!==St){let Yt=t.get("EXT_clip_control");yt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);let _e=Tt;Tt=null,this.setClear(_e)}yt=St},getReversed:function(){return yt},setTest:function(St){St?pt(n.DEPTH_TEST):Ot(n.DEPTH_TEST)},setMask:function(St){Q!==St&&!F&&(n.depthMask(St),Q=St)},setFunc:function(St){if(yt&&(St=t1[St]),ot!==St){switch(St){case ua:n.depthFunc(n.NEVER);break;case da:n.depthFunc(n.ALWAYS);break;case pa:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case ma:n.depthFunc(n.EQUAL);break;case ga:n.depthFunc(n.GEQUAL);break;case xa:n.depthFunc(n.GREATER);break;case _a:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ot=St}},setLocked:function(St){F=St},setClear:function(St){Tt!==St&&(yt&&(St=1-St),n.clearDepth(St),Tt=St)},reset:function(){F=!1,Q=null,ot=null,Tt=null,yt=!1}}}function s(){let F=!1,yt=null,Q=null,ot=null,Tt=null,St=null,Yt=null,_e=null,Fe=null;return{setTest:function(re){F||(re?pt(n.STENCIL_TEST):Ot(n.STENCIL_TEST))},setMask:function(re){yt!==re&&!F&&(n.stencilMask(re),yt=re)},setFunc:function(re,Je,pn){(Q!==re||ot!==Je||Tt!==pn)&&(n.stencilFunc(re,Je,pn),Q=re,ot=Je,Tt=pn)},setOp:function(re,Je,pn){(St!==re||Yt!==Je||_e!==pn)&&(n.stencilOp(re,Je,pn),St=re,Yt=Je,_e=pn)},setLocked:function(re){F=re},setClear:function(re){Fe!==re&&(n.clearStencil(re),Fe=re)},reset:function(){F=!1,yt=null,Q=null,ot=null,Tt=null,St=null,Yt=null,_e=null,Fe=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,f={},h={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,M=null,_=null,U=null,R=null,I=new $t(0,0,0),D=0,T=!1,S=null,P=null,$=null,W=null,J=null,rt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,ht=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=ht>=1):q.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=ht>=2);let gt=null,_t={},At=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),qt=new Te().fromArray(At),tt=new Te().fromArray(Ht);function dt(F,yt,Q,ot){let Tt=new Uint8Array(4),St=n.createTexture();n.bindTexture(F,St),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<Q;Yt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(yt,0,n.RGBA,1,1,ot,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(yt+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return St}let It={};It[n.TEXTURE_2D]=dt(n.TEXTURE_2D,n.TEXTURE_2D,1),It[n.TEXTURE_CUBE_MAP]=dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[n.TEXTURE_2D_ARRAY]=dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),It[n.TEXTURE_3D]=dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(n.DEPTH_TEST),o.setFunc(ys),Y(!1),ft(ul),pt(n.CULL_FACE),A(ci);function pt(F){f[F]!==!0&&(n.enable(F),f[F]=!0)}function Ot(F){f[F]!==!1&&(n.disable(F),f[F]=!1)}function Gt(F,yt){return h[F]!==yt?(n.bindFramebuffer(F,yt),h[F]=yt,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=yt),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=yt),!0):!1}function Wt(F,yt){let Q=d,ot=!1;if(F){Q=u.get(yt),Q===void 0&&(Q=[],u.set(yt,Q));let Tt=F.textures;if(Q.length!==Tt.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let St=0,Yt=Tt.length;St<Yt;St++)Q[St]=n.COLOR_ATTACHMENT0+St;Q.length=Tt.length,ot=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,ot=!0);ot&&n.drawBuffers(Q)}function it(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let V={[Ei]:n.FUNC_ADD,[Ph]:n.FUNC_SUBTRACT,[Lh]:n.FUNC_REVERSE_SUBTRACT};V[Uh]=n.MIN,V[Dh]=n.MAX;let Z={[Nh]:n.ZERO,[Fh]:n.ONE,[Oh]:n.SRC_COLOR,[fa]:n.SRC_ALPHA,[Wh]:n.SRC_ALPHA_SATURATE,[Hh]:n.DST_COLOR,[zh]:n.DST_ALPHA,[Bh]:n.ONE_MINUS_SRC_COLOR,[ha]:n.ONE_MINUS_SRC_ALPHA,[Gh]:n.ONE_MINUS_DST_COLOR,[Vh]:n.ONE_MINUS_DST_ALPHA,[kh]:n.CONSTANT_COLOR,[Xh]:n.ONE_MINUS_CONSTANT_COLOR,[Yh]:n.CONSTANT_ALPHA,[Zh]:n.ONE_MINUS_CONSTANT_ALPHA};function A(F,yt,Q,ot,Tt,St,Yt,_e,Fe,re){if(F===ci){x===!0&&(Ot(n.BLEND),x=!1);return}if(x===!1&&(pt(n.BLEND),x=!0),F!==Ih){if(F!==m||re!==T){if((p!==Ei||_!==Ei)&&(n.blendEquation(n.FUNC_ADD),p=Ei,_=Ei),re)switch(F){case gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dl:n.blendFunc(n.ONE,n.ONE);break;case pl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ml:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case pl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ml:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,M=null,U=null,R=null,I.set(0,0,0),D=0,m=F,T=re}return}Tt=Tt||yt,St=St||Q,Yt=Yt||ot,(yt!==p||Tt!==_)&&(n.blendEquationSeparate(V[yt],V[Tt]),p=yt,_=Tt),(Q!==y||ot!==M||St!==U||Yt!==R)&&(n.blendFuncSeparate(Z[Q],Z[ot],Z[St],Z[Yt]),y=Q,M=ot,U=St,R=Yt),(_e.equals(I)===!1||Fe!==D)&&(n.blendColor(_e.r,_e.g,_e.b,Fe),I.copy(_e),D=Fe),m=F,T=!1}function ct(F,yt){F.side===Gn?Ot(n.CULL_FACE):pt(n.CULL_FACE);let Q=F.side===je;yt&&(Q=!Q),Y(Q),F.blending===gs&&F.transparent===!1?A(ci):A(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ot=F.stencilWrite;a.setTest(ot),ot&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),vt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):Ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(F){S!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),S=F)}function ft(F){F!==Ch?(pt(n.CULL_FACE),F!==P&&(F===ul?n.cullFace(n.BACK):F===Rh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ot(n.CULL_FACE),P=F}function st(F){F!==$&&(k&&n.lineWidth(F),$=F)}function vt(F,yt,Q){F?(pt(n.POLYGON_OFFSET_FILL),(W!==yt||J!==Q)&&(n.polygonOffset(yt,Q),W=yt,J=Q)):Ot(n.POLYGON_OFFSET_FILL)}function at(F){F?pt(n.SCISSOR_TEST):Ot(n.SCISSOR_TEST)}function E(F){F===void 0&&(F=n.TEXTURE0+rt-1),gt!==F&&(n.activeTexture(F),gt=F)}function v(F,yt,Q){Q===void 0&&(gt===null?Q=n.TEXTURE0+rt-1:Q=gt);let ot=_t[Q];ot===void 0&&(ot={type:void 0,texture:void 0},_t[Q]=ot),(ot.type!==F||ot.texture!==yt)&&(gt!==Q&&(n.activeTexture(Q),gt=Q),n.bindTexture(F,yt||It[F]),ot.type=F,ot.texture=yt)}function H(){let F=_t[gt];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(F){qt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),qt.copy(F))}function Ut(F){tt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),tt.copy(F))}function ne(F,yt){let Q=l.get(yt);Q===void 0&&(Q=new WeakMap,l.set(yt,Q));let ot=Q.get(F);ot===void 0&&(ot=n.getUniformBlockIndex(yt,F.name),Q.set(F,ot))}function Jt(F,yt){let ot=l.get(yt).get(F);c.get(yt)!==ot&&(n.uniformBlockBinding(yt,ot,F.__bindingPointIndex),c.set(yt,ot))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},gt=null,_t={},h={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,M=null,_=null,U=null,R=null,I=new $t(0,0,0),D=0,T=!1,S=null,P=null,$=null,W=null,J=null,qt.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Ot,bindFramebuffer:Gt,drawBuffers:Wt,useProgram:it,setBlending:A,setMaterial:ct,setFlipSided:Y,setCullFace:ft,setLineWidth:st,setPolygonOffset:vt,setScissorTest:at,activeTexture:E,bindTexture:v,unbindTexture:H,compressedTexImage2D:j,compressedTexImage3D:et,texImage2D:Pt,texImage3D:Vt,updateUBOMapping:ne,uniformBlockBinding:Jt,texStorage2D:te,texStorage3D:ut,texSubImage2D:nt,texSubImage3D:Lt,compressedTexSubImage2D:bt,compressedTexSubImage3D:Ct,scissor:kt,viewport:Ut,reset:de}}function uf(n,t,e,i){let s=n1(i);switch(e){case Pf:return n*t;case Uf:return n*t;case Df:return n*t*2;case Wc:return n*t/s.components*s.byteLength;case kc:return n*t/s.components*s.byteLength;case Nf:return n*t*2/s.components*s.byteLength;case Xc:return n*t*2/s.components*s.byteLength;case Lf:return n*t*3/s.components*s.byteLength;case bn:return n*t*4/s.components*s.byteLength;case Yc:return n*t*4/s.components*s.byteLength;case Br:case zr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vr:case Hr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wa:case Ea:return Math.max(n,16)*Math.max(t,8)/4;case Sa:case Ta:return Math.max(n,8)*Math.max(t,8)/2;case Aa:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Da:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Na:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case za:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Va:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Gr:case ka:case Xa:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ff:case Ya:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Za:case Ja:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function n1(n){switch(n){case Xn:case Cf:return{byteLength:1,components:1};case Js:case Rf:case or:return{byteLength:2,components:1};case Hc:case Gc:return{byteLength:2,components:4};case Pi:case Vc:case Tn:return{byteLength:4,components:1};case If:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function i1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,f=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return d?new OffscreenCanvas(E,v):Xr("canvas")}function x(E,v,H){let j=1,et=at(E);if((et.width>H||et.height>H)&&(j=H/Math.max(et.width,et.height)),j<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let nt=Math.floor(j*et.width),Lt=Math.floor(j*et.height);h===void 0&&(h=g(nt,Lt));let bt=v?g(nt,Lt):h;return bt.width=nt,bt.height=Lt,bt.getContext("2d").drawImage(E,0,0,nt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+nt+"x"+Lt+")."),bt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(E,v,H,j,et=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let nt=v;if(v===n.RED&&(H===n.FLOAT&&(nt=n.R32F),H===n.HALF_FLOAT&&(nt=n.R16F),H===n.UNSIGNED_BYTE&&(nt=n.R8)),v===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(nt=n.R8UI),H===n.UNSIGNED_SHORT&&(nt=n.R16UI),H===n.UNSIGNED_INT&&(nt=n.R32UI),H===n.BYTE&&(nt=n.R8I),H===n.SHORT&&(nt=n.R16I),H===n.INT&&(nt=n.R32I)),v===n.RG&&(H===n.FLOAT&&(nt=n.RG32F),H===n.HALF_FLOAT&&(nt=n.RG16F),H===n.UNSIGNED_BYTE&&(nt=n.RG8)),v===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(nt=n.RG8UI),H===n.UNSIGNED_SHORT&&(nt=n.RG16UI),H===n.UNSIGNED_INT&&(nt=n.RG32UI),H===n.BYTE&&(nt=n.RG8I),H===n.SHORT&&(nt=n.RG16I),H===n.INT&&(nt=n.RG32I)),v===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),H===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),H===n.UNSIGNED_INT&&(nt=n.RGB32UI),H===n.BYTE&&(nt=n.RGB8I),H===n.SHORT&&(nt=n.RGB16I),H===n.INT&&(nt=n.RGB32I)),v===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),H===n.UNSIGNED_INT&&(nt=n.RGBA32UI),H===n.BYTE&&(nt=n.RGBA8I),H===n.SHORT&&(nt=n.RGBA16I),H===n.INT&&(nt=n.RGBA32I)),v===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),v===n.RGBA){let Lt=et?_o:oe.getTransfer(j);H===n.FLOAT&&(nt=n.RGBA32F),H===n.HALF_FLOAT&&(nt=n.RGBA16F),H===n.UNSIGNED_BYTE&&(nt=Lt===pe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(E,v){let H;return E?v===null||v===Pi||v===Ss?H=n.DEPTH24_STENCIL8:v===Tn?H=n.DEPTH32F_STENCIL8:v===Js&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Pi||v===Ss?H=n.DEPTH_COMPONENT24:v===Tn?H=n.DEPTH_COMPONENT32F:v===Js&&(H=n.DEPTH_COMPONENT16),H}function U(E,v){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==rn&&E.minFilter!==wn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function R(E){let v=E.target;v.removeEventListener("dispose",R),D(v),v.isVideoTexture&&f.delete(v)}function I(E){let v=E.target;v.removeEventListener("dispose",I),S(v)}function D(E){let v=i.get(E);if(v.__webglInit===void 0)return;let H=E.source,j=u.get(H);if(j){let et=j[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&T(E),Object.keys(j).length===0&&u.delete(H)}i.remove(E)}function T(E){let v=i.get(E);n.deleteTexture(v.__webglTexture);let H=E.source,j=u.get(H);delete j[v.__cacheKey],o.memory.textures--}function S(E){let v=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let et=0;et<v.__webglFramebuffer[j].length;et++)n.deleteFramebuffer(v.__webglFramebuffer[j][et]);else n.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)n.deleteFramebuffer(v.__webglFramebuffer[j]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let H=E.textures;for(let j=0,et=H.length;j<et;j++){let nt=i.get(H[j]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(H[j])}i.remove(E)}let P=0;function $(){P=0}function W(){let E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function J(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function rt(E,v){let H=i.get(E);if(E.isVideoTexture&&st(E),E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){let j=E.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(H,E,v);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+v)}function k(E,v){let H=i.get(E);if(E.version>0&&H.__version!==E.version){tt(H,E,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+v)}function ht(E,v){let H=i.get(E);if(E.version>0&&H.__version!==E.version){tt(H,E,v);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+v)}function q(E,v){let H=i.get(E);if(E.version>0&&H.__version!==E.version){dt(H,E,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+v)}let gt={[va]:n.REPEAT,[Ri]:n.CLAMP_TO_EDGE,[Ma]:n.MIRRORED_REPEAT},_t={[rn]:n.NEAREST,[nu]:n.NEAREST_MIPMAP_NEAREST,[fr]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[Io]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},At={[ou]:n.NEVER,[uu]:n.ALWAYS,[au]:n.LESS,[Bf]:n.LEQUAL,[cu]:n.EQUAL,[hu]:n.GEQUAL,[lu]:n.GREATER,[fu]:n.NOTEQUAL};function Ht(E,v){if(v.type===Tn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===wn||v.magFilter===Io||v.magFilter===fr||v.magFilter===Ii||v.minFilter===wn||v.minFilter===Io||v.minFilter===fr||v.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,gt[v.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,gt[v.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,gt[v.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,_t[v.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,_t[v.minFilter]),v.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,At[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===rn||v.minFilter!==fr&&v.minFilter!==Ii||v.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function qt(E,v){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",R));let j=v.source,et=u.get(j);et===void 0&&(et={},u.set(j,et));let nt=J(v);if(nt!==E.__cacheKey){et[nt]===void 0&&(et[nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),et[nt].usedTimes++;let Lt=et[E.__cacheKey];Lt!==void 0&&(et[E.__cacheKey].usedTimes--,Lt.usedTimes===0&&T(v)),E.__cacheKey=nt,E.__webglTexture=et[nt].texture}return H}function tt(E,v,H){let j=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=n.TEXTURE_3D);let et=qt(E,v),nt=v.source;e.bindTexture(j,E.__webglTexture,n.TEXTURE0+H);let Lt=i.get(nt);if(nt.version!==Lt.__version||et===!0){e.activeTexture(n.TEXTURE0+H);let bt=oe.getPrimaries(oe.workingColorSpace),Ct=v.colorSpace===ai?null:oe.getPrimaries(v.colorSpace),te=v.colorSpace===ai||bt===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ut=x(v.image,!1,s.maxTextureSize);ut=vt(v,ut);let Pt=r.convert(v.format,v.colorSpace),Vt=r.convert(v.type),kt=M(v.internalFormat,Pt,Vt,v.colorSpace,v.isVideoTexture);Ht(j,v);let Ut,ne=v.mipmaps,Jt=v.isVideoTexture!==!0,de=Lt.__version===void 0||et===!0,F=nt.dataReady,yt=U(v,ut);if(v.isDepthTexture)kt=_(v.format===ws,v.type),de&&(Jt?e.texStorage2D(n.TEXTURE_2D,1,kt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,kt,ut.width,ut.height,0,Pt,Vt,null));else if(v.isDataTexture)if(ne.length>0){Jt&&de&&e.texStorage2D(n.TEXTURE_2D,yt,kt,ne[0].width,ne[0].height);for(let Q=0,ot=ne.length;Q<ot;Q++)Ut=ne[Q],Jt?F&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Ut.width,Ut.height,Pt,Vt,Ut.data):e.texImage2D(n.TEXTURE_2D,Q,kt,Ut.width,Ut.height,0,Pt,Vt,Ut.data);v.generateMipmaps=!1}else Jt?(de&&e.texStorage2D(n.TEXTURE_2D,yt,kt,ut.width,ut.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut.width,ut.height,Pt,Vt,ut.data)):e.texImage2D(n.TEXTURE_2D,0,kt,ut.width,ut.height,0,Pt,Vt,ut.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Jt&&de&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,kt,ne[0].width,ne[0].height,ut.depth);for(let Q=0,ot=ne.length;Q<ot;Q++)if(Ut=ne[Q],v.format!==bn)if(Pt!==null)if(Jt){if(F)if(v.layerUpdates.size>0){let Tt=uf(Ut.width,Ut.height,v.format,v.type);for(let St of v.layerUpdates){let Yt=Ut.data.subarray(St*Tt/Ut.data.BYTES_PER_ELEMENT,(St+1)*Tt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,St,Ut.width,Ut.height,1,Pt,Yt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Ut.width,Ut.height,ut.depth,Pt,Ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,kt,Ut.width,Ut.height,ut.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,Ut.width,Ut.height,ut.depth,Pt,Vt,Ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Q,kt,Ut.width,Ut.height,ut.depth,0,Pt,Vt,Ut.data)}else{Jt&&de&&e.texStorage2D(n.TEXTURE_2D,yt,kt,ne[0].width,ne[0].height);for(let Q=0,ot=ne.length;Q<ot;Q++)Ut=ne[Q],v.format!==bn?Pt!==null?Jt?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,Ut.width,Ut.height,Pt,Ut.data):e.compressedTexImage2D(n.TEXTURE_2D,Q,kt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?F&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Ut.width,Ut.height,Pt,Vt,Ut.data):e.texImage2D(n.TEXTURE_2D,Q,kt,Ut.width,Ut.height,0,Pt,Vt,Ut.data)}else if(v.isDataArrayTexture)if(Jt){if(de&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,kt,ut.width,ut.height,ut.depth),F)if(v.layerUpdates.size>0){let Q=uf(ut.width,ut.height,v.format,v.type);for(let ot of v.layerUpdates){let Tt=ut.data.subarray(ot*Q/ut.data.BYTES_PER_ELEMENT,(ot+1)*Q/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,ut.width,ut.height,1,Pt,Vt,Tt)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Pt,Vt,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,ut.width,ut.height,ut.depth,0,Pt,Vt,ut.data);else if(v.isData3DTexture)Jt?(de&&e.texStorage3D(n.TEXTURE_3D,yt,kt,ut.width,ut.height,ut.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Pt,Vt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,kt,ut.width,ut.height,ut.depth,0,Pt,Vt,ut.data);else if(v.isFramebufferTexture){if(de)if(Jt)e.texStorage2D(n.TEXTURE_2D,yt,kt,ut.width,ut.height);else{let Q=ut.width,ot=ut.height;for(let Tt=0;Tt<yt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,kt,Q,ot,0,Pt,Vt,null),Q>>=1,ot>>=1}}else if(ne.length>0){if(Jt&&de){let Q=at(ne[0]);e.texStorage2D(n.TEXTURE_2D,yt,kt,Q.width,Q.height)}for(let Q=0,ot=ne.length;Q<ot;Q++)Ut=ne[Q],Jt?F&&e.texSubImage2D(n.TEXTURE_2D,Q,0,0,Pt,Vt,Ut):e.texImage2D(n.TEXTURE_2D,Q,kt,Pt,Vt,Ut);v.generateMipmaps=!1}else if(Jt){if(de){let Q=at(ut);e.texStorage2D(n.TEXTURE_2D,yt,kt,Q.width,Q.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,Vt,ut)}else e.texImage2D(n.TEXTURE_2D,0,kt,Pt,Vt,ut);m(v)&&p(j),Lt.__version=nt.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function dt(E,v,H){if(v.image.length!==6)return;let j=qt(E,v),et=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+H);let nt=i.get(et);if(et.version!==nt.__version||j===!0){e.activeTexture(n.TEXTURE0+H);let Lt=oe.getPrimaries(oe.workingColorSpace),bt=v.colorSpace===ai?null:oe.getPrimaries(v.colorSpace),Ct=v.colorSpace===ai||Lt===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let te=v.isCompressedTexture||v.image[0].isCompressedTexture,ut=v.image[0]&&v.image[0].isDataTexture,Pt=[];for(let ot=0;ot<6;ot++)!te&&!ut?Pt[ot]=x(v.image[ot],!0,s.maxCubemapSize):Pt[ot]=ut?v.image[ot].image:v.image[ot],Pt[ot]=vt(v,Pt[ot]);let Vt=Pt[0],kt=r.convert(v.format,v.colorSpace),Ut=r.convert(v.type),ne=M(v.internalFormat,kt,Ut,v.colorSpace),Jt=v.isVideoTexture!==!0,de=nt.__version===void 0||j===!0,F=et.dataReady,yt=U(v,Vt);Ht(n.TEXTURE_CUBE_MAP,v);let Q;if(te){Jt&&de&&e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,ne,Vt.width,Vt.height);for(let ot=0;ot<6;ot++){Q=Pt[ot].mipmaps;for(let Tt=0;Tt<Q.length;Tt++){let St=Q[Tt];v.format!==bn?kt!==null?Jt?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt,0,0,St.width,St.height,kt,St.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt,ne,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt,0,0,St.width,St.height,kt,Ut,St.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt,ne,St.width,St.height,0,kt,Ut,St.data)}}}else{if(Q=v.mipmaps,Jt&&de){Q.length>0&&yt++;let ot=at(Pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,ne,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ut){Jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Pt[ot].width,Pt[ot].height,kt,Ut,Pt[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ne,Pt[ot].width,Pt[ot].height,0,kt,Ut,Pt[ot].data);for(let Tt=0;Tt<Q.length;Tt++){let Yt=Q[Tt].image[ot].image;Jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt+1,0,0,Yt.width,Yt.height,kt,Ut,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt+1,ne,Yt.width,Yt.height,0,kt,Ut,Yt.data)}}else{Jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,kt,Ut,Pt[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ne,kt,Ut,Pt[ot]);for(let Tt=0;Tt<Q.length;Tt++){let St=Q[Tt];Jt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt+1,0,0,kt,Ut,St.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Tt+1,ne,kt,Ut,St.image[ot])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),nt.__version=et.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function It(E,v,H,j,et,nt){let Lt=r.convert(H.format,H.colorSpace),bt=r.convert(H.type),Ct=M(H.internalFormat,Lt,bt,H.colorSpace),te=i.get(v),ut=i.get(H);if(ut.__renderTarget=v,!te.__hasExternalTextures){let Pt=Math.max(1,v.width>>nt),Vt=Math.max(1,v.height>>nt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,nt,Ct,Pt,Vt,v.depth,0,Lt,bt,null):e.texImage2D(et,nt,Ct,Pt,Vt,0,Lt,bt,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),ft(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,et,ut.__webglTexture,0,Y(v)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,et,ut.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(E,v,H){if(n.bindRenderbuffer(n.RENDERBUFFER,E),v.depthBuffer){let j=v.depthTexture,et=j&&j.isDepthTexture?j.type:null,nt=_(v.stencilBuffer,et),Lt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=Y(v);ft(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,nt,v.width,v.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,nt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,nt,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,E)}else{let j=v.textures;for(let et=0;et<j.length;et++){let nt=j[et],Lt=r.convert(nt.format,nt.colorSpace),bt=r.convert(nt.type),Ct=M(nt.internalFormat,Lt,bt,nt.colorSpace),te=Y(v);H&&ft(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,te,Ct,v.width,v.height):ft(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,te,Ct,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(v.depthTexture);j.__renderTarget=v,(!j.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),rt(v.depthTexture,0);let et=j.__webglTexture,nt=Y(v);if(v.depthTexture.format===xs)ft(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(v.depthTexture.format===ws)ft(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Gt(E){let v=i.get(E),H=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let j=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){let et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",et)};j.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=j}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ot(v.__webglFramebuffer,E)}else if(H){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=n.createRenderbuffer(),pt(v.__webglDepthbuffer[j],E,!1);else{let et=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=v.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),pt(v.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,et)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(E,v,H){let j=i.get(E);v!==void 0&&It(j.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Gt(E)}function it(E){let v=E.texture,H=i.get(E),j=i.get(v);E.addEventListener("dispose",I);let et=E.textures,nt=E.isWebGLCubeRenderTarget===!0,Lt=et.length>1;if(Lt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=v.version,o.memory.textures++),nt){H.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer[bt]=[];for(let Ct=0;Ct<v.mipmaps.length;Ct++)H.__webglFramebuffer[bt][Ct]=n.createFramebuffer()}else H.__webglFramebuffer[bt]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer=[];for(let bt=0;bt<v.mipmaps.length;bt++)H.__webglFramebuffer[bt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let bt=0,Ct=et.length;bt<Ct;bt++){let te=i.get(et[bt]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&ft(E)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let bt=0;bt<et.length;bt++){let Ct=et[bt];H.__webglColorRenderbuffer[bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[bt]);let te=r.convert(Ct.format,Ct.colorSpace),ut=r.convert(Ct.type),Pt=M(Ct.internalFormat,te,ut,Ct.colorSpace,E.isXRRenderTarget===!0),Vt=Y(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,Pt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,H.__webglColorRenderbuffer[bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),pt(H.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Ht(n.TEXTURE_CUBE_MAP,v);for(let bt=0;bt<6;bt++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ct=0;Ct<v.mipmaps.length;Ct++)It(H.__webglFramebuffer[bt][Ct],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ct);else It(H.__webglFramebuffer[bt],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);m(v)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let bt=0,Ct=et.length;bt<Ct;bt++){let te=et[bt],ut=i.get(te);e.bindTexture(n.TEXTURE_2D,ut.__webglTexture),Ht(n.TEXTURE_2D,te),It(H.__webglFramebuffer,E,te,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,0),m(te)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let bt=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(bt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,j.__webglTexture),Ht(bt,v),v.mipmaps&&v.mipmaps.length>0)for(let Ct=0;Ct<v.mipmaps.length;Ct++)It(H.__webglFramebuffer[Ct],E,v,n.COLOR_ATTACHMENT0,bt,Ct);else It(H.__webglFramebuffer,E,v,n.COLOR_ATTACHMENT0,bt,0);m(v)&&p(bt),e.unbindTexture()}E.depthBuffer&&Gt(E)}function V(E){let v=E.textures;for(let H=0,j=v.length;H<j;H++){let et=v[H];if(m(et)){let nt=y(E),Lt=i.get(et).__webglTexture;e.bindTexture(nt,Lt),p(nt),e.unbindTexture()}}}let Z=[],A=[];function ct(E){if(E.samples>0){if(ft(E)===!1){let v=E.textures,H=E.width,j=E.height,et=n.COLOR_BUFFER_BIT,nt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(E),bt=v.length>1;if(bt)for(let Ct=0;Ct<v.length;Ct++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Ct=0;Ct<v.length;Ct++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),bt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);let te=i.get(v[Ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,H,j,0,0,H,j,et,n.NEAREST),c===!0&&(Z.length=0,A.length=0,Z.push(n.COLOR_ATTACHMENT0+Ct),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Z.push(nt),A.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),bt)for(let Ct=0;Ct<v.length;Ct++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[Ct]);let te=i.get(v[Ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,te,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let v=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Y(E){return Math.min(s.maxSamples,E.samples)}function ft(E){let v=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function st(E){let v=o.render.frame;f.get(E)!==v&&(f.set(E,v),E.update())}function vt(E,v){let H=E.colorSpace,j=E.format,et=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==Rs&&H!==ai&&(oe.getTransfer(H)===pe?(j!==bn||et!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),v}function at(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=W,this.resetTextureUnits=$,this.setTexture2D=rt,this.setTexture2DArray=k,this.setTexture3D=ht,this.setTextureCube=q,this.rebindTextures=Wt,this.setupRenderTarget=it,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=It,this.useMultisampledRTT=ft}function s1(n,t){function e(i,s=ai){let r,o=oe.getTransfer(s);if(i===Xn)return n.UNSIGNED_BYTE;if(i===Hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===If)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cf)return n.BYTE;if(i===Rf)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===Vc)return n.INT;if(i===Pi)return n.UNSIGNED_INT;if(i===Tn)return n.FLOAT;if(i===or)return n.HALF_FLOAT;if(i===Pf)return n.ALPHA;if(i===Lf)return n.RGB;if(i===bn)return n.RGBA;if(i===Uf)return n.LUMINANCE;if(i===Df)return n.LUMINANCE_ALPHA;if(i===xs)return n.DEPTH_COMPONENT;if(i===ws)return n.DEPTH_STENCIL;if(i===Wc)return n.RED;if(i===kc)return n.RED_INTEGER;if(i===Nf)return n.RG;if(i===Xc)return n.RG_INTEGER;if(i===Yc)return n.RGBA_INTEGER;if(i===Br||i===zr||i===Vr||i===Hr)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sa||i===wa||i===Ta||i===Ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ta)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Aa||i===Ca||i===Ra)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Aa||i===Ca)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ra)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ia||i===Pa||i===La||i===Ua||i===Da||i===Na||i===Fa||i===Oa||i===Ba||i===za||i===Va||i===Ha||i===Ga||i===Wa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ia)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===La)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ua)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Da)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Na)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ba)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===za)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Va)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ha)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ga)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gr||i===ka||i===Xa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Gr)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ff||i===Ya||i===Za||i===Ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var fc=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},He=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},r1={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(r1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new He;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},o1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new An({vertexShader:o1,fragmentShader:a1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new Li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uc=class extends ui{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,u=null,d=null,g=null,x=new hc,m=e.getContextAttributes(),p=null,y=null,M=[],_=[],U=new xt,R=null,I=new sn;I.viewport=new Te;let D=new sn;D.viewport=new Te;let T=[I,D],S=new fc,P=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let dt=M[tt];return dt===void 0&&(dt=new Xs,M[tt]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(tt){let dt=M[tt];return dt===void 0&&(dt=new Xs,M[tt]=dt),dt.getGripSpace()},this.getHand=function(tt){let dt=M[tt];return dt===void 0&&(dt=new Xs,M[tt]=dt),dt.getHandSpace()};function W(tt){let dt=_.indexOf(tt.inputSource);if(dt===-1)return;let It=M[dt];It!==void 0&&(It.update(tt.inputSource,tt.frame,l||o),It.dispatchEvent({type:tt.type,data:tt.inputSource}))}function J(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",rt);for(let tt=0;tt<M.length;tt++){let dt=_[tt];dt!==null&&(_[tt]=null,M[tt].disconnect(dt))}P=null,$=null,x.reset(),t.setRenderTarget(p),d=null,u=null,h=null,s=null,y=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",J),s.addEventListener("inputsourceschange",rt),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){let dt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Yn(d.framebufferWidth,d.framebufferHeight,{format:bn,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let dt=null,It=null,pt=null;m.depth&&(pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=m.stencil?ws:xs,It=m.stencil?Ss:Pi);let Ot={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Yn(u.textureWidth,u.textureHeight,{format:bn,type:Xn,depthTexture:new Qr(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function rt(tt){for(let dt=0;dt<tt.removed.length;dt++){let It=tt.removed[dt],pt=_.indexOf(It);pt>=0&&(_[pt]=null,M[pt].disconnect(It))}for(let dt=0;dt<tt.added.length;dt++){let It=tt.added[dt],pt=_.indexOf(It);if(pt===-1){for(let Gt=0;Gt<M.length;Gt++)if(Gt>=_.length){_.push(It),pt=Gt;break}else if(_[Gt]===null){_[Gt]=It,pt=Gt;break}if(pt===-1)break}let Ot=M[pt];Ot&&Ot.connect(It)}}let k=new O,ht=new O;function q(tt,dt,It){k.setFromMatrixPosition(dt.matrixWorld),ht.setFromMatrixPosition(It.matrixWorld);let pt=k.distanceTo(ht),Ot=dt.projectionMatrix.elements,Gt=It.projectionMatrix.elements,Wt=Ot[14]/(Ot[10]-1),it=Ot[14]/(Ot[10]+1),V=(Ot[9]+1)/Ot[5],Z=(Ot[9]-1)/Ot[5],A=(Ot[8]-1)/Ot[0],ct=(Gt[8]+1)/Gt[0],Y=Wt*A,ft=Wt*ct,st=pt/(-A+ct),vt=st*-A;if(dt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(vt),tt.translateZ(st),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Ot[10]===-1)tt.projectionMatrix.copy(dt.projectionMatrix),tt.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{let at=Wt+st,E=it+st,v=Y-vt,H=ft+(pt-vt),j=V*it/E*at,et=Z*it/E*at;tt.projectionMatrix.makePerspective(v,H,j,et,at,E),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function gt(tt,dt){dt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(dt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let dt=tt.near,It=tt.far;x.texture!==null&&(x.depthNear>0&&(dt=x.depthNear),x.depthFar>0&&(It=x.depthFar)),S.near=D.near=I.near=dt,S.far=D.far=I.far=It,(P!==S.near||$!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,$=S.far),I.layers.mask=tt.layers.mask|2,D.layers.mask=tt.layers.mask|4,S.layers.mask=I.layers.mask|D.layers.mask;let pt=tt.parent,Ot=S.cameras;gt(S,pt);for(let Gt=0;Gt<Ot.length;Gt++)gt(Ot[Gt],pt);Ot.length===2?q(S,I,D):S.projectionMatrix.copy(I.projectionMatrix),_t(tt,S,pt)};function _t(tt,dt,It){It===null?tt.matrix.copy(dt.matrixWorld):(tt.matrix.copy(It.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(dt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(dt.projectionMatrix),tt.projectionMatrixInverse.copy(dt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=qa*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(tt){c=tt,u!==null&&(u.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let At=null;function Ht(tt,dt){if(f=dt.getViewerPose(l||o),g=dt,f!==null){let It=f.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let pt=!1;It.length!==S.cameras.length&&(S.cameras.length=0,pt=!0);for(let Gt=0;Gt<It.length;Gt++){let Wt=It[Gt],it=null;if(d!==null)it=d.getViewport(Wt);else{let Z=h.getViewSubImage(u,Wt);it=Z.viewport,Gt===0&&(t.setRenderTargetTextures(y,Z.colorTexture,u.ignoreDepthValues?void 0:Z.depthStencilTexture),t.setRenderTarget(y))}let V=T[Gt];V===void 0&&(V=new sn,V.layers.enable(Gt),V.viewport=new Te,T[Gt]=V),V.matrix.fromArray(Wt.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(Wt.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(it.x,it.y,it.width,it.height),Gt===0&&(S.matrix.copy(V.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),pt===!0&&S.cameras.push(V)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){let Gt=h.getDepthInformation(It[0]);Gt&&Gt.isValid&&Gt.texture&&x.init(t,Gt,s.renderState)}}for(let It=0;It<M.length;It++){let pt=_[It],Ot=M[It];pt!==null&&Ot!==void 0&&Ot.update(pt,dt,l||o)}At&&At(tt,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),g=null}let qt=new Gf;qt.setAnimationLoop(Ht),this.setAnimationLoop=function(tt){At=tt},this.dispose=function(){}}},wi=new En,c1=new ce;function l1(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Hf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,wi.copy(_),wi.x*=-1,wi.y*=-1,wi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),m.envMapRotation.value.setFromMatrix4(c1.makeRotationFromEuler(wi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function f1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){let _=M.program;i.uniformBlockBinding(y,_)}function l(y,M){let _=s[y.id];_===void 0&&(g(y),_=f(y),s[y.id]=_,y.addEventListener("dispose",m));let U=M.program;i.updateUBOMapping(y,U);let R=t.render.frame;r[y.id]!==R&&(u(y),r[y.id]=R)}function f(y){let M=h();y.__bindingPointIndex=M;let _=n.createBuffer(),U=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,U,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let M=s[y.id],_=y.uniforms,U=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let R=0,I=_.length;R<I;R++){let D=Array.isArray(_[R])?_[R]:[_[R]];for(let T=0,S=D.length;T<S;T++){let P=D[T];if(d(P,R,T,U)===!0){let $=P.__offset,W=Array.isArray(P.value)?P.value:[P.value],J=0;for(let rt=0;rt<W.length;rt++){let k=W[rt],ht=x(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,$+J,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,J),J+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,$,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,M,_,U){let R=y.value,I=M+"_"+_;if(U[I]===void 0)return typeof R=="number"||typeof R=="boolean"?U[I]=R:U[I]=R.clone(),!0;{let D=U[I];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return U[I]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function g(y){let M=y.uniforms,_=0,U=16;for(let I=0,D=M.length;I<D;I++){let T=Array.isArray(M[I])?M[I]:[M[I]];for(let S=0,P=T.length;S<P;S++){let $=T[S],W=Array.isArray($.value)?$.value:[$.value];for(let J=0,rt=W.length;J<rt;J++){let k=W[J],ht=x(k),q=_%U,gt=q%ht.boundary,_t=q+gt;_+=gt,_t!==0&&U-_t<ht.storage&&(_+=U-_t),$.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=_,_+=ht.storage}}}let R=_%U;return R>0&&(_+=U-R),y.__size=_,y.__cache={},this}function x(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var to=class{constructor(t={}){let{canvas:e=pu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this.toneMapping=li,this.toneMappingExposure=1;let _=this,U=!1,R=0,I=0,D=null,T=-1,S=null,P=new Te,$=new Te,W=null,J=new $t(0),rt=0,k=e.width,ht=e.height,q=1,gt=null,_t=null,At=new Te(0,0,k,ht),Ht=new Te(0,0,k,ht),qt=!1,tt=new Ks,dt=!1,It=!1,pt=new ce,Ot=new ce,Gt=new O,Wt=new Te,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},V=!1;function Z(){return D===null?q:1}let A=i;function ct(b,w){return e.getContext(b,w)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",St,!1),A===null){let w="webgl2";if(A=ct(w,b),A===null)throw ct(w)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Y,ft,st,vt,at,E,v,H,j,et,nt,Lt,bt,Ct,te,ut,Pt,Vt,kt,Ut,ne,Jt,de,F;function yt(){Y=new Em(A),Y.init(),Jt=new s1(A,Y),ft=new ym(A,Y,t,Jt),st=new e1(A,Y),ft.reverseDepthBuffer&&u&&st.buffers.depth.setReversed(!0),vt=new Rm(A),at=new G0,E=new i1(A,Y,st,at,ft,Jt,vt),v=new Mm(_),H=new Tm(_),j=new Fu(A),de=new _m(A,j),et=new Am(A,j,vt,de),nt=new Pm(A,et,j,vt),kt=new Im(A,ft,E),ut=new vm(at),Lt=new H0(_,v,H,Y,ft,de,ut),bt=new l1(_,at),Ct=new k0,te=new q0(Y),Vt=new xm(_,v,H,st,nt,d,c),Pt=new Q0(_,nt,ft),F=new f1(A,vt,ft,st),Ut=new bm(A,Y,vt),ne=new Cm(A,Y,vt),vt.programs=Lt.programs,_.capabilities=ft,_.extensions=Y,_.properties=at,_.renderLists=Ct,_.shadowMap=Pt,_.state=st,_.info=vt}yt();let Q=new uc(_,A);this.xr=Q,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let b=Y.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Y.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(b){b!==void 0&&(q=b,this.setSize(k,ht,!1))},this.getSize=function(b){return b.set(k,ht)},this.setSize=function(b,w,N=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=b,ht=w,e.width=Math.floor(b*q),e.height=Math.floor(w*q),N===!0&&(e.style.width=b+"px",e.style.height=w+"px"),this.setViewport(0,0,b,w)},this.getDrawingBufferSize=function(b){return b.set(k*q,ht*q).floor()},this.setDrawingBufferSize=function(b,w,N){k=b,ht=w,q=N,e.width=Math.floor(b*N),e.height=Math.floor(w*N),this.setViewport(0,0,b,w)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(At)},this.setViewport=function(b,w,N,z){b.isVector4?At.set(b.x,b.y,b.z,b.w):At.set(b,w,N,z),st.viewport(P.copy(At).multiplyScalar(q).round())},this.getScissor=function(b){return b.copy(Ht)},this.setScissor=function(b,w,N,z){b.isVector4?Ht.set(b.x,b.y,b.z,b.w):Ht.set(b,w,N,z),st.scissor($.copy(Ht).multiplyScalar(q).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(b){st.setScissorTest(qt=b)},this.setOpaqueSort=function(b){gt=b},this.setTransparentSort=function(b){_t=b},this.getClearColor=function(b){return b.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(b=!0,w=!0,N=!0){let z=0;if(b){let B=!1;if(D!==null){let mt=D.texture.format;B=mt===Yc||mt===Xc||mt===kc}if(B){let mt=D.texture.type,wt=mt===Xn||mt===Pi||mt===Js||mt===Ss||mt===Hc||mt===Gc,Dt=Vt.getClearColor(),Rt=Vt.getClearAlpha(),Zt=Dt.r,Kt=Dt.g,Ft=Dt.b;wt?(g[0]=Zt,g[1]=Kt,g[2]=Ft,g[3]=Rt,A.clearBufferuiv(A.COLOR,0,g)):(x[0]=Zt,x[1]=Kt,x[2]=Ft,x[3]=Rt,A.clearBufferiv(A.COLOR,0,x))}else z|=A.COLOR_BUFFER_BIT}w&&(z|=A.DEPTH_BUFFER_BIT),N&&(z|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Ct.dispose(),te.dispose(),at.dispose(),v.dispose(),H.dispose(),nt.dispose(),de.dispose(),F.dispose(),Lt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Un),Q.removeEventListener("sessionend",$i),vn.stop()};function ot(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let b=vt.autoReset,w=Pt.enabled,N=Pt.autoUpdate,z=Pt.needsUpdate,B=Pt.type;yt(),vt.autoReset=b,Pt.enabled=w,Pt.autoUpdate=N,Pt.needsUpdate=z,Pt.type=B}function St(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Yt(b){let w=b.target;w.removeEventListener("dispose",Yt),_e(w)}function _e(b){Fe(b),at.remove(b)}function Fe(b){let w=at.get(b).programs;w!==void 0&&(w.forEach(function(N){Lt.releaseProgram(N)}),b.isShaderMaterial&&Lt.releaseShaderCache(b))}this.renderBufferDirect=function(b,w,N,z,B,mt){w===null&&(w=it);let wt=B.isMesh&&B.matrixWorld.determinant()<0,Dt=lt(b,w,N,z,B);st.setMaterial(z,wt);let Rt=N.index,Zt=1;if(z.wireframe===!0){if(Rt=et.getWireframeAttribute(N),Rt===void 0)return;Zt=2}let Kt=N.drawRange,Ft=N.attributes.position,ae=Kt.start*Zt,ge=(Kt.start+Kt.count)*Zt;mt!==null&&(ae=Math.max(ae,mt.start*Zt),ge=Math.min(ge,(mt.start+mt.count)*Zt)),Rt!==null?(ae=Math.max(ae,0),ge=Math.min(ge,Rt.count)):Ft!=null&&(ae=Math.max(ae,0),ge=Math.min(ge,Ft.count));let be=ge-ae;if(be<0||be===1/0)return;de.setup(B,z,Dt,N,Rt);let $e,fe=Ut;if(Rt!==null&&($e=j.get(Rt),fe=ne,fe.setIndex($e)),B.isMesh)z.wireframe===!0?(st.setLineWidth(z.wireframeLinewidth*Z()),fe.setMode(A.LINES)):fe.setMode(A.TRIANGLES);else if(B.isLine){let Bt=z.linewidth;Bt===void 0&&(Bt=1),st.setLineWidth(Bt*Z()),B.isLineSegments?fe.setMode(A.LINES):B.isLineLoop?fe.setMode(A.LINE_LOOP):fe.setMode(A.LINE_STRIP)}else B.isPoints?fe.setMode(A.POINTS):B.isSprite&&fe.setMode(A.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)fe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))fe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Bt=B._multiDrawStarts,Dn=B._multiDrawCounts,he=B._multiDrawCount,mn=Rt?j.get(Rt).bytesPerElement:1,ji=at.get(z).currentProgram.getUniforms();for(let tn=0;tn<he;tn++)ji.setValue(A,"_gl_DrawID",tn),fe.render(Bt[tn]/mn,Dn[tn])}else if(B.isInstancedMesh)fe.renderInstances(ae,be,B.count);else if(N.isInstancedBufferGeometry){let Bt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Dn=Math.min(N.instanceCount,Bt);fe.renderInstances(ae,be,Dn)}else fe.render(ae,be)};function re(b,w,N){b.transparent===!0&&b.side===Gn&&b.forceSinglePass===!1?(b.side=je,b.needsUpdate=!0,C(b,w,N),b.side=hi,b.needsUpdate=!0,C(b,w,N),b.side=Gn):C(b,w,N)}this.compile=function(b,w,N=null){N===null&&(N=b),p=te.get(N),p.init(w),M.push(p),N.traverseVisible(function(B){B.isLight&&B.layers.test(w.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),b!==N&&b.traverseVisible(function(B){B.isLight&&B.layers.test(w.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let z=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let mt=B.material;if(mt)if(Array.isArray(mt))for(let wt=0;wt<mt.length;wt++){let Dt=mt[wt];re(Dt,N,B),z.add(Dt)}else re(mt,N,B),z.add(mt)}),M.pop(),p=null,z},this.compileAsync=function(b,w,N=null){let z=this.compile(b,w,N);return new Promise(B=>{function mt(){if(z.forEach(function(wt){at.get(wt).currentProgram.isReady()&&z.delete(wt)}),z.size===0){B(b);return}setTimeout(mt,10)}Y.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Je=null;function pn(b){Je&&Je(b)}function Un(){vn.stop()}function $i(){vn.start()}let vn=new Gf;vn.setAnimationLoop(pn),typeof self<"u"&&vn.setContext(self),this.setAnimationLoop=function(b){Je=b,Q.setAnimationLoop(b),b===null?vn.stop():vn.start()},Q.addEventListener("sessionstart",Un),Q.addEventListener("sessionend",$i),this.render=function(b,w){if(w!==void 0&&w.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(w),w=Q.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,w,D),p=te.get(b,M.length),p.init(w),M.push(p),Ot.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),tt.setFromProjectionMatrix(Ot),It=this.localClippingEnabled,dt=ut.init(this.clippingPlanes,It),m=Ct.get(b,y.length),m.init(),y.push(m),Q.enabled===!0&&Q.isPresenting===!0){let mt=_.xr.getDepthSensingMesh();mt!==null&&Kn(mt,w,-1/0,_.sortObjects)}Kn(b,w,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(gt,_t),V=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,V&&Vt.addToRenderList(m,b),this.info.render.frame++,dt===!0&&ut.beginShadows();let N=p.state.shadowsArray;Pt.render(N,b,w),dt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,B=m.transmissive;if(p.setupLights(),w.isArrayCamera){let mt=w.cameras;if(B.length>0)for(let wt=0,Dt=mt.length;wt<Dt;wt++){let Rt=mt[wt];Ki(z,B,b,Rt)}V&&Vt.render(b);for(let wt=0,Dt=mt.length;wt<Dt;wt++){let Rt=mt[wt];qi(m,b,Rt,Rt.viewport)}}else B.length>0&&Ki(z,B,b,w),V&&Vt.render(b),qi(m,b,w);D!==null&&(E.updateMultisampleRenderTarget(D),E.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(_,b,w),de.resetDefaultState(),T=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],dt===!0&&ut.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Kn(b,w,N,z){if(b.visible===!1)return;if(b.layers.test(w.layers)){if(b.isGroup)N=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(w);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||tt.intersectsSprite(b)){z&&Wt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ot);let wt=nt.update(b),Dt=b.material;Dt.visible&&m.push(b,wt,Dt,N,Wt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||tt.intersectsObject(b))){let wt=nt.update(b),Dt=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Wt.copy(b.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Wt.copy(wt.boundingSphere.center)),Wt.applyMatrix4(b.matrixWorld).applyMatrix4(Ot)),Array.isArray(Dt)){let Rt=wt.groups;for(let Zt=0,Kt=Rt.length;Zt<Kt;Zt++){let Ft=Rt[Zt],ae=Dt[Ft.materialIndex];ae&&ae.visible&&m.push(b,wt,ae,N,Wt.z,Ft)}}else Dt.visible&&m.push(b,wt,Dt,N,Wt.z,null)}}let mt=b.children;for(let wt=0,Dt=mt.length;wt<Dt;wt++)Kn(mt[wt],w,N,z)}function qi(b,w,N,z){let B=b.opaque,mt=b.transmissive,wt=b.transparent;p.setupLightsView(N),dt===!0&&ut.setGlobalState(_.clippingPlanes,N),z&&st.viewport(P.copy(z)),B.length>0&&jn(B,w,N),mt.length>0&&jn(mt,w,N),wt.length>0&&jn(wt,w,N),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function Ki(b,w,N,z){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new Yn(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?or:Xn,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let mt=p.state.transmissionRenderTarget[z.id],wt=z.viewport||P;mt.setSize(wt.z,wt.w);let Dt=_.getRenderTarget();_.setRenderTarget(mt),_.getClearColor(J),rt=_.getClearAlpha(),rt<1&&_.setClearColor(16777215,.5),_.clear(),V&&Vt.render(N);let Rt=_.toneMapping;_.toneMapping=li;let Zt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),dt===!0&&ut.setGlobalState(_.clippingPlanes,z),jn(b,N,z),E.updateMultisampleRenderTarget(mt),E.updateRenderTargetMipmap(mt),Y.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Ft=0,ae=w.length;Ft<ae;Ft++){let ge=w[Ft],be=ge.object,$e=ge.geometry,fe=ge.material,Bt=ge.group;if(fe.side===Gn&&be.layers.test(z.layers)){let Dn=fe.side;fe.side=je,fe.needsUpdate=!0,Xe(be,N,z,$e,fe,Bt),fe.side=Dn,fe.needsUpdate=!0,Kt=!0}}Kt===!0&&(E.updateMultisampleRenderTarget(mt),E.updateRenderTargetMipmap(mt))}_.setRenderTarget(Dt),_.setClearColor(J,rt),Zt!==void 0&&(z.viewport=Zt),_.toneMapping=Rt}function jn(b,w,N){let z=w.isScene===!0?w.overrideMaterial:null;for(let B=0,mt=b.length;B<mt;B++){let wt=b[B],Dt=wt.object,Rt=wt.geometry,Zt=z===null?wt.material:z,Kt=wt.group;Dt.layers.test(N.layers)&&Xe(Dt,w,N,Rt,Zt,Kt)}}function Xe(b,w,N,z,B,mt){b.onBeforeRender(_,w,N,z,B,mt),b.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(_,w,N,z,b,mt),B.transparent===!0&&B.side===Gn&&B.forceSinglePass===!1?(B.side=je,B.needsUpdate=!0,_.renderBufferDirect(N,w,z,B,b,mt),B.side=hi,B.needsUpdate=!0,_.renderBufferDirect(N,w,z,B,b,mt),B.side=Gn):_.renderBufferDirect(N,w,z,B,b,mt),b.onAfterRender(_,w,N,z,B,mt)}function C(b,w,N){w.isScene!==!0&&(w=it);let z=at.get(b),B=p.state.lights,mt=p.state.shadowsArray,wt=B.state.version,Dt=Lt.getParameters(b,B.state,mt,w,N),Rt=Lt.getProgramCacheKey(Dt),Zt=z.programs;z.environment=b.isMeshStandardMaterial?w.environment:null,z.fog=w.fog,z.envMap=(b.isMeshStandardMaterial?H:v).get(b.envMap||z.environment),z.envMapRotation=z.environment!==null&&b.envMap===null?w.environmentRotation:b.envMapRotation,Zt===void 0&&(b.addEventListener("dispose",Yt),Zt=new Map,z.programs=Zt);let Kt=Zt.get(Rt);if(Kt!==void 0){if(z.currentProgram===Kt&&z.lightsStateVersion===wt)return G(b,Dt),Kt}else Dt.uniforms=Lt.getUniforms(b),b.onBeforeCompile(Dt,_),Kt=Lt.acquireProgram(Dt,Rt),Zt.set(Rt,Kt),z.uniforms=Dt.uniforms;let Ft=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ft.clippingPlanes=ut.uniform),G(b,Dt),z.needsLights=Et(b),z.lightsStateVersion=wt,z.needsLights&&(Ft.ambientLightColor.value=B.state.ambient,Ft.lightProbe.value=B.state.probe,Ft.directionalLights.value=B.state.directional,Ft.directionalLightShadows.value=B.state.directionalShadow,Ft.spotLights.value=B.state.spot,Ft.spotLightShadows.value=B.state.spotShadow,Ft.rectAreaLights.value=B.state.rectArea,Ft.ltc_1.value=B.state.rectAreaLTC1,Ft.ltc_2.value=B.state.rectAreaLTC2,Ft.pointLights.value=B.state.point,Ft.pointLightShadows.value=B.state.pointShadow,Ft.hemisphereLights.value=B.state.hemi,Ft.directionalShadowMap.value=B.state.directionalShadowMap,Ft.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ft.spotShadowMap.value=B.state.spotShadowMap,Ft.spotLightMatrix.value=B.state.spotLightMatrix,Ft.spotLightMap.value=B.state.spotLightMap,Ft.pointShadowMap.value=B.state.pointShadowMap,Ft.pointShadowMatrix.value=B.state.pointShadowMatrix),z.currentProgram=Kt,z.uniformsList=null,Kt}function L(b){if(b.uniformsList===null){let w=b.currentProgram.getUniforms();b.uniformsList=bs.seqWithValue(w.seq,b.uniforms)}return b.uniformsList}function G(b,w){let N=at.get(b);N.outputColorSpace=w.outputColorSpace,N.batching=w.batching,N.batchingColor=w.batchingColor,N.instancing=w.instancing,N.instancingColor=w.instancingColor,N.instancingMorph=w.instancingMorph,N.skinning=w.skinning,N.morphTargets=w.morphTargets,N.morphNormals=w.morphNormals,N.morphColors=w.morphColors,N.morphTargetsCount=w.morphTargetsCount,N.numClippingPlanes=w.numClippingPlanes,N.numIntersection=w.numClipIntersection,N.vertexAlphas=w.vertexAlphas,N.vertexTangents=w.vertexTangents,N.toneMapping=w.toneMapping}function lt(b,w,N,z,B){w.isScene!==!0&&(w=it),E.resetTextureUnits();let mt=w.fog,wt=z.isMeshStandardMaterial?w.environment:null,Dt=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Rs,Rt=(z.isMeshStandardMaterial?H:v).get(z.envMap||wt),Zt=z.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Kt=!!N.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ft=!!N.morphAttributes.position,ae=!!N.morphAttributes.normal,ge=!!N.morphAttributes.color,be=li;z.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(be=_.toneMapping);let $e=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,fe=$e!==void 0?$e.length:0,Bt=at.get(z),Dn=p.state.lights;if(dt===!0&&(It===!0||b!==S)){let ln=b===S&&z.id===T;ut.setState(z,b,ln)}let he=!1;z.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Dn.state.version||Bt.outputColorSpace!==Dt||B.isBatchedMesh&&Bt.batching===!1||!B.isBatchedMesh&&Bt.batching===!0||B.isBatchedMesh&&Bt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Bt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Bt.instancing===!1||!B.isInstancedMesh&&Bt.instancing===!0||B.isSkinnedMesh&&Bt.skinning===!1||!B.isSkinnedMesh&&Bt.skinning===!0||B.isInstancedMesh&&Bt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Bt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Bt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Bt.instancingMorph===!1&&B.morphTexture!==null||Bt.envMap!==Rt||z.fog===!0&&Bt.fog!==mt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ut.numPlanes||Bt.numIntersection!==ut.numIntersection)||Bt.vertexAlphas!==Zt||Bt.vertexTangents!==Kt||Bt.morphTargets!==Ft||Bt.morphNormals!==ae||Bt.morphColors!==ge||Bt.toneMapping!==be||Bt.morphTargetsCount!==fe)&&(he=!0):(he=!0,Bt.__version=z.version);let mn=Bt.currentProgram;he===!0&&(mn=C(z,w,B));let ji=!1,tn=!1,Ds=!1,ye=mn.getUniforms(),Mn=Bt.uniforms;if(st.useProgram(mn.program)&&(ji=!0,tn=!0,Ds=!0),z.id!==T&&(T=z.id,tn=!0),ji||S!==b){st.buffers.depth.getReversed()?(pt.copy(b.projectionMatrix),gu(pt),xu(pt),ye.setValue(A,"projectionMatrix",pt)):ye.setValue(A,"projectionMatrix",b.projectionMatrix),ye.setValue(A,"viewMatrix",b.matrixWorldInverse);let Qn=ye.map.cameraPosition;Qn!==void 0&&Qn.setValue(A,Gt.setFromMatrixPosition(b.matrixWorld)),ft.logarithmicDepthBuffer&&ye.setValue(A,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ye.setValue(A,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,tn=!0,Ds=!0)}if(B.isSkinnedMesh){ye.setOptional(A,B,"bindMatrix"),ye.setOptional(A,B,"bindMatrixInverse");let ln=B.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),ye.setValue(A,"boneTexture",ln.boneTexture,E))}B.isBatchedMesh&&(ye.setOptional(A,B,"batchingTexture"),ye.setValue(A,"batchingTexture",B._matricesTexture,E),ye.setOptional(A,B,"batchingIdTexture"),ye.setValue(A,"batchingIdTexture",B._indirectTexture,E),ye.setOptional(A,B,"batchingColorTexture"),B._colorsTexture!==null&&ye.setValue(A,"batchingColorTexture",B._colorsTexture,E));let Ns=N.morphAttributes;if((Ns.position!==void 0||Ns.normal!==void 0||Ns.color!==void 0)&&kt.update(B,N,mn),(tn||Bt.receiveShadow!==B.receiveShadow)&&(Bt.receiveShadow=B.receiveShadow,ye.setValue(A,"receiveShadow",B.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Mn.envMap.value=Rt,Mn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&w.environment!==null&&(Mn.envMapIntensity.value=w.environmentIntensity),tn&&(ye.setValue(A,"toneMappingExposure",_.toneMappingExposure),Bt.needsLights&&Nt(Mn,Ds),mt&&z.fog===!0&&bt.refreshFogUniforms(Mn,mt),bt.refreshMaterialUniforms(Mn,z,q,ht,p.state.transmissionRenderTarget[b.id]),bs.upload(A,L(Bt),Mn,E)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(bs.upload(A,L(Bt),Mn,E),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ye.setValue(A,"center",B.center),ye.setValue(A,"modelViewMatrix",B.modelViewMatrix),ye.setValue(A,"normalMatrix",B.normalMatrix),ye.setValue(A,"modelMatrix",B.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let ln=z.uniformsGroups;for(let Qn=0,ti=ln.length;Qn<ti;Qn++){let hl=ln[Qn];F.update(hl,mn),F.bind(hl,mn)}}return mn}function Nt(b,w){b.ambientLightColor.needsUpdate=w,b.lightProbe.needsUpdate=w,b.directionalLights.needsUpdate=w,b.directionalLightShadows.needsUpdate=w,b.pointLights.needsUpdate=w,b.pointLightShadows.needsUpdate=w,b.spotLights.needsUpdate=w,b.spotLightShadows.needsUpdate=w,b.rectAreaLights.needsUpdate=w,b.hemisphereLights.needsUpdate=w}function Et(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,w,N){at.get(b.texture).__webglTexture=w,at.get(b.depthTexture).__webglTexture=N;let z=at.get(b);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=N===void 0,z.__autoAllocateDepthBuffer||Y.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,w){let N=at.get(b);N.__webglFramebuffer=w,N.__useDefaultFramebuffer=w===void 0},this.setRenderTarget=function(b,w=0,N=0){D=b,R=w,I=N;let z=!0,B=null,mt=!1,wt=!1;if(b){let Rt=at.get(b);if(Rt.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(A.FRAMEBUFFER,null),z=!1;else if(Rt.__webglFramebuffer===void 0)E.setupRenderTarget(b);else if(Rt.__hasExternalTextures)E.rebindTextures(b,at.get(b.texture).__webglTexture,at.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ft=b.depthTexture;if(Rt.__boundDepthTexture!==Ft){if(Ft!==null&&at.has(Ft)&&(b.width!==Ft.image.width||b.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(b)}}let Zt=b.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(wt=!0);let Kt=at.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Kt[w])?B=Kt[w][N]:B=Kt[w],mt=!0):b.samples>0&&E.useMultisampledRTT(b)===!1?B=at.get(b).__webglMultisampledFramebuffer:Array.isArray(Kt)?B=Kt[N]:B=Kt,P.copy(b.viewport),$.copy(b.scissor),W=b.scissorTest}else P.copy(At).multiplyScalar(q).floor(),$.copy(Ht).multiplyScalar(q).floor(),W=qt;if(st.bindFramebuffer(A.FRAMEBUFFER,B)&&z&&st.drawBuffers(b,B),st.viewport(P),st.scissor($),st.setScissorTest(W),mt){let Rt=at.get(b.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+w,Rt.__webglTexture,N)}else if(wt){let Rt=at.get(b.texture),Zt=w||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Rt.__webglTexture,N||0,Zt)}T=-1},this.readRenderTargetPixels=function(b,w,N,z,B,mt,wt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=at.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){st.bindFramebuffer(A.FRAMEBUFFER,Dt);try{let Rt=b.texture,Zt=Rt.format,Kt=Rt.type;if(!ft.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=b.width-z&&N>=0&&N<=b.height-B&&A.readPixels(w,N,z,B,Jt.convert(Zt),Jt.convert(Kt),mt)}finally{let Rt=D!==null?at.get(D).__webglFramebuffer:null;st.bindFramebuffer(A.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(b,w,N,z,B,mt,wt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=at.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&wt!==void 0&&(Dt=Dt[wt]),Dt){let Rt=b.texture,Zt=Rt.format,Kt=Rt.type;if(!ft.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(w>=0&&w<=b.width-z&&N>=0&&N<=b.height-B){st.bindFramebuffer(A.FRAMEBUFFER,Dt);let Ft=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ft),A.bufferData(A.PIXEL_PACK_BUFFER,mt.byteLength,A.STREAM_READ),A.readPixels(w,N,z,B,Jt.convert(Zt),Jt.convert(Kt),0);let ae=D!==null?at.get(D).__webglFramebuffer:null;st.bindFramebuffer(A.FRAMEBUFFER,ae);let ge=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await mu(A,ge,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ft),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,mt),A.deleteBuffer(Ft),A.deleteSync(ge),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,w=null,N=0){b.isTexture!==!0&&(Ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),w=arguments[0]||null,b=arguments[1]);let z=Math.pow(2,-N),B=Math.floor(b.image.width*z),mt=Math.floor(b.image.height*z),wt=w!==null?w.x:0,Dt=w!==null?w.y:0;E.setTexture2D(b,0),A.copyTexSubImage2D(A.TEXTURE_2D,N,0,0,wt,Dt,B,mt),st.unbindTexture()},this.copyTextureToTexture=function(b,w,N=null,z=null,B=0){b.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,b=arguments[1],w=arguments[2],B=arguments[3]||0,N=null);let mt,wt,Dt,Rt,Zt,Kt,Ft,ae,ge,be=b.isCompressedTexture?b.mipmaps[B]:b.image;N!==null?(mt=N.max.x-N.min.x,wt=N.max.y-N.min.y,Dt=N.isBox3?N.max.z-N.min.z:1,Rt=N.min.x,Zt=N.min.y,Kt=N.isBox3?N.min.z:0):(mt=be.width,wt=be.height,Dt=be.depth||1,Rt=0,Zt=0,Kt=0),z!==null?(Ft=z.x,ae=z.y,ge=z.z):(Ft=0,ae=0,ge=0);let $e=Jt.convert(w.format),fe=Jt.convert(w.type),Bt;w.isData3DTexture?(E.setTexture3D(w,0),Bt=A.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(E.setTexture2DArray(w,0),Bt=A.TEXTURE_2D_ARRAY):(E.setTexture2D(w,0),Bt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,w.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,w.unpackAlignment);let Dn=A.getParameter(A.UNPACK_ROW_LENGTH),he=A.getParameter(A.UNPACK_IMAGE_HEIGHT),mn=A.getParameter(A.UNPACK_SKIP_PIXELS),ji=A.getParameter(A.UNPACK_SKIP_ROWS),tn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,be.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,be.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Rt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Zt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Kt);let Ds=b.isDataArrayTexture||b.isData3DTexture,ye=w.isDataArrayTexture||w.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Mn=at.get(b),Ns=at.get(w),ln=at.get(Mn.__renderTarget),Qn=at.get(Ns.__renderTarget);st.bindFramebuffer(A.READ_FRAMEBUFFER,ln.__webglFramebuffer),st.bindFramebuffer(A.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let ti=0;ti<Dt;ti++)Ds&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,at.get(b).__webglTexture,B,Kt+ti),b.isDepthTexture?(ye&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,at.get(w).__webglTexture,B,ge+ti),A.blitFramebuffer(Rt,Zt,mt,wt,Ft,ae,mt,wt,A.DEPTH_BUFFER_BIT,A.NEAREST)):ye?A.copyTexSubImage3D(Bt,B,Ft,ae,ge+ti,Rt,Zt,mt,wt):A.copyTexSubImage2D(Bt,B,Ft,ae,ge+ti,Rt,Zt,mt,wt);st.bindFramebuffer(A.READ_FRAMEBUFFER,null),st.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else ye?b.isDataTexture||b.isData3DTexture?A.texSubImage3D(Bt,B,Ft,ae,ge,mt,wt,Dt,$e,fe,be.data):w.isCompressedArrayTexture?A.compressedTexSubImage3D(Bt,B,Ft,ae,ge,mt,wt,Dt,$e,be.data):A.texSubImage3D(Bt,B,Ft,ae,ge,mt,wt,Dt,$e,fe,be):b.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,B,Ft,ae,mt,wt,$e,fe,be.data):b.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,B,Ft,ae,be.width,be.height,$e,be.data):A.texSubImage2D(A.TEXTURE_2D,B,Ft,ae,mt,wt,$e,fe,be);A.pixelStorei(A.UNPACK_ROW_LENGTH,Dn),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,he),A.pixelStorei(A.UNPACK_SKIP_PIXELS,mn),A.pixelStorei(A.UNPACK_SKIP_ROWS,ji),A.pixelStorei(A.UNPACK_SKIP_IMAGES,tn),B===0&&w.generateMipmaps&&A.generateMipmap(Bt),st.unbindTexture()},this.copyTextureToTexture3D=function(b,w,N=null,z=null,B=0){return b.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),N=arguments[0]||null,z=arguments[1]||null,b=arguments[2],w=arguments[3],B=arguments[4]||0),Ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,w,N,z,B)},this.initRenderTarget=function(b){at.get(b).__webglFramebuffer===void 0&&E.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),st.unbindTexture()},this.resetState=function(){R=0,I=0,D=null,st.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var eo=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var dc=class extends Qe{constructor(t=null,e=1,i=1,s,r,o,a,c,l=rn,f=rn,h,u){super(null,o,a,c,l,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var js=class extends Le{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ds=new ce,df=new ce,Pr=[],pf=new hn,h1=new ce,Hs=new Ee,Gs=new pi,Ui=class extends Ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new js(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,h1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ds),pf.copy(t.boundingBox).applyMatrix4(ds),this.boundingBox.union(pf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ds),Gs.copy(t.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(i),t.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),df.multiplyMatrices(i,ds),Hs.matrixWorld=df,Hs.raycast(t,Pr);for(let o=0,a=Pr.length;o<a;o++){let c=Pr[o];c.instanceId=r,c.object=this,e.push(c)}Pr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new dc(new Float32Array(s*this.count),s,this.count,Wc,Tn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Qs=class extends mi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mf=new ce,pc=new $s,Lr=new pi,Ur=new O,no=class extends Ae{constructor(t=new Se,e=new Qs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lr.copy(i.boundingSphere),Lr.applyMatrix4(s),Lr.radius+=r,t.ray.intersectsSphere(Lr)===!1)return;mf.copy(s).invert(),pc.copy(t.ray).applyMatrix4(mf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=u,x=d;g<x;g++){let m=l.getX(g);Ur.fromBufferAttribute(h,m),gf(Ur,m,c,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=u,x=d;g<x;g++)Ur.fromBufferAttribute(h,g),gf(Ur,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gf(n,t,e,i,s,r,o){let a=pc.distanceSqToPoint(n);if(a<e){let c=new O;pc.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var io=class extends Qe{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let f=i[s],u=i[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new xt:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new O,s=[],r=[],o=[],a=new O,c=new ce;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ve(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ve(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},tr=class extends un{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new xt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*f-d*h+this.aX,l=u*h+d*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mc=class extends tr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Jc(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,h){let u=(o-r)/l-(a-r)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+h)+(c-a)/h;u*=f,d*=f,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Dr=new O,oa=new Jc,aa=new Jc,ca=new Jc,gc=class extends un{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(Dr.subVectors(s[0],s[1]).add(s[0]),l=Dr);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Dr.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Dr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),oa.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,g,x,m),aa.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,g,x,m),ca.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,g,x,m)}else this.curveType==="catmullrom"&&(oa.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),aa.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),ca.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return i.set(oa.calc(c),aa.calc(c),ca.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function u1(n,t){let e=1-n;return e*e*t}function d1(n,t){return 2*(1-n)*n*t}function p1(n,t){return n*n*t}function Ys(n,t,e,i){return u1(n,t)+d1(n,e)+p1(n,i)}function m1(n,t){let e=1-n;return e*e*e*t}function g1(n,t){let e=1-n;return 3*e*e*n*t}function x1(n,t){return 3*(1-n)*n*n*t}function _1(n,t){return n*n*n*t}function Zs(n,t,e,i,s){return m1(n,t)+g1(n,e)+x1(n,i)+_1(n,s)}var so=class extends un{constructor(t=new xt,e=new xt,i=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Zs(t,s.x,r.x,o.x,a.x),Zs(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xc=class extends un{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Zs(t,s.x,r.x,o.x,a.x),Zs(t,s.y,r.y,o.y,a.y),Zs(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ro=class extends un{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_c=class extends un{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends un{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ys(t,s.x,r.x,o.x),Ys(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bc=class extends un{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ys(t,s.x,r.x,o.x),Ys(t,s.y,r.y,o.y),Ys(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(xf(a,c.x,l.x,f.x,h.x),xf(a,c.y,l.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},yc=Object.freeze({__proto__:null,ArcCurve:mc,CatmullRomCurve3:gc,CubicBezierCurve:so,CubicBezierCurve3:xc,EllipseCurve:tr,LineCurve:ro,LineCurve3:_c,QuadraticBezierCurve:oo,QuadraticBezierCurve3:bc,SplineCurve:ao}),vc=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new yc[s.type]().fromJSON(s))}return this}},co=class extends vc{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ro(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new oo(this.currentPoint.clone(),new xt(t,e),new xt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new so(this.currentPoint.clone(),new xt(t,e),new xt(i,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ao(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new tr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var er=class n extends Se{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new O,f=new xt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let d=i+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[u]/t+1)/2,f.y=(o[u+1]/t+1)/2,c.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ce=class n extends Se{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],g=0,x=[],m=i/2,p=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new ie(h,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(d,2));function y(){let _=new O,U=new O,R=0,I=(e-t)/i;for(let D=0;D<=r;D++){let T=[],S=D/r,P=S*(e-t)+t;for(let $=0;$<=s;$++){let W=$/s,J=W*c+a,rt=Math.sin(J),k=Math.cos(J);U.x=P*rt,U.y=-S*i+m,U.z=P*k,h.push(U.x,U.y,U.z),_.set(rt,I,k).normalize(),u.push(_.x,_.y,_.z),d.push(W,1-S),T.push(g++)}x.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){let S=x[T][D],P=x[T+1][D],$=x[T+1][D+1],W=x[T][D+1];(t>0||T!==0)&&(f.push(S,P,W),R+=3),(e>0||T!==r-1)&&(f.push(P,$,W),R+=3)}l.addGroup(p,R,0),p+=R}function M(_){let U=g,R=new xt,I=new O,D=0,T=_===!0?t:e,S=_===!0?1:-1;for(let $=1;$<=s;$++)h.push(0,m*S,0),u.push(0,S,0),d.push(.5,.5),g++;let P=g;for(let $=0;$<=s;$++){let J=$/s*c+a,rt=Math.cos(J),k=Math.sin(J);I.x=T*k,I.y=m*S,I.z=T*rt,h.push(I.x,I.y,I.z),u.push(0,S,0),R.x=rt*.5+.5,R.y=k*.5*S+.5,d.push(R.x,R.y),g++}for(let $=0;$<s;$++){let W=U+$,J=P+$;_===!0?f.push(J,J+1,W):f.push(J+1,J,W),D+=3}l.addGroup(p,D,_===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cn=class n extends Ce{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mc=class n extends Se{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),f(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new O,_=new O,U=new O;for(let R=0;R<e.length;R+=3)d(e[R+0],M),d(e[R+1],_),d(e[R+2],U),c(M,_,U,y)}function c(y,M,_,U){let R=U+1,I=[];for(let D=0;D<=R;D++){I[D]=[];let T=y.clone().lerp(_,D/R),S=M.clone().lerp(_,D/R),P=R-D;for(let $=0;$<=P;$++)$===0&&D===R?I[D][$]=T:I[D][$]=T.clone().lerp(S,$/P)}for(let D=0;D<R;D++)for(let T=0;T<2*(R-D)-1;T++){let S=Math.floor(T/2);T%2===0?(u(I[D][S+1]),u(I[D+1][S]),u(I[D][S])):(u(I[D][S+1]),u(I[D+1][S+1]),u(I[D+1][S]))}}function l(y){let M=new O;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function f(){let y=new O;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=m(y)/2/Math.PI+.5,U=p(y)/Math.PI+.5;o.push(_,1-U)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){let M=o[y+0],_=o[y+2],U=o[y+4],R=Math.max(M,_,U),I=Math.min(M,_,U);R>.9&&I<.1&&(M<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),U<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,M){let _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){let y=new O,M=new O,_=new O,U=new O,R=new xt,I=new xt,D=new xt;for(let T=0,S=0;T<r.length;T+=9,S+=6){y.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),R.set(o[S+0],o[S+1]),I.set(o[S+2],o[S+3]),D.set(o[S+4],o[S+5]),U.copy(y).add(M).add(_).divideScalar(3);let P=m(U);x(R,S+0,y,P),x(I,S+2,M,P),x(D,S+4,_,P)}}function x(y,M,_,U){U<0&&y.x===1&&(o[M]=y.x-1),_.x===0&&_.z===0&&(o[M]=U/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Di=class extends co{constructor(t){super(t),this.uuid=Is(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new co().fromJSON(s))}return this}},b1={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Zf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,f,h,u,d;if(i&&(r=w1(n,t,r,e)),n.length>80*e){a=l=n[0],c=f=n[1];for(let g=e;g<s;g+=e)h=n[g],u=n[g+1],h<a&&(a=h),u<c&&(c=u),h>l&&(l=h),u>f&&(f=u);d=Math.max(l-a,f-c),d=d!==0?32767/d:0}return nr(r,o,e,a,c,d,0),o}};function Zf(n,t,e,i,s){let r,o;if(s===N1(n,t,e,i)>0)for(r=t;r<e;r+=i)o=_f(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=_f(r,n[r],n[r+1],o);return o&&yo(o,o.next)&&(sr(o),o=o.next),o}function Ni(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(yo(e,e.next)||we(e.prev,e,e.next)===0)){if(sr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function nr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&R1(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?v1(n,i,s,r):y1(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),sr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=M1(Ni(n),t,e),nr(n,t,e,i,s,r,2)):o===2&&S1(n,t,e,i,s,r):nr(Ni(n),t,e,i,s,r,1);break}}}function y1(n){let t=n.prev,e=n,i=n.next;if(we(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,f=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==t;){if(g.x>=f&&g.x<=u&&g.y>=h&&g.y<=d&&ms(s,a,r,c,o,l,g.x,g.y)&&we(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function v1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(we(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,f=s.y,h=r.y,u=o.y,d=a<c?a<l?a:l:c<l?c:l,g=f<h?f<u?f:u:h<u?h:u,x=a>c?a>l?a:l:c>l?c:l,m=f>h?f>u?f:u:h>u?h:u,p=Sc(d,g,t,e,i),y=Sc(x,m,t,e,i),M=n.prevZ,_=n.nextZ;for(;M&&M.z>=p&&_&&_.z<=y;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&ms(a,f,c,h,l,u,M.x,M.y)&&we(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ms(a,f,c,h,l,u,_.x,_.y)&&we(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&ms(a,f,c,h,l,u,M.x,M.y)&&we(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ms(a,f,c,h,l,u,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function M1(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!yo(s,r)&&Jf(s,i,i.next,r)&&ir(s,r)&&ir(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),sr(i),sr(i.next),i=n=r),i=i.next}while(i!==n);return Ni(i)}function S1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&L1(o,a)){let c=$f(o,a);o=Ni(o,o.next),c=Ni(c,c.next),nr(o,t,e,i,s,r,0),nr(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function w1(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Zf(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(P1(l));for(s.sort(T1),r=0;r<s.length;r++)e=E1(s[r],e);return e}function T1(n,t){return n.x-t.x}function E1(n,t){let e=A1(n,t);if(!e)return t;let i=$f(e,n);return Ni(i,i.next),Ni(e,e.next)}function A1(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,f=1/0,h;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&ms(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),ir(e,n)&&(h<f||h===f&&(e.x>s.x||e.x===s.x&&C1(s,e)))&&(s=e,f=h)),e=e.next;while(e!==a);return s}function C1(n,t){return we(n.prev,n,t.prev)<0&&we(t.next,n,n.next)<0}function R1(n,t,e,i){let s=n;do s.z===0&&(s.z=Sc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,I1(s)}function I1(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Sc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function P1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ms(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function L1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!U1(n,t)&&(ir(n,t)&&ir(t,n)&&D1(n,t)&&(we(n.prev,n,t.prev)||we(n,t.prev,t))||yo(n,t)&&we(n.prev,n,n.next)>0&&we(t.prev,t,t.next)>0)}function we(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function yo(n,t){return n.x===t.x&&n.y===t.y}function Jf(n,t,e,i){let s=Fr(we(n,t,e)),r=Fr(we(n,t,i)),o=Fr(we(e,i,n)),a=Fr(we(e,i,t));return!!(s!==r&&o!==a||s===0&&Nr(n,e,t)||r===0&&Nr(n,i,t)||o===0&&Nr(e,n,i)||a===0&&Nr(e,t,i))}function Nr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Fr(n){return n>0?1:n<0?-1:0}function U1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Jf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ir(n,t){return we(n.prev,n,n.next)<0?we(n,t,n.next)>=0&&we(n,n.prev,t)>=0:we(n,t,n.prev)<0||we(n,n.next,t)<0}function D1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function $f(n,t){let e=new wc(n.i,n.x,n.y),i=new wc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function _f(n,t,e,i){let s=new wc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function sr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function N1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var fi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];bf(t),yf(i,t);let o=t.length;e.forEach(bf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,yf(i,e[c]);let a=b1.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function bf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function yf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var lo=class n extends Se{constructor(t=new Di([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:F1,M,_=!1,U,R,I,D;p&&(M=p.getSpacedPoints(f),_=!0,u=!1,U=p.computeFrenetFrames(f,!1),R=new O,I=new O,D=new O),u||(m=0,d=0,g=0,x=0);let T=a.extractPoints(l),S=T.shape,P=T.holes;if(!fi.isClockWise(S)){S=S.reverse();for(let V=0,Z=P.length;V<Z;V++){let A=P[V];fi.isClockWise(A)&&(P[V]=A.reverse())}}let W=fi.triangulateShape(S,P),J=S;for(let V=0,Z=P.length;V<Z;V++){let A=P[V];S=S.concat(A)}function rt(V,Z,A){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(Z,A)}let k=S.length,ht=W.length;function q(V,Z,A){let ct,Y,ft,st=V.x-Z.x,vt=V.y-Z.y,at=A.x-V.x,E=A.y-V.y,v=st*st+vt*vt,H=st*E-vt*at;if(Math.abs(H)>Number.EPSILON){let j=Math.sqrt(v),et=Math.sqrt(at*at+E*E),nt=Z.x-vt/j,Lt=Z.y+st/j,bt=A.x-E/et,Ct=A.y+at/et,te=((bt-nt)*E-(Ct-Lt)*at)/(st*E-vt*at);ct=nt+st*te-V.x,Y=Lt+vt*te-V.y;let ut=ct*ct+Y*Y;if(ut<=2)return new xt(ct,Y);ft=Math.sqrt(ut/2)}else{let j=!1;st>Number.EPSILON?at>Number.EPSILON&&(j=!0):st<-Number.EPSILON?at<-Number.EPSILON&&(j=!0):Math.sign(vt)===Math.sign(E)&&(j=!0),j?(ct=-vt,Y=st,ft=Math.sqrt(v)):(ct=st,Y=vt,ft=Math.sqrt(v/2))}return new xt(ct/ft,Y/ft)}let gt=[];for(let V=0,Z=J.length,A=Z-1,ct=V+1;V<Z;V++,A++,ct++)A===Z&&(A=0),ct===Z&&(ct=0),gt[V]=q(J[V],J[A],J[ct]);let _t=[],At,Ht=gt.concat();for(let V=0,Z=P.length;V<Z;V++){let A=P[V];At=[];for(let ct=0,Y=A.length,ft=Y-1,st=ct+1;ct<Y;ct++,ft++,st++)ft===Y&&(ft=0),st===Y&&(st=0),At[ct]=q(A[ct],A[ft],A[st]);_t.push(At),Ht=Ht.concat(At)}for(let V=0;V<m;V++){let Z=V/m,A=d*Math.cos(Z*Math.PI/2),ct=g*Math.sin(Z*Math.PI/2)+x;for(let Y=0,ft=J.length;Y<ft;Y++){let st=rt(J[Y],gt[Y],ct);pt(st.x,st.y,-A)}for(let Y=0,ft=P.length;Y<ft;Y++){let st=P[Y];At=_t[Y];for(let vt=0,at=st.length;vt<at;vt++){let E=rt(st[vt],At[vt],ct);pt(E.x,E.y,-A)}}}let qt=g+x;for(let V=0;V<k;V++){let Z=u?rt(S[V],Ht[V],qt):S[V];_?(I.copy(U.normals[0]).multiplyScalar(Z.x),R.copy(U.binormals[0]).multiplyScalar(Z.y),D.copy(M[0]).add(I).add(R),pt(D.x,D.y,D.z)):pt(Z.x,Z.y,0)}for(let V=1;V<=f;V++)for(let Z=0;Z<k;Z++){let A=u?rt(S[Z],Ht[Z],qt):S[Z];_?(I.copy(U.normals[V]).multiplyScalar(A.x),R.copy(U.binormals[V]).multiplyScalar(A.y),D.copy(M[V]).add(I).add(R),pt(D.x,D.y,D.z)):pt(A.x,A.y,h/f*V)}for(let V=m-1;V>=0;V--){let Z=V/m,A=d*Math.cos(Z*Math.PI/2),ct=g*Math.sin(Z*Math.PI/2)+x;for(let Y=0,ft=J.length;Y<ft;Y++){let st=rt(J[Y],gt[Y],ct);pt(st.x,st.y,h+A)}for(let Y=0,ft=P.length;Y<ft;Y++){let st=P[Y];At=_t[Y];for(let vt=0,at=st.length;vt<at;vt++){let E=rt(st[vt],At[vt],ct);_?pt(E.x,E.y+M[f-1].y,M[f-1].x+A):pt(E.x,E.y,h+A)}}}tt(),dt();function tt(){let V=s.length/3;if(u){let Z=0,A=k*Z;for(let ct=0;ct<ht;ct++){let Y=W[ct];Ot(Y[2]+A,Y[1]+A,Y[0]+A)}Z=f+m*2,A=k*Z;for(let ct=0;ct<ht;ct++){let Y=W[ct];Ot(Y[0]+A,Y[1]+A,Y[2]+A)}}else{for(let Z=0;Z<ht;Z++){let A=W[Z];Ot(A[2],A[1],A[0])}for(let Z=0;Z<ht;Z++){let A=W[Z];Ot(A[0]+k*f,A[1]+k*f,A[2]+k*f)}}i.addGroup(V,s.length/3-V,0)}function dt(){let V=s.length/3,Z=0;It(J,Z),Z+=J.length;for(let A=0,ct=P.length;A<ct;A++){let Y=P[A];It(Y,Z),Z+=Y.length}i.addGroup(V,s.length/3-V,1)}function It(V,Z){let A=V.length;for(;--A>=0;){let ct=A,Y=A-1;Y<0&&(Y=V.length-1);for(let ft=0,st=f+m*2;ft<st;ft++){let vt=k*ft,at=k*(ft+1),E=Z+ct+vt,v=Z+Y+vt,H=Z+Y+at,j=Z+ct+at;Gt(E,v,H,j)}}}function pt(V,Z,A){c.push(V),c.push(Z),c.push(A)}function Ot(V,Z,A){Wt(V),Wt(Z),Wt(A);let ct=s.length/3,Y=y.generateTopUV(i,s,ct-3,ct-2,ct-1);it(Y[0]),it(Y[1]),it(Y[2])}function Gt(V,Z,A,ct){Wt(V),Wt(Z),Wt(ct),Wt(Z),Wt(A),Wt(ct);let Y=s.length/3,ft=y.generateSideWallUV(i,s,Y-6,Y-3,Y-2,Y-1);it(ft[0]),it(ft[1]),it(ft[3]),it(ft[1]),it(ft[2]),it(ft[3])}function Wt(V){s.push(c[V*3+0]),s.push(c[V*3+1]),s.push(c[V*3+2])}function it(V){r.push(V.x),r.push(V.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return O1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new yc[s.type]().fromJSON(s)),new n(i,t.options)}},F1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],f=t[s*3+1];return[new xt(r,o),new xt(a,c),new xt(l,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],f=t[i*3+1],h=t[i*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new xt(o,1-c),new xt(l,1-h),new xt(u,1-g),new xt(x,1-p)]:[new xt(a,1-c),new xt(f,1-h),new xt(d,1-g),new xt(m,1-p)]}};function O1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fi=class n extends Mc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var fo=class n extends Se{constructor(t=new Di([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let f=0;f<t.length;f++)l(t[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new ie(s,3)),this.setAttribute("normal",new ie(r,3)),this.setAttribute("uv",new ie(o,2));function l(f){let h=s.length/3,u=f.extractPoints(e),d=u.shape,g=u.holes;fi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];fi.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=fi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];d=d.concat(y)}for(let m=0,p=d.length;m<p;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){let y=x[m],M=y[0]+h,_=y[1]+h,U=y[2]+h;i.push(M,_,U),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return B1(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function B1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var rr=class n extends Se{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,f=[],h=new O,u=new O,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let y=[],M=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let U=0;U<=e;U++){let R=U/e;h.x=-t*Math.cos(s+R*r)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(s+R*r)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),m.push(R+_,1-M),y.push(l++)}f.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let M=f[p][y+1],_=f[p][y],U=f[p+1][y],R=f[p+1][y+1];(p!==0||o>0)&&d.push(M,_,R),(p!==i-1||c<Math.PI)&&d.push(_,U,R)}this.setIndex(d),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var dn=class n extends Se{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],f=new O,h=new O,u=new O;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/i*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,y=(s+1)*d+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var on=class extends mi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Of,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Or(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function z1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Cs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Tc=class extends Cs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gl,endingEnd:gl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xl:r=t,a=2*e-i;break;case _l:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case xl:o=t,c=2*i-e;break;case _l:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let U=0;U!==a;++U)r[U]=p*o[f+U]+y*o[l+U]+M*o[c+U]+_*o[h+U];return r}},Ec=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(i-e)/(s-e),h=1-f;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*f;return r}},Ac=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Or(e,this.TimeBufferType),this.values=Or(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Or(t.times,Array),values:Or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case $a:e=this.InterpolantFactoryMethodLinear;break;case Po:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return Po}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&z1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Po,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,u=h-i,d=h+i;for(let g=0;g!==i;++g){let x=e[h+g];if(x!==e[u+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=$a;var Oi=class extends yn{constructor(t,e,i){super(t,e,i)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Wr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends yn{};Cc.prototype.ValueTypeName="color";var Rc=class extends yn{};Rc.prototype.ValueTypeName="number";var Ic=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)di.slerpFlat(r,0,o,l-a,o,l,c);return r}},ho=class extends yn{InterpolantFactoryMethodLinear(t){return new Ic(this.times,this.values,this.getValueSize(),t)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends yn{constructor(t,e,i){super(t,e,i)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Wr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends yn{};Pc.prototype.ValueTypeName="vector";var Lc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null}}},V1=new Lc,Uc=class{constructor(t){this.manager=t!==void 0?t:V1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var uo=class extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},po=class extends uo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},la=new ce,vf=new O,Mf=new O,Dc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;vf.setFromMatrixPosition(t.matrixWorld),e.position.copy(vf),Mf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mf),e.updateMatrixWorld(),la.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(la),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(la)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Nc=class extends Dc{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mo=class extends uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Nc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var $c="\\[\\]\\.:\\/",H1=new RegExp("["+$c+"]","g"),qc="[^"+$c+"]",G1="[^"+$c.replace("\\.","")+"]",W1=/((?:WC+[\/:])*)/.source.replace("WC",qc),k1=/(WCOD+)?/.source.replace("WCOD",G1),X1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),Y1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),Z1=new RegExp("^"+W1+k1+X1+Y1+"$"),J1=["material","materials","bones","map"],Fc=class{constructor(t,e,i){let s=i||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(H1,"")}static parseTrackName(t){let e=Z1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);J1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Fc;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kg=new Float32Array(1);var Sf=new ce,go=class{constructor(t,e,i=0,s=1/0){this.ray=new $s(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sf),this}intersectObject(t,e=!0,i=[]){return Oc(t,this,i,e),i.sort(wf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Oc(t[s],this,i,e);return i.sort(wf),i}};function wf(n,t){return n.distance-t.distance}function Oc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Oc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function zi(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Se,l=0;for(let f=0;f<n.length;++f){let h=n[f],u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(e){let f=0,h=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+f);f+=n[u].attributes.position.count}c.setIndex(h)}for(let f in r){let h=qf(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,h)}for(let f in o){let h=o[f][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let u=0;u<h;++u){let d=[];for(let x=0;x<o[f].length;++x)d.push(o[f][x][u]);let g=qf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(g)}}return c}function qf(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let f=n[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let o=new t(r),a=new Le(o,e,i),c=0;for(let l=0;l<n.length;++l){let f=n[l];if(f.isInterleavedBufferAttribute){let h=c/e;for(let u=0,d=f.count;u<d;u++)for(let g=0;g<e;g++){let x=f.getComponent(u,g);a.setComponent(u+h,g,x)}}else o.set(f.array,c);c+=f.count*e}return s!==void 0&&(a.gpuType=s),a}function Kf(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},l={},f=[],h=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let y=0,M=a.length;y<M;y++){let _=a[y],U=n.attributes[_];c[_]=new U.constructor(new U.array.constructor(U.count*U.itemSize),U.itemSize,U.normalized);let R=n.morphAttributes[_];R&&(l[_]||(l[_]=[]),R.forEach((I,D)=>{let T=new I.array.constructor(I.count*I.itemSize);l[_][D]=new I.constructor(T,I.itemSize,I.normalized)}))}let d=t*.5,g=Math.log10(1/t),x=Math.pow(10,g),m=d*x;for(let y=0;y<r;y++){let M=i?i.getX(y):y,_="";for(let U=0,R=a.length;U<R;U++){let I=a[U],D=n.getAttribute(I),T=D.itemSize;for(let S=0;S<T;S++)_+=`${~~(D[h[S]](M)*x+m)},`}if(_ in e)f.push(e[_]);else{for(let U=0,R=a.length;U<R;U++){let I=a[U],D=n.getAttribute(I),T=n.morphAttributes[I],S=D.itemSize,P=c[I],$=l[I];for(let W=0;W<S;W++){let J=h[W],rt=u[W];if(P[rt](o,D[J](M)),T)for(let k=0,ht=T.length;k<ht;k++)$[k][rt](o,T[k][J](M))}}e[_]=o,f.push(o),o++}}let p=n.clone();for(let y in n.attributes){let M=c[y];if(p.setAttribute(y,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),y in l)for(let _=0;_<l[y].length;_++){let U=l[y][_];p.morphAttributes[y][_]=new U.constructor(U.array.slice(0,o*U.itemSize),U.itemSize,U.normalized)}}return p.setIndex(f),p}var wo=11,ee=()=>(wo=wo*16807%2147483647)/2147483647,ue=n=>n[Math.floor(ee()*n.length)],X=Math.PI,Ls={body:new on({name:"body",vertexColors:!0,roughness:.82}),glass:new on({name:"glass",color:"#6fa3b8",roughness:.18,metalness:.15}),lit:new on({name:"lit",color:"#000",emissive:"#ffc873",emissiveIntensity:1,roughness:1}),lamps:new on({name:"lamps",color:"#fff3d6",emissive:"#ffd88a",emissiveIntensity:0,roughness:.5})},il={value:0},ah={value:0};Ls.body.onBeforeCompile=n=>{n.uniforms.night=il,n.uniforms.snow=ah,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying float vUp;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
#ifdef USE_INSTANCING
vUp = 0.;
#else
vUp = normalize(mat3(modelMatrix) * objectNormal).y;
#endif`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float night;
uniform float snow;
varying float vUp;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .87, .93), snow * smoothstep(.4, .58, vUp) * (1. - .55 * step(vColor.r * 2.5, vColor.g) * step(vColor.b * 1.7, vColor.g) * step(vColor.g, .22)) * step(.99, vColor.a) * (1. - step(.4, vColor.b) * step(vColor.r * 2., vColor.b)));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vColor.rgb * vec3(1., .8, .55) * (1. - vColor.a) * night;`)};var sl=new Set;var ch=n=>{ah.value=n},lh=n=>{il.value=n,Ls.lamps.emissiveIntensity=n*1.2,sl.forEach(t=>t.emissiveIntensity=.3+n*.5)},el='"Lilita One", Impact, sans-serif',fh=n=>{el=n};function nl(n,t,e,i,s,r){if(typeof Path2D>"u")return;n.save(),n.translate(e,i),n.scale(s,s);let o=new Path2D(t.d);t.line?(n.strokeStyle=r,n.lineWidth=1.2,n.lineCap="round",n.stroke(o)):(n.fillStyle=r,n.fill(o)),n.restore()}function hh(n,t,e){let i=document.createElement("canvas"),s=t>n;i.width=s?Math.max(48,Math.round(512*n/t)):512,i.height=s?512:Math.max(48,Math.round(512*t/n)),e(i.getContext("2d"),i.width,i.height);let r=new io(i);r.colorSpace=Ke,r.anisotropy=4;let o=new on({name:"sign",map:r,emissiveMap:r,emissive:"#ffffff",emissiveIntensity:.3+il.value*.5,roughness:.6});return sl.add(o),o}var uh=({text:n,w:t,h:e,bg:i,fg:s,logo:r})=>hh(t,e,(o,a,c)=>{let l=Math.min(a,c)*.05;if(o.fillStyle=i,o.fillRect(0,0,a,c),o.strokeStyle=s,o.lineWidth=l*.7,o.strokeRect(l,l,a-l*2,c-l*2),o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",e>t*1.6){let g=r?a*1.02:l*3;r&&nl(o,r,a/2,a*.56,a*.062,s);let x=n.length,m=Math.min((c-g-l*3)/x,a*1.1),p=g+(c-g-l*3-m*x)/2;o.font=`800 ${Math.min(m*.98,a*.72)}px ${el}`,[...n].forEach((y,M)=>o.fillText(y,a/2,p+m*(M+.54)));return}let f=r&&t>e*3?c*.95:0;f&&nl(o,r,c*.58,c/2,c*.062,s);let h=c*.62,u=()=>o.font=`800 ${h}px ${el}`,d=a-f-l*5;for(u();o.measureText(n).width>d&&h>8;)h*=.94,u();o.fillText(n,f+(a-f)/2,c*.54)}),Ne=class{constructor(){this.m=new ce,this.b=[],this.l=[],this.w=[],this.s=[],this.r=[]}at(t,e,i,s,r){let o=this.m;return this.m=o.clone().multiply(new ce().makeRotationY(s).setPosition(t,e,i)),r(this),this.m=o,this}raw(t,e,i=1){t.index&&(t=t.toNonIndexed()),t.deleteAttribute("uv"),t.computeBoundingBox();let s=new $t(e),r=t.attributes.position,o=t.boundingBox.min.y,a=t.boundingBox.max.y-o||1,c=new Uint8Array(r.count*4);for(let l=0;l<r.count;l++){let f=i+(1-i)*(r.getY(l)-o)/a;c.set([s.r*f*255,s.g*f*255,s.b*f*255,255],l*4)}return t.setAttribute("color",new Le(c,4,!0)),t.applyMatrix4(this.m),this.b.push(t),this}add(t,e,i,s,r,o){return t.translate(e,i,s),this.raw(t,r,o)}box(t,e,i,s,r,o,a){return this.add(new Ze(t,e,i),s,r+e/2,o,a,e>2?.8:1)}cyl(t,e,i,s,r,o,a,c=12){return this.add(new Ce(t,e,i,c),s,r+i/2,o,a,i>2?.85:1)}ball(t,e,i,s,r,o=1){return this.add(new Fi(t,o),e,i,s,r,.72)}dome(t,e,i,s,r){return this.add(new rr(t,18,8,0,X*2,0,X/2),e,i,s,r,.85)}taper(t,e,i,s,r,o,a,c,l){let f=new Ze(1,i,1),h=f.attributes.position;for(let u=0;u<h.count;u++){let d=h.getY(u)>0;h.setX(u,h.getX(u)*(d?s:t)),h.setZ(u,h.getZ(u)*(d?r:e))}return f.computeVertexNormals(),this.add(f,o,a+i/2,c,l,.88)}slab(t,e,i,s,r,o,a=0){let c=new Di(t.map(f=>new xt(...f))),l=new lo(c,{depth:e-a*2,bevelEnabled:!!a,bevelSize:a,bevelThickness:a,bevelSegments:1,curveSegments:10});return this.add(l,i,s,r-e/2+a,o)}gable(t,e,i,s,r,o,a){return this.at(s,r,o,0,c=>c.slab([[-t/2,0],[t/2,0],[0,i]],e,0,0,0,a))}lamp(t,e,i,s){let r=new Fi(t,1);return r.deleteAttribute("uv"),r.translate(e,i,s),r.applyMatrix4(this.m),this.l.push(r),this}pane(t,e,i,s,r){let o=new Li(s,r);return o.deleteAttribute("uv"),o.translate(t,e,i),o.applyMatrix4(this.m),this.w.push(o),this}win(t,e,i,s,r,o={}){let a=o.frame??"#f7f3ea",c=.13;return this.box(s+c*2,c,.16,t,e+r,i,a).box(c,r,.16,t-s/2-c/2,e,i,a).box(c,r,.16,t+s/2+c/2,e,i,a).box(s+c*4,.14,.32,t,e-.14,i+.06,a),o.bar!==0&&this.box(.07,r,.1,t,e,i,a),o.awn&&this.slab([[0,0],[.9,-.55],[.9,-.75],[0,-.2]],s+.5,0,0,0,o.awn,0).fixLast(t,e+r+.45,i),this.pane(t,e+r/2,i+.03,s,r)}lite(t,e,i,s,r,o="#f7f3ea"){return this.box(s+.3,r+.3,.1,t,e-.15,i-.02,o).pane(t,e+r/2,i+.06,s,r).box(.08,r,.08,t,e,i+.04,o)}arch(t,e,i,s,r,o="#f7f3ea"){let a=s/2;this.box(s+.4,r,.16,t,e,i-.02,o).add(new Ce(a+.2,a+.2,.16,16,1,!1,-X/2,X).rotateX(-X/2),t,e+r,i-.02,o).pane(t,e+r/2,i+.08,s,r);let c=new er(a,8,0,X);return c.deleteAttribute("uv"),c.translate(t,e+r,i+.08),c.applyMatrix4(this.m),this.w.push(c),this.box(.1,r+a,.1,t,e,i+.06,o).box(s,.1,.1,t,e+r-.05,i+.06,o)}glow(t,e,i,s,r,o){let a=new Ze(t,e,i).toNonIndexed();return a.deleteAttribute("uv"),a.translate(s,r+e/2,o),a.applyMatrix4(this.m),this.l.push(a),this}cone(t,e,i,s,r,o,a=16){return this.add(new Cn(t,e,a),i,s+e/2,r,o,.82)}finial(t,e,i,s=1){return this.cyl(.09*s,.16*s,1.1*s,t,e,i,"#e9b949",8).ball(.3*s,t,e+.8*s,i,"#e9b949",1).cone(.12*s,1*s,t,e+1*s,i,"#e9b949",8)}cypress(t,e,i=1,s=0){this.cyl(.14*i,.18*i,.6*i,t,s,e,"#6b4a30",6);let r=new Fi(1,2);return r.scale(.75*i,2.9*i,.75*i),this.add(r,t,s+3.2*i,e,"#2f6e4a",.7)}topiary(t,e,i=1,s=0){return this.box(1*i,.7*i,1*i,t,s,e,"#efe6d3").cyl(.06,.06,.6*i,t,s+.7*i,e,"#6b4a30",6).ball(.62*i,t,s+1.7*i,e,"#3f8a4d",2).ball(.4*i,t,s+2.6*i,e,"#4f9a4a",2)}hedge(t,e,i,s,r=0){return this.box(t,.8,e,i,r,s,"#3f8a4d").box(t-.12,.08,e-.12,i,r+.8,s,"#5fae52")}hip(t,e,i,s,r,o,a,c){return this.taper(t,e,i,t>e?s:.1,t>e?.1:s,r,o,a,c)}flag(t,e,i,s,r=4){return this.cyl(.06,.08,r,t,e,i,"#ffffff",6).box(1.7,.95,.05,t+.9,e+r-1.05,i,s).ball(.13,t,e+r,i,"#e9b949",1)}fixLast(t,e,i){let s=this.b[this.b.length-1],r=this.m.clone().invert();return s.applyMatrix4(r),s.rotateY(-X/2),s.translate(t,e,i),s.applyMatrix4(this.m),this}sides(t,e,i,s="senw"){return[["s",0,e,t],["e",X/2,t,e],["n",X,e,t],["w",-X/2,t,e]].forEach(([r,o,a,c])=>{s.includes(r)&&this.at(0,0,0,o,l=>i(l,a/2,c,r))}),this}grid(t,e,i,s,r,o={}){let a=o.ww??1.3,c=o.wh??1.6,l=o.gap??2.8;return this.sides(t,e,(f,h,u)=>{let d=Math.max(1,Math.floor((u-.8)/l));for(let g=0;g<s;g++)for(let x=0;x<d;x++)f.win((x-(d-1)/2)*l,i+g*r+(o.sill??.95),h+.02,a,c,o)},o.on)}roof(t,e,i,s,r="#8b8f90"){return this.box(t+.5,.35,e+.5,0,i,0,s).box(t,.1,e,0,i+.35,0,r).box(t+.5,.75,.35,0,i+.35,e/2+.08,s).box(t+.5,.75,.35,0,i+.35,-e/2-.08,s).box(.35,.75,e,t/2+.08,i+.35,0,s).box(.35,.75,e,-t/2-.08,i+.35,0,s)}ac(t,e,i){return this.box(1.9,1.1,1.4,t,e,i,"#c9cfd1").cyl(.5,.5,.1,t-.4,e+1.1,i,"#50585d").box(.5,.5,1.42,t+.6,e+.3,i,"#8b9498")}rail(t,e,i,s,r){this.box(t,.1,.1,e,i+1,s,r).box(t,.06,.06,e,i+.5,s,r);let o=Math.max(1,Math.round(t/1.4));for(let a=0;a<=o;a++)this.box(.08,1,.08,e-t/2+a*t/o,i,s,r);return this}door(t,e,i,s){return this.box(1.2,2.3,.14,t,e,i,"#f7f3ea").box(.95,2.15,.2,t,e,i+.02,s).ball(.07,t+.33,e+1.05,i+.16,"#e9b949",0)}store(t,e,i,s,r,o="#ffffff",a=2.3){this.box(t,.5,.3,e,i,s,"#4c4038").pane(e,i+.5+a/2,s+.06,t-.3,a);let c=Math.round(t/1.5);for(let f=0;f<=c;f++)this.box(.12,a,.2,e-t/2+.1+f*(t-.2)/c,i+.5,s,"#f7f3ea");let l=Math.round(t/.7);for(let f=0;f<l;f++)this.slab([[0,0],[1.5,-.7],[1.5,-.95],[0,-.2]],t/l,0,0,0,f%2?r:o).fixLast(e-t/2+(f+.5)*t/l,i+a+1.2,s);return this}tree(t,e,i=1,s=0){let r=ue(["#4f9a4a","#5fae52","#3f8a4d","#79b34a"]);return this.cyl(.16*i,.27*i,2.2*i,t,s,e,"#7a5636",7).ball(1.45*i,t,s+3*i,e,r,2).ball(1.05*i,t+.85*i,s+3.7*i,e-.2*i,r,2).ball(1*i,t-.7*i,s+3.9*i,e+.3*i,r,2).ball(.8*i,t+.1*i,s+4.7*i,e,r,2)}palm(t,e,i=1,s=0){for(let r=0;r<6;r++)this.cyl((.2-r*.012)*i,(.25-r*.012)*i,i,t+r*r*.025*i,s+r*i,e,r%2?"#b08a62":"#9d7850",8);for(let r=0;r<9;r++){let o=r*.698,a=new Se,c=[],l=5,f=h=>{let u=h/l;return[u*3.3*i,(.75*Math.sin(u*X*.55)-1.6*u*u)*i,.5*i*Math.sin(X*Math.min(1,u*.9+.1))]};for(let h=0;h<l;h++){let[u,d,g]=f(h),[x,m,p]=f(h+1);for(let y of[1,-1]){let M=[u,d+.12,0],_=[x,m+.12,0],U=[x,m-.1,p*y],R=[u,d-.1,g*y];c.push(...(y>0?[M,R,U,M,U,_]:[M,U,R,M,_,U]).flat(),...(y>0?[M,U,R,M,_,U]:[M,R,U,M,U,_]).flat())}}a.setAttribute("position",new ie(c,3)),a.computeVertexNormals(),a.rotateY(o),this.add(a,t+.7*i,s+6*i,e,r%2?"#3f9a56":"#58b566")}return this.ball(.22*i,t+.9*i,s+5.8*i,e+.2*i,"#6d4a2c",1).ball(.22*i,t+.5*i,s+5.8*i,e+.2*i,"#6d4a2c",1)}pine(t,e,i=1,s=0){this.cyl(.18*i,.26*i,1.2*i,t,s,e,"#6b4a30",7);for(let r=0;r<4;r++)this.add(new Cn((2.1-r*.42)*i,2.1*i,9),t,s+(2+r*1.25)*i,e,r%2?"#2f7350":"#286546",.7);return this}bush(t,e,i=.6,s=0,r){if(this.ball(i,t,s+i*.7,e,ue(["#4f9a4a","#5fae52","#3f8a4d"]),1),r)for(let o=0;o<5;o++)this.ball(.13,t+i*.8*Math.cos(o*1.3),s+i*(1+.3*Math.sin(o*2)),e+i*.8*Math.sin(o*1.3),r,0);return this}parasol(t,e,i,s=0){this.cyl(.06,.06,2.4,t,s,e,"#f7f3ea",6);for(let r=0;r<8;r++)this.add(new Cn(1.5,.7,3,1,!1,r*X/4,X/4),t,s+2.55,e,r%2?"#ffffff":i);return this}table(t,e,i=0,s="#d63d2a"){this.cyl(.6,.6,.08,t,i+.75,e,"#f7f3ea").cyl(.06,.2,.75,t,i,e,"#55606a",6);for(let r of[0,2.1,4.2])this.box(.45,.45,.45,t+Math.cos(r)*1.05,i,e+Math.sin(r)*1.05,s);return this}lounger(t,e,i=0){return this.box(.75,.3,1.3,t,i,e+.3,"#ffffff").slab([[0,0],[.75,.5],[.75,.35],[0,-.12]],.75,0,0,0,"#ffffff").spin(t,i+.3,e-.35)}spin(t,e,i){let s=this.b[this.b.length-1],r=this.m.clone().invert();return s.applyMatrix4(r),s.rotateY(X/2),s.translate(t,e,i),s.applyMatrix4(this.m),this}water(t,e,i,s,r){return this.box(t+1,.35,e+1,i,s,r,"#f3ead6").box(t,.06,e,i,s+.33,r,"#35bcd8").box(t*.8,.02,.08,i,s+.39,r-e*.18,"#8fe0ee").box(t*.55,.02,.08,i+t*.1,s+.39,r+e*.16,"#8fe0ee")}sign(t,e,i,s,r,o,a,c,l){return this.s.push([t,e,i,s,r,this.m.clone().multiply(new ce().makeTranslation(o,a,c)),l]),this}room(t,e,i,s,r,o,a=.8){return this.r.push([new ce().copy(this.m).invert(),t-s/2,t+s/2,e,e+r,i-o/2,i+o/2,a]),this}brand(t,...e){return this.sign(t,...e),this.s[this.s.length-1].kind="hotel",this}done(t){let e=new O,i=new O,s=.02;for(let[c,l,f,h,u,d,g,x]of this.r)for(let m of this.b){let p=m.attributes.position,y=m.attributes.normal,M=m.attributes.color;for(let _=0;_<p.count;_++)e.fromBufferAttribute(p,_).applyMatrix4(c),!(e.x<l-s||e.x>f+s||e.y<h-s||e.y>u+s||e.z<d-s||e.z>g+s)&&(i.fromBufferAttribute(y,_).transformDirection(c),!(e.x<l+s&&i.x<-.5||e.x>f-s&&i.x>.5||e.z<d+s&&i.z<-.5||e.z>g-s&&i.z>.5)&&M.setW(_,1-x))}let r=new He;r.name=t;let o=(c,l,f)=>{let h=new Ee(l,f);h.name=c,h.castShadow=c!=="lit"&&c!=="glass",h.receiveShadow=c!=="lit",r.add(h)},a=c=>(c.deleteAttribute("uv"),Kf(c,.001));if(o("body",a(zi(this.b.map(c=>c.index?c.toNonIndexed():c))),Ls.body),this.w.length){let c=this.w.map(d=>[ee(),d]).sort((d,g)=>d[0]-g[0]).map(d=>d[1]),l=zi(c);o("glass",l,Ls.glass);let f=l.clone(),h=f.attributes.position,u=f.attributes.normal;for(let d=0;d<h.count;d++)h.setXYZ(d,h.getX(d)+u.getX(d)*.03,h.getY(d),h.getZ(d)+u.getZ(d)*.03);o("lit",f,Ls.lit)}this.l.length&&o("lamps",a(zi(this.l)),Ls.lamps);for(let c of this.s){let[l,f,h,u,d,g,x]=c,m=uh({text:l,w:f,h,bg:u,fg:d}),p=new Li(f,h);if(x){let y=p.clone();y.rotateY(X),y.translate(0,0,-(x+.02)),p.copy(zi([p,y]))}p.applyMatrix4(g),o("sign",p,m),r.children[r.children.length-1].userData.sign={text:l,w:f,h,bg:u,fg:d,kind:c.kind||(l.includes(In)?"you":"")}}return r}},In="YOUR NAME",K="#d63d2a",zt="#1d8f94",Gi="#fbf0da",Xt="#e9a820",Ge="#24415c",Pn="#79bd58",Ln="#d8d0c1",ki="#565b62",xe=(n,t=Ln)=>n.box(42,.15,32,0,0,0,t),$1=(n,t,e,i,s="#fff")=>{for(let r=0;r<=t;r++)n.box(.12,.03,4.6,e+r*2.8,.15,i,s)};function jf(n,t){let e=t?Gi:"#b9a88b",i=t?zt:"#7d6c58",s=t?K:"#6f5b48",r=t?"#1a7d82":"#6d5f50",o=t?"#ffffff":"#cfc4ae";xe(n,ki);let a=(l,f)=>{n.box(l,6.4,7,0,.15,0,e).box(l+.02,.5,7.04,0,.15,0,i).slab([[-4.2,0],[6,0],[6,.45],[-3.9,1.7],[-4.2,1.7]],l+1.4,0,0,0,r).fixLast(0,6.55,0);for(let h=1;h<l/1.6;h++)n.slab([[-4.1,1.7],[-3.9,1.7],[6.02,.45],[6.02,.57],[-3.9,1.84],[-4.1,1.84]],.12,0,0,0,t?"#23959b":"#7b6c5b").fixLast(-l/2-.7+h*1.6,6.55,0);n.box(l+1.4,.5,.15,0,6.5,6.05,i).box(l,.25,2.2,0,3.35,4.6,"#d9d2c5"),n.rail(l,0,3.6,5.55,i);for(let h=0;h<=f;h++)n.box(.22,6.4,.22,-l/2+.2+h*(l-.4)/f,.15,5.6,i);for(let h of[.15,3.6])for(let u=0;u<f;u++){let d=-l/2+(u+.5)*l/f;n.door(d-.95,h,3.55,s).win(d+.75,h+.95,3.52,1.4,1.2,{frame:o}).box(1,.45,.4,d+.75,h+.25,3.65,"#c3c8c8").lamp(.11,d-.1,h+2.3,3.72)}for(let h=0;h<f;h++)n.at(-l/2+(h+.5)*l/f,0,0,X,u=>u.win(0,1.4,3.52,.9,.8,{frame:o,bar:0}).win(0,4.8,3.52,.9,.8,{frame:o,bar:0}))};n.at(2,0,-10.5,0,()=>a(31,9)),n.at(-15.5,0,0,X/2,()=>a(26,7));for(let l=0;l<9;l++)n.box(1.6,.22,.4,17.4-.02*l,.2+l*.39,-4.2+l*0-l*.42,"#cfc8ba");n.box(1.7,1.9,.8,-7.3,.15,5.2,t?"#2c5d8f":"#5b6d7c").box(1.3,1,.06,-7.3,.9,5.63,"#dcebf2"),$1(n,7,-5,-2.4);let c=t?K:"#6f665b";if(n.box(.5,9.6,.5,12.6,.15,12.5,c).box(.5,9.6,.5,18.4,.15,12.5,c).box(9.4,3.8,.5,15.5,7.5,12.5,t?Xt:"#8a7c66").box(7,1.6,.4,15.5,5.6,12.5,t?zt:"#5c5346"),n.brand("STARLITE",8.6,3,t?K:"#8b7d68",t?"#fff3cf":"#ddd2b8",15.5,9.4,12.77,.54).sign(t?"POOL OPEN":"VACANCY",6.4,1.2,t?zt:"#5c5346","#fff3cf",15.5,6.4,12.72,.44),n.slab([[-1,0],[0,1.6],[1,0],[.4,0],[.4,-1.4],[-.4,-1.4],[-.4,0]].map(([l,f])=>[l,-f]),.4,15.5,13.2,12.5,t?Xt:"#8a7c66"),t){for(let l=0;l<13;l++)n.lamp(.16,11.1+l*.733,11.3,12.8).lamp(.16,11.1+l*.733,7.5,12.8);n.box(14,.12,9.5,4.5,.15,9,"#eaddc2").water(8.5,4.4,4.5,.25,8.4);for(let l of[.8,2.4,6.6,8.2])n.lounger(l,12.5,.27);n.parasol(-.8,11.6,K,.27).parasol(4.5,12.4,zt,.27).parasol(10.2,6.2,K,.27),n.at(4.5,0,14,0,l=>l.rail(14,0,.15,0,"#ffffff")),n.palm(-4.5,13,1,.1).palm(12,4.5,.85,.1).palm(19.4,6,.95,.1);for(let l=0;l<6;l++)n.bush(-19.3+l*1.5,14.6,.6,.15,ue(["#e4586a","#f0b429","#ffffff"]))}else{for(let l=0;l<9;l++)n.cyl(.6+ee(),.6+ee(),.02,ee()*24-6,.15,1+ee()*12,"#474c52",9);n.box(3,1.7,1.8,19,.15,0,"#4d6b52").box(3.1,.2,1.9,19,1.85,0,"#3b5440");for(let l=0;l<5;l++)n.ball(.3+ee()*.3,-18+l*1.7,.4,14.4,"#a3a05c",0);n.box(2,1.4,.1,6.9,.15,9,"#a98560").box(1.4,.5,.8,8.5,.15,9.6,"#a98560")}}function q1(n){xe(n,Pn),n.box(8,.06,14,0,.15,9,Ln).box(42,.06,3,0,.15,14.3,Ln),n.box(30,13.4,13,0,.15,-3,"#a9573d").box(30.2,.9,13.2,0,.15,-3,"#d9cfbc");for(let e of[3.7,13.1])n.box(30.5,.4,13.5,0,e,-3,"#f3ead6");n.at(0,0,-3,0,e=>e.grid(30,13,4,3,3.05,{gap:3.6,ww:1.4,wh:1.7,on:"enw"}).grid(30,13,.6,1,3,{gap:3.6,ww:1.5,wh:1.8,on:"enw"}));for(let e of[-11.5,-5.8,5.8,11.5]){n.slab([[1.9,.2],[-1.9,.2],[-1.3,-1.3],[1.3,-1.3]],12.6,0,0,0,"#f3ead6");let i=n.b.pop();i.rotateX(-X/2),i.translate(e,6.8,3.5),n.b.push(i),i.applyMatrix4(n.m);for(let s=0;s<4;s++)n.win(e,.9+s*3.15,4.84,1.9,1.9,{awn:s?0:"#2f5d46"}).box(3.9,.18,1.5,e,.3+s*3.15,4.2,"#c9b897")}for(let e=1;e<4;e++)n.win(-1.7,1+e*3.1,3.52,1.1,1.7).win(1.7,1+e*3.1,3.52,1.1,1.7);n.taper(31,14,3.6,25,8,0,13.5,-3,"#4a5861").box(25.4,.3,8.4,0,17.1,-3,"#f3ead6");for(let e of[-11.5,-5.8,0,5.8,11.5])n.box(2,2.2,3,e,13.9,1.6,"#f3ead6").gable(2.6,3.4,1,e,16.1,1.7,"#4a5861").win(e,14.2,3.12,1.1,1.4);for(let e of[-13,13])n.box(1.5,5,1.5,e,14,-5,"#8f4731").box(1.8,.3,1.8,e,19,-5,"#d9cfbc");n.door(-.55,.75,3.6,"#2f5d46").door(.55,.75,3.6,"#2f5d46").box(5,.3,3.4,0,.15,5,"#cfc6b4").box(6,.3,.8,0,.15,7,"#cfc6b4").box(5,.45,3.6,0,3.7,5.2,"#f3ead6");for(let e of[-2.2,2.2])n.cyl(.17,.2,3.3,e,.45,6.6,"#ffffff").lamp(.2,e,3,6.95).bush(e*1.7,7,.7,.15,"#e4586a");n.brand("THE LINDEN",4.6,.9,"#2f5d46","#fff3cf",0,4.65,7.04,.1),n.tree(-17,9,1.1,.15).tree(17,9,1,.15).tree(18,-6,1.2,.15).tree(-18.5,-4,1,.15);for(let e=0;e<5;e++)n.bush(-14+e*1.7,11.5,.55,.15,"#ffffff").bush(7+e*1.7,11.5,.55,.15,"#ffffff")}function K1(n){xe(n);let t=26,e=13,i=15,s=3.1,r=5.4;n.box(35,5,20,0,.15,-4,"#e9e4d8"),n.at(0,0,-4,0,o=>o.roof(35,20,5.1,"#c96a35","#a9c08a")),n.at(0,0,-5,0,o=>{o.box(t,i*s,e,-2,r,0,"#dfe3e0").box(4.5,i*s+9,e+1.4,t/2+.2,r,0,"#c96a35").glow(.2,i*s+7,.2,t/2+2.3,r+1,e/2+.8).box(30,.5,15,-1,r+i*s+6.5,0,"#ffffff").glow(29.6,.12,14.6,-1,r+i*s+6.36,0).box(.5,6.6,.5,-15,r+i*s,6.8,"#ffffff");for(let a=0;a<8;a++)for(let c=0;c<3;c++)o.box(2.7,.16,3.4,-12.6+a*3.1,r+i*s+7,-4.4+c*4.2,"#2a4d78");o.box(.5,6.6,.5,-15,r+i*s,-6.8,"#ffffff").box(27,3.4,13.6,-2,r+7*s-.1,0,"#2d4a5c").glow(27.1,.12,13.7,-2,r+7*s-.1,0),o.at(-2,0,0,0,a=>{for(let c=0;c<=i;c++)a.box(t+.5,.3,e+.5,0,r+c*s-.1,0,"#ffffff");for(let c of[e/2,-e/2])for(let l=0;l<=9;l++)a.box(.3,i*s,.5,-t/2+l*t/9,r,c,"#ffffff");a.grid(t,e,r,i,s,{gap:t/9,ww:2.3,wh:2,sill:.6,frame:"#7f8f96",on:"snw"}),a.at(0,0,0,0,c=>c.roof(t,e,r+i*s,"#ffffff")),a.ac(-8,r+i*s+.45,-2).ac(-4.5,r+i*s+.45,-2).box(6,2.6,5,4,r+i*s+.4,-2,"#cdd3d1")}),o.at(t/2+.2,0,0,X/2,a=>{for(let c=0;c<i;c++)a.win(0,r+c*s+.7,2.27,1.6,1.8,{frame:"#f3d9c4"})})});for(let o=0;o<9;o++)o!==4&&n.pane(-15+o*3.75,2.6,6.06,3.2,3.6).box(.3,4.6,.5,-16.9+o*3.75,.15,6.1,"#c96a35");n.pane(0,1.7,6.08,3,2.9).box(.12,2.9,.2,0,.25,6.1,"#ffffff").box(3.6,.3,.4,0,3.15,6.1,"#c96a35"),n.box(12,.5,7.4,0,4.2,9.6,"#ffffff").box(12.2,.2,7.6,0,4.7,9.6,"#c96a35");for(let o of[-5,5])n.cyl(.25,.25,4,o,.15,12.4,"#f7f3ea");for(let o=0;o<5;o++)n.lamp(.14,-4+o*2,4.12,11.5);n.box(5,.05,7,0,.15,9.5,"#7c3a2a"),n.brand("HARBOR LIGHT",14,2.4,"#c96a35","#ffffff",-2,r+i*s+2.6,1.9,.3),n.box(14,2.4,.2,-2,r+i*s+1.4,1.75,"#8f4a22").box(.2,1.4,.2,-7,r+i*s+.3,1.6,"#555").box(.2,1.4,.2,3,r+i*s+.3,1.6,"#555");for(let o of[-18,-13.5,-9,9,13.5,18])n.box(2.4,.6,2.4,o,.15,12.8,"#c9c1b0").tree(o,12.8,.75,.6)}function j1(n){xe(n,"#eadfc6");let t=18,e=3,i=30,s=9,r=.165;for(let o=0;o<s;o++){let a=(o-(s-1)/2)*r;n.at(Math.sin(a)*i,.15,-22+Math.cos(a)*i*.55+0,a*.55,c=>{let l=Math.abs(o-4)===4,f=t*e+4.6-(Math.abs(o-4)>2?(Math.abs(o-4)-2)*3:0),h=Math.round((f-4.6)/e),u=5.05;c.box(u,f,8,0,0,-5,"#ffffff").pane(0,2.3,-.94,u-.5,3.4).box(u+.1,.5,9.6,0,4.1,-4.4,zt);for(let d=0;d<h;d++){let g=4.6+d*e;c.box(u+.06,.24,2,0,g,-.2,"#f1e6cf").box(.14,e,1.7,-u/2+.1,g,-.2,"#ffffff").box(u-.3,.85,.06,0,g+.24,.72,"#8fd0d6").box(u,.1,.12,0,g+1.08,.72,"#ffffff").pane(.2,g+1.45,-.95,3.4,2.1).box(.08,2.1,.06,.2,g+.4,-.93,"#ffffff"),c.at(0,0,-5,X,x=>x.win(0,g+1,4.02,1.6,1.4)),l&&c.at(0,0,-5,Math.sign(a)*X/2,x=>x.win(0,g+.9,u/2+.02,1.6,1.6))}c.glow(u,.12,.12,0,f-.1,1.12).glow(u,.1,.1,0,4.05,.45).box(u+.1,.7,10.4,0,f,-4.1,zt).box(u-.4,.1,8,0,f+.7,-4.6,"#d8cfbb")})}n.at(0,t*e+5.4,-11,0,o=>o.box(13,3,6,0,0,0,Gi).box(15,.4,8,0,3,0,K).box(16,3.4,.3,0,3.8,2,"#8f2a1d").brand("STARLITE",15.6,3.1,K,"#fff3cf",0,5.5,2.17).pane(0,1.5,3.05,11,2.2)),n.box(9,.4,6,0,4.2,0,K).box(9.2,.15,6.2,0,4.6,0,Xt);for(let o of[-4,4])n.cyl(.2,.2,4.1,o,.15,2.5,"#ffffff");for(let o of[-7.5,7.5])n.box(.3,3,.3,o,t*e+5.4,-7.5,"#ffffff");n.glow(9.3,.12,6.3,0,4.1,0);for(let o=-4;o<=4;o++)n.at(o*1.05,4.7,2.8,0,a=>a.box(.7,3.4-Math.abs(o)*.5,.3,0,0,0,o%2?Xt:Gi));n.water(13,5.5,-11,.15,7.5).cyl(3.6,3.6,.35,6,.15,8,"#f3ead6",26).cyl(3.1,3.1,.06,6,.49,8,"#35bcd8",26).cyl(1,1.2,.4,6,.4,8,"#f3ead6",14);for(let o=0;o<6;o++)n.lounger(-17+o*2.2,12.7,.15);for(let o of[-15.9,-11.5,-7.1])n.parasol(o,13.6,ue([K,zt]),.15);n.at(14.5,.15,9,0,o=>{o.cyl(2.6,2.6,1.1,0,0,0,"#a98560",14).cyl(2.8,2.8,.12,0,1.1,0,"#f3ead6",14);for(let a=0;a<5;a++)o.cyl(.09,.09,2.8,2.4*Math.cos(a*1.257),0,2.4*Math.sin(a*1.257),"#7a5636",6);o.add(new Cn(3.6,1.9,12),0,3.6,0,"#c9a45c",.7),o.lamp(.2,0,2.6,0)});for(let[o,a,c]of[[-19.5,5,1.05],[-19.5,12,.9],[-2,13,1],[1.5,4.8,.8],[10.5,13.5,.9],[19,13,1.05],[19.5,4,.9]])n.palm(o,a,c,.15);for(let o=0;o<9;o++)n.bush(-18+o*1.6,3.6,.55,.15,ue(["#e4586a","#f0b429"]))}function Q1(n){xe(n);let t="#ecd9b2",e="#fff7e6",i="#4f9187",s="#e9b949",r=(o,a,c,l,f)=>n.at(o,0,a,0,h=>{let u=f*3.4+1.6;h.box(c,u,l,0,.15,0,t).box(c+.4,1.7,l+.4,0,.15,0,"#cdb88d").box(c+.6,.4,l+.6,0,4.9,0,e).box(c+.5,.3,l+.5,0,u-3.6,0,e).box(c+1.1,.6,l+1.1,0,u,0,e),h.grid(c,l,1.7,f,3.4,{gap:2.7,ww:1.15,wh:2,sill:.8,frame:e}),h.sides(c,l,(d,g,x)=>{let m=Math.round(x*1.2);for(let p=0;p<m;p++)d.box(.32,.35,.35,-x/2+(p+.5)*x/m,u-.35,g+.32,e);for(let p of[-x/2+.3,x/2-.3])for(let y=0;y<f*2;y++)d.box(y%2?.7:1.1,.9,.1,p,1.9+y*1.7,g+.03,e)},"se"),h.taper(c+.8,l+.8,4.2,c-2.8,l-2.8,0,u+.6,0,i).box(c-2.4,.3,l-2.4,0,u+4.8,0,e).glow(c-1.4,.12,.12,0,u+.62,l/2+.5),h.sides(c-2.6,l-2.6,(d,g,x)=>d.rail(x,0,u+5,g,s),"se"),h.sides(c,l,(d,g,x)=>{let m=Math.max(1,Math.floor(x/3.4));for(let p=0;p<m;p++){let y=(p-(m-1)/2)*3.4;d.box(1.6,2.2,1.8,y,u+.7,g-.8,e).arch(y,u+1,g+.12,.9,1.1,e).add(new Ce(.95,.95,2,12,1,!1,-X/2,X).rotateX(-X/2),y,u+2.75,g-.75,i)}},"se")});r(0,-9,38,11.5,9),r(-14,1,9.5,12,7),r(14,1,9.5,12,7);for(let o of[-18.6,18.6,-9.4,9.4])n.at(o,0,6.8,0,a=>{a.cyl(1.9,1.9,28.5,0,.15,0,t,16).cyl(2.1,2.1,1.7,0,.15,0,"#cdb88d",16).cyl(2.2,2.2,.5,0,28.5,0,e,16).cyl(2.05,2.05,.3,0,4.9,0,e,16).cone(2.45,5.6,0,28.5+.5,0,i).finial(0,28.5+5.9,0,1.1);for(let l=0;l<8;l++)for(let f of[0,X/2])a.at(0,0,0,f,h=>h.win(0,2.5+l*3.3,1.88,.9,1.9,{frame:e,bar:0}))});n.at(0,0,-5.5,0,o=>{o.box(12,37,9,0,.15,0,t).box(13,.7,10,0,37,0,e).box(12.8,.5,9.8,0,31,0,e);for(let c of[-5.6,-2,2,5.6])o.cyl(.38,.42,24,c,6,4.8,e,10).box(1.1,.5,1,c,30,4.8,e);for(let c=1;c<9;c++)for(let l of[-3.8,0,3.8])o.win(l,c*3.3+1.9,4.54,1.4,2,{frame:e});for(let c of[-3.8,0,3.8])o.arch(c,37-4.8,4.56,1.8,2.2,e);o.at(0,0,0,X/2,c=>{for(let l of[-2.2,2.2])c.arch(l,37-4.8,6.06,1.8,2.2,e);c.win(0,34,6.02,.1,.1,{bar:0})});for(let c of[-5.7,5.7])for(let l of[-4.2,4.2])o.finial(c,37+.7,l,1.3);o.cyl(4.6,4.9,3.6,0,37+.7,0,e,20);for(let c=0;c<14;c++){let l=c*X/7;o.cyl(.24,.24,3.2,5*Math.cos(l),37+.7,5*Math.sin(l),t,8),o.at(0,0,0,l,f=>f.pane(0,37+2.4,4.96,.9,2))}o.cyl(5.4,5.4,.4,0,41,0,e,24).glow(.1,.1,.1,0,41,0).dome(5.1,0,37+4.4,0,i);for(let c=0;c<8;c++)o.at(0,37+4.4,0,c*X/4,l=>l.add(new dn(5.12,.1,5,12,X/2),0,0,0,s));o.cyl(1,1.2,2.2,0,37+9.3,0,e).dome(1.15,0,37+11.5,0,s).cyl(.06,.06,4.5,0,37+12.4,0,"#ffffff",6).box(2.6,1.4,.06,1.35,37+15.3,0,K)}),n.box(18,.5,5.4,0,.15,2.4,e).box(16,.35,6.6,0,.15,2.6,"#e2d6bd");for(let o=0;o<4;o++)n.box(9+o*.9,.28,.7,0,.15,5.4+o*.6,"#efe6d3").box(9+o*.3,.28*(3-o),.7,0,.15,5.4+o*.6,"#e2d6bd");for(let o of[-7,-4.6,-2.3,2.3,4.6,7])n.cyl(.4,.47,5.6,o,.6,4.4,e,14).box(1.1,.35,1.1,o,6.1,4.4,e).box(1.1,.3,1.1,o,.6,4.4,e);n.box(16.6,1.1,6,0,6.4,1.9,e).slab([[-8.6,0],[8.6,0],[0,2.7]],6.2,0,7.5,1.9,"#e2d6bd").ball(.7,0,8.6,5.1,s,1);for(let o of[-4.4,0,4.4])n.arch(o,.7,-.9,2.4,3,s);n.lamp(.4,0,5.4,3.2).lamp(.25,-3.4,5.4,3.2).lamp(.25,3.4,5.4,3.2);for(let o of[-8.6,0,8.6])n.finial(o,o?7.5:10.1,4.6,1);n.brand("PALM COURT",9,.95,"#4a2338","#f3d58c",0,6.95,4.93).box(3.6,.05,8.6,0,.16,11.4,"#8c2f3c");for(let o of[-12,12]){n.box(15,.08,5.6,o,.15,12,Pn).hedge(15,.5,o,9.4,.2).hedge(15,.5,o,14.7,.2).cyl(2.1,2.3,.6,o,.2,12,e,20).cyl(1.8,1.8,.05,o,.76,12,"#4fb9d3",20).cyl(.2,.35,1.3,o,.7,12,e).cyl(.9,.2,.35,o,1.9,12,e,14).finial(o,2.2,12,.7);for(let a of[-5,5])n.topiary(o+a,12,1,.2);for(let a=0;a<4;a++)n.bush(o-3.6+a*.5,10.6+a%2*.7,.35,.2,"#e4586a").bush(o+2.2+a*.5,12.9+a%2*.5,.35,.2,"#ffffff")}for(let o of[9.5,14.5])for(let a of[-2.9,2.9])n.cyl(.1,.18,3,a,.15,o,"#2c363d",8).lamp(.32,a,3.4,o)}function tg(n){xe(n,Pn);let t="#a4553f",e="#f7efdd",i="#4d5a66",s="#e6dcc4";n.cyl(9,9,.06,0,.15,9,s,30).box(7,.06,8,0,.15,12,s);let r=(o,a,c,l,f,h)=>n.at(o,0,a,0,u=>{let d=f*3.6+1.2;u.box(c,d,l,0,.15,0,t).box(c+.3,1.2,l+.3,0,.15,0,"#d9cfbc").box(c+.4,.3,l+.4,0,4.7,0,e).box(c+1.2,.6,l+1.2,0,d,0,e),u.grid(c,l,1.3,f,3.6,{gap:3.1,ww:1.4,wh:2.1,sill:.75,frame:e}),u.sides(c,l,(g,x,m)=>{for(let p of[-1,1])for(let y=0;y<f*2;y++)g.box(y%2?.8:1.2,1.1,.12,p*(m/2-.5),1.5+y*1.75,x+.03,e)},"se"),u.hip(c+1.2,l+1.2,5,h,0,d+.6,0,i),u.sides(c,l,(g,x,m)=>{let p=Math.floor(m/5);for(let y=0;y<p;y++){let M=(y-(p-1)/2)*5;g.box(1.7,1.8,2.2,M,d+.8,x-1.5,e).gable(2.3,2.6,1,M,d+2.6,x-1.5,i).win(M,d+1.1,x-.37,1,1.2,{frame:e})}},"se")});r(0,-7,27,11,3,15),r(-14.5,-3.5,9,15,3,6),r(14.5,-3.5,9,15,3,6);for(let[o,a]of[[-11,-9],[-6,-10.5],[6,-10.5],[11,-9],[-14.5,-7],[14.5,-7]])n.box(2.2,6.6,1.3,o,12.6,a,"#8f4633").box(2.5,.35,1.6,o,19.2,a,e).cyl(.25,.3,.8,o-.5,19.5,a,"#c98a5e",8).cyl(.25,.3,.8,o+.5,19.5,a,"#c98a5e",8);n.box(11,1,4,0,.15,.3,e);for(let o=0;o<3;o++)n.box(10,.3*(3-o),.6,0,.15,2.5+o*.55,"#e2d6bd");for(let o of[-4.4,-1.6,1.6,4.4])n.cyl(.42,.5,8.2,o,1.1,1.6,"#ffffff",14).box(1.2,.35,1.2,o,9.3,1.6,"#ffffff");n.box(11,1.1,4,0,9.6,.3,"#ffffff").slab([[-5.9,0],[5.9,0],[0,2.8]],4.4,0,10.7,.3,"#ffffff").cyl(.8,.8,.1,0,11.6,2.5,"#ffffff"),n.arch(0,1.2,-1.42,2,2.6,"#2f5d46").lamp(.35,0,8.4,1),n.brand("FOXGLOVE",7.5,.8,"#2f4a3c","#f3d58c",0,10.15,2.33);for(let o=0;o<26;o++)n.ball(.45+ee()*.35,-18.6+ee()*2.4,.8+o*.32,4.05,ue(["#3f7a45","#4f9a4a","#5f8f4a"]),1);n.cyl(3,3.2,.7,0,.2,9.4,e,24).cyl(2.6,2.6,.06,0,.85,9.4,"#4fb9d3",24).cyl(.3,.5,1.6,0,.8,9.4,e).cyl(1.3,.3,.4,0,2.3,9.4,e,16).finial(0,2.7,9.4);for(let o of[-1,1]){n.hedge(9,.8,o*15.5,14.5,.15).hedge(.8,7,o*11,11,.15).hedge(6,.6,o*15.5,9.2,.15);for(let a of[7,12])n.topiary(o*9.5,a,.9,.15);for(let a=0;a<6;a++)n.bush(o*(13+a),11.8,.45,.15,ue(["#e4586a","#ffffff","#f0b429"]));n.tree(o*19.3,7,1,.15)}n.at(-6.4,.2,9.6,-X/2,o=>We(o,"#1f3a34"))}function eg(n){xe(n,Pn);let t="#e9e2d2",e="#ffffff",i="#625c66";n.box(18,.06,9,0,.15,11.5,"#e6dcc4");let s=(o,a,c,l,f=7)=>n.at(o,0,a,0,h=>{h.cyl(c,c,l,0,.15,0,t,18).cyl(c+.35,c,.9,0,l-.7,0,e,18).cone(c+.7,f,0,l+.2,0,i,18).finial(0,l+f-.1,0,1.2);for(let u=0;u<Math.floor(l/3.6);u++)for(let d of[0,X/2])h.at(0,0,0,d,g=>g.arch(0,1.4+u*3.6,c+.01,.9,1.4,e))}),r=(o,a,c,l,f,h)=>n.at(o,0,a,0,u=>{let d=f*3.6+.6;u.box(c,d,l,0,.15,0,t).box(c+.3,1,l+.3,0,.15,0,"#c9c0ac").box(c+.9,.5,l+.9,0,d,0,e).hip(c+.9,l+.9,h,c*.5,0,d+.5,0,i),u.sides(c,l,(g,x,m)=>{let p=Math.floor(m/2.9);for(let y=0;y<p;y++)for(let M=0;M<f;M++)g.arch((y-(p-1)/2)*2.9,1.4+M*3.6,x+.02,1.2,1.5,e);for(let y=1;y<p;y+=2)g.box(1.7,2.6,2,(y-(p-1)/2)*2.9,d+.5,x-.9,t).cone(1.5,2.6,(y-(p-1)/2)*2.9,d+3.1,x-.9,i,4).arch((y-(p-1)/2)*2.9,d+.9,x+.12,.8,1,e)},"senw")});r(0,-8,32,11,5,8),r(0,-4.5,11,13,6,9),s(-16.5,-2.5,3,24,9),s(16.5,-2.5,3,24,9),s(-5.7,2.2,1.7,26,7),s(5.7,2.2,1.7,26,7),s(16.5,-13,2.4,28,8),s(-16.5,-13,2.4,28,8),s(0,-11,3,37,11),n.arch(0,.8,2.06,2.6,3,"#7a5230").box(8,.5,3.4,0,.15,3.6,e).box(7,.25,1,0,.15,5.7,"#e2d6bd").brand("SWAN HOUSE",5,.7,"#2a3c58","#f3d58c",0,5.7,2.2);for(let o of[-3.4,3.4])n.lamp(.28,o,3.4,2.7);n.flag(0,48,-11,"#2c5d8f",4);for(let o of[-1,1]){n.box(10,.3,6,o*15,.15,10.8,"#efe6d3").box(9.2,.05,5.2,o*15,.43,10.8,"#4fb9d3"),n.hedge(11,.6,o*15,15,.15).hedge(11,.6,o*15,6.9,.15),n.cypress(o*8.8,7,.9,.15).cypress(o*8.8,14.5,.9,.15).cypress(o*20.2,3,1,.15);for(let a=0;a<5;a++)n.bush(o*(4.5+a*.75),6.8,.4,.15,"#a86bc8")}n.cyl(1.4,1.6,.5,0,.2,11,e,18).ball(1,0,1.6,11,"#e4586a",1)}function ng(n){xe(n,"#e4e6e4");let t=23,e=3,i=t*e+8,s="#f4f7f7";n.box(38,7,18,0,.15,-5,"#2d4a5c");for(let o=0;o<12;o++)n.pane(-17.2+o*3.13,3.6,4.06,2.8,5.8);n.box(40,.7,20,0,7.1,-5,s).box(38.6,.1,18.6,0,7.8,-5,"#8cc66b").glow(40.1,.14,.1,0,7.05,5.02);for(let o of[-1,1])n.at(o*11.5,0,-5,0,a=>{a.box(12,i-7,12,0,7.8,0,"#4b7c98"),a.sides(12,12,(c,l,f)=>{for(let h=0;h<t;h++){let u=7.9+h*e,d=Math.sin(h*.55+(o>0?1.6:0))*.8;c.box(f+1.2,.28,1.5+d,0,u,l+.1,s);for(let g=0;g<5;g++)c.pane((g-2)*f/5,u+1.65,l+.05,f/5-.16,2.5)}});for(let[c,l]of[[-6,6],[6,6],[6,-6]])a.box(.6,i-7,.6,c,7.8,l,s)});n.at(0,i+.8,-5,0,o=>{o.box(41,2.2,13.5,0,0,0,s).box(41.6,.3,14.1,0,2.2,0,"#c89a62").glow(41.2,.16,13.7,0,-.12,0).box(24,.5,4,-3,2.5,3.8,"#f3ead6").box(23,.06,3.2,-3,2.96,4,"#35bcd8").box(8,3.2,6,14,2.5,-2.4,"#2d4a5c").box(10,.4,8,14,5.7,-2,s).pane(14,4.1,.64,7,2.6),o.sides(41,13.5,(a,c,l)=>a.box(l,.9,.06,0,2.5,c-.1,"#a9d9e0"),"se");for(let a=0;a<6;a++)o.palm(-18+a*4.6,-2.8,.6,2.5);for(let a=0;a<7;a++)o.lounger(-13+a*3.2,.6,2.5);for(let a of[-11.4,-5,1.4])o.parasol(a,.2,"#2d4a5c",2.5)});for(let o of[27,47])n.box(12,3,5,0,o,-5,"#9cc7d8").box(12,.3,5.6,0,o-.3,-5,s).box(12,.3,5.6,0,o+3,-5,s).pane(0,o+1.5,-2.46,11.6,2.5);n.at(17.6,0,0,X/2,o=>0),n.brand("QUILL",7,2.4,"#1c3140","#ffffff",11.5,i-2.2,2.5),n.slab([[-9,0],[9,0],[7,.5],[-7,.5]],8,0,4.4,9,s).glow(13,.08,6,0,4.32,9).cyl(.3,.3,4.3,-6,.15,11.5,s).cyl(.3,.3,4.3,6,.15,11.5,s);for(let o of[-1,1]){n.box(10,.3,5,o*14.5,.15,11,"#c5ccca").box(9.6,.05,4.6,o*14.5,.43,11,"#4fb4cc");for(let a=0;a<4;a++)n.cyl(.07,.12,1.4,o*(11.5+a*2),.45,11,"#d6f2f7",6);for(let a of[10.5,14.5,18.5])n.tree(o*a,14.9,.65,.15)}}function ig(n){xe(n,"#dfe2df");let t="#ffffff",e="#b27a45";n.box(24,5,15,0,.15,-5,"#33424b");for(let s=0;s<8;s++)n.pane(-10.4+s*2.97,2.7,2.56,2.7,4.2);n.at(0,0,-5,X/2,s=>{for(let r=0;r<5;r++)s.pane(-5.8+r*2.9,2.7,12.05,2.6,4.2)}),[[-2,-5,32,17,2],[3,-6.5,27,15,3],[-4,-5,25,16,2],[2,-6.5,26,14,3],[-2,-6,19,13,2]].reduce((s,[r,o,a,c,l],f)=>{let h=l*3.4+.9;return n.at(r,0,o,0,u=>{u.box(a,.5,c,0,s,0,t).box(a,.5,c,0,s+h-.5,0,t).box(.5,h,c,-a/2+.25,s,0,t).box(.5,h,c,a/2-.25,s,0,t).box(a-1,h-1,c-2.6,0,s+.5,0,f%2?e:"#d9dedd").glow(a-1,.1,.1,0,s+h-.62,c/2-.3);for(let d=0;d<l;d++){let g=Math.floor((a-1.4)/3.3),x=s+.5+d*3.4;d&&u.box(a-1,.25,c-.4,0,x,0,t);for(let[m,p]of[[0,1],[X,1]])u.at(0,0,0,m,y=>{for(let M=0;M<g;M++){let _=(M-(g-1)/2)*3.3;y.pane(_,x+1.6,c/2-1.24,2.7,2.6).box(.12,3,1.1,_+1.65,x,c/2-.7,e)}y.box(a-1,.8,.05,0,x+.25,c/2-.15,"#a9d9e0")});u.sides(a,c,(m,p,y)=>{for(let M of[-y/4,y/4])m.box(3.2,2.2,.1,M,x+.6,p,e).pane(M,x+1.7,p+.07,2.9,1.9)},"ew")}for(let d=0;d<7;d++)u.bush(-a/2+1.4+d*.8,c/2-1.1,.5,s+h,ue(["#ffffff","#f0b429",""])).bush(a/2-1.2,c/2-1.6-d*.9,.5,s+h);f<4&&u.tree(a/2-1.8,c/2-2,.5,s+h)}),s+h},5.1);let i=5.1+12*3.4+4.5;n.box(8,3,7,-2,i,-7.5,"#33424b").box(11,.35,9,-2,i+3,-7,e).water(6,3,0,i,-2.4).brand("JUNIPER",5.4,1.7,"#33424b","#ffffff",-2,i+1.55,-3.95),n.box(9,.4,6,0,4,5.6,e).glow(8,.06,5,0,3.94,5.6).box(.3,3.9,.3,-4,.15,8,t).box(.3,3.9,.3,4,.15,8,t);for(let s=0;s<4;s++)n.box(6,.06,1.2,0,.15,9.5+s*1.6,"#ffffff");n.box(12,.3,4.6,-13,.15,11,"#b9c2c0").box(11.4,.05,4,-13,.43,11,"#4fb4cc").hedge(12,1,13,9,.15).hedge(12,1,13,11.2,.15).hedge(12,1,13,13.4,.15);for(let s of[-19,-7,6.6,19.6])n.tree(s,14.3,.8,.15);n.ball(1.1,-13,1.4,11,"#cfd6d8",2).ball(.7,-12.4,2.8,11,"#cfd6d8",2)}function sg(n){xe(n,"#cfc8bb");let t="#e6d6b4",e="#fff6e0",i="#e0a83a",s="#23414a";n.box(38,1.2,25,0,.15,-3,s).box(37,10.5,24,0,.15,-3,t).box(37.8,.6,24.8,0,10.6,-3,i).box(37,.12,24,0,11.2,-3,"#a89d86");for(let o=0;o<7;o++)for(let a of[-1,1])n.box(1.7,.7,1.2,a*16.2,11.3,-12+o*3.2,"#4f9a4a");for(let o=0;o<9;o++)n.box(2.2,.7,1.1,-13+o*3.25,11.3,7.6,o%2?"#5fae52":"#4f9a4a");n.at(0,0,-3,0,o=>o.sides(37,24,(a,c,l)=>{let f=Math.floor(l/4);for(let h=0;h<f;h++){let u=(h-(f-1)/2)*4;a.pane(u,3.7,c+.07,2.6,4.4).box(2.9,.3,.3,u,6,c+.1,i).box(.16,4.4,.16,u,1.5,c+.05,i).pane(u,8.6,c+.07,2,2.2),a.box(.6,10.6,.5,u+2,.15,c+.1,e)}}));let r=(o,a,c,l)=>n.at(0,0,-4,0,f=>{let h=l*3.2+1.4;return f.box(o,h,a,0,c,0,t),f.sides(o,a,(u,d,g)=>{let x=Math.floor((g-1)/2.7),m=(g-1)/x;for(let p=0;p<=x;p++){let y=-g/2+.5+p*m;if(u.box(.55,h+1+(p%2?0:.7),.55,y,c,d+.15,e),p<x)for(let M=0;M<l;M++)u.box(m-.5,.9,.12,y+m/2,c+.3+M*3.2,d+.03,s).lite(y+m/2,c+1.4+M*3.2,d+.03,1.25,1.75,i)}u.glow(g-1,.14,.14,0,c+.1,d+.6)}),f.box(o+.3,.45,a+.3,0,c+h,0,i).box(o-.3,.1,a-.3,0,c+h+.45,0,"#a89d86"),h});r(28,18,11.2,9),r(21,14,41.4,7),r(14,10.5,65.2,4),n.at(0,79.9,-4,0,o=>{for(let a=0;a<5;a++){let c=11-a*2,l=8.6-a*1.5;(a%2?o.box(c,2.4,l,0,a*2.4,0,s):o.glow(c,2.4,l,0,a*2.4,0)).box(c+.4,.25,l+.4,0,a*2.4+2.2,0,i).glow(c+.5,.16,l+.5,0,a*2.4+2.05,0),o.sides(c,l,(f,h,u)=>{for(let d=0;d<3&&u>2;d++)f.add(new Cn(.4,1.7,3),(d-1)*u/3.4,a*2.4+1.2,h+.02,i)})}o.cyl(.5,1.1,5,0,12,0,i,10).cyl(.12,.4,9,0,17,0,"#f3ead6",8).ball(.45,0,17.4,0,i,1).lamp(.35,0,26.2,0)});for(let[o,a,c]of[[42.8,11.6,5.8],[66.6,8.4,3.6]])for(let l of[-1,1])n.at(l*a,o-.6,c-2,0,f=>f.box(1.4,2.6,1.4,0,0,0,e).cone(.95,1.8,0,2.6,0,i,4));n.box(15,1.7,6,0,5.6,11.4,s).box(15.3,.3,6.3,0,5.4,11.4,i).box(15.3,.3,6.3,0,7.2,11.4,i).glow(14,.08,5,0,5.34,11.4);for(let o=0;o<17;o++)n.lamp(.15,-7.2+o*.9,5.8,14.55).lamp(.15,-7.2+o*.9,7.1,14.55);n.brand("THE ELLERY",12,1.1,s,"#ffdf95",0,6.45,14.47);for(let o=-3;o<=3;o++)n.box(.5,4.6-Math.abs(o)*.9,.4,o*.9,7.5,11,i);n.brand("ELLERY",2.3,15,"#8c2f3c","#ffdf95",20.1,20.4,7.2,.5).box(2.7,15.6,.4,20.1,12.6,6.95,i).box(1.6,.4,.4,18.7,14,6.9,s).box(1.6,.4,.4,18.7,26,6.9,s),n.box(4.4,.05,6.6,0,.16,12.6,"#8c2f3c");for(let o of[-17,-12,12,17])n.box(1.5,.8,1.5,o,.15,13,s).ball(.95,o,1.8,13,"#3f8a4d",2);n.at(-9,.15,14.6,0,o=>We(o,"#1c2328"));for(let o of[-5.5,5.5])n.flag(o,7.5,13.6,"#8c2f3c",3.4)}function rg(n){xe(n,"#cfc8bb");let t="#9c4a38",e="#f3e6cd",i="#26343c",s=9,r=6+s*3.2,o=(l,f)=>{};n.box(28,r,20,-5,.15,-5,t).box(8,r,13,13,.15,-8.5,t).cyl(7,7,r,9,.15,-2,t,28),n.box(28.4,5.4,20.4,-5,.15,-5,e).box(8.2,5.4,13.2,13.1,.15,-8.5,e).cyl(7.2,7.2,5.4,9,.15,-2,e,28);let a=(l,f,h,u,d)=>n.at(l,0,f,h,g=>{for(let x=0;x<u;x++){let m=(x-(u-1)/2)*d;for(let p=0;p<s;p++)g.win(m,6.9+p*3.2,.03,1.4,1.9,{frame:e}),p%3===1&&g.box(2.3,.16,1.1,m,6.6+p*3.2,.5,"#2c363d").rail(2.2,m,6.7+p*3.2,1,"#2c363d")}});a(-6.5,5,0,7,3.4),a(17,-9.4,X/2,4,3),a(-5,-15,X,7,3.6),a(-19,-5,-X/2,5,3.6),n.at(9,0,-2,0,l=>{for(let f of[.3,.79,1.27])l.at(0,0,0,f,h=>{for(let u=0;u<s;u++)h.win(0,6.9+u*3.2,7,1.7,1.9,{frame:e})})});let c=(l,f,h,u)=>n.box(28+h*2,f,20+h*2,-5,l,-5,u).box(8+h*2,f,13+h*2,13,l,-8.5,u).cyl(7+h,7+h,f,9,l,-2,u,28);c(5.6,.5,.5,e),c(r-3.5,.35,.35,e),c(r,.9,.9,e),c(r+.9,.5,.6,"#7d828a"),n.store(6,-14.5,.15,5.3,"#8c2f3c","#f3d58c",2.6).store(6,-7.4,.15,5.3,"#8c2f3c","#f3d58c",2.6).store(5,-.4,.15,5.3,"#8c2f3c","#f3d58c",2.6),n.at(17.2,0,-9,X/2,l=>l.store(8,0,.15,.1,"#8c2f3c","#f3d58c",2.6)),n.at(9,0,-2,X/4,l=>{l.arch(0,.3,7.24,2.6,2.5,"#d9a441").box(6,.5,4,0,4.6,8.6,i).box(6.2,.15,4.2,0,5.1,8.6,"#d9a441").glow(5,.06,3,0,4.55,8.6);for(let f=0;f<8;f++)l.lamp(.13,-2.6+f*.75,4.8,10.7);l.box(3,.05,5,0,.16,9.4,"#8c2f3c"),l.box(2.8,17.4,.5,0,11,7.9,i).brand("MARLOW",2.4,16.8,i,"#ffcf70",0,19.7,8.18);for(let f=0;f<14;f++)l.lamp(.13,-1.35,11.4+f*1.26,8.2).lamp(.13,1.35,11.4+f*1.26,8.2)}),n.at(-7,r+1.3,1.5,0,l=>{for(let f of[-7,-2.4,2.4,7])l.box(.2,3,.2,f,0,0,i).slab([[0,0],[.15,0],[2,3],[1.85,3]],.12,0,0,0,i).spin(f,0,-1);l.box(16,.2,.2,0,2.8,0,i).brand("THE MARLOW",16,3,"#8c2f3c","#ffdf95",0,4.6,.15,.3)}),n.cyl(2.2,2.2,3.6,-14,r+3.2,-9,"#a98560",16).cone(2.5,1.7,-14,r+6.8,-9,"#6f5a44").ac(0,r+1.4,-9).ac(-4,r+1.4,-10).box(6,3,4,12,r+1.4,-12,"#b7a68a");for(let l of[-1.4,1.4])for(let f of[-1.4,1.4])n.box(.25,2,.25,-14+l,r+1.3,-9+f,"#6f4428");for(let l of[-17,-11,-4])n.box(2,.12,2,l,.15,12.5,"#8a6a48").tree(l,12.5,.9,.2);n.table(-14,9,.15,"#8c2f3c").table(-9,9.2,.15,"#8c2f3c").parasol(-14,9,"#8c2f3c",.15),n.box(2,.12,2,18.5,.15,5,"#8a6a48").tree(18.5,5,.8,.2),n.at(6,.15,13.6,0,l=>{We(l,"#f0b51f"),l.box(.35,.25,.9,-.2,1.62,0,"#ffffff")})}function og(n){xe(n,"#eadcc0");let t="#f2c99a",e="#fff4e0",i="#c05f38",s=(r,o,a,c,l)=>n.at(r,0,o,0,f=>{let h=5+(l-1)*3.5;f.box(a,h,c,0,.15,0,t).box(a+.3,.4,c+.3,0,4.9,0,e).box(a+1.8,.3,c+1.8,0,h,0,e).hip(a+2,c+2,2.6,Math.abs(a-c)*.8+1,0,h+.3,0,i),f.sides(a,c,(u,d,g)=>{let x=Math.max(1,Math.floor(g/3.2));for(let m=0;m<x;m++){let p=(m-(x-1)/2)*3.2;u.arch(p,.5,d+.02,1.9,2.4,e);for(let y=1;y<l;y++)u.arch(p,2.4+y*3.5,d+.02,1.1,1.4,e).box(.45,1.8,.12,p-.95,2.4+y*3.5,d+.05,zt).box(.45,1.8,.12,p+.95,2.4+y*3.5,d+.05,zt),y===1&&u.box(2.2,.16,.9,p,5.6,d+.45,e).rail(2.1,p,5.75,d+.85,"#5c4632")}})});s(0,-10,38,9,5),s(-15.5,1.5,8,15,4),s(15.5,1.5,8,15,4),n.at(-9,0,-9,0,r=>{r.box(6,31,6,0,.15,0,t).box(6.8,.5,6.8,0,23,0,e).box(7,.6,7,0,30.6,0,e).hip(7.6,7.61,3.4,.2,0,31.2,0,i).finial(0,34.4,0,1.3),r.sides(6,6,(o,a)=>{for(let c of[-1.4,1.4])o.arch(c,24.4,a+.02,1.5,3,e);o.cyl(.01,.01,.01,0,20,a,e).add(new Ce(1.3,1.3,.16,20).rotateX(X/2),0,20.2,a+.05,e).box(.12,.9,.1,0,20.2,a+.16,"#3a2a22").box(.7,.12,.1,.3,20.15,a+.16,"#3a2a22")}),r.lamp(.5,0,28,0)}),n.at(6,0,-8,0,r=>{r.box(9,21.6,9,0,.15,0,t).box(9.8,.6,9.8,0,21.4,0,e).cyl(3.9,4.1,2,0,22,0,e,20).dome(4,0,24,0,"#2f8f96").finial(0,27.8,0,1.6);for(let o of[-2.6,0,2.6])r.arch(o,16.6,4.52,1.5,2.6,e)}),n.box(22,.4,3.4,0,5.2,-3.4,e).hip(23,4.4,1.2,18,0,5.6,-3.4,i);for(let r=0;r<7;r++)n.cyl(.28,.34,4.8,-10.5+r*3.5,.15,-1.9,e,10);n.brand("SANDPIPER",8,1,zt,"#fff3cf",0,5.55,-.95,.1),n.water(10,6.4,0,.15,4.6).cyl(1.3,1.5,.5,0,.5,4.6,e,16).cyl(.2,.3,1.3,0,.9,4.6,e).cyl(.8,.2,.3,0,2.1,4.6,e,14).finial(0,2.4,4.6,.8);for(let r of[-1,1]){for(let o of[2,5,8])n.at(r*7.9,0,o,-r*X/2,a=>a.lounger(0,0,.15));n.cypress(r*9.8,10.8,1.1,.15).cypress(r*19.4,11.8,1.2,.15).cypress(r*14.6,12.4,1,.15).palm(r*6,11.8,.9,.15);for(let o=0;o<5;o++)n.bush(r*(11+o*.9),11.5,.5,.15,ue(["#d6458b","#f0b429"]));n.box(1.4,2.6,1.4,r*3.4,.15,14.6,t).box(1.8,.3,1.8,r*3.4,2.75,14.6,e).lamp(.35,r*3.4,3.4,14.6).box(16.5,1.2,.5,r*12.4,.15,14.9,t).box(16.5,.2,.8,r*12.4,1.35,14.9,e)}}function ag(n){xe(n,"#93b56a");let t="#8a5630",e="#5e3a22",i="#9a968c",s="#3d5a4c";n.box(12,.06,14,0,.15,9,"#c9bda4");let r=(c,l,f,h,u)=>n.at(h,0,u,0,d=>{d.box(c,3.8,l,0,.15,0,i).box(c-.3,f-3.8,l-.3,0,3.95,0,t),d.sides(c,l,(g,x,m)=>{for(let p=4.4;p<f;p+=.8)g.box(m,.16,.14,0,p,x-.06,e);for(let p=0;p<m*1.1;p++)g.ball(.42+ee()*.25,-m/2+ee()*m,.4+ee()*3,x-.12,ue(["#8b877d","#aaa69b","#7f7b72"]),0)},"se")}),o=c=>{let l=c*12.5;r(16,11,13.6,l,-6),n.at(l,0,-6,0,f=>{f.at(0,0,0,X/2,h=>h.slab([[-7.2,0],[7.2,0],[0,6.6]],18.4,0,13.4,0,s)).at(0,0,0,X/2,h=>h.slab([[-5.4,0],[5.4,0],[0,4.9]],16.2,0,13.4,c*.01,t));for(let h=0;h<4;h++)for(let u of[-5.4,-1.8,1.8,5.4])f.win(u,1.2+h*3.3,5.53,1.6,1.8,{frame:a,bar:1});for(let h=1;h<4;h++)f.box(15,.25,1.8,0,.4+h*3.3,6.3,e).rail(15,0,.65+h*3.3,7.1,a);for(let h of[-7.4,-3.6,0,3.6,7.4])f.cyl(.2,.24,13.4,h,.15,7.1,e,8);f.at(0,0,0,c*X/2,h=>{for(let u=0;u<4;u++)for(let d of[-3,0,3])h.win(d,1.2+u*3.3,8.03,1.4,1.7,{frame:a});h.win(0,14.6,8.2,1.8,1.8,{frame:a})});for(let h of[-4.6,0,4.6])f.box(2.2,2.4,3.4,h,14.6,3.6,t).gable(3,4.4,1.5,h,17,3.6,s).win(h,15,5.32,1.3,1.5,{frame:a})})},a="#f0dcb4";o(-1),o(1),r(13,16,14,0,-4.5),n.at(0,0,-4.5,0,c=>{c.slab([[-9.4,0],[9.4,0],[0,13.6]],16.8,0,11.4,-.1,s).slab([[-7.6,0],[7.6,0],[0,11]],16.2,0,11.4,0,t);for(let l of[-4.2,-1.4,1.4,4.2]){c.pane(l,7.6,8.17,2.5,6.6);let f=9.6-Math.abs(l)*1.45;c.pane(l,11.4+f/2-.2,8.17,2.5,f-.6)}for(let l of[-5.6,-2.8,0,2.8,5.6])c.box(.4,7.4+(Math.abs(l)>5?3:11-Math.abs(l)*1.45),.4,l,4,8.25,e);c.box(12,.5,.5,0,11,8.3,e).at(0,0,8.6,0,l=>{l.slab([[-9.7,-.2],[-9.1,-.2],[0,13],[0,13.9]],.5,0,11.4,0,e).slab([[9.7,-.2],[9.1,-.2],[0,13],[0,13.9]].reverse(),.5,0,11.4,0,e).box(9,.5,.4,0,18,0,e).box(.5,6,.4,0,18,0,e)})});for(let[c,l,f]of[[-6.6,-11,27],[6.6,-11,27],[-19,-9,21],[19,-9,21]])n.box(2.8,f,2.2,c,.15,l,i).box(3.2,.5,2.6,c,f,l,"#7f7b72").cyl(.4,.5,.8,c,f+.5,l,e,8);n.slab([[-6,0],[6,0],[0,2.2]],6,0,4.4,7.6,s).slab([[-5,0],[5,0],[0,1.8]],5.8,0,4.4,7.85,t).box(11,.5,6,0,4,7.6,e);for(let c of[-5.2,5.2])n.box(1.3,2,1.3,c,.15,10,i).cyl(.35,.4,2,c,2.1,10,e,8).lamp(.3,c*.72,3.6,10);n.brand("NORTHLIGHT",8.4,1.1,e,"#ffdf95",0,4.35,10.85).door(-.6,.2,3.6,"#2f5d46").door(.6,.2,3.6,"#2f5d46");for(let[c,l,f]of[[-19.4,6,1.4],[-16,12,1.2],[19.2,5,1.5],[17,13,1.2],[-11.8,14,.8],[12,4.4,.8],[-19.6,13.4,.9]])n.pine(c,l,f,.15);n.cyl(1.4,1.6,.7,11,.15,10.5,i,12).lamp(.55,11,1.1,10.5);for(let c=0;c<5;c++){let l=c*1.257;n.at(11+3*Math.cos(l),.15,10.5+3*Math.sin(l),-l-X/2,f=>f.box(1.2,.4,1,0,0,0,t).box(1.2,.9,.25,0,0,.5,t))}n.cyl(2,2.1,.8,-10,.15,8,t,16).cyl(1.7,1.7,.06,-10,.92,8,"#7ddbe8",16)}var $n="#8a5630",Ie="#5e3a22",Hi="#9a968c",cr="#3d5a4c",Jn="#f0dcb4";function xi(n,t,e,i,s,r,o={}){let a=1+r*3.2,c=o.rh??i*.42,l=o.eave??1.6,f=Math.max(1,Math.floor((i-1)/3.1));return n.at(t,0,e,o.ry??0,h=>{h.box(i+.3,3.9,s+.3,0,.15,0,Hi).box(i,a-3.9,s,0,4.05,0,$n).gable(i,s,c,0,a+.15,0,$n).slab([[-i/2-l,-l*c/i*2+.1],[0,c+.1],[i/2+l,-l*c/i*2+.1],[i/2+l,-l*c/i*2+.9],[0,c+1],[-i/2-l,-l*c/i*2+.9]],s+3.4,0,a+.15,0,cr);for(let u of[s/2+1.75,-s/2-1.75])h.slab([[-i/2-l,-l*c/i*2-.1],[0,c-.1],[i/2+l,-l*c/i*2-.1],[i/2+l,-l*c/i*2+.5],[0,c+.6],[-i/2-l,-l*c/i*2+.5]],.3,0,a+.15,u,Ie);for(let[u,d,g]of[[0,i,s],[X/2,s,i]])h.at(0,0,0,u,x=>{for(let m=4.6;m<a;m+=1.6)x.box(d,.16,.14,0,m,g/2+.04,Ie)});for(let u=0;u<r;u++){for(let d=0;d<f;d++)(u||!o.open)&&h.win((d-(f-1)/2)*3.1,1.3+u*3.2,s/2+(u?.03:.18),1.5,1.7,{frame:Jn});if(u&&o.deck!==0){h.box(i-.6,.22,1.7,0,.4+u*3.2,s/2+.85,Ie).rail(i-.8,0,.62+u*3.2,s/2+1.6,Jn);for(let d=0;d<f;d++)(d+u)%2&&h.box(1.8,.4,.35,(d-(f-1)/2)*3.1,1.2+u*3.2,s/2+1.75,"#c8402c")}h.at(0,0,0,X/2,d=>{let g=Math.max(1,Math.floor((s-1)/3.2));for(let x=0;x<g;x++)d.win((x-(g-1)/2)*3.2,1.3+u*3.2,i/2+(u?.03:.18),1.4,1.6,{frame:Jn})})}c>4&&h.win(0,a+c*.24,s/2+.03,1.7,1.8,{frame:Jn})}),n}var To=(n,t,e,i)=>n.box(2.2,i,1.8,t,.15,e,Hi).box(2.6,.4,2.2,t,i,e,"#7f7b72").cyl(.32,.4,.7,t,i+.4,e,Ie,8),rl=(n,t,e,i=6)=>{n.box(i*.55+.6,.12,.12,t,1.05,e,Ie);for(let s=0;s<i;s++)n.box(.16,2.1,.06,t+(s-(i-1)/2)*.55,.2,e+.1,["#d63d2a","#2c5d8f","#e9a820","#1d8f94"][s%4]);return n};function cg(n){xe(n,"#93b56a"),n.box(41,.06,8.5,0,.15,11.2,ki).box(5,.07,4.6,-10,.15,5,"#c9bda4"),xi(n,9.5,-6.5,12,20,2,{ry:X/2,rh:4.6}),xi(n,-10,-5.5,15,16,3,{rh:7}),To(n,-15.2,-9,18.4),To(n,16.4,-9.6,13),n.at(9.5,0,-.5,0,t=>{for(let e=0;e<5;e++){let i=-8+e*4;t.door(i-.9,.3,.2,"#2f5d46").win(i+.9,1.3,.2,1.4,1.6,{frame:Jn}).win(i,4.5,.03,1.6,1.6,{frame:Jn})}t.box(19.4,.22,1.7,0,3.6,.9,Ie).rail(19,0,3.8,1.65,Jn);for(let e=0;e<6;e++)t.cyl(.14,.16,3.5,-9.4+e*3.76,.15,1.6,Ie,8)}),n.box(6,.4,3.4,-10,3.3,4.2,Ie).door(-10.6,.25,2.72,"#2f5d46").door(-9.4,.25,2.72,"#2f5d46");for(let t of[-12.7,-7.3])n.cyl(.2,.22,3.2,t,.15,5.6,Ie,8).lamp(.22,t,2.9,5.9);n.brand("SNOWDROP",7,1,Ie,"#ffdf95",-10,4.1,5.95);for(let t=0;t<7;t++)n.box(.12,.03,4,-2+t*3.3,.2,9.4,"#ffffff");n.at(1.4,.2,9.6,X/2,t=>We(t,"#2c5d8f")).at(11.2,.2,9.6,X/2,t=>We(t,K)),rl(n,-16.6,4.2,5);for(let[t,e,i]of[[-19,8,1.2],[-18.8,13.4,1],[19.6,3.4,1.2],[-13.6,14.4,.7]])n.pine(t,e,i,.15)}function lg(n){xe(n,"#93b56a"),n.box(15,.06,13,0,.15,9.4,"#c9bda4"),xi(n,-13,-7,13,15,8,{rh:8,eave:1.3}),xi(n,13,-7,13,15,8,{rh:8,eave:1.3}),xi(n,0,-9,15,13,11,{rh:12,eave:1.8}),n.at(0,0,0,0,t=>{t.box(14,9.5,9,0,.15,-1.2,Hi).gable(14,9,8.6,0,9.5+.15,-1.2,$n).slab([[-14/2-1.8,-2.2],[0,8.7],[14/2+1.8,-2.2],[14/2+1.8,-1.3],[0,9.7],[-14/2-1.8,-1.3]],12,0,9.5+.15,-.4,cr);for(let r of[-4.8,-1.6,1.6,4.8]){let o=7.4-Math.abs(r)*1.25;t.pane(r,7,3.4,2.8,4.6).pane(r,9.5+.3+o/2,3.4,2.8,o)}for(let r of[-6.6,-3.2,0,3.2,6.6])t.box(.45,9.5+7.6-Math.abs(r)*1.2,.5,r,.15,3.4+.1,Ie);t.box(14,.5,.6,0,9.5,3.4+.1,Ie).box(14,.4,.5,0,4.4,3.4+.1,Ie).slab([[-14/2-1.9,-2.5],[0,8.4],[14/2+1.9,-2.5],[14/2+1.9,-1.7],[0,9.3],[-14/2-1.9,-1.7]],.4,0,9.5+.15,5.6,Ie)}),n.at(17.4,0,1.6,0,t=>{t.cyl(3.4,3.7,33,0,.15,0,Hi,18).cyl(3.9,3.9,3.4,0,31,0,$n,18).cyl(4.2,4.2,.3,0,31,0,Ie,18).cone(5.2,8.6,0,34.4,0,cr,18).finial(0,42.8,0,1.4);for(let e of[0,X/4,X/2])t.at(0,0,0,e,i=>{for(let s=0;s<8;s++)i.win(0,2.4+s*3.5,3.62-s*.035,1.2,1.7,{frame:Jn});i.pane(0,32.7,3.96,2.2,2.2)})});for(let[t,e,i]of[[-18.4,-10,33],[-5.6,-13.4,47],[5.6,-13.4,47]])To(n,t,e,i);n.box(10,.5,5,0,4.5,6.4,Ie).slab([[-6.4,-.3],[0,2.6],[6.4,-.3],[6.4,.3],[0,3.2],[-6.4,.3]],5.4,0,5.1,6.5,cr);for(let t of[-4.7,4.7])n.box(1.4,2.2,1.4,t,.15,8.4,Hi).cyl(.36,.42,2.3,t,2.3,8.4,Ie,10).lamp(.32,t*.7,4,8.6);n.brand("NORTHLIGHT",9,1.2,Ie,"#ffdf95",0,4.7,9.1).door(-.65,.2,3.7,"#2f5d46").door(.65,.2,3.7,"#2f5d46"),n.water(8.5,4.4,-13.4,.15,7.4).cyl(1.7,1.9,.8,-6.4-1.5,.15,12.6,$n,16).cyl(1.4,1.4,.06,-7.9,.92,12.6,"#7ddbe8",16);for(let t=0;t<3;t++)n.lounger(-16+t*2.6,11.6,.15);rl(n,8.6,9.6,8),n.cyl(1.3,1.5,.7,12.6,.15,11.6,Hi,12).lamp(.5,12.6,1.1,11.6);for(let[t,e,i]of[[-19.6,13,1.5],[-19.4,4.4,1.1],[19.4,9.4,1.5],[17.4,14,1.1],[-11.6,14.4,.8]])n.pine(t,e,i,.15)}function fg(n){le(n,34,30,"#93b56a"),xi(n,-1,-4,15,14,3,{rh:7.4,eave:2.2}),xi(n,10.4,-5.4,9,10,1,{rh:3.6,deck:0}),To(n,5.4,-7,18.4),n.box(5,.06,8,-1,.15,9.6,"#c9bda4").door(-1,.25,3.3,"#2f5d46").box(13,.4,7,-1,.15,7,"#b48a5e").cyl(1.6,1.8,.9,-5.4,.5,7.6,$n,16).cyl(1.3,1.3,.06,-5.4,1.36,7.6,"#7ddbe8",16),rl(n,3.6,9,4);for(let[t,e,i]of[[-14,6,1.3],[-13,-9,1.6],[15,7,1.1],[13.6,11.6,.8]])n.pine(t,e,i,.15)}function hg(n){le(n,26,26,Ln),xi(n,0,-4,15,14,2,{rh:6.4,deck:0}),n.at(0,0,4.6,0,t=>{t.box(5.6,19,5.6,0,.15,0,"#efe6d3").box(6,1,6,0,.15,0,Hi).box(6.2,.4,6.2,0,13,0,Ie).box(6.2,.4,6.2,0,19,0,Ie).taper(8,8,9.6,.2,.2,0,19.4,0,cr).finial(0,28.6,0,1.5),t.sides(5.6,5.6,(e,i)=>e.add(new Ce(1.9,1.9,.16,24).rotateX(X/2),0,16.2,i+.06,Ie).add(new Ce(1.6,1.6,.16,24).rotateX(X/2),0,16.2,i+.12,"#fffaf0").box(.16,1.2,.1,0,16.2,i+.22,"#2c363d").box(.85,.16,.1,.38,16.12,i+.22,"#2c363d").win(0,8.6,i+.03,1.2,2.4,{frame:Jn}),"se"),t.arch(0,.3,2.83,2,2.4,"#2f5d46")})}function ug(n){xe(n,Pn);let t="#d8cbb0",e="#f7efdd",i="#57616b",s="#e6dcc4";n.box(12,.06,17,3,.15,7.4,s).cyl(6.5,6.5,.06,3,.15,7,s,26);let r=(o,a,c,l,f,h,u=0)=>n.at(o,0,a,u,d=>{d.box(c,f,l,0,.15,0,t).box(c+.2,.9,l+.2,0,.15,0,"#b8ab8e").gable(c+.02,l+.02,h,0,f+.14,0,t),d.slab([[-c/2-.9,-.8],[-c/2-.5,-1],[0,h-.1],[c/2+.5,-1],[c/2+.9,-.8],[0,h+.5]],l+1.2,0,f+.3,0,i),d.sides(c,l,(g,x,m,p)=>{let y=Math.floor(m/3);for(let M=0;M<y;M++)for(let _=0;_<Math.floor(f/3.1);_++)g.win((M-(y-1)/2)*3,1.2+_*3.1,x+.02,1.5,1.4,{frame:e});"sn".includes(p)&&g.arch(0,f+.8,x+.02,1.1,1,e)})});r(-2,-8,11,24,6.4,5,X/2),r(-13,1,9,15,6.4,4.4),r(14.5,-5,8,11,6.4,4),r(3,-1.6,6,4.4,6.4,3.4),n.arch(3,.3,.68,2,2.2,"#2f5d46").lamp(.24,1.2,3,.9).lamp(.24,4.8,3,.9);for(let[o,a]of[[-13,-9],[-4,-10],[6,-10],[16.5,-8]])n.box(1.7,6,1.4,o,8,a,"#b8ab8e").cyl(.25,.3,.8,o,14,a,"#c98a5e",8);for(let o=0;o<34;o++)n.ball(.25+ee()*.25,.2+ee()*.9+o%2*4.9,1+ee()*4.6,.8,o%3?"#4f9a4a":"#e4586a",0);n.box(17,1.3,.7,-12.4,.15,14.6,t).box(9,1.3,.7,16.4,.15,14.6,t).box(17,.2,1,-12.4,1.45,14.6,e).box(9,.2,1,16.4,1.45,14.6,e);for(let o of[-3.4,11.4])n.box(1.4,2.8,1.4,o,.15,14.6,t).box(1.8,.3,1.8,o,2.95,14.6,e).ball(.5,o,3.7,14.6,e,1);n.brand("LANTERN HOUSE",4.4,.9,"#2f4a3c","#f3d58c",-8.4,1,14.98).cyl(1.6,1.8,.6,3,.2,7,e,18).ball(1.1,3,1.5,7,"#e4586a",1);for(let o=0;o<7;o++)n.bush(-18+o*1.6,11.6,.55,.15,ue(["#e4586a","#ffffff","#a86bc8"]));n.tree(18.5,6.5,1.2,.15).tree(-19.2,-11,1.1,.15).topiary(-1,3,.8,.15).topiary(7,3,.8,.15),n.at(9,.2,10,-X/2,o=>We(o,"#1f3a34"))}function dg(n){xe(n,"#dfe2df");let t="#33424b",e="#ffffff",i="#b27a45";n.box(42,.05,9,0,.15,3,ki);for(let s=0;s<6;s++)n.at(-16.6+s*6.65,0,-9,0,r=>{let o=s%2;r.box(6.2,.5,11,0,.15,0,t).box(6.2,3.7,9.6,0,.65,-.4,o?i:t).box(6.5,.45,11.4,0,4.3,0,e).pane(-.7,2.4,4.44,3.6,3.1).box(1.1,3,.14,2.1,.75,4.42,K).box(.3,4,11,-3.1,.4,0,e).lamp(.12,1.2,3.6,4.6),r.at(0,0,0,X,a=>a.win(0,2,5.24,3,1.2,{frame:t})),o?r.box(6.4,3.4,8,0,5,-1,e).pane(0,6.7,3.03,5.4,2.6).box(6.8,.3,8.8,0,8.4,-1,t).box(5.8,.7,.06,0,5,4.6,"#a9d9e0").at(0,0,0,X,a=>a.win(0,6,5.04,3,1.4,{frame:t})):r.box(5.4,.15,9,0,4.75,0,"#8cc66b").bush(-1.4,3,.5,4.8,"#ffffff").bush(1.2,1.6,.5,4.8)});for(let s=0;s<7;s++)n.box(.12,.03,4.4,-19.9+s*6.65,.2,.6,e);n.at(-13.6,.2,.4,X/2,s=>We(s,"#ffffff")).at(6.4,.2,.4,X/2,s=>We(s,"#2c5d8f")),n.water(16,3.6,-9,.15,11.6).box(18,.1,1.6,-9,.15,14.6,i);for(let s=0;s<5;s++)n.lounger(-15+s*2.8,14.4,.2);n.box(9,4.2,7,14,.15,11,t).box(10.4,.5,8.4,14,4.35,11,e).pane(14,2.3,14.53,8,3.6).at(14,0,11,X/2,s=>s.pane(0,2.3,4.53,6,3.6)),n.box(1.2,12,.7,6.4,.15,13,K).brand("BLUEBIRD",1.9,8.6,t,e,6.4,7.2,13.4);for(let s of[2.4,4])n.tree(s,11.8,.6,.15);n.hedge(1,6,20.2,10,.15)}function pg(n){xe(n,"#cfc8bb");let t="#8f4a3a",e="#f3e6cd",i="#26343c";n.at(-6,0,-4,0,s=>{s.box(24,17.6,17,0,.15,0,t).box(24.2,4,17.2,0,.15,0,e).box(24.4,.4,17.4,0,4.2,0,i).roof(24,17,17.6,e),s.grid(24,17,4.6,4,3.2,{gap:3.7,ww:1.6,wh:2,sill:.7,frame:e});for(let r=0;r<12;r++)s.box(.9,.7,.4,-11.5+r*2.09,17.1,8.7,e);s.store(8,-6.4,.15,8.65,i,"#f3d58c").store(6.4,7.4,.15,8.65,i,"#f3d58c").door(-.4,.4,8.66,K).door(.9,.4,8.66,K).box(4.4,.35,2.4,.2,3.5,9.8,K).glow(4,.06,2,.2,3.44,9.8).box(4,.25,1.4,.2,.15,9.4,"#b9b1a3"),s.at(12,0,0,X/2,r=>{for(let o=0;o<4;o++){let a=4.5+o*3.2;r.box(8,.12,1.5,0,a,.9,i).rail(8,0,a+.1,1.6,i),o<3&&r.slab([[o%2?3:-3,0],[o%2?3.5:-2.5,0],[o%2?-2.5:3.5,3.2],[o%2?-3:3,3.2]].sort(()=>0),.6,0,a,.9,i)}}),s.box(.5,9,1.7,-12.3,6.4,9.6,i).sign("ROOMS",1.7,8.4,i,"#ff8a6b",-12.2,10.9,10.5),s.cyl(1.8,1.8,3,7,19.6,-4,"#a98560",14).cone(2.1,1.4,7,22.6,-4,"#6f5a44",14);for(let r of[-1.1,1.1])for(let o of[-1.1,1.1])s.box(.2,1.6,.2,7+r,18.1,-4+o,"#6f4428");s.ac(-6,18.1,-3).ac(-2.5,18.1,-3).brand("THE PORTER",10,1.4,e,i,0,16.4,8.75)}),n.box(12.6,.1,17,14,.15,-4,"#a98560").table(11.5,1,.25,K).table(16,1.6,.25,K).table(12.4,-4,.25,K).table(17,-4.4,.25,K).parasol(11.5,1,K,.25).parasol(17,-4.4,K,.25).box(12.6,2.6,.4,14,.15,-12.4,t).hedge(12.4,.7,14,4.6,.15);for(let s=0;s<3;s++)for(let r=0;r<9;r++)n.lamp(.11,8.4+r*1.42,4-.5*Math.sin(r/8*X),-9+s*5.4);for(let s of[-9,-3.6,1.8])n.cyl(.07,.07,4,19.9,.15,s,i,6);for(let s of[-17,-9.5,9,17])n.box(1.8,.1,1.8,s,.15,12,"#8a6a48").tree(s,12,.8,.2);n.at(0,.15,13.6,0,s=>{We(s,"#f0b51f"),s.box(.35,.25,.9,-.2,1.62,0,"#ffffff")})}function mg(n){xe(n,"#f0dfb6");let t="#c9a04f",e="#fff6e3",i="#8a5f38";n.box(42,.3,7,0,.15,12.6,"#f6e8c6").box(34,.18,2,-2,.15,-1.4,"#b78a58").box(2,.18,13,-2,.15,5,"#b78a58");let s=(r,o,a,c=0)=>n.at(r,0,o,c,l=>{for(let f of[-2.8,2.8])for(let h of[-2.4,3.6])l.cyl(.16,.16,1,f,.15,h,i,6);l.box(7,.25,8,0,1,.4,"#b78a58").box(5.8,3,5,0,1.25,-.6,e).box(5.85,.5,5.05,0,1.25,-.6,a).win(-1.4,2.2,1.92,1.5,1.4,{frame:a}).door(1.3,1.25,1.95,a).rail(3.6,-1.6,1.25,4.3,"#ffffff").box(1.6,.5,.9,2.2,.15,4.9,"#b78a58").box(1.6,.3,.9,2.2,.65,4.6,"#b78a58");for(let f of[-3.1,3.1])l.cyl(.12,.12,3,f,1.25,4.1,i,6);l.hip(9,10.4,3.4,2,0,4.2,.4,t).box(1.2,.3,2.6,0,7.5,.4,"#a9823a").lamp(.18,0,3.8,3.6),l.at(0,0,-.6,X/2,f=>f.win(0,2.2,2.92,1.6,1.4,{frame:a})).at(0,0,-.6,-X/2,f=>f.win(0,2.2,2.92,1.6,1.4,{frame:a}))});[[-16,zt],[-6.6,K],[2.8,Xt],[12.2,"#2c5d8f"]].forEach(([r,o])=>s(r,-9,o)),s(-15,5,K,X/2),n.at(14,0,4,0,r=>{r.cyl(3.4,3.4,1.1,0,.15,0,i,16).cyl(3.7,3.7,.14,0,1.25,0,"#f3ead6",16);for(let o=0;o<6;o++)r.cyl(.13,.13,3.6,3.2*Math.cos(o*X/3),.15,3.2*Math.sin(o*X/3),i,6).cyl(.3,.3,.1,4.6*Math.cos(o*X/3),.95,4.6*Math.sin(o*X/3),K).cyl(.05,.14,.8,4.6*Math.cos(o*X/3),.15,4.6*Math.sin(o*X/3),i,6);r.cone(5.2,3,0,3.6,0,t,14).lamp(.24,0,3.4,0)}),n.water(9,5,4.4,.15,5);for(let r of[2,4.4,6.8])n.lounger(r,9.6,.3);n.parasol(3.2,10.4,zt,.4).parasol(-8,13,K,.4).parasol(9,13.4,Xt,.4);for(let r of[-10,-7,8,11])n.lounger(r,12.8,.45);[[K,-.2],[zt,0],[Xt,.2]].forEach(([r,o],a)=>{let c=new Fi(1,2);c.scale(.36,1.6,.09),c.rotateZ(o),n.add(c,-3.8+a*.9,1.9,10.4,r)}),n.box(.25,4,.25,-19.6,.15,13.6,i).box(.25,4,.25,-14.6,.15,13.6,i).box(5.6,1.5,.25,-17.1,2.9,13.6,i).brand("GULL HOUSE",5.2,1.2,zt,"#fff3cf",-17.1,3.65,13.76);for(let[r,o,a]of[[19.4,-3,1.1],[19.4,10.6,.95],[-19.6,-2.6,1],[-7.6,7.6,.85],[17.6,-13.5,.9]])n.palm(r,o,a,.15)}function gg(n){le(n),n.box(13,11.4,10,0,.15,-1.6,"#c9805c").box(13.2,.4,10.2,0,4,-1.6,"#f3ead6"),n.at(0,0,-1.6,0,t=>{t.roof(13,10,11.5,"#f3ead6").ac(-3,12,-2).grid(13,10,4.3,2,3.4,{gap:3,ww:1.6,wh:1.9,on:"snew"})}),n.store(8,-2,.15,3.45,"#2f5d46").door(4.6,.15,3.46,K).box(2,.2,1,4.6,2.9,3.9,K).lamp(.14,5.7,2.6,3.7).sign(In,2.2,.5,Ge,"#ffffff",4.6,3.5,3.52).sign("TAILOR",3.6,.7,"#2f5d46","#ffffff",-2,4.65,3.6);for(let t=0;t<4;t++)n.bush(-4+t*1,3.75,.28,7.9,"#e4586a");n.box(4.4,.4,.5,-2.5,7.6,3.8,"#6f4428").tree(-7.2,5,.7,.15).tree(7.2,5,.65,.15)}function xg(n){le(n,22,18),n.box(18,9*3.3+5,13,0,.15,-1.5,"#cfc3ae").box(18+.3,4.6,13+.3,0,.15,-1.5,"#4c4f55"),n.at(0,0,-1.5,0,s=>{s.sides(18,13,(r,o,a)=>{let c=Math.floor(a/2.9);for(let l=0;l<9;l++){let f=l===5,h=5.2+l*3.3;for(let u=0;u<c;u++)r.lite((u-(c-1)/2)*2.9,h+.8,o+.03,2.1,1.9,f?K:"#f7f3ea");r.box(a+.2,.3,.3,0,h-.1,o,f||l===6?K:"#b5a88f"),f&&r.glow(a,.1,.12,0,h+3.05,o+.14)}for(let l=0;l<c;l++)r.pane((l-(c-1)/2)*2.9,2.5,o+.19,2.4,3.6)}),s.roof(18,13,9*3.3+5.1,"#b5a88f").ac(-4,9*3.3+5.6,-2).ac(-1,9*3.3+5.6,-2).box(4.4,2.6,4,5,9*3.3+5.5,-1.6,"#b5a88f")}),n.box(6,.4,3,0,3.8,6.4,"#4c4f55").glow(5,.06,2,0,3.74,6.4).sign(In,2.4,.7,K,"#ffffff",5.4,2,5.38).box(2.7,.95,.1,5.4,1.52,5.27,"#ffffff");for(let s of[-9,9])n.box(1.8,.6,1.8,s,.15,7.2,"#c9c1b0").tree(s,7.2,.7,.6)}function Qf(n,t){xe(n,"#d3d6d4");let e=24,i=3.2,s=e*i+8,r="#f1f4f4",o=t?"#315f7d":"#55707f";n.box(36,6.4,20,0,.15,-4,"#dfe3e2");for(let a=0;a<11;a++)n.pane(-15.8+a*3.16,3.3,6.06,2.8,5.4);n.at(18,0,-4,X/2,a=>{for(let c=0;c<6;c++)a.pane(-7.8+c*3.12,3.3,.06,2.8,5.4)}),n.box(37,.6,21,0,6.5,-4,r).box(35.4,.1,19.4,0,7.1,-4,"#8cc66b"),n.at(0,0,-5,0,a=>{let c=(l,f,h,u,d)=>a.at(d,0,0,0,g=>{g.box(l,u*i,f,0,h,0,o),g.sides(l,f,(x,m,p)=>{let y=Math.round(p/2.4);for(let M=0;M<=y;M++)x.box(.22,u*i+.4,.5,-p/2+M*p/y,h,m+.1,r);for(let M=0;M<u;M++){x.box(p,.5,.16,0,h+M*i,m,"#24475f");for(let _=0;_<y;_++)x.pane((_+.5)*p/y-p/2,h+M*i+1.85,m+.05,p/y-.3,2.4)}}),g.box(l+.8,.5,f+.8,0,h+u*i,0,r).box(l,.1,f,0,h+u*i+.5,0,"#8d989b")});c(17,13,7.1,e,4),c(10,11,7.1,e-7,-9.4),a.at(4,s-.3,0,0,l=>{l.box(8,3,6,0,0,-1.5,"#c3ccce").ac(-6,0,-2).ac(-6,0,1),t&&(l.box(18.6,5.4,.5,0,.6,6.4,K).box(18.6,.3,.8,0,6,6.4,r).box(18.6,.3,.8,0,.4,6.4,r).sign(In,18,4.8,K,"#ffffff",0,3.3,6.68).at(8.9,0,0,X/2,f=>f.box(13.6,5.4,.5,0,.6,.4,K).box(13.6,.3,.8,0,6,.4,r).box(13.6,.3,.8,0,.4,.4,r).sign(In,13,4.6,K,"#ffffff",0,3.3,.68)),l.glow(18.8,.16,.3,0,6.32,6.4).cyl(.12,.3,9,0,3,-1.5,r,8).lamp(.3,0,12.2,-1.5))})}),n.box(10,.5,6,0,4.6,8.4,t?K:"#5d6a70").glow(9,.06,5,0,4.54,8.4);for(let a of[-4.4,4.4])n.cyl(.25,.25,4.5,a,.15,10.8,r);if(t){n.cyl(3.4,3.6,.7,-13,.15,11,"#e9ecea",24).cyl(3,3,.06,-13,.8,11,"#4fb4cc",24).add(new dn(1.7,.4,8,22),-13,3,11,K);for(let a of[8.5,11,13.5])n.flag(a,.15,12.4,a===11?K:"#ffffff",6.5)}else n.box(4.6,1.5,.5,9.6,.15,9.6,"#ffffff").sign(In,3,.6,K,"#ffffff",9.6,.8,9.87);for(let a of[-19,-6.8,6.8,19])n.tree(a,13.6,.75,.15);n.hedge(6,.8,17,8.6,.15).hedge(6,.8,-17.4,7.2,.15)}var ol=(n,t,e,i,s,r,o,a)=>{for(let c=0;c<t;c++){let l=i-e/2+c*e/(t-1);n.cyl(.5,.58,r,l,o,s,a,14).box(1.4,.4,1.4,l,o+r,s,a).box(1.4,.3,1.4,l,o,s,a)}},al=(n,t,e,i,s,r)=>{for(let o=0;o<s;o++)n.box(t+o*.5,.3*(s-o),.7,e,.15,i+o*.65,r)};function _g(n){xe(n);let t="#e6e0d2",e="#faf6ec",i="#d9a441";n.at(0,0,-4,0,s=>{s.box(30,13,18,0,.15,0,t).box(30.4,2,18.4,0,.15,0,"#bdb5a2").box(31,.8,19,0,13,0,e).box(30,2.4,18,0,13.8,0,t).box(30.6,.4,18.6,0,16.2,0,e).box(29.6,.1,17.6,0,16.55,0,"#9aa09e"),s.sides(30,18,(r,o,a,c)=>{if(c==="s")return;let l=Math.floor(a/4.4);for(let f=0;f<l;f++)r.arch((f-(l-1)/2)*4.4,3,o+.03,2.2,5.4,e)}),s.cyl(5,5.4,2.4,0,16.6,0,e,24).dome(5,0,19,0,"#6d9a92").finial(0,23.8,0,1.4)}),n.box(24,1.5,6,0,.15,6.4,e),al(n,20,0,9.7,5,"#d8d1c0"),ol(n,6,20,0,7.8,9.6,1.65,e),n.box(23.4,1.7,6,0,11.7,6.4,e).slab([[-12.4,0],[12.4,0],[0,4.4]],6.4,0,13.4,6.4,e).cyl(.01,.01,.01,0,14,9,e).add(new Ce(1.3,1.3,.3,22).rotateX(X/2),0,14.9,9.6,i),n.sign("HARBOR BANK",13,1.2,"#e6e0d2","#4a4030",0,12.55,9.43),n.box(4,6,.3,0,1.6,5.1,"#7a5a2a").box(3.4,5.4,.34,0,1.6,5.12,i).box(.12,5.4,.4,0,1.6,5.14,"#7a5a2a");for(let s of[-6,6])n.arch(s,3,5.05,2.4,5,e);for(let s of[-15,15])n.cyl(.12,.2,3.4,s,.15,11,"#2c363d",8).lamp(.36,s,3.9,11).tree(s*1.2,12.6,.9,.15).hedge(5,.8,s*1.05,8.4,.15)}function bg(n){xe(n,Pn);let t="#efe7d6",e="#ffffff",i="#5f8f86",s="#e0a83a";n.box(12,.06,9,0,.15,11.4,Ln);let r=(o,a,c,l,f)=>n.at(o,0,a,0,h=>{h.box(c,f,l,0,.15,0,t).box(c+.3,1.6,l+.3,0,.15,0,"#cfc5ae").box(c+.9,.6,l+.9,0,f,0,e).grid(c,l,1.4,3,3.7,{gap:3,ww:1.4,wh:2.2,sill:.6,frame:e}).hip(c+.9,l+.9,3.4,c*.55,0,f+.6,0,i)});r(-13,-6,15,12,13),r(13,-6,15,12,13),n.at(0,0,-5,0,o=>{o.box(15,16,15,0,.15,0,t).box(16,.7,16,0,16,0,e).box(9,18,9,0,16.7,-1,t).box(10,.6,10,0,34.7,-1,e).box(9.6,.4,9.6,0,26,-1,e),o.at(0,0,-1,0,a=>a.sides(9,9,(c,l)=>{c.add(new Ce(2.7,2.7,.3,28).rotateX(X/2),0,30.4,l+.1,s).pane(0,30.4,l+.3,.01,.01);let f=new er(2.35,26).toNonIndexed();f.deleteAttribute("uv"),f.translate(0,30.4,l+.28),f.applyMatrix4(c.m),c.l.push(f),c.box(.22,1.9,.1,0,30.4,l+.32,"#2a2422").box(1.4,.22,.1,.6,30.3,l+.32,"#2a2422");for(let h of[-2.4,0,2.4])c.arch(h,18.2,l+.03,1.3,4.4,e)})),o.cyl(3.6,4,3.4,0,35.3,-1,e,16);for(let a=0;a<8;a++)o.at(0,0,-1,a*X/4,c=>c.pane(0,37,4.02,1,2.2));o.dome(4,0,38.7,-1,i).flag(0,42.6,-1,K,5)}),n.box(16,1.6,4,0,.15,4,e),al(n,13,0,6.3,5,"#ddd5c4"),ol(n,6,13.6,0,5,9.4,1.75,e),n.box(16,1.5,4.4,0,11.5,3.9,e).slab([[-8.6,0],[8.6,0],[0,3.2]],4.6,0,13,3.9,e),n.sign("CITY HALL",8,1,t,"#4a4030",0,12.25,6.13);for(let o of[-4,0,4])n.arch(o,1.8,2.54,2,4,"#7a5a2a");for(let o of[-1,1]){n.flag(o*8,.15,11,o>0?"#2c5d8f":K,8).hedge(9,.8,o*13.5,4.2,.15).tree(o*18.6,7,1.1,.15).tree(o*13,12,1,.15);for(let a=0;a<6;a++)n.bush(o*(8.6+a*1.1),6.4,.45,.15,ue(["#e4586a","#f0b429","#ffffff"]))}}function yg(n){xe(n);let t="#7f3444",e="#f7ecd6",i="#d9a441";n.at(0,0,-4,0,s=>{s.box(30,12.4,18,0,.15,0,t).box(30.3,1.4,18.3,0,.15,0,e).box(31,.8,19,0,12.4,0,e).box(30.4,.4,18.4,0,7,0,e).box(29,.3,17,0,13.2,0,"#8d8f90"),s.at(0,13.4,0,X/2,r=>{r.slab([[-4,0],[4,0],[4,1.2],[0,3.8],[-4,1.2]],22,0,0,0,"#dfe8ea")});for(let r=0;r<9;r++)for(let o of[-1,1])s.at(-9.8+r*2.45,0,0,0,a=>a.box(.16,1.2,8.2,0,13.5,0,e));s.sides(30,18,(r,o,a,c)=>{let l=Math.floor(a/4.2);for(let f=0;f<l;f++){let h=(f-(l-1)/2)*4.2;(c!=="s"||Math.abs(h)>3)&&r.arch(h,1.8,o+.03,2.3,3,e),r.win(h,8,o+.03,1.9,2.7,{frame:e})}})});for(let s of[-2.9,2.9])n.cyl(.45,.5,6.4,s,.5,6.4,e,14);n.box(8.4,.5,4,0,.15,6.6,e).box(8,1,3.4,0,6.9,6.2,e).slab([[-4.4,0],[4.4,0],[0,2]],3.6,0,7.9,6.2,e).arch(0,.7,5.04,2.6,3.6,i).lamp(.3,0,6,6.4),n.sign("AUCTION HOUSE",13,1.3,"#3c1a24","#f3d58c",0,12,5.16);for(let s of[-9.4,9.4])n.box(1.9,6.4,.12,s,5.4,5.3,i).box(1.6,6,.16,s,5.6,5.32,"#3c1a24").box(.9,.4,.2,s,9,5.36,i).box(.22,1.3,.2,s,7.6,5.36,i);n.box(3.4,.05,7,0,.16,11.6,"#8c2f3c");for(let s of[-2.4,2.4])for(let r of[9.6,12,14.4])n.cyl(.07,.16,1.1,s,.15,r,i,8).ball(.13,s,1.3,r,i,0);n.topiary(-6,7,1.1,.15).topiary(6,7,1.1,.15),n.at(12,.15,12,0,s=>We(s,"#1c2328"));for(let s of[-18,18])n.tree(s,11,.9,.15);n.at(-10,.15,11,0,s=>s.box(2.4,.1,1.6,0,.4,0,dh).box(.1,2.2,1.7,-1,.5,0,i).box(1.7,.1,1.3,.2,.5,0,"#ffffff"))}var dh="#6f4428";function vg(n){xe(n,Pn);let t="#d9c7a3",e="#fbf5e6",i="#7a4a3a";n.box(8,.06,9,0,.15,11.4,Ln),n.at(0,0,-5,0,s=>{for(let r of[-1,1])s.at(r*12,0,0,0,o=>{o.box(14,10,14,0,.15,0,t).box(14.3,1.2,14.3,0,.15,0,"#b9a57e").box(14.8,.5,14.8,0,10,0,e).hip(14.8,14.81,3.6,5,0,10.5,0,i),o.sides(14,14,(a,c)=>{for(let l of[-4.4,0,4.4])a.arch(l,2,c+.03,2.6,5.2,e)})});s.box(12,14,16,0,.15,0,t).box(12.8,.7,16.8,0,14,0,e).cyl(5,5.2,3,0,14.7,0,e,24);for(let r=0;r<12;r++)s.at(0,0,0,r*X/6,o=>o.pane(0,16.2,5.28,1.2,2));s.dome(5.1,0,17.7,0,"#6d9a92").finial(0,22.6,0,1.2).arch(0,1.6,8.05,3,4.4,"#7a5a2a").arch(-4,1.6,8.05,1.5,4,e).arch(4,1.6,8.05,1.5,4,e)}),n.box(12,1.2,3,0,.15,4.4,e),al(n,10,0,6.1,4,"#e2d6bd"),ol(n,4,9.6,0,5,7.6,1.35,e),n.box(12,1.3,3.4,0,9.3,4.4,e).slab([[-6.4,0],[6.4,0],[0,2.6]],3.6,0,10.6,4.4,e),n.sign(In+" LIBRARY",9.6,.95,t,"#4a3426",0,9.95,6.13),[[K,0],["#2c5d8f",.8],[Xt,1.5]].forEach(([s,r],o)=>n.at(-13,.15,11,o*.3,a=>a.box(3.2,.7,2.3,0,.8+r*.95,0,s).box(3,.5,2.2,.14,.9+r*.95,0,"#fffaf0"))),n.box(4,.8,3.4,-13,.15,11,"#c9c1b0").box(2.4,.1,.7,12,.6,11,dh).box(.2,.5,.6,11.1,.15,11,"#2c363d").box(.2,.5,.6,12.9,.15,11,"#2c363d").tree(17.6,9.6,1.2,.15).tree(-18.4,6.4,1,.15).tree(8.4,13,.8,.15)}function Mg(n){xe(n);let t="#f6f7f4",e="#2f7fa6",i=6;n.at(0,0,-6,0,s=>{let r=(o,a,c,l,f=0)=>s.at(o,0,f,0,h=>{h.box(a,l*3.5+1,c,0,.15,0,t);for(let u=0;u<l;u++)h.box(a+.16,.5,c+.16,0,1+u*3.5-.3,0,u%2?"#dbe6ea":e);h.grid(a,c,.9,l,3.5,{gap:2.9,ww:2,wh:1.7,sill:.8,frame:"#c4d3d9"}).roof(a,c,l*3.5+1.1,"#dbe6ea")});r(-7,24,14,i),r(12.6,15,16,4,1),s.box(12,6,.6,-7,23,5,e).cyl(5.6,5.6,.5,12.6,15.8,1,"#5b666c",28).cyl(4.8,4.8,.06,12.6,16.3,1,"#e9b949",28).cyl(4.4,4.4,.06,12.6,16.33,1,"#5b666c",28).box(.8,.06,4,11.2,16.4,1,"#ffffff").box(.8,.06,4,14,16.4,1,"#ffffff").box(2.4,.06,.8,12.6,16.4,1,"#ffffff");for(let o=0;o<8;o++)s.lamp(.16,12.6+5.4*Math.cos(o*.785),16.5,1+5.4*Math.sin(o*.785));s.sign("HOSPITAL",11.4,2.4,e,"#ffffff",-7,27,5.33).sign(In+" WING",10,1.2,K,"#ffffff",12.6,13.9,9.2)}),n.box(13,.5,7,-7,4.2,4.6,e).glow(12,.06,6,-7,4.14,4.6);for(let s of[-12.6,-1.4])n.box(.5,4.1,.5,s,.15,7.4,t);n.pane(-7,2.2,1.1,7,3.2).box(.12,3.2,.1,-7,.6,1.14,"#ffffff"),n.box(16,.05,6,-7,.15,10,ki),n.at(-6,.2,9.6,0,s=>{s.box(3.6,2.1,2,-.8,.6,0,"#ffffff").box(3.64,.35,2.04,-.8,1.3,0,K).slab([[1,.45],[2.7,.45],[2.7,1.2],[2.1,2.1],[1,2.1]],1.9,0,0,0,"#ffffff",.06).box(.6,.25,1.4,.6,2.7,0,K).box(.7,.6,.04,1.6,1.3,.98,"#2b3f4c"),Yi(s,1.7,.95)}),n.box(12,.1,6,13,.15,11,Pn).cyl(1.6,1.8,.6,13,.2,11,"#efe6d3",18).ball(1,13,1.5,11,"#e4586a",1).tree(8.6,11,.8,.2).tree(17.6,11,.8,.2).hedge(12,.6,13,14.2,.2)}function Sg(n){n.box(98,.15,78,0,0,0,"#cfc8bb");let t=-27,e=-19,i=(c,l,f)=>{let h=new Ce(c,c,.06,48,1,!1,0,X/2);n.add(h,t,l,e,f)};i(57,.2,"#b9855a"),i(54,.24,"#67b04e");for(let c=0;c<6;c++)n.add(new Ce(52-c*6.4,52-c*6.4,.05,40,1,!1,0,X/2),t,.27+c*.012,e,c%2?"#67b04e":"#76bd59");i(25,.37,"#c08a5c"),n.at(t+9.2,0,e+9.2,0,c=>c.box(15.4,.05,15.4,0,.39,0,"#76bd59").cyl(1.7,2.2,.35,0,.4,0,"#c08a5c",18).box(.8,.08,.25,0,.75,0,"#ffffff")),n.cyl(3.4,3.4,.05,t+1,.4,e+1,"#c08a5c",20);for(let[c,l]of[[.8,.8],[18.4,.8],[18.4,18.4],[.8,18.4]])n.box(1,.14,1,t+c,.43,e+l,"#ffffff");n.box(54,.03,.25,t+27.4,.44,e+.2,"#ffffff").box(.25,.03,54,t+.2,.44,e+27.4,"#ffffff");for(let c=0;c<26;c++){let l=(c+.5)/26*X/2;n.at(t+56.6*Math.sin(l),0,e+56.6*Math.cos(l),l,f=>{Math.abs(e+56.6*Math.cos(l))<37.5&&t+56.6*Math.sin(l)<47.5&&f.box(3.5,1.9,.3,0,.15,0,Ge).box(3.5,.18,.4,0,2.05,0,Xt)})}let s=["#2c5d8f","#2f6699"],r=[K,"#ffffff",Xt,zt,"#f4c7a1","#2c3e50"],o=(c,l)=>{for(let f=0;f<9;f++)if(l.box(c,1+f*.95,1.35,0,.15,-f*1.35,f===5?"#c9d2d6":s[f%2]),f!==5)for(let h=0;h<c/1.05;h++)ee()<.6&&l.box(.55,.85,.5,-c/2+.6+h*1.05,1.15+f*.95,-f*1.35+.1,ue(r));l.box(c,11,1,0,.15,-12.6,"#a5523c").box(c+.4,.5,1.4,0,11,-12.6,"#f3ead6");for(let f=0;f<=c/7;f++)l.box(.4,6,.4,-c/2+.4+f*(c-.8)/Math.floor(c/7),8.4,-10.4,"#ffffff");l.slab([[-4.6,0],[4.4,1.6],[4.4,2],[-4.6,.5]],c+.6,0,0,0,zt).fixLast(0,13.6,-9.2),l.box(c,1,.2,0,.15,.8,Ge)};n.at(t+31,0,e-4.4,0,c=>o(58,c)),n.at(t-4.4,0,e+26,X/2,c=>o(50,c)),n.box(15,15.6,13,t-11.4,.15,e-11.6,"#a5523c").box(15.6,.6,13.6,t-11.4,15.6,e-11.6,"#f3ead6").at(t-11.4,0,e-11.6,0,c=>{c.sides(15,13,(l,f,h)=>{for(let u=-2;u<3;u++)l.arch(u*2.7,1,f+.03,1.7,3,"#f3ead6").win(u*2.7,10.6,f+.03,2.3,2.8,{frame:"#f3ead6"})})}),n.at(t+38,13.4,e-16.5,0,c=>{for(let l of[-10,10])c.box(.8,8,.8,l,-2,-.6,Ge);c.box(27,10,1,0,4,0,Ge).box(27.6,.4,1.4,0,14,0,Xt).sign("THE GULLS",24,3.6,Ge,"#ffffff",0,11.6,.55).sign("HOME 4  AWAY 2",24,3,"#16283a","#ffd34d",0,7,.55).glow(24,.12,.1,0,9.2,.55)});for(let[c,l]of[[t-17,e+10],[t-17,e+42],[t+12,e-18],[t+62,e-18],[-45,35]]){n.box(.8,26,.8,c,.15,l,"#8b9498");let f=Math.atan2(t+20-c,e+20-l);n.at(c,26,l,f,h=>{h.box(8,4.2,.4,0,0,0,"#5b666c");for(let u=0;u<6;u++)for(let d=0;d<3;d++)h.glow(1,1,.2,-3.3+u*1.32,.3+d*1.3,.3)})}let a=(c,l,f)=>n.at(t+c,.42,e+l,0,h=>h.box(.5,.8,.4,0,0,0,"#ffffff").box(.6,.8,.45,0,.8,0,f).ball(.28,0,1.85,0,"#c68a5e",1).dome(.3,0,1.9,0,f));[[9.2,9.2],[18,3],[16,13],[9,19],[3,18.6],[44,14],[33,33],[13,45],[-.6,-.6]].forEach(([c,l])=>a(c,l,Ge)),a(1.9,0,K);for(let[c,l]of[[-40,35],[40,34],[45,27],[33,36]])n.tree(c,l,1.2,.15);n.table(44,34,.15,Ge).parasol(44,34,K,.15)}var Eo=(n,t,e,i=0)=>{for(let s=0;s<5;s++){let r=s*1.257,o=t+Math.cos(r)*.55,a=i+3.2+s%3*.5,c=e+Math.sin(r)*.55;n.cyl(.015,.015,a-i,(t+o)/2,i,(e+c)/2,"#8b9498",4).ball(.42,o,a+.3,c,[K,Xt,"#ffffff",zt,K][s],2)}},Zn=(n,t,e,i,s,r="#2c4a66",o="#3b2a20",a="#c68a5e",c=0)=>n.at(t,c,e,i,l=>So(l,s,r,o,a));function wg(n){n.box(11,.06,8,0,0,0,"#8c2f3c").box(8,.5,3,0,.06,-1.6,"#efe6d3");for(let t of[-4.4,4.4])n.cyl(.09,.22,1.3,t,.06,1,Xt).ball(.16,t,1.45,1,Xt,1);n.box(8.8,.3,.06,0,.95,1,K).ball(.32,0,1.1,1.05,K,1).slab([[-.1,0],[.5,-.9],[.2,-.95],[-.3,0]],.05,.1,1.05,1.1,K),Zn(n,-.9,-.6,0,"#24303a","#24303a","#2c221e","#8d5b3c",.56),Zn(n,.9,-.6,0,K,"#24303a","#8b5a2b","#f0c9a4",.56),Zn(n,2.4,-1.4,0,zt,"#2c4a66","#1c1c22","#d79f74",.56),Zn(n,-2.6,-1.4,0,Xt,"#2c4a66","#8b8b8b","#c68a5e",.56),n.at(.1,1.3,-.1,.3,t=>t.box(1,.09,.12,.3,0,0,"#dfe5e8").box(1,.09,.12,.3,.16,0,"#dfe5e8").ball(.16,-.3,.02,0,Xt,1).ball(.16,-.3,.22,0,Xt,1)),Eo(n,-4.6,-2.6),Eo(n,4.6,-2.6);for(let t of[-4.4,4.4])n.cyl(.1,.12,5,t,.06,-3.3,"#ffffff",8);n.box(9,1.3,.12,0,3.8,-3.3,K).sign("GRAND OPENING",8.8,1.2,K,"#ffffff",0,4.45,-3.2);for(let t=0;t<7;t++)Zn(n,-3.9+t*1.3,3+t%2*.8,X,ue(["#2c5d8f",Xt,zt,"#c86b8a","#ffffff"]),"#2c4a66",ue(["#2c221e","#a5632f","#8b8b8b"]),ue(["#8d5b3c","#f0c9a4","#d79f74"]));for(let t=0;t<60;t++)n.box(.14,.03,.1,ee()*10-5,.07+(t%3?0:1+ee()*4),ee()*6-2.6,ue([K,Xt,zt,"#ffffff"]))}function Tg(n){n.box(5.6,.2,2.5,-1,.75,0,"#3a4147").box(5.6,2.9,.12,-1,.95,-1.2,"#ffffff").box(5.6,.12,2.5,-1,3.8,0,"#ffffff").box(.12,2.9,2.5,1.8,.95,0,"#ffffff").box(5.6,.7,.12,-1,.95,1.2,zt).box(5.6,.5,.12,-1,3.35,1.2,zt).box(.12,2.9,.12,-1,.95,1.2,"#ffffff").slab([[2,.45],[4,.45],[4,1.4],[3.4,2.7],[2,2.7]],2.3,0,0,0,zt,.07);for(let e of[1.17,-1.17])n.box(.9,.8,.04,2.8,1.6,e,"#2b3f4c");n.slab([[4.01,1.45],[3.46,2.6],[3.52,2.62],[4.06,1.47]],2,.02,0,0,"#2b3f4c"),Yi(n,2.5,1.15),n.sign("MOVING DAY",3.6,.46,zt,"#ffffff",-1,1.3,1.28),n.slab([[-6.4,0],[-3.8,.85],[-3.8,.97],[-6.4,.12]],1.6,0,0,0,"#cfd6d8");let t=(e,i,s,r)=>n.box(r,r*.8,r,e,i,s,"#c99a5e").box(r+.01,.02,.14,e,i+r*.8,s,"#e9d8b0");t(-3,.95,-.4,1),t(-3,1.75,-.4,.8),t(-1.8,.95,-.5,1.1),t(-.4,.95,-.5,.9),t(-7.4,0,.9,.9),t(-8.4,0,.4,.8),t(-7.5,.72,.9,.7),n.at(-6.6,0,2.7,.3,e=>e.box(2.2,.45,.9,0,.15,0,K).box(2.2,.7,.25,0,.5,-.4,K).box(.25,.55,.9,-1,.4,0,K).box(.25,.55,.9,1,.4,0,K)),n.cyl(.05,.2,1.6,-4.4,0,2.6,Xt,8).cyl(.22,.42,.5,-4.4,1.5,2.6,"#fff3d6",12),Zn(n,-5.2,1.2,X/2,"#2c5d8f","#3a4652"),n.at(-4.75,0,1.2,0,e=>e.box(.6,.5,.6,0,.9,0,"#c99a5e")),Zn(n,.4,2.2,0,Xt,"#3a4652","#a5632f","#f0c9a4")}function Eg(n){let t="#f0b51f";n.box(8,.8,2.4,0,.7,0,t).slab([[2.6,.7],[4.6,.7],[4.6,1.5],[4.1,2.9],[2.6,2.9]],2.3,0,0,0,"#ffffff",.07).box(1,.9,.04,3.5,1.7,1.17,"#2b3f4c"),n.slab([[4.61,1.55],[4.16,2.8],[4.22,2.82],[4.66,1.57]],2,.02,0,0,"#2b3f4c"),Yi(n,2.9,1.15),Yi(n,1.6,1.15);for(let e of[-3.4,1.8])for(let i of[-2.4,2.4])n.box(.3,.3,2.4,e,.8,i*.55,"#5b666c").cyl(.14,.14,.9,e,.1,i,"#cfd6d8").cyl(.42,.42,.1,e,0,i,"#5b666c");n.cyl(1,1.1,.5,-1.6,1.5,0,"#5b666c",16).box(2.2,1.5,1.5,-2,2,-.3,t).box(1.1,1.4,.8,-.9,2,.9,"#ffffff").box(.8,.8,.04,-.9,2.5,1.32,"#2b3f4c"),n.slab([[-2.2,0],[-1.4,-.2],[10.4,19.6],[9.8,20]],.7,0,3,0,t).slab([[4,9.6],[4.4,9.3],[13.4,24.4],[13,24.7]],.45,0,3,0,"#ffffff").slab([[-1.2,-.4],[-.9,-.6],[3.4,6],[3.1,6.2]],.3,.9,3,0,"#cfd6d8").box(.08,8.4,.08,13.2,19,0,"#2c363d").box(.5,.6,.4,13.2,18.5,0,K),n.at(13.2,13,0,0,e=>{e.slab([[-4,2.6],[0,5.5],[0,5.35],[-3.8,2.6]],.06,0,0,0,"#2c363d").slab([[4,2.6],[3.8,2.6],[0,5.35],[0,5.5]],.06,0,0,0,"#2c363d").box(9,2.6,.5,0,0,0,K).sign(In,8.7,2.3,K,"#ffffff",0,1.3,.27);for(let i=0;i<10;i++)e.lamp(.12,-4.2+i*.93,2.72,0)}),Zn(n,6.4,2.4,.8,"#f08a24","#3a4652",Xt),Zn(n,8,3,-.6,"#f08a24","#3a4652",Xt);for(let[e,i]of[[6,-2],[9.4,1],[6,4.4],[-5.4,2]])n.cone(.3,.8,e,0,i,"#f08a24",10).box(.7,.05,.7,e,0,i,"#f08a24")}var le=(n,t=18,e=15,i=Ln)=>n.box(t,.15,e,0,0,0,i),an="#b58250",th="#fbf3e2",Vi="#2f4a5e";function Xi(n,t,e,i,s,r=0,o=-1,a="#ffffff"){n.box(t,.25,e,r,.15,o,s).box(t,3.6,.3,r,.4,o-e/2+.15,i).box(.3,3.6,e,r-t/2+.15,.4,o,i).box(t,.5,.16,r,.4,o+e/2,a).box(.16,.5,e,r+t/2,.4,o,a);let c=Math.round(t/3),l=Math.round(e/3);for(let f=0;f<=c;f++)n.box(.2,3.6,.2,r-t/2+f*t/c,.4,o+e/2,a);for(let f=0;f<l;f++)n.box(.2,3.6,.2,r+t/2,.4,o-e/2+f*e/l,a);n.box(t+.5,.35,.4,r,4,o+e/2,a).box(t+.5,.35,.4,r,4,o-e/2,a).box(.4,.35,e,r+t/2,4,o,a).box(.4,.35,e,r-t/2,4,o,a);for(let f=1;f<c;f++)n.box(.16,.2,e,r-t/2+f*t/c,4.1,o,a);n.room(r,.39,o,t,3.62,e)}var gi=(n,t,e,i,s,r=.4)=>n.at(t,r,e,i,o=>o.box(.55,.45,.55,0,0,0,s).box(.55,.6,.12,0,.45,-.24,s)),vo=(n,t,e,i,s,r,o=.4)=>n.at(e,o,i,s,a=>a.box(t,.45,1,0,0,0,r).box(t,.55,.28,0,.45,-.4,r).box(.25,.3,1,-t/2+.12,.45,0,r).box(.25,.3,1,t/2-.12,.45,0,r)),cn=(n,t,e,i=.4,s=1)=>n.cyl(.32*s,.24*s,.55*s,t,i,e,"#c97b4a",10).ball(.5*s,t,i+.95*s,e,"#4f9a4a",1).ball(.34*s,t+.2,i+1.4*s,e,"#5fae52",1),Ag=(n,t,e,i,s=.4)=>{n.cyl(.65,.65,.08,t,s+.72,e,"#ffffff",16).cyl(.06,.22,.72,t,s,e,"#55606a",6).cyl(.09,.07,.14,t+.2,s+.8,e,i,8).cyl(.16,.16,.03,t-.22,s+.8,e+.1,"#dfe8ea",10);for(let r=0;r<4;r++)gi(n,t+Math.sin(r*X/2)*1.05,e+Math.cos(r*X/2)*1.05,r*X/2+X,i,s)},Wi=(n,t,e,i,s=.22)=>n.cyl(.02,.02,4.1-e,t,e,i,"#55606a",4).lamp(s,t,e,i),Ao=(n,t,e,i,s,r,o,a)=>n.box(t,1,e,i,s,r,o).box(t+.2,.1,e+.2,i,s+1,r,a);function Cg(n,t){le(n);let e=t?15:11,i=t?10:8,s="#e2a23a";Xi(n,e,i,"#f7e3b4","#d9b27c");let r=-e/2;Ao(n,t?8:5,1,r+(t?5.2:3.6),.4,-1-i/2+1.2,an,"#ffffff");for(let o=0;o<(t?9:5);o++)n.cyl(.26,.2,.16,r+1.7+o*.86,1.5,-1-i/2+1.2,"#ffffff",10).ball(.2,r+1.7+o*.86,1.72,-1-i/2+1.2,["#e8b26a",K,"#79b34a","#f08a24","#8a5a34"][o%5],1);for(let[o,a]of t?[[-5,-1],[-1.4,-1],[2.2,-1],[-5,2.3],[-1.4,2.3],[2.2,2.3],[5.6,.6]]:[[-3.4,-.6],[0,.8],[3.4,-.6]])Ag(n,o,a,s),Wi(n,o,3,a,.18);if(t){n.box(3,2.4,.5,5.4,.4,-5.5,"#7a4a32").cyl(.6,.6,1.3,5.4,1.5,-4.6,"#cfd6d8",14).box(3.2,1,.8,5.4,.4,-4.6,"#7a4a32");for(let o of[-6,0,6])n.table(o,5.8,.15,s).parasol(o,5.8,s,.15);for(let o of[-8.2,8.2])cn(n,o,6.6,.15,1.2);n.sign("BREAKFAST",6,.9,s,"#ffffff",0,4.75,4.1).box(6.2,1.1,.12,0,4.2,4,s)}else n.table(0,5.2,.15,s).parasol(0,5.2,s,.15),cn(n,7,4,.15)}function Rg(n,t){if(t){le(n,18,15,"#eaddc2"),n.water(10,5.5,-1,.15,-1).cyl(1.9,1.9,.3,6.7,.15,-4,"#f3ead6",18).cyl(1.5,1.5,.06,6.7,.44,-4,"#7ddbe8",18);for(let e=0;e<5;e++)n.lounger(-6.5+e*2.6,5,.15);n.parasol(-5.2,6,K,.15).parasol(0,6,zt,.15).parasol(5.2,6,K,.15),n.box(.1,1.2,.1,4.9,.3,-2,"#cfd6d8").box(.1,1.2,.1,4.9,.3,-1.2,"#cfd6d8"),n.palm(-7.8,-5.5,.8,.15).palm(7.8,1,.75,.15);for(let e=0;e<6;e++)n.bush(-4+e*1.5,-6.6,.5,.15,"#e4586a");n.box(1.3,.12,2,-6.8,1,-1,"#ffffff").box(.7,.9,.5,-7.3,.15,-1,"#cfd6d8"),n.box(4.2,.1,2.6,6,.15,-6,an);for(let e of[4.2,7.8])n.box(.14,2.4,.14,e,.15,-4.9,"#ffffff").box(.14,2.4,.14,e,.15,-7.1,"#ffffff");n.box(4.2,.12,2.7,6,2.5,-6,K),n.slab([[-1.6,0],[1.8,3],[1.8,3.25],[-1.6,.25]],.9,-4,.5,-4.6,"#f0b51f").box(1.2,.14,1.2,-1.6,3.4,-4.6,"#ffffff");for(let e of[-2.1,-1.1])for(let i of[-5.1,-4.1])n.box(.12,3.3,.12,e,.15,i,"#cfd6d8");return}le(n,18,15,"#eaddc2"),n.water(8,4.4,-1,.15,-1);for(let e=0;e<3;e++)n.lounger(-4+e*2.8,4,.15);n.parasol(-2.6,4.9,zt,.15).at(0,0,7,0,e=>e.rail(18,0,.15,0,"#ffffff")).at(8.6,0,0,X/2,e=>e.rail(14,0,.15,0,"#ffffff")),n.palm(-7,-4.6,.7,.15)}function Ig(n,t){if(le(n),!t){Xi(n,11,8,"#dfe6ea","#7d93a3"),n.box(5.4,.12,1.9,0,1.1,-.6,an).box(3,.7,.3,0,.4,-.6,"#6f4428");for(let e=0;e<4;e++)gi(n,-2.1+e*1.4,-2.1,0,Vi),gi(n,-2.1+e*1.4,.9,X,Vi);n.box(4,2,.1,0,1.4,-4.6,"#24343f").box(3.6,1.6,.02,0,1.6,-4.54,"#dff0f5"),Wi(n,-1.4,3,-.6),Wi(n,1.4,3,-.6),cn(n,4.6,-3.8),cn(n,-7,4.4,.15);return}Xi(n,16,11,"#dfe6ea","#7d93a3"),n.box(.2,3.4,11,1.2,.4,-1,"#ffffff").box(5.6,.4,2,-3.4,.4,-5,an).box(5,2.2,.1,-3.4,1.5,-6.2,"#24343f").box(4.6,1.8,.02,-3.4,1.7,-6.14,"#dff0f5").box(.7,1.1,.5,-5.6,.8,-4.6,"#6f4428");for(let e=0;e<4;e++)for(let i=0;i<6;i++)gi(n,-6.6+i*1.25,-2.4+e*1.55,X,e%2?Vi:"#3d6079");n.box(4.2,.12,1.8,4.7,1.1,-3.6,an).box(2,.7,.3,4.7,.4,-3.6,"#6f4428");for(let e=0;e<3;e++)gi(n,3.4+e*1.3,-5,0,zt),gi(n,3.4+e*1.3,-2.2,X,zt);Ao(n,4,.8,4.8,.4,2.6,Vi,"#ffffff");for(let e=0;e<4;e++)n.cyl(.12,.1,.2,3.4+e*.9,1.5,2.6,"#ffffff",8);for(let e of[-5,-2,3.4,6])Wi(n,e,3.2,-1);n.box(7,1.3,.14,0,4.2,4.6,Vi).sign("MEETINGS",6.6,1.1,Vi,"#ffffff",0,4.85,4.7);for(let e of[-7.6,7.6])cn(n,e,6,.15,1.2)}function Pg(n,t){if(!t){le(n),n.box(9,4.1,6.4,-1,.15,-3,"#b85c3c"),n.at(-1,0,-3,0,e=>{e.roof(9,6.4,4.2,"#f3ead6").ac(-2,4.7,-1).at(4.5,0,0,X/2,i=>i.win(0,1,.02,2,1.9))}),n.store(5,-2.4,.15,.25,K).door(1.6,.15,.25,"#2f5d46").sign("BISTRO",3.6,.8,"#3a2a22","#ffd98a",-1,4.75,.62),n.table(-4,4,.15,K).table(1,4.6,.15,K).parasol(-4,4,K,.15),cn(n,6,2,.15);return}le(n),n.box(12,4.3,8,-2,.15,-3,"#b85c3c"),n.at(-2,0,-3,0,e=>e.roof(12,8,4.4,"#f3ead6").ac(-3,4.9,-1).cyl(.4,.4,1.4,3,4.9,-2,"#9aa3a6").cyl(.6,.6,.2,3,6.3,-2,"#7b8589").at(6,0,0,X/2,i=>i.win(-1.8,1,.02,1.7,1.9).win(1.8,1,.02,1.7,1.9))),n.store(4.6,-5.4,.15,1.05,K).store(4.6,1.4,.15,1.05,K).door(-2,.15,1.05,"#2f5d46").sign("BISTRO",4.4,1.1,"#3a2a22","#ffd98a",-2,4.95,1.4,0),n.box(17,.1,5.4,0,.15,4.6,"#a98560");for(let e of[-6,-1.5,3,7])n.table(e,4.8,.25,ue([K,zt]));n.parasol(-6,4.8,K,.25).parasol(3,4.8,K,.25);for(let e of[-8.3,8.3])n.cyl(.08,.08,3.6,e,.15,7,"#3a2a22",6);for(let e=0;e<15;e++)n.lamp(.12,-8.3+e*1.186,3.7-.7*Math.sin(e/14*X),7);n.box(11,.1,7,-2,5.2,-3,an);for(let e of[-2,2.2])n.table(e,-2,5.3,Xt);for(let e of[-7,3])for(let i of[-5.6,-.4])n.box(.16,2.8,.16,e,5.3,i,"#ffffff");for(let e=0;e<9;e++)n.box(.14,.16,6.2,-7+e*1.25,8.1,-3,"#ffffff");for(let e=0;e<8;e++)n.lamp(.12,-6.4+e*1.25,7.9,-.4)}function Lg(n,t){if(t){le(n,14,11,"#a98560");for(let e=0;e<13;e++)n.box(.05,.02,11,-6.5+e*1.08,.15,0,"#8a6a48");n.sides(14,11,(e,i,s)=>{e.box(s,.9,.06,0,.15,i-.1,"#a9d9e0").box(s,.1,.14,0,1.05,i-.1,"#ffffff")}),n.box(5.4,1.1,.8,-3.6,.15,-1.8,"#3a2a22").box(5.7,.12,1.1,-3.6,1.25,-1.7,"#f3ead6").box(5.4,2.4,.5,-3.6,.15,-4.6,"#3a2a22");for(let e=0;e<12;e++)n.cyl(.09,.09,.42,-5.9+e*.42,1.4+e%2*.5,-4.25,ue(["#4f9a4a",Xt,K,"#5fb3c4"]),6);for(let e=0;e<4;e++)n.cyl(.26,.26,.1,-5.6+e*1.35,.85,-.6,K).cyl(.05,.15,.7,-5.6+e*1.35,.15,-.6,"#cfd6d8",6);for(let e of[-6.4,-.8])for(let i of[-5,-.2])n.box(.2,3.2,.2,e,.15,i,"#ffffff");for(let e=0;e<9;e++)n.box(.18,.22,5.6,-6.4+e*.7,3.35,-2.6,"#ffffff");n.table(2.6,-2.6,.15,zt).table(5,1.4,.15,zt).table(1.6,3,.15,K).parasol(2.6,-2.6,zt,.15),n.box(4,.45,1,-4.2,.15,4,"#f3ead6").box(4,.9,.3,-4.2,.15,4.6,"#f3ead6").cyl(.6,.6,.4,-4.2,.15,2.4,"#6d7478").lamp(.32,-4.2,.65,2.4);for(let e=0;e<12;e++)n.lamp(.1,-6.4+e*1.16,3.5-.5*Math.sin(e/11*X),5.2);n.cyl(.07,.07,3.4,6.5,.15,5.2,"#ffffff",6).cyl(.07,.07,3.4,-6.5,.15,5.2,"#ffffff",6).palm(5.8,-4.4,.45,.15),n.box(3.4,.12,2.6,3.4,.15,3.6,"#c9a27a").water(2.6,1.6,4.2,.15,4);return}le(n,14,11,"#a98560"),n.sides(14,11,(e,i,s)=>e.rail(s,0,.15,i-.1,"#ffffff")),n.box(4,1.1,.8,-3.6,.15,-2.6,"#3a2a22").box(4.3,.12,1.1,-3.6,1.25,-2.5,"#f3ead6").parasol(-3.6,-3.4,K,.15);for(let e=0;e<3;e++)n.cyl(.26,.26,.1,-4.9+e*1.3,.85,-1.4,K).cyl(.05,.15,.7,-4.9+e*1.3,.15,-1.4,"#cfd6d8",6);n.table(2.4,-1.6,.15,zt).table(3.4,2.4,.15,zt),cn(n,-5.6,3.8,.15),cn(n,5.8,-4.2,.15)}function Ug(n,t){if(t){le(n,18,15,"#8fbf6b"),n.box(11,.5,9,-2,.15,-2.5,"#a98560").box(9.4,3,7,-2,.65,-2.8,"#f6efe0");for(let e of[-6.6,-3.5,-.5,2.6])n.box(.3,3,.3,e,.65,.8,"#6f4428");for(let e of[-5,-2,1])n.pane(e,2.1,.74,2.2,2.3).box(2.3,.08,.1,e,2.1,.78,"#6f4428").box(.08,2.3,.1,e,.95,.78,"#6f4428");n.taper(13.4,11,1.7,8,5.5,-2,3.65,-2.6,"#35584e").box(7,1.1,4.4,-2,5.3,-2.6,"#f6efe0").taper(9.6,7,1.7,3.6,1.2,-2,6.3,-2.6,"#35584e").box(4,.3,.5,-2,8,-2.6,"#6f4428"),n.cyl(2.7,2.9,.3,5.6,.15,3.6,"#9aa19c",14).cyl(2.4,2.4,.06,5.6,.42,3.6,"#5cc3c9",14);for(let e=0;e<9;e++)n.ball(.35+ee()*.2,5.6+2.8*Math.cos(e*.7),.35,3.6+2.8*Math.sin(e*.7),"#8b918d",0);for(let e=0;e<5;e++)n.cyl(.6,.6,.1,-2+e*.4,.15,2.8+e*1,"#d9d4c6",9);for(let e=0;e<12;e++){let i=6+e%6*.45,s=-5+(e>5)*.7;n.cyl(.09,.09,4+ee()*1.4,i,.15,s,"#7fa84a",6).ball(.45,i,4.4+ee(),s,"#6cae4d",0)}n.box(.7,.9,.7,1.8,.15,5.4,"#9aa19c").lamp(.3,1.8,1.25,5.4).taper(1.2,1.2,.5,.2,.2,1.8,1.5,5.4,"#7f8783"),n.tree(-7,5,.7,.15);return}le(n,18,15,"#8fbf6b"),n.box(9,.3,7,-1.6,.15,-2.6,an).box(6,2.9,4.4,-2.6,.45,-3.4,"#a86f42");for(let e=0;e<7;e++)n.box(6.04,.06,4.44,-2.6,.8+e*.38,-3.4,"#8a5832");n.taper(7.4,5.8,1.5,4,.3,-2.6,3.35,-3.4,"#35584e").door(-3.8,.45,-1.16,"#6f4428").win(-1.4,1.5,-1.18,1.2,1,{frame:"#6f4428"}).cyl(.2,.2,1.4,-4.4,4,-4,"#7f8783",8),n.cyl(1.7,1.8,.9,4.6,.15,-1,an,16).cyl(1.5,1.5,.06,4.6,1,-1,"#7ddbe8",16);for(let e=0;e<4;e++)n.cyl(.55,.55,.1,-2.6+e*.5,.15,1.8+e*1.2,"#d9d4c6",9);n.lamp(.26,1.2,1.1,2.2).box(.5,.8,.5,1.2,.15,2.2,"#9aa19c").tree(-7,4,.7,.15).bush(6.6,4.6,.6,.15)}var jc=(n,t,e)=>n.at(t,.4,e,0,i=>i.box(.8,.22,2,0,0,0,"#2c363d").box(.62,.03,1.7,0,.22,.05,"#59656c").box(.08,1.2,.08,-.36,.2,-.8,"#cfd6d8").box(.08,1.2,.08,.36,.2,-.8,"#cfd6d8").box(.9,.4,.1,0,1.3,-.8,"#2c363d")),eh=(n,t,e)=>n.at(t,.4,e,0,i=>i.add(new Ce(.42,.42,.12,16).rotateZ(X/2),0,.45,-.5,K).box(.1,.9,.1,0,.2,.35,"#2c363d").box(.3,.1,.4,0,1.1,.35,"#2c363d").box(.1,1,.1,0,.3,-.4,"#cfd6d8").box(.6,.08,.1,0,1.3,-.4,"#2c363d").box(.7,.08,1.3,0,0,0,"#2c363d")),nh=(n,t,e)=>{n.box(2.6,.1,.5,t,.8,e,"#2c363d").box(2.6,.1,.5,t,1.4,e,"#2c363d").box(.1,1.2,.5,t-1.25,.4,e,"#2c363d").box(.1,1.2,.5,t+1.25,.4,e,"#2c363d");for(let i=0;i<2;i++)for(let s=0;s<4;s++)n.box(.42,.24,.34,t-.95+s*.62,.9+i*.6,e,[K,Xt,zt,Vi][s])};function Dg(n,t){le(n);let e="#dfe8d8";if(!t){Xi(n,11,8,e,"#6d7a80"),jc(n,-3.6,-3),jc(n,-2.1,-3),eh(n,-.2,-3),nh(n,3.4,-4.2),n.box(1.8,.06,.8,.6,.4,.8,zt).box(1.8,.06,.8,3,.4,.8,K).ball(.45,-3.8,.85,.8,Xt,2),cn(n,7,4.4,.15);return}Xi(n,16,11,e,"#6d7a80");for(let i=0;i<5;i++)jc(n,-6.4+i*1.5,-4.4);for(let i=0;i<3;i++)eh(n,2+i*1.3,-4.4);nh(n,-5.6,-.6),n.box(1,.5,2,-2.6,.4,-.4,K).box(2.2,.08,.08,-2.6,1.7,-1.1,"#cfd6d8").box(.08,1.3,.08,-3.3,.4,-1.1,"#2c363d").box(.08,1.3,.08,-1.9,.4,-1.1,"#2c363d");for(let i of[-3.6,-1.6])n.add(new Ce(.4,.4,.16,14).rotateZ(X/2),i,1.74,-1.1,"#2c363d");n.box(6,.08,6,4.4,.4,.8,"#2c5d8f");for(let i of[2,6.8])for(let s of[-1.6,3.2])n.box(.2,1.5,.2,i,.4,s,i===s?K:"#ffffff");for(let i of[.8,1.2,1.6])n.box(4.8,.06,.06,4.4,i,-1.6,"#ffffff").box(4.8,.06,.06,4.4,i,3.2,"#ffffff").box(.06,.06,4.8,2,i,.8,"#ffffff").box(.06,.06,4.8,6.8,i,.8,"#ffffff");n.cyl(.36,.36,1.2,-.2,1.9,1,K,12).box(.04,1,.04,-.2,3.1,1,"#2c363d");for(let i=0;i<3;i++)n.box(1.8,.06,.8,-6,.4,1.6+i*1,[zt,Xt,K][i]);for(let i of[-6,-3,0,3,6])n.glow(.2,.08,9,i,3.95,-1);n.box(6,1.3,.14,0,4.2,4.6,K).sign("FITNESS",5.6,1.1,K,"#ffffff",0,4.85,4.7);for(let i of[-7.6,7.6])cn(n,i,6,.15,1.2)}function Ng(n,t){if(t){le(n,18,15,ki);for(let e=1;e<4;e++){let i=e*3;n.box(17.4,.4,14.4,0,i,0,"#c4c6c2"),n.sides(17.4,14.4,(s,r,o)=>s.box(o,.9,.2,0,i+.4,r-.1,e===3?Xt:"#e6e4dc"))}for(let e of[-8.3,-2.8,2.8,8.3])for(let i of[-6.8,0,6.8])n.box(.55,9,.55,e,.15,i,"#aeb1ad");for(let e=0;e<6;e++)n.box(.1,.03,4.4,-7+e*2.8,9.4,-4.6,"#ffffff");[[-5.6,K],[0,"#f4f1ea"],[2.8,"#2c5d8f"]].forEach(([e,i])=>n.at(e,9.4,-4.4,X/2,s=>We(s,i))),[[-5.4,0],[.2,0],[5.6,0],[-3,1],[3,1]].forEach(([e,i])=>n.at(e,i?3.4:.15,3.4,X/2,s=>We(s,ue(["#5a6670","#1d8f94","#e9a820","#ffffff"])))),n.box(3,3.4,3,7,9.4,5.4,"#e6e4dc").box(3.3,.3,3.3,7,12.8,5.4,Xt).sign("P",1.8,1.8,"#2c5d8f","#ffffff",7,11.2,6.94);return}le(n,18,15,ki);for(let e=0;e<=5;e++)n.box(.12,.03,5,-7+e*2.8,.15,-3,"#ffffff");[[-5.6,K],[-2.8,"#ffffff"],[2.8,"#2c5d8f"]].forEach(([e,i])=>n.at(e,.15,-3,X/2,s=>We(s,i)));for(let e of[-7.4,0,7.4])n.box(.3,3.2,.3,e,.15,-5.8,"#cfd6d8");n.slab([[-3.6,0],[3.2,.9],[3.2,1.2],[-3.6,.3]],16,0,0,0,zt).fixLast(0,3.3,-3),n.box(.24,3,.24,7.6,.15,5,"#cfd6d8").sign("P",1.5,1.5,"#2c5d8f","#ffffff",7.6,3.4,5.2,.16).hedge(12,.8,-1.6,6.6,.15)}function Fg(n,t){le(n,18,15,"#8fcb6b");let e="#a86bc8";if(n.box(t?7:6,3.2,t?7:5.4,-4.8,.15,-3.2,"#fbe3a0"),n.at(-4.8,0,-3.2,0,s=>{let r=t?7:6,o=t?7:5.4;s.hip(r+1,o+1.01,2,.3,0,3.35,0,K).door(-1.4,.15,o/2+.02,zt).win(1.2,1,o/2+.02,1.7,1.4,{frame:"#ffffff"}).at(r/2,0,0,X/2,a=>a.win(-1.1,1,.02,1.3,1.4).win(1.1,1,.02,1.3,1.4))}),n.cyl(1.7,1.8,.3,3.2,.15,4.4,an,6).cyl(1.5,1.5,.06,3.2,.4,4.4,"#f0dca4",6).cone(.3,.4,3.4,.45,4.2,"#e2c27c",8).cyl(.16,.12,.3,2.7,.45,4.8,K,8),(s=>{n.at(s,.15,-4.6,0,r=>{for(let o of[-1.8,1.8])r.slab([[-.9,0],[-.75,0],[.08,2.8],[-.08,2.8]],.12,0,0,0,zt).fixLast(o,0,0).slab([[.9,0],[.75,0],[-.08,2.8],[.08,2.8]].reverse(),.12,0,0,0,zt).fixLast(o,0,0);r.box(3.8,.14,.14,0,2.75,0,zt);for(let o of[-.8,.8])r.box(.7,.08,.3,o,.7,0,K).box(.04,2,.04,o-.3,.75,0,"#55606a").box(.04,2,.04,o+.3,.75,0,"#55606a")})})(4.4),t){n.box(7.4,.06,5,3.6,.15,0,"#e9b36b");for(let[s,r]of[[1.4,K],[5,e]]){for(let o of[-.8,.8])for(let a of[-.8,.8])n.box(.16,3.4,.16,s+o,.15,a,"#ffffff");n.box(1.9,.14,1.9,s,1.7,0,Xt).cone(1.6,1.4,s,3.5,0,r,4)}n.box(1.8,.14,.9,3.2,1.7,0,an),n.at(5,0,1,-X/2,s=>s.slab([[0,0],[2.6,-1.5],[2.6,-1.3],[0,.2]],.8,0,1.75,0,zt));for(let s=0;s<5;s++)n.box(.7,.08,.12,.2,.4+s*.32,0,"#ffffff");n.cyl(1.6,1.6,.16,-3.2,.3,4.6,"#ffffff",18).cyl(1.62,1.62,.08,-3.2,.4,4.6,e,18);for(let s=0;s<4;s++)n.box(.08,.7,.08,-3.2+Math.cos(s*1.57)*1.2,.46,4.6+Math.sin(s*1.57)*1.2,K);for(let s of[4.6,8])n.box(.16,2.6,.16,s,.15,6.4,"#ffffff");n.box(4.4,1.2,.16,6.3,1.9,6.4,e).sign("KIDS CLUB",4.2,1,e,"#ffffff",6.3,2.5,6.5),Eo(n,-8,1.6,.15)}for(let s=0;s<15;s++)n.box(.7,.9,.12,-8+s*1.15,.15,7.2,[K,Xt,zt,e][s%4]);n.tree(-7.8,4.6,.7,.15)}function Og(n,t){le(n);let e=t?"#22394a":"#3f5a53",i=t?"#a5673f":"#c49a6c";if(!t){Xi(n,11,8,e,"#7a4f35",0,-1,"#d9a441"),vo(n,2.8,-2.6,-3.4,0,i),vo(n,2.8,-2.6,.4,X,i),n.box(1.6,.4,.9,-2.6,.4,-1.5,"#3a2a22"),Ao(n,3,.8,3.2,.4,-3.6,"#3a2a22",th);for(let s=0;s<3;s++)n.cyl(.24,.24,.08,2.2+s,1.1,-2.4,i,10).cyl(.04,.14,.7,2.2+s,.4,-2.4,Xt,6);Wi(n,-2.6,2.9,-1.5),Wi(n,3.2,2.9,-3.2),cn(n,4.6,1.6),cn(n,-7,4.4,.15);return}Xi(n,16,11,e,"#7a4f35",0,-1,"#d9a441"),n.box(6.4,.03,4.6,-4,.4,-.6,"#8c2f3c"),vo(n,3.4,-4,-2.6,0,i),vo(n,3.4,-4,1.4,X,i),gi(n,-6.6,-.6,X/2,i),gi(n,-1.4,-.6,-X/2,i),n.box(2,.4,1,-4,.4,-.6,"#3a2a22"),Ao(n,5.6,.9,4,.4,-4,"#3a2a22",th),n.box(5.6,2.8,.4,4,.4,-6,"#3a2a22");for(let s=0;s<3;s++){n.glow(5.2,.05,.2,4,1.35+s*.7,-5.72);for(let r=0;r<12;r++)n.cyl(.08,.08,.36,1.6+r*.43,1.4+s*.7,-5.72,ue(["#4f9a4a",Xt,K,"#5fb3c4"]),6)}for(let s=0;s<5;s++)n.cyl(.24,.24,.08,1.9+s*1.05,1.1,-2.8,i,10).cyl(.04,.14,.7,1.9+s*1.05,.4,-2.8,Xt,6);n.at(4.6,.4,1.2,-.4,s=>s.slab([[-1.2,0],[1.1,0],[1.1,.7],[.2,1.6],[-1.2,1.5]].map(([r,o])=>[r,-o]),.35,0,0,0,"#1c2328"));{let s=n.b.pop();s.applyMatrix4(n.m.clone().invert()),s.computeBoundingBox();let r=s.boundingBox.getCenter(new O);s.translate(-r.x,-r.y,-r.z),s.rotateX(-X/2),s.translate(4.6,1.3,1.2),s.applyMatrix4(n.m),n.b.push(s)}n.box(.12,.8,.12,3.8,.4,.7,"#1c2328").box(.12,.8,.12,5.4,.4,.7,"#1c2328").box(.12,.8,.12,4.6,.4,2,"#1c2328").box(1.7,.08,.4,4.6,1.2,2.5,"#ffffff").box(1,.5,.45,4.6,.4,3.2,"#1c2328");for(let[s,r]of[[-4,-.6],[3,-3.4],[5,-3.4],[4.6,1.2]])Wi(n,s,3,r,.28);n.box(7,1.2,.14,0,4.2,4.6,"#22394a").sign("LOUNGE",6.6,1,"#22394a","#f3d58c",0,4.8,4.7);for(let s of[-7.6,7.6])n.topiary(s,6,.9,.15)}function Bg(n,t){if(!t){le(n),n.box(16,4.4,10,0,.15,-2,"#e9e4d8").box(16.3,.4,10.3,0,4.5,-2,Ge),n.at(0,4.9,-2,0,r=>{r.add(new Ce(4.6,4.6,14.6,20,1,!1,0,X).rotateZ(X/2).scale(1,.62,1),0,0,0,"#5f8fae");for(let o=0;o<7;o++)r.add(new dn(4.65,.13,5,16,X).scale(1,.62,1).rotateY(X/2),-7.2+o*2.4,0,0,"#ffffff")});for(let r=0;r<7;r++)r!==3&&n.pane(-6.6+r*2.2,2.3,3.06,1.8,3.2).box(.2,4.2,.4,-7.7+r*2.2,.15,3.1,Ge);n.box(4.4,.35,3,0,3.7,4.4,Ge).pane(0,1.7,3.07,2.4,2.8).box(.1,2.8,.1,0,.3,3.12,"#ffffff").sign("BALLROOM",4.2,.8,Ge,"#ffffff",0,4.5,5.6,.1);for(let r of[-7.5,-5,5,7.5])n.box(1.4,.7,1.4,r,.15,5.8,"#c9c1b0").bush(r,5.8,.75,.7,"#ffffff");n.sides(16,10,(r,o,a)=>{for(let c of[-3,0,3])r.win(c,1.3,o+.02,1.6,1.9)},"n");return}le(n,18,15,"#e7dcc6");let e="#f1e3c6",i="#ffffff",s="#d9a441";n.box(16,7,10,0,.15,-2,e).box(16.3,.9,10.3,0,.15,-2,"#cdb88d").box(17,.5,11,0,7,-2,i).box(16,.8,10,0,7.5,-2,e).box(16.4,.2,10.4,0,8.3,-2,i),n.at(0,0,-2,0,r=>{r.sides(16,10,(o,a,c,l)=>{let f=l==="s"||l==="n"?5:3;for(let h=0;h<f;h++){let u=(h-(f-1)/2)*3;l==="s"&&!u||o.arch(u,1.2,a+.03,1.8,3.4,i).box(.4,6,.25,u+1.5,.9,a+.05,i).box(.4,6,.25,u-1.5,.9,a+.05,i)}}),r.cyl(3.9,4.1,1.6,0,8.4,0,i,24);for(let o=0;o<12;o++)r.at(0,0,0,o*X/6,a=>a.pane(0,9.2,4.12,1.1,1));r.dome(3.9,0,10,0,"#4f9187");for(let o=0;o<8;o++)r.at(0,10,0,o*X/4,a=>a.add(new dn(3.92,.08,5,12,X/2),0,0,0,s));r.finial(0,13.8,0,1.1).glow(15.8,.1,.1,0,6.88,5.4);for(let o of[-7.6,7.6])for(let a of[-4.6,4.6])r.finial(o,8.5,a,.9)});for(let r of[-2.6,2.6])n.cyl(.3,.35,4.6,r,.5,5,i,12);n.box(7,.35,3,0,.15,4.6,i).box(6.6,.7,3,0,5.1,4.4,i).box(6.8,.2,3.2,0,5.8,4.4,s).arch(0,.5,3.06,2,2.8,s).lamp(.34,0,4.3,4.4).sign("BALLROOM",5,.6,e,"#6b4a1e",0,5.45,5.94).box(2.4,.05,3,0,.16,6,"#8c2f3c");for(let r of[-7.4,-5,5,7.4])n.topiary(r,5.6,.8,.15)}var Mo=["#e4586a","#f0b429","#ffffff","#a86bc8","#f08aa8"],Qc=(n,t,e,i,s,r=.15,o=1.7)=>{n.box(t,.4,e,i,r,s,"#a8653f").box(t-.2,.06,e-.2,i,r+.38,s,"#5a3d2a");for(let a=0;a<t*e*o;a++){let c=i+(ee()-.5)*(t-.4),l=s+(ee()-.5)*(e-.4),f=.2+ee()*.35;n.cyl(.03,.03,f,c,r+.42,l,"#3f8a4d",4).ball(.15+ee()*.07,c,r+.5+f,l,ue(Mo),0)}},zg=(n,t,e,i,s,r,o=9)=>{for(let a=0;a<=o;a++){let c=a/o;n.lamp(.1,t+(i-t)*c,r-.6*Math.sin(c*X),e+(s-e)*c)}};function Vg(n,t){let e="#c27a55";if(!t){le(n,18,15,"#7cbc5b"),n.box(11,.1,8,-1,.15,-1,e);for(let r=0;r<10;r++)n.box(11,.02,.06,-1,.25,-4.6+r*.8,"#a8643f");for(let r=0;r<5;r++)n.cyl(.6,.6,.08,-1+Math.sin(r)*.3,.15,3.8+r*.85,"#d9d4c6",9);for(let r=0;r<10;r++)n.box(.1,2.6,.08,-6+r*1.1,.2,-5.1,"#ffffff");for(let r=0;r<4;r++)n.box(10.1,.1,.08,-1,.7+r*.6,-5.06,"#ffffff");for(let r=0;r<34;r++)n.ball(.24+ee()*.2,-6+ee()*10,.5+ee()*2.3,-4.95,r%3?"#4f9a4a":ue(Mo),0);Qc(n,1.3,7,-7.4,-1),Qc(n,1.3,7,5.4,-1),n.table(-3.6,-1.8,.25,"#2f5d46").table(1.6,-2,.25,"#2f5d46").table(-1,1.4,.25,"#2f5d46").parasol(-3.6,-1.8,"#2f5d46",.25).tree(7.4,-5,.8,.15);for(let[r,o]of[[-6.2,2.8],[4.2,2.8]])n.cyl(.07,.07,3.5,r,.15,o,"#2c363d",6);zg(n,-6.2,2.8,4.2,2.8,3.6,11),n.cyl(.12,.3,.9,6.4,.15,4.6,"#e9e4da",10).cyl(.65,.3,.22,6.4,1.05,4.6,"#e9e4da",16).cyl(.52,.52,.03,6.4,1.25,4.6,"#5cc3d6",16);for(let r=0;r<5;r++)n.bush(-7.6+r*1.1,6.4,.42,.15,ue(Mo));return}le(n,18,15,"#7cbc5b");let i="#eadfc6",s="#ffffff";n.hedge(17.4,.7,0,-7,.15).hedge(.7,13.4,-8.5,0,.15).hedge(6,.7,-5.7,7,.15).hedge(6,.7,5.7,7,.15),n.box(2.2,.06,14,0,.15,.2,i).box(16.2,.06,2,0,.15,.6,i).cyl(3.2,3.2,.07,0,.15,.6,i,28),n.at(-4.9,0,-3.7,0,r=>{r.cyl(2.7,2.8,.4,0,.15,0,"#e9e4da",8).box(1.4,.2,.7,1.6,.15,2.2,"#e9e4da");for(let o=0;o<8;o++){let a=(o+.5)*X/4;r.cyl(.11,.11,2.8,2.35*Math.sin(a),.5,2.35*Math.cos(a),s,8),o!==0&&r.at(0,0,0,o*X/4,c=>c.box(1.8,.08,.08,0,1.3,2.2,s).box(1.8,.5,.04,0,.6,2.2,s))}r.cyl(2.8,2.8,.25,0,3.3,0,s,8).cone(3.1,1.9,0,3.55,0,"#4f9187",8).finial(0,5.3,0,.8).lamp(.22,0,3,0),r.cyl(.5,.5,.08,0,1.2,0,s,12).cyl(.06,.16,.7,0,.5,0,"#55606a",6)}),n.at(4.7,0,-3.4,0,r=>{let o=new Ce(1,1,.1,26);o.scale(3.2,1,2.3),r.add(o,0,.2,0,"#4fb0cf");for(let a=0;a<20;a++){let c=a*X/10;r.ball(.32+ee()*.16,3.25*Math.cos(c),.4,2.35*Math.sin(c),ue(["#9aa19c","#8b918d","#b0b5ae"]),0)}for(let[a,c]of[[-2,.6],[-1.4,-1],[2,.9],[1.8,-.7]])r.cyl(.4,.4,.03,a,.27,c,"#4f9a4a",10).ball(.14,a,.38,c,"#f08aa8",0);r.slab([[-2.9,0],[-1.4,.75],[0,1],[1.4,.75],[2.9,0],[2.9,-.2],[1.4,.55],[0,.8],[-1.4,.55],[-2.9,-.2]].reverse(),1.3,0,0,0,K);{let a=r.b[r.b.length-1];a.applyMatrix4(r.m.clone().invert()),a.rotateY(X/2),a.translate(0,.3,0),a.applyMatrix4(r.m)}for(let a of[-.6,.6])for(let c of[-2.2,-1.1,0,1.1,2.2])r.box(.1,.8,.1,a,1.2-c*c*.16,c,K)}),n.cyl(1.5,1.6,.5,0,.2,.6,"#e9e4da",20).cyl(1.25,1.25,.05,0,.67,.6,"#4fb0cf",20).cyl(.3,.5,1,0,.6,.6,"#e9e4da").cyl(.75,.2,.3,0,1.6,.6,"#e9e4da",14).finial(0,1.8,.6,.8);for(let[r,o]of[[-5.4,3.9],[5,3.9]])Qc(n,4.8,2.6,r,o,.15,2.2),n.topiary(r,o,.7,.5);for(let r=0;r<4;r++){let o=3.6+r*1.1;n.box(.14,2.7,.14,-1.35,.15,o,s).box(.14,2.7,.14,1.35,.15,o,s).at(0,2.8,o,0,a=>a.add(new dn(1.35,.09,5,12,X),0,0,0,s));for(let a=0;a<11;a++){let c=a*X/10;n.ball(.22+ee()*.14,1.4*Math.cos(c),2.85+1.4*Math.sin(c),o+(ee()-.5)*.7,a%2?"#4f9a4a":ue(Mo),0)}}for(let[r,o]of[[-2.7,2.2],[2.7,2.2],[-2.7,-1],[2.7,-1]])n.cyl(.06,.12,1.6,r,.15,o,"#2c363d",6).lamp(.2,r,1.95,o);for(let r of[-1,1])n.at(r*7.3,.2,.6,-r*X/2,o=>{o.box(1.8,.1,.5,0,.4,0,an).box(1.8,.5,.08,0,.6,-.26,an).box(.1,.4,.5,-.8,0,0,"#2c363d").box(.1,.4,.5,.8,0,0,"#2c363d")})}var tl=(n,t,e)=>{n.cyl(.05,.3,1.7,t,.15,e,"#55606a",8);for(let i=0;i<3;i++)for(let s=0;s<4;s++)n.at(t,.65+i*.45,e,s*X/2+.4,r=>r.box(.34,.3,.03,0,0,.24,ue([K,Xt,zt,"#ffffff","#5fb3c4"])))},ar=(n,t,e,i,s,r,o)=>n.box(t,t*.8,t,e,i,s,r).box(t+.03,t*.82,t*.18,e,i,s,o).box(t*.18,t*.82,t+.03,e,i,s,o).ball(t*.14,e-t*.12,i+t*.9,s,o,1).ball(t*.14,e+t*.12,i+t*.9,s,o,1);function Hg(n,t){let e="#2f4a5e";if(!t){le(n),n.box(8.4,3.7,6.4,0,.15,-2,Gi).box(8.6,.8,6.6,0,.15,-2,e),n.at(0,0,-2,X/2,i=>i.slab([[-3.9,0],[3.9,0],[0,2.7]],9.4,0,3.8,0,K));for(let i=0;i<9;i++)n.at(-4.2+i*1.05,0,-2,X/2,s=>s.slab([[-3.98,.05],[0,2.86],[3.98,.05],[3.8,-.03],[0,2.66],[-3.8,-.03]],.1,0,3.8,0,"#b8321f"));n.at(-1.6,0,1.4,0,i=>{i.box(4.2,.9,1.2,0,.15,.3,e).box(4.4,.16,1.4,0,1.05,.3,"#ffffff").pane(0,2.1,.92,3.9,1.9).box(4.4,.2,1.4,0,3.05,.3,"#ffffff");for(let r of[-2,-.7,.7,2])i.box(.12,1.9,.14,r,1.15,.92,"#ffffff");i.at(2.02,0,.3,X/2,r=>r.pane(0,2.1,.02,1.1,1.9));let s=7;for(let r=0;r<s;r++)i.slab([[0,0],[1.3,-.6],[1.3,-.85],[0,-.2]],4.6/s,0,0,0,r%2?K:"#ffffff").fixLast(-2.3+(r+.5)*4.6/s,4,.8)}),n.door(2.6,.15,1.24,K).lamp(.16,3.7,2.8,1.5),n.at(0,0,-2,X/2,i=>i.win(0,1.5,4.22,1.8,1.4)),n.box(3.6,.9,.14,2.2,3.1,1.95,e).sign("GIFTS",3.4,.75,e,"#ffdf95",2.2,3.55,2.04),n.box(1.4,3,1.1,-2.4,4.2,-3.2,"#a8553f").box(1.6,.2,1.3,-2.4,7.2,-3.2,Gi),tl(n,5.4,2.4),ar(n,.8,-5.6,.15,1.6,zt,Xt),ar(n,.55,-5.4,.15,2.7,Xt,K),n.box(1.5,.05,1.2,2.6,.15,2.4,"#8c2f3c"),cn(n,4.2,1.9,.15,.9),n.tree(-7.2,-4,.7,.15);return}le(n),n.box(15,4.6,9,0,.15,-2.2,Gi).box(15.3,.8,9.3,0,.15,-2.2,e).box(15.6,.4,9.6,0,4.7,-2.2,"#ffffff").box(15,.1,9,0,5.1,-2.2,"#8b8f90").at(0,0,-2.2,0,i=>{i.sides(15.6,9.6,(s,r,o)=>{s.box(o,.7,.2,0,5.05,r-.1,e)}),i.at(7.5,0,0,X/2,s=>{for(let r of[-2.6,0,2.6])s.arch(r,1.2,.03,1.6,1.9,"#ffffff")}).at(0,0,0,X,s=>{for(let r of[-5,-1.7,1.7,5])s.win(r,1.4,4.52,1.8,1.9)})});for(let i of[-5,5])n.store(4.4,i,.75,2.4,K,"#ffffff",2.4);n.box(5.6,7.2,3,0,.15,1.6,"#ffffff").pane(0,2.4,3.13,4.4,3.9).pane(0,5.6,3.13,4.4,1.6);for(let i of[-2.2,-.75,.75,2.2])n.box(.14,6.2,.16,i,.4,3.16,e);n.box(4.6,.3,.2,0,4.4,3.18,e).add(new Ce(2.8,2.8,3.2,22,1,!1,-X/2,X).rotateX(-X/2),0,7.35,1.6,"#8fc4d4").at(0,7.35,0,0,i=>{for(let s of[.02,1.6,3.2])i.add(new dn(2.85,.13,5,20,X),0,0,s,"#ffffff");for(let s=1;s<6;s++){let r=-2.8+s*.933;i.box(.07,Math.sqrt(2.8*2.8-r*r),.05,r,0,3.22,e)}}),n.box(6.4,1.3,.3,0,5.1,3.5,e).box(6.6,.12,.4,0,6.4,3.5,Xt).box(6.6,.12,.4,0,5,3.5,Xt).sign("GIFTS",6,1.1,e,"#ffdf95",0,5.75,3.67);for(let i=0;i<9;i++)n.lamp(.12,-2.8+i*.7,6.62,3.6);n.at(4.8,5.2,-3,0,i=>{i.cyl(1.9,2.2,.8,0,0,0,an,20).cyl(1.95,1.95,.15,0,.8,0,Xt,20).cyl(1.7,1.7,.12,0,.95,0,"#ffffff",20).cyl(.34,.44,1.9,.3,1,0,"#ffffff",12).cyl(.4,.42,.4,.3,1.5,0,K,12).cyl(.36,.38,.4,.3,2.3,0,K,12).cone(.5,.5,.3,3,0,K,12).pine(-.8,.1,.3,1).pine(.2,-1,.24,1),i.lamp(.2,.3,2.95,0);for(let s=0;s<10;s++)i.at(0,2.35,0,s*X/5,r=>r.add(new dn(1.85,.035,4,20,X*1.32).rotateZ(-X*.16),0,0,0,"#d5eef5"));for(let s=0;s<26;s++){let r=ee()*6.28,o=ee()*1.4;i.ball(.07,o*Math.cos(r),1.3+ee()*2.2,o*Math.sin(r),"#ffffff",0)}}),n.ac(-4.6,5.2,-4),tl(n,-3.3,4.6),tl(n,3.3,4.6),ar(n,1.1,-7,.15,4.4,K,Xt),ar(n,.7,-5.9,.15,5.2,zt,"#ffffff"),ar(n,.6,-6.9,1.03,4.4,Xt,K),n.box(2.6,.05,3,0,.15,5,"#8c2f3c"),Eo(n,7,4.6,.15);for(let i of[-1.9,1.9])n.topiary(i,6.3,.7,.15)}var Gg={bfast:["Breakfast room",Cg],pool:["Pool",Rg],conf:["Meeting rooms",Ig],dine:["Restaurant",Pg],roof:["Rooftop bar",Lg],spa:["Spa",Ug],gym:["Gym",Dg],park:["Parking garage",Ng],kids:["Kids club",Fg],lounge:["Executive lounge",Og],ball:["Ballroom",Bg],garden:["Garden terrace",Vg],shop:["Gift shop",Hg]},ph={motelWorn:["Worn motel","Starter",n=>jf(n,!1)],motelNew:["Refreshed motel","Starter",n=>jf(n,!0)],inn:["Corner inn","Starter",q1],business:["Business hotel","Starter",K1],grand:["Palace hotel","Old money",Q1],chateau:["Chateau","Old money",eg],manor:["Country manor","Old money",tg],gatehouse:["Gatehouse inn","Old money",ug],skybridge:["Sky pool towers","Modern",ng],stacked:["Stacked boutique","Modern",ig],designMotel:["Design motel","Modern",dg],deco:["Art deco tower","City style",sg],corner:["Corner hotel","City style",rg],walkUp:["Walk-up hotel","City style",pg],resort:["Beach tower","Resort",j1],palazzo:["Mediterranean palace","Resort",og],lodge:["Mountain lodge","Alpine",ag],skiInn:["Ski inn","Alpine",cg],summitLodge:["Summit lodge","Alpine",lg],bungalows:["Beach bungalows","Resort",mg],officeShop:["Rooms above a shop","Your office",gg],officeFloor:["A floor downtown","Your office",xg],towerRent:["Tower, rented","Your office",n=>Qf(n,!1)],towerOwn:["Tower, bought","Your office",n=>Qf(n,!0)],bank:["Bank","Places",_g],chalet:["Ski chalet","Places",fg],clockHall:["Clock hall","Places",hg],ballpark:["Ballpark","Places",Sg],auction:["Auction house","Places",yg],cityHall:["City hall","Places",bg],library:["Library you gave","Places",vg],hospital:["Hospital wing you gave","Places",Mg],ribbon:["Ribbon cutting","Big moments",wg],moving:["Moving day","Big moments",Tg],signLift:["Your sign goes up","Big moments",Eg],...Object.fromEntries(Object.entries(Gg).flatMap(([n,[t,e]])=>[[n,[t,"Add-ons",i=>e(i,!1)]],[n+"2",[t+", improved","Add-ons",i=>e(i,!0)]]])),cafe:["Coffee house","Buildings",n=>{le(n,12,14),n.box(10,7.6,9,0,.15,-1.5,"#5b7f86").box(10.2,.4,9.2,0,4,-1.5,"#f3ead6"),n.at(0,0,-1.5,0,t=>t.roof(10,9,7.7,"#f3ead6").grid(10,9,4.2,1,3,{gap:3,ww:1.5,wh:1.8}).ac(-2,8.2,-1)),n.store(4.6,-2.2,.15,3.05,"#8a5a34").store(1.9,3.8,.15,3.05,"#8a5a34").door(1.55,.15,3.05,"#8a5a34").sign("COFFEE",4,.8,"#3a2a22","#fff3cf",-2,4.75,3.2),n.table(-3.6,5,.15,"#8a5a34").table(0,5.2,.15,"#8a5a34").parasol(-3.6,5,"#8a5a34",.15),n.cyl(.6,.45,1.1,3.4,8.8,1.6,"#ffffff",16).cyl(.5,.5,.05,3.4,9.85,1.6,"#6b3f22",16).add(new dn(.32,.09,6,12),4.1,9.35,1.6,"#ffffff").box(1.6,.15,1.6,3.4,8.65,1.6,"#8a5a34"),n.bush(4.8,4.2,.5,.15,"#f0b429")}],shops:["Row of shops","Buildings",n=>{le(n,26,15),[[-8.5,8,7.4,"#d98f6c",K,"BOOKS"],[0,9,10.4,"#e8d7b4",zt,"MARKET"],[8.6,8.2,7.4,"#8fa7b5","#2c5d8f","FLOWERS"]].forEach(([t,e,i,s,r,o],a)=>n.at(t,0,-1.5,0,c=>{c.box(e,i,10,0,.15,0,s).box(e+.1,.4,10.1,0,3.9,0,"#f3ead6").grid(e,10,4.1,i>9?2:1,3,{gap:2.4,ww:1.2,wh:1.7,on:"sn"+(a===2?"e":a?"":"w")}).roof(e,10,i+.1,"#f3ead6"),c.ac(ee()*3-1.5,i+.55,-2),c.store(e-2.6,-.9,.15,5.05,r).door(e/2-1,.15,5.05,r).sign(o,3.6,.7,r,"#ffffff",-.6,4.65,5.2)}));for(let t=0;t<4;t++)n.box(1,.5,.7,6+t*1.2,.15,5.6,"#8a5a34").bush(6+t*1.2,5.6,.4,.6,["#e4586a","#f0b429","#ffffff","#a86bc8"][t]);for(let t=0;t<3;t++){n.box(1,.7,.8,-2.6+t*1.2,.15,5.6,"#a98560");for(let e=0;e<6;e++)n.ball(.17,-2.9+t*1.2+e%3*.3,.95,5.45+(e>2)*.3,[K,"#f08a24","#79b34a"][t],0)}}],townhouses:["Townhouses","Buildings",n=>{le(n,26,15),["#b8674a","#d9b778","#8f5a48","#a9b5a0"].forEach((t,e)=>n.at(-9.6+e*6.4,0,-1.5,0,i=>{let s=10.6+e%2*.8;i.box(6.3,s,10,0,.15,0,t).box(6.4,.9,10.1,0,.15,0,"#cfc4b0").box(6.5,.5,10.4,0,s,0,"#f3ead6").box(6,.2,9.6,0,s+.5,0,"#777d80");for(let r=0;r<3;r++)r?i.win(-1.7,1.9+r*3.2,5.02,1.2,1.8).win(1.7,1.9+r*3.2,5.02,1.2,1.8):i.win(1.3,1.9,5.02,1.8,1.9).box(2.2,.4,.4,1.3,1.4,5.3,"#6f4428").bush(.8,5.4,.3,1.7,"#e4586a").bush(1.8,5.4,.3,1.7,"#e4586a"),i.at(0,0,0,X,o=>o.win(-1.5,1.9+r*3.2,5.02,1.2,1.6).win(1.5,1.9+r*3.2,5.02,1.2,1.6));i.door(-1.7,1.2,5.05,ue([K,"#2f5d46",Ge])).box(2.2,.3,1,-1.7,3.8,5.4,"#f3ead6");for(let r=0;r<4;r++)i.box(1.7,.28,.4,-1.7,.15+(3-r)*.26,5.2+r*.4,"#d9d2c5").box(1.7,(3-r)*.26,.4,-1.7,.15,5.2+r*.4,"#c9c1b2");i.box(.9,1.7,.9,2,s+.5,-3,"#8f4731").lamp(.14,-.75,3,5.3),e===3&&i.at(0,0,0,X/2,r=>{for(let o=0;o<3;o++)r.win(-2,1.9+o*3.2,3.17,1.2,1.7).win(2,1.9+o*3.2,3.17,1.2,1.7)})}));for(let t of[-6.4,0,6.4])n.tree(t,6,.7,.15)}],office:["Office tower","Buildings",n=>{le(n,20,18);let t=14;n.box(15,t*3.1+5,13,0,.15,-1,"#4b7c98").box(16,4.6,14,0,.15,-1,"#dfe8ea"),n.at(0,0,-1,0,e=>{e.sides(15,13,(i,s,r)=>{let o=Math.round(r/1.9);for(let a=0;a<t;a++){i.box(r+.2,.28,.3,0,5+a*3.1,s,"#dfe8ea");for(let c=0;c<o;c++)i.pane((c-(o-1)/2)*r/o,6.8+a*3.1,s+.04,r/o-.25,2.4)}for(let a=0;a<=o;a++)i.box(.14,t*3.1,.26,-r/2+a*r/o,5,s,"#dfe8ea")}),e.roof(15,13,t*3.1+5.1,"#dfe8ea").ac(-3,t*3.1+5.6,-2).ac(0,t*3.1+5.6,-2).box(5,2.4,4,3.6,t*3.1+5.5,-1,"#b7c4c8").cyl(.08,.14,7,4,t*3.1+7.9,-1,K,6).lamp(.2,4,t*3.1+15,-1),e.sides(16,14,(i,s,r)=>{for(let o=0;o<4;o++)i.pane((o-1.5)*r/4,2.4,s+.04,r/4-.5,3.6)})}),n.box(5,.3,2.6,0,3.6,7.2,Ge);for(let e of[-7.5,7.5])n.box(2,.6,2,e,.15,7.7,"#c9c1b0").tree(e,7.7,.65,.6)}],flats:["Apartments","Buildings",n=>{le(n,22,17,"#8fbf6b"),n.box(22,.06,3,0,.15,6.9,Ln).box(18,19.4,11,0,.15,-1.5,"#e2c9a6").box(18.2,.8,11.2,0,.15,-1.5,"#b99a70"),n.at(0,0,-1.5,0,t=>{t.grid(18,11,.6,6,3.15,{gap:3,ww:1.4,wh:1.7,on:"enw"}).roof(18,11,19.5,"#a5583c").ac(3,20,-2);for(let e=0;e<6;e++)for(let i=0;i<5;i++){let s=-7.2+i*3.6,r=.5+e*3.15;!e&&i===2||(e&&i%2===0?(t.box(3.1,.2,1.5,s,r,6.2,"#f7f0e2").rail(3,s,r+.2,6.85,"#a5583c").pane(s,r+1.3,5.54,1.9,2.2).box(.08,2.2,.1,s,r+.2,5.56,"#fff"),ee()>.4&&t.bush(s+1,6.4,.3,r+.2,ue(["#e4586a","#f0b429"]))):t.win(s,r+1,5.52,1.4,1.7))}t.cyl(1.7,1.7,2.6,-5.5,21,-1.5,"#a98560",14).add(new Cn(2,1.2,14),-5.5,24.2,-1.5,"#6f5a44");for(let[e,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.box(.2,1.4,.2,-5.5+e,19.8,-1.5+i,"#6f4428");t.door(-.55,.3,5.6,"#2f5d46").door(.55,.3,5.6,"#2f5d46").box(3.6,.3,1.8,0,2.9,6.3,"#a5583c")}),n.tree(-9,6,.8,.15).tree(9,6,.75,.15)}],gas:["Gas station","Buildings",n=>{le(n,24,17,ki),n.box(9,3.9,6.5,-6,.15,-4.6,"#f3ead6").box(9.4,.8,6.9,-6,4,-4.6,K).ac(-7,4.8,-5).pane(-7.4,2,-1.3,4.4,2.4).box(.1,2.4,.1,-7.4,.8,-1.27,"#fff").door(-3.4,.15,-1.25,Ge).sign("SNACKS",3.6,.6,K,"#fff3cf",-6.6,4.4,-1.13),n.box(14,.9,8,3.6,5,2.4,"#ffffff").box(14.1,.35,8.1,3.6,5.15,2.4,K);for(let t of[-.6,7.8]){n.box(.5,4.9,.5,t,.15,2.4,"#cfd6d8").box(3.4,.2,1.4,t,.15,2.4,"#d9d2c5");for(let e of[-1,1])n.box(.8,1.7,.7,t+e,.35,2.4,K).box(.6,.5,.74,t+e,1.2,2.4,"#24343f");n.lamp(.25,t+1.5,4.95,2.4).lamp(.25,t-1.5,4.95,2.4)}n.at(3.4,.15,4.6,0,t=>We(t,"#2c5d8f")),n.box(.3,6,.3,10.8,.15,7,"#cfd6d8").box(2.6,2.6,.3,10.2,5.5,7,"#ffffff").sign("GAS",2.4,1.4,K,"#ffffff",10.2,7.2,7.17,.34)}],sedan:["Car","Vehicles",n=>We(n,K)],taxi:["Taxi","Vehicles",n=>{We(n,"#f0b51f"),n.box(.35,.25,.9,-.2,1.62,0,"#ffffff");for(let t of[.97,-.97])for(let e=0;e<12;e++)n.box(.18,.14,.02,-1.2+e*.2,.78+e%2*.14,t,"#22272c")}],shuttle:["Hotel shuttle","Vehicles",n=>{n.slab([[-2.9,.4],[2.9,.4],[2.95,1.3],[2.3,2.5],[2.1,2.6],[-2.9,2.6]],2.1,0,0,0,"#ffffff",.08).box(5.7,.35,2.14,0,.85,0,zt);for(let t of[1.07,-1.07])for(let e=0;e<5;e++)n.box(.85,.8,.04,-2.3+e*.98,1.5,t,"#2b3f4c");n.slab([[2.96,1.35],[2.36,2.42],[2.42,2.44],[3,1.37]],1.8,.02,0,0,"#2b3f4c"),Yi(n,1.9,1.05),n.box(.06,.22,.4,2.97,.8,.7,"#fff7d6").box(.06,.22,.4,2.97,.8,-.7,"#fff7d6").box(2.4,.3,1.5,-.6,2.6,0,"#cfd6d8").brand("STARLITE",2.6,.34,zt,"#ffffff",0,1.03,1.1)}],truck:["Delivery truck","Vehicles",n=>{n.box(4.4,2.5,2.2,-1.1,.75,0,"#f3ead6").box(4.42,.4,2.22,-1.1,1.6,0,"#e07a2e").slab([[1.2,.45],[3,.45],[3.05,1.3],[2.5,2.3],[1.2,2.3]],2,0,0,0,"#e07a2e",.07);for(let t of[1.02,-1.02])n.box(.8,.7,.04,1.9,1.4,t,"#2b3f4c");n.slab([[3.06,1.35],[2.56,2.2],[2.62,2.22],[3.11,1.37]],1.7,.02,0,0,"#2b3f4c").box(6,.25,1.8,-.2,.5,0,"#3a4147"),Yi(n,2,1.05)}],guest:["Guest with suitcase","People",n=>{So(n,"#e9a820","#2c4a66","#6b4026","#c68a5e"),n.box(.42,.6,.24,.55,.1,.1,K).box(.05,.5,.05,.42,.7,.1,"#55606a").box(.05,.5,.05,.68,.7,.1,"#55606a").box(.3,.05,.05,.55,1.18,.1,"#55606a").cyl(.33,.33,.04,0,1.68,0,"#f3e2b8",14).cyl(.2,.22,.16,0,1.7,0,"#f3e2b8",12)}],bellhop:["Bellhop with cart","People",n=>{So(n,K,"#24303a","#2c221e","#8d5b3c"),n.cyl(.17,.17,.16,0,1.68,0,K,12).box(.06,.5,.02,0,.92,.19,Xt),n.at(1.4,0,0,0,t=>{t.box(1.5,.1,.8,0,.22,0,"#8c2f3c");for(let e of[-.7,.7]){t.cyl(.035,.035,1.4,e,.3,0,Xt,6);for(let i of[-.3,.3])t.ball(.11,e*.85,.11,i,"#22272c",1)}t.add(new dn(.7,.035,5,14,X),0,1.7,0,Xt).box(.55,.5,.4,-.3,.32,0,"#2c5d8f").box(.45,.36,.4,.32,.32,0,"#a98560").box(.4,.3,.35,-.25,.82,0,zt)})}],housekeeper:["Housekeeper with cart","People",n=>{So(n,zt,zt,"#8b8b8b","#f0c9a4"),n.box(.36,.5,.05,0,.72,.27,"#ffffff").at(1.3,0,0,0,t=>{t.box(1.2,.8,.6,0,.2,0,"#e6e4dc").box(1.24,.06,.64,0,1,0,"#8b9498").box(.45,.28,.45,-.3,1.06,0,"#ffffff").box(.4,.2,.4,.3,1.06,0,"#a9d9e0").cyl(.05,.05,.3,.1,1.06,.2,"#5fae52",6).box(.3,.7,.5,.75,.3,0,"#e9a820");for(let e of[-.45,.45])t.ball(.1,e,.1,.25,"#22272c",1).ball(.1,e,.1,-.25,"#22272c",1)})}],tree:["Street tree","Street",n=>n.box(2.2,.12,2.2,0,0,0,"#8a6a48").tree(0,0,1,.1)],palm:["Palm","Street",n=>n.palm(0,0,1)],pine:["Pine","Street",n=>n.pine(0,0,1)],lamp:["Street lamp","Street",n=>n.cyl(.22,.3,.5,0,0,0,"#2c363d").cyl(.07,.1,4.4,0,.5,0,"#2c363d",8).box(1.8,.08,.08,0,4.7,0,"#2c363d").cyl(.1,.26,.22,-.85,4.45,0,"#2c363d").cyl(.1,.26,.22,.85,4.45,0,"#2c363d").lamp(.22,-.85,4.36,0).lamp(.22,.85,4.36,0).ball(.13,0,5,0,Xt)],bench:["Bench and planter","Street",n=>{for(let t=0;t<4;t++)n.box(2.2,.07,.13,0,.48,-.22+t*.16,"#a8713f");for(let t=0;t<3;t++)n.box(2.2,.13,.06,0,.66+t*.18,-.33,"#a8713f");for(let t of[-.9,.9])n.box(.08,.48,.6,t,0,0,"#2c363d").box(.08,.7,.07,t,.48,-.37,"#2c363d");n.box(1.1,.6,.9,2,0,0,"#c9c1b0").bush(2,0,.55,.55,"#e4586a")}],fountain:["Fountain","Street",n=>{n.cyl(3.8,4,.8,0,0,0,"#efe6d3",28).cyl(3.4,3.4,.06,0,.76,0,"#4fb9d3",28).cyl(.4,.7,1.7,0,.7,0,"#efe6d3",14).cyl(1.8,.5,.5,0,2.3,0,"#efe6d3",20).cyl(1.6,1.6,.04,0,2.79,0,"#7fd3e4",20).cyl(.2,.35,1,0,2.7,0,"#efe6d3").cyl(.8,.25,.35,0,3.6,0,"#efe6d3",16).ball(.26,0,4.15,0,Xt);for(let t=0;t<8;t++){let e=t*X/4;n.at(0,0,0,e,i=>i.slab([[1.7,2.7],[2.2,2.5],[2.5,1.7],[2.6,.8],[2.45,.8],[2.3,1.7],[2.05,2.35],[1.7,2.55]],.16,0,0,0,"#c9eff6"))}}],busstop:["Bus stop","Street",n=>{n.box(5,.12,2,0,0,0,Ln);for(let t of[-2.2,2.2])n.box(.12,2.6,.12,t,.12,-.8,"#2c363d").box(.12,2.6,.12,t,.12,.5,"#2c363d");n.box(5,.14,1.9,0,2.7,-.1,zt).box(4.2,1.9,.05,0,.5,-.82,"#a9d9e0").box(2.8,.1,.5,-.5,.55,-.5,"#a8713f").box(.1,.45,.4,-1.6,.12,-.5,"#2c363d").box(.1,.45,.4,.6,.12,-.5,"#2c363d").box(.1,3.2,.1,2.9,0,.7,"#2c363d").sign("BUS",.9,.7,"#2c5d8f","#ffffff",2.9,2.9,.77,.14)}],hydrant:["Hydrant and mailbox","Street",n=>{n.cyl(.2,.22,.7,0,0,0,K).dome(.21,0,.7,0,K).cyl(.28,.28,.07,0,.1,0,K).box(.62,.16,.16,0,.4,0,"#cfd6d8"),n.box(.75,1,.65,1.6,.25,0,"#2c5d8f").add(new Ce(.325,.325,.75,14,1,!1,0,X).rotateZ(X/2),1.6,1.25,0,"#2c5d8f").box(.5,.07,.05,1.6,1.1,.33,"#16283a");for(let t of[1.3,1.9])for(let e of[-.25,.25])n.box(.07,.25,.07,t,0,e,"#16283a")}],crane:["Tower crane","Building work",n=>{n.box(5,.8,5,0,0,0,"#aeb1ad");let t="#f0b51f",e=(i,s,r)=>{for(let o=0;o<i;o++)r(o,s)};for(let i of[-.7,.7])for(let s of[-.7,.7])n.box(.18,34,.18,i,.8,s,t);for(let i=0;i<17;i++)for(let s=0;s<4;s++)n.at(0,.8+i*2,0,s*X/2,r=>r.box(1.4,.1,.1,0,0,.7,t).slab([[-.7,0],[-.58,0],[.7,2],[.58,2]],.08,0,0,.7,t));n.box(2.4,.5,2.4,0,34.8,0,"#55606a").box(1.6,1.9,1.5,1.3,35.3,1.2,"#ffffff").pane(1.3,36.4,1.98,1.2,1),n.box(26,.16,.16,10,35.4,.6,t).box(26,.16,.16,10,35.4,-.6,t).box(24,.16,.16,9,37,0,t);for(let i=0;i<13;i++)n.slab([[0,0],[.14,0],[1,1.6],[.86,1.6]],.1,-2.8+i*2,35.4,.3,t).slab([[1,1.6],[1.14,1.6],[2,0],[1.86,0]],.1,-2.8+i*2,35.4,.3,t).box(.1,.1,1.2,-2.8+i*2,35.4,0,t);n.box(.3,4.6,.3,0,35.3,0,t).box(7,.3,1.4,-5,35.3,0,t).box(2.4,2.2,1.6,-7.4,33.4,0,"#8b9498").slab([[0,0],[.1,0],[15,-2.8],[14.8,-2.8]],.08,0,39.8,0,"#3a4147").slab([[0,0],[-.1,0],[-7.6,-4.2],[-7.4,-4.2]],.08,0,39.8,0,"#3a4147").box(.07,14,.07,17,21.4,0,"#3a4147").box(1,.5,.5,17,21,0,K).box(3.6,.3,.5,17,19.6,0,"#d8553e").lamp(.22,0,40.1,0)}],site:["Hotel being built","Building work",n=>{xe(n,"#b89a72");for(let t=0;t<5;t++)if(n.box(26,.4,14,0,.15+t*3.3,-3,"#c4c6c2"),t<4)for(let e=0;e<6;e++)for(let i of[-9,-3,3])n.box(.6,3,.6,-12+e*4.8,.5+t*3.3,i,"#aeb1ad");for(let t=0;t<6;t++)for(let e of[-9,-3,3])for(let i of[-.15,.15])n.box(.06,1.5,.06,-12+t*4.8+i,13.7,e,"#a5583c");for(let t=0;t<5;t++)n.box(4,2.9,.3,-9.6+t*4.8,.55,-9.7,"#d98f6c").box(4,2.9,.3,-9.6+t*4.8,.55,3.7,t%2?"#d98f6c":"#e8d7b4");for(let t=0;t<3;t++)n.box(4,2.9,.3,-9.6+t*4.8,3.85,3.7,"#d98f6c");for(let t=0;t<=8;t++)for(let e of[5,6.4])n.cyl(.07,.07,15,-13+t*3.25,.15,e,"#e07a2e",6);for(let t=1;t<5;t++)n.box(26.4,.14,1.4,0,t*3,5.7,"#b48a5e").box(26.4,.08,.08,0,t*3+1.1,6.4,"#e07a2e");for(let t=0;t<4;t++)n.slab([[0,0],[.12,0],[3.25,3],[3.13,3]],.08,-13+t*6.5,.15+t*3,6.5,"#e07a2e");n.sides(41,31,(t,e,i)=>{for(let s=0;s<i/4-1;s++)t.box(3.9,1.6,.12,-i/2+2.1+s*4,.15,e,s%2?"#ffffff":zt)}),n.box(6,2.7,2.6,15.5,.15,6,"#2c5d8f").box(6.1,.2,2.7,15.5,2.85,6,"#ffffff").at(15.5,0,6,0,t=>t.win(-1.5,1.1,1.32,1.3,1).door(1.5,.15,1.32,"#ffffff")),n.add(new Cn(2.4,1.7,10),-15,1,10.5,"#d9b778").box(3,.9,1.6,-9,.15,11,"#a5583c").box(2.6,.8,1.4,-9,1.05,11,"#b8674a");for(let t=0;t<6;t++)n.box(5,.2,.3,0,.15+Math.floor(t/3)*.25,10.5+t%3*.5,"#c99a5e")}]};function Yi(n,t,e){for(let i of[-t,t])for(let s of[-e,e])n.add(new Ce(.4,.4,.24,14).rotateX(X/2),i,.4,s-Math.sign(s)*.08,"#22272c").add(new Ce(.2,.2,.26,10).rotateX(X/2),i,.4,s-Math.sign(s)*.07,"#cfd6d8")}function We(n,t){n.slab([[-2.15,.35],[2.15,.35],[2.2,.75],[1.95,.98],[1.05,1.08],[-1.7,1.12],[-2.15,1]],1.86,0,0,0,t,.08).slab([[-1.65,1.05],[1.15,1.05],[.5,1.62],[-1.15,1.62]],1.62,0,0,0,"#2b3f4c",.05).box(1.55,.07,1.5,-.33,1.63,0,t).box(.09,.55,1.68,-.3,1.07,0,t),Yi(n,1.35,.92);for(let e of[-.62,.62])n.box(.07,.16,.36,2.22,.68,e,"#fff7d6").box(.07,.16,.36,-2.22,.78,e,"#b3261a");n.box(.08,.14,1.7,2.2,.4,0,"#cfd6d8")}function So(n,t,e,i,s){for(let r of[-.11,.11])n.box(.17,.68,.2,r,.05,0,e).box(.18,.08,.3,r,0,.04,"#2a2422");n.cyl(.2,.26,.62,0,.7,0,t,10).ball(.2,0,1.52,0,s,2).add(new rr(.215,12,6,0,X*2,0,X*.5),0,1.54,-.03,i);for(let r of[-.3,.3])n.cyl(.065,.06,.55,r,.72,.03,t,7).ball(.07,r,.7,.03,s,1)}var Wg={motelWorn:1,motelNew:1,inn:2,business:3,gatehouse:1,manor:2,grand:3,chateau:3,designMotel:1,stacked:2,skybridge:3,walkUp:1,corner:2,deco:3,bungalows:1,palazzo:2,lodge:2,resort:3,skiInn:1,summitLodge:3},ih={roof:[0,.14,0,14,3.4,11,.5],roof2:[0,.14,0,14,3.6,11,.55],park:[0,.14,-3,17,3.2,7,.4],park2:[0,.14,0,17.3,8.9,14.3,.45]},ox=Object.entries(ph).map(([n,[t,e]])=>({id:n,name:t,group:e,size:Wg[n]})).sort((n,t)=>n.group===t.group&&n.size&&t.size?n.size-t.size:0);function Zi(n){wo=11+n.length*97+n.charCodeAt(0);let t=new Ne;return ph[n][2](t),ih[n]&&t.room(...ih[n]),t.done(n)}var kg={round:null,square:[[-2,0],[2,0],[2,4.4],[-2,4.4]],cut:[[-1.1,0],[1.1,0],[2.1,1],[2.1,3.4],[1.1,4.4],[-1.1,4.4],[-2.1,3.4],[-2.1,1]],lean:[[-2.3,0],[1.5,0],[2.3,4.4],[-1.5,4.4]],peak:[[-2,0],[2,0],[2,3.6],[1.1,4.7],[-1.1,4.7],[-2,3.6]],tilt:[[-2,.15],[2,-.15],[2,4.1],[-2,4.4]]};function Co(n,t=1){let e=kg[n.plate]||Array.from({length:20},(l,f)=>{let h=f*X/10,u=Math.cos(h),d=Math.sin(h);return[2.1*Math.sign(u)*Math.abs(u)**.55,2.2+2.2*Math.sign(d)*Math.abs(d)**.55]}),i=new Ne;i.box(1.5,.3,1.5,0,0,0,"#c9c1b0").box(.45,3.4,.45,0,0,0,"#2c363d").at(0,3.2,0,0,l=>l.slab(e.map(([f,h])=>[f*1.09,2.2+(h-2.2)*1.09]),.5,0,0,0,"#ffffff"));let s=i.done("plate"),r=new fo(new Di(e.map(l=>new xt(...l)))),o=r.attributes.position,a=r.attributes.uv;for(let l=0;l<o.count;l++)a.setXY(l,o.getX(l)/5+.5,(o.getY(l)+.3)/5);r.translate(0,3.2,.27);let c=new Ee(r,hh(1,1,(l,f,h)=>{l.fillStyle=n.color,l.fillRect(0,0,f,h),n.mark&&nl(l,n.mark,f/2,h*.5,f*.054,"#ffffff")}));return c.name="sign",c.receiveShadow=!0,s.add(c),s.rotation.y=X/4,s.scale.setScalar(t),s}function Ro(n,t){let e=new Set;if(n.traverse(i=>{let s=i.userData.sign;if(!s||!s.kind)return;let r=s.kind==="hotel",o=String((r?t.name:t.company||t.name)||s.text).toUpperCase();r&&s.h>s.w*1.6&&(o=o.replace(/^THE /,"")),r||(o=s.text.replace(In,o));let a=r||s.bg===K||s.bg===Ge;i.material=uh({...s,text:o,bg:a&&t.color||s.bg,fg:a?"#ffffff":s.fg,logo:a?t.mark:null}),r||e.add(i.parent)}),t.color)for(let i of e)/^(office|tower|signLift)/.test(i.name)&&mh(i.getObjectByName("body"),K,t.color);return n}function mh(n,t,e){let i=n.geometry=n.geometry.clone(),s=i.attributes.color,r=new $t(t),o=new $t(e);for(let a=0;a<s.count;a++){let c=s.getX(a)/r.r;c>.5&&c<1.02&&Math.abs(s.getY(a)-r.g*c)<.012&&Math.abs(s.getZ(a)-r.b*c)<.012&&s.setXYZ(a,Math.min(1,o.r*c),Math.min(1,o.g*c),Math.min(1,o.b*c))}}var Xg={motelWorn:"#b9a88b",motelNew:Gi,inn:"#a9573d",business:"#c96a35",gatehouse:"#d8cbb0",manor:"#a4553f",grand:"#ecd9b2",chateau:"#e9e2d2",designMotel:"#b27a45",stacked:"#b27a45",skybridge:"#2d4a5c",walkUp:"#8f4a3a",corner:"#9c4a38",deco:"#e6d6b4",bungalows:"#fff6e3",palazzo:"#f2c99a",lodge:$n,skiInn:$n,summitLodge:$n,resort:zt},gh=(n,t,e)=>{let i=n.getObjectByName("body");return mh(i,Xg[t],e),i.userData.own=1,n};function xh(n){let t=n.getObjectByName("body"),e=t.geometry=t.geometry.clone(),i=e.attributes.color;t.userData.own=1;for(let s=0;s<i.count;s++){let r=i.getX(s),o=i.getY(s),a=i.getZ(s),c=(r+o+a)/3*.62;i.setXYZ(s,r*.5+c*.5,o*.5+c*.47,a*.5+c*.4)}return n}function cl(n){n.traverse(t=>{t.name==="sign"&&t.material!==t.userData.shared&&(sl.delete(t.material),t.material.map.dispose(),t.material.dispose())})}var Rn={w:71.6,d:36.8,x:14.8,z:0};var Yg=.78,_h=n=>[28.7+n%2*14.5,.15,-12+Math.floor(n/2)*12],sh={inn:[0,17.4,-3,.74],business:[-3,59.1,-5,1],corner:[9,36.2,-2.4,.78],stacked:[-2,53.8,-7,.76],skybridge:[14,83.8,-7,.68],grand:[12,37.3,-9,.8]};var rh={},oh=n=>{let t=(rh[n]=rh[n]||Zi(n)).clone();return t.traverse(e=>{e.name==="sign"&&(e.userData.shared=e.material)}),t};function Zg(n){wo=77;let t=new Ne;t.box(29.4,.15,Rn.d,35.9,0,0,Pn).box(42.2,.14,(Rn.d-32)/2,0,0,17.2,Ln).box(42.2,.14,(Rn.d-32)/2,0,0,-17.2,Pn).box(.5,.8,Rn.d-.4,50.4,.1,0,"#3f8a4d");for(let e=0;e<6;e++)if(!n.has(e)){let[i,s,r]=_h(e);t.tree(i-3+e%3*2,r-1,.85,s).bush(i+3.4,r+2,.6,s,ue(["#e4586a","#ffffff","#f0b429"]))}return t.done("strip")}function bh(n,t=[],e=[],i=null){let s=new He,r=new Set;s.name="plot-"+n;let o=oh(n);o.name="hotel",s.add(o);let a=0;for(let c of t){let l=oh(e.includes(c)?c+"2":c);if(l.name="addon-"+c,c==="roof"&&sh[n]){let[f,h,u,d]=sh[n];l.position.set(f,h,u),l.scale.setScalar(d)}else{if(a>5)continue;let[f,h,u]=_h(a);if(r.add(a++),l.position.set(f,h,u),l.scale.setScalar(Yg),c==="roof"){l.position.y+=4.3,l.scale.setScalar(.86);let d=new Ne;d.box(12.2,4.3,9.6,f,h,u,"#d9cdb6").box(12.6,.3,10,f,h+4.05,u,"#ffffff").door(f-3.6,h,u+4.84,K);for(let g of[-.8,2,4.6])d.win(f+g,h+1.2,u+4.83,1.6,1.7);d.at(f+6.1,0,u,X/2,g=>g.win(-2,h+1.2,.03,1.6,1.7).win(2,h+1.2,.03,1.6,1.7)),s.add(d.done("terrace"))}}s.add(l)}if(s.add(Zg(r)),i){Ro(o,i);let c=Co(i);if(c.position.set(-19.2,.14,17),s.add(c),i.flag){let l=Co({plate:"square",...i.flag},.72);l.name="flag",l.position.set(-14.6,.14,17),s.add(l)}}return s}var yh=(n,t,e)=>n+(t-n)*e,lr=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)},Jg=[[-330,-470,215,250],[-120,-560,265,270],[110,-520,235,240],[330,-450,190,230],[-520,-260,220,250],[-560,20,185,230],[-470,260,120,200],[560,-330,170,220],[-250,-330,110,150],[215,-330,105,130]],ve={x:34,z:-166,half:52,long:230,up:.46},vh=(n,t)=>Math.sin(n*.051+t*.023)*Math.cos(t*.047-n*.019)+.5*Math.sin(n*.13+1.7)*Math.cos(t*.117);function _i(n,t){let e=Math.max(0,-238-n),i=Math.max(0,-164-t),s=Math.hypot(e,i),r=Math.max(s,Math.max(0,n-250)*.5),o=0;for(let[l,f,h,u]of Jg)o=Math.max(o,h*(1-Math.hypot(n-l,t-f)/u));o=Math.max(0,o+vh(n,t)*11)*lr(0,130,r)+lr(6,90,s)*10;let a=Math.max(0,ve.z-t),c=lr(ve.half+34,ve.half,Math.abs(n-ve.x))*lr(0,8,a)*lr(ve.long+70,ve.long,a);return o=yh(o,Math.min(a,ve.long)*ve.up,c),t>180?-Math.max(0,t-184+7*Math.sin(n*.021))*.16:o}function Mh({town:n,scene:t,slab:e,put:i,again:s,crew:r,seeded:o,COL:a,ROW:c,WEST:l,block:f}){let d=it=>-720+it*14,g=it=>-700+it*14,x=[],m=[],p=[],y=new $t,M=(it,V,Z)=>{y.set(V);for(let A=0;A<3;A++)it.push(y.r*Z,y.g*Z,y.b*Z)},_=(it,V,Z)=>{let A=(it[1]+V[1]+Z[1])/3,ct=(it[0]+V[0]+Z[0])/3,Y=(it[2]+V[2]+Z[2])/3,ft=Math.max(it[1],V[1],Z[1])-Math.min(it[1],V[1],Z[1]),st=.95+.05*vh(ct*3,Y*3),vt=Math.abs(ct-ve.x)<ve.half&&Y<ve.z&&Y>ve.z-ve.long;x.push(...it,...V,...Z);let at=A>52&&ft>13&&!vt;M(m,A>128?"#eef4f7":at?"#8f938e":A<-.2?"#cdbf98":vt?"#93c06c":A>60?"#6f9a5c":"#86b566",st),M(p,at&&ft>17?"#8d98a3":"#dbe6ee",st)};for(let it=0;it<104;it++)for(let V=0;V<82;V++){let Z=(st,vt)=>{let at=d(st),E=g(vt);return[at,_i(at,E)-.12,E]},A=Z(it,V),ct=Z(it,V+1),Y=Z(it+1,V+1),ft=Z(it+1,V);_(A,ct,Y),_(A,Y,ft)}let U=new Se;U.setAttribute("position",new ie(x,3)),U.computeVertexNormals();let R=[new ie(m,3),new ie(p,3)];U.setAttribute("color",R[0]);let I=new Ee(U,new on({vertexColors:!0,roughness:.96}));I.receiveShadow=!0,n.add(I);let D=e(1500,500,0,440,"#3b9dbb",-1.3,.2),T=e(1440,17,0,c(5)+25.5,"#5a6068",.02),S=e(58,31,l-6,c(4)+24,"#7fae62",.5,.3);i("chalet",l,c(0)),s("flats",l-21,c(1)-6),s("shops",l+14,c(1)-8),s("townhouses",l+10,c(1)+10),i("clockHall",l-21,c(2)),s("townhouses",l-20,c(3)-8),s("cafe",l+14,c(3)-7),s("shops",l-18,c(3)+10),s("bench",l+20,c(3)+10),i("gas",f(0)[0]-21,f(0)[1]+6),s("flats",f(0)[0]-20,f(0)[1]-9),i("bank",f(1)[0]-14,f(1)[1]),s("shops",f(2)[0]-20,f(2)[1]-8),s("cafe",f(2)[0]-21,f(2)[1]+8);for(let it=0;it<6;it++)for(let V of a)s("lamp",V+36,c(it)+18.4);s("busstop",4,c(1)+33,Math.PI),s("busstop",60,c(3)+33,Math.PI);{let it=new Ne,V=[l+17,c(2)];it.cyl(6,6.4,.7,0,0,0,"#9a968c",20).pine(0,0,3.1,.5);for(let A=0;A<46;A++){let ct=A/46,Y=A*2.4,ft=5.6*(1-ct)+.3;it.lamp(.42,Math.cos(Y)*(ft+.5),3.6+ct*14.6,Math.sin(Y)*(ft+.5))}it.lamp(.8,0,20.4,0);let Z=it.done("bigtree");Z.position.set(V[0],.2,V[1]),n.add(Z);for(let A of[-1,1])s("bench",V[0]-1,V[1]+A*11,A<0?0:Math.PI)}{let it=new Ne;for(let[A,ct,Y,ft]of[[62,1,0,17],[62,1,0,-17],[1,34,31,0],[1,34,-31,0]])it.box(A,1.3,ct,Y,0,ft,"#ffffff").box(A,.25,ct,Y,1.3,ft,"#c4452f");for(let A of[-31,31])for(let ct of[-17,17])it.cyl(.2,.3,9,A,0,ct,"#2c363d",8).lamp(.7,A,9.3,ct);it.box(15,4,7,0,0,-23,"#8a5630").gable(8.6,17,3.4,0,0,0,"#3d5a4c");let V=it.b[it.b.length-1];V.rotateY(Math.PI/2),V.translate(0,4,-23);for(let A of[-5,0,5])it.win(A,1.2,-19.45,2,1.7);let Z=it.done("rink");Z.position.set(l-6,.4,c(4)+24),n.add(Z)}for(let[it,V,Z]of[[-150,-196,.3],[-108,-216,-.2],[-196,-222,.5],[-66,-204,.1],[138,-200,-.4],[168,-228,.2]]){let A=_i(it,V);s("chalet",it,V,Z,n,A-.4).scale.setScalar(.62)}{let it=[],V=(st,vt)=>!(Math.abs(st-ve.x)<ve.half+5&&vt>ve.z-ve.long-8&&vt<ve.z+4)&&![[-150,-196],[-108,-216],[-196,-222],[-66,-204],[138,-200],[168,-228]].some(at=>Math.hypot(at[0]-st,at[1]-vt)<15);for(let st=0;st<900&&it.length<400;st++){let vt=-420+o()*700,at=-420+o()*590,E=_i(vt,at);E>95||at>-172&&vt>-246&&vt<148||at>c(5)+12&&at<c(5)+39||!V(vt,at)||it.push([vt,E-.4,at,1+o()*.9])}for(let st=0;st<26;st++){let vt=-236+st*15+o()*6;it.push([vt,.1,c(5)+39+o()*3,.8+o()*.5])}let Z=new Ne().cyl(.2,.26,1.4,0,0,0,"#6b4a30",5);for(let st=0;st<3;st++)Z.cone(2.1-st*.55,2.7,0,1+st*1.6,0,st%2?"#2f7350":"#286546",7);let A=Z.done("p").getObjectByName("body").geometry,ct=new Ae,Y=new Map;for(let[st,vt,at,E]of it){ct.position.set(st,vt,at),ct.rotation.y=o()*6,ct.scale.setScalar(E),ct.updateMatrix();let v=Math.floor(st/180)+","+Math.floor(at/180);Y.has(v)||Y.set(v,[]),Y.get(v).push(A.clone().applyMatrix4(ct.matrix))}let ft=s("pine",0,0).getObjectByName("body").material;for(let st of Y.values()){let vt=new Ee(zi(st),ft);vt.castShadow=vt.receiveShadow=!0,n.add(vt)}}for(let it of[12,23])s("pine",f(2)[0]-21+it,f(2)[1]+14);let P=[-4,-172],$=[-4,ve.z-ve.long+14],W=it=>{let V=yh(P[1],$[1],it);return[P[0],_i(P[0],V)+9+5*Math.sin(it*Math.PI),V]};{let it=new Ne;for(let[[V,Z],A]of[[P,0],[$,1]]){let ct=_i(V,Z)-.6;it.at(V,ct,Z+(A?-7:5),0,Y=>{Y.box(13,5,12,0,0,0,"#8a5630").box(13.3,1.4,12.3,0,0,0,"#9a968c").box(12,5.6,.4,0,5,A?5.6:-5.6,"#5e3a22").slab([[-9,0],[0,4.6],[9,0],[9,.8],[0,5.5],[-9,.8]],16,0,10,0,"#3d5a4c").box(11,5,11,0,5,0,"#a86f43");for(let ft of[-3.4,0,3.4])Y.win(ft,1.6,6.05,1.8,2);A||Y.sign("SKI LIFT",8,1.3,"#c4452f","#ffffff",0,6.6,5.6)})}for(let V of[.2,.4,.6,.8]){let[Z,A,ct]=W(V),Y=_i(Z,ct);it.cyl(.3,.5,A-Y+1,Z,Y-.5,ct,"#55606a",8).box(8,.4,.5,Z,A+.3,ct,"#55606a")}for(let V of[-3.4,3.4])for(let Z=0;Z<24;Z++){let A=W(Z/24),ct=W((Z+1)/24),Y=Math.hypot(ct[1]-A[1],ct[2]-A[2]),ft=new Ze(.14,.14,Y);ft.rotateX(Math.atan2(ct[1]-A[1],A[2]-ct[2])),it.add(ft,A[0]+V,(A[1]+ct[1])/2,(A[2]+ct[2])/2,"#2c363d")}n.add(it.done("lift"))}let J=new He;t.add(J);let rt=it=>{let V=new Ne;return it(V),V.done("x").getObjectByName("body")},k=(it,V)=>{let Z=new Ui(it.geometry,it.material,V);return Z.frustumCulled=!1,J.add(Z),Z},ht=k(rt(it=>it.box(.14,2.4,.14,0,-2.4,0,"#2c363d").box(2.5,2.4,3,0,-5,0,"#c4452f").box(2.6,.9,3.1,0,-4,0,"#cfe9ee").box(2.7,.25,3.2,0,-2.7,0,"#ffffff")),12),q=(it,V)=>rt(Z=>{Z.box(.44,.8,.3,0,.12,0,"#24303a").cyl(.26,.34,.75,0,.8,0,it,8).ball(.24,0,1.76,0,"#f0c9a4",1).ball(.26,0,1.88,-.03,"#24415c",1),V&&Z.box(.13,.06,2.2,-.2,0,.1,"#e9a820").box(.13,.06,2.2,.2,0,.1,"#e9a820")}),gt="#d63d2a",_t="#2c5d8f",At=[gt,_t].map(it=>k(q(it,1),9)),Ht=[gt,"#1d8f94"].map(it=>k(q(it),6)),qt=k(rt(it=>it.ball(.95,0,1.1,0,"#f7f3ea",1).ball(.7,.7,1.15,0,"#f7f3ea",1).ball(.36,1.45,1.4,0,"#2c2a28",1).box(.9,.6,.5,.2,0,0,"#2c2a28")),9),tt=Array.from({length:18},()=>[o(),o()*6,.035+o()*.03,(o()-.5)*60]),dt=Array.from({length:9},()=>[ve.x-30+o()*64,ve.z-24-o()*90,o()*6]),It=(()=>{let V=new Se,Z=new Float32Array(260*3);for(let ct=0;ct<260;ct++)Z.set([(o()-.5)*300,o()*130,(o()-.5)*300],ct*3);V.setAttribute("position",new Le(Z,3));let A=new no(V,new Qs({color:"#ffffff",size:4,sizeAttenuation:!1,transparent:!0,opacity:.9,depthWrite:!1}));return A.frustumCulled=!1,J.add(A),A})(),pt=new Ae,Ot=!1,Gt=(it,V,Z,A,ct,Y,ft=1.5)=>{pt.position.set(Z,A,ct),pt.rotation.set(0,Y,0),pt.scale.setScalar(ft),pt.updateMatrix(),it.setMatrixAt(V,pt.matrix)};function Wt(it,V,Z,A){for(let Y=0;Y<12;Y++){let ft=(Y/12+it*.012)%1,st=ft<.5,[vt,at,E]=W(st?ft*2:2-ft*2);Gt(ht,Y,vt+(st?3.4:-3.4),at,E,0,1.15)}if(ht.instanceMatrix.needsUpdate=!0,!Ot)return;tt.forEach(([Y,ft,st,vt],at)=>{let E=(Y+it*st)%1,v=ve.z-6-(1-E)*(ve.long-24),H=E*26+ft,j=ve.x+14+vt*.45+Math.sin(H)*9;Gt(At[at%2],at>>1,j,_i(j,v),v,Math.cos(H)*.9,1.7)});for(let Y of At)Y.instanceMatrix.needsUpdate=!0;for(let Y=0;Y<12;Y++){let ft=it*(.28+Y%3*.07)+Y*1.9,st=.45+Y%4*.17;Gt(Ht[Y%2],Y>>1,l-6+Math.cos(ft)*26*st,.5,c(4)+24+Math.sin(ft)*13*st,-ft,1.5)}for(let Y of Ht)Y.instanceMatrix.needsUpdate=!0;It.position.set(Z,0,A);let ct=It.geometry.attributes.position;for(let Y=0;Y<ct.count;Y++){let ft=ct.getY(Y)-V*(7+Y%5);ft<0&&(ft+=130),ct.setY(Y,ft)}ct.needsUpdate=!0}return dt.forEach(([it,V,Z],A)=>Gt(qt,A,it,_i(it,V),V,Z,1.5)),{group:J,move:Wt,mood(it,V,Z){Ot=it,U.setAttribute("color",R[it?1:0]),S.material.color.set(it?"#c4e4f0":"#c2764e"),D.material.color.set(it?V?"#6f93b5":"#b9d9e6":V?"#1d4a72":"#3b9dbb"),T.material.color.set("#5a6068");for(let A of[...At,...Ht])A.visible=it;It.visible=it&&!Z,qt.visible=!it}}}var Ji=[-86,0,86],se=n=>-128+51*n,Eh=[2,0,1],Re=-184,ke=0,Us=n=>ke===1?2-n%3:n%3,ll=(n,t)=>t<3?[Ji[t],se(Us(n)*2)]:[Ji.filter((e,i)=>i!==Eh[n%3])[t-3],se(Us(n)*2+1)],me=n=>[Ji[Eh[n]],se(Us(n)*2+1)],$g={starter:["motelWorn","inn","business"],old:["gatehouse","manor","grand"],modern:["designMotel","stacked","skybridge"],city:["walkUp","corner","deco"],resort:["bungalows","palazzo","resort"],alpine:["skiInn","lodge","summitLodge"]},qg=[["starter","modern","city"],["city","modern","old","starter"],["resort","old","resort","modern"],["starter","alpine","starter"],["alpine","old","city","alpine"],["alpine","old","alpine","modern"]],Sh=n=>{let t=qg[n.d],e=$g[t[(n.id-1)%t.length]][n.t-1];return e==="motelWorn"&&n.cond>=50?"motelNew":e==="grand"&&(n.d>2||n.id%2)?"chateau":e},Ah=new O(.575,.581,.575).normalize(),wh=Ah.y,fl=Math.SQRT1_2,qn=(n,t,e)=>Math.max(t,Math.min(e,n)),Th=n=>(n.updateMatrixWorld(!0),n.traverse(t=>{t.matrixAutoUpdate=!1}),n);async function px({calm:n,onReady:t,onSlow:e}){fh("Figtree, sans-serif"),await document.fonts.load("800 40px Figtree").catch(()=>{});let i=document.createElement("div");i.className="street3",i.innerHTML='<canvas aria-hidden="true"></canvas><div class="tags"></div><div class="zoom"><button aria-label="Zoom in">+</button><button aria-label="Zoom out">&minus;</button></div>';let[s,r,o]=i.children,a=new to({canvas:s,antialias:!0,powerPreference:"low-power"});a.toneMapping=zc,a.shadowMap.enabled=!0,a.shadowMap.type=Bc,a.shadowMap.autoUpdate=!1;let c=new eo,l=new As(-1,1,1,-1,1,1700),f=new po,h=new mo;c.background=new $t,h.castShadow=!0,h.shadow.mapSize.setScalar(Math.min(4096,a.capabilities.maxTextureSize)),h.shadow.bias=-5e-4,h.shadow.normalBias=.3,h.position.set(-160,240,176),h.target.position.set(-40,0,0),Object.assign(h.shadow.camera,{left:-230,right:230,top:230,bottom:-230,near:20,far:620}),c.add(f,h,h.target);let u,d=(()=>{let C=9;return()=>(C=C*16807%2147483647)/2147483647})(),g=(C,L,G,lt,Nt,Et=0,b=.4)=>{let w=new Ee(new Ze(C,b,L),new on({color:Nt,roughness:.95}));return w.position.set(G,Et-b/2,lt),w.receiveShadow=!0,u.add(w),w},x=(C,L,G,lt=0,Nt=u,Et=.2)=>{let b=Zi(C);return b.position.set(L,Et,G),b.rotation.y=lt,Nt.add(b),b},m={},p=(C,L,G,lt=0,Nt=u,Et=.2)=>{let b=(m[C]=m[C]||Zi(C)).clone();return b.position.set(L,Et,G),b.rotation.y=lt,Nt.add(b),b},y=new Ae,M=(C,L)=>{let G=Zi(C).getObjectByName("body"),lt=new Ui(G.geometry,G.material,L);return lt.frustumCulled=!1,c.add(lt),lt};function _(){let C=[];g(394,326,-52,3,"#5a6068");for(let L=0;L<6;L++)for(let G of Ji)C.push(g(74,39,G,se(L),"#d8d0c1",.13));for(let L=0;L<4;L++)C.push(g(74,39,Re,se(L),"#d8d0c1",.13));{let L=new Ui(new Ze(3,.05,.25),new on({color:"#f3e9c8"}),900),G=new Ae,lt=0,Nt=[-135,-43,43],Et=(b,w,N,z=1,B=1)=>{G.position.set(b,.04,w),G.rotation.y=N,G.scale.set(z,1,B),G.updateMatrix(),L.setMatrixAt(lt++,G.matrix)};for(let b=-1;b<6;b++){let w=se(b)+25.5;for(let N=-244;N<144;N+=8)Nt.some(z=>Math.abs(N-z)<10)||Et(N,w,0);for(let N of Nt)for(let z=-2;z<3;z++)Et(N-8.5,w+z*2,0,.8,4)}for(let b of Nt)for(let w=0;w<6;w++)for(let N=-15;N<16;N+=7.5)Et(b,se(w)+N,Math.PI/2);L.count=lt,L.receiveShadow=!0,u.add(L)}return C}function U(){g(1400,900,0,-284,"#86b566",-.1),_(),g(1400,8,0,170,"#d8d0c1",.25,.8),g(1400,34,0,190,"#efdfb4",.05,.8),g(1400,6,0,208,"#dfcf9f",-.3,.8);let C=g(1400,700,0,556,"#2f93b5",-.9,.4),L=g(1400,1.2,0,211.4,"#e8f6f8",-.6,.4);p("office",Re-20,se(0)),x("auction",Re+14,se(0)),p("townhouses",Re-20,se(1)-8),p("shops",Re+13,se(1)-8),p("townhouses",Re-20,se(1)+9),p("cafe",Re+6,se(1)+9),p("bench",Re+20,se(1)+9),x("cityHall",Re-13,se(2)),p("fountain",Re+23,se(2)),x("ballpark",Re-11,se(4)+25),x("gas",me(0)[0]-21,me(0)[1]+6),p("flats",me(0)[0]-20,me(0)[1]-9),x("bank",me(1)[0]-14,me(1)[1]),p("shops",me(2)[0]+21,me(2)[1]-6);for(let Et=0;Et<90;Et++){let b=d()*560-320,w=-170-d()*90;p(Et%4?"tree":"pine",b,w,0,u,0)}for(let Et=0;Et<46;Et++)p(Et%5?"tree":"pine",156+d()*110,-150+d()*300,0,u,0);for(let Et of[12,21,30])p("tree",me(2)[0]+Et,me(2)[1]+12);for(let Et=0;Et<17;Et++)p("palm",-232+Et*24,170,Et,u,.3);for(let Et=0;Et<6;Et++)for(let b of Ji)p("lamp",b+36,se(Et)+18.4);p("busstop",4,se(1)+33,Math.PI),p("busstop",60,se(3)+33,Math.PI);let G=new Ne;{let Et=["#d63d2a","#1d8f94","#e9a820","#2c5d8f"];for(let b=0;b<26;b++){let w=-225+b*14+d()*6,N=184+d()*14;Math.abs(w+60)>9&&G.parasol(w,N,Et[b%4],.05).lounger(w+1.7,N+.6,.05).lounger(w-1.7,N+.6,.05)}G.box(11,.7,74,-60,.2,212,"#b48a5e");for(let b=0;b<9;b++)G.box(.6,5,.6,-65,-4,182+b*8.4,"#7a5a3a").box(.6,5,.6,-55,-4,182+b*8.4,"#7a5a3a");G.box(9,4,9,-60,.9,242,"#fbf0da").hip(11,11.01,3,.2,-60,4.9,242,"#1d8f94").lamp(.4,-60,4.3,247.6);for(let b=0;b<18;b++)G.ball(2+d()*2.4,112+d()*26,-.4,212+d()*18,b%2?"#8b918d":"#a3a8a2",0);G.cyl(4.4,4.8,1.4,125,.6,220,"#c9c1b0",20).cyl(3.1,3.9,8,125,2,220,"#ffffff",20).cyl(2.7,3.1,5,125,10,220,"#d63d2a",20).cyl(2.3,2.7,5,125,15,220,"#ffffff",20).cyl(3.1,3.1,.5,125,20,220,"#2c363d",20).cyl(1.6,1.6,2.6,125,20.5,220,"#dff0f5",14).lamp(1.1,125,21.8,220).cone(2.2,2,125,23.1,220,"#d63d2a",16)}u.add(G.done("shore"));let lt=new He;c.add(lt);let Nt=[[-150,262,2],[30,246,-1.5],[70,300,1.8]].map(([Et,b,w],N)=>{let z=new Ne;z.slab([[-6,1.6],[6.4,1.9],[4.6,0],[-5.4,0]],3.4,0,0,0,N===2?"#24415c":"#ffffff",.1).box(4,1.2,2.2,-2,1.7,0,N===2?"#ffffff":"#c4452f"),N<2?z.cyl(.12,.12,11,.6,1.6,0,"#7a5a3a",6).slab([[1,0],[5.4,0],[1,9]],.1,0,3,0,"#fff8e8").slab([[.2,0],[-4.4,0],[.2,8]].reverse(),.1,0,3,0,"#f3ead6"):z.box(6,1.1,2,-1,2.9,0,"#ffffff").cyl(.6,.7,1.8,-2,4,0,"#d63d2a",10);let B=z.done("boat");return B.position.set(Et,-1.6,b),w<0&&(B.rotation.y=Math.PI),B.userData.v=w,lt.add(B),B});return{group:lt,move(Et,b){for(let w of Nt)w.position.x+=w.userData.v*b,w.position.x>260&&(w.position.x=-260),w.position.x<-260&&(w.position.x=260),w.position.y=-1.6+Math.sin(Et+w.position.z)*.2},mood(Et,b){C.material.color.set(b?"#1d4a72":"#2f93b5"),L.material.color.set(b?"#6d8fb0":"#e8f6f8")}}}let R=[],I={};function D(C){if(R[ke]&&(R[ke].town.visible=R[ke].group.visible=!1),ke=C,!R[C]){u=new He,c.add(u);let G=[],lt=C===1?(G=_(),Mh({town:u,scene:c,slab:g,put:x,again:p,crew:M,seeded:d,COL:Ji,ROW:se,WEST:Re,block:me})):U();R[C]={...lt,town:u,curb:G},Th(u)}u=R[C].town,u.visible=R[C].group.visible=!0;let L=C===1;for(let G of S){let lt=L&&G.r===5;G.lo=lt?-520:-244,G.hi=lt?420:142,G.d=qn(Us(qn(Math.floor(G.r/2),0,2)),0,2)}for(let G of $)G.d=Us(Math.floor(G.r/2));P.geometry=L?I.cold:I.warm,rt(0)}let T=["sedan","taxi","sedan","truck","shuttle"].map((C,L)=>({m:M(C,6),k:L})),S=T.flatMap(({m:C,k:L})=>Array.from({length:6},(G,lt)=>{let Nt=(lt*3+L)%7-1,Et=(lt+L)%2?1:-1;return{m:C,i:lt,z:se(Nt)+25.5+Et*2.6,r:Nt,way:Et,lo:-244,hi:142,x:-244+d()*386,v:9+d()*5,on:d()}}));{let C=T[2].m,L=C.geometry.attributes.color.clone(),G=C.geometry.clone();for(let lt=0;lt<L.count;lt++){let Nt=L.getX(lt),Et=L.getY(lt);Nt>.4&&Et<.08&&L.setXYZ(lt,.05*Nt,.24*Nt,.42*Nt)}G.setAttribute("color",L),C.geometry=G}let P=M("guest",34),$=Array.from({length:34},(C,L)=>{let G=L%6;return{x:-220+d()*340,z:se(G)+18.2+d()*1.6,r:G,v:(1+d())*(L%2?1:-1),on:d()}});I.warm=P.geometry;{let C=new Ne;C.box(.44,.8,.3,0,0,0,"#24303a").cyl(.26,.34,.75,0,.7,0,"#c4452f",8).ball(.24,0,1.66,0,"#f0c9a4",1).ball(.27,0,1.8,-.03,"#f3ead6",1).ball(.1,0,2.08,0,"#c4452f",0),I.cold=C.done("x").getObjectByName("body").geometry}let W=[1,1,1],J=0;function rt(C){J+=C;for(let L of S){L.x+=L.v*L.way*C;let G=L.hi-L.lo;L.x>L.hi&&(L.x-=G),L.x<L.lo&&(L.x+=G);let lt=L.on<.62*W[L.d]?qn(Math.min(L.hi-L.x,L.x-L.lo)/6,.01,1):0;y.position.set(L.x,.05,L.z),y.rotation.set(0,L.way>0?0:Math.PI,0),y.scale.setScalar(lt*1.15),y.updateMatrix(),L.m.setMatrixAt(L.i,y.matrix)}$.forEach((L,G)=>{L.x+=L.v*C,L.x>122&&(L.x-=344),L.x<-222&&(L.x+=344),y.position.set(L.x,.15+Math.abs(Math.sin(J*6+G))*.1,L.z),y.rotation.set(0,L.v>0?Math.PI/2:-Math.PI/2,0),y.scale.setScalar(L.on<.7*W[L.d]?1.25:0),y.updateMatrix(),P.setMatrixAt(G,y.matrix)});for(let L of T)L.m.instanceMatrix.needsUpdate=!0;P.instanceMatrix.needsUpdate=!0,R[ke]&&R[ke].move(J,C,H,j)}let k=new Map,ht=[],q=[],gt=!1,_t=null,At="",Ht=!0,qt=!0,tt=!1,dt=!1,It=(()=>{let C=new He,L=new Ts({color:"#ffd34d"});for(let[G,lt,Nt,Et]of[[74,1.4,0,19.2],[74,1.4,0,-19.2],[1.4,39.8,36.6,0],[1.4,39.8,-36.6,0]]){let b=new Ee(new Ze(G,.5,lt),L);b.position.set(Nt,.3,Et),C.add(b)}return C.visible=!1,c.add(C),C})(),pt=C=>C.traverse(L=>{if(L.name!=="lit")return;let G=new Se;G.index=L.geometry.index,G.attributes=L.geometry.attributes,G.boundingSphere=L.geometry.boundingSphere,L.geometry=G}),Ot=(C,L)=>C.traverse(G=>{G.name==="lit"&&G.geometry.setDrawRange(0,Math.round(G.geometry.index.count/6*L)*6)});function Gt(){let C=new Ne;C.box(71,.12,36,0,0,0,"#a3b56f");for(let L of[-17.6,17.6])for(let G=0;G<18;G++)C.box(3.6,.5,.16,-33.6+G*3.95,1,L,"#ffffff").box(.2,1.7,.2,-35.4+G*3.95,0,L,"#ffffff");for(let L of[-35.4,35.4])for(let G=0;G<9;G++)C.box(.16,.5,3.6,L,1,-15.6+G*3.9,"#ffffff");for(let L=0;L<12;L++)C.bush(-30+d()*60,-13+d()*22,.5+d()*.6,.1);return C.done("lot")}function Wt(){let C=new Ne,L="#a9573d",G="#f7efdd";C.box(30,.15,26,0,0,0,"#79bd58").box(20,7,10,0,.15,-3,L).box(20.6,.5,10.6,0,7,-3,G).hip(21,11,3.6,12,0,7.5,-3,"#4d5a66").grid(20,10,0,2,3.3,{gap:3.2,on:"enw"}),C.box(5,11,5,0,.15,2.4,L).box(5.6,.4,5.6,0,11,2.4,G).hip(6,6.01,3,.2,0,11.4,2.4,"#4d5a66").finial(0,14.2,2.4).door(0,.3,4.95,"#2f5d46").win(0,7.4,4.93,1.6,2).sign("YOUR NAME SCHOLARS",9,1,"#2f4a3c","#f3d58c",0,4.6,5.02).box(9.2,1.2,.1,0,4,4.9,G);for(let lt of[-7.5,-4.2,4.2,7.5])C.win(lt,1.2,2.03,1.4,1.7).win(lt,4.4,2.03,1.4,1.7);return C.tree(-11,8,1,.15).tree(11,8,1,.15),C.done("school")}let it={hotel(C,L){if(C.work==="build"){L.add(p("site",0,0,0,L,0)),p("crane",-14,-11,0,L,0).scale.setScalar(.9);let b=Co(C.who);b.position.set(-19.2,.14,17),L.add(b);return}let G=Sh(C),lt=bh(G,C.am,C.plus,{...C.who,name:C.name,flag:C.flag}),Nt=lt.getObjectByName("hotel");C.paint&&gh(Nt,G,C.paint),C.cond<45&&G!=="motelWorn"&&xh(Nt),L.add(lt),C.work==="shut"?p("crane",24,-13,0,L,0).scale.setScalar(.95):C.work&&p("truck",-12,21.6,0,L,0)},lot(C,L){let G=(m.lot=m.lot||Gt()).clone();G.position.x=Rn.x,L.add(G)},hq(C,L){let G=Zi(["","officeShop","officeFloor",C.own?"towerOwn":"towerRent"][C.lv]);Ro(G,C.who),L.add(G)},gift(C,L){let G=C.k==="school"?Wt():Zi(C.k==="wing"?"hospital":"library");Ro(G,C.who),L.add(G)},green(C,L){let G=new Ne;G.box(34,.1,32,0,0,0,"#79bd58").box(34,.06,2.4,0,.1,4,"#e4d6b5").box(2.4,.06,32,0,.1,0,"#e4d6b5").cyl(4,4,.08,0,.1,4,"#e4d6b5",20),L.add(G.done("green"));for(let[lt,Nt]of[[-12,-9],[-7,-4],[9,-10],[13,-3],[-13,11],[12,11]])p(lt===9?"pine":"tree",lt,Nt,0,L,.1);p("bench",-6,7.4,Math.PI,L,.1),p("bench",6,7.4,Math.PI,L,.1)},park(C,L){p("fountain",0,0,0,L,0);for(let[G,lt]of[[-14,-8],[14,-8],[-14,9],[14,9],[0,-13]])p("tree",G,lt,0,L,0);p("bench",-6,9,0,L,0),p("bench",8,9,0,L,0)}},V=new hn,Z={exchange:12,auction:17,deals:15,home:15};function A(C){let L=new He;it[C.kind](C.want,L),L.position.set(C.x,.14,C.z),C.kind==="hotel"&&pt(L),Th(L),C.G&&(c.remove(C.G),cl(C.G),C.G.traverse(lt=>{lt.userData.own&&lt.geometry.dispose()})),C.G=L,C.built=C.look,C.occ=-1,c.add(L);let G=L.getObjectByName("hotel")||L;V.setFromObject(G),C.top=Math.min(V.max.y,110),C.tall=V.clone(),V.setFromObject(L),C.all=V.clone(),C.all.max.y=Math.min(C.all.max.y,7),ct(L),Ht=qt=!0}let ct=C=>C.traverse(L=>{L.name==="lit"&&(L.visible=!!_t)});function Y(C){let L=C.city!==ke||!R[ke];if(L){for(let w of k.values())w.G&&(w.G.visible=!1),w.btn&&(w.btn.remove(),w.btn=null);q=[],k=ht[C.city]=ht[C.city]||new Map,D(C.city),At="";for(let w of k.values())w.G&&(w.G.visible=!0);et=null,nt=[0,0],qt=!0}let G=new Set,lt=(w,N,z,B,mt,wt,Dt)=>{G.add(w);let Rt=k.get(w);return Rt||k.set(w,Rt={key:w,kind:N}),Rt.kind!==N&&(Rt.kind=N,Rt.built=null),Object.assign(Rt,{x:z,z:B,want:mt,look:wt,tag:Dt}),Rt.built!==wt&&!q.includes(Rt)&&q.push(Rt),Rt},Nt=new Set(C.hide||[]);for(let w of C.hotels){let[N,z]=ll(w.d,w.slot),B=[w.who.color,w.who.mark.d,w.who.plate,w.flag&&w.flag.color+w.flag.mark.d];lt(`${w.d},${w.slot}`,"hotel",N-Rn.x,z,w,JSON.stringify([w.id,w.name,w.t,w.am,w.plus,w.work,w.paint,w.work==="build"?0:Sh(w),w.cond<45,B]),!w.on&&Nt.has(w.mine?"you":w.sale?"sale":"foe")?null:{a:"sel",v:""+w.id,name:w.tag||w.name,say:w.say,icon:w.icon,color:w.who.color,cls:w.mine?"mine":w.sale?"sale":"",on:w.on,pop:w.pop,rank:w.on?0:w.mine?1:2})}for(let w of C.lots){let[N,z]=ll(...w);lt(w.join(),"lot",N-Rn.x,z,w,"lot",Nt.has("sale")&&C.lotOn!==w.join()?null:{a:"lot",v:w.join(),name:"Lot",say:C.lotSay[w[0]%3],cls:"lot",on:C.lotOn===w.join(),rank:4})}C.hq&&lt("hq",C.hq.lv?"hq":"park",Re+(C.hq.lv?0:2),se(3),C.hq,JSON.stringify([C.hq.lv,C.hq.own,C.hq.who.color,C.hq.who.company,C.hq.who.mark.d]),C.hq.lv&&!Nt.has("you")?{a:"go",v:"money",name:C.hq.name,say:C.hq.name+", your office",cls:"place",rank:3}:null);let Et=ke===1?{school:[me(0)[0]+18,me(0)[1]],library:[me(1)[0]+15,me(1)[1]],wing:[me(2)[0]+15,me(2)[1]]}:{school:[me(0)[0]+18,me(0)[1]],library:[me(2)[0]-16,me(2)[1]],wing:[me(1)[0]+15,me(1)[1]]};for(let w in Et)C.gifts.some(N=>N.k===w)||lt("gift"+w,"green",...Et[w],0,"green",null);for(let w of C.gifts)lt("gift"+w.k,"gift",...Et[w.k],w,JSON.stringify([w.k,w.who.company]),{name:w.name,cls:"plain",rank:5});for(let w of C.places){let N=(ke===1?{bank:[me(1)[0]-14,me(1)[1],27],hall:[Re-21,se(2),30],deals:[Re+14,se(1)-8,17],chalet:[Re,se(0),21]}:{bank:[me(1)[0]-14,me(1)[1],27],club:[Re-11,se(4)+25,22],hall:[Re-13,se(2),44],exchange:[Re-20,se(0),53],auction:[Re+14,se(0),24],deals:[Re+13,se(1)-8,17],home:[Re-20,se(1)-8,19]})[w.k];G.add(w.k),k.has(w.k)||k.set(w.k,{}),Object.assign(k.get(w.k),{key:w.k,kind:"place",built:1,look:1,x:N[0],z:N[1],top:N[2],tag:Nt.has("place")?null:{a:w.a,v:w.v,name:w.name,say:w.say,cls:"place",rank:3},all:new hn(new O(N[0]-(Z[w.k]||20),0,N[1]-13),new O(N[0]+(Z[w.k]||20),14,N[1]+13))})}for(let[w,N]of k)G.has(w)||(N.G&&(c.remove(N.G),cl(N.G),qt=!0),N.btn&&N.btn.remove(),k.delete(w));q=q.filter(w=>k.get(w.key)===w);for(let w of k.values())w.kind==="hotel"&&w.want.on&&It.position.set(w.x+Rn.x,0,w.z);if(It.visible=C.hotels.some(w=>w.on)||!!C.lotOn,C.lotOn){let[w,N]=ll(...C.lotOn.split(",").map(Number));It.position.set(w,0,N)}bt!==C.pad&&(bt=C.pad,at&&ut()),W=C.busy.map(w=>qn(w,.5,1.7));let b=[ke,C.night,!!C.snow].join();if(At!==b){At=b,_t=C.night;let w=!!C.snow,N=R[ke];ch(w?1:0),lh(_t?1:0),N.mood(w,_t,n);for(let z of N.curb)z.material.color.set(w?"#d5dde2":"#d8d0c1");c.background.set(w?_t?"#5b7fa0":"#dbe6ee":_t?"#1f4d4a":"#86b566"),f.color.set(_t?"#6d8fd0":"#d8efff"),f.groundColor.set(_t?"#4a5378":"#b9a98c"),f.intensity=_t?w?1.3:1.9:w?2:2.3,h.color.set(_t?"#8fb0ff":"#fff1d6"),h.intensity=_t?.8:w?2.9:3.2,u.traverse(z=>{z.name==="lit"&&(z.visible=_t,z.geometry.setDrawRange(0,Math.round(z.geometry.index.count/6*.55)*6))});for(let z of k.values())z.G&&ct(z.G);qt=!0}if(L&&gt&&tt){let w=C.hotels.find(N=>N.mine);ne(()=>w?Ut(w.id):Jt(ke===1?2:0))}ft(),Xe()}function ft(){for(let C of k.values()){let L=C.tag;if(!L){C.btn&&(C.btn.remove(),C.btn=null);continue}(!C.btn||C.btn.tagName==="BUTTON"!=!!L.a)&&(C.btn&&C.btn.remove(),C.btn=document.createElement(L.a?"button":"span"),r.append(C.btn),C.sig="");let G=JSON.stringify(L);if(C.sig===G)continue;C.sig=G;let lt=C.btn;lt.style.background=L.cls==="mine"?L.color:"",lt.className="tag "+(L.cls||"")+(L.on?" on":""),L.a&&(lt.dataset.a=L.a,lt.dataset.v=L.v,lt.setAttribute("aria-label",L.say)),lt.replaceChildren(),L.icon&&(lt.insertAdjacentHTML("beforeend",L.icon),lt.firstElementChild.style.background=L.color);let Nt=document.createElement("b");if(Nt.textContent=L.name,lt.append(Nt),L.pop&&!n){let Et=document.createElement("i");Et.className="pop3 "+(L.pop[0]==="-"?"dn":"up"),Et.textContent=L.pop,lt.append(Et)}lt.w=0}Ht=!0}let st=new O;function vt(){let C=[...k.values()].filter(G=>G.btn).sort((G,lt)=>G.tag.rank-lt.tag.rank||lt.x+lt.z-G.x-G.z),L=[];for(let G of C)G.btn.w||(G.btn.classList.remove("small"),G.btn.w=G.btn.offsetWidth);for(let G of C){st.set(G.x,(G.top||8)+2,G.z).project(l);let lt=(st.x+1)/2*at,Nt=(1-st.y)/2*E,Et=G.btn.w,b=z=>L.some(B=>Math.abs(B[0]-lt)<(B[2]+z)/2+3&&Math.abs(B[1]-Nt)<27),w=G.tag.rank&&(v<1.9&&G.tag.rank>1||b(Et));w&&(Et=30);let N=!G.tag.a&&w;G.btn.classList.toggle("small",!!w),G.btn.style.display=N?"none":"",N||L.push([lt,Nt,Et]),G.btn.style.transform=`translate(${lt.toFixed(1)}px,${Nt.toFixed(1)}px) translate(-50%,-100%)`}}let at=0,E=0,v=2.4,H=0,j=0,et=null,nt=[0,0],Lt=0,bt=0,Ct=()=>[Math.max(at/360,E/330,.9),Math.max(at,380)/42],te=(C,L)=>{let G=C/v,lt=L/v/wh;return[(G+lt)*fl,(lt-G)*fl]};function ut(){let[C,L]=Ct();v=qn(v,C,L),H=qn(H,-200,118),j=qn(j,ke===1?-230:-138,190),Object.assign(l,{left:-at/2/v,right:at/2/v,top:(E+bt)/2/v,bottom:-(E-bt)/2/v}),l.position.set(H,0,j).addScaledVector(Ah,700),l.lookAt(H,0,j),l.updateProjectionMatrix(),l.updateMatrixWorld(),Ht=!0}let Pt=(C,L)=>{let[G,lt]=te(C,L);H-=G,j-=lt,ut()};function Vt(C,L=at/2,G=(E+bt)/2){et=null;let[lt,Nt]=Ct(),Et=qn(v*C,lt,Nt),[b,w]=te(L-at/2,G-(E+bt)/2),N=1-v/Et;H+=b*N,j+=w*N,v=Et,Lt=v,ut(),Xe()}function kt(C,L,G=v){let[lt,Nt]=Ct();if(G=qn(G,lt,Nt),n||!tt)return H=C,j=L,v=G,ut(),Xe();et={x:C,z:L,n:G,x0:H,z0:j,n0:v,k:0},Xe()}function Ut(C,L){let G=[...k.values()].find(b=>b.kind==="hotel"&&b.want.id===C);if(!G)return;let lt=(G.top||14)*.82,Nt=lt/2/wh*fl,Et=Math.min(at/88,(E-bt)/(lt+52));kt(G.x+Rn.x*.7-Nt,G.z-Nt,L?Math.min(Lt||v,Et):Math.max(Lt||v,Math.min(Et,3)))}let ne=C=>{let L=tt;tt=!1,C(),tt=L},Jt=C=>{let L=Math.min(at/270,(E-bt)/150);kt(Ji[1],se(Us(C)*2)+(ke===1&&C===2?0:18),Math.max(L,1.2))};function de(){let C=i.parentElement;if(!C)return;let L=C.clientWidth,G=C.clientHeight;if(!L||!G)return;let lt=!at;at=L,E=G,a.setPixelRatio(Math.min(devicePixelRatio,2)),a.setSize(at,E,!1),lt&&(v=Lt=Math.max(at/190,2)),ut(),tt&&Ki(0),Xe()}let F=new Map,yt=0,Q=0,ot=0,Tt=()=>{let C=[...F.values()];return[C.reduce((L,G)=>L+G[0],0)/C.length,C.reduce((L,G)=>L+G[1],0)/C.length]},St=()=>{let[C,L]=[...F.values()];return Math.hypot(C[0]-L[0],C[1]-L[1])};i.addEventListener("pointerdown",C=>{F.size||(yt=0),!(C.target.closest(".zoom")||C.button)&&(F.set(C.pointerId,[C.clientX,C.clientY]),et=null,nt=[0,0],F.size===2&&(Q=St(),yt=99))}),i.addEventListener("pointermove",C=>{if(!F.get(C.pointerId))return;let G=Tt();F.set(C.pointerId,[C.clientX,C.clientY]);let lt=Tt(),Nt=lt[0]-G[0],Et=lt[1]-G[1];if(yt+=Math.abs(Nt)+Math.abs(Et),!(yt<8)){if(!i.hasPointerCapture(C.pointerId))try{i.setPointerCapture(C.pointerId)}catch{}if(F.size===2){let b=St(),w=i.getBoundingClientRect();Vt(b/Q,lt[0]-w.left,lt[1]-w.top),Q=b}Pt(Nt,Et),nt=[Nt,Et],ot=C.timeStamp,Xe()}});let Yt=C=>{F.delete(C.pointerId)&&(C.type==="pointerup"&&!F.size&&yt<8&&!C.target.closest(".tag")&&pn(C),(n||C.timeStamp-ot>60)&&(nt=[0,0]),Xe())};i.addEventListener("pointerup",Yt),i.addEventListener("pointercancel",Yt),i.addEventListener("click",C=>{yt>=8&&C.detail&&(C.stopPropagation(),C.preventDefault())},!0),i.addEventListener("wheel",C=>{C.preventDefault();let L=i.getBoundingClientRect();et=null,C.ctrlKey||!C.deltaX?Vt(Math.exp(-C.deltaY*(C.ctrlKey?.01:.0015)),C.clientX-L.left,C.clientY-L.top):Pt(-C.deltaX,-C.deltaY),Xe()},{passive:!1}),o.children[0].onclick=()=>{Vt(1.4)},o.children[1].onclick=()=>{Vt(.71)};let _e={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]},Fe=C=>{if(_e[C.key])Pt(..._e[C.key]);else if(C.key==="+"||C.key==="=")Vt(1.25);else if(C.key==="-")Vt(.8);else return;C.preventDefault(),Xe()},re=new go,Je=new O;function pn(C){let L=i.getBoundingClientRect();re.setFromCamera(new xt((C.clientX-L.left)/at*2-1,1-(C.clientY-L.top)/E*2),l);let G=null,lt=1e9;for(let Nt of k.values())if(Nt.tag&&Nt.tag.a){for(let Et of[Nt.all,Nt.kind==="hotel"&&Nt.tall])if(Et&&re.ray.intersectBox(Et,Je)){let b=Je.distanceTo(re.ray.origin);b<lt&&(lt=b,G=Nt)}}G&&G.btn.click()}let Un=0,$i=0,vn=0,Kn=!1,qi=!0;function Ki(C){if(et){et.k=Math.min(1,et.k+C/.6);let L=1-(1-et.k)**3;H=et.x0+(et.x-et.x0)*L,j=et.z0+(et.z-et.z0)*L,v=et.n0*(et.n/et.n0)**L,ut(),et.k===1&&(et=null)}for(let L of k.values())L.kind==="hotel"&&L.G&&L.occ!==L.want.occ&&(L.occ=L.want.occ,Ot(L.G,L.occ));qt&&(a.shadowMap.needsUpdate=!0,qt=!1),a.render(c,l),vt(),Ht=!1}function jn(C){if(dt){if(q.length)A(q.shift()),gt&&tt&&(qt=!q.length,Ki(Math.min(.1,(C-Un)/1e3)),qt=!!q.length),!q.length&&!gt&&(gt=!0,t()),Un=C;else if(tt){let L=Math.min(.1,(C-Un)/1e3),G=!n&&!Kn;if(G&&!et&&!F.size&&C-Un<30)return requestAnimationFrame(jn);G&&(rt(L),qi&&++vn>20&&($i+=C-Un>90?1:0,$i>40&&$i>(vn-20)*.6&&(qi=!1,e()))),!F.size&&(Math.abs(nt[0])>.3||Math.abs(nt[1])>.3)&&(Pt(...nt),nt=nt.map(lt=>lt*.92)),(G||Ht||et)&&Ki(L),Un=C}if(document.hidden||!q.length&&(!tt||(n||Kn)&&!Ht&&!et)){dt=!1;return}requestAnimationFrame(jn)}}function Xe(){dt||(dt=!0,requestAnimationFrame(jn))}return document.addEventListener("visibilitychange",Xe),s.addEventListener("webglcontextlost",C=>{C.preventDefault(),e()}),i.info=()=>({...a.info.render,x:H,z:j,s:v,left:q.length+(et?1:0),at:C=>{let L=[...k.values()].find(lt=>lt.kind==="hotel"&&lt.want.id===C);st.set(L.x,3,L.z+10).project(l);let G=i.getBoundingClientRect();return[G.left+(st.x+1)/2*at,G.top+(1-st.y)/2*E]}}),{el:i,data:Y,look:Ut,dist:Jt,size:de,key:Fe,ready:()=>gt,mount(C){tt=C,C&&(de(),Xe())},still(C){Kn!==C&&(Kn=C,C&&(Lt=Lt||v),Xe())},patient(){qi=!1}}}export{px as create,Sh as modelOf};

/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ed=0,Tf=1,nd=2;var Vh=1,Ul=2,ti=3,zn=0,tn=1,An=2,Si=0,Cs=1,Ro=2,Ef=3,Af=4,id=5,Vi=100,sd=101,rd=102,od=103,ad=104,cd=200,ld=201,fd=202,hd=203,ac=204,cc=205,ud=206,dd=207,pd=208,md=209,gd=210,xd=211,bd=212,_d=213,yd=214,lc=0,fc=1,hc=2,Ls=3,uc=4,dc=5,pc=6,mc=7,Gh=0,vd=1,Md=2,wi=0,Sd=1,wd=2,Td=3,Ed=4,Ad=5,Cd=6,Dl=7;var Hh=300,Us=301,Ds=302,gc=303,xc=304,ra=306,bc=1e3,Wi=1001,_c=1002,fn=1003,Rd=1004;var Zr=1005;var Fn=1006,Ea=1007;var Xi=1008;var si=1009,Wh=1010,Xh=1011,_r=1012,Nl=1013,ki=1014,Bn=1015,Ur=1016,Ol=1017,Fl=1018,Ns=1020,kh=35902,Yh=1021,Zh=1022,Cn=1023,Jh=1024,$h=1025,Rs=1026,Os=1027,Bl=1028,zl=1029,qh=1030,Vl=1031;var Gl=1033,wo=33776,To=33777,Eo=33778,Ao=33779,yc=35840,vc=35841,Mc=35842,Sc=35843,wc=36196,Tc=37492,Ec=37496,Ac=37808,Cc=37809,Rc=37810,Ic=37811,Pc=37812,Lc=37813,Uc=37814,Dc=37815,Nc=37816,Oc=37817,Fc=37818,Bc=37819,zc=37820,Vc=37821,Co=36492,Gc=36494,Hc=36495,Kh=36283,Wc=36284,Xc=36285,kc=36286;var Io=2300,Yc=2301,Aa=2302,Cf=2400,Rf=2401,If=2402;var Id=3200,Pd=3201;var jh=0,Ld=1,Mi="",Qe="srgb",Ws="srgb-linear",oa="linear",Se="srgb";var hs=7680;var Pf=519,Ud=512,Dd=513,Nd=514,Qh=515,Od=516,Fd=517,Bd=518,zd=519,Lf=35044;var Uf="300 es",ni=2e3,Po=2001,Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ca=Math.PI/180,Zc=180/Math.PI;function Xs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function He(n,t,e){return Math.max(t,Math.min(e,n))}function Vd(n,t){return(n%t+t)%t}function Ra(n,t,e){return(1-e)*n+e*t}function or(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function je(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],h=i[7],d=i[2],u=i[5],m=i[8],x=s[0],g=s[3],p=s[6],y=s[1],b=s[4],_=s[7],R=s[2],T=s[5],I=s[8];return r[0]=o*x+a*y+c*R,r[3]=o*g+a*b+c*T,r[6]=o*p+a*_+c*I,r[1]=l*x+f*y+h*R,r[4]=l*g+f*b+h*T,r[7]=l*p+f*_+h*I,r[2]=d*x+u*y+m*R,r[5]=d*g+u*b+m*T,r[8]=d*p+u*_+m*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-i*r*f+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=f*o-a*l,d=a*c-f*r,u=l*r-o*c,m=e*h+i*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=h*x,t[1]=(s*l-f*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(f*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ia.makeScale(t,e)),this}rotate(t){return this.premultiply(Ia.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ia=new ce;function tu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gd(){let n=Lo("canvas");return n.style.display="block",n}var Df={};function pr(n){n in Df||(Df[n]=!0,console.warn(n))}function Hd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Wd(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Xd(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var me={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Se&&(n.r=ii(n.r),n.g=ii(n.g),n.b=ii(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Se&&(n.r=Is(n.r),n.g=Is(n.g),n.b=Is(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Mi?oa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Is(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Nf=[.64,.33,.3,.6,.15,.06],Of=[.2126,.7152,.0722],Ff=[.3127,.329],Bf=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zf=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me.define({[Ws]:{primaries:Nf,whitePoint:Ff,transfer:oa,toXYZ:Bf,fromXYZ:zf,luminanceCoefficients:Of,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:Nf,whitePoint:Ff,transfer:Se,toXYZ:Bf,fromXYZ:zf,luminanceCoefficients:Of,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}});var us,Jc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{us===void 0&&(us=Lo("canvas")),us.width=t.width,us.height=t.height;let i=us.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ii(e[i]/255)*255):e[i]=ii(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kd=0,Uo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pa(s[o].image)):r.push(Pa(s[o]))}else r=Pa(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Pa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yd=0,en=class n extends Ei{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Wi,s=Wi,r=Fn,o=Xi,a=Cn,c=si,l=n.DEFAULT_ANISOTROPY,f=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Xs(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bc:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case _c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bc:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case _c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Hh;en.DEFAULT_ANISOTROPY=1;var Pe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],f=c[4],h=c[8],d=c[1],u=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(f-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,_=(u+1)/2,R=(p+1)/2,T=(f+d)/4,I=(h+x)/4,E=(m+g)/4;return b>_&&b>R?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=I/i):_>R?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=T/s,r=E/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=I/r,s=E/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-f)*(d-f));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-x)/y,this.z=(d-f)/y,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$c=class extends Ei{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new en(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Uo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends $c{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Do=class extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qc=class extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],f=i[s+2],h=i[s+3],d=r[o+0],u=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=x;return}if(h!==x||c!==d||l!==u||f!==m){let g=1-a,p=c*d+l*u+f*m+h*x,y=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let R=Math.sqrt(b),T=Math.atan2(R,p*y);g=Math.sin(g*T)/R,a=Math.sin(a*T)/R}let _=a*y;if(c=c*g+d*_,l=l*g+u*_,f=f*g+m*_,h=h*g+x*_,g===1-a){let R=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=R,l*=R,f*=R,h*=R}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],f=i[s+3],h=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+f*h+c*u-l*d,t[e+1]=c*m+f*d+l*h-a*u,t[e+2]=l*m+f*u+a*d-c*h,t[e+3]=f*m-a*h-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(s/2),h=a(r/2),d=c(i/2),u=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*f*h+l*u*m,this._y=l*u*h-d*f*m,this._z=l*f*m+d*u*h,this._w=l*f*h-d*u*m;break;case"YXZ":this._x=d*f*h+l*u*m,this._y=l*u*h-d*f*m,this._z=l*f*m-d*u*h,this._w=l*f*h+d*u*m;break;case"ZXY":this._x=d*f*h-l*u*m,this._y=l*u*h+d*f*m,this._z=l*f*m+d*u*h,this._w=l*f*h-d*u*m;break;case"ZYX":this._x=d*f*h-l*u*m,this._y=l*u*h+d*f*m,this._z=l*f*m-d*u*h,this._w=l*f*h+d*u*m;break;case"YZX":this._x=d*f*h+l*u*m,this._y=l*u*h+d*f*m,this._z=l*f*m-d*u*h,this._w=l*f*h-d*u*m;break;case"XZY":this._x=d*f*h-l*u*m,this._y=l*u*h-d*f*m,this._z=l*f*m+d*u*h,this._w=l*f*h+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],h=e[10],d=i+a+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(f-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>h){let u=2*Math.sqrt(1+i-a-h);this._w=(f-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-i-h);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+f)/u}else{let u=2*Math.sqrt(1+h-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-i*l,this._z=r*f+o*l+i*c-s*a,this._w=o*f-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-e)*f)/l,d=Math.sin(e*f)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),f=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*f,this.y=i+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return La.copy(this).projectOnVector(t),this.sub(La)}reflect(t){return this.sub(La.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(He(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},La=new O,Vf=new Ai,hn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jr.copy(i.boundingBox)),Jr.applyMatrix4(t.matrixWorld),this.union(Jr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ar),$r.subVectors(this.max,ar),ds.subVectors(t.a,ar),ps.subVectors(t.b,ar),ms.subVectors(t.c,ar),gi.subVectors(ps,ds),xi.subVectors(ms,ps),Ui.subVectors(ds,ms);let e=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Ui.z,Ui.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Ui.z,0,-Ui.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Ui.y,Ui.x,0];return!Ua(e,ds,ps,ms,$r)||(e=[1,0,0,0,1,0,0,0,1],!Ua(e,ds,ps,ms,$r))?!1:(qr.crossVectors(gi,xi),e=[qr.x,qr.y,qr.z],Ua(e,ds,ps,ms,$r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},$n=[new O,new O,new O,new O,new O,new O,new O,new O],wn=new O,Jr=new hn,ds=new O,ps=new O,ms=new O,gi=new O,xi=new O,Ui=new O,ar=new O,$r=new O,qr=new O,Di=new O;function Ua(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Di.fromArray(n,r);let a=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),c=t.dot(Di),l=e.dot(Di),f=i.dot(Di);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var Zd=new hn,cr=new O,Da=new O,oi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Zd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cr.subVectors(t,this.center);let e=cr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(cr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cr.copy(t.center).add(Da)),this.expandByPoint(cr.copy(t.center).sub(Da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new O,Na=new O,Kr=new O,bi=new O,Oa=new O,jr=new O,Fa=new O,Fs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Na.copy(t).add(e).multiplyScalar(.5),Kr.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(Na);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Kr),a=bi.dot(this.direction),c=-bi.dot(Kr),l=bi.lengthSq(),f=Math.abs(1-o*o),h,d,u,m;if(f>0)if(h=o*c-a,d=o*a-c,m=r*f,h>=0)if(d>=-m)if(d<=m){let x=1/f;h*=x,d*=x,u=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),u=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),u=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),u=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Na).addScaledVector(Kr,d),u}intersectSphere(t,e){qn.subVectors(t.center,this.origin);let i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,i,s,r){Oa.subVectors(e,t),jr.subVectors(i,t),Fa.crossVectors(Oa,jr);let o=this.direction.dot(Fa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,t);let c=a*this.direction.dot(jr.crossVectors(bi,jr));if(c<0)return null;let l=a*this.direction.dot(Oa.cross(bi));if(l<0||c+l>o)return null;let f=-a*bi.dot(Fa);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class n{constructor(t,e,i,s,r,o,a,c,l,f,h,d,u,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,f,h,d,u,m,x,g)}set(t,e,i,s,r,o,a,c,l,f,h,d,u,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=h,p[14]=d,p[3]=u,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),o=1/gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*f,u=o*h,m=a*f,x=a*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=u+m*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=m+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*f,u=c*h,m=l*f,x=l*h;e[0]=d+x*a,e[4]=m*a-u,e[8]=o*l,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=u*a-m,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*f,u=c*h,m=l*f,x=l*h;e[0]=d-x*a,e[4]=-o*h,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*f,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*f,u=o*h,m=a*f,x=a*h;e[0]=c*f,e[4]=m*l-u,e[8]=d*l+x,e[1]=c*h,e[5]=x*l+d,e[9]=u*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,m=a*c,x=a*l;e[0]=c*f,e[4]=x-d*h,e[8]=m*h+u,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=u*h+m,e[10]=d-x*h}else if(t.order==="XZY"){let d=o*c,u=o*l,m=a*c,x=a*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=d*h+x,e[5]=o*f,e[9]=u*h-m,e[2]=m*h-u,e[6]=a*f,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jd,t,$d)}lookAt(t,e,i){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),_i.crossVectors(i,an),_i.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),_i.crossVectors(i,an)),_i.normalize(),Qr.crossVectors(an,_i),s[0]=_i.x,s[4]=Qr.x,s[8]=an.x,s[1]=_i.y,s[5]=Qr.y,s[9]=an.y,s[2]=_i.z,s[6]=Qr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],h=i[5],d=i[9],u=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],b=i[7],_=i[11],R=i[15],T=s[0],I=s[4],E=s[8],v=s[12],M=s[1],L=s[5],X=s[9],z=s[13],Z=s[2],st=s[6],$=s[10],ut=s[14],j=s[3],Mt=s[7],F=s[11],H=s[15];return r[0]=o*T+a*M+c*Z+l*j,r[4]=o*I+a*L+c*st+l*Mt,r[8]=o*E+a*X+c*$+l*F,r[12]=o*v+a*z+c*ut+l*H,r[1]=f*T+h*M+d*Z+u*j,r[5]=f*I+h*L+d*st+u*Mt,r[9]=f*E+h*X+d*$+u*F,r[13]=f*v+h*z+d*ut+u*H,r[2]=m*T+x*M+g*Z+p*j,r[6]=m*I+x*L+g*st+p*Mt,r[10]=m*E+x*X+g*$+p*F,r[14]=m*v+x*z+g*ut+p*H,r[3]=y*T+b*M+_*Z+R*j,r[7]=y*I+b*L+_*st+R*Mt,r[11]=y*E+b*X+_*$+R*F,r[15]=y*v+b*z+_*ut+R*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],h=t[6],d=t[10],u=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*h-s*l*h-r*a*d+i*l*d+s*a*u-i*c*u)+x*(+e*c*u-e*l*d+r*o*d-s*o*u+s*l*f-r*c*f)+g*(+e*l*h-e*a*u-r*o*h+i*o*u+r*a*f-i*l*f)+p*(-s*a*f-e*c*h+e*a*d+s*o*h-i*o*d+i*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],d=t[10],u=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=h*g*l-x*d*l+x*c*u-a*g*u-h*c*p+a*d*p,b=m*d*l-f*g*l-m*c*u+o*g*u+f*c*p-o*d*p,_=f*x*l-m*h*l+m*a*u-o*x*u-f*a*p+o*h*p,R=m*h*c-f*x*c-m*a*d+o*x*d+f*a*g-o*h*g,T=e*y+i*b+s*_+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/T;return t[0]=y*I,t[1]=(x*d*r-h*g*r-x*s*u+i*g*u+h*s*p-i*d*p)*I,t[2]=(a*g*r-x*c*r+x*s*l-i*g*l-a*s*p+i*c*p)*I,t[3]=(h*c*r-a*d*r-h*s*l+i*d*l+a*s*u-i*c*u)*I,t[4]=b*I,t[5]=(f*g*r-m*d*r+m*s*u-e*g*u-f*s*p+e*d*p)*I,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*I,t[7]=(o*d*r-f*c*r+f*s*l-e*d*l-o*s*u+e*c*u)*I,t[8]=_*I,t[9]=(m*h*r-f*x*r-m*i*u+e*x*u+f*i*p-e*h*p)*I,t[10]=(o*x*r-m*a*r+m*i*l-e*x*l-o*i*p+e*a*p)*I,t[11]=(f*a*r-o*h*r-f*i*l+e*h*l+o*i*u-e*a*u)*I,t[12]=R*I,t[13]=(f*x*s-m*h*s+m*i*d-e*x*d-f*i*g+e*h*g)*I,t[14]=(m*a*s-o*x*s-m*i*c+e*x*c+o*i*g-e*a*g)*I,t[15]=(o*h*s-f*a*s+f*i*c-e*h*c-o*i*d+e*a*d)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+i,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,h=a+a,d=r*l,u=r*f,m=r*h,x=o*f,g=o*h,p=a*h,y=c*l,b=c*f,_=c*h,R=i.x,T=i.y,I=i.z;return s[0]=(1-(x+p))*R,s[1]=(u+_)*R,s[2]=(m-b)*R,s[3]=0,s[4]=(u-_)*T,s[5]=(1-(d+p))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(m+b)*I,s[9]=(g-y)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),a=gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);let l=1/r,f=1/o,h=1/a;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=f,Tn.elements[5]*=f,Tn.elements[6]*=f,Tn.elements[8]*=h,Tn.elements[9]*=h,Tn.elements[10]*=h,e.setFromRotationMatrix(Tn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ni){let c=this.elements,l=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),u,m;if(a===ni)u=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Po)u=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ni){let c=this.elements,l=1/(e-t),f=1/(i-s),h=1/(o-r),d=(e+t)*l,u=(i+s)*f,m,x;if(a===ni)m=(o+r)*h,x=-2*h;else if(a===Po)m=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},gs=new O,Tn=new pe,Jd=new O(0,0,0),$d=new O(1,1,1),_i=new O,Qr=new O,an=new O,Gf=new pe,Hf=new Ai,Vn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qd=0,Wf=new O,xs=new Ai,Kn=new pe,to=new O,lr=new O,Kd=new O,jd=new Ai,Xf=new O(1,0,0),kf=new O(0,1,0),Yf=new O(0,0,1),Zf={type:"added"},Qd={type:"removed"},bs={type:"childadded",child:null},Ba={type:"childremoved",child:null},Ue=class n extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new Vn,i=new Ai,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ce}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(Xf,t)}rotateY(t){return this.rotateOnAxis(kf,t)}rotateZ(t){return this.rotateOnAxis(Yf,t)}translateOnAxis(t,e){return Wf.copy(t).applyQuaternion(this.quaternion),this.position.add(Wf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xf,t)}translateY(t){return this.translateOnAxis(kf,t)}translateZ(t){return this.translateOnAxis(Yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?to.copy(t):to.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(lr,to,this.up):Kn.lookAt(to,lr,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(Kn),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zf),bs.child=t,this.dispatchEvent(bs),bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zf),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,Kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),h=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ue.DEFAULT_UP=new O(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new O,jn=new O,za=new O,Qn=new O,_s=new O,ys=new O,Jf=new O,Va=new O,Ga=new O,Ha=new O,Wa=new Pe,Xa=new Pe,ka=new Pe,Gi=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),En.subVectors(t,e),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){En.subVectors(s,e),jn.subVectors(i,e),za.subVectors(t,e);let o=En.dot(En),a=En.dot(jn),c=En.dot(za),l=jn.dot(jn),f=jn.dot(za),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(l*c-a*f)*d,m=(o*f-a*c)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Wa.setScalar(0),Xa.setScalar(0),ka.setScalar(0),Wa.fromBufferAttribute(t,e),Xa.fromBufferAttribute(t,i),ka.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wa,r.x),o.addScaledVector(Xa,r.y),o.addScaledVector(ka,r.z),o}static isFrontFacing(t,e,i,s){return En.subVectors(i,e),jn.subVectors(t,e),En.cross(jn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),En.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;_s.subVectors(s,i),ys.subVectors(r,i),Va.subVectors(t,i);let c=_s.dot(Va),l=ys.dot(Va);if(c<=0&&l<=0)return e.copy(i);Ga.subVectors(t,s);let f=_s.dot(Ga),h=ys.dot(Ga);if(f>=0&&h<=f)return e.copy(s);let d=c*h-f*l;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(_s,o);Ha.subVectors(t,r);let u=_s.dot(Ha),m=ys.dot(Ha);if(m>=0&&u<=m)return e.copy(r);let x=u*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(ys,a);let g=f*m-u*h;if(g<=0&&h-f>=0&&u-m>=0)return Jf.subVectors(r,s),a=(h-f)/(h-f+(u-m)),e.copy(s).addScaledVector(Jf,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(_s,o).addScaledVector(ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},eo={h:0,s:0,l:0};function Ya(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var oe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=me.workingColorSpace){if(t=Vd(t,1),e=He(e,0,1),i=He(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ya(o,r,t+1/3),this.g=Ya(o,r,t),this.b=Ya(o,r,t-1/3)}return me.toWorkingColorSpace(this,s),this}setStyle(t,e=Qe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let i=eu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return me.fromWorkingColorSpace(Xe.copy(this),t),Math.round(He(Xe.r*255,0,255))*65536+Math.round(He(Xe.g*255,0,255))*256+Math.round(He(Xe.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(Xe.copy(this),e);let i=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Qe){me.fromWorkingColorSpace(Xe.copy(this),t);let e=Xe.r,i=Xe.g,s=Xe.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(eo);let i=Ra(yi.h,eo.h,e),s=Ra(yi.s,eo.s,e),r=Ra(yi.l,eo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new oe;oe.NAMES=eu;var tp=0,ai=class extends Ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Xs(),this.name="",this.blending=Cs,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=cc,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ac&&(i.blendSrc=this.blendSrc),this.blendDst!==cc&&(i.blendDst=this.blendDst),this.blendEquation!==Vi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ci=class extends ai{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new O,no=new xt,Oe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Lf,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=or(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=or(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=or(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=or(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=or(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lf&&(t.usage=this.usage),t}};var No=class extends Oe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Oo=class extends Oe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends Oe{constructor(t,e,i){super(new Float32Array(t),e,i)}},ep=0,xn=new pe,Za=new Ue,vs=new O,cn=new hn,fr=new hn,Ge=new O,we=class n extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tu(t)?Oo:No)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return Za.lookAt(t),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(cn.min,fr.min),cn.expandByPoint(Ge),Ge.addVectors(cn.max,fr.max),cn.expandByPoint(Ge)):(cn.expandByPoint(fr.min),cn.expandByPoint(fr.max))}cn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Ge.fromBufferAttribute(a,l),c&&(vs.fromBufferAttribute(t,l),Ge.add(vs)),s=Math.max(s,i.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new O,c[E]=new O;let l=new O,f=new O,h=new O,d=new xt,u=new xt,m=new xt,x=new O,g=new O;function p(E,v,M){l.fromBufferAttribute(i,E),f.fromBufferAttribute(i,v),h.fromBufferAttribute(i,M),d.fromBufferAttribute(r,E),u.fromBufferAttribute(r,v),m.fromBufferAttribute(r,M),f.sub(l),h.sub(l),u.sub(d),m.sub(d);let L=1/(u.x*m.y-m.x*u.y);isFinite(L)&&(x.copy(f).multiplyScalar(m.y).addScaledVector(h,-u.y).multiplyScalar(L),g.copy(h).multiplyScalar(u.x).addScaledVector(f,-m.x).multiplyScalar(L),a[E].add(x),a[v].add(x),a[M].add(x),c[E].add(g),c[v].add(g),c[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,v=y.length;E<v;++E){let M=y[E],L=M.start,X=M.count;for(let z=L,Z=L+X;z<Z;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let b=new O,_=new O,R=new O,T=new O;function I(E){R.fromBufferAttribute(s,E),T.copy(R);let v=a[E];b.copy(v),b.sub(R.multiplyScalar(R.dot(v))).normalize(),_.crossVectors(T,v);let L=_.dot(c[E])<0?-1:1;o.setXYZW(E,b.x,b.y,b.z,L)}for(let E=0,v=y.length;E<v;++E){let M=y[E],L=M.start,X=M.count;for(let z=L,Z=L+X;z<Z;z+=3)I(t.getX(z+0)),I(t.getX(z+1)),I(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,f=new O,h=new O;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(f),c.add(f),l.add(f),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,h=a.normalized,d=new l.constructor(c.length*f),u=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*f;for(let p=0;p<f;p++)d[m++]=l[u++]}return new Oe(d,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){let d=l[f],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];f.push(u.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],h=r[l];for(let d=0,u=h.length;d<u;d++)f.push(h[d].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$f=new pe,Ni=new Fs,io=new oi,qf=new O,so=new O,ro=new O,oo=new O,Ja=new O,ao=new O,Kf=new O,co=new O,Le=class extends Ue{constructor(t=new we,e=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ao.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],h=r[c];f!==0&&(Ja.fromBufferAttribute(h,t),o?ao.addScaledVector(Ja,f):ao.addScaledVector(Ja.sub(e),f))}e.add(ao)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),io.copy(i.boundingSphere),io.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(io.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(io,qf)===null||Ni.origin.distanceToSquared(qf)>(t.far-t.near)**2))&&($f.copy(r).invert(),Ni.copy(t.ray).applyMatrix4($f),!(i.boundingBox!==null&&Ni.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,u.start),b=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let _=y,R=b;_<R;_+=3){let T=a.getX(_),I=a.getX(_+1),E=a.getX(_+2);s=lo(this,p,t,i,l,f,h,T,I,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),b=a.getX(g+1),_=a.getX(g+2);s=lo(this,o,t,i,l,f,h,y,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],y=Math.max(g.start,u.start),b=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let _=y,R=b;_<R;_+=3){let T=_,I=_+1,E=_+2;s=lo(this,p,t,i,l,f,h,T,I,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let y=g,b=g+1,_=g+2;s=lo(this,o,t,i,l,f,h,y,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function np(n,t,e,i,s,r,o,a){let c;if(t.side===tn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===zn,a),c===null)return null;co.copy(a),co.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(co);return l<e.near||l>e.far?null:{distance:l,point:co.clone(),object:n}}function lo(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,so),n.getVertexPosition(c,ro),n.getVertexPosition(l,oo);let f=np(n,t,e,i,so,ro,oo,Kf);if(f){let h=new O;Gi.getBarycoord(Kf,so,ro,oo,h),s&&(f.uv=Gi.getInterpolatedAttribute(s,a,c,l,h,new xt)),r&&(f.uv1=Gi.getInterpolatedAttribute(r,a,c,l,h,new xt)),o&&(f.normal=Gi.getInterpolatedAttribute(o,a,c,l,h,new O),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};Gi.getNormal(so,ro,oo,d.normal),f.face=d,f.barycoord=h}return f}var $e=class n extends we{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],h=[],d=0,u=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(h,2));function m(x,g,p,y,b,_,R,T,I,E,v){let M=_/I,L=R/E,X=_/2,z=R/2,Z=T/2,st=I+1,$=E+1,ut=0,j=0,Mt=new O;for(let F=0;F<$;F++){let H=F*L-z;for(let it=0;it<st;it++){let St=it*M-X;Mt[x]=St*y,Mt[g]=H*b,Mt[p]=Z,l.push(Mt.x,Mt.y,Mt.z),Mt[x]=0,Mt[g]=0,Mt[p]=T>0?1:-1,f.push(Mt.x,Mt.y,Mt.z),h.push(it/I),h.push(1-F/E),ut+=1}}for(let F=0;F<E;F++)for(let H=0;H<I;H++){let it=d+H+st*F,St=d+H+st*(F+1),W=d+(H+1)+st*(F+1),et=d+(H+1)+st*F;c.push(it,St,et),c.push(St,W,et),j+=6}a.addGroup(u,j,v),u+=j,d+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ze(n){let t={};for(let e=0;e<n.length;e++){let i=Bs(n[e]);for(let s in i)t[s]=i[s]}return t}function ip(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function nu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var sp={clone:Bs,merge:Ze},rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends ai{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Fo=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new O,jf=new xt,Qf=new xt,ln=class extends Fo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zc*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,jf,Qf),e.subVectors(Qf,jf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ca*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ms=-90,Ss=1,Kc=class extends Ue{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Ms,Ss,t,e);s.layers=this.layers,this.add(s);let r=new ln(Ms,Ss,t,e);r.layers=this.layers,this.add(r);let o=new ln(Ms,Ss,t,e);o.layers=this.layers,this.add(o);let a=new ln(Ms,Ss,t,e);a.layers=this.layers,this.add(a);let c=new ln(Ms,Ss,t,e);c.layers=this.layers,this.add(c);let l=new ln(Ms,Ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(h,d,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Bo=class extends en{constructor(t,e,i,s,r,o,a,c,l,f){t=t!==void 0?t:[],e=e!==void 0?e:Us,super(t,e,i,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jc=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Bo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $e(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Si});r.uniforms.tEquirect.value=e;let o=new Le(s,r),a=e.minFilter;return e.minFilter===Xi&&(e.minFilter=Fn),new Kc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},$a=new O,ap=new O,cp=new ce,ei=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$a.subVectors(i,e).cross(ap.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta($a),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||cp.getNormalMatrix(t),s=this.coplanarPoint($a).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new oi,fo=new O,vr=class{constructor(t=new ei,e=new ei,i=new ei,s=new ei,r=new ei,o=new ei){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ni){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],f=s[5],h=s[6],d=s[7],u=s[8],m=s[9],x=s[10],g=s[11],p=s[12],y=s[13],b=s[14],_=s[15];if(i[0].setComponents(c-r,d-l,g-u,_-p).normalize(),i[1].setComponents(c+r,d+l,g+u,_+p).normalize(),i[2].setComponents(c+o,d+f,g+m,_+y).normalize(),i[3].setComponents(c-o,d-f,g-m,_-y).normalize(),i[4].setComponents(c-a,d-h,g-x,_-b).normalize(),e===ni)i[5].setComponents(c+a,d+h,g+x,_+b).normalize();else if(e===Po)i[5].setComponents(a,h,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){return Oi.center.set(0,0,0),Oi.radius=.7071067811865476,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(fo.x=s.normal.x>0?t.max.x:t.min.x,fo.y=s.normal.y>0?t.max.y:t.min.y,fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function iu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function lp(n){let t=new WeakMap;function e(a,c){let l=a.array,f=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,f),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let f=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,f);else{h.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<h.length;u++){let m=h[d],x=h[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let u=0,m=h.length;u<m;u++){let x=h[u];n.bufferSubData(l,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Rn=class n extends we{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,f=c+1,h=t/a,d=e/c,u=[],m=[],x=[],g=[];for(let p=0;p<f;p++){let y=p*d-o;for(let b=0;b<l;b++){let _=b*h-r;m.push(_,-y,0),x.push(0,0,1),g.push(b/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let b=y+l*p,_=y+l*(p+1),R=y+1+l*(p+1),T=y+1+l*p;u.push(b,_,T),u.push(_,R,T)}this.setIndex(u),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hp=`#ifdef USE_ALPHAHASH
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
#endif`,up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gp=`#ifdef USE_AOMAP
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
#endif`,xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
#endif`,_p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sp=`#ifdef USE_IRIDESCENCE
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
#endif`,wp=`#ifdef USE_BUMPMAP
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Up=`#define PI 3.141592653589793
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
} // validated`,Dp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Np=`vec3 transformedNormal = objectNormal;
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
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kp=`#ifdef USE_GRADIENTMAP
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
}`,jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a0=`PhysicalMaterial material;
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
#endif`,c0=`struct PhysicalMaterial {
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
}`,l0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,im=`#ifdef USE_TRANSMISSION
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
#endif`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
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
}`,gm=`#if DEPTH_PACKING == 3200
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
}`,xm=`#define DISTANCE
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
}`,bm=`#define DISTANCE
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,wm=`uniform vec3 diffuse;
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
}`,Tm=`#define LAMBERT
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
}`,Em=`#define LAMBERT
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
}`,Am=`#define MATCAP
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
}`,Cm=`#define MATCAP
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
}`,Rm=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Pm=`#define PHONG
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
}`,Lm=`#define PHONG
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
}`,Um=`#define STANDARD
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
}`,Dm=`#define STANDARD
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
}`,Nm=`#define TOON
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
}`,Om=`#define TOON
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
}`,Fm=`uniform float size;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:fp,alphahash_pars_fragment:hp,alphamap_fragment:up,alphamap_pars_fragment:dp,alphatest_fragment:pp,alphatest_pars_fragment:mp,aomap_fragment:gp,aomap_pars_fragment:xp,batching_pars_vertex:bp,batching_vertex:_p,begin_vertex:yp,beginnormal_vertex:vp,bsdfs:Mp,iridescence_fragment:Sp,bumpmap_pars_fragment:wp,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:Ep,clipping_planes_pars_vertex:Ap,clipping_planes_vertex:Cp,color_fragment:Rp,color_pars_fragment:Ip,color_pars_vertex:Pp,color_vertex:Lp,common:Up,cube_uv_reflection_fragment:Dp,defaultnormal_vertex:Np,displacementmap_pars_vertex:Op,displacementmap_vertex:Fp,emissivemap_fragment:Bp,emissivemap_pars_fragment:zp,colorspace_fragment:Vp,colorspace_pars_fragment:Gp,envmap_fragment:Hp,envmap_common_pars_fragment:Wp,envmap_pars_fragment:Xp,envmap_pars_vertex:kp,envmap_physical_pars_fragment:n0,envmap_vertex:Yp,fog_vertex:Zp,fog_pars_vertex:Jp,fog_fragment:$p,fog_pars_fragment:qp,gradientmap_pars_fragment:Kp,lightmap_pars_fragment:jp,lights_lambert_fragment:Qp,lights_lambert_pars_fragment:t0,lights_pars_begin:e0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:o0,lights_physical_fragment:a0,lights_physical_pars_fragment:c0,lights_fragment_begin:l0,lights_fragment_maps:f0,lights_fragment_end:h0,logdepthbuf_fragment:u0,logdepthbuf_pars_fragment:d0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:x0,map_particle_fragment:b0,map_particle_pars_fragment:_0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:v0,morphinstance_vertex:M0,morphcolor_vertex:S0,morphnormal_vertex:w0,morphtarget_pars_vertex:T0,morphtarget_vertex:E0,normal_fragment_begin:A0,normal_fragment_maps:C0,normal_pars_fragment:R0,normal_pars_vertex:I0,normal_vertex:P0,normalmap_pars_fragment:L0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:D0,clearcoat_pars_fragment:N0,iridescence_pars_fragment:O0,opaque_fragment:F0,packing:B0,premultiplied_alpha_fragment:z0,project_vertex:V0,dithering_fragment:G0,dithering_pars_fragment:H0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:k0,shadowmap_pars_vertex:Y0,shadowmap_vertex:Z0,shadowmask_pars_fragment:J0,skinbase_vertex:$0,skinning_pars_vertex:q0,skinning_vertex:K0,skinnormal_vertex:j0,specularmap_fragment:Q0,specularmap_pars_fragment:tm,tonemapping_fragment:em,tonemapping_pars_fragment:nm,transmission_fragment:im,transmission_pars_fragment:sm,uv_pars_fragment:rm,uv_pars_vertex:om,uv_vertex:am,worldpos_vertex:cm,background_vert:lm,background_frag:fm,backgroundCube_vert:hm,backgroundCube_frag:um,cube_vert:dm,cube_frag:pm,depth_vert:mm,depth_frag:gm,distanceRGBA_vert:xm,distanceRGBA_frag:bm,equirect_vert:_m,equirect_frag:ym,linedashed_vert:vm,linedashed_frag:Mm,meshbasic_vert:Sm,meshbasic_frag:wm,meshlambert_vert:Tm,meshlambert_frag:Em,meshmatcap_vert:Am,meshmatcap_frag:Cm,meshnormal_vert:Rm,meshnormal_frag:Im,meshphong_vert:Pm,meshphong_frag:Lm,meshphysical_vert:Um,meshphysical_frag:Dm,meshtoon_vert:Nm,meshtoon_frag:Om,points_vert:Fm,points_frag:Bm,shadow_vert:zm,shadow_frag:Vm,sprite_vert:Gm,sprite_frag:Hm},It={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},On={basic:{uniforms:Ze([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Ze([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new oe(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Ze([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Ze([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Ze([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new oe(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Ze([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Ze([It.points,It.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Ze([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Ze([It.common,It.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Ze([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Ze([It.sprite,It.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:Ze([It.common,It.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:Ze([It.lights,It.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};On.physical={uniforms:Ze([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var ho={r:0,b:0,g:0},Fi=new Vn,Wm=new pe;function Xm(n,t,e,i,s,r,o){let a=new oe(0),c=r===!0?0:1,l,f,h=null,d=0,u=null;function m(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?e:t).get(b)),b}function x(y){let b=!1,_=m(y);_===null?p(a,c):_&&_.isColor&&(p(_,1),b=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,b){let _=m(b);_&&(_.isCubeTexture||_.mapping===ra)?(f===void 0&&(f=new Le(new $e(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Bs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(R,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Fi.copy(b.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),f.material.uniforms.envMap.value=_,f.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(Fi)),f.material.toneMapped=me.getTransfer(_.colorSpace)!==Se,(h!==_||d!==_.version||u!==n.toneMapping)&&(f.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Le(new Rn(2,2),new Gn({name:"BackgroundMaterial",uniforms:Bs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=me.getTransfer(_.colorSpace)!==Se,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,b){y.getRGB(ho,nu(n)),i.buffers.color.setClear(ho.r,ho.g,ho.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g}}function km(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(M,L,X,z,Z){let st=!1,$=h(z,X,L);r!==$&&(r=$,l(r.object)),st=u(M,z,X,Z),st&&m(M,z,X,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,_(M,L,X,z),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function f(M){return n.deleteVertexArray(M)}function h(M,L,X){let z=X.wireframe===!0,Z=i[M.id];Z===void 0&&(Z={},i[M.id]=Z);let st=Z[L.id];st===void 0&&(st={},Z[L.id]=st);let $=st[z];return $===void 0&&($=d(c()),st[z]=$),$}function d(M){let L=[],X=[],z=[];for(let Z=0;Z<e;Z++)L[Z]=0,X[Z]=0,z[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:X,attributeDivisors:z,object:M,attributes:{},index:null}}function u(M,L,X,z){let Z=r.attributes,st=L.attributes,$=0,ut=X.getAttributes();for(let j in ut)if(ut[j].location>=0){let F=Z[j],H=st[j];if(H===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(H=M.instanceColor)),F===void 0||F.attribute!==H||H&&F.data!==H.data)return!0;$++}return r.attributesNum!==$||r.index!==z}function m(M,L,X,z){let Z={},st=L.attributes,$=0,ut=X.getAttributes();for(let j in ut)if(ut[j].location>=0){let F=st[j];F===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(F=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(F=M.instanceColor));let H={};H.attribute=F,F&&F.data&&(H.data=F.data),Z[j]=H,$++}r.attributes=Z,r.attributesNum=$,r.index=z}function x(){let M=r.newAttributes;for(let L=0,X=M.length;L<X;L++)M[L]=0}function g(M){p(M,0)}function p(M,L){let X=r.newAttributes,z=r.enabledAttributes,Z=r.attributeDivisors;X[M]=1,z[M]===0&&(n.enableVertexAttribArray(M),z[M]=1),Z[M]!==L&&(n.vertexAttribDivisor(M,L),Z[M]=L)}function y(){let M=r.newAttributes,L=r.enabledAttributes;for(let X=0,z=L.length;X<z;X++)L[X]!==M[X]&&(n.disableVertexAttribArray(X),L[X]=0)}function b(M,L,X,z,Z,st,$){$===!0?n.vertexAttribIPointer(M,L,X,Z,st):n.vertexAttribPointer(M,L,X,z,Z,st)}function _(M,L,X,z){x();let Z=z.attributes,st=X.getAttributes(),$=L.defaultAttributeValues;for(let ut in st){let j=st[ut];if(j.location>=0){let Mt=Z[ut];if(Mt===void 0&&(ut==="instanceMatrix"&&M.instanceMatrix&&(Mt=M.instanceMatrix),ut==="instanceColor"&&M.instanceColor&&(Mt=M.instanceColor)),Mt!==void 0){let F=Mt.normalized,H=Mt.itemSize,it=t.get(Mt);if(it===void 0)continue;let St=it.buffer,W=it.type,et=it.bytesPerElement,bt=W===n.INT||W===n.UNSIGNED_INT||Mt.gpuType===Nl;if(Mt.isInterleavedBufferAttribute){let dt=Mt.data,Bt=dt.stride,zt=Mt.offset;if(dt.isInstancedInterleavedBuffer){for(let Yt=0;Yt<j.locationSize;Yt++)p(j.location+Yt,dt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Yt=0;Yt<j.locationSize;Yt++)g(j.location+Yt);n.bindBuffer(n.ARRAY_BUFFER,St);for(let Yt=0;Yt<j.locationSize;Yt++)b(j.location+Yt,H/j.locationSize,W,F,Bt*et,(zt+H/j.locationSize*Yt)*et,bt)}else{if(Mt.isInstancedBufferAttribute){for(let dt=0;dt<j.locationSize;dt++)p(j.location+dt,Mt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let dt=0;dt<j.locationSize;dt++)g(j.location+dt);n.bindBuffer(n.ARRAY_BUFFER,St);for(let dt=0;dt<j.locationSize;dt++)b(j.location+dt,H/j.locationSize,W,F,H*et,H/j.locationSize*dt*et,bt)}}else if($!==void 0){let F=$[ut];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(j.location,F);break;case 3:n.vertexAttrib3fv(j.location,F);break;case 4:n.vertexAttrib4fv(j.location,F);break;default:n.vertexAttrib1fv(j.location,F)}}}}y()}function R(){E();for(let M in i){let L=i[M];for(let X in L){let z=L[X];for(let Z in z)f(z[Z].object),delete z[Z];delete L[X]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;let L=i[M.id];for(let X in L){let z=L[X];for(let Z in z)f(z[Z].object),delete z[Z];delete L[X]}delete i[M.id]}function I(M){for(let L in i){let X=i[L];if(X[M.id]===void 0)continue;let z=X[M.id];for(let Z in z)f(z[Z].object),delete z[Z];delete X[M.id]}}function E(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:v,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Ym(n,t,e){let i;function s(l){i=l}function r(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function o(l,f,h){h!==0&&(n.drawArraysInstanced(i,l,f,h),e.update(f,i,h))}function a(l,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,h);let u=0;for(let m=0;m<h;m++)u+=f[m];e.update(u,i,1)}function c(l,f,h,d){if(h===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)o(l[m],f[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,f,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=f[x]*d[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Zm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Cn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let E=I===Ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==si&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Bn&&!E)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:R,maxSamples:T}}function Jm(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ei,a=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||s;return s=d,i=h.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=f(h,d,0)},this.setState=function(h,d,u){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!g)r?f(null):l();else{let y=r?0:i,b=y*4,_=p.clippingState||null;c.value=_,_=f(m,d,b,u);for(let R=0;R!==b;++R)_[R]=e[R];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,d,u,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=u+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,_=u;b!==x;++b,_+=4)o.copy(h[b]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function $m(n){let t=new WeakMap;function e(o,a){return a===gc?o.mapping=Us:a===xc&&(o.mapping=Ds),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===gc||a===xc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new jc(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Yi=class extends Fo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Es=4,th=[.125,.215,.35,.446,.526,.582],Hi=20,qa=new Yi,eh=new oe,Ka=null,ja=0,Qa=0,tc=!1,zi=(1+Math.sqrt(5))/2,ws=1/zi,nh=[new O(-zi,ws,0),new O(zi,ws,0),new O(-ws,0,zi),new O(ws,0,zi),new O(0,zi,-ws),new O(0,zi,ws),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],zo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ka=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ka,ja,Qa),this._renderer.xr.enabled=tc,t.scissorTest=!1,uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Us||t.mapping===Ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ka=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Ur,format:Cn,colorSpace:Ws,depthBuffer:!1},s=ih(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qm(r)),this._blurMaterial=Km(r,t,e)}return s}_compileMaterial(t){let e=new Le(this._lodPlanes[0],t);this._renderer.compile(e,qa)}_sceneToCubeUV(t,e,i,s){let a=new ln(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(eh),f.toneMapping=wi,f.autoClear=!1;let u=new Ci({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new Le(new $e,u),x=!1,g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,x=!0):(u.color.copy(eh),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let b=this._cubeSize;uo(s,y*b,p>2?b:0,b,b),f.setRenderTarget(s),x&&f.render(m,a),f.render(t,a)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=h,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Us||t.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;uo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,qa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=nh[(s-r-1)%nh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new Le(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Hi-1),x=r/m,g=isFinite(r)?1+Math.floor(f*x):Hi;g>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hi}`);let p=[],y=0;for(let I=0;I<Hi;++I){let E=I/x,v=Math.exp(-E*E/2);p.push(v),I===0?y+=v:I<g&&(y+=2*v)}for(let I=0;I<p.length;I++)p[I]=p[I]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-i;let _=this._sizeLods[s],R=3*_*(s>b-Es?s-b+Es:0),T=4*(this._cubeSize-_);uo(e,R,T,3*_,2*_),c.setRenderTarget(e),c.render(h,qa)}};function qm(n){let t=[],e=[],i=[],s=n,r=n-Es+1+th.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Es?c=th[o-n+Es-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),f=-l,h=1+l,d=[f,f,h,f,h,h,f,f,h,h,f,h],u=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*u),b=new Float32Array(g*m*u),_=new Float32Array(p*m*u);for(let T=0;T<u;T++){let I=T%3*2/3-1,E=T>2?0:-1,v=[I,E,0,I+2/3,E,0,I+2/3,E+1,0,I,E,0,I+2/3,E+1,0,I,E+1,0];y.set(v,x*m*T),b.set(d,g*m*T);let M=[T,T,T,T,T,T];_.set(M,p*m*T)}let R=new we;R.setAttribute("position",new Oe(y,x)),R.setAttribute("uv",new Oe(b,g)),R.setAttribute("faceIndex",new Oe(_,p)),t.push(R),s>Es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ih(n,t,e){let i=new ri(n,t,e);return i.texture.mapping=ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function uo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Km(n,t,e){let i=new Float32Array(Hi),s=new O(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function sh(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function rh(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Hl(){return`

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
	`}function jm(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===gc||c===xc,f=c===Us||c===Ds;if(l||f){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new zo(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let u=a.image;return l&&u&&u.height>0||f&&u&&s(u)?(e===null&&(e=new zo(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Qm(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&pr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function t1(n,t,e,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(h){let d=h.attributes;for(let m in d)t.update(d[m],n.ARRAY_BUFFER);let u=h.morphAttributes;for(let m in u){let x=u[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],n.ARRAY_BUFFER)}}function l(h){let d=[],u=h.index,m=h.attributes.position,x=0;if(u!==null){let y=u.array;x=u.version;for(let b=0,_=y.length;b<_;b+=3){let R=y[b+0],T=y[b+1],I=y[b+2];d.push(R,T,T,I,I,R)}}else if(m!==void 0){let y=m.array;x=m.version;for(let b=0,_=y.length/3-1;b<_;b+=3){let R=b+0,T=b+1,I=b+2;d.push(R,T,T,I,I,R)}}else return;let g=new(tu(d)?Oo:No)(d,1);g.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,g)}function f(h){let d=r.get(h);if(d){let u=h.index;u!==null&&d.version<u.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function e1(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function l(d,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,d*o,m),e.update(u,i,m))}function f(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,i,1)}function h(d,u,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,u[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=u[y]*x[y];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function n1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function i1(n,t,e){let i=new WeakMap,s=new Pe;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,d=i.get(a);if(d===void 0||d.count!==h){let v=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;u===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*R*4*h),I=new Do(T,_,R,h);I.type=Bn,I.needsUpdate=!0;let E=b*4;for(let M=0;M<h;M++){let L=g[M],X=p[M],z=y[M],Z=_*R*4*M;for(let st=0;st<L.count;st++){let $=st*E;u===!0&&(s.fromBufferAttribute(L,st),T[Z+$+0]=s.x,T[Z+$+1]=s.y,T[Z+$+2]=s.z,T[Z+$+3]=0),m===!0&&(s.fromBufferAttribute(X,st),T[Z+$+4]=s.x,T[Z+$+5]=s.y,T[Z+$+6]=s.z,T[Z+$+7]=0),x===!0&&(s.fromBufferAttribute(z,st),T[Z+$+8]=s.x,T[Z+$+9]=s.y,T[Z+$+10]=s.z,T[Z+$+11]=z.itemSize===4?s.w:1)}}d={count:h,texture:I,size:new xt(_,R)},i.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let m=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function s1(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,f=c.geometry,h=t.get(c,f);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Vo=class extends en{constructor(t,e,i,s,r,o,a,c,l,f=Rs){if(f!==Rs&&f!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Rs&&(i=ki),i===void 0&&f===Os&&(i=Ns),super(null,s,r,o,a,c,f,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:fn,this.minFilter=c!==void 0?c:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},su=new en,oh=new Vo(1,1),ru=new Do,ou=new qc,au=new Bo,ah=[],ch=[],lh=new Float32Array(16),fh=new Float32Array(9),hh=new Float32Array(4);function ks(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ah[s];if(r===void 0&&(r=new Float32Array(s),ah[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function aa(n,t){let e=ch[t];e===void 0&&(e=new Int32Array(t),ch[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function r1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function o1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2fv(this.addr,t),ze(e,t)}}function a1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;n.uniform3fv(this.addr,t),ze(e,t)}}function c1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4fv(this.addr,t),ze(e,t)}}function l1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;hh.set(i),n.uniformMatrix2fv(this.addr,!1,hh),ze(e,i)}}function f1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;fh.set(i),n.uniformMatrix3fv(this.addr,!1,fh),ze(e,i)}}function h1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;lh.set(i),n.uniformMatrix4fv(this.addr,!1,lh),ze(e,i)}}function u1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function d1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2iv(this.addr,t),ze(e,t)}}function p1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3iv(this.addr,t),ze(e,t)}}function m1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4iv(this.addr,t),ze(e,t)}}function g1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function x1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2uiv(this.addr,t),ze(e,t)}}function b1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3uiv(this.addr,t),ze(e,t)}}function _1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4uiv(this.addr,t),ze(e,t)}}function y1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(oh.compareFunction=Qh,r=oh):r=su,e.setTexture2D(t||r,s)}function v1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ou,s)}function M1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||au,s)}function S1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ru,s)}function w1(n){switch(n){case 5126:return r1;case 35664:return o1;case 35665:return a1;case 35666:return c1;case 35674:return l1;case 35675:return f1;case 35676:return h1;case 5124:case 35670:return u1;case 35667:case 35671:return d1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return x1;case 36295:return b1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return S1}}function T1(n,t){n.uniform1fv(this.addr,t)}function E1(n,t){let e=ks(t,this.size,2);n.uniform2fv(this.addr,e)}function A1(n,t){let e=ks(t,this.size,3);n.uniform3fv(this.addr,e)}function C1(n,t){let e=ks(t,this.size,4);n.uniform4fv(this.addr,e)}function R1(n,t){let e=ks(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function I1(n,t){let e=ks(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function P1(n,t){let e=ks(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function L1(n,t){n.uniform1iv(this.addr,t)}function U1(n,t){n.uniform2iv(this.addr,t)}function D1(n,t){n.uniform3iv(this.addr,t)}function N1(n,t){n.uniform4iv(this.addr,t)}function O1(n,t){n.uniform1uiv(this.addr,t)}function F1(n,t){n.uniform2uiv(this.addr,t)}function B1(n,t){n.uniform3uiv(this.addr,t)}function z1(n,t){n.uniform4uiv(this.addr,t)}function V1(n,t,e){let i=this.cache,s=t.length,r=aa(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||su,r[o])}function G1(n,t,e){let i=this.cache,s=t.length,r=aa(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ou,r[o])}function H1(n,t,e){let i=this.cache,s=t.length,r=aa(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||au,r[o])}function W1(n,t,e){let i=this.cache,s=t.length,r=aa(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ru,r[o])}function X1(n){switch(n){case 5126:return T1;case 35664:return E1;case 35665:return A1;case 35666:return C1;case 35674:return R1;case 35675:return I1;case 35676:return P1;case 5124:case 35670:return L1;case 35667:case 35671:return U1;case 35668:case 35672:return D1;case 35669:case 35673:return N1;case 5125:return O1;case 36294:return F1;case 36295:return B1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return W1}}var Qc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=w1(e.type)}},tl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=X1(e.type)}},el=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ec=/(\w+)(\])?(\[|\.)?/g;function uh(n,t){n.seq.push(t),n.map[t.id]=t}function k1(n,t,e){let i=n.name,s=i.length;for(ec.lastIndex=0;;){let r=ec.exec(i),o=ec.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){uh(e,l===void 0?new Qc(a,n,t):new tl(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new el(a),uh(e,h)),e=h}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);k1(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function dh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Y1=37297,Z1=0;function J1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ph=new ce;function $1(n){me._getMatrix(ph,me.workingColorSpace,n);let t=`mat3( ${ph.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(n)){case oa:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function mh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+J1(n.getShaderSource(t),o)}else return s}function q1(n,t){let e=$1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function K1(n,t){let e;switch(t){case Sd:e="Linear";break;case wd:e="Reinhard";break;case Td:e="Cineon";break;case Ed:e="ACESFilmic";break;case Cd:e="AgX";break;case Dl:e="Neutral";break;case Ad:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var po=new O;function j1(){me.getLuminanceCoefficients(po);let n=po.x.toFixed(4),t=po.y.toFixed(4),e=po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function tg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function eg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function mr(n){return n!==""}function gh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(n){return n.replace(ng,sg)}var ig=new Map;function sg(n,t){let e=fe[t];if(e===void 0){let i=ig.get(t);if(i!==void 0)e=fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return nl(e)}var rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(n){return n.replace(rg,og)}function og(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _h(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function ag(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ul?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function cg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Us:case Ds:t="ENVMAP_TYPE_CUBE";break;case ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ds&&(t="ENVMAP_MODE_REFRACTION"),t}function fg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gh:t="ENVMAP_BLENDING_MULTIPLY";break;case vd:t="ENVMAP_BLENDING_MIX";break;case Md:t="ENVMAP_BLENDING_ADD";break}return t}function hg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ug(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ag(e),l=cg(e),f=lg(e),h=fg(e),d=hg(e),u=Q1(e),m=tg(r),x=s.createProgram(),g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(mr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(mr).join(`
`),p.length>0&&(p+=`
`)):(g=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),p=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?fe.tonemapping_pars_fragment:"",e.toneMapping!==wi?K1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,q1("linearToOutputTexel",e.outputColorSpace),j1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),o=nl(o),o=gh(o,e),o=xh(o,e),a=nl(a),a=gh(a,e),a=xh(a,e),o=bh(o),a=bh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=y+g+o,_=y+p+a,R=dh(s,s.VERTEX_SHADER,b),T=dh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,R),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(L){if(n.debug.checkShaderErrors){let X=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(R).trim(),Z=s.getShaderInfoLog(T).trim(),st=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(st=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,R,T);else{let ut=mh(s,R,"vertex"),j=mh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+X+`
`+ut+`
`+j)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(z===""||Z==="")&&($=!1);$&&(L.diagnostics={runnable:st,programLog:X,vertexShader:{log:z,prefix:g},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(R),s.deleteShader(T),E=new Ps(s,x),v=eg(s,x)}let E;this.getUniforms=function(){return E===void 0&&I(this),E};let v;this.getAttributes=function(){return v===void 0&&I(this),v};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Y1)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Z1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=T,this}var dg=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new sl(t),e.set(t,i)),i}},sl=class{constructor(t){this.id=dg++,this.code=t,this.usedTimes=0}};function pg(n,t,e,i,s,r,o){let a=new yr,c=new il,l=new Set,f=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,L,X,z){let Z=X.fog,st=z.geometry,$=v.isMeshStandardMaterial?X.environment:null,ut=(v.isMeshStandardMaterial?e:t).get(v.envMap||$),j=ut&&ut.mapping===ra?ut.image.height:null,Mt=m[v.type];v.precision!==null&&(u=s.getMaxPrecision(v.precision),u!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let F=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,H=F!==void 0?F.length:0,it=0;st.morphAttributes.position!==void 0&&(it=1),st.morphAttributes.normal!==void 0&&(it=2),st.morphAttributes.color!==void 0&&(it=3);let St,W,et,bt;if(Mt){let ae=On[Mt];St=ae.vertexShader,W=ae.fragmentShader}else St=v.vertexShader,W=v.fragmentShader,c.update(v),et=c.getVertexShaderID(v),bt=c.getFragmentShaderID(v);let dt=n.getRenderTarget(),Bt=n.state.buffers.depth.getReversed(),zt=z.isInstancedMesh===!0,Yt=z.isBatchedMesh===!0,ie=!!v.map,lt=!!v.matcap,_t=!!ut,D=!!v.aoMap,Ht=!!v.lightMap,pt=!!v.bumpMap,Ot=!!v.normalMap,vt=!!v.displacementMap,Zt=!!v.emissiveMap,Dt=!!v.metalnessMap,P=!!v.roughnessMap,w=v.anisotropy>0,k=v.clearcoat>0,nt=v.dispersion>0,ht=v.iridescence>0,K=v.sheen>0,Rt=v.transmission>0,mt=w&&!!v.anisotropyMap,wt=k&&!!v.clearcoatMap,Jt=k&&!!v.clearcoatNormalMap,ot=k&&!!v.clearcoatRoughnessMap,Pt=ht&&!!v.iridescenceMap,kt=ht&&!!v.iridescenceThicknessMap,Wt=K&&!!v.sheenColorMap,Nt=K&&!!v.sheenRoughnessMap,he=!!v.specularMap,se=!!v.specularColorMap,Me=!!v.specularIntensityMap,B=Rt&&!!v.transmissionMap,At=Rt&&!!v.thicknessMap,tt=!!v.gradientMap,at=!!v.alphaMap,Lt=v.alphaTest>0,Ut=!!v.alphaHash,re=!!v.extensions,Ae=wi;v.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Ae=n.toneMapping);let Fe={shaderID:Mt,shaderType:v.type,shaderName:v.name,vertexShader:St,fragmentShader:W,defines:v.defines,customVertexShaderID:et,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Yt,batchingColor:Yt&&z._colorsTexture!==null,instancing:zt,instancingColor:zt&&z.instanceColor!==null,instancingMorph:zt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:dt===null?n.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Ws,alphaToCoverage:!!v.alphaToCoverage,map:ie,matcap:lt,envMap:_t,envMapMode:_t&&ut.mapping,envMapCubeUVHeight:j,aoMap:D,lightMap:Ht,bumpMap:pt,normalMap:Ot,displacementMap:d&&vt,emissiveMap:Zt,normalMapObjectSpace:Ot&&v.normalMapType===Ld,normalMapTangentSpace:Ot&&v.normalMapType===jh,metalnessMap:Dt,roughnessMap:P,anisotropy:w,anisotropyMap:mt,clearcoat:k,clearcoatMap:wt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:ot,dispersion:nt,iridescence:ht,iridescenceMap:Pt,iridescenceThicknessMap:kt,sheen:K,sheenColorMap:Wt,sheenRoughnessMap:Nt,specularMap:he,specularColorMap:se,specularIntensityMap:Me,transmission:Rt,transmissionMap:B,thicknessMap:At,gradientMap:tt,opaque:v.transparent===!1&&v.blending===Cs&&v.alphaToCoverage===!1,alphaMap:at,alphaTest:Lt,alphaHash:Ut,combine:v.combine,mapUv:ie&&x(v.map.channel),aoMapUv:D&&x(v.aoMap.channel),lightMapUv:Ht&&x(v.lightMap.channel),bumpMapUv:pt&&x(v.bumpMap.channel),normalMapUv:Ot&&x(v.normalMap.channel),displacementMapUv:vt&&x(v.displacementMap.channel),emissiveMapUv:Zt&&x(v.emissiveMap.channel),metalnessMapUv:Dt&&x(v.metalnessMap.channel),roughnessMapUv:P&&x(v.roughnessMap.channel),anisotropyMapUv:mt&&x(v.anisotropyMap.channel),clearcoatMapUv:wt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&x(v.sheenRoughnessMap.channel),specularMapUv:he&&x(v.specularMap.channel),specularColorMapUv:se&&x(v.specularColorMap.channel),specularIntensityMapUv:Me&&x(v.specularIntensityMap.channel),transmissionMapUv:B&&x(v.transmissionMap.channel),thicknessMapUv:At&&x(v.thicknessMap.channel),alphaMapUv:at&&x(v.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(Ot||w),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!st.attributes.uv&&(ie||at),fog:!!Z,useFog:v.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Bt,skinning:z.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:it,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ae,decodeVideoTexture:ie&&v.map.isVideoTexture===!0&&me.getTransfer(v.map.colorSpace)===Se,decodeVideoTextureEmissive:Zt&&v.emissiveMap.isVideoTexture===!0&&me.getTransfer(v.emissiveMap.colorSpace)===Se,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===An,flipSided:v.side===tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:re&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&v.extensions.multiDraw===!0||Yt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function p(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)M.push(L),M.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(y(M,v),b(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function y(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function b(v,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let M=m[v.type],L;if(M){let X=On[M];L=sp.clone(X.uniforms)}else L=v.uniforms;return L}function R(v,M){let L;for(let X=0,z=f.length;X<z;X++){let Z=f[X];if(Z.cacheKey===M){L=Z,++L.usedTimes;break}}return L===void 0&&(L=new ug(n,M,v,r),f.push(L)),L}function T(v){if(--v.usedTimes===0){let M=f.indexOf(v);f[M]=f[f.length-1],f.pop(),v.destroy()}}function I(v){c.remove(v)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:T,releaseShaderCache:I,programs:f,dispose:E}}function mg(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function gg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function yh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,d,u,m,x,g){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:u,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},n[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),t++,p}function a(h,d,u,m,x,g){let p=o(h,d,u,m,x,g);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(h,d,u,m,x,g){let p=o(h,d,u,m,x,g);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,d){e.length>1&&e.sort(h||gg),i.length>1&&i.sort(d||yh),s.length>1&&s.sort(d||yh)}function f(){for(let h=t,d=n.length;h<d;h++){let u=n[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function xg(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new vh,n.set(i,[o])):s>=r.length?(o=new vh,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function bg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new oe};break;case"SpotLight":e={position:new O,direction:new O,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function _g(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var yg=0;function vg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Mg(n){let t=new bg,e=_g(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let s=new O,r=new pe,o=new pe;function a(l){let f=0,h=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let u=0,m=0,x=0,g=0,p=0,y=0,b=0,_=0,R=0,T=0,I=0;l.sort(vg);for(let v=0,M=l.length;v<M;v++){let L=l[v],X=L.color,z=L.intensity,Z=L.distance,st=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=X.r*z,h+=X.g*z,d+=X.b*z;else if(L.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(L.sh.coefficients[$],z);I++}else if(L.isDirectionalLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ut=L.shadow,j=e.get(L);j.shadowIntensity=ut.intensity,j.shadowBias=ut.bias,j.shadowNormalBias=ut.normalBias,j.shadowRadius=ut.radius,j.shadowMapSize=ut.mapSize,i.directionalShadow[u]=j,i.directionalShadowMap[u]=st,i.directionalShadowMatrix[u]=L.shadow.matrix,y++}i.directional[u]=$,u++}else if(L.isSpotLight){let $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(X).multiplyScalar(z),$.distance=Z,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,i.spot[x]=$;let ut=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,ut.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[x]=ut.matrix,L.castShadow){let j=e.get(L);j.shadowIntensity=ut.intensity,j.shadowBias=ut.bias,j.shadowNormalBias=ut.normalBias,j.shadowRadius=ut.radius,j.shadowMapSize=ut.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=st,_++}x++}else if(L.isRectAreaLight){let $=t.get(L);$.color.copy(X).multiplyScalar(z),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=$,g++}else if(L.isPointLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let ut=L.shadow,j=e.get(L);j.shadowIntensity=ut.intensity,j.shadowBias=ut.bias,j.shadowNormalBias=ut.normalBias,j.shadowRadius=ut.radius,j.shadowMapSize=ut.mapSize,j.shadowCameraNear=ut.camera.near,j.shadowCameraFar=ut.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=st,i.pointShadowMatrix[m]=L.shadow.matrix,b++}i.point[m]=$,m++}else if(L.isHemisphereLight){let $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(z),$.groundColor.copy(L.groundColor).multiplyScalar(z),i.hemi[p]=$,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=d;let E=i.hash;(E.directionalLength!==u||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==b||E.numSpotShadows!==_||E.numSpotMaps!==R||E.numLightProbes!==I)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=_+R-T,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=I,E.directionalLength=u,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=b,E.numSpotShadows=_,E.numSpotMaps=R,E.numLightProbes=I,i.version=yg++)}function c(l,f){let h=0,d=0,u=0,m=0,x=0,g=f.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let b=l[p];if(b.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(b.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(b.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function Mh(n){let t=new Mg(n),e=[],i=[];function s(f){l.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Sg(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Mh(n),t.set(s,[a])):r>=o.length?(a=new Mh(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var rl=class extends ai{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ol=class extends ai{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tg=`uniform sampler2D shadow_pass;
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
}`;function Eg(n,t,e){let i=new vr,s=new xt,r=new xt,o=new Pe,a=new rl({depthPacking:Pd}),c=new ol,l={},f=e.maxTextureSize,h={[zn]:tn,[tn]:zn,[An]:An},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:wg,fragmentShader:Tg}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new we;m.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Le(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vh;let p=this.type;this.render=function(T,I,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let v=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),X=n.state;X.setBlending(Si),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let z=p!==ti&&this.type===ti,Z=p===ti&&this.type!==ti;for(let st=0,$=T.length;st<$;st++){let ut=T[st],j=ut.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let Mt=j.getFrameExtents();if(s.multiply(Mt),r.copy(j.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Mt.x),s.x=r.x*Mt.x,j.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Mt.y),s.y=r.y*Mt.y,j.mapSize.y=r.y)),j.map===null||z===!0||Z===!0){let H=this.type!==ti?{minFilter:fn,magFilter:fn}:{};j.map!==null&&j.map.dispose(),j.map=new ri(s.x,s.y,H),j.map.texture.name=ut.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let F=j.getViewportCount();for(let H=0;H<F;H++){let it=j.getViewport(H);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),X.viewport(o),j.updateMatrices(ut,H),i=j.getFrustum(),_(I,E,j.camera,ut,this.type)}j.isPointLightShadow!==!0&&this.type===ti&&y(j,E),j.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(v,M,L)};function y(T,I){let E=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ri(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(I,null,E,d,x,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(I,null,E,u,x,null)}function b(T,I,E,v){let M=null,L=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)M=L;else if(M=E.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let X=M.uuid,z=I.uuid,Z=l[X];Z===void 0&&(Z={},l[X]=Z);let st=Z[z];st===void 0&&(st=M.clone(),Z[z]=st,I.addEventListener("dispose",R)),M=st}if(M.visible=I.visible,M.wireframe=I.wireframe,v===ti?M.side=I.shadowSide!==null?I.shadowSide:I.side:M.side=I.shadowSide!==null?I.shadowSide:h[I.side],M.alphaMap=I.alphaMap,M.alphaTest=I.alphaTest,M.map=I.map,M.clipShadows=I.clipShadows,M.clippingPlanes=I.clippingPlanes,M.clipIntersection=I.clipIntersection,M.displacementMap=I.displacementMap,M.displacementScale=I.displacementScale,M.displacementBias=I.displacementBias,M.wireframeLinewidth=I.wireframeLinewidth,M.linewidth=I.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let X=n.properties.get(M);X.light=E}return M}function _(T,I,E,v,M){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ti)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let z=t.update(T),Z=T.material;if(Array.isArray(Z)){let st=z.groups;for(let $=0,ut=st.length;$<ut;$++){let j=st[$],Mt=Z[j.materialIndex];if(Mt&&Mt.visible){let F=b(T,Mt,v,M);T.onBeforeShadow(n,T,I,E,z,F,j),n.renderBufferDirect(E,null,z,F,T,j),T.onAfterShadow(n,T,I,E,z,F,j)}}}else if(Z.visible){let st=b(T,Z,v,M);T.onBeforeShadow(n,T,I,E,z,st,null),n.renderBufferDirect(E,null,z,st,T,null),T.onAfterShadow(n,T,I,E,z,st,null)}}let X=T.children;for(let z=0,Z=X.length;z<Z;z++)_(X[z],I,E,v,M)}function R(T){T.target.removeEventListener("dispose",R);for(let E in l){let v=l[E],M=T.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}var Ag={[lc]:fc,[hc]:pc,[uc]:mc,[Ls]:dc,[fc]:lc,[pc]:hc,[mc]:uc,[dc]:Ls};function Cg(n,t){function e(){let B=!1,At=new Pe,tt=null,at=new Pe(0,0,0,0);return{setMask:function(Lt){tt!==Lt&&!B&&(n.colorMask(Lt,Lt,Lt,Lt),tt=Lt)},setLocked:function(Lt){B=Lt},setClear:function(Lt,Ut,re,Ae,Fe){Fe===!0&&(Lt*=Ae,Ut*=Ae,re*=Ae),At.set(Lt,Ut,re,Ae),at.equals(At)===!1&&(n.clearColor(Lt,Ut,re,Ae),at.copy(At))},reset:function(){B=!1,tt=null,at.set(-1,0,0,0)}}}function i(){let B=!1,At=!1,tt=null,at=null,Lt=null;return{setReversed:function(Ut){if(At!==Ut){let re=t.get("EXT_clip_control");At?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);let Ae=Lt;Lt=null,this.setClear(Ae)}At=Ut},getReversed:function(){return At},setTest:function(Ut){Ut?dt(n.DEPTH_TEST):Bt(n.DEPTH_TEST)},setMask:function(Ut){tt!==Ut&&!B&&(n.depthMask(Ut),tt=Ut)},setFunc:function(Ut){if(At&&(Ut=Ag[Ut]),at!==Ut){switch(Ut){case lc:n.depthFunc(n.NEVER);break;case fc:n.depthFunc(n.ALWAYS);break;case hc:n.depthFunc(n.LESS);break;case Ls:n.depthFunc(n.LEQUAL);break;case uc:n.depthFunc(n.EQUAL);break;case dc:n.depthFunc(n.GEQUAL);break;case pc:n.depthFunc(n.GREATER);break;case mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=Ut}},setLocked:function(Ut){B=Ut},setClear:function(Ut){Lt!==Ut&&(At&&(Ut=1-Ut),n.clearDepth(Ut),Lt=Ut)},reset:function(){B=!1,tt=null,at=null,Lt=null,At=!1}}}function s(){let B=!1,At=null,tt=null,at=null,Lt=null,Ut=null,re=null,Ae=null,Fe=null;return{setTest:function(ae){B||(ae?dt(n.STENCIL_TEST):Bt(n.STENCIL_TEST))},setMask:function(ae){At!==ae&&!B&&(n.stencilMask(ae),At=ae)},setFunc:function(ae,Ve,on){(tt!==ae||at!==Ve||Lt!==on)&&(n.stencilFunc(ae,Ve,on),tt=ae,at=Ve,Lt=on)},setOp:function(ae,Ve,on){(Ut!==ae||re!==Ve||Ae!==on)&&(n.stencilOp(ae,Ve,on),Ut=ae,re=Ve,Ae=on)},setLocked:function(ae){B=ae},setClear:function(ae){Fe!==ae&&(n.clearStencil(ae),Fe=ae)},reset:function(){B=!1,At=null,tt=null,at=null,Lt=null,Ut=null,re=null,Ae=null,Fe=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,f={},h={},d=new WeakMap,u=[],m=null,x=!1,g=null,p=null,y=null,b=null,_=null,R=null,T=null,I=new oe(0,0,0),E=0,v=!1,M=null,L=null,X=null,z=null,Z=null,st=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ut=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(j)[1]),$=ut>=1):j.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),$=ut>=2);let Mt=null,F={},H=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),St=new Pe().fromArray(H),W=new Pe().fromArray(it);function et(B,At,tt,at){let Lt=new Uint8Array(4),Ut=n.createTexture();n.bindTexture(B,Ut),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let re=0;re<tt;re++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(At,0,n.RGBA,1,1,at,0,n.RGBA,n.UNSIGNED_BYTE,Lt):n.texImage2D(At+re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Lt);return Ut}let bt={};bt[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),bt[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),bt[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(n.DEPTH_TEST),o.setFunc(Ls),pt(!1),Ot(Tf),dt(n.CULL_FACE),D(Si);function dt(B){f[B]!==!0&&(n.enable(B),f[B]=!0)}function Bt(B){f[B]!==!1&&(n.disable(B),f[B]=!1)}function zt(B,At){return h[B]!==At?(n.bindFramebuffer(B,At),h[B]=At,B===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=At),B===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=At),!0):!1}function Yt(B,At){let tt=u,at=!1;if(B){tt=d.get(At),tt===void 0&&(tt=[],d.set(At,tt));let Lt=B.textures;if(tt.length!==Lt.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let Ut=0,re=Lt.length;Ut<re;Ut++)tt[Ut]=n.COLOR_ATTACHMENT0+Ut;tt.length=Lt.length,at=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,at=!0);at&&n.drawBuffers(tt)}function ie(B){return m!==B?(n.useProgram(B),m=B,!0):!1}let lt={[Vi]:n.FUNC_ADD,[sd]:n.FUNC_SUBTRACT,[rd]:n.FUNC_REVERSE_SUBTRACT};lt[od]=n.MIN,lt[ad]=n.MAX;let _t={[cd]:n.ZERO,[ld]:n.ONE,[fd]:n.SRC_COLOR,[ac]:n.SRC_ALPHA,[gd]:n.SRC_ALPHA_SATURATE,[pd]:n.DST_COLOR,[ud]:n.DST_ALPHA,[hd]:n.ONE_MINUS_SRC_COLOR,[cc]:n.ONE_MINUS_SRC_ALPHA,[md]:n.ONE_MINUS_DST_COLOR,[dd]:n.ONE_MINUS_DST_ALPHA,[xd]:n.CONSTANT_COLOR,[bd]:n.ONE_MINUS_CONSTANT_COLOR,[_d]:n.CONSTANT_ALPHA,[yd]:n.ONE_MINUS_CONSTANT_ALPHA};function D(B,At,tt,at,Lt,Ut,re,Ae,Fe,ae){if(B===Si){x===!0&&(Bt(n.BLEND),x=!1);return}if(x===!1&&(dt(n.BLEND),x=!0),B!==id){if(B!==g||ae!==v){if((p!==Vi||_!==Vi)&&(n.blendEquation(n.FUNC_ADD),p=Vi,_=Vi),ae)switch(B){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ro:n.blendFunc(n.ONE,n.ONE);break;case Ef:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Af:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ro:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ef:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Af:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,b=null,R=null,T=null,I.set(0,0,0),E=0,g=B,v=ae}return}Lt=Lt||At,Ut=Ut||tt,re=re||at,(At!==p||Lt!==_)&&(n.blendEquationSeparate(lt[At],lt[Lt]),p=At,_=Lt),(tt!==y||at!==b||Ut!==R||re!==T)&&(n.blendFuncSeparate(_t[tt],_t[at],_t[Ut],_t[re]),y=tt,b=at,R=Ut,T=re),(Ae.equals(I)===!1||Fe!==E)&&(n.blendColor(Ae.r,Ae.g,Ae.b,Fe),I.copy(Ae),E=Fe),g=B,v=!1}function Ht(B,At){B.side===An?Bt(n.CULL_FACE):dt(n.CULL_FACE);let tt=B.side===tn;At&&(tt=!tt),pt(tt),B.blending===Cs&&B.transparent===!1?D(Si):D(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let at=B.stencilWrite;a.setTest(at),at&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Zt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?dt(n.SAMPLE_ALPHA_TO_COVERAGE):Bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(B){M!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),M=B)}function Ot(B){B!==ed?(dt(n.CULL_FACE),B!==L&&(B===Tf?n.cullFace(n.BACK):B===nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Bt(n.CULL_FACE),L=B}function vt(B){B!==X&&($&&n.lineWidth(B),X=B)}function Zt(B,At,tt){B?(dt(n.POLYGON_OFFSET_FILL),(z!==At||Z!==tt)&&(n.polygonOffset(At,tt),z=At,Z=tt)):Bt(n.POLYGON_OFFSET_FILL)}function Dt(B){B?dt(n.SCISSOR_TEST):Bt(n.SCISSOR_TEST)}function P(B){B===void 0&&(B=n.TEXTURE0+st-1),Mt!==B&&(n.activeTexture(B),Mt=B)}function w(B,At,tt){tt===void 0&&(Mt===null?tt=n.TEXTURE0+st-1:tt=Mt);let at=F[tt];at===void 0&&(at={type:void 0,texture:void 0},F[tt]=at),(at.type!==B||at.texture!==At)&&(Mt!==tt&&(n.activeTexture(tt),Mt=tt),n.bindTexture(B,At||bt[B]),at.type=B,at.texture=At)}function k(){let B=F[Mt];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function nt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ht(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function wt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Jt(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ot(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pt(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function kt(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Wt(B){St.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),St.copy(B))}function Nt(B){W.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),W.copy(B))}function he(B,At){let tt=l.get(At);tt===void 0&&(tt=new WeakMap,l.set(At,tt));let at=tt.get(B);at===void 0&&(at=n.getUniformBlockIndex(At,B.name),tt.set(B,at))}function se(B,At){let at=l.get(At).get(B);c.get(At)!==at&&(n.uniformBlockBinding(At,at,B.__bindingPointIndex),c.set(At,at))}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},Mt=null,F={},h={},d=new WeakMap,u=[],m=null,x=!1,g=null,p=null,y=null,b=null,_=null,R=null,T=null,I=new oe(0,0,0),E=0,v=!1,M=null,L=null,X=null,z=null,Z=null,St.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Bt,bindFramebuffer:zt,drawBuffers:Yt,useProgram:ie,setBlending:D,setMaterial:Ht,setFlipSided:pt,setCullFace:Ot,setLineWidth:vt,setPolygonOffset:Zt,setScissorTest:Dt,activeTexture:P,bindTexture:w,unbindTexture:k,compressedTexImage2D:nt,compressedTexImage3D:ht,texImage2D:Pt,texImage3D:kt,updateUBOMapping:he,uniformBlockBinding:se,texStorage2D:Jt,texStorage3D:ot,texSubImage2D:K,texSubImage3D:Rt,compressedTexSubImage2D:mt,compressedTexSubImage3D:wt,scissor:Wt,viewport:Nt,reset:Me}}function Sh(n,t,e,i){let s=Rg(i);switch(e){case Yh:return n*t;case Jh:return n*t;case $h:return n*t*2;case Bl:return n*t/s.components*s.byteLength;case zl:return n*t/s.components*s.byteLength;case qh:return n*t*2/s.components*s.byteLength;case Vl:return n*t*2/s.components*s.byteLength;case Zh:return n*t*3/s.components*s.byteLength;case Cn:return n*t*4/s.components*s.byteLength;case Gl:return n*t*4/s.components*s.byteLength;case wo:case To:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Eo:case Ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vc:case Sc:return Math.max(n,16)*Math.max(t,8)/4;case yc:case Mc:return Math.max(n,8)*Math.max(t,8)/2;case wc:case Tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Co:case Gc:case Hc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Kh:case Wc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Xc:case kc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rg(n){switch(n){case si:case Wh:return{byteLength:1,components:1};case _r:case Xh:case Ur:return{byteLength:2,components:1};case Ol:case Fl:return{byteLength:2,components:4};case ki:case Nl:case Bn:return{byteLength:4,components:1};case kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Ig(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,f=new WeakMap,h,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,w){return u?new OffscreenCanvas(P,w):Lo("canvas")}function x(P,w,k){let nt=1,ht=Dt(P);if((ht.width>k||ht.height>k)&&(nt=k/Math.max(ht.width,ht.height)),nt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let K=Math.floor(nt*ht.width),Rt=Math.floor(nt*ht.height);h===void 0&&(h=m(K,Rt));let mt=w?m(K,Rt):h;return mt.width=K,mt.height=Rt,mt.getContext("2d").drawImage(P,0,0,K,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+K+"x"+Rt+")."),mt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(P,w,k,nt,ht=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let K=w;if(w===n.RED&&(k===n.FLOAT&&(K=n.R32F),k===n.HALF_FLOAT&&(K=n.R16F),k===n.UNSIGNED_BYTE&&(K=n.R8)),w===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.R8UI),k===n.UNSIGNED_SHORT&&(K=n.R16UI),k===n.UNSIGNED_INT&&(K=n.R32UI),k===n.BYTE&&(K=n.R8I),k===n.SHORT&&(K=n.R16I),k===n.INT&&(K=n.R32I)),w===n.RG&&(k===n.FLOAT&&(K=n.RG32F),k===n.HALF_FLOAT&&(K=n.RG16F),k===n.UNSIGNED_BYTE&&(K=n.RG8)),w===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RG8UI),k===n.UNSIGNED_SHORT&&(K=n.RG16UI),k===n.UNSIGNED_INT&&(K=n.RG32UI),k===n.BYTE&&(K=n.RG8I),k===n.SHORT&&(K=n.RG16I),k===n.INT&&(K=n.RG32I)),w===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGB8UI),k===n.UNSIGNED_SHORT&&(K=n.RGB16UI),k===n.UNSIGNED_INT&&(K=n.RGB32UI),k===n.BYTE&&(K=n.RGB8I),k===n.SHORT&&(K=n.RGB16I),k===n.INT&&(K=n.RGB32I)),w===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),k===n.UNSIGNED_INT&&(K=n.RGBA32UI),k===n.BYTE&&(K=n.RGBA8I),k===n.SHORT&&(K=n.RGBA16I),k===n.INT&&(K=n.RGBA32I)),w===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),w===n.RGBA){let Rt=ht?oa:me.getTransfer(nt);k===n.FLOAT&&(K=n.RGBA32F),k===n.HALF_FLOAT&&(K=n.RGBA16F),k===n.UNSIGNED_BYTE&&(K=Rt===Se?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(P,w){let k;return P?w===null||w===ki||w===Ns?k=n.DEPTH24_STENCIL8:w===Bn?k=n.DEPTH32F_STENCIL8:w===_r&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ki||w===Ns?k=n.DEPTH_COMPONENT24:w===Bn?k=n.DEPTH_COMPONENT32F:w===_r&&(k=n.DEPTH_COMPONENT16),k}function R(P,w){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==fn&&P.minFilter!==Fn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function T(P){let w=P.target;w.removeEventListener("dispose",T),E(w),w.isVideoTexture&&f.delete(w)}function I(P){let w=P.target;w.removeEventListener("dispose",I),M(w)}function E(P){let w=i.get(P);if(w.__webglInit===void 0)return;let k=P.source,nt=d.get(k);if(nt){let ht=nt[w.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&v(P),Object.keys(nt).length===0&&d.delete(k)}i.remove(P)}function v(P){let w=i.get(P);n.deleteTexture(w.__webglTexture);let k=P.source,nt=d.get(k);delete nt[w.__cacheKey],o.memory.textures--}function M(P){let w=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let ht=0;ht<w.__webglFramebuffer[nt].length;ht++)n.deleteFramebuffer(w.__webglFramebuffer[nt][ht]);else n.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)n.deleteFramebuffer(w.__webglFramebuffer[nt]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let k=P.textures;for(let nt=0,ht=k.length;nt<ht;nt++){let K=i.get(k[nt]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(k[nt])}i.remove(P)}let L=0;function X(){L=0}function z(){let P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function Z(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function st(P,w){let k=i.get(P);if(P.isVideoTexture&&vt(P),P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){let nt=P.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(k,P,w);return}}e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+w)}function $(P,w){let k=i.get(P);if(P.version>0&&k.__version!==P.version){W(k,P,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+w)}function ut(P,w){let k=i.get(P);if(P.version>0&&k.__version!==P.version){W(k,P,w);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+w)}function j(P,w){let k=i.get(P);if(P.version>0&&k.__version!==P.version){et(k,P,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+w)}let Mt={[bc]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[_c]:n.MIRRORED_REPEAT},F={[fn]:n.NEAREST,[Rd]:n.NEAREST_MIPMAP_NEAREST,[Zr]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[Ea]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},H={[Ud]:n.NEVER,[zd]:n.ALWAYS,[Dd]:n.LESS,[Qh]:n.LEQUAL,[Nd]:n.EQUAL,[Bd]:n.GEQUAL,[Od]:n.GREATER,[Fd]:n.NOTEQUAL};function it(P,w){if(w.type===Bn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Fn||w.magFilter===Ea||w.magFilter===Zr||w.magFilter===Xi||w.minFilter===Fn||w.minFilter===Ea||w.minFilter===Zr||w.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Mt[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Mt[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Mt[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,F[w.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,F[w.minFilter]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,H[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===fn||w.minFilter!==Zr&&w.minFilter!==Xi||w.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function St(P,w){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",T));let nt=w.source,ht=d.get(nt);ht===void 0&&(ht={},d.set(nt,ht));let K=Z(w);if(K!==P.__cacheKey){ht[K]===void 0&&(ht[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ht[K].usedTimes++;let Rt=ht[P.__cacheKey];Rt!==void 0&&(ht[P.__cacheKey].usedTimes--,Rt.usedTimes===0&&v(w)),P.__cacheKey=K,P.__webglTexture=ht[K].texture}return k}function W(P,w,k){let nt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(nt=n.TEXTURE_3D);let ht=St(P,w),K=w.source;e.bindTexture(nt,P.__webglTexture,n.TEXTURE0+k);let Rt=i.get(K);if(K.version!==Rt.__version||ht===!0){e.activeTexture(n.TEXTURE0+k);let mt=me.getPrimaries(me.workingColorSpace),wt=w.colorSpace===Mi?null:me.getPrimaries(w.colorSpace),Jt=w.colorSpace===Mi||mt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let ot=x(w.image,!1,s.maxTextureSize);ot=Zt(w,ot);let Pt=r.convert(w.format,w.colorSpace),kt=r.convert(w.type),Wt=b(w.internalFormat,Pt,kt,w.colorSpace,w.isVideoTexture);it(nt,w);let Nt,he=w.mipmaps,se=w.isVideoTexture!==!0,Me=Rt.__version===void 0||ht===!0,B=K.dataReady,At=R(w,ot);if(w.isDepthTexture)Wt=_(w.format===Os,w.type),Me&&(se?e.texStorage2D(n.TEXTURE_2D,1,Wt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Wt,ot.width,ot.height,0,Pt,kt,null));else if(w.isDataTexture)if(he.length>0){se&&Me&&e.texStorage2D(n.TEXTURE_2D,At,Wt,he[0].width,he[0].height);for(let tt=0,at=he.length;tt<at;tt++)Nt=he[tt],se?B&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,Nt.width,Nt.height,Pt,kt,Nt.data):e.texImage2D(n.TEXTURE_2D,tt,Wt,Nt.width,Nt.height,0,Pt,kt,Nt.data);w.generateMipmaps=!1}else se?(Me&&e.texStorage2D(n.TEXTURE_2D,At,Wt,ot.width,ot.height),B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,Pt,kt,ot.data)):e.texImage2D(n.TEXTURE_2D,0,Wt,ot.width,ot.height,0,Pt,kt,ot.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){se&&Me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Wt,he[0].width,he[0].height,ot.depth);for(let tt=0,at=he.length;tt<at;tt++)if(Nt=he[tt],w.format!==Cn)if(Pt!==null)if(se){if(B)if(w.layerUpdates.size>0){let Lt=Sh(Nt.width,Nt.height,w.format,w.type);for(let Ut of w.layerUpdates){let re=Nt.data.subarray(Ut*Lt/Nt.data.BYTES_PER_ELEMENT,(Ut+1)*Lt/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,Ut,Nt.width,Nt.height,1,Pt,re)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,Nt.width,Nt.height,ot.depth,Pt,Nt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,Wt,Nt.width,Nt.height,ot.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,Nt.width,Nt.height,ot.depth,Pt,kt,Nt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,tt,Wt,Nt.width,Nt.height,ot.depth,0,Pt,kt,Nt.data)}else{se&&Me&&e.texStorage2D(n.TEXTURE_2D,At,Wt,he[0].width,he[0].height);for(let tt=0,at=he.length;tt<at;tt++)Nt=he[tt],w.format!==Cn?Pt!==null?se?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,Nt.width,Nt.height,Pt,Nt.data):e.compressedTexImage2D(n.TEXTURE_2D,tt,Wt,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?B&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,Nt.width,Nt.height,Pt,kt,Nt.data):e.texImage2D(n.TEXTURE_2D,tt,Wt,Nt.width,Nt.height,0,Pt,kt,Nt.data)}else if(w.isDataArrayTexture)if(se){if(Me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Wt,ot.width,ot.height,ot.depth),B)if(w.layerUpdates.size>0){let tt=Sh(ot.width,ot.height,w.format,w.type);for(let at of w.layerUpdates){let Lt=ot.data.subarray(at*tt/ot.data.BYTES_PER_ELEMENT,(at+1)*tt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,ot.width,ot.height,1,Pt,kt,Lt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Pt,kt,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Wt,ot.width,ot.height,ot.depth,0,Pt,kt,ot.data);else if(w.isData3DTexture)se?(Me&&e.texStorage3D(n.TEXTURE_3D,At,Wt,ot.width,ot.height,ot.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Pt,kt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Wt,ot.width,ot.height,ot.depth,0,Pt,kt,ot.data);else if(w.isFramebufferTexture){if(Me)if(se)e.texStorage2D(n.TEXTURE_2D,At,Wt,ot.width,ot.height);else{let tt=ot.width,at=ot.height;for(let Lt=0;Lt<At;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,Wt,tt,at,0,Pt,kt,null),tt>>=1,at>>=1}}else if(he.length>0){if(se&&Me){let tt=Dt(he[0]);e.texStorage2D(n.TEXTURE_2D,At,Wt,tt.width,tt.height)}for(let tt=0,at=he.length;tt<at;tt++)Nt=he[tt],se?B&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,Pt,kt,Nt):e.texImage2D(n.TEXTURE_2D,tt,Wt,Pt,kt,Nt);w.generateMipmaps=!1}else if(se){if(Me){let tt=Dt(ot);e.texStorage2D(n.TEXTURE_2D,At,Wt,tt.width,tt.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,kt,ot)}else e.texImage2D(n.TEXTURE_2D,0,Wt,Pt,kt,ot);g(w)&&p(nt),Rt.__version=K.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function et(P,w,k){if(w.image.length!==6)return;let nt=St(P,w),ht=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+k);let K=i.get(ht);if(ht.version!==K.__version||nt===!0){e.activeTexture(n.TEXTURE0+k);let Rt=me.getPrimaries(me.workingColorSpace),mt=w.colorSpace===Mi?null:me.getPrimaries(w.colorSpace),wt=w.colorSpace===Mi||Rt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Jt=w.isCompressedTexture||w.image[0].isCompressedTexture,ot=w.image[0]&&w.image[0].isDataTexture,Pt=[];for(let at=0;at<6;at++)!Jt&&!ot?Pt[at]=x(w.image[at],!0,s.maxCubemapSize):Pt[at]=ot?w.image[at].image:w.image[at],Pt[at]=Zt(w,Pt[at]);let kt=Pt[0],Wt=r.convert(w.format,w.colorSpace),Nt=r.convert(w.type),he=b(w.internalFormat,Wt,Nt,w.colorSpace),se=w.isVideoTexture!==!0,Me=K.__version===void 0||nt===!0,B=ht.dataReady,At=R(w,kt);it(n.TEXTURE_CUBE_MAP,w);let tt;if(Jt){se&&Me&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,he,kt.width,kt.height);for(let at=0;at<6;at++){tt=Pt[at].mipmaps;for(let Lt=0;Lt<tt.length;Lt++){let Ut=tt[Lt];w.format!==Cn?Wt!==null?se?B&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Lt,0,0,Ut.width,Ut.height,Wt,Ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Lt,he,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Lt,0,0,Ut.width,Ut.height,Wt,Nt,Ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Lt,he,Ut.width,Ut.height,0,Wt,Nt,Ut.data)}}}else{if(tt=w.mipmaps,se&&Me){tt.length>0&&At++;let at=Dt(Pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,he,at.width,at.height)}for(let at=0;at<6;at++)if(ot){se?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Pt[at].width,Pt[at].height,Wt,Nt,Pt[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,he,Pt[at].width,Pt[at].height,0,Wt,Nt,Pt[at].data);for(let Lt=0;Lt<tt.length;Lt++){let re=tt[Lt].image[at].image;se?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Lt+1,0,0,re.width,re.height,Wt,Nt,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Lt+1,he,re.width,re.height,0,Wt,Nt,re.data)}}else{se?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Wt,Nt,Pt[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,he,Wt,Nt,Pt[at]);for(let Lt=0;Lt<tt.length;Lt++){let Ut=tt[Lt];se?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Lt+1,0,0,Wt,Nt,Ut.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Lt+1,he,Wt,Nt,Ut.image[at])}}}g(w)&&p(n.TEXTURE_CUBE_MAP),K.__version=ht.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function bt(P,w,k,nt,ht,K){let Rt=r.convert(k.format,k.colorSpace),mt=r.convert(k.type),wt=b(k.internalFormat,Rt,mt,k.colorSpace),Jt=i.get(w),ot=i.get(k);if(ot.__renderTarget=w,!Jt.__hasExternalTextures){let Pt=Math.max(1,w.width>>K),kt=Math.max(1,w.height>>K);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,K,wt,Pt,kt,w.depth,0,Rt,mt,null):e.texImage2D(ht,K,wt,Pt,kt,0,Rt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Ot(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,ht,ot.__webglTexture,0,pt(w)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,ht,ot.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(P,w,k){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){let nt=w.depthTexture,ht=nt&&nt.isDepthTexture?nt.type:null,K=_(w.stencilBuffer,ht),Rt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=pt(w);Ot(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,K,w.width,w.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,K,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,K,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,P)}else{let nt=w.textures;for(let ht=0;ht<nt.length;ht++){let K=nt[ht],Rt=r.convert(K.format,K.colorSpace),mt=r.convert(K.type),wt=b(K.internalFormat,Rt,mt,K.colorSpace),Jt=pt(w);k&&Ot(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Jt,wt,w.width,w.height):Ot(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Jt,wt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,wt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(w.depthTexture);nt.__renderTarget=w,(!nt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),st(w.depthTexture,0);let ht=nt.__webglTexture,K=pt(w);if(w.depthTexture.format===Rs)Ot(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0);else if(w.depthTexture.format===Os)Ot(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function zt(P){let w=i.get(P),k=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let nt=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),nt){let ht=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,nt.removeEventListener("dispose",ht)};nt.addEventListener("dispose",ht),w.__depthDisposeCallback=ht}w.__boundDepthTexture=nt}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Bt(w.__webglFramebuffer,P)}else if(k){w.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[nt]),w.__webglDepthbuffer[nt]===void 0)w.__webglDepthbuffer[nt]=n.createRenderbuffer(),dt(w.__webglDepthbuffer[nt],P,!1);else{let ht=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,K)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),dt(w.__webglDepthbuffer,P,!1);else{let nt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,ht)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(P,w,k){let nt=i.get(P);w!==void 0&&bt(nt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&zt(P)}function ie(P){let w=P.texture,k=i.get(P),nt=i.get(w);P.addEventListener("dispose",I);let ht=P.textures,K=P.isWebGLCubeRenderTarget===!0,Rt=ht.length>1;if(Rt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=w.version,o.memory.textures++),K){k.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[mt]=[];for(let wt=0;wt<w.mipmaps.length;wt++)k.__webglFramebuffer[mt][wt]=n.createFramebuffer()}else k.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let mt=0;mt<w.mipmaps.length;mt++)k.__webglFramebuffer[mt]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let mt=0,wt=ht.length;mt<wt;mt++){let Jt=i.get(ht[mt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Ot(P)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let mt=0;mt<ht.length;mt++){let wt=ht[mt];k.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[mt]);let Jt=r.convert(wt.format,wt.colorSpace),ot=r.convert(wt.type),Pt=b(wt.internalFormat,Jt,ot,wt.colorSpace,P.isXRRenderTarget===!0),kt=pt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,Pt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,k.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),dt(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),it(n.TEXTURE_CUBE_MAP,w);for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)bt(k.__webglFramebuffer[mt][wt],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,wt);else bt(k.__webglFramebuffer[mt],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(w)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let mt=0,wt=ht.length;mt<wt;mt++){let Jt=ht[mt],ot=i.get(Jt);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),it(n.TEXTURE_2D,Jt),bt(k.__webglFramebuffer,P,Jt,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,0),g(Jt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(mt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,nt.__webglTexture),it(mt,w),w.mipmaps&&w.mipmaps.length>0)for(let wt=0;wt<w.mipmaps.length;wt++)bt(k.__webglFramebuffer[wt],P,w,n.COLOR_ATTACHMENT0,mt,wt);else bt(k.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,mt,0);g(w)&&p(mt),e.unbindTexture()}P.depthBuffer&&zt(P)}function lt(P){let w=P.textures;for(let k=0,nt=w.length;k<nt;k++){let ht=w[k];if(g(ht)){let K=y(P),Rt=i.get(ht).__webglTexture;e.bindTexture(K,Rt),p(K),e.unbindTexture()}}}let _t=[],D=[];function Ht(P){if(P.samples>0){if(Ot(P)===!1){let w=P.textures,k=P.width,nt=P.height,ht=n.COLOR_BUFFER_BIT,K=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(P),mt=w.length>1;if(mt)for(let wt=0;wt<w.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let wt=0;wt<w.length;wt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[wt]);let Jt=i.get(w[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Jt,0)}n.blitFramebuffer(0,0,k,nt,0,0,k,nt,ht,n.NEAREST),c===!0&&(_t.length=0,D.length=0,_t.push(n.COLOR_ATTACHMENT0+wt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(_t.push(K),D.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let wt=0;wt<w.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[wt]);let Jt=i.get(w[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,Jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function pt(P){return Math.min(s.maxSamples,P.samples)}function Ot(P){let w=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function vt(P){let w=o.render.frame;f.get(P)!==w&&(f.set(P,w),P.update())}function Zt(P,w){let k=P.colorSpace,nt=P.format,ht=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Ws&&k!==Mi&&(me.getTransfer(k)===Se?(nt!==Cn||ht!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),w}function Dt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=X,this.setTexture2D=st,this.setTexture2DArray=$,this.setTexture3D=ut,this.setTextureCube=j,this.rebindTextures=Yt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Ot}function Pg(n,t){function e(i,s=Mi){let r,o=me.getTransfer(s);if(i===si)return n.UNSIGNED_BYTE;if(i===Ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wh)return n.BYTE;if(i===Xh)return n.SHORT;if(i===_r)return n.UNSIGNED_SHORT;if(i===Nl)return n.INT;if(i===ki)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===Ur)return n.HALF_FLOAT;if(i===Yh)return n.ALPHA;if(i===Zh)return n.RGB;if(i===Cn)return n.RGBA;if(i===Jh)return n.LUMINANCE;if(i===$h)return n.LUMINANCE_ALPHA;if(i===Rs)return n.DEPTH_COMPONENT;if(i===Os)return n.DEPTH_STENCIL;if(i===Bl)return n.RED;if(i===zl)return n.RED_INTEGER;if(i===qh)return n.RG;if(i===Vl)return n.RG_INTEGER;if(i===Gl)return n.RGBA_INTEGER;if(i===wo||i===To||i===Eo||i===Ao)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yc||i===vc||i===Mc||i===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wc||i===Tc||i===Ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wc||i===Tc)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ec)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ac||i===Cc||i===Rc||i===Ic||i===Pc||i===Lc||i===Uc||i===Dc||i===Nc||i===Oc||i===Fc||i===Bc||i===zc||i===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ac)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ic)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Co||i===Gc||i===Hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Co)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kh||i===Wc||i===Xc||i===kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Co)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var al=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Je=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lg={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=f.position.distanceTo(h.position),u=.02,m=.005;l.inputState.pinching&&d>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Je;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dg=`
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

}`,cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new en,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Gn({vertexShader:Ug,fragmentShader:Dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ll=class extends Ei{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,d=null,u=null,m=null,x=new cl,g=e.getContextAttributes(),p=null,y=null,b=[],_=[],R=new xt,T=null,I=new ln;I.viewport=new Pe;let E=new ln;E.viewport=new Pe;let v=[I,E],M=new al,L=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let et=b[W];return et===void 0&&(et=new gr,b[W]=et),et.getTargetRaySpace()},this.getControllerGrip=function(W){let et=b[W];return et===void 0&&(et=new gr,b[W]=et),et.getGripSpace()},this.getHand=function(W){let et=b[W];return et===void 0&&(et=new gr,b[W]=et),et.getHandSpace()};function z(W){let et=_.indexOf(W.inputSource);if(et===-1)return;let bt=b[et];bt!==void 0&&(bt.update(W.inputSource,W.frame,l||o),bt.dispatchEvent({type:W.type,data:W.inputSource}))}function Z(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",st);for(let W=0;W<b.length;W++){let et=_[W];et!==null&&(_[W]=null,b[W].disconnect(et))}L=null,X=null,x.reset(),t.setRenderTarget(p),u=null,d=null,h=null,s=null,y=null,St.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",st),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new ri(u.framebufferWidth,u.framebufferHeight,{format:Cn,type:si,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,bt=null,dt=null;g.depth&&(dt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?Os:Rs,bt=g.stencil?Ns:ki);let Bt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new ri(d.textureWidth,d.textureHeight,{format:Cn,type:si,depthTexture:new Vo(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),St.setContext(s),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function st(W){for(let et=0;et<W.removed.length;et++){let bt=W.removed[et],dt=_.indexOf(bt);dt>=0&&(_[dt]=null,b[dt].disconnect(bt))}for(let et=0;et<W.added.length;et++){let bt=W.added[et],dt=_.indexOf(bt);if(dt===-1){for(let zt=0;zt<b.length;zt++)if(zt>=_.length){_.push(bt),dt=zt;break}else if(_[zt]===null){_[zt]=bt,dt=zt;break}if(dt===-1)break}let Bt=b[dt];Bt&&Bt.connect(bt)}}let $=new O,ut=new O;function j(W,et,bt){$.setFromMatrixPosition(et.matrixWorld),ut.setFromMatrixPosition(bt.matrixWorld);let dt=$.distanceTo(ut),Bt=et.projectionMatrix.elements,zt=bt.projectionMatrix.elements,Yt=Bt[14]/(Bt[10]-1),ie=Bt[14]/(Bt[10]+1),lt=(Bt[9]+1)/Bt[5],_t=(Bt[9]-1)/Bt[5],D=(Bt[8]-1)/Bt[0],Ht=(zt[8]+1)/zt[0],pt=Yt*D,Ot=Yt*Ht,vt=dt/(-D+Ht),Zt=vt*-D;if(et.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Zt),W.translateZ(vt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Bt[10]===-1)W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Dt=Yt+vt,P=ie+vt,w=pt-Zt,k=Ot+(dt-Zt),nt=lt*ie/P*Dt,ht=_t*ie/P*Dt;W.projectionMatrix.makePerspective(w,k,nt,ht,Dt,P),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Mt(W,et){et===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(et.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let et=W.near,bt=W.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(bt=x.depthFar)),M.near=E.near=I.near=et,M.far=E.far=I.far=bt,(L!==M.near||X!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,X=M.far),I.layers.mask=W.layers.mask|2,E.layers.mask=W.layers.mask|4,M.layers.mask=I.layers.mask|E.layers.mask;let dt=W.parent,Bt=M.cameras;Mt(M,dt);for(let zt=0;zt<Bt.length;zt++)Mt(Bt[zt],dt);Bt.length===2?j(M,I,E):M.projectionMatrix.copy(I.projectionMatrix),F(W,M,dt)};function F(W,et,bt){bt===null?W.matrix.copy(et.matrixWorld):(W.matrix.copy(bt.matrixWorld),W.matrix.invert(),W.matrix.multiply(et.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Zc*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let H=null;function it(W,et){if(f=et.getViewerPose(l||o),m=et,f!==null){let bt=f.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let dt=!1;bt.length!==M.cameras.length&&(M.cameras.length=0,dt=!0);for(let zt=0;zt<bt.length;zt++){let Yt=bt[zt],ie=null;if(u!==null)ie=u.getViewport(Yt);else{let _t=h.getViewSubImage(d,Yt);ie=_t.viewport,zt===0&&(t.setRenderTargetTextures(y,_t.colorTexture,d.ignoreDepthValues?void 0:_t.depthStencilTexture),t.setRenderTarget(y))}let lt=v[zt];lt===void 0&&(lt=new ln,lt.layers.enable(zt),lt.viewport=new Pe,v[zt]=lt),lt.matrix.fromArray(Yt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Yt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(ie.x,ie.y,ie.width,ie.height),zt===0&&(M.matrix.copy(lt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),dt===!0&&M.cameras.push(lt)}let Bt=s.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")){let zt=h.getDepthInformation(bt[0]);zt&&zt.isValid&&zt.texture&&x.init(t,zt,s.renderState)}}for(let bt=0;bt<b.length;bt++){let dt=_[bt],Bt=b[bt];dt!==null&&Bt!==void 0&&Bt.update(dt,et,l||o)}H&&H(W,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),m=null}let St=new iu;St.setAnimationLoop(it),this.setAnimationLoop=function(W){H=W},this.dispose=function(){}}},Bi=new Vn,Ng=new pe;function Og(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,nu(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),f(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===tn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===tn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),b=y.envMap,_=y.envMapRotation;b&&(g.envMap.value=b,Bi.copy(_),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),g.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(Bi)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Fg(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,b){let _=b.program;i.uniformBlockBinding(y,_)}function l(y,b){let _=s[y.id];_===void 0&&(m(y),_=f(y),s[y.id]=_,y.addEventListener("dispose",g));let R=b.program;i.updateUBOMapping(y,R);let T=t.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function f(y){let b=h();y.__bindingPointIndex=b;let _=n.createBuffer(),R=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,R,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=s[y.id],_=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,I=_.length;T<I;T++){let E=Array.isArray(_[T])?_[T]:[_[T]];for(let v=0,M=E.length;v<M;v++){let L=E[v];if(u(L,T,v,R)===!0){let X=L.__offset,z=Array.isArray(L.value)?L.value:[L.value],Z=0;for(let st=0;st<z.length;st++){let $=z[st],ut=x($);typeof $=="number"||typeof $=="boolean"?(L.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,X+Z,L.__data)):$.isMatrix3?(L.__data[0]=$.elements[0],L.__data[1]=$.elements[1],L.__data[2]=$.elements[2],L.__data[3]=0,L.__data[4]=$.elements[3],L.__data[5]=$.elements[4],L.__data[6]=$.elements[5],L.__data[7]=0,L.__data[8]=$.elements[6],L.__data[9]=$.elements[7],L.__data[10]=$.elements[8],L.__data[11]=0):($.toArray(L.__data,Z),Z+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,b,_,R){let T=y.value,I=b+"_"+_;if(R[I]===void 0)return typeof T=="number"||typeof T=="boolean"?R[I]=T:R[I]=T.clone(),!0;{let E=R[I];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return R[I]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function m(y){let b=y.uniforms,_=0,R=16;for(let I=0,E=b.length;I<E;I++){let v=Array.isArray(b[I])?b[I]:[b[I]];for(let M=0,L=v.length;M<L;M++){let X=v[M],z=Array.isArray(X.value)?X.value:[X.value];for(let Z=0,st=z.length;Z<st;Z++){let $=z[Z],ut=x($),j=_%R,Mt=j%ut.boundary,F=j+Mt;_+=Mt,F!==0&&R-F<ut.storage&&(_+=R-F),X.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=_,_+=ut.storage}}}let T=_%R;return T>0&&(_+=R-T),y.__size=_,y.__cache={},this}function x(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function g(y){let b=y.target;b.removeEventListener("dispose",g);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Go=class{constructor(t={}){let{canvas:e=Gd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this.toneMapping=wi,this.toneMappingExposure=1;let _=this,R=!1,T=0,I=0,E=null,v=-1,M=null,L=new Pe,X=new Pe,z=null,Z=new oe(0),st=0,$=e.width,ut=e.height,j=1,Mt=null,F=null,H=new Pe(0,0,$,ut),it=new Pe(0,0,$,ut),St=!1,W=new vr,et=!1,bt=!1,dt=new pe,Bt=new pe,zt=new O,Yt=new Pe,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function _t(){return E===null?j:1}let D=i;function Ht(A,V){return e.getContext(A,V)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),D===null){let V="webgl2";if(D=Ht(V,A),D===null)throw Ht(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let pt,Ot,vt,Zt,Dt,P,w,k,nt,ht,K,Rt,mt,wt,Jt,ot,Pt,kt,Wt,Nt,he,se,Me,B;function At(){pt=new Qm(D),pt.init(),se=new Pg(D,pt),Ot=new Zm(D,pt,t,se),vt=new Cg(D,pt),Ot.reverseDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),Zt=new n1(D),Dt=new mg,P=new Ig(D,pt,vt,Dt,Ot,se,Zt),w=new $m(_),k=new jm(_),nt=new lp(D),Me=new km(D,nt),ht=new t1(D,nt,Zt,Me),K=new s1(D,ht,nt,Zt),Wt=new i1(D,Ot,P),ot=new Jm(Dt),Rt=new pg(_,w,k,pt,Ot,Me,ot),mt=new Og(_,Dt),wt=new xg,Jt=new Sg(pt),kt=new Xm(_,w,k,vt,K,u,c),Pt=new Eg(_,K,Ot),B=new Fg(D,Zt,Ot,vt),Nt=new Ym(D,pt,Zt),he=new e1(D,pt,Zt),Zt.programs=Rt.programs,_.capabilities=Ot,_.extensions=pt,_.properties=Dt,_.renderLists=wt,_.shadowMap=Pt,_.state=vt,_.info=Zt}At();let tt=new ll(_,D);this.xr=tt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=pt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=pt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(A){A!==void 0&&(j=A,this.setSize($,ut,!1))},this.getSize=function(A){return A.set($,ut)},this.setSize=function(A,V,J=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=A,ut=V,e.width=Math.floor(A*j),e.height=Math.floor(V*j),J===!0&&(e.style.width=A+"px",e.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set($*j,ut*j).floor()},this.setDrawingBufferSize=function(A,V,J){$=A,ut=V,j=J,e.width=Math.floor(A*J),e.height=Math.floor(V*J),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(H)},this.setViewport=function(A,V,J,q){A.isVector4?H.set(A.x,A.y,A.z,A.w):H.set(A,V,J,q),vt.viewport(L.copy(H).multiplyScalar(j).round())},this.getScissor=function(A){return A.copy(it)},this.setScissor=function(A,V,J,q){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,V,J,q),vt.scissor(X.copy(it).multiplyScalar(j).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(A){vt.setScissorTest(St=A)},this.setOpaqueSort=function(A){Mt=A},this.setTransparentSort=function(A){F=A},this.getClearColor=function(A){return A.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(A=!0,V=!0,J=!0){let q=0;if(A){let G=!1;if(E!==null){let yt=E.texture.format;G=yt===Gl||yt===Vl||yt===zl}if(G){let yt=E.texture.type,Et=yt===si||yt===ki||yt===_r||yt===Ns||yt===Ol||yt===Fl,Vt=kt.getClearColor(),Gt=kt.getClearAlpha(),$t=Vt.r,ee=Vt.g,Ft=Vt.b;Et?(m[0]=$t,m[1]=ee,m[2]=Ft,m[3]=Gt,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=$t,x[1]=ee,x[2]=Ft,x[3]=Gt,D.clearBufferiv(D.COLOR,0,x))}else q|=D.COLOR_BUFFER_BIT}V&&(q|=D.DEPTH_BUFFER_BIT),J&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),wt.dispose(),Jt.dispose(),Dt.dispose(),w.dispose(),k.dispose(),K.dispose(),Me.dispose(),B.dispose(),Rt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",nr),tt.removeEventListener("sessionend",ir),Un.stop()};function at(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let A=Zt.autoReset,V=Pt.enabled,J=Pt.autoUpdate,q=Pt.needsUpdate,G=Pt.type;At(),Zt.autoReset=A,Pt.enabled=V,Pt.autoUpdate=J,Pt.needsUpdate=q,Pt.type=G}function Ut(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function re(A){let V=A.target;V.removeEventListener("dispose",re),Ae(V)}function Ae(A){Fe(A),Dt.remove(A)}function Fe(A){let V=Dt.get(A).programs;V!==void 0&&(V.forEach(function(J){Rt.releaseProgram(J)}),A.isShaderMaterial&&Rt.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,J,q,G,yt){V===null&&(V=ie);let Et=G.isMesh&&G.matrixWorld.determinant()<0,Vt=Li(A,V,J,q,G);vt.setMaterial(q,Et);let Gt=J.index,$t=1;if(q.wireframe===!0){if(Gt=ht.getWireframeAttribute(J),Gt===void 0)return;$t=2}let ee=J.drawRange,Ft=J.attributes.position,de=ee.start*$t,le=(ee.start+ee.count)*$t;yt!==null&&(de=Math.max(de,yt.start*$t),le=Math.min(le,(yt.start+yt.count)*$t)),Gt!==null?(de=Math.max(de,0),le=Math.min(le,Gt.count)):Ft!=null&&(de=Math.max(de,0),le=Math.min(le,Ft.count));let S=le-de;if(S<0||S===1/0)return;Me.setup(G,q,Vt,J,Gt);let C,U=Nt;if(Gt!==null&&(C=nt.get(Gt),U=he,U.setIndex(C)),G.isMesh)q.wireframe===!0?(vt.setLineWidth(q.wireframeLinewidth*_t()),U.setMode(D.LINES)):U.setMode(D.TRIANGLES);else if(G.isLine){let N=q.linewidth;N===void 0&&(N=1),vt.setLineWidth(N*_t()),G.isLineSegments?U.setMode(D.LINES):G.isLineLoop?U.setMode(D.LINE_LOOP):U.setMode(D.LINE_STRIP)}else G.isPoints?U.setMode(D.POINTS):G.isSprite&&U.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)U.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))U.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let N=G._multiDrawStarts,ct=G._multiDrawCounts,ft=G._multiDrawCount,Ct=Gt?nt.get(Gt).bytesPerElement:1,jt=Dt.get(q).currentProgram.getUniforms();for(let te=0;te<ft;te++)jt.setValue(D,"_gl_DrawID",te),U.render(N[te]/Ct,ct[te])}else if(G.isInstancedMesh)U.renderInstances(de,S,G.count);else if(J.isInstancedBufferGeometry){let N=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ct=Math.min(J.instanceCount,N);U.renderInstances(de,S,ct)}else U.render(de,S)};function ae(A,V,J){A.transparent===!0&&A.side===An&&A.forceSinglePass===!1?(A.side=tn,A.needsUpdate=!0,ls(A,V,J),A.side=zn,A.needsUpdate=!0,ls(A,V,J),A.side=An):ls(A,V,J)}this.compile=function(A,V,J=null){J===null&&(J=A),p=Jt.get(J),p.init(V),b.push(p),J.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),A!==J&&A.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let q=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let yt=G.material;if(yt)if(Array.isArray(yt))for(let Et=0;Et<yt.length;Et++){let Vt=yt[Et];ae(Vt,J,G),q.add(Vt)}else ae(yt,J,G),q.add(yt)}),b.pop(),p=null,q},this.compileAsync=function(A,V,J=null){let q=this.compile(A,V,J);return new Promise(G=>{function yt(){if(q.forEach(function(Et){Dt.get(Et).currentProgram.isReady()&&q.delete(Et)}),q.size===0){G(A);return}setTimeout(yt,10)}pt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Ve=null;function on(A){Ve&&Ve(A)}function nr(){Un.stop()}function ir(){Un.start()}let Un=new iu;Un.setAnimationLoop(on),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(A){Ve=A,tt.setAnimationLoop(A),A===null?Un.stop():Un.start()},tt.addEventListener("sessionstart",nr),tt.addEventListener("sessionend",ir),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(V),V=tt.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,V,E),p=Jt.get(A,b.length),p.init(V),b.push(p),Bt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),W.setFromProjectionMatrix(Bt),bt=this.localClippingEnabled,et=ot.init(this.clippingPlanes,bt),g=wt.get(A,y.length),g.init(),y.push(g),tt.enabled===!0&&tt.isPresenting===!0){let yt=_.xr.getDepthSensingMesh();yt!==null&&cs(yt,V,-1/0,_.sortObjects)}cs(A,V,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Mt,F),lt=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,lt&&kt.addToRenderList(g,A),this.info.render.frame++,et===!0&&ot.beginShadows();let J=p.state.shadowsArray;Pt.render(J,A,V),et===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,G=g.transmissive;if(p.setupLights(),V.isArrayCamera){let yt=V.cameras;if(G.length>0)for(let Et=0,Vt=yt.length;Et<Vt;Et++){let Gt=yt[Et];Yr(q,G,A,Gt)}lt&&kt.render(A);for(let Et=0,Vt=yt.length;Et<Vt;Et++){let Gt=yt[Et];sr(g,A,Gt,Gt.viewport)}}else G.length>0&&Yr(q,G,A,V),lt&&kt.render(A),sr(g,A,V);E!==null&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),A.isScene===!0&&A.onAfterRender(_,A,V),Me.resetDefaultState(),v=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],et===!0&&ot.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function cs(A,V,J,q){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||W.intersectsSprite(A)){q&&Yt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Bt);let Et=K.update(A),Vt=A.material;Vt.visible&&g.push(A,Et,Vt,J,Yt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||W.intersectsObject(A))){let Et=K.update(A),Vt=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Yt.copy(A.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Yt.copy(Et.boundingSphere.center)),Yt.applyMatrix4(A.matrixWorld).applyMatrix4(Bt)),Array.isArray(Vt)){let Gt=Et.groups;for(let $t=0,ee=Gt.length;$t<ee;$t++){let Ft=Gt[$t],de=Vt[Ft.materialIndex];de&&de.visible&&g.push(A,Et,de,J,Yt.z,Ft)}}else Vt.visible&&g.push(A,Et,Vt,J,Yt.z,null)}}let yt=A.children;for(let Et=0,Vt=yt.length;Et<Vt;Et++)cs(yt[Et],V,J,q)}function sr(A,V,J,q){let G=A.opaque,yt=A.transmissive,Et=A.transparent;p.setupLightsView(J),et===!0&&ot.setGlobalState(_.clippingPlanes,J),q&&vt.viewport(L.copy(q)),G.length>0&&pi(G,V,J),yt.length>0&&pi(yt,V,J),Et.length>0&&pi(Et,V,J),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Yr(A,V,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new ri(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Ur:si,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let yt=p.state.transmissionRenderTarget[q.id],Et=q.viewport||L;yt.setSize(Et.z,Et.w);let Vt=_.getRenderTarget();_.setRenderTarget(yt),_.getClearColor(Z),st=_.getClearAlpha(),st<1&&_.setClearColor(16777215,.5),_.clear(),lt&&kt.render(J);let Gt=_.toneMapping;_.toneMapping=wi;let $t=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),et===!0&&ot.setGlobalState(_.clippingPlanes,q),pi(A,J,q),P.updateMultisampleRenderTarget(yt),P.updateRenderTargetMipmap(yt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Ft=0,de=V.length;Ft<de;Ft++){let le=V[Ft],S=le.object,C=le.geometry,U=le.material,N=le.group;if(U.side===An&&S.layers.test(q.layers)){let ct=U.side;U.side=tn,U.needsUpdate=!0,rr(S,J,q,C,U,N),U.side=ct,U.needsUpdate=!0,ee=!0}}ee===!0&&(P.updateMultisampleRenderTarget(yt),P.updateRenderTargetMipmap(yt))}_.setRenderTarget(Vt),_.setClearColor(Z,st),$t!==void 0&&(q.viewport=$t),_.toneMapping=Gt}function pi(A,V,J){let q=V.isScene===!0?V.overrideMaterial:null;for(let G=0,yt=A.length;G<yt;G++){let Et=A[G],Vt=Et.object,Gt=Et.geometry,$t=q===null?Et.material:q,ee=Et.group;Vt.layers.test(J.layers)&&rr(Vt,V,J,Gt,$t,ee)}}function rr(A,V,J,q,G,yt){A.onBeforeRender(_,V,J,q,G,yt),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(_,V,J,q,A,yt),G.transparent===!0&&G.side===An&&G.forceSinglePass===!1?(G.side=tn,G.needsUpdate=!0,_.renderBufferDirect(J,V,q,G,A,yt),G.side=zn,G.needsUpdate=!0,_.renderBufferDirect(J,V,q,G,A,yt),G.side=An):_.renderBufferDirect(J,V,q,G,A,yt),A.onAfterRender(_,V,J,q,G,yt)}function ls(A,V,J){V.isScene!==!0&&(V=ie);let q=Dt.get(A),G=p.state.lights,yt=p.state.shadowsArray,Et=G.state.version,Vt=Rt.getParameters(A,G.state,yt,V,J),Gt=Rt.getProgramCacheKey(Vt),$t=q.programs;q.environment=A.isMeshStandardMaterial?V.environment:null,q.fog=V.fog,q.envMap=(A.isMeshStandardMaterial?k:w).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,$t===void 0&&(A.addEventListener("dispose",re),$t=new Map,q.programs=$t);let ee=$t.get(Gt);if(ee!==void 0){if(q.currentProgram===ee&&q.lightsStateVersion===Et)return Dn(A,Vt),ee}else Vt.uniforms=Rt.getUniforms(A),A.onBeforeCompile(Vt,_),ee=Rt.acquireProgram(Vt,Gt),$t.set(Gt,ee),q.uniforms=Vt.uniforms;let Ft=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ft.clippingPlanes=ot.uniform),Dn(A,Vt),q.needsLights=Sn(A),q.lightsStateVersion=Et,q.needsLights&&(Ft.ambientLightColor.value=G.state.ambient,Ft.lightProbe.value=G.state.probe,Ft.directionalLights.value=G.state.directional,Ft.directionalLightShadows.value=G.state.directionalShadow,Ft.spotLights.value=G.state.spot,Ft.spotLightShadows.value=G.state.spotShadow,Ft.rectAreaLights.value=G.state.rectArea,Ft.ltc_1.value=G.state.rectAreaLTC1,Ft.ltc_2.value=G.state.rectAreaLTC2,Ft.pointLights.value=G.state.point,Ft.pointLightShadows.value=G.state.pointShadow,Ft.hemisphereLights.value=G.state.hemi,Ft.directionalShadowMap.value=G.state.directionalShadowMap,Ft.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ft.spotShadowMap.value=G.state.spotShadowMap,Ft.spotLightMatrix.value=G.state.spotLightMatrix,Ft.spotLightMap.value=G.state.spotLightMap,Ft.pointShadowMap.value=G.state.pointShadowMap,Ft.pointShadowMatrix.value=G.state.pointShadowMatrix),q.currentProgram=ee,q.uniformsList=null,ee}function mi(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=Ps.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Dn(A,V){let J=Dt.get(A);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function Li(A,V,J,q,G){V.isScene!==!0&&(V=ie),P.resetTextureUnits();let yt=V.fog,Et=q.isMeshStandardMaterial?V.environment:null,Vt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ws,Gt=(q.isMeshStandardMaterial?k:w).get(q.envMap||Et),$t=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ee=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ft=!!J.morphAttributes.position,de=!!J.morphAttributes.normal,le=!!J.morphAttributes.color,S=wi;q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(S=_.toneMapping);let C=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,U=C!==void 0?C.length:0,N=Dt.get(q),ct=p.state.lights;if(et===!0&&(bt===!0||A!==M)){let ge=A===M&&q.id===v;ot.setState(q,A,ge)}let ft=!1;q.version===N.__version?(N.needsLights&&N.lightsStateVersion!==ct.state.version||N.outputColorSpace!==Vt||G.isBatchedMesh&&N.batching===!1||!G.isBatchedMesh&&N.batching===!0||G.isBatchedMesh&&N.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&N.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&N.instancing===!1||!G.isInstancedMesh&&N.instancing===!0||G.isSkinnedMesh&&N.skinning===!1||!G.isSkinnedMesh&&N.skinning===!0||G.isInstancedMesh&&N.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&N.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&N.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&N.instancingMorph===!1&&G.morphTexture!==null||N.envMap!==Gt||q.fog===!0&&N.fog!==yt||N.numClippingPlanes!==void 0&&(N.numClippingPlanes!==ot.numPlanes||N.numIntersection!==ot.numIntersection)||N.vertexAlphas!==$t||N.vertexTangents!==ee||N.morphTargets!==Ft||N.morphNormals!==de||N.morphColors!==le||N.toneMapping!==S||N.morphTargetsCount!==U)&&(ft=!0):(ft=!0,N.__version=q.version);let Ct=N.currentProgram;ft===!0&&(Ct=ls(q,V,G));let jt=!1,te=!1,Te=!1,qt=Ct.getUniforms(),rt=N.uniforms;if(vt.useProgram(Ct.program)&&(jt=!0,te=!0,Te=!0),q.id!==v&&(v=q.id,te=!0),jt||M!==A){vt.buffers.depth.getReversed()?(dt.copy(A.projectionMatrix),Wd(dt),Xd(dt),qt.setValue(D,"projectionMatrix",dt)):qt.setValue(D,"projectionMatrix",A.projectionMatrix),qt.setValue(D,"viewMatrix",A.matrixWorldInverse);let xe=qt.map.cameraPosition;xe!==void 0&&xe.setValue(D,zt.setFromMatrixPosition(A.matrixWorld)),Ot.logarithmicDepthBuffer&&qt.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&qt.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,te=!0,Te=!0)}if(G.isSkinnedMesh){qt.setOptional(D,G,"bindMatrix"),qt.setOptional(D,G,"bindMatrixInverse");let ge=G.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),qt.setValue(D,"boneTexture",ge.boneTexture,P))}G.isBatchedMesh&&(qt.setOptional(D,G,"batchingTexture"),qt.setValue(D,"batchingTexture",G._matricesTexture,P),qt.setOptional(D,G,"batchingIdTexture"),qt.setValue(D,"batchingIdTexture",G._indirectTexture,P),qt.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&qt.setValue(D,"batchingColorTexture",G._colorsTexture,P));let gt=J.morphAttributes;if((gt.position!==void 0||gt.normal!==void 0||gt.color!==void 0)&&Wt.update(G,J,Ct),(te||N.receiveShadow!==G.receiveShadow)&&(N.receiveShadow=G.receiveShadow,qt.setValue(D,"receiveShadow",G.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(rt.envMap.value=Gt,rt.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&V.environment!==null&&(rt.envMapIntensity.value=V.environmentIntensity),te&&(qt.setValue(D,"toneMappingExposure",_.toneMappingExposure),N.needsLights&&Nn(rt,Te),yt&&q.fog===!0&&mt.refreshFogUniforms(rt,yt),mt.refreshMaterialUniforms(rt,q,j,ut,p.state.transmissionRenderTarget[A.id]),Ps.upload(D,mi(N),rt,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ps.upload(D,mi(N),rt,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&qt.setValue(D,"center",G.center),qt.setValue(D,"modelViewMatrix",G.modelViewMatrix),qt.setValue(D,"normalMatrix",G.normalMatrix),qt.setValue(D,"modelMatrix",G.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let ge=q.uniformsGroups;for(let xe=0,be=ge.length;xe<be;xe++){let Jn=ge[xe];B.update(Jn,Ct),B.bind(Jn,Ct)}}return Ct}function Nn(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Sn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(A,V,J){Dt.get(A.texture).__webglTexture=V,Dt.get(A.depthTexture).__webglTexture=J;let q=Dt.get(A);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=J===void 0,q.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,V){let J=Dt.get(A);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,J=0){E=A,T=V,I=J;let q=!0,G=null,yt=!1,Et=!1;if(A){let Gt=Dt.get(A);if(Gt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(Gt.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Gt.__hasExternalTextures)P.rebindTextures(A,Dt.get(A.texture).__webglTexture,Dt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ft=A.depthTexture;if(Gt.__boundDepthTexture!==Ft){if(Ft!==null&&Dt.has(Ft)&&(A.width!==Ft.image.width||A.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}let $t=A.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Et=!0);let ee=Dt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ee[V])?G=ee[V][J]:G=ee[V],yt=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?G=Dt.get(A).__webglMultisampledFramebuffer:Array.isArray(ee)?G=ee[J]:G=ee,L.copy(A.viewport),X.copy(A.scissor),z=A.scissorTest}else L.copy(H).multiplyScalar(j).floor(),X.copy(it).multiplyScalar(j).floor(),z=St;if(vt.bindFramebuffer(D.FRAMEBUFFER,G)&&q&&vt.drawBuffers(A,G),vt.viewport(L),vt.scissor(X),vt.setScissorTest(z),yt){let Gt=Dt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,Gt.__webglTexture,J)}else if(Et){let Gt=Dt.get(A.texture),$t=V||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Gt.__webglTexture,J||0,$t)}v=-1},this.readRenderTargetPixels=function(A,V,J,q,G,yt,Et){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Vt=Vt[Et]),Vt){vt.bindFramebuffer(D.FRAMEBUFFER,Vt);try{let Gt=A.texture,$t=Gt.format,ee=Gt.type;if(!Ot.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ot.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-q&&J>=0&&J<=A.height-G&&D.readPixels(V,J,q,G,se.convert($t),se.convert(ee),yt)}finally{let Gt=E!==null?Dt.get(E).__webglFramebuffer:null;vt.bindFramebuffer(D.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(A,V,J,q,G,yt,Et){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Vt=Vt[Et]),Vt){let Gt=A.texture,$t=Gt.format,ee=Gt.type;if(!Ot.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ot.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=A.width-q&&J>=0&&J<=A.height-G){vt.bindFramebuffer(D.FRAMEBUFFER,Vt);let Ft=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.bufferData(D.PIXEL_PACK_BUFFER,yt.byteLength,D.STREAM_READ),D.readPixels(V,J,q,G,se.convert($t),se.convert(ee),0);let de=E!==null?Dt.get(E).__webglFramebuffer:null;vt.bindFramebuffer(D.FRAMEBUFFER,de);let le=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Hd(D,le,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,yt),D.deleteBuffer(Ft),D.deleteSync(le),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,V=null,J=0){A.isTexture!==!0&&(pr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,A=arguments[1]);let q=Math.pow(2,-J),G=Math.floor(A.image.width*q),yt=Math.floor(A.image.height*q),Et=V!==null?V.x:0,Vt=V!==null?V.y:0;P.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,J,0,0,Et,Vt,G,yt),vt.unbindTexture()},this.copyTextureToTexture=function(A,V,J=null,q=null,G=0){A.isTexture!==!0&&(pr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,A=arguments[1],V=arguments[2],G=arguments[3]||0,J=null);let yt,Et,Vt,Gt,$t,ee,Ft,de,le,S=A.isCompressedTexture?A.mipmaps[G]:A.image;J!==null?(yt=J.max.x-J.min.x,Et=J.max.y-J.min.y,Vt=J.isBox3?J.max.z-J.min.z:1,Gt=J.min.x,$t=J.min.y,ee=J.isBox3?J.min.z:0):(yt=S.width,Et=S.height,Vt=S.depth||1,Gt=0,$t=0,ee=0),q!==null?(Ft=q.x,de=q.y,le=q.z):(Ft=0,de=0,le=0);let C=se.convert(V.format),U=se.convert(V.type),N;V.isData3DTexture?(P.setTexture3D(V,0),N=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(P.setTexture2DArray(V,0),N=D.TEXTURE_2D_ARRAY):(P.setTexture2D(V,0),N=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);let ct=D.getParameter(D.UNPACK_ROW_LENGTH),ft=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ct=D.getParameter(D.UNPACK_SKIP_PIXELS),jt=D.getParameter(D.UNPACK_SKIP_ROWS),te=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,S.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,S.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Gt),D.pixelStorei(D.UNPACK_SKIP_ROWS,$t),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ee);let Te=A.isDataArrayTexture||A.isData3DTexture,qt=V.isDataArrayTexture||V.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let rt=Dt.get(A),gt=Dt.get(V),ge=Dt.get(rt.__renderTarget),xe=Dt.get(gt.__renderTarget);vt.bindFramebuffer(D.READ_FRAMEBUFFER,ge.__webglFramebuffer),vt.bindFramebuffer(D.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let be=0;be<Vt;be++)Te&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.get(A).__webglTexture,G,ee+be),A.isDepthTexture?(qt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.get(V).__webglTexture,G,le+be),D.blitFramebuffer(Gt,$t,yt,Et,Ft,de,yt,Et,D.DEPTH_BUFFER_BIT,D.NEAREST)):qt?D.copyTexSubImage3D(N,G,Ft,de,le+be,Gt,$t,yt,Et):D.copyTexSubImage2D(N,G,Ft,de,le+be,Gt,$t,yt,Et);vt.bindFramebuffer(D.READ_FRAMEBUFFER,null),vt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else qt?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(N,G,Ft,de,le,yt,Et,Vt,C,U,S.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(N,G,Ft,de,le,yt,Et,Vt,C,S.data):D.texSubImage3D(N,G,Ft,de,le,yt,Et,Vt,C,U,S):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,G,Ft,de,yt,Et,C,U,S.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,G,Ft,de,S.width,S.height,C,S.data):D.texSubImage2D(D.TEXTURE_2D,G,Ft,de,yt,Et,C,U,S);D.pixelStorei(D.UNPACK_ROW_LENGTH,ct),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ft),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ct),D.pixelStorei(D.UNPACK_SKIP_ROWS,jt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,te),G===0&&V.generateMipmaps&&D.generateMipmap(N),vt.unbindTexture()},this.copyTextureToTexture3D=function(A,V,J=null,q=null,G=0){return A.isTexture!==!0&&(pr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,q=arguments[1]||null,A=arguments[2],V=arguments[3],G=arguments[4]||0),pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,V,J,q,G)},this.initRenderTarget=function(A){Dt.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),vt.unbindTexture()},this.resetState=function(){T=0,I=0,E=null,vt.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Mr=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var fl=class extends en{constructor(t=null,e=1,i=1,s,r,o,a,c,l=fn,f=fn,h,d){super(null,o,a,c,l,f,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sr=class extends Oe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ts=new pe,wh=new pe,mo=[],Th=new hn,Bg=new pe,hr=new Le,ur=new oi,Zi=class extends Le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Bg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ts),Th.copy(t.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Th)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ts),ur.copy(t.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(i),t.ray.intersectsSphere(ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),wh.multiplyMatrices(i,Ts),hr.matrixWorld=wh,hr.raycast(t,mo);for(let o=0,a=mo.length;o<a;o++){let c=mo[o];c.instanceId=r,c.object=this,e.push(c)}mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fl(new Float32Array(s*this.count),s,this.count,Bl,Bn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var wr=class extends ai{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ho=new O,Wo=new O,Eh=new pe,dr=new Fs,go=new oi,nc=new O,Ah=new O,hl=class extends Ue{constructor(t=new we,e=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ho.fromBufferAttribute(e,s-1),Wo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ho.distanceTo(Wo);t.setAttribute("lineDistance",new ne(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(s),go.radius+=r,t.ray.intersectsSphere(go)===!1)return;Eh.copy(s).invert(),dr.copy(t.ray).applyMatrix4(Eh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=i.index,d=i.attributes.position;if(f!==null){let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=u,g=m-1;x<g;x+=l){let p=f.getX(x),y=f.getX(x+1),b=xo(this,t,dr,c,p,y);b&&e.push(b)}if(this.isLineLoop){let x=f.getX(m-1),g=f.getX(u),p=xo(this,t,dr,c,x,g);p&&e.push(p)}}else{let u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=u,g=m-1;x<g;x+=l){let p=xo(this,t,dr,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=xo(this,t,dr,c,m-1,u);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xo(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(Ho.fromBufferAttribute(o,s),Wo.fromBufferAttribute(o,r),e.distanceSqToSegment(Ho,Wo,nc,Ah)>i)return;nc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(nc);if(!(c<t.near||c>t.far))return{distance:c,point:Ah.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Ch=new O,Rh=new O,Xo=class extends hl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ch.fromBufferAttribute(e,s),Rh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ch.distanceTo(Rh);t.setAttribute("lineDistance",new ne(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Tr=class extends ai{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ih=new pe,ul=new Fs,bo=new oi,_o=new O,ko=class extends Ue{constructor(t=new we,e=new Tr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bo.copy(i.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,t.ray.intersectsSphere(bo)===!1)return;Ih.copy(s).invert(),ul.copy(t.ray).applyMatrix4(Ih);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let m=d,x=u;m<x;m++){let g=l.getX(m);_o.fromBufferAttribute(h,g),Ph(_o,g,c,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let m=d,x=u;m<x;m++)_o.fromBufferAttribute(h,m),Ph(_o,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ph(n,t,e,i,s,r,o){let a=ul.distanceSqToPoint(n);if(a<e){let c=new O;ul.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Yo=class extends en{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let f=i[s],d=i[s+1]-f,u=(o-f)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new xt:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new O,s=[],r=[],o=[],a=new O,c=new pe;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(He(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(He(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Er=class extends bn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new xt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*f-u*h+this.aX,l=d*h+u*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dl=class extends Er{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wl(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,h){let d=(o-r)/l-(a-r)/(l+f)+(a-o)/f,u=(a-o)/f-(c-o)/(f+h)+(c-a)/h;d*=f,u*=f,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var yo=new O,ic=new Wl,sc=new Wl,rc=new Wl,Ar=class extends bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(yo.subVectors(s[0],s[1]).add(s[0]),l=yo);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(yo.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=yo),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),u),x=Math.pow(h.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(f),u);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ic.initNonuniformCatmullRom(l.x,h.x,d.x,f.x,m,x,g),sc.initNonuniformCatmullRom(l.y,h.y,d.y,f.y,m,x,g),rc.initNonuniformCatmullRom(l.z,h.z,d.z,f.z,m,x,g)}else this.curveType==="catmullrom"&&(ic.initCatmullRom(l.x,h.x,d.x,f.x,this.tension),sc.initCatmullRom(l.y,h.y,d.y,f.y,this.tension),rc.initCatmullRom(l.z,h.z,d.z,f.z,this.tension));return i.set(ic.calc(c),sc.calc(c),rc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lh(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function zg(n,t){let e=1-n;return e*e*t}function Vg(n,t){return 2*(1-n)*n*t}function Gg(n,t){return n*n*t}function xr(n,t,e,i){return zg(n,t)+Vg(n,e)+Gg(n,i)}function Hg(n,t){let e=1-n;return e*e*e*t}function Wg(n,t){let e=1-n;return 3*e*e*n*t}function Xg(n,t){return 3*(1-n)*n*n*t}function kg(n,t){return n*n*n*t}function br(n,t,e,i,s){return Hg(n,t)+Wg(n,e)+Xg(n,i)+kg(n,s)}var Zo=class extends bn{constructor(t=new xt,e=new xt,i=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pl=class extends bn{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y),br(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jo=class extends bn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends bn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends bn{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends bn{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y),xr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Lh(a,c.x,l.x,f.x,h.x),Lh(a,c.y,l.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},jo=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:Ar,CubicBezierCurve:Zo,CubicBezierCurve3:pl,EllipseCurve:Er,LineCurve:Jo,LineCurve3:ml,QuadraticBezierCurve:$o,QuadraticBezierCurve3:qo,SplineCurve:Ko}),gl=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jo[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new jo[s.type]().fromJSON(s))}return this}},zs=class extends gl{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Jo(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new $o(this.currentPoint.clone(),new xt(t,e),new xt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Zo(this.currentPoint.clone(),new xt(t,e),new xt(i,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ko(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Er(t,e,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qo=class n extends we{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=He(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],f=1/e,h=new O,d=new xt,u=new O,m=new O,x=new O,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-g,u.z=p*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(m)}for(let y=0;y<=e;y++){let b=i+y*f*s,_=Math.sin(b),R=Math.cos(b);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*_,h.y=t[T].y,h.z=t[T].x*R,o.push(h.x,h.y,h.z),d.x=y/e,d.y=T/(t.length-1),a.push(d.x,d.y);let I=c[3*T+0]*_,E=c[3*T+1],v=c[3*T+0]*R;l.push(I,E,v)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let _=b+y*t.length,R=_,T=_+t.length,I=_+t.length+1,E=_+1;r.push(R,T,E),r.push(I,E,T)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ji=class n extends we{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new O,f=new xt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let u=i+h/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[d]/t+1)/2,f.y=(o[d+1]/t+1)/2,c.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Re=class n extends we{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],d=[],u=[],m=0,x=[],g=i/2,p=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(u,2));function y(){let _=new O,R=new O,T=0,I=(e-t)/i;for(let E=0;E<=r;E++){let v=[],M=E/r,L=M*(e-t)+t;for(let X=0;X<=s;X++){let z=X/s,Z=z*c+a,st=Math.sin(Z),$=Math.cos(Z);R.x=L*st,R.y=-M*i+g,R.z=L*$,h.push(R.x,R.y,R.z),_.set(st,I,$).normalize(),d.push(_.x,_.y,_.z),u.push(z,1-M),v.push(m++)}x.push(v)}for(let E=0;E<s;E++)for(let v=0;v<r;v++){let M=x[v][E],L=x[v+1][E],X=x[v+1][E+1],z=x[v][E+1];(t>0||v!==0)&&(f.push(M,L,z),T+=3),(e>0||v!==r-1)&&(f.push(L,X,z),T+=3)}l.addGroup(p,T,0),p+=T}function b(_){let R=m,T=new xt,I=new O,E=0,v=_===!0?t:e,M=_===!0?1:-1;for(let X=1;X<=s;X++)h.push(0,g*M,0),d.push(0,M,0),u.push(.5,.5),m++;let L=m;for(let X=0;X<=s;X++){let Z=X/s*c+a,st=Math.cos(Z),$=Math.sin(Z);I.x=v*$,I.y=g*M,I.z=v*st,h.push(I.x,I.y,I.z),d.push(0,M,0),T.x=st*.5+.5,T.y=$*.5*M+.5,u.push(T.x,T.y),m++}for(let X=0;X<s;X++){let z=R+X,Z=L+X;_===!0?f.push(Z,Z+1,z):f.push(Z+1,Z,z),E+=3}l.addGroup(p,E,_===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_n=class n extends Re{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xl=class n extends we{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),f(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new O,_=new O,R=new O;for(let T=0;T<e.length;T+=3)u(e[T+0],b),u(e[T+1],_),u(e[T+2],R),c(b,_,R,y)}function c(y,b,_,R){let T=R+1,I=[];for(let E=0;E<=T;E++){I[E]=[];let v=y.clone().lerp(_,E/T),M=b.clone().lerp(_,E/T),L=T-E;for(let X=0;X<=L;X++)X===0&&E===T?I[E][X]=v:I[E][X]=v.clone().lerp(M,X/L)}for(let E=0;E<T;E++)for(let v=0;v<2*(T-E)-1;v++){let M=Math.floor(v/2);v%2===0?(d(I[E][M+1]),d(I[E+1][M]),d(I[E][M])):(d(I[E][M+1]),d(I[E+1][M+1]),d(I[E+1][M]))}}function l(y){let b=new O;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function f(){let y=new O;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=g(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;o.push(_,1-R)}m(),h()}function h(){for(let y=0;y<o.length;y+=6){let b=o[y+0],_=o[y+2],R=o[y+4],T=Math.max(b,_,R),I=Math.min(b,_,R);T>.9&&I<.1&&(b<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function u(y,b){let _=y*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function m(){let y=new O,b=new O,_=new O,R=new O,T=new xt,I=new xt,E=new xt;for(let v=0,M=0;v<r.length;v+=9,M+=6){y.set(r[v+0],r[v+1],r[v+2]),b.set(r[v+3],r[v+4],r[v+5]),_.set(r[v+6],r[v+7],r[v+8]),T.set(o[M+0],o[M+1]),I.set(o[M+2],o[M+3]),E.set(o[M+4],o[M+5]),R.copy(y).add(b).add(_).divideScalar(3);let L=g(R);x(T,M+0,y,L),x(I,M+2,b,L),x(E,M+4,_,L)}}function x(y,b,_,R){R<0&&y.x===1&&(o[b]=y.x-1),_.x===0&&_.z===0&&(o[b]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ci=class extends zs{constructor(t){super(t),this.uuid=Xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new zs().fromJSON(s))}return this}},Yg={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=cu(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,f,h,d,u;if(i&&(r=Kg(n,t,r,e)),n.length>80*e){a=l=n[0],c=f=n[1];for(let m=e;m<s;m+=e)h=n[m],d=n[m+1],h<a&&(a=h),d<c&&(c=d),h>l&&(l=h),d>f&&(f=d);u=Math.max(l-a,f-c),u=u!==0?32767/u:0}return Cr(r,o,e,a,c,u,0),o}};function cu(n,t,e,i,s){let r,o;if(s===c2(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Uh(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Uh(r,n[r],n[r+1],o);return o&&ca(o,o.next)&&(Ir(o),o=o.next),o}function $i(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ca(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Ir(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Cr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&n2(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Jg(n,i,s,r):Zg(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Ir(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=$g($i(n),t,e),Cr(n,t,e,i,s,r,2)):o===2&&qg(n,t,e,i,s,r):Cr($i(n),t,e,i,s,r,1);break}}}function Zg(n){let t=n.prev,e=n,i=n.next;if(Ie(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,f=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l,m=i.next;for(;m!==t;){if(m.x>=f&&m.x<=d&&m.y>=h&&m.y<=u&&As(s,a,r,c,o,l,m.x,m.y)&&Ie(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Jg(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ie(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,f=s.y,h=r.y,d=o.y,u=a<c?a<l?a:l:c<l?c:l,m=f<h?f<d?f:d:h<d?h:d,x=a>c?a>l?a:l:c>l?c:l,g=f>h?f>d?f:d:h>d?h:d,p=bl(u,m,t,e,i),y=bl(x,g,t,e,i),b=n.prevZ,_=n.nextZ;for(;b&&b.z>=p&&_&&_.z<=y;){if(b.x>=u&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&As(a,f,c,h,l,d,b.x,b.y)&&Ie(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=u&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&As(a,f,c,h,l,d,_.x,_.y)&&Ie(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=u&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&As(a,f,c,h,l,d,b.x,b.y)&&Ie(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=y;){if(_.x>=u&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&As(a,f,c,h,l,d,_.x,_.y)&&Ie(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function $g(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!ca(s,r)&&lu(s,i,i.next,r)&&Rr(s,r)&&Rr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Ir(i),Ir(i.next),i=n=r),i=i.next}while(i!==n);return $i(i)}function qg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&r2(o,a)){let c=fu(o,a);o=$i(o,o.next),c=$i(c,c.next),Cr(o,t,e,i,s,r,0),Cr(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Kg(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=cu(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(s2(l));for(s.sort(jg),r=0;r<s.length;r++)e=Qg(s[r],e);return e}function jg(n,t){return n.x-t.x}function Qg(n,t){let e=t2(n,t);if(!e)return t;let i=fu(e,n);return $i(i,i.next),$i(e,e.next)}function t2(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,f=1/0,h;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&As(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),Rr(e,n)&&(h<f||h===f&&(e.x>s.x||e.x===s.x&&e2(s,e)))&&(s=e,f=h)),e=e.next;while(e!==a);return s}function e2(n,t){return Ie(n.prev,n,t.prev)<0&&Ie(t.next,n,n.next)<0}function n2(n,t,e,i){let s=n;do s.z===0&&(s.z=bl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,i2(s)}function i2(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function bl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function s2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function As(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function r2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!o2(n,t)&&(Rr(n,t)&&Rr(t,n)&&a2(n,t)&&(Ie(n.prev,n,t.prev)||Ie(n,t.prev,t))||ca(n,t)&&Ie(n.prev,n,n.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ca(n,t){return n.x===t.x&&n.y===t.y}function lu(n,t,e,i){let s=Mo(Ie(n,t,e)),r=Mo(Ie(n,t,i)),o=Mo(Ie(e,i,n)),a=Mo(Ie(e,i,t));return!!(s!==r&&o!==a||s===0&&vo(n,e,t)||r===0&&vo(n,i,t)||o===0&&vo(e,n,i)||a===0&&vo(e,t,i))}function vo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Mo(n){return n>0?1:n<0?-1:0}function o2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&lu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Rr(n,t){return Ie(n.prev,n,n.next)<0?Ie(n,t,n.next)>=0&&Ie(n,n.prev,t)>=0:Ie(n,t,n.prev)<0||Ie(n,n.next,t)<0}function a2(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function fu(n,t){let e=new _l(n.i,n.x,n.y),i=new _l(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Uh(n,t,e,i){let s=new _l(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ir(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _l(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function c2(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ti=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Dh(t),Nh(i,t);let o=t.length;e.forEach(Dh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Nh(i,e[c]);let a=Yg.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Dh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Nh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Vs=class n extends we{constructor(t=new ci([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:l2,b,_=!1,R,T,I,E;p&&(b=p.getSpacedPoints(f),_=!0,d=!1,R=p.computeFrenetFrames(f,!1),T=new O,I=new O,E=new O),d||(g=0,u=0,m=0,x=0);let v=a.extractPoints(l),M=v.shape,L=v.holes;if(!Ti.isClockWise(M)){M=M.reverse();for(let lt=0,_t=L.length;lt<_t;lt++){let D=L[lt];Ti.isClockWise(D)&&(L[lt]=D.reverse())}}let z=Ti.triangulateShape(M,L),Z=M;for(let lt=0,_t=L.length;lt<_t;lt++){let D=L[lt];M=M.concat(D)}function st(lt,_t,D){return _t||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(_t,D)}let $=M.length,ut=z.length;function j(lt,_t,D){let Ht,pt,Ot,vt=lt.x-_t.x,Zt=lt.y-_t.y,Dt=D.x-lt.x,P=D.y-lt.y,w=vt*vt+Zt*Zt,k=vt*P-Zt*Dt;if(Math.abs(k)>Number.EPSILON){let nt=Math.sqrt(w),ht=Math.sqrt(Dt*Dt+P*P),K=_t.x-Zt/nt,Rt=_t.y+vt/nt,mt=D.x-P/ht,wt=D.y+Dt/ht,Jt=((mt-K)*P-(wt-Rt)*Dt)/(vt*P-Zt*Dt);Ht=K+vt*Jt-lt.x,pt=Rt+Zt*Jt-lt.y;let ot=Ht*Ht+pt*pt;if(ot<=2)return new xt(Ht,pt);Ot=Math.sqrt(ot/2)}else{let nt=!1;vt>Number.EPSILON?Dt>Number.EPSILON&&(nt=!0):vt<-Number.EPSILON?Dt<-Number.EPSILON&&(nt=!0):Math.sign(Zt)===Math.sign(P)&&(nt=!0),nt?(Ht=-Zt,pt=vt,Ot=Math.sqrt(w)):(Ht=vt,pt=Zt,Ot=Math.sqrt(w/2))}return new xt(Ht/Ot,pt/Ot)}let Mt=[];for(let lt=0,_t=Z.length,D=_t-1,Ht=lt+1;lt<_t;lt++,D++,Ht++)D===_t&&(D=0),Ht===_t&&(Ht=0),Mt[lt]=j(Z[lt],Z[D],Z[Ht]);let F=[],H,it=Mt.concat();for(let lt=0,_t=L.length;lt<_t;lt++){let D=L[lt];H=[];for(let Ht=0,pt=D.length,Ot=pt-1,vt=Ht+1;Ht<pt;Ht++,Ot++,vt++)Ot===pt&&(Ot=0),vt===pt&&(vt=0),H[Ht]=j(D[Ht],D[Ot],D[vt]);F.push(H),it=it.concat(H)}for(let lt=0;lt<g;lt++){let _t=lt/g,D=u*Math.cos(_t*Math.PI/2),Ht=m*Math.sin(_t*Math.PI/2)+x;for(let pt=0,Ot=Z.length;pt<Ot;pt++){let vt=st(Z[pt],Mt[pt],Ht);dt(vt.x,vt.y,-D)}for(let pt=0,Ot=L.length;pt<Ot;pt++){let vt=L[pt];H=F[pt];for(let Zt=0,Dt=vt.length;Zt<Dt;Zt++){let P=st(vt[Zt],H[Zt],Ht);dt(P.x,P.y,-D)}}}let St=m+x;for(let lt=0;lt<$;lt++){let _t=d?st(M[lt],it[lt],St):M[lt];_?(I.copy(R.normals[0]).multiplyScalar(_t.x),T.copy(R.binormals[0]).multiplyScalar(_t.y),E.copy(b[0]).add(I).add(T),dt(E.x,E.y,E.z)):dt(_t.x,_t.y,0)}for(let lt=1;lt<=f;lt++)for(let _t=0;_t<$;_t++){let D=d?st(M[_t],it[_t],St):M[_t];_?(I.copy(R.normals[lt]).multiplyScalar(D.x),T.copy(R.binormals[lt]).multiplyScalar(D.y),E.copy(b[lt]).add(I).add(T),dt(E.x,E.y,E.z)):dt(D.x,D.y,h/f*lt)}for(let lt=g-1;lt>=0;lt--){let _t=lt/g,D=u*Math.cos(_t*Math.PI/2),Ht=m*Math.sin(_t*Math.PI/2)+x;for(let pt=0,Ot=Z.length;pt<Ot;pt++){let vt=st(Z[pt],Mt[pt],Ht);dt(vt.x,vt.y,h+D)}for(let pt=0,Ot=L.length;pt<Ot;pt++){let vt=L[pt];H=F[pt];for(let Zt=0,Dt=vt.length;Zt<Dt;Zt++){let P=st(vt[Zt],H[Zt],Ht);_?dt(P.x,P.y+b[f-1].y,b[f-1].x+D):dt(P.x,P.y,h+D)}}}W(),et();function W(){let lt=s.length/3;if(d){let _t=0,D=$*_t;for(let Ht=0;Ht<ut;Ht++){let pt=z[Ht];Bt(pt[2]+D,pt[1]+D,pt[0]+D)}_t=f+g*2,D=$*_t;for(let Ht=0;Ht<ut;Ht++){let pt=z[Ht];Bt(pt[0]+D,pt[1]+D,pt[2]+D)}}else{for(let _t=0;_t<ut;_t++){let D=z[_t];Bt(D[2],D[1],D[0])}for(let _t=0;_t<ut;_t++){let D=z[_t];Bt(D[0]+$*f,D[1]+$*f,D[2]+$*f)}}i.addGroup(lt,s.length/3-lt,0)}function et(){let lt=s.length/3,_t=0;bt(Z,_t),_t+=Z.length;for(let D=0,Ht=L.length;D<Ht;D++){let pt=L[D];bt(pt,_t),_t+=pt.length}i.addGroup(lt,s.length/3-lt,1)}function bt(lt,_t){let D=lt.length;for(;--D>=0;){let Ht=D,pt=D-1;pt<0&&(pt=lt.length-1);for(let Ot=0,vt=f+g*2;Ot<vt;Ot++){let Zt=$*Ot,Dt=$*(Ot+1),P=_t+Ht+Zt,w=_t+pt+Zt,k=_t+pt+Dt,nt=_t+Ht+Dt;zt(P,w,k,nt)}}}function dt(lt,_t,D){c.push(lt),c.push(_t),c.push(D)}function Bt(lt,_t,D){Yt(lt),Yt(_t),Yt(D);let Ht=s.length/3,pt=y.generateTopUV(i,s,Ht-3,Ht-2,Ht-1);ie(pt[0]),ie(pt[1]),ie(pt[2])}function zt(lt,_t,D,Ht){Yt(lt),Yt(_t),Yt(Ht),Yt(_t),Yt(D),Yt(Ht);let pt=s.length/3,Ot=y.generateSideWallUV(i,s,pt-6,pt-3,pt-2,pt-1);ie(Ot[0]),ie(Ot[1]),ie(Ot[3]),ie(Ot[1]),ie(Ot[2]),ie(Ot[3])}function Yt(lt){s.push(c[lt*3+0]),s.push(c[lt*3+1]),s.push(c[lt*3+2])}function ie(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return f2(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jo[s.type]().fromJSON(s)),new n(i,t.options)}},l2={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],f=t[s*3+1];return[new xt(r,o),new xt(a,c),new xt(l,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],f=t[i*3+1],h=t[i*3+2],d=t[s*3],u=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new xt(o,1-c),new xt(l,1-h),new xt(d,1-m),new xt(x,1-p)]:[new xt(a,1-c),new xt(f,1-h),new xt(u,1-m),new xt(g,1-p)]}};function f2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var li=class n extends xl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ta=class n extends we{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],f=[],h=t,d=(e-t)/s,u=new O,m=new xt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let p=r+g/i*o;u.x=h*Math.cos(p),u.y=h*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,f.push(m.x,m.y)}h+=d}for(let x=0;x<s;x++){let g=x*(i+1);for(let p=0;p<i;p++){let y=p+g,b=y,_=y+i+1,R=y+i+2,T=y+1;a.push(b,_,T),a.push(_,R,T)}}this.setIndex(a),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Gs=class n extends we{constructor(t=new ci([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let f=0;f<t.length;f++)l(t[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(o,2));function l(f){let h=s.length/3,d=f.extractPoints(e),u=d.shape,m=d.holes;Ti.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];Ti.isClockWise(y)===!0&&(m[g]=y.reverse())}let x=Ti.triangulateShape(u,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];u=u.concat(y)}for(let g=0,p=u.length;g<p;g++){let y=u[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=x.length;g<p;g++){let y=x[g],b=y[0]+h,_=y[1]+h,R=y[2]+h;i.push(b,_,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return h2(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function h2(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var qi=class n extends we{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,f=[],h=new O,d=new O,u=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let y=[],b=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){let T=R/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+b*a),h.y=t*Math.cos(o+b*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+b*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(T+_,1-b),y.push(l++)}f.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let b=f[p][y+1],_=f[p][y],R=f[p+1][y],T=f[p+1][y+1];(p!==0||o>0)&&u.push(b,_,T),(p!==i-1||c<Math.PI)&&u.push(_,R,T)}this.setIndex(u),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var nn=class n extends we{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],f=new O,h=new O,d=new O;for(let u=0;u<=i;u++)for(let m=0;m<=s;m++){let x=m/s*r,g=u/i*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(x),h.y=(t+e*Math.cos(g))*Math.sin(x),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),d.subVectors(h,f).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let m=1;m<=s;m++){let x=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,y=(s+1)*u+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ea=class n extends we{constructor(t=new qo(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new xt,f=new O,h=[],d=[],u=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(u,2));function x(){for(let b=0;b<e;b++)g(b);g(r===!1?e:0),y(),p()}function g(b){f=t.getPointAt(b/e,f);let _=o.normals[b],R=o.binormals[b];for(let T=0;T<=s;T++){let I=T/s*Math.PI*2,E=Math.sin(I),v=-Math.cos(I);c.x=v*_.x+E*R.x,c.y=v*_.y+E*R.y,c.z=v*_.z+E*R.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=f.x+i*c.x,a.y=f.y+i*c.y,a.z=f.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=e;b++)for(let _=1;_<=s;_++){let R=(s+1)*(b-1)+(_-1),T=(s+1)*b+(_-1),I=(s+1)*b+_,E=(s+1)*(b-1)+_;m.push(R,T,E),m.push(T,I,E)}}function y(){for(let b=0;b<=e;b++)for(let _=0;_<=s;_++)l.x=b/e,l.y=_/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new jo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var sn=class extends ai{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function So(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function u2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Hs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends Hs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cf,endingEnd:Cf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rf:r=t,a=2*e-i;break;case If:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Rf:o=t,c=2*i-e;break;case If:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,b=(-1-u)*g+(1.5+u)*x+.5*m,_=u*g-u*x;for(let R=0;R!==a;++R)r[R]=p*o[f+R]+y*o[l+R]+b*o[c+R]+_*o[h+R];return r}},vl=class extends Hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(i-e)/(s-e),h=1-f;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*f;return r}},Ml=class extends Hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=So(e,this.TimeBufferType),this.values=So(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:So(t.times,Array),values:So(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Io:e=this.InterpolantFactoryMethodDiscrete;break;case Yc:e=this.InterpolantFactoryMethodLinear;break;case Aa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return Yc;case this.InterpolantFactoryMethodSmooth:return Aa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&u2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Aa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,d=h-i,u=h+i;for(let m=0;m!==i;++m){let x=e[h+m];if(x!==e[d+m]||x!==e[u+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[h+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Yc;var Ki=class extends In{constructor(t,e,i){super(t,e,i)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Io;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends In{};Sl.prototype.ValueTypeName="color";var wl=class extends In{};wl.prototype.ValueTypeName="number";var Tl=class extends Hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)Ai.slerpFlat(r,0,o,l-a,o,l,c);return r}},na=class extends In{InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends In{constructor(t,e,i){super(t,e,i)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Io;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends In{};El.prototype.ValueTypeName="vector";var Al=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],m=l[h+1];if(u.global&&(u.lastIndex=0),u.test(f))return m}return null}}},d2=new Al,Cl=class{constructor(t){this.manager=t!==void 0?t:d2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ia=class extends Ue{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Pr=class extends ia{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},oc=new pe,Oh=new O,Fh=new O,Rl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Oh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oh),Fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fh),e.updateMatrixWorld(),oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Il=class extends Rl{constructor(){super(new Yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lr=class extends ia{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Il}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Xl="\\[\\]\\.:\\/",p2=new RegExp("["+Xl+"]","g"),kl="[^"+Xl+"]",m2="[^"+Xl.replace("\\.","")+"]",g2=/((?:WC+[\/:])*)/.source.replace("WC",kl),x2=/(WCOD+)?/.source.replace("WCOD",m2),b2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kl),_2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kl),y2=new RegExp("^"+g2+x2+b2+_2+"$"),v2=["material","materials","bones","map"],Pl=class{constructor(t,e,i){let s=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(p2,"")}static parseTrackName(t){let e=y2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);v2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Pl;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yx=new Float32Array(1);var Bh=new pe,sa=class{constructor(t,e,i=0,s=1/0){this.ray=new Fs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bh),this}intersectObject(t,e=!0,i=[]){return Ll(t,this,i,e),i.sort(zh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ll(t[s],this,i,e);return i.sort(zh),i}};function zh(n,t){return n.distance-t.distance}function Ll(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ll(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Pn(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new we,l=0;for(let f=0;f<n.length;++f){let h=n[f],d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in h.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in h.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(h.morphAttributes[u])}if(t){let u;if(e)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,f),l+=u}}if(e){let f=0,h=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let m=0;m<u.count;++m)h.push(u.getX(m)+f);f+=n[d].attributes.position.count}c.setIndex(h)}for(let f in r){let h=uu(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,h)}for(let f in o){let h=o[f][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<h;++d){let u=[];for(let x=0;x<o[f].length;++x)u.push(o[f][x][d]);let m=uu(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(m)}}return c}function uu(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let f=n[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let o=new t(r),a=new Oe(o,e,i),c=0;for(let l=0;l<n.length;++l){let f=n[l];if(f.isInterleavedBufferAttribute){let h=c/e;for(let d=0,u=f.count;d<u;d++)for(let m=0;m<e;m++){let x=f.getComponent(d,m);a.setComponent(d+h,m,x)}}else o.set(f.array,c);c+=f.count*e}return s!==void 0&&(a.gpuType=s),a}function du(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},l={},f=[],h=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let y=0,b=a.length;y<b;y++){let _=a[y],R=n.attributes[_];c[_]=new R.constructor(new R.array.constructor(R.count*R.itemSize),R.itemSize,R.normalized);let T=n.morphAttributes[_];T&&(l[_]||(l[_]=[]),T.forEach((I,E)=>{let v=new I.array.constructor(I.count*I.itemSize);l[_][E]=new I.constructor(v,I.itemSize,I.normalized)}))}let u=t*.5,m=Math.log10(1/t),x=Math.pow(10,m),g=u*x;for(let y=0;y<r;y++){let b=i?i.getX(y):y,_="";for(let R=0,T=a.length;R<T;R++){let I=a[R],E=n.getAttribute(I),v=E.itemSize;for(let M=0;M<v;M++)_+=`${~~(E[h[M]](b)*x+g)},`}if(_ in e)f.push(e[_]);else{for(let R=0,T=a.length;R<T;R++){let I=a[R],E=n.getAttribute(I),v=n.morphAttributes[I],M=E.itemSize,L=c[I],X=l[I];for(let z=0;z<M;z++){let Z=h[z],st=d[z];if(L[st](o,E[Z](b)),v)for(let $=0,ut=v.length;$<ut;$++)X[$][st](o,v[$][Z](b))}}e[_]=o,f.push(o),o++}}let p=n.clone();for(let y in n.attributes){let b=c[y];if(p.setAttribute(y,new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)),y in l)for(let _=0;_<l[y].length;_++){let R=l[y][_];p.morphAttributes[y][_]=new R.constructor(R.array.slice(0,o*R.itemSize),R.itemSize,R.normalized)}}return p.setIndex(f),p}var Zs=11,ue=()=>(Zs=Zs*16807%2147483647)/2147483647,ve=n=>n[Math.floor(ue()*n.length)],Y=Math.PI,Hn={body:new sn({name:"body",vertexColors:!0,roughness:.82}),glass:new sn({name:"glass",color:"#6fa3b8",roughness:.18,metalness:.15}),lit:new sn({name:"lit",color:"#000",emissive:"#ffc873",emissiveIntensity:1,roughness:1}),lamps:new sn({name:"lamps",color:"#fff3d6",emissive:"#ffd88a",emissiveIntensity:0,roughness:.5})},Kl={value:0},vu={value:0};Hn.body.onBeforeCompile=n=>{n.uniforms.night=Kl,n.uniforms.snow=vu,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance += vColor.rgb * vec3(1., .8, .55) * (1. - vColor.a) * night;`)};var jl=new Set,rn=new O(.575,.581,.575).normalize(),la=new WeakMap,Ys=new WeakMap,M2={start:0,count:1/0};function S2(n,t,e){let i=n.index||n.attributes.position;la.has(i)||la.set(i,new Map);let s=la.get(i);if(s.has(e))return s.get(e);let r=n.attributes.position,o=n.index?n.index.count:r.count,a=n.index?n.index.array:null,c=new O,l=new O,f=new O,h=[],d=[],u=new Uint32Array(Math.floor(o/6)+1);for(let g=0;g<o;g+=3){let[p,y,b]=a?[a[g],a[g+1],a[g+2]]:[g,g+1,g+2];c.fromBufferAttribute(r,p),l.fromBufferAttribute(r,y).sub(c),f.fromBufferAttribute(r,b).sub(c),l.cross(f);let _=l.length()*-.002;((t?t.every(T=>l.dot(T)<_):l.y*rn.y+Math.hypot(l.x,l.z)*Math.hypot(rn.x,rn.z)<_)?d:h).push(p,y,b),g%6===3&&(u[(g+3)/6]=Math.floor(h.length/6))}let m=new(r.count>65535?Uint32Array:Uint16Array)(o);m.set(h),m.set(d,h.length);let x={index:new Oe(m,1),count:h.length,quads:u};return s.set(e,x),la.set(x.index,s),x}function Ql(n,t){let e=t?t.map(o=>o.toArray().map(a=>a.toFixed(4)).join()).join("|"):"any";Ys.has(n)||Ys.set(n,new Map);let i=Ys.get(n);if(i.has(e))return i.get(e);let s=S2(n,t,e),r=new we;return r.attributes=n.attributes,r.boundingSphere=n.boundingSphere,r.boundingBox=n.boundingBox,r.setIndex(s.index),r.setDrawRange(0,s.count),r.userData={...n.userData,quads:s.quads,faces:s.count},i.set(e,r),Ys.set(r,i),r}function tf(n){n.onBeforeShadow=(t,e,i,s,r)=>{r.drawRange=M2},n.onAfterShadow=(t,e,i,s,r)=>{r.drawRange={start:0,count:r.userData.faces??1/0}}}var w2=new pe;function Mu(n){let t=n.geometry;t.userData.faces!==void 0&&!Ys.has(t)&&t.setDrawRange(0,1/0),!(!n.isMesh||n.isInstancedMesh||Array.isArray(n.material)||n.material.side!==zn||n.material.transparent||t.morphAttributes.position||t.groups.length>1||t.drawRange.count!==1/0&&!Ys.has(t)||n.matrixWorld.determinant()<=0)&&(n.geometry=Ql(t,[rn.clone().transformDirection(w2.copy(n.matrixWorld).invert())]),n.castShadow&&tf(n))}var ef=(n,t)=>{let e=n.userData.quads,i=n.index.count/6;n.setDrawRange(0,(e?e[Math.round(i*t)]:Math.round(i*t))*6)};var ba=n=>{vu.value=n},_a=n=>{Kl.value=n,Hn.lamps.emissiveIntensity=n*1.2,jl.forEach(t=>t.emissiveIntensity=.3+n*.5)},$l='"Lilita One", Impact, sans-serif',Su=n=>{$l=n};function da(n,t,e,i,s,r){if(typeof Path2D>"u")return;n.save(),n.translate(e,i),n.scale(s,s);let o=new Path2D(t.d);t.line?(n.strokeStyle=r,n.lineWidth=1.2,n.lineCap="round",n.stroke(o)):(n.fillStyle=r,n.fill(o)),n.restore()}function nf(n,t,e){let i=document.createElement("canvas"),s=t>n;i.width=s?Math.max(48,Math.round(512*n/t)):512,i.height=s?512:Math.max(48,Math.round(512*t/n)),e(i.getContext("2d"),i.width,i.height);let r=new Yo(i);r.colorSpace=Qe,r.anisotropy=4;let o=new sn({name:"sign",map:r,emissiveMap:r,emissive:"#ffffff",emissiveIntensity:.3+Kl.value*.5,roughness:.6});return jl.add(o),o}var wu=({text:n,w:t,h:e,bg:i,fg:s,logo:r})=>nf(t,e,(o,a,c)=>{let l=Math.min(a,c)*.05;if(o.fillStyle=i,o.fillRect(0,0,a,c),o.strokeStyle=s,o.lineWidth=l*.7,o.strokeRect(l,l,a-l*2,c-l*2),o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",e>t*1.6){let m=r?a*1.02:l*3;r&&da(o,r,a/2,a*.56,a*.062,s);let x=n.length,g=Math.min((c-m-l*3)/x,a*1.1),p=m+(c-m-l*3-g*x)/2;o.font=`800 ${Math.min(g*.98,a*.72)}px ${$l}`,[...n].forEach((y,b)=>o.fillText(y,a/2,p+g*(b+.54)));return}let f=r&&t>e*3?c*.95:0;f&&da(o,r,c*.58,c/2,c*.062,s);let h=c*.62,d=()=>o.font=`800 ${h}px ${$l}`,u=a-f-l*5;for(d();o.measureText(n).width>u&&h>8;)h*=.94,d();o.fillText(n,f+(a-f)/2,c*.54)}),ye=class{constructor(){this.m=new pe,this.b=[],this.l=[],this.w=[],this.s=[],this.r=[]}at(t,e,i,s,r){let o=this.m;return this.m=o.clone().multiply(new pe().makeRotationY(s).setPosition(t,e,i)),r(this),this.m=o,this}raw(t,e,i=1){t.index&&(t=t.toNonIndexed()),t.deleteAttribute("uv"),t.computeBoundingBox();let s=new oe(e),r=t.attributes.position,o=t.boundingBox.min.y,a=t.boundingBox.max.y-o||1,c=new Uint8Array(r.count*4);for(let l=0;l<r.count;l++){let f=i+(1-i)*(r.getY(l)-o)/a;c.set([s.r*f*255,s.g*f*255,s.b*f*255,255],l*4)}return t.setAttribute("color",new Oe(c,4,!0)),t.applyMatrix4(this.m),this.b.push(t),this}add(t,e,i,s,r,o){return t.translate(e,i,s),this.raw(t,r,o)}box(t,e,i,s,r,o,a){return this.add(new $e(t,e,i),s,r+e/2,o,a,e>2?.8:1)}cyl(t,e,i,s,r,o,a,c=12){return this.add(new Re(t,e,i,c),s,r+i/2,o,a,i>2?.85:1)}ball(t,e,i,s,r,o=1){return this.add(new li(t,o),e,i,s,r,.72)}dome(t,e,i,s,r){return this.add(new qi(t,18,8,0,Y*2,0,Y/2),e,i,s,r,.85)}taper(t,e,i,s,r,o,a,c,l){let f=new $e(1,i,1),h=f.attributes.position;for(let d=0;d<h.count;d++){let u=h.getY(d)>0;h.setX(d,h.getX(d)*(u?s:t)),h.setZ(d,h.getZ(d)*(u?r:e))}return f.computeVertexNormals(),this.add(f,o,a+i/2,c,l,.88)}slab(t,e,i,s,r,o,a=0){let c=new ci(t.map(f=>new xt(...f))),l=new Vs(c,{depth:e-a*2,bevelEnabled:!!a,bevelSize:a,bevelThickness:a,bevelSegments:1,curveSegments:10});return this.add(l,i,s,r-e/2+a,o)}gable(t,e,i,s,r,o,a){return this.at(s,r,o,0,c=>c.slab([[-t/2,0],[t/2,0],[0,i]],e,0,0,0,a))}lamp(t,e,i,s){let r=new li(t,1);return r.deleteAttribute("uv"),r.translate(e,i,s),r.applyMatrix4(this.m),this.l.push(r),this}pane(t,e,i,s,r){let o=new Rn(s,r);return o.deleteAttribute("uv"),o.translate(t,e,i),o.applyMatrix4(this.m),this.w.push(o),this}win(t,e,i,s,r,o={}){let a=o.frame??"#f7f3ea",c=.13;return this.box(s+c*2,c,.16,t,e+r,i,a).box(c,r,.16,t-s/2-c/2,e,i,a).box(c,r,.16,t+s/2+c/2,e,i,a).box(s+c*4,.14,.32,t,e-.14,i+.06,a),o.bar!==0&&this.box(.07,r,.1,t,e,i,a),o.awn&&this.slab([[0,0],[.9,-.55],[.9,-.75],[0,-.2]],s+.5,0,0,0,o.awn,0).fixLast(t,e+r+.45,i),this.pane(t,e+r/2,i+.03,s,r)}lite(t,e,i,s,r,o="#f7f3ea"){return this.box(s+.3,r+.3,.1,t,e-.15,i-.02,o).pane(t,e+r/2,i+.06,s,r).box(.08,r,.08,t,e,i+.04,o)}arch(t,e,i,s,r,o="#f7f3ea"){let a=s/2;this.box(s+.4,r,.16,t,e,i-.02,o).add(new Re(a+.2,a+.2,.16,16,1,!1,-Y/2,Y).rotateX(-Y/2),t,e+r,i-.02,o).pane(t,e+r/2,i+.08,s,r);let c=new Ji(a,8,0,Y);return c.deleteAttribute("uv"),c.translate(t,e+r,i+.08),c.applyMatrix4(this.m),this.w.push(c),this.box(.1,r+a,.1,t,e,i+.06,o).box(s,.1,.1,t,e+r-.05,i+.06,o)}glow(t,e,i,s,r,o){let a=new $e(t,e,i).toNonIndexed();return a.deleteAttribute("uv"),a.translate(s,r+e/2,o),a.applyMatrix4(this.m),this.l.push(a),this}cone(t,e,i,s,r,o,a=16){return this.add(new _n(t,e,a),i,s+e/2,r,o,.82)}finial(t,e,i,s=1){return this.cyl(.09*s,.16*s,1.1*s,t,e,i,"#e9b949",8).ball(.3*s,t,e+.8*s,i,"#e9b949",1).cone(.12*s,1*s,t,e+1*s,i,"#e9b949",8)}cypress(t,e,i=1,s=0){this.cyl(.14*i,.18*i,.6*i,t,s,e,"#6b4a30",6);let r=new li(1,2);return r.scale(.75*i,2.9*i,.75*i),this.add(r,t,s+3.2*i,e,"#2f6e4a",.7)}topiary(t,e,i=1,s=0){return this.box(1*i,.7*i,1*i,t,s,e,"#efe6d3").cyl(.06,.06,.6*i,t,s+.7*i,e,"#6b4a30",6).ball(.62*i,t,s+1.7*i,e,"#3f8a4d",2).ball(.4*i,t,s+2.6*i,e,"#4f9a4a",2)}hedge(t,e,i,s,r=0){return this.box(t,.8,e,i,r,s,"#3f8a4d").box(t-.12,.08,e-.12,i,r+.8,s,"#5fae52")}hip(t,e,i,s,r,o,a,c){return this.taper(t,e,i,t>e?s:.1,t>e?.1:s,r,o,a,c)}flag(t,e,i,s,r=4){return this.cyl(.06,.08,r,t,e,i,"#ffffff",6).box(1.7,.95,.05,t+.9,e+r-1.05,i,s).ball(.13,t,e+r,i,"#e9b949",1)}fixLast(t,e,i){let s=this.b[this.b.length-1],r=this.m.clone().invert();return s.applyMatrix4(r),s.rotateY(-Y/2),s.translate(t,e,i),s.applyMatrix4(this.m),this}sides(t,e,i,s="senw"){return[["s",0,e,t],["e",Y/2,t,e],["n",Y,e,t],["w",-Y/2,t,e]].forEach(([r,o,a,c])=>{s.includes(r)&&this.at(0,0,0,o,l=>i(l,a/2,c,r))}),this}grid(t,e,i,s,r,o={}){let a=o.ww??1.3,c=o.wh??1.6,l=o.gap??2.8;return this.sides(t,e,(f,h,d)=>{let u=Math.max(1,Math.floor((d-.8)/l));for(let m=0;m<s;m++)for(let x=0;x<u;x++)f.win((x-(u-1)/2)*l,i+m*r+(o.sill??.95),h+.02,a,c,o)},o.on)}roof(t,e,i,s,r="#8b8f90"){return this.box(t+.5,.35,e+.5,0,i,0,s).box(t,.1,e,0,i+.35,0,r).box(t+.5,.75,.35,0,i+.35,e/2+.08,s).box(t+.5,.75,.35,0,i+.35,-e/2-.08,s).box(.35,.75,e,t/2+.08,i+.35,0,s).box(.35,.75,e,-t/2-.08,i+.35,0,s)}ac(t,e,i){return this.box(1.9,1.1,1.4,t,e,i,"#c9cfd1").cyl(.5,.5,.1,t-.4,e+1.1,i,"#50585d").box(.5,.5,1.42,t+.6,e+.3,i,"#8b9498")}rail(t,e,i,s,r){this.box(t,.1,.1,e,i+1,s,r).box(t,.06,.06,e,i+.5,s,r);let o=Math.max(1,Math.round(t/1.4));for(let a=0;a<=o;a++)this.box(.08,1,.08,e-t/2+a*t/o,i,s,r);return this}door(t,e,i,s){return this.box(1.2,2.3,.14,t,e,i,"#f7f3ea").box(.95,2.15,.2,t,e,i+.02,s).ball(.07,t+.33,e+1.05,i+.16,"#e9b949",0)}store(t,e,i,s,r,o="#ffffff",a=2.3){this.box(t,.5,.3,e,i,s,"#4c4038").pane(e,i+.5+a/2,s+.06,t-.3,a);let c=Math.round(t/1.5);for(let f=0;f<=c;f++)this.box(.12,a,.2,e-t/2+.1+f*(t-.2)/c,i+.5,s,"#f7f3ea");let l=Math.round(t/.7);for(let f=0;f<l;f++)this.slab([[0,0],[1.5,-.7],[1.5,-.95],[0,-.2]],t/l,0,0,0,f%2?r:o).fixLast(e-t/2+(f+.5)*t/l,i+a+1.2,s);return this}tree(t,e,i=1,s=0,r=2){let o=ve(["#4f9a4a","#5fae52","#3f8a4d","#79b34a"]);return this.cyl(.16*i,.27*i,2.2*i,t,s,e,"#7a5636",7).ball(1.45*i,t,s+3*i,e,o,r).ball(1.05*i,t+.85*i,s+3.7*i,e-.2*i,o,r).ball(1*i,t-.7*i,s+3.9*i,e+.3*i,o,r).ball(.8*i,t+.1*i,s+4.7*i,e,o,r)}palm(t,e,i=1,s=0){for(let r=0;r<6;r++)this.cyl((.2-r*.012)*i,(.25-r*.012)*i,i,t+r*r*.025*i,s+r*i,e,r%2?"#b08a62":"#9d7850",8);for(let r=0;r<9;r++){let o=r*.698,a=new we,c=[],l=5,f=h=>{let d=h/l;return[d*3.3*i,(.75*Math.sin(d*Y*.55)-1.6*d*d)*i,.5*i*Math.sin(Y*Math.min(1,d*.9+.1))]};for(let h=0;h<l;h++){let[d,u,m]=f(h),[x,g,p]=f(h+1);for(let y of[1,-1]){let b=[d,u+.12,0],_=[x,g+.12,0],R=[x,g-.1,p*y],T=[d,u-.1,m*y];c.push(...(y>0?[b,T,R,b,R,_]:[b,R,T,b,_,R]).flat(),...(y>0?[b,R,T,b,_,R]:[b,T,R,b,R,_]).flat())}}a.setAttribute("position",new ne(c,3)),a.computeVertexNormals(),a.rotateY(o),this.add(a,t+.7*i,s+6*i,e,r%2?"#3f9a56":"#58b566")}return this.ball(.22*i,t+.9*i,s+5.8*i,e+.2*i,"#6d4a2c",1).ball(.22*i,t+.5*i,s+5.8*i,e+.2*i,"#6d4a2c",1)}pine(t,e,i=1,s=0){this.cyl(.18*i,.26*i,1.2*i,t,s,e,"#6b4a30",7);for(let r=0;r<4;r++)this.add(new _n((2.1-r*.42)*i,2.1*i,9),t,s+(2+r*1.25)*i,e,r%2?"#2f7350":"#286546",.7);return this}bush(t,e,i=.6,s=0,r){if(this.ball(i,t,s+i*.7,e,ve(["#4f9a4a","#5fae52","#3f8a4d"]),1),r)for(let o=0;o<5;o++)this.ball(.13,t+i*.8*Math.cos(o*1.3),s+i*(1+.3*Math.sin(o*2)),e+i*.8*Math.sin(o*1.3),r,0);return this}parasol(t,e,i,s=0){this.cyl(.06,.06,2.4,t,s,e,"#f7f3ea",6);for(let r=0;r<8;r++)this.add(new _n(1.5,.7,3,1,!1,r*Y/4,Y/4),t,s+2.55,e,r%2?"#ffffff":i);return this}table(t,e,i=0,s="#d63d2a"){this.cyl(.6,.6,.08,t,i+.75,e,"#f7f3ea").cyl(.06,.2,.75,t,i,e,"#55606a",6);for(let r of[0,2.1,4.2])this.box(.45,.45,.45,t+Math.cos(r)*1.05,i,e+Math.sin(r)*1.05,s);return this}lounger(t,e,i=0){return this.box(.75,.3,1.3,t,i,e+.3,"#ffffff").slab([[0,0],[.75,.5],[.75,.35],[0,-.12]],.75,0,0,0,"#ffffff").spin(t,i+.3,e-.35)}spin(t,e,i){let s=this.b[this.b.length-1],r=this.m.clone().invert();return s.applyMatrix4(r),s.rotateY(Y/2),s.translate(t,e,i),s.applyMatrix4(this.m),this}water(t,e,i,s,r){return this.box(t+1,.35,e+1,i,s,r,"#f3ead6").box(t,.06,e,i,s+.33,r,"#35bcd8").box(t*.8,.02,.08,i,s+.39,r-e*.18,"#8fe0ee").box(t*.55,.02,.08,i+t*.1,s+.39,r+e*.16,"#8fe0ee")}sign(t,e,i,s,r,o,a,c,l){return this.s.push([t,e,i,s,r,this.m.clone().multiply(new pe().makeTranslation(o,a,c)),l]),this}room(t,e,i,s,r,o,a=.8){return this.r.push([new pe().copy(this.m).invert(),t-s/2,t+s/2,e,e+r,i-o/2,i+o/2,a]),this}brand(t,...e){return this.sign(t,...e),this.s[this.s.length-1].kind="hotel",this}done(t){let e=new O,i=new O,s=.02;for(let[c,l,f,h,d,u,m,x]of this.r)for(let g of this.b){let p=g.attributes.position,y=g.attributes.normal,b=g.attributes.color;for(let _=0;_<p.count;_++)e.fromBufferAttribute(p,_).applyMatrix4(c),!(e.x<l-s||e.x>f+s||e.y<h-s||e.y>d+s||e.z<u-s||e.z>m+s)&&(i.fromBufferAttribute(y,_).transformDirection(c),!(e.x<l+s&&i.x<-.5||e.x>f-s&&i.x>.5||e.z<u+s&&i.z<-.5||e.z>m-s&&i.z>.5)&&b.setW(_,1-x))}let r=new Je;r.name=t;let o=(c,l,f)=>{let h=new Le(l,f);h.name=c,h.castShadow=c!=="lit"&&c!=="glass",h.receiveShadow=c!=="lit",r.add(h)},a=c=>(c.deleteAttribute("uv"),du(c,.001));if(o("body",a(Pn(this.b.map(c=>c.index?c.toNonIndexed():c))),Hn.body),this.w.length){let c=this.w.map(u=>[ue(),u]).sort((u,m)=>u[0]-m[0]).map(u=>u[1]),l=Pn(c);o("glass",l,Hn.glass);let f=l.clone(),h=f.attributes.position,d=f.attributes.normal;for(let u=0;u<h.count;u++)h.setXYZ(u,h.getX(u)+d.getX(u)*.03,h.getY(u),h.getZ(u)+d.getZ(u)*.03);o("lit",f,Hn.lit)}this.l.length&&o("lamps",a(Pn(this.l)),Hn.lamps);for(let c of this.s){let[l,f,h,d,u,m,x]=c,g=wu({text:l,w:f,h,bg:d,fg:u}),p=new Rn(f,h);if(x){let y=p.clone();y.rotateY(Y),y.translate(0,0,-(x+.02)),p.copy(Pn([p,y]))}p.applyMatrix4(m),o("sign",p,g),r.children[r.children.length-1].userData.sign={text:l,w:f,h,bg:d,fg:u,kind:c.kind||(l.includes(Wn)?"you":"")}}return r}},Wn="YOUR NAME",Q="#d63d2a",Xt="#1d8f94",ns="#fbf0da",Kt="#e9a820",ke="#24415c",Xn="#79bd58",kn="#d8d0c1",ss="#565b62",Ee=(n,t=kn)=>n.box(42,.15,32,0,0,0,t),T2=(n,t,e,i,s="#fff")=>{for(let r=0;r<=t;r++)n.box(.12,.03,4.6,e+r*2.8,.15,i,s)};function pu(n,t){let e=t?ns:"#b9a88b",i=t?Xt:"#7d6c58",s=t?Q:"#6f5b48",r=t?"#1a7d82":"#6d5f50",o=t?"#ffffff":"#cfc4ae";Ee(n,ss);let a=(l,f)=>{n.box(l,6.4,7,0,.15,0,e).box(l+.02,.5,7.04,0,.15,0,i).slab([[-4.2,0],[6,0],[6,.45],[-3.9,1.7],[-4.2,1.7]],l+1.4,0,0,0,r).fixLast(0,6.55,0);for(let h=1;h<l/1.6;h++)n.slab([[-4.1,1.7],[-3.9,1.7],[6.02,.45],[6.02,.57],[-3.9,1.84],[-4.1,1.84]],.12,0,0,0,t?"#23959b":"#7b6c5b").fixLast(-l/2-.7+h*1.6,6.55,0);n.box(l+1.4,.5,.15,0,6.5,6.05,i).box(l,.25,2.2,0,3.35,4.6,"#d9d2c5"),n.rail(l,0,3.6,5.55,i);for(let h=0;h<=f;h++)n.box(.22,6.4,.22,-l/2+.2+h*(l-.4)/f,.15,5.6,i);for(let h of[.15,3.6])for(let d=0;d<f;d++){let u=-l/2+(d+.5)*l/f;n.door(u-.95,h,3.55,s).win(u+.75,h+.95,3.52,1.4,1.2,{frame:o}).box(1,.45,.4,u+.75,h+.25,3.65,"#c3c8c8").lamp(.11,u-.1,h+2.3,3.72)}for(let h=0;h<f;h++)n.at(-l/2+(h+.5)*l/f,0,0,Y,d=>d.win(0,1.4,3.52,.9,.8,{frame:o,bar:0}).win(0,4.8,3.52,.9,.8,{frame:o,bar:0}))};n.at(2,0,-10.5,0,()=>a(31,9)),n.at(-15.5,0,0,Y/2,()=>a(26,7));for(let l=0;l<9;l++)n.box(1.6,.22,.4,17.4-.02*l,.2+l*.39,-4.2+l*0-l*.42,"#cfc8ba");n.box(1.7,1.9,.8,-7.3,.15,5.2,t?"#2c5d8f":"#5b6d7c").box(1.3,1,.06,-7.3,.9,5.63,"#dcebf2"),T2(n,7,-5,-2.4);let c=t?Q:"#6f665b";if(n.box(.5,9.6,.5,12.6,.15,12.5,c).box(.5,9.6,.5,18.4,.15,12.5,c).box(9.4,3.8,.5,15.5,7.5,12.5,t?Kt:"#8a7c66").box(7,1.6,.4,15.5,5.6,12.5,t?Xt:"#5c5346"),n.brand("STARLITE",8.6,3,t?Q:"#8b7d68",t?"#fff3cf":"#ddd2b8",15.5,9.4,12.77,.54).sign(t?"POOL OPEN":"VACANCY",6.4,1.2,t?Xt:"#5c5346","#fff3cf",15.5,6.4,12.72,.44),n.slab([[-1,0],[0,1.6],[1,0],[.4,0],[.4,-1.4],[-.4,-1.4],[-.4,0]].map(([l,f])=>[l,-f]),.4,15.5,13.2,12.5,t?Kt:"#8a7c66"),t){for(let l=0;l<13;l++)n.lamp(.16,11.1+l*.733,11.3,12.8).lamp(.16,11.1+l*.733,7.5,12.8);n.box(14,.12,9.5,4.5,.15,9,"#eaddc2").water(8.5,4.4,4.5,.25,8.4);for(let l of[.8,2.4,6.6,8.2])n.lounger(l,12.5,.27);n.parasol(-.8,11.6,Q,.27).parasol(4.5,12.4,Xt,.27).parasol(10.2,6.2,Q,.27),n.at(4.5,0,14,0,l=>l.rail(14,0,.15,0,"#ffffff")),n.palm(-4.5,13,1,.1).palm(12,4.5,.85,.1).palm(19.4,6,.95,.1);for(let l=0;l<6;l++)n.bush(-19.3+l*1.5,14.6,.6,.15,ve(["#e4586a","#f0b429","#ffffff"]))}else{for(let l=0;l<9;l++)n.cyl(.6+ue(),.6+ue(),.02,ue()*24-6,.15,1+ue()*12,"#474c52",9);n.box(3,1.7,1.8,19,.15,0,"#4d6b52").box(3.1,.2,1.9,19,1.85,0,"#3b5440");for(let l=0;l<5;l++)n.ball(.3+ue()*.3,-18+l*1.7,.4,14.4,"#a3a05c",0);n.box(2,1.4,.1,6.9,.15,9,"#a98560").box(1.4,.5,.8,8.5,.15,9.6,"#a98560")}}function E2(n){Ee(n,Xn),n.box(8,.06,14,0,.15,9,kn).box(42,.06,3,0,.15,14.3,kn),n.box(30,13.4,13,0,.15,-3,"#a9573d").box(30.2,.9,13.2,0,.15,-3,"#d9cfbc");for(let e of[3.7,13.1])n.box(30.5,.4,13.5,0,e,-3,"#f3ead6");n.at(0,0,-3,0,e=>e.grid(30,13,4,3,3.05,{gap:3.6,ww:1.4,wh:1.7,on:"enw"}).grid(30,13,.6,1,3,{gap:3.6,ww:1.5,wh:1.8,on:"enw"}));for(let e of[-11.5,-5.8,5.8,11.5]){n.slab([[1.9,.2],[-1.9,.2],[-1.3,-1.3],[1.3,-1.3]],12.6,0,0,0,"#f3ead6");let i=n.b.pop();i.rotateX(-Y/2),i.translate(e,6.8,3.5),n.b.push(i),i.applyMatrix4(n.m);for(let s=0;s<4;s++)n.win(e,.9+s*3.15,4.84,1.9,1.9,{awn:s?0:"#2f5d46"}).box(3.9,.18,1.5,e,.3+s*3.15,4.2,"#c9b897")}for(let e=1;e<4;e++)n.win(-1.7,1+e*3.1,3.52,1.1,1.7).win(1.7,1+e*3.1,3.52,1.1,1.7);n.taper(31,14,3.6,25,8,0,13.5,-3,"#4a5861").box(25.4,.3,8.4,0,17.1,-3,"#f3ead6");for(let e of[-11.5,-5.8,0,5.8,11.5])n.box(2,2.2,3,e,13.9,1.6,"#f3ead6").gable(2.6,3.4,1,e,16.1,1.7,"#4a5861").win(e,14.2,3.12,1.1,1.4);for(let e of[-13,13])n.box(1.5,5,1.5,e,14,-5,"#8f4731").box(1.8,.3,1.8,e,19,-5,"#d9cfbc");n.door(-.55,.75,3.6,"#2f5d46").door(.55,.75,3.6,"#2f5d46").box(5,.3,3.4,0,.15,5,"#cfc6b4").box(6,.3,.8,0,.15,7,"#cfc6b4").box(5,.45,3.6,0,3.7,5.2,"#f3ead6");for(let e of[-2.2,2.2])n.cyl(.17,.2,3.3,e,.45,6.6,"#ffffff").lamp(.2,e,3,6.95).bush(e*1.7,7,.7,.15,"#e4586a");n.brand("THE LINDEN",4.6,.9,"#2f5d46","#fff3cf",0,4.65,7.04,.1),n.tree(-17,9,1.1,.15).tree(17,9,1,.15).tree(18,-6,1.2,.15).tree(-18.5,-4,1,.15);for(let e=0;e<5;e++)n.bush(-14+e*1.7,11.5,.55,.15,"#ffffff").bush(7+e*1.7,11.5,.55,.15,"#ffffff")}function A2(n){Ee(n);let t=26,e=13,i=15,s=3.1,r=5.4;n.box(35,5,20,0,.15,-4,"#e9e4d8"),n.at(0,0,-4,0,o=>o.roof(35,20,5.1,"#c96a35","#a9c08a")),n.at(0,0,-5,0,o=>{o.box(t,i*s,e,-2,r,0,"#dfe3e0").box(4.5,i*s+9,e+1.4,t/2+.2,r,0,"#c96a35").glow(.2,i*s+7,.2,t/2+2.3,r+1,e/2+.8).box(30,.5,15,-1,r+i*s+6.5,0,"#ffffff").glow(29.6,.12,14.6,-1,r+i*s+6.36,0).box(.5,6.6,.5,-15,r+i*s,6.8,"#ffffff");for(let a=0;a<8;a++)for(let c=0;c<3;c++)o.box(2.7,.16,3.4,-12.6+a*3.1,r+i*s+7,-4.4+c*4.2,"#2a4d78");o.box(.5,6.6,.5,-15,r+i*s,-6.8,"#ffffff").box(27,3.4,13.6,-2,r+7*s-.1,0,"#2d4a5c").glow(27.1,.12,13.7,-2,r+7*s-.1,0),o.at(-2,0,0,0,a=>{for(let c=0;c<=i;c++)a.box(t+.5,.3,e+.5,0,r+c*s-.1,0,"#ffffff");for(let c of[e/2,-e/2])for(let l=0;l<=9;l++)a.box(.3,i*s,.5,-t/2+l*t/9,r,c,"#ffffff");a.grid(t,e,r,i,s,{gap:t/9,ww:2.3,wh:2,sill:.6,frame:"#7f8f96",on:"snw"}),a.at(0,0,0,0,c=>c.roof(t,e,r+i*s,"#ffffff")),a.ac(-8,r+i*s+.45,-2).ac(-4.5,r+i*s+.45,-2).box(6,2.6,5,4,r+i*s+.4,-2,"#cdd3d1")}),o.at(t/2+.2,0,0,Y/2,a=>{for(let c=0;c<i;c++)a.win(0,r+c*s+.7,2.27,1.6,1.8,{frame:"#f3d9c4"})})});for(let o=0;o<9;o++)o!==4&&n.pane(-15+o*3.75,2.6,6.06,3.2,3.6).box(.3,4.6,.5,-16.9+o*3.75,.15,6.1,"#c96a35");n.pane(0,1.7,6.08,3,2.9).box(.12,2.9,.2,0,.25,6.1,"#ffffff").box(3.6,.3,.4,0,3.15,6.1,"#c96a35"),n.box(12,.5,7.4,0,4.2,9.6,"#ffffff").box(12.2,.2,7.6,0,4.7,9.6,"#c96a35");for(let o of[-5,5])n.cyl(.25,.25,4,o,.15,12.4,"#f7f3ea");for(let o=0;o<5;o++)n.lamp(.14,-4+o*2,4.12,11.5);n.box(5,.05,7,0,.15,9.5,"#7c3a2a"),n.brand("HARBOR LIGHT",14,2.4,"#c96a35","#ffffff",-2,r+i*s+2.6,1.9,.3),n.box(14,2.4,.2,-2,r+i*s+1.4,1.75,"#8f4a22").box(.2,1.4,.2,-7,r+i*s+.3,1.6,"#555").box(.2,1.4,.2,3,r+i*s+.3,1.6,"#555");for(let o of[-18,-13.5,-9,9,13.5,18])n.box(2.4,.6,2.4,o,.15,12.8,"#c9c1b0").tree(o,12.8,.75,.6)}function C2(n){Ee(n,"#eadfc6");let t=18,e=3,i=30,s=9,r=.165;for(let o=0;o<s;o++){let a=(o-(s-1)/2)*r;n.at(Math.sin(a)*i,.15,-22+Math.cos(a)*i*.55+0,a*.55,c=>{let l=Math.abs(o-4)===4,f=t*e+4.6-(Math.abs(o-4)>2?(Math.abs(o-4)-2)*3:0),h=Math.round((f-4.6)/e),d=5.05;c.box(d,f,8,0,0,-5,"#ffffff").pane(0,2.3,-.94,d-.5,3.4).box(d+.1,.5,9.6,0,4.1,-4.4,Xt);for(let u=0;u<h;u++){let m=4.6+u*e;c.box(d+.06,.24,2,0,m,-.2,"#f1e6cf").box(.14,e,1.7,-d/2+.1,m,-.2,"#ffffff").box(d-.3,.85,.06,0,m+.24,.72,"#8fd0d6").box(d,.1,.12,0,m+1.08,.72,"#ffffff").pane(.2,m+1.45,-.95,3.4,2.1).box(.08,2.1,.06,.2,m+.4,-.93,"#ffffff"),c.at(0,0,-5,Y,x=>x.win(0,m+1,4.02,1.6,1.4)),l&&c.at(0,0,-5,Math.sign(a)*Y/2,x=>x.win(0,m+.9,d/2+.02,1.6,1.6))}c.glow(d,.12,.12,0,f-.1,1.12).glow(d,.1,.1,0,4.05,.45).box(d+.1,.7,10.4,0,f,-4.1,Xt).box(d-.4,.1,8,0,f+.7,-4.6,"#d8cfbb")})}n.at(0,t*e+5.4,-11,0,o=>o.box(13,3,6,0,0,0,ns).box(15,.4,8,0,3,0,Q).box(16,3.4,.3,0,3.8,2,"#8f2a1d").brand("STARLITE",15.6,3.1,Q,"#fff3cf",0,5.5,2.17).pane(0,1.5,3.05,11,2.2)),n.box(9,.4,6,0,4.2,0,Q).box(9.2,.15,6.2,0,4.6,0,Kt);for(let o of[-4,4])n.cyl(.2,.2,4.1,o,.15,2.5,"#ffffff");for(let o of[-7.5,7.5])n.box(.3,3,.3,o,t*e+5.4,-7.5,"#ffffff");n.glow(9.3,.12,6.3,0,4.1,0);for(let o=-4;o<=4;o++)n.at(o*1.05,4.7,2.8,0,a=>a.box(.7,3.4-Math.abs(o)*.5,.3,0,0,0,o%2?Kt:ns));n.water(13,5.5,-11,.15,7.5).cyl(3.6,3.6,.35,6,.15,8,"#f3ead6",26).cyl(3.1,3.1,.06,6,.49,8,"#35bcd8",26).cyl(1,1.2,.4,6,.4,8,"#f3ead6",14);for(let o=0;o<6;o++)n.lounger(-17+o*2.2,12.7,.15);for(let o of[-15.9,-11.5,-7.1])n.parasol(o,13.6,ve([Q,Xt]),.15);n.at(14.5,.15,9,0,o=>{o.cyl(2.6,2.6,1.1,0,0,0,"#a98560",14).cyl(2.8,2.8,.12,0,1.1,0,"#f3ead6",14);for(let a=0;a<5;a++)o.cyl(.09,.09,2.8,2.4*Math.cos(a*1.257),0,2.4*Math.sin(a*1.257),"#7a5636",6);o.add(new _n(3.6,1.9,12),0,3.6,0,"#c9a45c",.7),o.lamp(.2,0,2.6,0)});for(let[o,a,c]of[[-19.5,5,1.05],[-19.5,12,.9],[-2,13,1],[1.5,4.8,.8],[10.5,13.5,.9],[19,13,1.05],[19.5,4,.9]])n.palm(o,a,c,.15);for(let o=0;o<9;o++)n.bush(-18+o*1.6,3.6,.55,.15,ve(["#e4586a","#f0b429"]))}function R2(n){Ee(n);let t="#ecd9b2",e="#fff7e6",i="#4f9187",s="#e9b949",r=(o,a,c,l,f)=>n.at(o,0,a,0,h=>{let d=f*3.4+1.6;h.box(c,d,l,0,.15,0,t).box(c+.4,1.7,l+.4,0,.15,0,"#cdb88d").box(c+.6,.4,l+.6,0,4.9,0,e).box(c+.5,.3,l+.5,0,d-3.6,0,e).box(c+1.1,.6,l+1.1,0,d,0,e),h.grid(c,l,1.7,f,3.4,{gap:2.7,ww:1.15,wh:2,sill:.8,frame:e}),h.sides(c,l,(u,m,x)=>{let g=Math.round(x*1.2);for(let p=0;p<g;p++)u.box(.32,.35,.35,-x/2+(p+.5)*x/g,d-.35,m+.32,e);for(let p of[-x/2+.3,x/2-.3])for(let y=0;y<f*2;y++)u.box(y%2?.7:1.1,.9,.1,p,1.9+y*1.7,m+.03,e)},"se"),h.taper(c+.8,l+.8,4.2,c-2.8,l-2.8,0,d+.6,0,i).box(c-2.4,.3,l-2.4,0,d+4.8,0,e).glow(c-1.4,.12,.12,0,d+.62,l/2+.5),h.sides(c-2.6,l-2.6,(u,m,x)=>u.rail(x,0,d+5,m,s),"se"),h.sides(c,l,(u,m,x)=>{let g=Math.max(1,Math.floor(x/3.4));for(let p=0;p<g;p++){let y=(p-(g-1)/2)*3.4;u.box(1.6,2.2,1.8,y,d+.7,m-.8,e).arch(y,d+1,m+.12,.9,1.1,e).add(new Re(.95,.95,2,12,1,!1,-Y/2,Y).rotateX(-Y/2),y,d+2.75,m-.75,i)}},"se")});r(0,-9,38,11.5,9),r(-14,1,9.5,12,7),r(14,1,9.5,12,7);for(let o of[-18.6,18.6,-9.4,9.4])n.at(o,0,6.8,0,a=>{a.cyl(1.9,1.9,28.5,0,.15,0,t,16).cyl(2.1,2.1,1.7,0,.15,0,"#cdb88d",16).cyl(2.2,2.2,.5,0,28.5,0,e,16).cyl(2.05,2.05,.3,0,4.9,0,e,16).cone(2.45,5.6,0,28.5+.5,0,i).finial(0,28.5+5.9,0,1.1);for(let l=0;l<8;l++)for(let f of[0,Y/2])a.at(0,0,0,f,h=>h.win(0,2.5+l*3.3,1.88,.9,1.9,{frame:e,bar:0}))});n.at(0,0,-5.5,0,o=>{o.box(12,37,9,0,.15,0,t).box(13,.7,10,0,37,0,e).box(12.8,.5,9.8,0,31,0,e);for(let c of[-5.6,-2,2,5.6])o.cyl(.38,.42,24,c,6,4.8,e,10).box(1.1,.5,1,c,30,4.8,e);for(let c=1;c<9;c++)for(let l of[-3.8,0,3.8])o.win(l,c*3.3+1.9,4.54,1.4,2,{frame:e});for(let c of[-3.8,0,3.8])o.arch(c,37-4.8,4.56,1.8,2.2,e);o.at(0,0,0,Y/2,c=>{for(let l of[-2.2,2.2])c.arch(l,37-4.8,6.06,1.8,2.2,e);c.win(0,34,6.02,.1,.1,{bar:0})});for(let c of[-5.7,5.7])for(let l of[-4.2,4.2])o.finial(c,37+.7,l,1.3);o.cyl(4.6,4.9,3.6,0,37+.7,0,e,20);for(let c=0;c<14;c++){let l=c*Y/7;o.cyl(.24,.24,3.2,5*Math.cos(l),37+.7,5*Math.sin(l),t,8),o.at(0,0,0,l,f=>f.pane(0,37+2.4,4.96,.9,2))}o.cyl(5.4,5.4,.4,0,41,0,e,24).glow(.1,.1,.1,0,41,0).dome(5.1,0,37+4.4,0,i);for(let c=0;c<8;c++)o.at(0,37+4.4,0,c*Y/4,l=>l.add(new nn(5.12,.1,5,12,Y/2),0,0,0,s));o.cyl(1,1.2,2.2,0,37+9.3,0,e).dome(1.15,0,37+11.5,0,s).cyl(.06,.06,4.5,0,37+12.4,0,"#ffffff",6).box(2.6,1.4,.06,1.35,37+15.3,0,Q)}),n.box(18,.5,5.4,0,.15,2.4,e).box(16,.35,6.6,0,.15,2.6,"#e2d6bd");for(let o=0;o<4;o++)n.box(9+o*.9,.28,.7,0,.15,5.4+o*.6,"#efe6d3").box(9+o*.3,.28*(3-o),.7,0,.15,5.4+o*.6,"#e2d6bd");for(let o of[-7,-4.6,-2.3,2.3,4.6,7])n.cyl(.4,.47,5.6,o,.6,4.4,e,14).box(1.1,.35,1.1,o,6.1,4.4,e).box(1.1,.3,1.1,o,.6,4.4,e);n.box(16.6,1.1,6,0,6.4,1.9,e).slab([[-8.6,0],[8.6,0],[0,2.7]],6.2,0,7.5,1.9,"#e2d6bd").ball(.7,0,8.6,5.1,s,1);for(let o of[-4.4,0,4.4])n.arch(o,.7,-.9,2.4,3,s);n.lamp(.4,0,5.4,3.2).lamp(.25,-3.4,5.4,3.2).lamp(.25,3.4,5.4,3.2);for(let o of[-8.6,0,8.6])n.finial(o,o?7.5:10.1,4.6,1);n.brand("PALM COURT",9,.95,"#4a2338","#f3d58c",0,6.95,4.93).box(3.6,.05,8.6,0,.16,11.4,"#8c2f3c");for(let o of[-12,12]){n.box(15,.08,5.6,o,.15,12,Xn).hedge(15,.5,o,9.4,.2).hedge(15,.5,o,14.7,.2).cyl(2.1,2.3,.6,o,.2,12,e,20).cyl(1.8,1.8,.05,o,.76,12,"#4fb9d3",20).cyl(.2,.35,1.3,o,.7,12,e).cyl(.9,.2,.35,o,1.9,12,e,14).finial(o,2.2,12,.7);for(let a of[-5,5])n.topiary(o+a,12,1,.2);for(let a=0;a<4;a++)n.bush(o-3.6+a*.5,10.6+a%2*.7,.35,.2,"#e4586a").bush(o+2.2+a*.5,12.9+a%2*.5,.35,.2,"#ffffff")}for(let o of[9.5,14.5])for(let a of[-2.9,2.9])n.cyl(.1,.18,3,a,.15,o,"#2c363d",8).lamp(.32,a,3.4,o)}function I2(n){Ee(n,Xn);let t="#a4553f",e="#f7efdd",i="#4d5a66",s="#e6dcc4";n.cyl(9,9,.06,0,.15,9,s,30).box(7,.06,8,0,.15,12,s);let r=(o,a,c,l,f,h)=>n.at(o,0,a,0,d=>{let u=f*3.6+1.2;d.box(c,u,l,0,.15,0,t).box(c+.3,1.2,l+.3,0,.15,0,"#d9cfbc").box(c+.4,.3,l+.4,0,4.7,0,e).box(c+1.2,.6,l+1.2,0,u,0,e),d.grid(c,l,1.3,f,3.6,{gap:3.1,ww:1.4,wh:2.1,sill:.75,frame:e}),d.sides(c,l,(m,x,g)=>{for(let p of[-1,1])for(let y=0;y<f*2;y++)m.box(y%2?.8:1.2,1.1,.12,p*(g/2-.5),1.5+y*1.75,x+.03,e)},"se"),d.hip(c+1.2,l+1.2,5,h,0,u+.6,0,i),d.sides(c,l,(m,x,g)=>{let p=Math.floor(g/5);for(let y=0;y<p;y++){let b=(y-(p-1)/2)*5;m.box(1.7,1.8,2.2,b,u+.8,x-1.5,e).gable(2.3,2.6,1,b,u+2.6,x-1.5,i).win(b,u+1.1,x-.37,1,1.2,{frame:e})}},"se")});r(0,-7,27,11,3,15),r(-14.5,-3.5,9,15,3,6),r(14.5,-3.5,9,15,3,6);for(let[o,a]of[[-11,-9],[-6,-10.5],[6,-10.5],[11,-9],[-14.5,-7],[14.5,-7]])n.box(2.2,6.6,1.3,o,12.6,a,"#8f4633").box(2.5,.35,1.6,o,19.2,a,e).cyl(.25,.3,.8,o-.5,19.5,a,"#c98a5e",8).cyl(.25,.3,.8,o+.5,19.5,a,"#c98a5e",8);n.box(11,1,4,0,.15,.3,e);for(let o=0;o<3;o++)n.box(10,.3*(3-o),.6,0,.15,2.5+o*.55,"#e2d6bd");for(let o of[-4.4,-1.6,1.6,4.4])n.cyl(.42,.5,8.2,o,1.1,1.6,"#ffffff",14).box(1.2,.35,1.2,o,9.3,1.6,"#ffffff");n.box(11,1.1,4,0,9.6,.3,"#ffffff").slab([[-5.9,0],[5.9,0],[0,2.8]],4.4,0,10.7,.3,"#ffffff").cyl(.8,.8,.1,0,11.6,2.5,"#ffffff"),n.arch(0,1.2,-1.42,2,2.6,"#2f5d46").lamp(.35,0,8.4,1),n.brand("FOXGLOVE",7.5,.8,"#2f4a3c","#f3d58c",0,10.15,2.33);for(let o=0;o<26;o++)n.ball(.45+ue()*.35,-18.6+ue()*2.4,.8+o*.32,4.05,ve(["#3f7a45","#4f9a4a","#5f8f4a"]),1);n.cyl(3,3.2,.7,0,.2,9.4,e,24).cyl(2.6,2.6,.06,0,.85,9.4,"#4fb9d3",24).cyl(.3,.5,1.6,0,.8,9.4,e).cyl(1.3,.3,.4,0,2.3,9.4,e,16).finial(0,2.7,9.4);for(let o of[-1,1]){n.hedge(9,.8,o*15.5,14.5,.15).hedge(.8,7,o*11,11,.15).hedge(6,.6,o*15.5,9.2,.15);for(let a of[7,12])n.topiary(o*9.5,a,.9,.15);for(let a=0;a<6;a++)n.bush(o*(13+a),11.8,.45,.15,ve(["#e4586a","#ffffff","#f0b429"]));n.tree(o*19.3,7,1,.15)}n.at(-6.4,.2,9.6,-Y/2,o=>Ye(o,"#1f3a34"))}function P2(n){Ee(n,Xn);let t="#e9e2d2",e="#ffffff",i="#625c66";n.box(18,.06,9,0,.15,11.5,"#e6dcc4");let s=(o,a,c,l,f=7)=>n.at(o,0,a,0,h=>{h.cyl(c,c,l,0,.15,0,t,18).cyl(c+.35,c,.9,0,l-.7,0,e,18).cone(c+.7,f,0,l+.2,0,i,18).finial(0,l+f-.1,0,1.2);for(let d=0;d<Math.floor(l/3.6);d++)for(let u of[0,Y/2])h.at(0,0,0,u,m=>m.arch(0,1.4+d*3.6,c+.01,.9,1.4,e))}),r=(o,a,c,l,f,h)=>n.at(o,0,a,0,d=>{let u=f*3.6+.6;d.box(c,u,l,0,.15,0,t).box(c+.3,1,l+.3,0,.15,0,"#c9c0ac").box(c+.9,.5,l+.9,0,u,0,e).hip(c+.9,l+.9,h,c*.5,0,u+.5,0,i),d.sides(c,l,(m,x,g)=>{let p=Math.floor(g/2.9);for(let y=0;y<p;y++)for(let b=0;b<f;b++)m.arch((y-(p-1)/2)*2.9,1.4+b*3.6,x+.02,1.2,1.5,e);for(let y=1;y<p;y+=2)m.box(1.7,2.6,2,(y-(p-1)/2)*2.9,u+.5,x-.9,t).cone(1.5,2.6,(y-(p-1)/2)*2.9,u+3.1,x-.9,i,4).arch((y-(p-1)/2)*2.9,u+.9,x+.12,.8,1,e)},"senw")});r(0,-8,32,11,5,8),r(0,-4.5,11,13,6,9),s(-16.5,-2.5,3,24,9),s(16.5,-2.5,3,24,9),s(-5.7,2.2,1.7,26,7),s(5.7,2.2,1.7,26,7),s(16.5,-13,2.4,28,8),s(-16.5,-13,2.4,28,8),s(0,-11,3,37,11),n.arch(0,.8,2.06,2.6,3,"#7a5230").box(8,.5,3.4,0,.15,3.6,e).box(7,.25,1,0,.15,5.7,"#e2d6bd").brand("SWAN HOUSE",5,.7,"#2a3c58","#f3d58c",0,5.7,2.2);for(let o of[-3.4,3.4])n.lamp(.28,o,3.4,2.7);n.flag(0,48,-11,"#2c5d8f",4);for(let o of[-1,1]){n.box(10,.3,6,o*15,.15,10.8,"#efe6d3").box(9.2,.05,5.2,o*15,.43,10.8,"#4fb9d3"),n.hedge(11,.6,o*15,15,.15).hedge(11,.6,o*15,6.9,.15),n.cypress(o*8.8,7,.9,.15).cypress(o*8.8,14.5,.9,.15).cypress(o*20.2,3,1,.15);for(let a=0;a<5;a++)n.bush(o*(4.5+a*.75),6.8,.4,.15,"#a86bc8")}n.cyl(1.4,1.6,.5,0,.2,11,e,18).ball(1,0,1.6,11,"#e4586a",1)}function L2(n){Ee(n,"#e4e6e4");let t=23,e=3,i=t*e+8,s="#f4f7f7";n.box(38,7,18,0,.15,-5,"#2d4a5c");for(let o=0;o<12;o++)n.pane(-17.2+o*3.13,3.6,4.06,2.8,5.8);n.box(40,.7,20,0,7.1,-5,s).box(38.6,.1,18.6,0,7.8,-5,"#8cc66b").glow(40.1,.14,.1,0,7.05,5.02);for(let o of[-1,1])n.at(o*11.5,0,-5,0,a=>{a.box(12,i-7,12,0,7.8,0,"#4b7c98"),a.sides(12,12,(c,l,f)=>{for(let h=0;h<t;h++){let d=7.9+h*e,u=Math.sin(h*.55+(o>0?1.6:0))*.8;c.box(f+1.2,.28,1.5+u,0,d,l+.1,s);for(let m=0;m<5;m++)c.pane((m-2)*f/5,d+1.65,l+.05,f/5-.16,2.5)}});for(let[c,l]of[[-6,6],[6,6],[6,-6]])a.box(.6,i-7,.6,c,7.8,l,s)});n.at(0,i+.8,-5,0,o=>{o.box(41,2.2,13.5,0,0,0,s).box(41.6,.3,14.1,0,2.2,0,"#c89a62").glow(41.2,.16,13.7,0,-.12,0).box(24,.5,4,-3,2.5,3.8,"#f3ead6").box(23,.06,3.2,-3,2.96,4,"#35bcd8").box(8,3.2,6,14,2.5,-2.4,"#2d4a5c").box(10,.4,8,14,5.7,-2,s).pane(14,4.1,.64,7,2.6),o.sides(41,13.5,(a,c,l)=>a.box(l,.9,.06,0,2.5,c-.1,"#a9d9e0"),"se");for(let a=0;a<6;a++)o.palm(-18+a*4.6,-2.8,.6,2.5);for(let a=0;a<7;a++)o.lounger(-13+a*3.2,.6,2.5);for(let a of[-11.4,-5,1.4])o.parasol(a,.2,"#2d4a5c",2.5)});for(let o of[27,47])n.box(12,3,5,0,o,-5,"#9cc7d8").box(12,.3,5.6,0,o-.3,-5,s).box(12,.3,5.6,0,o+3,-5,s).pane(0,o+1.5,-2.46,11.6,2.5);n.at(17.6,0,0,Y/2,o=>0),n.brand("QUILL",7,2.4,"#1c3140","#ffffff",11.5,i-2.2,2.5),n.slab([[-9,0],[9,0],[7,.5],[-7,.5]],8,0,4.4,9,s).glow(13,.08,6,0,4.32,9).cyl(.3,.3,4.3,-6,.15,11.5,s).cyl(.3,.3,4.3,6,.15,11.5,s);for(let o of[-1,1]){n.box(10,.3,5,o*14.5,.15,11,"#c5ccca").box(9.6,.05,4.6,o*14.5,.43,11,"#4fb4cc");for(let a=0;a<4;a++)n.cyl(.07,.12,1.4,o*(11.5+a*2),.45,11,"#d6f2f7",6);for(let a of[10.5,14.5,18.5])n.tree(o*a,14.9,.65,.15)}}function U2(n){Ee(n,"#dfe2df");let t="#ffffff",e="#b27a45";n.box(24,5,15,0,.15,-5,"#33424b");for(let s=0;s<8;s++)n.pane(-10.4+s*2.97,2.7,2.56,2.7,4.2);n.at(0,0,-5,Y/2,s=>{for(let r=0;r<5;r++)s.pane(-5.8+r*2.9,2.7,12.05,2.6,4.2)}),[[-2,-5,32,17,2],[3,-6.5,27,15,3],[-4,-5,25,16,2],[2,-6.5,26,14,3],[-2,-6,19,13,2]].reduce((s,[r,o,a,c,l],f)=>{let h=l*3.4+.9;return n.at(r,0,o,0,d=>{d.box(a,.5,c,0,s,0,t).box(a,.5,c,0,s+h-.5,0,t).box(.5,h,c,-a/2+.25,s,0,t).box(.5,h,c,a/2-.25,s,0,t).box(a-1,h-1,c-2.6,0,s+.5,0,f%2?e:"#d9dedd").glow(a-1,.1,.1,0,s+h-.62,c/2-.3);for(let u=0;u<l;u++){let m=Math.floor((a-1.4)/3.3),x=s+.5+u*3.4;u&&d.box(a-1,.25,c-.4,0,x,0,t);for(let[g,p]of[[0,1],[Y,1]])d.at(0,0,0,g,y=>{for(let b=0;b<m;b++){let _=(b-(m-1)/2)*3.3;y.pane(_,x+1.6,c/2-1.24,2.7,2.6).box(.12,3,1.1,_+1.65,x,c/2-.7,e)}y.box(a-1,.8,.05,0,x+.25,c/2-.15,"#a9d9e0")});d.sides(a,c,(g,p,y)=>{for(let b of[-y/4,y/4])g.box(3.2,2.2,.1,b,x+.6,p,e).pane(b,x+1.7,p+.07,2.9,1.9)},"ew")}for(let u=0;u<7;u++)d.bush(-a/2+1.4+u*.8,c/2-1.1,.5,s+h,ve(["#ffffff","#f0b429",""])).bush(a/2-1.2,c/2-1.6-u*.9,.5,s+h);f<4&&d.tree(a/2-1.8,c/2-2,.5,s+h)}),s+h},5.1);let i=5.1+12*3.4+4.5;n.box(8,3,7,-2,i,-7.5,"#33424b").box(11,.35,9,-2,i+3,-7,e).water(6,3,0,i,-2.4).brand("JUNIPER",5.4,1.7,"#33424b","#ffffff",-2,i+1.55,-3.95),n.box(9,.4,6,0,4,5.6,e).glow(8,.06,5,0,3.94,5.6).box(.3,3.9,.3,-4,.15,8,t).box(.3,3.9,.3,4,.15,8,t);for(let s=0;s<4;s++)n.box(6,.06,1.2,0,.15,9.5+s*1.6,"#ffffff");n.box(12,.3,4.6,-13,.15,11,"#b9c2c0").box(11.4,.05,4,-13,.43,11,"#4fb4cc").hedge(12,1,13,9,.15).hedge(12,1,13,11.2,.15).hedge(12,1,13,13.4,.15);for(let s of[-19,-7,6.6,19.6])n.tree(s,14.3,.8,.15);n.ball(1.1,-13,1.4,11,"#cfd6d8",2).ball(.7,-12.4,2.8,11,"#cfd6d8",2)}function D2(n){Ee(n,"#cfc8bb");let t="#e6d6b4",e="#fff6e0",i="#e0a83a",s="#23414a";n.box(38,1.2,25,0,.15,-3,s).box(37,10.5,24,0,.15,-3,t).box(37.8,.6,24.8,0,10.6,-3,i).box(37,.12,24,0,11.2,-3,"#a89d86");for(let o=0;o<7;o++)for(let a of[-1,1])n.box(1.7,.7,1.2,a*16.2,11.3,-12+o*3.2,"#4f9a4a");for(let o=0;o<9;o++)n.box(2.2,.7,1.1,-13+o*3.25,11.3,7.6,o%2?"#5fae52":"#4f9a4a");n.at(0,0,-3,0,o=>o.sides(37,24,(a,c,l)=>{let f=Math.floor(l/4);for(let h=0;h<f;h++){let d=(h-(f-1)/2)*4;a.pane(d,3.7,c+.07,2.6,4.4).box(2.9,.3,.3,d,6,c+.1,i).box(.16,4.4,.16,d,1.5,c+.05,i).pane(d,8.6,c+.07,2,2.2),a.box(.6,10.6,.5,d+2,.15,c+.1,e)}}));let r=(o,a,c,l)=>n.at(0,0,-4,0,f=>{let h=l*3.2+1.4;return f.box(o,h,a,0,c,0,t),f.sides(o,a,(d,u,m)=>{let x=Math.floor((m-1)/2.7),g=(m-1)/x;for(let p=0;p<=x;p++){let y=-m/2+.5+p*g;if(d.box(.55,h+1+(p%2?0:.7),.55,y,c,u+.15,e),p<x)for(let b=0;b<l;b++)d.box(g-.5,.9,.12,y+g/2,c+.3+b*3.2,u+.03,s).lite(y+g/2,c+1.4+b*3.2,u+.03,1.25,1.75,i)}d.glow(m-1,.14,.14,0,c+.1,u+.6)}),f.box(o+.3,.45,a+.3,0,c+h,0,i).box(o-.3,.1,a-.3,0,c+h+.45,0,"#a89d86"),h});r(28,18,11.2,9),r(21,14,41.4,7),r(14,10.5,65.2,4),n.at(0,79.9,-4,0,o=>{for(let a=0;a<5;a++){let c=11-a*2,l=8.6-a*1.5;(a%2?o.box(c,2.4,l,0,a*2.4,0,s):o.glow(c,2.4,l,0,a*2.4,0)).box(c+.4,.25,l+.4,0,a*2.4+2.2,0,i).glow(c+.5,.16,l+.5,0,a*2.4+2.05,0),o.sides(c,l,(f,h,d)=>{for(let u=0;u<3&&d>2;u++)f.add(new _n(.4,1.7,3),(u-1)*d/3.4,a*2.4+1.2,h+.02,i)})}o.cyl(.5,1.1,5,0,12,0,i,10).cyl(.12,.4,9,0,17,0,"#f3ead6",8).ball(.45,0,17.4,0,i,1).lamp(.35,0,26.2,0)});for(let[o,a,c]of[[42.8,11.6,5.8],[66.6,8.4,3.6]])for(let l of[-1,1])n.at(l*a,o-.6,c-2,0,f=>f.box(1.4,2.6,1.4,0,0,0,e).cone(.95,1.8,0,2.6,0,i,4));n.box(15,1.7,6,0,5.6,11.4,s).box(15.3,.3,6.3,0,5.4,11.4,i).box(15.3,.3,6.3,0,7.2,11.4,i).glow(14,.08,5,0,5.34,11.4);for(let o=0;o<17;o++)n.lamp(.15,-7.2+o*.9,5.8,14.55).lamp(.15,-7.2+o*.9,7.1,14.55);n.brand("THE ELLERY",12,1.1,s,"#ffdf95",0,6.45,14.47);for(let o=-3;o<=3;o++)n.box(.5,4.6-Math.abs(o)*.9,.4,o*.9,7.5,11,i);n.brand("ELLERY",2.3,15,"#8c2f3c","#ffdf95",20.1,20.4,7.2,.5).box(2.7,15.6,.4,20.1,12.6,6.95,i).box(1.6,.4,.4,18.7,14,6.9,s).box(1.6,.4,.4,18.7,26,6.9,s),n.box(4.4,.05,6.6,0,.16,12.6,"#8c2f3c");for(let o of[-17,-12,12,17])n.box(1.5,.8,1.5,o,.15,13,s).ball(.95,o,1.8,13,"#3f8a4d",2);n.at(-9,.15,14.6,0,o=>Ye(o,"#1c2328"));for(let o of[-5.5,5.5])n.flag(o,7.5,13.6,"#8c2f3c",3.4)}function N2(n){Ee(n,"#cfc8bb");let t="#9c4a38",e="#f3e6cd",i="#26343c",s=9,r=6+s*3.2,o=(l,f)=>{};n.box(28,r,20,-5,.15,-5,t).box(8,r,13,13,.15,-8.5,t).cyl(7,7,r,9,.15,-2,t,28),n.box(28.4,5.4,20.4,-5,.15,-5,e).box(8.2,5.4,13.2,13.1,.15,-8.5,e).cyl(7.2,7.2,5.4,9,.15,-2,e,28);let a=(l,f,h,d,u)=>n.at(l,0,f,h,m=>{for(let x=0;x<d;x++){let g=(x-(d-1)/2)*u;for(let p=0;p<s;p++)m.win(g,6.9+p*3.2,.03,1.4,1.9,{frame:e}),p%3===1&&m.box(2.3,.16,1.1,g,6.6+p*3.2,.5,"#2c363d").rail(2.2,g,6.7+p*3.2,1,"#2c363d")}});a(-6.5,5,0,7,3.4),a(17,-9.4,Y/2,4,3),a(-5,-15,Y,7,3.6),a(-19,-5,-Y/2,5,3.6),n.at(9,0,-2,0,l=>{for(let f of[.3,.79,1.27])l.at(0,0,0,f,h=>{for(let d=0;d<s;d++)h.win(0,6.9+d*3.2,7,1.7,1.9,{frame:e})})});let c=(l,f,h,d)=>n.box(28+h*2,f,20+h*2,-5,l,-5,d).box(8+h*2,f,13+h*2,13,l,-8.5,d).cyl(7+h,7+h,f,9,l,-2,d,28);c(5.6,.5,.5,e),c(r-3.5,.35,.35,e),c(r,.9,.9,e),c(r+.9,.5,.6,"#7d828a"),n.store(6,-14.5,.15,5.3,"#8c2f3c","#f3d58c",2.6).store(6,-7.4,.15,5.3,"#8c2f3c","#f3d58c",2.6).store(5,-.4,.15,5.3,"#8c2f3c","#f3d58c",2.6),n.at(17.2,0,-9,Y/2,l=>l.store(8,0,.15,.1,"#8c2f3c","#f3d58c",2.6)),n.at(9,0,-2,Y/4,l=>{l.arch(0,.3,7.24,2.6,2.5,"#d9a441").box(6,.5,4,0,4.6,8.6,i).box(6.2,.15,4.2,0,5.1,8.6,"#d9a441").glow(5,.06,3,0,4.55,8.6);for(let f=0;f<8;f++)l.lamp(.13,-2.6+f*.75,4.8,10.7);l.box(3,.05,5,0,.16,9.4,"#8c2f3c"),l.box(2.8,17.4,.5,0,11,7.9,i).brand("MARLOW",2.4,16.8,i,"#ffcf70",0,19.7,8.18);for(let f=0;f<14;f++)l.lamp(.13,-1.35,11.4+f*1.26,8.2).lamp(.13,1.35,11.4+f*1.26,8.2)}),n.at(-7,r+1.3,1.5,0,l=>{for(let f of[-7,-2.4,2.4,7])l.box(.2,3,.2,f,0,0,i).slab([[0,0],[.15,0],[2,3],[1.85,3]],.12,0,0,0,i).spin(f,0,-1);l.box(16,.2,.2,0,2.8,0,i).brand("THE MARLOW",16,3,"#8c2f3c","#ffdf95",0,4.6,.15,.3)}),n.cyl(2.2,2.2,3.6,-14,r+3.2,-9,"#a98560",16).cone(2.5,1.7,-14,r+6.8,-9,"#6f5a44").ac(0,r+1.4,-9).ac(-4,r+1.4,-10).box(6,3,4,12,r+1.4,-12,"#b7a68a");for(let l of[-1.4,1.4])for(let f of[-1.4,1.4])n.box(.25,2,.25,-14+l,r+1.3,-9+f,"#6f4428");for(let l of[-17,-11,-4])n.box(2,.12,2,l,.15,12.5,"#8a6a48").tree(l,12.5,.9,.2);n.table(-14,9,.15,"#8c2f3c").table(-9,9.2,.15,"#8c2f3c").parasol(-14,9,"#8c2f3c",.15),n.box(2,.12,2,18.5,.15,5,"#8a6a48").tree(18.5,5,.8,.2),n.at(6,.15,13.6,0,l=>{Ye(l,"#f0b51f"),l.box(.35,.25,.9,-.2,1.62,0,"#ffffff")})}function O2(n){Ee(n,"#eadcc0");let t="#f2c99a",e="#fff4e0",i="#c05f38",s=(r,o,a,c,l)=>n.at(r,0,o,0,f=>{let h=5+(l-1)*3.5;f.box(a,h,c,0,.15,0,t).box(a+.3,.4,c+.3,0,4.9,0,e).box(a+1.8,.3,c+1.8,0,h,0,e).hip(a+2,c+2,2.6,Math.abs(a-c)*.8+1,0,h+.3,0,i),f.sides(a,c,(d,u,m)=>{let x=Math.max(1,Math.floor(m/3.2));for(let g=0;g<x;g++){let p=(g-(x-1)/2)*3.2;d.arch(p,.5,u+.02,1.9,2.4,e);for(let y=1;y<l;y++)d.arch(p,2.4+y*3.5,u+.02,1.1,1.4,e).box(.45,1.8,.12,p-.95,2.4+y*3.5,u+.05,Xt).box(.45,1.8,.12,p+.95,2.4+y*3.5,u+.05,Xt),y===1&&d.box(2.2,.16,.9,p,5.6,u+.45,e).rail(2.1,p,5.75,u+.85,"#5c4632")}})});s(0,-10,38,9,5),s(-15.5,1.5,8,15,4),s(15.5,1.5,8,15,4),n.at(-9,0,-9,0,r=>{r.box(6,31,6,0,.15,0,t).box(6.8,.5,6.8,0,23,0,e).box(7,.6,7,0,30.6,0,e).hip(7.6,7.61,3.4,.2,0,31.2,0,i).finial(0,34.4,0,1.3),r.sides(6,6,(o,a)=>{for(let c of[-1.4,1.4])o.arch(c,24.4,a+.02,1.5,3,e);o.cyl(.01,.01,.01,0,20,a,e).add(new Re(1.3,1.3,.16,20).rotateX(Y/2),0,20.2,a+.05,e).box(.12,.9,.1,0,20.2,a+.16,"#3a2a22").box(.7,.12,.1,.3,20.15,a+.16,"#3a2a22")}),r.lamp(.5,0,28,0)}),n.at(6,0,-8,0,r=>{r.box(9,21.6,9,0,.15,0,t).box(9.8,.6,9.8,0,21.4,0,e).cyl(3.9,4.1,2,0,22,0,e,20).dome(4,0,24,0,"#2f8f96").finial(0,27.8,0,1.6);for(let o of[-2.6,0,2.6])r.arch(o,16.6,4.52,1.5,2.6,e)}),n.box(22,.4,3.4,0,5.2,-3.4,e).hip(23,4.4,1.2,18,0,5.6,-3.4,i);for(let r=0;r<7;r++)n.cyl(.28,.34,4.8,-10.5+r*3.5,.15,-1.9,e,10);n.brand("SANDPIPER",8,1,Xt,"#fff3cf",0,5.55,-.95,.1),n.water(10,6.4,0,.15,4.6).cyl(1.3,1.5,.5,0,.5,4.6,e,16).cyl(.2,.3,1.3,0,.9,4.6,e).cyl(.8,.2,.3,0,2.1,4.6,e,14).finial(0,2.4,4.6,.8);for(let r of[-1,1]){for(let o of[2,5,8])n.at(r*7.9,0,o,-r*Y/2,a=>a.lounger(0,0,.15));n.cypress(r*9.8,10.8,1.1,.15).cypress(r*19.4,11.8,1.2,.15).cypress(r*14.6,12.4,1,.15).palm(r*6,11.8,.9,.15);for(let o=0;o<5;o++)n.bush(r*(11+o*.9),11.5,.5,.15,ve(["#d6458b","#f0b429"]));n.box(1.4,2.6,1.4,r*3.4,.15,14.6,t).box(1.8,.3,1.8,r*3.4,2.75,14.6,e).lamp(.35,r*3.4,3.4,14.6).box(16.5,1.2,.5,r*12.4,.15,14.9,t).box(16.5,.2,.8,r*12.4,1.35,14.9,e)}}function F2(n){Ee(n,"#93b56a");let t="#8a5630",e="#5e3a22",i="#9a968c",s="#3d5a4c";n.box(12,.06,14,0,.15,9,"#c9bda4");let r=(c,l,f,h,d)=>n.at(h,0,d,0,u=>{u.box(c,3.8,l,0,.15,0,i).box(c-.3,f-3.8,l-.3,0,3.95,0,t),u.sides(c,l,(m,x,g)=>{for(let p=4.4;p<f;p+=.8)m.box(g,.16,.14,0,p,x-.06,e);for(let p=0;p<g*1.1;p++)m.ball(.42+ue()*.25,-g/2+ue()*g,.4+ue()*3,x-.12,ve(["#8b877d","#aaa69b","#7f7b72"]),0)},"se")}),o=c=>{let l=c*12.5;r(16,11,13.6,l,-6),n.at(l,0,-6,0,f=>{f.at(0,0,0,Y/2,h=>h.slab([[-7.2,0],[7.2,0],[0,6.6]],18.4,0,13.4,0,s)).at(0,0,0,Y/2,h=>h.slab([[-5.4,0],[5.4,0],[0,4.9]],16.2,0,13.4,c*.01,t));for(let h=0;h<4;h++)for(let d of[-5.4,-1.8,1.8,5.4])f.win(d,1.2+h*3.3,5.53,1.6,1.8,{frame:a,bar:1});for(let h=1;h<4;h++)f.box(15,.25,1.8,0,.4+h*3.3,6.3,e).rail(15,0,.65+h*3.3,7.1,a);for(let h of[-7.4,-3.6,0,3.6,7.4])f.cyl(.2,.24,13.4,h,.15,7.1,e,8);f.at(0,0,0,c*Y/2,h=>{for(let d=0;d<4;d++)for(let u of[-3,0,3])h.win(u,1.2+d*3.3,8.03,1.4,1.7,{frame:a});h.win(0,14.6,8.2,1.8,1.8,{frame:a})});for(let h of[-4.6,0,4.6])f.box(2.2,2.4,3.4,h,14.6,3.6,t).gable(3,4.4,1.5,h,17,3.6,s).win(h,15,5.32,1.3,1.5,{frame:a})})},a="#f0dcb4";o(-1),o(1),r(13,16,14,0,-4.5),n.at(0,0,-4.5,0,c=>{c.slab([[-9.4,0],[9.4,0],[0,13.6]],16.8,0,11.4,-.1,s).slab([[-7.6,0],[7.6,0],[0,11]],16.2,0,11.4,0,t);for(let l of[-4.2,-1.4,1.4,4.2]){c.pane(l,7.6,8.17,2.5,6.6);let f=9.6-Math.abs(l)*1.45;c.pane(l,11.4+f/2-.2,8.17,2.5,f-.6)}for(let l of[-5.6,-2.8,0,2.8,5.6])c.box(.4,7.4+(Math.abs(l)>5?3:11-Math.abs(l)*1.45),.4,l,4,8.25,e);c.box(12,.5,.5,0,11,8.3,e).at(0,0,8.6,0,l=>{l.slab([[-9.7,-.2],[-9.1,-.2],[0,13],[0,13.9]],.5,0,11.4,0,e).slab([[9.7,-.2],[9.1,-.2],[0,13],[0,13.9]].reverse(),.5,0,11.4,0,e).box(9,.5,.4,0,18,0,e).box(.5,6,.4,0,18,0,e)})});for(let[c,l,f]of[[-6.6,-11,27],[6.6,-11,27],[-19,-9,21],[19,-9,21]])n.box(2.8,f,2.2,c,.15,l,i).box(3.2,.5,2.6,c,f,l,"#7f7b72").cyl(.4,.5,.8,c,f+.5,l,e,8);n.slab([[-6,0],[6,0],[0,2.2]],6,0,4.4,7.6,s).slab([[-5,0],[5,0],[0,1.8]],5.8,0,4.4,7.85,t).box(11,.5,6,0,4,7.6,e);for(let c of[-5.2,5.2])n.box(1.3,2,1.3,c,.15,10,i).cyl(.35,.4,2,c,2.1,10,e,8).lamp(.3,c*.72,3.6,10);n.brand("NORTHLIGHT",8.4,1.1,e,"#ffdf95",0,4.35,10.85).door(-.6,.2,3.6,"#2f5d46").door(.6,.2,3.6,"#2f5d46");for(let[c,l,f]of[[-19.4,6,1.4],[-16,12,1.2],[19.2,5,1.5],[17,13,1.2],[-11.8,14,.8],[12,4.4,.8],[-19.6,13.4,.9]])n.pine(c,l,f,.15);n.cyl(1.4,1.6,.7,11,.15,10.5,i,12).lamp(.55,11,1.1,10.5);for(let c=0;c<5;c++){let l=c*1.257;n.at(11+3*Math.cos(l),.15,10.5+3*Math.sin(l),-l-Y/2,f=>f.box(1.2,.4,1,0,0,0,t).box(1.2,.9,.25,0,0,.5,t))}n.cyl(2,2.1,.8,-10,.15,8,t,16).cyl(1.7,1.7,.06,-10,.92,8,"#7ddbe8",16)}var di="#8a5630",De="#5e3a22",es="#9a968c",Nr="#3d5a4c",hi="#f0dcb4";function Ii(n,t,e,i,s,r,o={}){let a=1+r*3.2,c=o.rh??i*.42,l=o.eave??1.6,f=Math.max(1,Math.floor((i-1)/3.1));return n.at(t,0,e,o.ry??0,h=>{h.box(i+.3,3.9,s+.3,0,.15,0,es).box(i,a-3.9,s,0,4.05,0,di).gable(i,s,c,0,a+.15,0,di).slab([[-i/2-l,-l*c/i*2+.1],[0,c+.1],[i/2+l,-l*c/i*2+.1],[i/2+l,-l*c/i*2+.9],[0,c+1],[-i/2-l,-l*c/i*2+.9]],s+3.4,0,a+.15,0,Nr);for(let d of[s/2+1.75,-s/2-1.75])h.slab([[-i/2-l,-l*c/i*2-.1],[0,c-.1],[i/2+l,-l*c/i*2-.1],[i/2+l,-l*c/i*2+.5],[0,c+.6],[-i/2-l,-l*c/i*2+.5]],.3,0,a+.15,d,De);for(let[d,u,m]of[[0,i,s],[Y/2,s,i]])h.at(0,0,0,d,x=>{for(let g=4.6;g<a;g+=1.6)x.box(u,.16,.14,0,g,m/2+.04,De)});for(let d=0;d<r;d++){for(let u=0;u<f;u++)(d||!o.open)&&h.win((u-(f-1)/2)*3.1,1.3+d*3.2,s/2+(d?.03:.18),1.5,1.7,{frame:hi});if(d&&o.deck!==0){h.box(i-.6,.22,1.7,0,.4+d*3.2,s/2+.85,De).rail(i-.8,0,.62+d*3.2,s/2+1.6,hi);for(let u=0;u<f;u++)(u+d)%2&&h.box(1.8,.4,.35,(u-(f-1)/2)*3.1,1.2+d*3.2,s/2+1.75,"#c8402c")}h.at(0,0,0,Y/2,u=>{let m=Math.max(1,Math.floor((s-1)/3.2));for(let x=0;x<m;x++)u.win((x-(m-1)/2)*3.2,1.3+d*3.2,i/2+(d?.03:.18),1.4,1.6,{frame:hi})})}c>4&&h.win(0,a+c*.24,s/2+.03,1.7,1.8,{frame:hi})}),n}var pa=(n,t,e,i)=>n.box(2.2,i,1.8,t,.15,e,es).box(2.6,.4,2.2,t,i,e,"#7f7b72").cyl(.32,.4,.7,t,i+.4,e,De,8),sf=(n,t,e,i=6)=>{n.box(i*.55+.6,.12,.12,t,1.05,e,De);for(let s=0;s<i;s++)n.box(.16,2.1,.06,t+(s-(i-1)/2)*.55,.2,e+.1,["#d63d2a","#2c5d8f","#e9a820","#1d8f94"][s%4]);return n};function B2(n){Ee(n,"#93b56a"),n.box(41,.06,8.5,0,.15,11.2,ss).box(5,.07,4.6,-10,.15,5,"#c9bda4"),Ii(n,9.5,-6.5,12,20,2,{ry:Y/2,rh:4.6}),Ii(n,-10,-5.5,15,16,3,{rh:7}),pa(n,-15.2,-9,18.4),pa(n,16.4,-9.6,13),n.at(9.5,0,-.5,0,t=>{for(let e=0;e<5;e++){let i=-8+e*4;t.door(i-.9,.3,.2,"#2f5d46").win(i+.9,1.3,.2,1.4,1.6,{frame:hi}).win(i,4.5,.03,1.6,1.6,{frame:hi})}t.box(19.4,.22,1.7,0,3.6,.9,De).rail(19,0,3.8,1.65,hi);for(let e=0;e<6;e++)t.cyl(.14,.16,3.5,-9.4+e*3.76,.15,1.6,De,8)}),n.box(6,.4,3.4,-10,3.3,4.2,De).door(-10.6,.25,2.72,"#2f5d46").door(-9.4,.25,2.72,"#2f5d46");for(let t of[-12.7,-7.3])n.cyl(.2,.22,3.2,t,.15,5.6,De,8).lamp(.22,t,2.9,5.9);n.brand("SNOWDROP",7,1,De,"#ffdf95",-10,4.1,5.95);for(let t=0;t<7;t++)n.box(.12,.03,4,-2+t*3.3,.2,9.4,"#ffffff");n.at(1.4,.2,9.6,Y/2,t=>Ye(t,"#2c5d8f")).at(11.2,.2,9.6,Y/2,t=>Ye(t,Q)),sf(n,-16.6,4.2,5);for(let[t,e,i]of[[-19,8,1.2],[-18.8,13.4,1],[19.6,3.4,1.2],[-13.6,14.4,.7]])n.pine(t,e,i,.15)}function z2(n){Ee(n,"#93b56a"),n.box(15,.06,13,0,.15,9.4,"#c9bda4"),Ii(n,-13,-7,13,15,8,{rh:8,eave:1.3}),Ii(n,13,-7,13,15,8,{rh:8,eave:1.3}),Ii(n,0,-9,15,13,11,{rh:12,eave:1.8}),n.at(0,0,0,0,t=>{t.box(14,9.5,9,0,.15,-1.2,es).gable(14,9,8.6,0,9.5+.15,-1.2,di).slab([[-14/2-1.8,-2.2],[0,8.7],[14/2+1.8,-2.2],[14/2+1.8,-1.3],[0,9.7],[-14/2-1.8,-1.3]],12,0,9.5+.15,-.4,Nr);for(let r of[-4.8,-1.6,1.6,4.8]){let o=7.4-Math.abs(r)*1.25;t.pane(r,7,3.4,2.8,4.6).pane(r,9.5+.3+o/2,3.4,2.8,o)}for(let r of[-6.6,-3.2,0,3.2,6.6])t.box(.45,9.5+7.6-Math.abs(r)*1.2,.5,r,.15,3.4+.1,De);t.box(14,.5,.6,0,9.5,3.4+.1,De).box(14,.4,.5,0,4.4,3.4+.1,De).slab([[-14/2-1.9,-2.5],[0,8.4],[14/2+1.9,-2.5],[14/2+1.9,-1.7],[0,9.3],[-14/2-1.9,-1.7]],.4,0,9.5+.15,5.6,De)}),n.at(17.4,0,1.6,0,t=>{t.cyl(3.4,3.7,33,0,.15,0,es,18).cyl(3.9,3.9,3.4,0,31,0,di,18).cyl(4.2,4.2,.3,0,31,0,De,18).cone(5.2,8.6,0,34.4,0,Nr,18).finial(0,42.8,0,1.4);for(let e of[0,Y/4,Y/2])t.at(0,0,0,e,i=>{for(let s=0;s<8;s++)i.win(0,2.4+s*3.5,3.62-s*.035,1.2,1.7,{frame:hi});i.pane(0,32.7,3.96,2.2,2.2)})});for(let[t,e,i]of[[-18.4,-10,33],[-5.6,-13.4,47],[5.6,-13.4,47]])pa(n,t,e,i);n.box(10,.5,5,0,4.5,6.4,De).slab([[-6.4,-.3],[0,2.6],[6.4,-.3],[6.4,.3],[0,3.2],[-6.4,.3]],5.4,0,5.1,6.5,Nr);for(let t of[-4.7,4.7])n.box(1.4,2.2,1.4,t,.15,8.4,es).cyl(.36,.42,2.3,t,2.3,8.4,De,10).lamp(.32,t*.7,4,8.6);n.brand("NORTHLIGHT",9,1.2,De,"#ffdf95",0,4.7,9.1).door(-.65,.2,3.7,"#2f5d46").door(.65,.2,3.7,"#2f5d46"),n.water(8.5,4.4,-13.4,.15,7.4).cyl(1.7,1.9,.8,-6.4-1.5,.15,12.6,di,16).cyl(1.4,1.4,.06,-7.9,.92,12.6,"#7ddbe8",16);for(let t=0;t<3;t++)n.lounger(-16+t*2.6,11.6,.15);sf(n,8.6,9.6,8),n.cyl(1.3,1.5,.7,12.6,.15,11.6,es,12).lamp(.5,12.6,1.1,11.6);for(let[t,e,i]of[[-19.6,13,1.5],[-19.4,4.4,1.1],[19.4,9.4,1.5],[17.4,14,1.1],[-11.6,14.4,.8]])n.pine(t,e,i,.15)}function V2(n){_e(n,34,30,"#93b56a"),Ii(n,-1,-4,15,14,3,{rh:7.4,eave:2.2}),Ii(n,10.4,-5.4,9,10,1,{rh:3.6,deck:0}),pa(n,5.4,-7,18.4),n.box(5,.06,8,-1,.15,9.6,"#c9bda4").door(-1,.25,3.3,"#2f5d46").box(13,.4,7,-1,.15,7,"#b48a5e").cyl(1.6,1.8,.9,-5.4,.5,7.6,di,16).cyl(1.3,1.3,.06,-5.4,1.36,7.6,"#7ddbe8",16),sf(n,3.6,9,4);for(let[t,e,i]of[[-14,6,1.3],[-13,-9,1.6],[15,7,1.1],[13.6,11.6,.8]])n.pine(t,e,i,.15)}function G2(n){_e(n,26,26,kn),Ii(n,0,-4,15,14,2,{rh:6.4,deck:0}),n.at(0,0,4.6,0,t=>{t.box(5.6,19,5.6,0,.15,0,"#efe6d3").box(6,1,6,0,.15,0,es).box(6.2,.4,6.2,0,13,0,De).box(6.2,.4,6.2,0,19,0,De).taper(8,8,9.6,.2,.2,0,19.4,0,Nr).finial(0,28.6,0,1.5),t.sides(5.6,5.6,(e,i)=>e.add(new Re(1.9,1.9,.16,24).rotateX(Y/2),0,16.2,i+.06,De).add(new Re(1.6,1.6,.16,24).rotateX(Y/2),0,16.2,i+.12,"#fffaf0").box(.16,1.2,.1,0,16.2,i+.22,"#2c363d").box(.85,.16,.1,.38,16.12,i+.22,"#2c363d").win(0,8.6,i+.03,1.2,2.4,{frame:hi}),"se"),t.arch(0,.3,2.83,2,2.4,"#2f5d46")})}function H2(n){Ee(n,Xn);let t="#d8cbb0",e="#f7efdd",i="#57616b",s="#e6dcc4";n.box(12,.06,17,3,.15,7.4,s).cyl(6.5,6.5,.06,3,.15,7,s,26);let r=(o,a,c,l,f,h,d=0)=>n.at(o,0,a,d,u=>{u.box(c,f,l,0,.15,0,t).box(c+.2,.9,l+.2,0,.15,0,"#b8ab8e").gable(c+.02,l+.02,h,0,f+.14,0,t),u.slab([[-c/2-.9,-.8],[-c/2-.5,-1],[0,h-.1],[c/2+.5,-1],[c/2+.9,-.8],[0,h+.5]],l+1.2,0,f+.3,0,i),u.sides(c,l,(m,x,g,p)=>{let y=Math.floor(g/3);for(let b=0;b<y;b++)for(let _=0;_<Math.floor(f/3.1);_++)m.win((b-(y-1)/2)*3,1.2+_*3.1,x+.02,1.5,1.4,{frame:e});"sn".includes(p)&&m.arch(0,f+.8,x+.02,1.1,1,e)})});r(-2,-8,11,24,6.4,5,Y/2),r(-13,1,9,15,6.4,4.4),r(14.5,-5,8,11,6.4,4),r(3,-1.6,6,4.4,6.4,3.4),n.arch(3,.3,.68,2,2.2,"#2f5d46").lamp(.24,1.2,3,.9).lamp(.24,4.8,3,.9);for(let[o,a]of[[-13,-9],[-4,-10],[6,-10],[16.5,-8]])n.box(1.7,6,1.4,o,8,a,"#b8ab8e").cyl(.25,.3,.8,o,14,a,"#c98a5e",8);for(let o=0;o<34;o++)n.ball(.25+ue()*.25,.2+ue()*.9+o%2*4.9,1+ue()*4.6,.8,o%3?"#4f9a4a":"#e4586a",0);n.box(17,1.3,.7,-12.4,.15,14.6,t).box(9,1.3,.7,16.4,.15,14.6,t).box(17,.2,1,-12.4,1.45,14.6,e).box(9,.2,1,16.4,1.45,14.6,e);for(let o of[-3.4,11.4])n.box(1.4,2.8,1.4,o,.15,14.6,t).box(1.8,.3,1.8,o,2.95,14.6,e).ball(.5,o,3.7,14.6,e,1);n.brand("LANTERN HOUSE",4.4,.9,"#2f4a3c","#f3d58c",-8.4,1,14.98).cyl(1.6,1.8,.6,3,.2,7,e,18).ball(1.1,3,1.5,7,"#e4586a",1);for(let o=0;o<7;o++)n.bush(-18+o*1.6,11.6,.55,.15,ve(["#e4586a","#ffffff","#a86bc8"]));n.tree(18.5,6.5,1.2,.15).tree(-19.2,-11,1.1,.15).topiary(-1,3,.8,.15).topiary(7,3,.8,.15),n.at(9,.2,10,-Y/2,o=>Ye(o,"#1f3a34"))}function W2(n){Ee(n,"#dfe2df");let t="#33424b",e="#ffffff",i="#b27a45";n.box(42,.05,9,0,.15,3,ss);for(let s=0;s<6;s++)n.at(-16.6+s*6.65,0,-9,0,r=>{let o=s%2;r.box(6.2,.5,11,0,.15,0,t).box(6.2,3.7,9.6,0,.65,-.4,o?i:t).box(6.5,.45,11.4,0,4.3,0,e).pane(-.7,2.4,4.44,3.6,3.1).box(1.1,3,.14,2.1,.75,4.42,Q).box(.3,4,11,-3.1,.4,0,e).lamp(.12,1.2,3.6,4.6),r.at(0,0,0,Y,a=>a.win(0,2,5.24,3,1.2,{frame:t})),o?r.box(6.4,3.4,8,0,5,-1,e).pane(0,6.7,3.03,5.4,2.6).box(6.8,.3,8.8,0,8.4,-1,t).box(5.8,.7,.06,0,5,4.6,"#a9d9e0").at(0,0,0,Y,a=>a.win(0,6,5.04,3,1.4,{frame:t})):r.box(5.4,.15,9,0,4.75,0,"#8cc66b").bush(-1.4,3,.5,4.8,"#ffffff").bush(1.2,1.6,.5,4.8)});for(let s=0;s<7;s++)n.box(.12,.03,4.4,-19.9+s*6.65,.2,.6,e);n.at(-13.6,.2,.4,Y/2,s=>Ye(s,"#ffffff")).at(6.4,.2,.4,Y/2,s=>Ye(s,"#2c5d8f")),n.water(16,3.6,-9,.15,11.6).box(18,.1,1.6,-9,.15,14.6,i);for(let s=0;s<5;s++)n.lounger(-15+s*2.8,14.4,.2);n.box(9,4.2,7,14,.15,11,t).box(10.4,.5,8.4,14,4.35,11,e).pane(14,2.3,14.53,8,3.6).at(14,0,11,Y/2,s=>s.pane(0,2.3,4.53,6,3.6)),n.box(1.2,12,.7,6.4,.15,13,Q).brand("BLUEBIRD",1.9,8.6,t,e,6.4,7.2,13.4);for(let s of[2.4,4])n.tree(s,11.8,.6,.15);n.hedge(1,6,20.2,10,.15)}function X2(n){Ee(n,"#cfc8bb");let t="#8f4a3a",e="#f3e6cd",i="#26343c";n.at(-6,0,-4,0,s=>{s.box(24,17.6,17,0,.15,0,t).box(24.2,4,17.2,0,.15,0,e).box(24.4,.4,17.4,0,4.2,0,i).roof(24,17,17.6,e),s.grid(24,17,4.6,4,3.2,{gap:3.7,ww:1.6,wh:2,sill:.7,frame:e});for(let r=0;r<12;r++)s.box(.9,.7,.4,-11.5+r*2.09,17.1,8.7,e);s.store(8,-6.4,.15,8.65,i,"#f3d58c").store(6.4,7.4,.15,8.65,i,"#f3d58c").door(-.4,.4,8.66,Q).door(.9,.4,8.66,Q).box(4.4,.35,2.4,.2,3.5,9.8,Q).glow(4,.06,2,.2,3.44,9.8).box(4,.25,1.4,.2,.15,9.4,"#b9b1a3"),s.at(12,0,0,Y/2,r=>{for(let o=0;o<4;o++){let a=4.5+o*3.2;r.box(8,.12,1.5,0,a,.9,i).rail(8,0,a+.1,1.6,i),o<3&&r.slab([[o%2?3:-3,0],[o%2?3.5:-2.5,0],[o%2?-2.5:3.5,3.2],[o%2?-3:3,3.2]].sort(()=>0),.6,0,a,.9,i)}}),s.box(.5,9,1.7,-12.3,6.4,9.6,i).sign("ROOMS",1.7,8.4,i,"#ff8a6b",-12.2,10.9,10.5),s.cyl(1.8,1.8,3,7,19.6,-4,"#a98560",14).cone(2.1,1.4,7,22.6,-4,"#6f5a44",14);for(let r of[-1.1,1.1])for(let o of[-1.1,1.1])s.box(.2,1.6,.2,7+r,18.1,-4+o,"#6f4428");s.ac(-6,18.1,-3).ac(-2.5,18.1,-3).brand("THE PORTER",10,1.4,e,i,0,16.4,8.75)}),n.box(12.6,.1,17,14,.15,-4,"#a98560").table(11.5,1,.25,Q).table(16,1.6,.25,Q).table(12.4,-4,.25,Q).table(17,-4.4,.25,Q).parasol(11.5,1,Q,.25).parasol(17,-4.4,Q,.25).box(12.6,2.6,.4,14,.15,-12.4,t).hedge(12.4,.7,14,4.6,.15);for(let s=0;s<3;s++)for(let r=0;r<9;r++)n.lamp(.11,8.4+r*1.42,4-.5*Math.sin(r/8*Y),-9+s*5.4);for(let s of[-9,-3.6,1.8])n.cyl(.07,.07,4,19.9,.15,s,i,6);for(let s of[-17,-9.5,9,17])n.box(1.8,.1,1.8,s,.15,12,"#8a6a48").tree(s,12,.8,.2);n.at(0,.15,13.6,0,s=>{Ye(s,"#f0b51f"),s.box(.35,.25,.9,-.2,1.62,0,"#ffffff")})}function k2(n){Ee(n,"#f0dfb6");let t="#c9a04f",e="#fff6e3",i="#8a5f38";n.box(42,.3,7,0,.15,12.6,"#f6e8c6").box(34,.18,2,-2,.15,-1.4,"#b78a58").box(2,.18,13,-2,.15,5,"#b78a58");let s=(r,o,a,c=0)=>n.at(r,0,o,c,l=>{for(let f of[-2.8,2.8])for(let h of[-2.4,3.6])l.cyl(.16,.16,1,f,.15,h,i,6);l.box(7,.25,8,0,1,.4,"#b78a58").box(5.8,3,5,0,1.25,-.6,e).box(5.85,.5,5.05,0,1.25,-.6,a).win(-1.4,2.2,1.92,1.5,1.4,{frame:a}).door(1.3,1.25,1.95,a).rail(3.6,-1.6,1.25,4.3,"#ffffff").box(1.6,.5,.9,2.2,.15,4.9,"#b78a58").box(1.6,.3,.9,2.2,.65,4.6,"#b78a58");for(let f of[-3.1,3.1])l.cyl(.12,.12,3,f,1.25,4.1,i,6);l.hip(9,10.4,3.4,2,0,4.2,.4,t).box(1.2,.3,2.6,0,7.5,.4,"#a9823a").lamp(.18,0,3.8,3.6),l.at(0,0,-.6,Y/2,f=>f.win(0,2.2,2.92,1.6,1.4,{frame:a})).at(0,0,-.6,-Y/2,f=>f.win(0,2.2,2.92,1.6,1.4,{frame:a}))});[[-16,Xt],[-6.6,Q],[2.8,Kt],[12.2,"#2c5d8f"]].forEach(([r,o])=>s(r,-9,o)),s(-15,5,Q,Y/2),n.at(14,0,4,0,r=>{r.cyl(3.4,3.4,1.1,0,.15,0,i,16).cyl(3.7,3.7,.14,0,1.25,0,"#f3ead6",16);for(let o=0;o<6;o++)r.cyl(.13,.13,3.6,3.2*Math.cos(o*Y/3),.15,3.2*Math.sin(o*Y/3),i,6).cyl(.3,.3,.1,4.6*Math.cos(o*Y/3),.95,4.6*Math.sin(o*Y/3),Q).cyl(.05,.14,.8,4.6*Math.cos(o*Y/3),.15,4.6*Math.sin(o*Y/3),i,6);r.cone(5.2,3,0,3.6,0,t,14).lamp(.24,0,3.4,0)}),n.water(9,5,4.4,.15,5);for(let r of[2,4.4,6.8])n.lounger(r,9.6,.3);n.parasol(3.2,10.4,Xt,.4).parasol(-8,13,Q,.4).parasol(9,13.4,Kt,.4);for(let r of[-10,-7,8,11])n.lounger(r,12.8,.45);[[Q,-.2],[Xt,0],[Kt,.2]].forEach(([r,o],a)=>{let c=new li(1,2);c.scale(.36,1.6,.09),c.rotateZ(o),n.add(c,-3.8+a*.9,1.9,10.4,r)}),n.box(.25,4,.25,-19.6,.15,13.6,i).box(.25,4,.25,-14.6,.15,13.6,i).box(5.6,1.5,.25,-17.1,2.9,13.6,i).brand("GULL HOUSE",5.2,1.2,Xt,"#fff3cf",-17.1,3.65,13.76);for(let[r,o,a]of[[19.4,-3,1.1],[19.4,10.6,.95],[-19.6,-2.6,1],[-7.6,7.6,.85],[17.6,-13.5,.9]])n.palm(r,o,a,.15)}function Y2(n){_e(n),n.box(13,11.4,10,0,.15,-1.6,"#c9805c").box(13.2,.4,10.2,0,4,-1.6,"#f3ead6"),n.at(0,0,-1.6,0,t=>{t.roof(13,10,11.5,"#f3ead6").ac(-3,12,-2).grid(13,10,4.3,2,3.4,{gap:3,ww:1.6,wh:1.9,on:"snew"})}),n.store(8,-2,.15,3.45,"#2f5d46").door(4.6,.15,3.46,Q).box(2,.2,1,4.6,2.9,3.9,Q).lamp(.14,5.7,2.6,3.7).sign(Wn,2.2,.5,ke,"#ffffff",4.6,3.5,3.52).sign("TAILOR",3.6,.7,"#2f5d46","#ffffff",-2,4.65,3.6);for(let t=0;t<4;t++)n.bush(-4+t*1,3.75,.28,7.9,"#e4586a");n.box(4.4,.4,.5,-2.5,7.6,3.8,"#6f4428").tree(-7.2,5,.7,.15).tree(7.2,5,.65,.15)}function Z2(n){_e(n,22,18),n.box(18,9*3.3+5,13,0,.15,-1.5,"#cfc3ae").box(18+.3,4.6,13+.3,0,.15,-1.5,"#4c4f55"),n.at(0,0,-1.5,0,s=>{s.sides(18,13,(r,o,a)=>{let c=Math.floor(a/2.9);for(let l=0;l<9;l++){let f=l===5,h=5.2+l*3.3;for(let d=0;d<c;d++)r.lite((d-(c-1)/2)*2.9,h+.8,o+.03,2.1,1.9,f?Q:"#f7f3ea");r.box(a+.2,.3,.3,0,h-.1,o,f||l===6?Q:"#b5a88f"),f&&r.glow(a,.1,.12,0,h+3.05,o+.14)}for(let l=0;l<c;l++)r.pane((l-(c-1)/2)*2.9,2.5,o+.19,2.4,3.6)}),s.roof(18,13,9*3.3+5.1,"#b5a88f").ac(-4,9*3.3+5.6,-2).ac(-1,9*3.3+5.6,-2).box(4.4,2.6,4,5,9*3.3+5.5,-1.6,"#b5a88f")}),n.box(6,.4,3,0,3.8,6.4,"#4c4f55").glow(5,.06,2,0,3.74,6.4).sign(Wn,2.4,.7,Q,"#ffffff",5.4,2,5.38).box(2.7,.95,.1,5.4,1.52,5.27,"#ffffff");for(let s of[-9,9])n.box(1.8,.6,1.8,s,.15,7.2,"#c9c1b0").tree(s,7.2,.7,.6)}function mu(n,t){Ee(n,"#d3d6d4");let e=24,i=3.2,s=e*i+8,r="#f1f4f4",o=t?"#315f7d":"#55707f";n.box(36,6.4,20,0,.15,-4,"#dfe3e2");for(let a=0;a<11;a++)n.pane(-15.8+a*3.16,3.3,6.06,2.8,5.4);n.at(18,0,-4,Y/2,a=>{for(let c=0;c<6;c++)a.pane(-7.8+c*3.12,3.3,.06,2.8,5.4)}),n.box(37,.6,21,0,6.5,-4,r).box(35.4,.1,19.4,0,7.1,-4,"#8cc66b"),n.at(0,0,-5,0,a=>{let c=(l,f,h,d,u)=>a.at(u,0,0,0,m=>{m.box(l,d*i,f,0,h,0,o),m.sides(l,f,(x,g,p)=>{let y=Math.round(p/2.4);for(let b=0;b<=y;b++)x.box(.22,d*i+.4,.5,-p/2+b*p/y,h,g+.1,r);for(let b=0;b<d;b++){x.box(p,.5,.16,0,h+b*i,g,"#24475f");for(let _=0;_<y;_++)x.pane((_+.5)*p/y-p/2,h+b*i+1.85,g+.05,p/y-.3,2.4)}}),m.box(l+.8,.5,f+.8,0,h+d*i,0,r).box(l,.1,f,0,h+d*i+.5,0,"#8d989b")});c(17,13,7.1,e,4),c(10,11,7.1,e-7,-9.4),a.at(4,s-.3,0,0,l=>{l.box(8,3,6,0,0,-1.5,"#c3ccce").ac(-6,0,-2).ac(-6,0,1),t&&(l.box(18.6,5.4,.5,0,.6,6.4,Q).box(18.6,.3,.8,0,6,6.4,r).box(18.6,.3,.8,0,.4,6.4,r).sign(Wn,18,4.8,Q,"#ffffff",0,3.3,6.68).at(8.9,0,0,Y/2,f=>f.box(13.6,5.4,.5,0,.6,.4,Q).box(13.6,.3,.8,0,6,.4,r).box(13.6,.3,.8,0,.4,.4,r).sign(Wn,13,4.6,Q,"#ffffff",0,3.3,.68)),l.glow(18.8,.16,.3,0,6.32,6.4).cyl(.12,.3,9,0,3,-1.5,r,8).lamp(.3,0,12.2,-1.5))})}),n.box(10,.5,6,0,4.6,8.4,t?Q:"#5d6a70").glow(9,.06,5,0,4.54,8.4);for(let a of[-4.4,4.4])n.cyl(.25,.25,4.5,a,.15,10.8,r);if(t){n.cyl(3.4,3.6,.7,-13,.15,11,"#e9ecea",24).cyl(3,3,.06,-13,.8,11,"#4fb4cc",24).add(new nn(1.7,.4,8,22),-13,3,11,Q);for(let a of[8.5,11,13.5])n.flag(a,.15,12.4,a===11?Q:"#ffffff",6.5)}else n.box(4.6,1.5,.5,9.6,.15,9.6,"#ffffff").sign(Wn,3,.6,Q,"#ffffff",9.6,.8,9.87);for(let a of[-19,-6.8,6.8,19])n.tree(a,13.6,.75,.15);n.hedge(6,.8,17,8.6,.15).hedge(6,.8,-17.4,7.2,.15)}var rf=(n,t,e,i,s,r,o,a)=>{for(let c=0;c<t;c++){let l=i-e/2+c*e/(t-1);n.cyl(.5,.58,r,l,o,s,a,14).box(1.4,.4,1.4,l,o+r,s,a).box(1.4,.3,1.4,l,o,s,a)}},of=(n,t,e,i,s,r)=>{for(let o=0;o<s;o++)n.box(t+o*.5,.3*(s-o),.7,e,.15,i+o*.65,r)};function J2(n){Ee(n);let t="#e6e0d2",e="#faf6ec",i="#d9a441";n.at(0,0,-4,0,s=>{s.box(30,13,18,0,.15,0,t).box(30.4,2,18.4,0,.15,0,"#bdb5a2").box(31,.8,19,0,13,0,e).box(30,2.4,18,0,13.8,0,t).box(30.6,.4,18.6,0,16.2,0,e).box(29.6,.1,17.6,0,16.55,0,"#9aa09e"),s.sides(30,18,(r,o,a,c)=>{if(c==="s")return;let l=Math.floor(a/4.4);for(let f=0;f<l;f++)r.arch((f-(l-1)/2)*4.4,3,o+.03,2.2,5.4,e)}),s.cyl(5,5.4,2.4,0,16.6,0,e,24).dome(5,0,19,0,"#6d9a92").finial(0,23.8,0,1.4)}),n.box(24,1.5,6,0,.15,6.4,e),of(n,20,0,9.7,5,"#d8d1c0"),rf(n,6,20,0,7.8,9.6,1.65,e),n.box(23.4,1.7,6,0,11.7,6.4,e).slab([[-12.4,0],[12.4,0],[0,4.4]],6.4,0,13.4,6.4,e).cyl(.01,.01,.01,0,14,9,e).add(new Re(1.3,1.3,.3,22).rotateX(Y/2),0,14.9,9.6,i),n.sign("HARBOR BANK",13,1.2,"#e6e0d2","#4a4030",0,12.55,9.43),n.box(4,6,.3,0,1.6,5.1,"#7a5a2a").box(3.4,5.4,.34,0,1.6,5.12,i).box(.12,5.4,.4,0,1.6,5.14,"#7a5a2a");for(let s of[-6,6])n.arch(s,3,5.05,2.4,5,e);for(let s of[-15,15])n.cyl(.12,.2,3.4,s,.15,11,"#2c363d",8).lamp(.36,s,3.9,11).tree(s*1.2,12.6,.9,.15).hedge(5,.8,s*1.05,8.4,.15)}function $2(n){Ee(n,Xn);let t="#efe7d6",e="#ffffff",i="#5f8f86",s="#e0a83a";n.box(12,.06,9,0,.15,11.4,kn);let r=(o,a,c,l,f)=>n.at(o,0,a,0,h=>{h.box(c,f,l,0,.15,0,t).box(c+.3,1.6,l+.3,0,.15,0,"#cfc5ae").box(c+.9,.6,l+.9,0,f,0,e).grid(c,l,1.4,3,3.7,{gap:3,ww:1.4,wh:2.2,sill:.6,frame:e}).hip(c+.9,l+.9,3.4,c*.55,0,f+.6,0,i)});r(-13,-6,15,12,13),r(13,-6,15,12,13),n.at(0,0,-5,0,o=>{o.box(15,16,15,0,.15,0,t).box(16,.7,16,0,16,0,e).box(9,18,9,0,16.7,-1,t).box(10,.6,10,0,34.7,-1,e).box(9.6,.4,9.6,0,26,-1,e),o.at(0,0,-1,0,a=>a.sides(9,9,(c,l)=>{c.add(new Re(2.7,2.7,.3,28).rotateX(Y/2),0,30.4,l+.1,s).pane(0,30.4,l+.3,.01,.01);let f=new Ji(2.35,26).toNonIndexed();f.deleteAttribute("uv"),f.translate(0,30.4,l+.28),f.applyMatrix4(c.m),c.l.push(f),c.box(.22,1.9,.1,0,30.4,l+.32,"#2a2422").box(1.4,.22,.1,.6,30.3,l+.32,"#2a2422");for(let h of[-2.4,0,2.4])c.arch(h,18.2,l+.03,1.3,4.4,e)})),o.cyl(3.6,4,3.4,0,35.3,-1,e,16);for(let a=0;a<8;a++)o.at(0,0,-1,a*Y/4,c=>c.pane(0,37,4.02,1,2.2));o.dome(4,0,38.7,-1,i).flag(0,42.6,-1,Q,5)}),n.box(16,1.6,4,0,.15,4,e),of(n,13,0,6.3,5,"#ddd5c4"),rf(n,6,13.6,0,5,9.4,1.75,e),n.box(16,1.5,4.4,0,11.5,3.9,e).slab([[-8.6,0],[8.6,0],[0,3.2]],4.6,0,13,3.9,e),n.sign("CITY HALL",8,1,t,"#4a4030",0,12.25,6.13);for(let o of[-4,0,4])n.arch(o,1.8,2.54,2,4,"#7a5a2a");for(let o of[-1,1]){n.flag(o*8,.15,11,o>0?"#2c5d8f":Q,8).hedge(9,.8,o*13.5,4.2,.15).tree(o*18.6,7,1.1,.15).tree(o*13,12,1,.15);for(let a=0;a<6;a++)n.bush(o*(8.6+a*1.1),6.4,.45,.15,ve(["#e4586a","#f0b429","#ffffff"]))}}function q2(n){Ee(n);let t="#7f3444",e="#f7ecd6",i="#d9a441";n.at(0,0,-4,0,s=>{s.box(30,12.4,18,0,.15,0,t).box(30.3,1.4,18.3,0,.15,0,e).box(31,.8,19,0,12.4,0,e).box(30.4,.4,18.4,0,7,0,e).box(29,.3,17,0,13.2,0,"#8d8f90"),s.at(0,13.4,0,Y/2,r=>{r.slab([[-4,0],[4,0],[4,1.2],[0,3.8],[-4,1.2]],22,0,0,0,"#dfe8ea")});for(let r=0;r<9;r++)for(let o of[-1,1])s.at(-9.8+r*2.45,0,0,0,a=>a.box(.16,1.2,8.2,0,13.5,0,e));s.sides(30,18,(r,o,a,c)=>{let l=Math.floor(a/4.2);for(let f=0;f<l;f++){let h=(f-(l-1)/2)*4.2;(c!=="s"||Math.abs(h)>3)&&r.arch(h,1.8,o+.03,2.3,3,e),r.win(h,8,o+.03,1.9,2.7,{frame:e})}})});for(let s of[-2.9,2.9])n.cyl(.45,.5,6.4,s,.5,6.4,e,14);n.box(8.4,.5,4,0,.15,6.6,e).box(8,1,3.4,0,6.9,6.2,e).slab([[-4.4,0],[4.4,0],[0,2]],3.6,0,7.9,6.2,e).arch(0,.7,5.04,2.6,3.6,i).lamp(.3,0,6,6.4),n.sign("AUCTION HOUSE",13,1.3,"#3c1a24","#f3d58c",0,12,5.16);for(let s of[-9.4,9.4])n.box(1.9,6.4,.12,s,5.4,5.3,i).box(1.6,6,.16,s,5.6,5.32,"#3c1a24").box(.9,.4,.2,s,9,5.36,i).box(.22,1.3,.2,s,7.6,5.36,i);n.box(3.4,.05,7,0,.16,11.6,"#8c2f3c");for(let s of[-2.4,2.4])for(let r of[9.6,12,14.4])n.cyl(.07,.16,1.1,s,.15,r,i,8).ball(.13,s,1.3,r,i,0);n.topiary(-6,7,1.1,.15).topiary(6,7,1.1,.15),n.at(12,.15,12,0,s=>Ye(s,"#1c2328"));for(let s of[-18,18])n.tree(s,11,.9,.15);n.at(-10,.15,11,0,s=>s.box(2.4,.1,1.6,0,.4,0,Tu).box(.1,2.2,1.7,-1,.5,0,i).box(1.7,.1,1.3,.2,.5,0,"#ffffff"))}var Tu="#6f4428";function K2(n){Ee(n,Xn);let t="#d9c7a3",e="#fbf5e6",i="#7a4a3a";n.box(8,.06,9,0,.15,11.4,kn),n.at(0,0,-5,0,s=>{for(let r of[-1,1])s.at(r*12,0,0,0,o=>{o.box(14,10,14,0,.15,0,t).box(14.3,1.2,14.3,0,.15,0,"#b9a57e").box(14.8,.5,14.8,0,10,0,e).hip(14.8,14.81,3.6,5,0,10.5,0,i),o.sides(14,14,(a,c)=>{for(let l of[-4.4,0,4.4])a.arch(l,2,c+.03,2.6,5.2,e)})});s.box(12,14,16,0,.15,0,t).box(12.8,.7,16.8,0,14,0,e).cyl(5,5.2,3,0,14.7,0,e,24);for(let r=0;r<12;r++)s.at(0,0,0,r*Y/6,o=>o.pane(0,16.2,5.28,1.2,2));s.dome(5.1,0,17.7,0,"#6d9a92").finial(0,22.6,0,1.2).arch(0,1.6,8.05,3,4.4,"#7a5a2a").arch(-4,1.6,8.05,1.5,4,e).arch(4,1.6,8.05,1.5,4,e)}),n.box(12,1.2,3,0,.15,4.4,e),of(n,10,0,6.1,4,"#e2d6bd"),rf(n,4,9.6,0,5,7.6,1.35,e),n.box(12,1.3,3.4,0,9.3,4.4,e).slab([[-6.4,0],[6.4,0],[0,2.6]],3.6,0,10.6,4.4,e),n.sign(Wn+" LIBRARY",9.6,.95,t,"#4a3426",0,9.95,6.13),[[Q,0],["#2c5d8f",.8],[Kt,1.5]].forEach(([s,r],o)=>n.at(-13,.15,11,o*.3,a=>a.box(3.2,.7,2.3,0,.8+r*.95,0,s).box(3,.5,2.2,.14,.9+r*.95,0,"#fffaf0"))),n.box(4,.8,3.4,-13,.15,11,"#c9c1b0").box(2.4,.1,.7,12,.6,11,Tu).box(.2,.5,.6,11.1,.15,11,"#2c363d").box(.2,.5,.6,12.9,.15,11,"#2c363d").tree(17.6,9.6,1.2,.15).tree(-18.4,6.4,1,.15).tree(8.4,13,.8,.15)}function j2(n){Ee(n);let t="#f6f7f4",e="#2f7fa6",i=6;n.at(0,0,-6,0,s=>{let r=(o,a,c,l,f=0)=>s.at(o,0,f,0,h=>{h.box(a,l*3.5+1,c,0,.15,0,t);for(let d=0;d<l;d++)h.box(a+.16,.5,c+.16,0,1+d*3.5-.3,0,d%2?"#dbe6ea":e);h.grid(a,c,.9,l,3.5,{gap:2.9,ww:2,wh:1.7,sill:.8,frame:"#c4d3d9"}).roof(a,c,l*3.5+1.1,"#dbe6ea")});r(-7,24,14,i),r(12.6,15,16,4,1),s.box(12,6,.6,-7,23,5,e).cyl(5.6,5.6,.5,12.6,15.8,1,"#5b666c",28).cyl(4.8,4.8,.06,12.6,16.3,1,"#e9b949",28).cyl(4.4,4.4,.06,12.6,16.33,1,"#5b666c",28).box(.8,.06,4,11.2,16.4,1,"#ffffff").box(.8,.06,4,14,16.4,1,"#ffffff").box(2.4,.06,.8,12.6,16.4,1,"#ffffff");for(let o=0;o<8;o++)s.lamp(.16,12.6+5.4*Math.cos(o*.785),16.5,1+5.4*Math.sin(o*.785));s.sign("HOSPITAL",11.4,2.4,e,"#ffffff",-7,27,5.33).sign(Wn+" WING",10,1.2,Q,"#ffffff",12.6,13.9,9.2)}),n.box(13,.5,7,-7,4.2,4.6,e).glow(12,.06,6,-7,4.14,4.6);for(let s of[-12.6,-1.4])n.box(.5,4.1,.5,s,.15,7.4,t);n.pane(-7,2.2,1.1,7,3.2).box(.12,3.2,.1,-7,.6,1.14,"#ffffff"),n.box(16,.05,6,-7,.15,10,ss),n.at(-6,.2,9.6,0,s=>{s.box(3.6,2.1,2,-.8,.6,0,"#ffffff").box(3.64,.35,2.04,-.8,1.3,0,Q).slab([[1,.45],[2.7,.45],[2.7,1.2],[2.1,2.1],[1,2.1]],1.9,0,0,0,"#ffffff",.06).box(.6,.25,1.4,.6,2.7,0,Q).box(.7,.6,.04,1.6,1.3,.98,"#2b3f4c"),os(s,1.7,.95)}),n.box(12,.1,6,13,.15,11,Xn).cyl(1.6,1.8,.6,13,.2,11,"#efe6d3",18).ball(1,13,1.5,11,"#e4586a",1).tree(8.6,11,.8,.2).tree(17.6,11,.8,.2).hedge(12,.6,13,14.2,.2)}function Q2(n){n.box(98,.15,78,0,0,0,"#cfc8bb");let t=-27,e=-19,i=(c,l,f)=>{let h=new Re(c,c,.06,48,1,!1,0,Y/2);n.add(h,t,l,e,f)};i(57,.2,"#b9855a"),i(54,.24,"#67b04e");for(let c=0;c<6;c++)n.add(new Re(52-c*6.4,52-c*6.4,.05,40,1,!1,0,Y/2),t,.27+c*.012,e,c%2?"#67b04e":"#76bd59");i(25,.37,"#c08a5c"),n.at(t+9.2,0,e+9.2,0,c=>c.box(15.4,.05,15.4,0,.39,0,"#76bd59").cyl(1.7,2.2,.35,0,.4,0,"#c08a5c",18).box(.8,.08,.25,0,.75,0,"#ffffff")),n.cyl(3.4,3.4,.05,t+1,.4,e+1,"#c08a5c",20);for(let[c,l]of[[.8,.8],[18.4,.8],[18.4,18.4],[.8,18.4]])n.box(1,.14,1,t+c,.43,e+l,"#ffffff");n.box(54,.03,.25,t+27.4,.44,e+.2,"#ffffff").box(.25,.03,54,t+.2,.44,e+27.4,"#ffffff");for(let c=0;c<26;c++){let l=(c+.5)/26*Y/2;n.at(t+56.6*Math.sin(l),0,e+56.6*Math.cos(l),l,f=>{Math.abs(e+56.6*Math.cos(l))<37.5&&t+56.6*Math.sin(l)<47.5&&f.box(3.5,1.9,.3,0,.15,0,ke).box(3.5,.18,.4,0,2.05,0,Kt)})}let s=["#2c5d8f","#2f6699"],r=[Q,"#ffffff",Kt,Xt,"#f4c7a1","#2c3e50"],o=(c,l)=>{for(let f=0;f<9;f++)if(l.box(c,1+f*.95,1.35,0,.15,-f*1.35,f===5?"#c9d2d6":s[f%2]),f!==5)for(let h=0;h<c/1.05;h++)ue()<.6&&l.box(.55,.85,.5,-c/2+.6+h*1.05,1.15+f*.95,-f*1.35+.1,ve(r));l.box(c,11,1,0,.15,-12.6,"#a5523c").box(c+.4,.5,1.4,0,11,-12.6,"#f3ead6");for(let f=0;f<=c/7;f++)l.box(.4,6,.4,-c/2+.4+f*(c-.8)/Math.floor(c/7),8.4,-10.4,"#ffffff");l.slab([[-4.6,0],[4.4,1.6],[4.4,2],[-4.6,.5]],c+.6,0,0,0,Xt).fixLast(0,13.6,-9.2),l.box(c,1,.2,0,.15,.8,ke)};n.at(t+31,0,e-4.4,0,c=>o(58,c)),n.at(t-4.4,0,e+26,Y/2,c=>o(50,c)),n.box(15,15.6,13,t-11.4,.15,e-11.6,"#a5523c").box(15.6,.6,13.6,t-11.4,15.6,e-11.6,"#f3ead6").at(t-11.4,0,e-11.6,0,c=>{c.sides(15,13,(l,f,h)=>{for(let d=-2;d<3;d++)l.arch(d*2.7,1,f+.03,1.7,3,"#f3ead6").win(d*2.7,10.6,f+.03,2.3,2.8,{frame:"#f3ead6"})})}),n.at(t+38,13.4,e-16.5,0,c=>{for(let l of[-10,10])c.box(.8,8,.8,l,-2,-.6,ke);c.box(27,10,1,0,4,0,ke).box(27.6,.4,1.4,0,14,0,Kt).sign("THE GULLS",24,3.6,ke,"#ffffff",0,11.6,.55).sign("HOME 4  AWAY 2",24,3,"#16283a","#ffd34d",0,7,.55).glow(24,.12,.1,0,9.2,.55)});for(let[c,l]of[[t-17,e+10],[t-17,e+42],[t+12,e-18],[t+62,e-18],[-45,35]]){n.box(.8,26,.8,c,.15,l,"#8b9498");let f=Math.atan2(t+20-c,e+20-l);n.at(c,26,l,f,h=>{h.box(8,4.2,.4,0,0,0,"#5b666c");for(let d=0;d<6;d++)for(let u=0;u<3;u++)h.glow(1,1,.2,-3.3+d*1.32,.3+u*1.3,.3)})}let a=(c,l,f)=>n.at(t+c,.42,e+l,0,h=>h.box(.5,.8,.4,0,0,0,"#ffffff").box(.6,.8,.45,0,.8,0,f).ball(.28,0,1.85,0,"#c68a5e",1).dome(.3,0,1.9,0,f));[[9.2,9.2],[18,3],[16,13],[9,19],[3,18.6],[44,14],[33,33],[13,45],[-.6,-.6]].forEach(([c,l])=>a(c,l,ke)),a(1.9,0,Q);for(let[c,l]of[[-40,35],[40,34],[45,27],[33,36]])n.tree(c,l,1.2,.15);n.table(44,34,.15,ke).parasol(44,34,Q,.15)}var ma=(n,t,e,i=0)=>{for(let s=0;s<5;s++){let r=s*1.257,o=t+Math.cos(r)*.55,a=i+3.2+s%3*.5,c=e+Math.sin(r)*.55;n.cyl(.015,.015,a-i,(t+o)/2,i,(e+c)/2,"#8b9498",4).ball(.42,o,a+.3,c,[Q,Kt,"#ffffff",Xt,Q][s],2)}},fi=(n,t,e,i,s,r="#2c4a66",o="#3b2a20",a="#c68a5e",c=0)=>n.at(t,c,e,i,l=>ua(l,s,r,o,a));function tx(n){n.box(11,.06,8,0,0,0,"#8c2f3c").box(8,.5,3,0,.06,-1.6,"#efe6d3");for(let t of[-4.4,4.4])n.cyl(.09,.22,1.3,t,.06,1,Kt).ball(.16,t,1.45,1,Kt,1);n.box(8.8,.3,.06,0,.95,1,Q).ball(.32,0,1.1,1.05,Q,1).slab([[-.1,0],[.5,-.9],[.2,-.95],[-.3,0]],.05,.1,1.05,1.1,Q),fi(n,-.9,-.6,0,"#24303a","#24303a","#2c221e","#8d5b3c",.56),fi(n,.9,-.6,0,Q,"#24303a","#8b5a2b","#f0c9a4",.56),fi(n,2.4,-1.4,0,Xt,"#2c4a66","#1c1c22","#d79f74",.56),fi(n,-2.6,-1.4,0,Kt,"#2c4a66","#8b8b8b","#c68a5e",.56),n.at(.1,1.3,-.1,.3,t=>t.box(1,.09,.12,.3,0,0,"#dfe5e8").box(1,.09,.12,.3,.16,0,"#dfe5e8").ball(.16,-.3,.02,0,Kt,1).ball(.16,-.3,.22,0,Kt,1)),ma(n,-4.6,-2.6),ma(n,4.6,-2.6);for(let t of[-4.4,4.4])n.cyl(.1,.12,5,t,.06,-3.3,"#ffffff",8);n.box(9,1.3,.12,0,3.8,-3.3,Q).sign("GRAND OPENING",8.8,1.2,Q,"#ffffff",0,4.45,-3.2);for(let t=0;t<7;t++)fi(n,-3.9+t*1.3,3+t%2*.8,Y,ve(["#2c5d8f",Kt,Xt,"#c86b8a","#ffffff"]),"#2c4a66",ve(["#2c221e","#a5632f","#8b8b8b"]),ve(["#8d5b3c","#f0c9a4","#d79f74"]));for(let t=0;t<60;t++)n.box(.14,.03,.1,ue()*10-5,.07+(t%3?0:1+ue()*4),ue()*6-2.6,ve([Q,Kt,Xt,"#ffffff"]))}function ex(n){n.box(5.6,.2,2.5,-1,.75,0,"#3a4147").box(5.6,2.9,.12,-1,.95,-1.2,"#ffffff").box(5.6,.12,2.5,-1,3.8,0,"#ffffff").box(.12,2.9,2.5,1.8,.95,0,"#ffffff").box(5.6,.7,.12,-1,.95,1.2,Xt).box(5.6,.5,.12,-1,3.35,1.2,Xt).box(.12,2.9,.12,-1,.95,1.2,"#ffffff").slab([[2,.45],[4,.45],[4,1.4],[3.4,2.7],[2,2.7]],2.3,0,0,0,Xt,.07);for(let e of[1.17,-1.17])n.box(.9,.8,.04,2.8,1.6,e,"#2b3f4c");n.slab([[4.01,1.45],[3.46,2.6],[3.52,2.62],[4.06,1.47]],2,.02,0,0,"#2b3f4c"),os(n,2.5,1.15),n.sign("MOVING DAY",3.6,.46,Xt,"#ffffff",-1,1.3,1.28),n.slab([[-6.4,0],[-3.8,.85],[-3.8,.97],[-6.4,.12]],1.6,0,0,0,"#cfd6d8");let t=(e,i,s,r)=>n.box(r,r*.8,r,e,i,s,"#c99a5e").box(r+.01,.02,.14,e,i+r*.8,s,"#e9d8b0");t(-3,.95,-.4,1),t(-3,1.75,-.4,.8),t(-1.8,.95,-.5,1.1),t(-.4,.95,-.5,.9),t(-7.4,0,.9,.9),t(-8.4,0,.4,.8),t(-7.5,.72,.9,.7),n.at(-6.6,0,2.7,.3,e=>e.box(2.2,.45,.9,0,.15,0,Q).box(2.2,.7,.25,0,.5,-.4,Q).box(.25,.55,.9,-1,.4,0,Q).box(.25,.55,.9,1,.4,0,Q)),n.cyl(.05,.2,1.6,-4.4,0,2.6,Kt,8).cyl(.22,.42,.5,-4.4,1.5,2.6,"#fff3d6",12),fi(n,-5.2,1.2,Y/2,"#2c5d8f","#3a4652"),n.at(-4.75,0,1.2,0,e=>e.box(.6,.5,.6,0,.9,0,"#c99a5e")),fi(n,.4,2.2,0,Kt,"#3a4652","#a5632f","#f0c9a4")}function nx(n){let t="#f0b51f";n.box(8,.8,2.4,0,.7,0,t).slab([[2.6,.7],[4.6,.7],[4.6,1.5],[4.1,2.9],[2.6,2.9]],2.3,0,0,0,"#ffffff",.07).box(1,.9,.04,3.5,1.7,1.17,"#2b3f4c"),n.slab([[4.61,1.55],[4.16,2.8],[4.22,2.82],[4.66,1.57]],2,.02,0,0,"#2b3f4c"),os(n,2.9,1.15),os(n,1.6,1.15);for(let e of[-3.4,1.8])for(let i of[-2.4,2.4])n.box(.3,.3,2.4,e,.8,i*.55,"#5b666c").cyl(.14,.14,.9,e,.1,i,"#cfd6d8").cyl(.42,.42,.1,e,0,i,"#5b666c");n.cyl(1,1.1,.5,-1.6,1.5,0,"#5b666c",16).box(2.2,1.5,1.5,-2,2,-.3,t).box(1.1,1.4,.8,-.9,2,.9,"#ffffff").box(.8,.8,.04,-.9,2.5,1.32,"#2b3f4c"),n.slab([[-2.2,0],[-1.4,-.2],[10.4,19.6],[9.8,20]],.7,0,3,0,t).slab([[4,9.6],[4.4,9.3],[13.4,24.4],[13,24.7]],.45,0,3,0,"#ffffff").slab([[-1.2,-.4],[-.9,-.6],[3.4,6],[3.1,6.2]],.3,.9,3,0,"#cfd6d8").box(.08,8.4,.08,13.2,19,0,"#2c363d").box(.5,.6,.4,13.2,18.5,0,Q),n.at(13.2,13,0,0,e=>{e.slab([[-4,2.6],[0,5.5],[0,5.35],[-3.8,2.6]],.06,0,0,0,"#2c363d").slab([[4,2.6],[3.8,2.6],[0,5.35],[0,5.5]],.06,0,0,0,"#2c363d").box(9,2.6,.5,0,0,0,Q).sign(Wn,8.7,2.3,Q,"#ffffff",0,1.3,.27);for(let i=0;i<10;i++)e.lamp(.12,-4.2+i*.93,2.72,0)}),fi(n,6.4,2.4,.8,"#f08a24","#3a4652",Kt),fi(n,8,3,-.6,"#f08a24","#3a4652",Kt);for(let[e,i]of[[6,-2],[9.4,1],[6,4.4],[-5.4,2]])n.cone(.3,.8,e,0,i,"#f08a24",10).box(.7,.05,.7,e,0,i,"#f08a24")}var _e=(n,t=18,e=15,i=kn)=>n.box(t,.15,e,0,0,0,i),un="#b58250",gu="#fbf3e2",Qi="#2f4a5e";function rs(n,t,e,i,s,r=0,o=-1,a="#ffffff"){n.box(t,.25,e,r,.15,o,s).box(t,3.6,.3,r,.4,o-e/2+.15,i).box(.3,3.6,e,r-t/2+.15,.4,o,i).box(t,.5,.16,r,.4,o+e/2,a).box(.16,.5,e,r+t/2,.4,o,a);let c=Math.round(t/3),l=Math.round(e/3);for(let f=0;f<=c;f++)n.box(.2,3.6,.2,r-t/2+f*t/c,.4,o+e/2,a);for(let f=0;f<l;f++)n.box(.2,3.6,.2,r+t/2,.4,o-e/2+f*e/l,a);n.box(t+.5,.35,.4,r,4,o+e/2,a).box(t+.5,.35,.4,r,4,o-e/2,a).box(.4,.35,e,r+t/2,4,o,a).box(.4,.35,e,r-t/2,4,o,a);for(let f=1;f<c;f++)n.box(.16,.2,e,r-t/2+f*t/c,4.1,o,a);n.room(r,.39,o,t,3.62,e)}var Ri=(n,t,e,i,s,r=.4)=>n.at(t,r,e,i,o=>o.box(.55,.45,.55,0,0,0,s).box(.55,.6,.12,0,.45,-.24,s)),fa=(n,t,e,i,s,r,o=.4)=>n.at(e,o,i,s,a=>a.box(t,.45,1,0,0,0,r).box(t,.55,.28,0,.45,-.4,r).box(.25,.3,1,-t/2+.12,.45,0,r).box(.25,.3,1,t/2-.12,.45,0,r)),dn=(n,t,e,i=.4,s=1)=>n.cyl(.32*s,.24*s,.55*s,t,i,e,"#c97b4a",10).ball(.5*s,t,i+.95*s,e,"#4f9a4a",1).ball(.34*s,t+.2,i+1.4*s,e,"#5fae52",1),ix=(n,t,e,i,s=.4)=>{n.cyl(.65,.65,.08,t,s+.72,e,"#ffffff",16).cyl(.06,.22,.72,t,s,e,"#55606a",6).cyl(.09,.07,.14,t+.2,s+.8,e,i,8).cyl(.16,.16,.03,t-.22,s+.8,e+.1,"#dfe8ea",10);for(let r=0;r<4;r++)Ri(n,t+Math.sin(r*Y/2)*1.05,e+Math.cos(r*Y/2)*1.05,r*Y/2+Y,i,s)},is=(n,t,e,i,s=.22)=>n.cyl(.02,.02,4.1-e,t,e,i,"#55606a",4).lamp(s,t,e,i),ga=(n,t,e,i,s,r,o,a)=>n.box(t,1,e,i,s,r,o).box(t+.2,.1,e+.2,i,s+1,r,a);function sx(n,t){_e(n);let e=t?15:11,i=t?10:8,s="#e2a23a";rs(n,e,i,"#f7e3b4","#d9b27c");let r=-e/2;ga(n,t?8:5,1,r+(t?5.2:3.6),.4,-1-i/2+1.2,un,"#ffffff");for(let o=0;o<(t?9:5);o++)n.cyl(.26,.2,.16,r+1.7+o*.86,1.5,-1-i/2+1.2,"#ffffff",10).ball(.2,r+1.7+o*.86,1.72,-1-i/2+1.2,["#e8b26a",Q,"#79b34a","#f08a24","#8a5a34"][o%5],1);for(let[o,a]of t?[[-5,-1],[-1.4,-1],[2.2,-1],[-5,2.3],[-1.4,2.3],[2.2,2.3],[5.6,.6]]:[[-3.4,-.6],[0,.8],[3.4,-.6]])ix(n,o,a,s),is(n,o,3,a,.18);if(t){n.box(3,2.4,.5,5.4,.4,-5.5,"#7a4a32").cyl(.6,.6,1.3,5.4,1.5,-4.6,"#cfd6d8",14).box(3.2,1,.8,5.4,.4,-4.6,"#7a4a32");for(let o of[-6,0,6])n.table(o,5.8,.15,s).parasol(o,5.8,s,.15);for(let o of[-8.2,8.2])dn(n,o,6.6,.15,1.2);n.sign("BREAKFAST",6,.9,s,"#ffffff",0,4.75,4.1).box(6.2,1.1,.12,0,4.2,4,s)}else n.table(0,5.2,.15,s).parasol(0,5.2,s,.15),dn(n,7,4,.15)}function rx(n,t){if(t){_e(n,18,15,"#eaddc2"),n.water(10,5.5,-1,.15,-1).cyl(1.9,1.9,.3,6.7,.15,-4,"#f3ead6",18).cyl(1.5,1.5,.06,6.7,.44,-4,"#7ddbe8",18);for(let e=0;e<5;e++)n.lounger(-6.5+e*2.6,5,.15);n.parasol(-5.2,6,Q,.15).parasol(0,6,Xt,.15).parasol(5.2,6,Q,.15),n.box(.1,1.2,.1,4.9,.3,-2,"#cfd6d8").box(.1,1.2,.1,4.9,.3,-1.2,"#cfd6d8"),n.palm(-7.8,-5.5,.8,.15).palm(7.8,1,.75,.15);for(let e=0;e<6;e++)n.bush(-4+e*1.5,-6.6,.5,.15,"#e4586a");n.box(1.3,.12,2,-6.8,1,-1,"#ffffff").box(.7,.9,.5,-7.3,.15,-1,"#cfd6d8"),n.box(4.2,.1,2.6,6,.15,-6,un);for(let e of[4.2,7.8])n.box(.14,2.4,.14,e,.15,-4.9,"#ffffff").box(.14,2.4,.14,e,.15,-7.1,"#ffffff");n.box(4.2,.12,2.7,6,2.5,-6,Q),n.slab([[-1.6,0],[1.8,3],[1.8,3.25],[-1.6,.25]],.9,-4,.5,-4.6,"#f0b51f").box(1.2,.14,1.2,-1.6,3.4,-4.6,"#ffffff");for(let e of[-2.1,-1.1])for(let i of[-5.1,-4.1])n.box(.12,3.3,.12,e,.15,i,"#cfd6d8");return}_e(n,18,15,"#eaddc2"),n.water(8,4.4,-1,.15,-1);for(let e=0;e<3;e++)n.lounger(-4+e*2.8,4,.15);n.parasol(-2.6,4.9,Xt,.15).at(0,0,7,0,e=>e.rail(18,0,.15,0,"#ffffff")).at(8.6,0,0,Y/2,e=>e.rail(14,0,.15,0,"#ffffff")),n.palm(-7,-4.6,.7,.15)}function ox(n,t){if(_e(n),!t){rs(n,11,8,"#dfe6ea","#7d93a3"),n.box(5.4,.12,1.9,0,1.1,-.6,un).box(3,.7,.3,0,.4,-.6,"#6f4428");for(let e=0;e<4;e++)Ri(n,-2.1+e*1.4,-2.1,0,Qi),Ri(n,-2.1+e*1.4,.9,Y,Qi);n.box(4,2,.1,0,1.4,-4.6,"#24343f").box(3.6,1.6,.02,0,1.6,-4.54,"#dff0f5"),is(n,-1.4,3,-.6),is(n,1.4,3,-.6),dn(n,4.6,-3.8),dn(n,-7,4.4,.15);return}rs(n,16,11,"#dfe6ea","#7d93a3"),n.box(.2,3.4,11,1.2,.4,-1,"#ffffff").box(5.6,.4,2,-3.4,.4,-5,un).box(5,2.2,.1,-3.4,1.5,-6.2,"#24343f").box(4.6,1.8,.02,-3.4,1.7,-6.14,"#dff0f5").box(.7,1.1,.5,-5.6,.8,-4.6,"#6f4428");for(let e=0;e<4;e++)for(let i=0;i<6;i++)Ri(n,-6.6+i*1.25,-2.4+e*1.55,Y,e%2?Qi:"#3d6079");n.box(4.2,.12,1.8,4.7,1.1,-3.6,un).box(2,.7,.3,4.7,.4,-3.6,"#6f4428");for(let e=0;e<3;e++)Ri(n,3.4+e*1.3,-5,0,Xt),Ri(n,3.4+e*1.3,-2.2,Y,Xt);ga(n,4,.8,4.8,.4,2.6,Qi,"#ffffff");for(let e=0;e<4;e++)n.cyl(.12,.1,.2,3.4+e*.9,1.5,2.6,"#ffffff",8);for(let e of[-5,-2,3.4,6])is(n,e,3.2,-1);n.box(7,1.3,.14,0,4.2,4.6,Qi).sign("MEETINGS",6.6,1.1,Qi,"#ffffff",0,4.85,4.7);for(let e of[-7.6,7.6])dn(n,e,6,.15,1.2)}function ax(n,t){if(!t){_e(n),n.box(9,4.1,6.4,-1,.15,-3,"#b85c3c"),n.at(-1,0,-3,0,e=>{e.roof(9,6.4,4.2,"#f3ead6").ac(-2,4.7,-1).at(4.5,0,0,Y/2,i=>i.win(0,1,.02,2,1.9))}),n.store(5,-2.4,.15,.25,Q).door(1.6,.15,.25,"#2f5d46").sign("BISTRO",3.6,.8,"#3a2a22","#ffd98a",-1,4.75,.62),n.table(-4,4,.15,Q).table(1,4.6,.15,Q).parasol(-4,4,Q,.15),dn(n,6,2,.15);return}_e(n),n.box(12,4.3,8,-2,.15,-3,"#b85c3c"),n.at(-2,0,-3,0,e=>e.roof(12,8,4.4,"#f3ead6").ac(-3,4.9,-1).cyl(.4,.4,1.4,3,4.9,-2,"#9aa3a6").cyl(.6,.6,.2,3,6.3,-2,"#7b8589").at(6,0,0,Y/2,i=>i.win(-1.8,1,.02,1.7,1.9).win(1.8,1,.02,1.7,1.9))),n.store(4.6,-5.4,.15,1.05,Q).store(4.6,1.4,.15,1.05,Q).door(-2,.15,1.05,"#2f5d46").sign("BISTRO",4.4,1.1,"#3a2a22","#ffd98a",-2,4.95,1.4,0),n.box(17,.1,5.4,0,.15,4.6,"#a98560");for(let e of[-6,-1.5,3,7])n.table(e,4.8,.25,ve([Q,Xt]));n.parasol(-6,4.8,Q,.25).parasol(3,4.8,Q,.25);for(let e of[-8.3,8.3])n.cyl(.08,.08,3.6,e,.15,7,"#3a2a22",6);for(let e=0;e<15;e++)n.lamp(.12,-8.3+e*1.186,3.7-.7*Math.sin(e/14*Y),7);n.box(11,.1,7,-2,5.2,-3,un);for(let e of[-2,2.2])n.table(e,-2,5.3,Kt);for(let e of[-7,3])for(let i of[-5.6,-.4])n.box(.16,2.8,.16,e,5.3,i,"#ffffff");for(let e=0;e<9;e++)n.box(.14,.16,6.2,-7+e*1.25,8.1,-3,"#ffffff");for(let e=0;e<8;e++)n.lamp(.12,-6.4+e*1.25,7.9,-.4)}function cx(n,t){if(t){_e(n,14,11,"#a98560");for(let e=0;e<13;e++)n.box(.05,.02,11,-6.5+e*1.08,.15,0,"#8a6a48");n.sides(14,11,(e,i,s)=>{e.box(s,.9,.06,0,.15,i-.1,"#a9d9e0").box(s,.1,.14,0,1.05,i-.1,"#ffffff")}),n.box(5.4,1.1,.8,-3.6,.15,-1.8,"#3a2a22").box(5.7,.12,1.1,-3.6,1.25,-1.7,"#f3ead6").box(5.4,2.4,.5,-3.6,.15,-4.6,"#3a2a22");for(let e=0;e<12;e++)n.cyl(.09,.09,.42,-5.9+e*.42,1.4+e%2*.5,-4.25,ve(["#4f9a4a",Kt,Q,"#5fb3c4"]),6);for(let e=0;e<4;e++)n.cyl(.26,.26,.1,-5.6+e*1.35,.85,-.6,Q).cyl(.05,.15,.7,-5.6+e*1.35,.15,-.6,"#cfd6d8",6);for(let e of[-6.4,-.8])for(let i of[-5,-.2])n.box(.2,3.2,.2,e,.15,i,"#ffffff");for(let e=0;e<9;e++)n.box(.18,.22,5.6,-6.4+e*.7,3.35,-2.6,"#ffffff");n.table(2.6,-2.6,.15,Xt).table(5,1.4,.15,Xt).table(1.6,3,.15,Q).parasol(2.6,-2.6,Xt,.15),n.box(4,.45,1,-4.2,.15,4,"#f3ead6").box(4,.9,.3,-4.2,.15,4.6,"#f3ead6").cyl(.6,.6,.4,-4.2,.15,2.4,"#6d7478").lamp(.32,-4.2,.65,2.4);for(let e=0;e<12;e++)n.lamp(.1,-6.4+e*1.16,3.5-.5*Math.sin(e/11*Y),5.2);n.cyl(.07,.07,3.4,6.5,.15,5.2,"#ffffff",6).cyl(.07,.07,3.4,-6.5,.15,5.2,"#ffffff",6).palm(5.8,-4.4,.45,.15),n.box(3.4,.12,2.6,3.4,.15,3.6,"#c9a27a").water(2.6,1.6,4.2,.15,4);return}_e(n,14,11,"#a98560"),n.sides(14,11,(e,i,s)=>e.rail(s,0,.15,i-.1,"#ffffff")),n.box(4,1.1,.8,-3.6,.15,-2.6,"#3a2a22").box(4.3,.12,1.1,-3.6,1.25,-2.5,"#f3ead6").parasol(-3.6,-3.4,Q,.15);for(let e=0;e<3;e++)n.cyl(.26,.26,.1,-4.9+e*1.3,.85,-1.4,Q).cyl(.05,.15,.7,-4.9+e*1.3,.15,-1.4,"#cfd6d8",6);n.table(2.4,-1.6,.15,Xt).table(3.4,2.4,.15,Xt),dn(n,-5.6,3.8,.15),dn(n,5.8,-4.2,.15)}function lx(n,t){if(t){_e(n,18,15,"#8fbf6b"),n.box(11,.5,9,-2,.15,-2.5,"#a98560").box(9.4,3,7,-2,.65,-2.8,"#f6efe0");for(let e of[-6.6,-3.5,-.5,2.6])n.box(.3,3,.3,e,.65,.8,"#6f4428");for(let e of[-5,-2,1])n.pane(e,2.1,.74,2.2,2.3).box(2.3,.08,.1,e,2.1,.78,"#6f4428").box(.08,2.3,.1,e,.95,.78,"#6f4428");n.taper(13.4,11,1.7,8,5.5,-2,3.65,-2.6,"#35584e").box(7,1.1,4.4,-2,5.3,-2.6,"#f6efe0").taper(9.6,7,1.7,3.6,1.2,-2,6.3,-2.6,"#35584e").box(4,.3,.5,-2,8,-2.6,"#6f4428"),n.cyl(2.7,2.9,.3,5.6,.15,3.6,"#9aa19c",14).cyl(2.4,2.4,.06,5.6,.42,3.6,"#5cc3c9",14);for(let e=0;e<9;e++)n.ball(.35+ue()*.2,5.6+2.8*Math.cos(e*.7),.35,3.6+2.8*Math.sin(e*.7),"#8b918d",0);for(let e=0;e<5;e++)n.cyl(.6,.6,.1,-2+e*.4,.15,2.8+e*1,"#d9d4c6",9);for(let e=0;e<12;e++){let i=6+e%6*.45,s=-5+(e>5)*.7;n.cyl(.09,.09,4+ue()*1.4,i,.15,s,"#7fa84a",6).ball(.45,i,4.4+ue(),s,"#6cae4d",0)}n.box(.7,.9,.7,1.8,.15,5.4,"#9aa19c").lamp(.3,1.8,1.25,5.4).taper(1.2,1.2,.5,.2,.2,1.8,1.5,5.4,"#7f8783"),n.tree(-7,5,.7,.15);return}_e(n,18,15,"#8fbf6b"),n.box(9,.3,7,-1.6,.15,-2.6,un).box(6,2.9,4.4,-2.6,.45,-3.4,"#a86f42");for(let e=0;e<7;e++)n.box(6.04,.06,4.44,-2.6,.8+e*.38,-3.4,"#8a5832");n.taper(7.4,5.8,1.5,4,.3,-2.6,3.35,-3.4,"#35584e").door(-3.8,.45,-1.16,"#6f4428").win(-1.4,1.5,-1.18,1.2,1,{frame:"#6f4428"}).cyl(.2,.2,1.4,-4.4,4,-4,"#7f8783",8),n.cyl(1.7,1.8,.9,4.6,.15,-1,un,16).cyl(1.5,1.5,.06,4.6,1,-1,"#7ddbe8",16);for(let e=0;e<4;e++)n.cyl(.55,.55,.1,-2.6+e*.5,.15,1.8+e*1.2,"#d9d4c6",9);n.lamp(.26,1.2,1.1,2.2).box(.5,.8,.5,1.2,.15,2.2,"#9aa19c").tree(-7,4,.7,.15).bush(6.6,4.6,.6,.15)}var Yl=(n,t,e)=>n.at(t,.4,e,0,i=>i.box(.8,.22,2,0,0,0,"#2c363d").box(.62,.03,1.7,0,.22,.05,"#59656c").box(.08,1.2,.08,-.36,.2,-.8,"#cfd6d8").box(.08,1.2,.08,.36,.2,-.8,"#cfd6d8").box(.9,.4,.1,0,1.3,-.8,"#2c363d")),xu=(n,t,e)=>n.at(t,.4,e,0,i=>i.add(new Re(.42,.42,.12,16).rotateZ(Y/2),0,.45,-.5,Q).box(.1,.9,.1,0,.2,.35,"#2c363d").box(.3,.1,.4,0,1.1,.35,"#2c363d").box(.1,1,.1,0,.3,-.4,"#cfd6d8").box(.6,.08,.1,0,1.3,-.4,"#2c363d").box(.7,.08,1.3,0,0,0,"#2c363d")),bu=(n,t,e)=>{n.box(2.6,.1,.5,t,.8,e,"#2c363d").box(2.6,.1,.5,t,1.4,e,"#2c363d").box(.1,1.2,.5,t-1.25,.4,e,"#2c363d").box(.1,1.2,.5,t+1.25,.4,e,"#2c363d");for(let i=0;i<2;i++)for(let s=0;s<4;s++)n.box(.42,.24,.34,t-.95+s*.62,.9+i*.6,e,[Q,Kt,Xt,Qi][s])};function fx(n,t){_e(n);let e="#dfe8d8";if(!t){rs(n,11,8,e,"#6d7a80"),Yl(n,-3.6,-3),Yl(n,-2.1,-3),xu(n,-.2,-3),bu(n,3.4,-4.2),n.box(1.8,.06,.8,.6,.4,.8,Xt).box(1.8,.06,.8,3,.4,.8,Q).ball(.45,-3.8,.85,.8,Kt,2),dn(n,7,4.4,.15);return}rs(n,16,11,e,"#6d7a80");for(let i=0;i<5;i++)Yl(n,-6.4+i*1.5,-4.4);for(let i=0;i<3;i++)xu(n,2+i*1.3,-4.4);bu(n,-5.6,-.6),n.box(1,.5,2,-2.6,.4,-.4,Q).box(2.2,.08,.08,-2.6,1.7,-1.1,"#cfd6d8").box(.08,1.3,.08,-3.3,.4,-1.1,"#2c363d").box(.08,1.3,.08,-1.9,.4,-1.1,"#2c363d");for(let i of[-3.6,-1.6])n.add(new Re(.4,.4,.16,14).rotateZ(Y/2),i,1.74,-1.1,"#2c363d");n.box(6,.08,6,4.4,.4,.8,"#2c5d8f");for(let i of[2,6.8])for(let s of[-1.6,3.2])n.box(.2,1.5,.2,i,.4,s,i===s?Q:"#ffffff");for(let i of[.8,1.2,1.6])n.box(4.8,.06,.06,4.4,i,-1.6,"#ffffff").box(4.8,.06,.06,4.4,i,3.2,"#ffffff").box(.06,.06,4.8,2,i,.8,"#ffffff").box(.06,.06,4.8,6.8,i,.8,"#ffffff");n.cyl(.36,.36,1.2,-.2,1.9,1,Q,12).box(.04,1,.04,-.2,3.1,1,"#2c363d");for(let i=0;i<3;i++)n.box(1.8,.06,.8,-6,.4,1.6+i*1,[Xt,Kt,Q][i]);for(let i of[-6,-3,0,3,6])n.glow(.2,.08,9,i,3.95,-1);n.box(6,1.3,.14,0,4.2,4.6,Q).sign("FITNESS",5.6,1.1,Q,"#ffffff",0,4.85,4.7);for(let i of[-7.6,7.6])dn(n,i,6,.15,1.2)}function hx(n,t){if(t){_e(n,18,15,ss);for(let e=1;e<4;e++){let i=e*3;n.box(17.4,.4,14.4,0,i,0,"#c4c6c2"),n.sides(17.4,14.4,(s,r,o)=>s.box(o,.9,.2,0,i+.4,r-.1,e===3?Kt:"#e6e4dc"))}for(let e of[-8.3,-2.8,2.8,8.3])for(let i of[-6.8,0,6.8])n.box(.55,9,.55,e,.15,i,"#aeb1ad");for(let e=0;e<6;e++)n.box(.1,.03,4.4,-7+e*2.8,9.4,-4.6,"#ffffff");[[-5.6,Q],[0,"#f4f1ea"],[2.8,"#2c5d8f"]].forEach(([e,i])=>n.at(e,9.4,-4.4,Y/2,s=>Ye(s,i))),[[-5.4,0],[.2,0],[5.6,0],[-3,1],[3,1]].forEach(([e,i])=>n.at(e,i?3.4:.15,3.4,Y/2,s=>Ye(s,ve(["#5a6670","#1d8f94","#e9a820","#ffffff"])))),n.box(3,3.4,3,7,9.4,5.4,"#e6e4dc").box(3.3,.3,3.3,7,12.8,5.4,Kt).sign("P",1.8,1.8,"#2c5d8f","#ffffff",7,11.2,6.94);return}_e(n,18,15,ss);for(let e=0;e<=5;e++)n.box(.12,.03,5,-7+e*2.8,.15,-3,"#ffffff");[[-5.6,Q],[-2.8,"#ffffff"],[2.8,"#2c5d8f"]].forEach(([e,i])=>n.at(e,.15,-3,Y/2,s=>Ye(s,i)));for(let e of[-7.4,0,7.4])n.box(.3,3.2,.3,e,.15,-5.8,"#cfd6d8");n.slab([[-3.6,0],[3.2,.9],[3.2,1.2],[-3.6,.3]],16,0,0,0,Xt).fixLast(0,3.3,-3),n.box(.24,3,.24,7.6,.15,5,"#cfd6d8").sign("P",1.5,1.5,"#2c5d8f","#ffffff",7.6,3.4,5.2,.16).hedge(12,.8,-1.6,6.6,.15)}function ux(n,t){_e(n,18,15,"#8fcb6b");let e="#a86bc8";if(n.box(t?7:6,3.2,t?7:5.4,-4.8,.15,-3.2,"#fbe3a0"),n.at(-4.8,0,-3.2,0,s=>{let r=t?7:6,o=t?7:5.4;s.hip(r+1,o+1.01,2,.3,0,3.35,0,Q).door(-1.4,.15,o/2+.02,Xt).win(1.2,1,o/2+.02,1.7,1.4,{frame:"#ffffff"}).at(r/2,0,0,Y/2,a=>a.win(-1.1,1,.02,1.3,1.4).win(1.1,1,.02,1.3,1.4))}),n.cyl(1.7,1.8,.3,3.2,.15,4.4,un,6).cyl(1.5,1.5,.06,3.2,.4,4.4,"#f0dca4",6).cone(.3,.4,3.4,.45,4.2,"#e2c27c",8).cyl(.16,.12,.3,2.7,.45,4.8,Q,8),(s=>{n.at(s,.15,-4.6,0,r=>{for(let o of[-1.8,1.8])r.slab([[-.9,0],[-.75,0],[.08,2.8],[-.08,2.8]],.12,0,0,0,Xt).fixLast(o,0,0).slab([[.9,0],[.75,0],[-.08,2.8],[.08,2.8]].reverse(),.12,0,0,0,Xt).fixLast(o,0,0);r.box(3.8,.14,.14,0,2.75,0,Xt);for(let o of[-.8,.8])r.box(.7,.08,.3,o,.7,0,Q).box(.04,2,.04,o-.3,.75,0,"#55606a").box(.04,2,.04,o+.3,.75,0,"#55606a")})})(4.4),t){n.box(7.4,.06,5,3.6,.15,0,"#e9b36b");for(let[s,r]of[[1.4,Q],[5,e]]){for(let o of[-.8,.8])for(let a of[-.8,.8])n.box(.16,3.4,.16,s+o,.15,a,"#ffffff");n.box(1.9,.14,1.9,s,1.7,0,Kt).cone(1.6,1.4,s,3.5,0,r,4)}n.box(1.8,.14,.9,3.2,1.7,0,un),n.at(5,0,1,-Y/2,s=>s.slab([[0,0],[2.6,-1.5],[2.6,-1.3],[0,.2]],.8,0,1.75,0,Xt));for(let s=0;s<5;s++)n.box(.7,.08,.12,.2,.4+s*.32,0,"#ffffff");n.cyl(1.6,1.6,.16,-3.2,.3,4.6,"#ffffff",18).cyl(1.62,1.62,.08,-3.2,.4,4.6,e,18);for(let s=0;s<4;s++)n.box(.08,.7,.08,-3.2+Math.cos(s*1.57)*1.2,.46,4.6+Math.sin(s*1.57)*1.2,Q);for(let s of[4.6,8])n.box(.16,2.6,.16,s,.15,6.4,"#ffffff");n.box(4.4,1.2,.16,6.3,1.9,6.4,e).sign("KIDS CLUB",4.2,1,e,"#ffffff",6.3,2.5,6.5),ma(n,-8,1.6,.15)}for(let s=0;s<15;s++)n.box(.7,.9,.12,-8+s*1.15,.15,7.2,[Q,Kt,Xt,e][s%4]);n.tree(-7.8,4.6,.7,.15)}function dx(n,t){_e(n);let e=t?"#22394a":"#3f5a53",i=t?"#a5673f":"#c49a6c";if(!t){rs(n,11,8,e,"#7a4f35",0,-1,"#d9a441"),fa(n,2.8,-2.6,-3.4,0,i),fa(n,2.8,-2.6,.4,Y,i),n.box(1.6,.4,.9,-2.6,.4,-1.5,"#3a2a22"),ga(n,3,.8,3.2,.4,-3.6,"#3a2a22",gu);for(let s=0;s<3;s++)n.cyl(.24,.24,.08,2.2+s,1.1,-2.4,i,10).cyl(.04,.14,.7,2.2+s,.4,-2.4,Kt,6);is(n,-2.6,2.9,-1.5),is(n,3.2,2.9,-3.2),dn(n,4.6,1.6),dn(n,-7,4.4,.15);return}rs(n,16,11,e,"#7a4f35",0,-1,"#d9a441"),n.box(6.4,.03,4.6,-4,.4,-.6,"#8c2f3c"),fa(n,3.4,-4,-2.6,0,i),fa(n,3.4,-4,1.4,Y,i),Ri(n,-6.6,-.6,Y/2,i),Ri(n,-1.4,-.6,-Y/2,i),n.box(2,.4,1,-4,.4,-.6,"#3a2a22"),ga(n,5.6,.9,4,.4,-4,"#3a2a22",gu),n.box(5.6,2.8,.4,4,.4,-6,"#3a2a22");for(let s=0;s<3;s++){n.glow(5.2,.05,.2,4,1.35+s*.7,-5.72);for(let r=0;r<12;r++)n.cyl(.08,.08,.36,1.6+r*.43,1.4+s*.7,-5.72,ve(["#4f9a4a",Kt,Q,"#5fb3c4"]),6)}for(let s=0;s<5;s++)n.cyl(.24,.24,.08,1.9+s*1.05,1.1,-2.8,i,10).cyl(.04,.14,.7,1.9+s*1.05,.4,-2.8,Kt,6);n.at(4.6,.4,1.2,-.4,s=>s.slab([[-1.2,0],[1.1,0],[1.1,.7],[.2,1.6],[-1.2,1.5]].map(([r,o])=>[r,-o]),.35,0,0,0,"#1c2328"));{let s=n.b.pop();s.applyMatrix4(n.m.clone().invert()),s.computeBoundingBox();let r=s.boundingBox.getCenter(new O);s.translate(-r.x,-r.y,-r.z),s.rotateX(-Y/2),s.translate(4.6,1.3,1.2),s.applyMatrix4(n.m),n.b.push(s)}n.box(.12,.8,.12,3.8,.4,.7,"#1c2328").box(.12,.8,.12,5.4,.4,.7,"#1c2328").box(.12,.8,.12,4.6,.4,2,"#1c2328").box(1.7,.08,.4,4.6,1.2,2.5,"#ffffff").box(1,.5,.45,4.6,.4,3.2,"#1c2328");for(let[s,r]of[[-4,-.6],[3,-3.4],[5,-3.4],[4.6,1.2]])is(n,s,3,r,.28);n.box(7,1.2,.14,0,4.2,4.6,"#22394a").sign("LOUNGE",6.6,1,"#22394a","#f3d58c",0,4.8,4.7);for(let s of[-7.6,7.6])n.topiary(s,6,.9,.15)}function px(n,t){if(!t){_e(n),n.box(16,4.4,10,0,.15,-2,"#e9e4d8").box(16.3,.4,10.3,0,4.5,-2,ke),n.at(0,4.9,-2,0,r=>{r.add(new Re(4.6,4.6,14.6,20,1,!1,0,Y).rotateZ(Y/2).scale(1,.62,1),0,0,0,"#5f8fae");for(let o=0;o<7;o++)r.add(new nn(4.65,.13,5,16,Y).scale(1,.62,1).rotateY(Y/2),-7.2+o*2.4,0,0,"#ffffff")});for(let r=0;r<7;r++)r!==3&&n.pane(-6.6+r*2.2,2.3,3.06,1.8,3.2).box(.2,4.2,.4,-7.7+r*2.2,.15,3.1,ke);n.box(4.4,.35,3,0,3.7,4.4,ke).pane(0,1.7,3.07,2.4,2.8).box(.1,2.8,.1,0,.3,3.12,"#ffffff").sign("BALLROOM",4.2,.8,ke,"#ffffff",0,4.5,5.6,.1);for(let r of[-7.5,-5,5,7.5])n.box(1.4,.7,1.4,r,.15,5.8,"#c9c1b0").bush(r,5.8,.75,.7,"#ffffff");n.sides(16,10,(r,o,a)=>{for(let c of[-3,0,3])r.win(c,1.3,o+.02,1.6,1.9)},"n");return}_e(n,18,15,"#e7dcc6");let e="#f1e3c6",i="#ffffff",s="#d9a441";n.box(16,7,10,0,.15,-2,e).box(16.3,.9,10.3,0,.15,-2,"#cdb88d").box(17,.5,11,0,7,-2,i).box(16,.8,10,0,7.5,-2,e).box(16.4,.2,10.4,0,8.3,-2,i),n.at(0,0,-2,0,r=>{r.sides(16,10,(o,a,c,l)=>{let f=l==="s"||l==="n"?5:3;for(let h=0;h<f;h++){let d=(h-(f-1)/2)*3;l==="s"&&!d||o.arch(d,1.2,a+.03,1.8,3.4,i).box(.4,6,.25,d+1.5,.9,a+.05,i).box(.4,6,.25,d-1.5,.9,a+.05,i)}}),r.cyl(3.9,4.1,1.6,0,8.4,0,i,24);for(let o=0;o<12;o++)r.at(0,0,0,o*Y/6,a=>a.pane(0,9.2,4.12,1.1,1));r.dome(3.9,0,10,0,"#4f9187");for(let o=0;o<8;o++)r.at(0,10,0,o*Y/4,a=>a.add(new nn(3.92,.08,5,12,Y/2),0,0,0,s));r.finial(0,13.8,0,1.1).glow(15.8,.1,.1,0,6.88,5.4);for(let o of[-7.6,7.6])for(let a of[-4.6,4.6])r.finial(o,8.5,a,.9)});for(let r of[-2.6,2.6])n.cyl(.3,.35,4.6,r,.5,5,i,12);n.box(7,.35,3,0,.15,4.6,i).box(6.6,.7,3,0,5.1,4.4,i).box(6.8,.2,3.2,0,5.8,4.4,s).arch(0,.5,3.06,2,2.8,s).lamp(.34,0,4.3,4.4).sign("BALLROOM",5,.6,e,"#6b4a1e",0,5.45,5.94).box(2.4,.05,3,0,.16,6,"#8c2f3c");for(let r of[-7.4,-5,5,7.4])n.topiary(r,5.6,.8,.15)}var ha=["#e4586a","#f0b429","#ffffff","#a86bc8","#f08aa8"],Zl=(n,t,e,i,s,r=.15,o=1.7)=>{n.box(t,.4,e,i,r,s,"#a8653f").box(t-.2,.06,e-.2,i,r+.38,s,"#5a3d2a");for(let a=0;a<t*e*o;a++){let c=i+(ue()-.5)*(t-.4),l=s+(ue()-.5)*(e-.4),f=.2+ue()*.35;n.cyl(.03,.03,f,c,r+.42,l,"#3f8a4d",4).ball(.15+ue()*.07,c,r+.5+f,l,ve(ha),0)}},mx=(n,t,e,i,s,r,o=9)=>{for(let a=0;a<=o;a++){let c=a/o;n.lamp(.1,t+(i-t)*c,r-.6*Math.sin(c*Y),e+(s-e)*c)}};function gx(n,t){let e="#c27a55";if(!t){_e(n,18,15,"#7cbc5b"),n.box(11,.1,8,-1,.15,-1,e);for(let r=0;r<10;r++)n.box(11,.02,.06,-1,.25,-4.6+r*.8,"#a8643f");for(let r=0;r<5;r++)n.cyl(.6,.6,.08,-1+Math.sin(r)*.3,.15,3.8+r*.85,"#d9d4c6",9);for(let r=0;r<10;r++)n.box(.1,2.6,.08,-6+r*1.1,.2,-5.1,"#ffffff");for(let r=0;r<4;r++)n.box(10.1,.1,.08,-1,.7+r*.6,-5.06,"#ffffff");for(let r=0;r<34;r++)n.ball(.24+ue()*.2,-6+ue()*10,.5+ue()*2.3,-4.95,r%3?"#4f9a4a":ve(ha),0);Zl(n,1.3,7,-7.4,-1),Zl(n,1.3,7,5.4,-1),n.table(-3.6,-1.8,.25,"#2f5d46").table(1.6,-2,.25,"#2f5d46").table(-1,1.4,.25,"#2f5d46").parasol(-3.6,-1.8,"#2f5d46",.25).tree(7.4,-5,.8,.15);for(let[r,o]of[[-6.2,2.8],[4.2,2.8]])n.cyl(.07,.07,3.5,r,.15,o,"#2c363d",6);mx(n,-6.2,2.8,4.2,2.8,3.6,11),n.cyl(.12,.3,.9,6.4,.15,4.6,"#e9e4da",10).cyl(.65,.3,.22,6.4,1.05,4.6,"#e9e4da",16).cyl(.52,.52,.03,6.4,1.25,4.6,"#5cc3d6",16);for(let r=0;r<5;r++)n.bush(-7.6+r*1.1,6.4,.42,.15,ve(ha));return}_e(n,18,15,"#7cbc5b");let i="#eadfc6",s="#ffffff";n.hedge(17.4,.7,0,-7,.15).hedge(.7,13.4,-8.5,0,.15).hedge(6,.7,-5.7,7,.15).hedge(6,.7,5.7,7,.15),n.box(2.2,.06,14,0,.15,.2,i).box(16.2,.06,2,0,.15,.6,i).cyl(3.2,3.2,.07,0,.15,.6,i,28),n.at(-4.9,0,-3.7,0,r=>{r.cyl(2.7,2.8,.4,0,.15,0,"#e9e4da",8).box(1.4,.2,.7,1.6,.15,2.2,"#e9e4da");for(let o=0;o<8;o++){let a=(o+.5)*Y/4;r.cyl(.11,.11,2.8,2.35*Math.sin(a),.5,2.35*Math.cos(a),s,8),o!==0&&r.at(0,0,0,o*Y/4,c=>c.box(1.8,.08,.08,0,1.3,2.2,s).box(1.8,.5,.04,0,.6,2.2,s))}r.cyl(2.8,2.8,.25,0,3.3,0,s,8).cone(3.1,1.9,0,3.55,0,"#4f9187",8).finial(0,5.3,0,.8).lamp(.22,0,3,0),r.cyl(.5,.5,.08,0,1.2,0,s,12).cyl(.06,.16,.7,0,.5,0,"#55606a",6)}),n.at(4.7,0,-3.4,0,r=>{let o=new Re(1,1,.1,26);o.scale(3.2,1,2.3),r.add(o,0,.2,0,"#4fb0cf");for(let a=0;a<20;a++){let c=a*Y/10;r.ball(.32+ue()*.16,3.25*Math.cos(c),.4,2.35*Math.sin(c),ve(["#9aa19c","#8b918d","#b0b5ae"]),0)}for(let[a,c]of[[-2,.6],[-1.4,-1],[2,.9],[1.8,-.7]])r.cyl(.4,.4,.03,a,.27,c,"#4f9a4a",10).ball(.14,a,.38,c,"#f08aa8",0);r.slab([[-2.9,0],[-1.4,.75],[0,1],[1.4,.75],[2.9,0],[2.9,-.2],[1.4,.55],[0,.8],[-1.4,.55],[-2.9,-.2]].reverse(),1.3,0,0,0,Q);{let a=r.b[r.b.length-1];a.applyMatrix4(r.m.clone().invert()),a.rotateY(Y/2),a.translate(0,.3,0),a.applyMatrix4(r.m)}for(let a of[-.6,.6])for(let c of[-2.2,-1.1,0,1.1,2.2])r.box(.1,.8,.1,a,1.2-c*c*.16,c,Q)}),n.cyl(1.5,1.6,.5,0,.2,.6,"#e9e4da",20).cyl(1.25,1.25,.05,0,.67,.6,"#4fb0cf",20).cyl(.3,.5,1,0,.6,.6,"#e9e4da").cyl(.75,.2,.3,0,1.6,.6,"#e9e4da",14).finial(0,1.8,.6,.8);for(let[r,o]of[[-5.4,3.9],[5,3.9]])Zl(n,4.8,2.6,r,o,.15,2.2),n.topiary(r,o,.7,.5);for(let r=0;r<4;r++){let o=3.6+r*1.1;n.box(.14,2.7,.14,-1.35,.15,o,s).box(.14,2.7,.14,1.35,.15,o,s).at(0,2.8,o,0,a=>a.add(new nn(1.35,.09,5,12,Y),0,0,0,s));for(let a=0;a<11;a++){let c=a*Y/10;n.ball(.22+ue()*.14,1.4*Math.cos(c),2.85+1.4*Math.sin(c),o+(ue()-.5)*.7,a%2?"#4f9a4a":ve(ha),0)}}for(let[r,o]of[[-2.7,2.2],[2.7,2.2],[-2.7,-1],[2.7,-1]])n.cyl(.06,.12,1.6,r,.15,o,"#2c363d",6).lamp(.2,r,1.95,o);for(let r of[-1,1])n.at(r*7.3,.2,.6,-r*Y/2,o=>{o.box(1.8,.1,.5,0,.4,0,un).box(1.8,.5,.08,0,.6,-.26,un).box(.1,.4,.5,-.8,0,0,"#2c363d").box(.1,.4,.5,.8,0,0,"#2c363d")})}var Jl=(n,t,e)=>{n.cyl(.05,.3,1.7,t,.15,e,"#55606a",8);for(let i=0;i<3;i++)for(let s=0;s<4;s++)n.at(t,.65+i*.45,e,s*Y/2+.4,r=>r.box(.34,.3,.03,0,0,.24,ve([Q,Kt,Xt,"#ffffff","#5fb3c4"])))},Dr=(n,t,e,i,s,r,o)=>n.box(t,t*.8,t,e,i,s,r).box(t+.03,t*.82,t*.18,e,i,s,o).box(t*.18,t*.82,t+.03,e,i,s,o).ball(t*.14,e-t*.12,i+t*.9,s,o,1).ball(t*.14,e+t*.12,i+t*.9,s,o,1);function xx(n,t){let e="#2f4a5e";if(!t){_e(n),n.box(8.4,3.7,6.4,0,.15,-2,ns).box(8.6,.8,6.6,0,.15,-2,e),n.at(0,0,-2,Y/2,i=>i.slab([[-3.9,0],[3.9,0],[0,2.7]],9.4,0,3.8,0,Q));for(let i=0;i<9;i++)n.at(-4.2+i*1.05,0,-2,Y/2,s=>s.slab([[-3.98,.05],[0,2.86],[3.98,.05],[3.8,-.03],[0,2.66],[-3.8,-.03]],.1,0,3.8,0,"#b8321f"));n.at(-1.6,0,1.4,0,i=>{i.box(4.2,.9,1.2,0,.15,.3,e).box(4.4,.16,1.4,0,1.05,.3,"#ffffff").pane(0,2.1,.92,3.9,1.9).box(4.4,.2,1.4,0,3.05,.3,"#ffffff");for(let r of[-2,-.7,.7,2])i.box(.12,1.9,.14,r,1.15,.92,"#ffffff");i.at(2.02,0,.3,Y/2,r=>r.pane(0,2.1,.02,1.1,1.9));let s=7;for(let r=0;r<s;r++)i.slab([[0,0],[1.3,-.6],[1.3,-.85],[0,-.2]],4.6/s,0,0,0,r%2?Q:"#ffffff").fixLast(-2.3+(r+.5)*4.6/s,4,.8)}),n.door(2.6,.15,1.24,Q).lamp(.16,3.7,2.8,1.5),n.at(0,0,-2,Y/2,i=>i.win(0,1.5,4.22,1.8,1.4)),n.box(3.6,.9,.14,2.2,3.1,1.95,e).sign("GIFTS",3.4,.75,e,"#ffdf95",2.2,3.55,2.04),n.box(1.4,3,1.1,-2.4,4.2,-3.2,"#a8553f").box(1.6,.2,1.3,-2.4,7.2,-3.2,ns),Jl(n,5.4,2.4),Dr(n,.8,-5.6,.15,1.6,Xt,Kt),Dr(n,.55,-5.4,.15,2.7,Kt,Q),n.box(1.5,.05,1.2,2.6,.15,2.4,"#8c2f3c"),dn(n,4.2,1.9,.15,.9),n.tree(-7.2,-4,.7,.15);return}_e(n),n.box(15,4.6,9,0,.15,-2.2,ns).box(15.3,.8,9.3,0,.15,-2.2,e).box(15.6,.4,9.6,0,4.7,-2.2,"#ffffff").box(15,.1,9,0,5.1,-2.2,"#8b8f90").at(0,0,-2.2,0,i=>{i.sides(15.6,9.6,(s,r,o)=>{s.box(o,.7,.2,0,5.05,r-.1,e)}),i.at(7.5,0,0,Y/2,s=>{for(let r of[-2.6,0,2.6])s.arch(r,1.2,.03,1.6,1.9,"#ffffff")}).at(0,0,0,Y,s=>{for(let r of[-5,-1.7,1.7,5])s.win(r,1.4,4.52,1.8,1.9)})});for(let i of[-5,5])n.store(4.4,i,.75,2.4,Q,"#ffffff",2.4);n.box(5.6,7.2,3,0,.15,1.6,"#ffffff").pane(0,2.4,3.13,4.4,3.9).pane(0,5.6,3.13,4.4,1.6);for(let i of[-2.2,-.75,.75,2.2])n.box(.14,6.2,.16,i,.4,3.16,e);n.box(4.6,.3,.2,0,4.4,3.18,e).add(new Re(2.8,2.8,3.2,22,1,!1,-Y/2,Y).rotateX(-Y/2),0,7.35,1.6,"#8fc4d4").at(0,7.35,0,0,i=>{for(let s of[.02,1.6,3.2])i.add(new nn(2.85,.13,5,20,Y),0,0,s,"#ffffff");for(let s=1;s<6;s++){let r=-2.8+s*.933;i.box(.07,Math.sqrt(2.8*2.8-r*r),.05,r,0,3.22,e)}}),n.box(6.4,1.3,.3,0,5.1,3.5,e).box(6.6,.12,.4,0,6.4,3.5,Kt).box(6.6,.12,.4,0,5,3.5,Kt).sign("GIFTS",6,1.1,e,"#ffdf95",0,5.75,3.67);for(let i=0;i<9;i++)n.lamp(.12,-2.8+i*.7,6.62,3.6);n.at(4.8,5.2,-3,0,i=>{i.cyl(1.9,2.2,.8,0,0,0,un,20).cyl(1.95,1.95,.15,0,.8,0,Kt,20).cyl(1.7,1.7,.12,0,.95,0,"#ffffff",20).cyl(.34,.44,1.9,.3,1,0,"#ffffff",12).cyl(.4,.42,.4,.3,1.5,0,Q,12).cyl(.36,.38,.4,.3,2.3,0,Q,12).cone(.5,.5,.3,3,0,Q,12).pine(-.8,.1,.3,1).pine(.2,-1,.24,1),i.lamp(.2,.3,2.95,0);for(let s=0;s<10;s++)i.at(0,2.35,0,s*Y/5,r=>r.add(new nn(1.85,.035,4,20,Y*1.32).rotateZ(-Y*.16),0,0,0,"#d5eef5"));for(let s=0;s<26;s++){let r=ue()*6.28,o=ue()*1.4;i.ball(.07,o*Math.cos(r),1.3+ue()*2.2,o*Math.sin(r),"#ffffff",0)}}),n.ac(-4.6,5.2,-4),Jl(n,-3.3,4.6),Jl(n,3.3,4.6),Dr(n,1.1,-7,.15,4.4,Q,Kt),Dr(n,.7,-5.9,.15,5.2,Xt,"#ffffff"),Dr(n,.6,-6.9,1.03,4.4,Kt,Q),n.box(2.6,.05,3,0,.15,5,"#8c2f3c"),ma(n,7,4.6,.15);for(let i of[-1.9,1.9])n.topiary(i,6.3,.7,.15)}var bx={bfast:["Breakfast room",sx],pool:["Pool",rx],conf:["Meeting rooms",ox],dine:["Restaurant",ax],roof:["Rooftop bar",cx],spa:["Spa",lx],gym:["Gym",fx],park:["Parking garage",hx],kids:["Kids club",ux],lounge:["Executive lounge",dx],ball:["Ballroom",px],garden:["Garden terrace",gx],shop:["Gift shop",xx]},af={motelWorn:["Worn motel","Starter",n=>pu(n,!1)],motelNew:["Refreshed motel","Starter",n=>pu(n,!0)],inn:["Corner inn","Starter",E2],business:["Business hotel","Starter",A2],grand:["Palace hotel","Old money",R2],chateau:["Chateau","Old money",P2],manor:["Country manor","Old money",I2],gatehouse:["Gatehouse inn","Old money",H2],skybridge:["Sky pool towers","Modern",L2],stacked:["Stacked boutique","Modern",U2],designMotel:["Design motel","Modern",W2],deco:["Art deco tower","City style",D2],corner:["Corner hotel","City style",N2],walkUp:["Walk-up hotel","City style",X2],resort:["Beach tower","Resort",C2],palazzo:["Mediterranean palace","Resort",O2],lodge:["Mountain lodge","Alpine",F2],skiInn:["Ski inn","Alpine",B2],summitLodge:["Summit lodge","Alpine",z2],bungalows:["Beach bungalows","Resort",k2],officeShop:["Rooms above a shop","Your office",Y2],officeFloor:["A floor downtown","Your office",Z2],towerRent:["Tower, rented","Your office",n=>mu(n,!1)],towerOwn:["Tower, bought","Your office",n=>mu(n,!0)],bank:["Bank","Places",J2],chalet:["Ski chalet","Places",V2],clockHall:["Clock hall","Places",G2],ballpark:["Ballpark","Places",Q2],auction:["Auction house","Places",q2],cityHall:["City hall","Places",$2],library:["Library you gave","Places",K2],hospital:["Hospital wing you gave","Places",j2],ribbon:["Ribbon cutting","Big moments",tx],moving:["Moving day","Big moments",ex],signLift:["Your sign goes up","Big moments",nx],...Object.fromEntries(Object.entries(bx).flatMap(([n,[t,e]])=>[[n,[t,"Add-ons",i=>e(i,!1)]],[n+"2",[t+", improved","Add-ons",i=>e(i,!0)]]])),cafe:["Coffee house","Buildings",n=>{_e(n,12,14),n.box(10,7.6,9,0,.15,-1.5,"#5b7f86").box(10.2,.4,9.2,0,4,-1.5,"#f3ead6"),n.at(0,0,-1.5,0,t=>t.roof(10,9,7.7,"#f3ead6").grid(10,9,4.2,1,3,{gap:3,ww:1.5,wh:1.8}).ac(-2,8.2,-1)),n.store(4.6,-2.2,.15,3.05,"#8a5a34").store(1.9,3.8,.15,3.05,"#8a5a34").door(1.55,.15,3.05,"#8a5a34").sign("COFFEE",4,.8,"#3a2a22","#fff3cf",-2,4.75,3.2),n.table(-3.6,5,.15,"#8a5a34").table(0,5.2,.15,"#8a5a34").parasol(-3.6,5,"#8a5a34",.15),n.cyl(.6,.45,1.1,3.4,8.8,1.6,"#ffffff",16).cyl(.5,.5,.05,3.4,9.85,1.6,"#6b3f22",16).add(new nn(.32,.09,6,12),4.1,9.35,1.6,"#ffffff").box(1.6,.15,1.6,3.4,8.65,1.6,"#8a5a34"),n.bush(4.8,4.2,.5,.15,"#f0b429")}],shops:["Row of shops","Buildings",n=>{_e(n,26,15),[[-8.5,8,7.4,"#d98f6c",Q,"BOOKS"],[0,9,10.4,"#e8d7b4",Xt,"MARKET"],[8.6,8.2,7.4,"#8fa7b5","#2c5d8f","FLOWERS"]].forEach(([t,e,i,s,r,o],a)=>n.at(t,0,-1.5,0,c=>{c.box(e,i,10,0,.15,0,s).box(e+.1,.4,10.1,0,3.9,0,"#f3ead6").grid(e,10,4.1,i>9?2:1,3,{gap:2.4,ww:1.2,wh:1.7,on:"sn"+(a===2?"e":a?"":"w")}).roof(e,10,i+.1,"#f3ead6"),c.ac(ue()*3-1.5,i+.55,-2),c.store(e-2.6,-.9,.15,5.05,r).door(e/2-1,.15,5.05,r).sign(o,3.6,.7,r,"#ffffff",-.6,4.65,5.2)}));for(let t=0;t<4;t++)n.box(1,.5,.7,6+t*1.2,.15,5.6,"#8a5a34").bush(6+t*1.2,5.6,.4,.6,["#e4586a","#f0b429","#ffffff","#a86bc8"][t]);for(let t=0;t<3;t++){n.box(1,.7,.8,-2.6+t*1.2,.15,5.6,"#a98560");for(let e=0;e<6;e++)n.ball(.17,-2.9+t*1.2+e%3*.3,.95,5.45+(e>2)*.3,[Q,"#f08a24","#79b34a"][t],0)}}],townhouses:["Townhouses","Buildings",n=>{_e(n,26,15),["#b8674a","#d9b778","#8f5a48","#a9b5a0"].forEach((t,e)=>n.at(-9.6+e*6.4,0,-1.5,0,i=>{let s=10.6+e%2*.8;i.box(6.3,s,10,0,.15,0,t).box(6.4,.9,10.1,0,.15,0,"#cfc4b0").box(6.5,.5,10.4,0,s,0,"#f3ead6").box(6,.2,9.6,0,s+.5,0,"#777d80");for(let r=0;r<3;r++)r?i.win(-1.7,1.9+r*3.2,5.02,1.2,1.8).win(1.7,1.9+r*3.2,5.02,1.2,1.8):i.win(1.3,1.9,5.02,1.8,1.9).box(2.2,.4,.4,1.3,1.4,5.3,"#6f4428").bush(.8,5.4,.3,1.7,"#e4586a").bush(1.8,5.4,.3,1.7,"#e4586a"),i.at(0,0,0,Y,o=>o.win(-1.5,1.9+r*3.2,5.02,1.2,1.6).win(1.5,1.9+r*3.2,5.02,1.2,1.6));i.door(-1.7,1.2,5.05,ve([Q,"#2f5d46",ke])).box(2.2,.3,1,-1.7,3.8,5.4,"#f3ead6");for(let r=0;r<4;r++)i.box(1.7,.28,.4,-1.7,.15+(3-r)*.26,5.2+r*.4,"#d9d2c5").box(1.7,(3-r)*.26,.4,-1.7,.15,5.2+r*.4,"#c9c1b2");i.box(.9,1.7,.9,2,s+.5,-3,"#8f4731").lamp(.14,-.75,3,5.3),e===3&&i.at(0,0,0,Y/2,r=>{for(let o=0;o<3;o++)r.win(-2,1.9+o*3.2,3.17,1.2,1.7).win(2,1.9+o*3.2,3.17,1.2,1.7)})}));for(let t of[-6.4,0,6.4])n.tree(t,6,.7,.15)}],office:["Office tower","Buildings",n=>{_e(n,20,18);let t=14;n.box(15,t*3.1+5,13,0,.15,-1,"#4b7c98").box(16,4.6,14,0,.15,-1,"#dfe8ea"),n.at(0,0,-1,0,e=>{e.sides(15,13,(i,s,r)=>{let o=Math.round(r/1.9);for(let a=0;a<t;a++){i.box(r+.2,.28,.3,0,5+a*3.1,s,"#dfe8ea");for(let c=0;c<o;c++)i.pane((c-(o-1)/2)*r/o,6.8+a*3.1,s+.04,r/o-.25,2.4)}for(let a=0;a<=o;a++)i.box(.14,t*3.1,.26,-r/2+a*r/o,5,s,"#dfe8ea")}),e.roof(15,13,t*3.1+5.1,"#dfe8ea").ac(-3,t*3.1+5.6,-2).ac(0,t*3.1+5.6,-2).box(5,2.4,4,3.6,t*3.1+5.5,-1,"#b7c4c8").cyl(.08,.14,7,4,t*3.1+7.9,-1,Q,6).lamp(.2,4,t*3.1+15,-1),e.sides(16,14,(i,s,r)=>{for(let o=0;o<4;o++)i.pane((o-1.5)*r/4,2.4,s+.04,r/4-.5,3.6)})}),n.box(5,.3,2.6,0,3.6,7.2,ke);for(let e of[-7.5,7.5])n.box(2,.6,2,e,.15,7.7,"#c9c1b0").tree(e,7.7,.65,.6)}],flats:["Apartments","Buildings",n=>{_e(n,22,17,"#8fbf6b"),n.box(22,.06,3,0,.15,6.9,kn).box(18,19.4,11,0,.15,-1.5,"#e2c9a6").box(18.2,.8,11.2,0,.15,-1.5,"#b99a70"),n.at(0,0,-1.5,0,t=>{t.grid(18,11,.6,6,3.15,{gap:3,ww:1.4,wh:1.7,on:"enw"}).roof(18,11,19.5,"#a5583c").ac(3,20,-2);for(let e=0;e<6;e++)for(let i=0;i<5;i++){let s=-7.2+i*3.6,r=.5+e*3.15;!e&&i===2||(e&&i%2===0?(t.box(3.1,.2,1.5,s,r,6.2,"#f7f0e2").rail(3,s,r+.2,6.85,"#a5583c").pane(s,r+1.3,5.54,1.9,2.2).box(.08,2.2,.1,s,r+.2,5.56,"#fff"),ue()>.4&&t.bush(s+1,6.4,.3,r+.2,ve(["#e4586a","#f0b429"]))):t.win(s,r+1,5.52,1.4,1.7))}t.cyl(1.7,1.7,2.6,-5.5,21,-1.5,"#a98560",14).add(new _n(2,1.2,14),-5.5,24.2,-1.5,"#6f5a44");for(let[e,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.box(.2,1.4,.2,-5.5+e,19.8,-1.5+i,"#6f4428");t.door(-.55,.3,5.6,"#2f5d46").door(.55,.3,5.6,"#2f5d46").box(3.6,.3,1.8,0,2.9,6.3,"#a5583c")}),n.tree(-9,6,.8,.15).tree(9,6,.75,.15)}],gas:["Gas station","Buildings",n=>{_e(n,24,17,ss),n.box(9,3.9,6.5,-6,.15,-4.6,"#f3ead6").box(9.4,.8,6.9,-6,4,-4.6,Q).ac(-7,4.8,-5).pane(-7.4,2,-1.3,4.4,2.4).box(.1,2.4,.1,-7.4,.8,-1.27,"#fff").door(-3.4,.15,-1.25,ke).sign("SNACKS",3.6,.6,Q,"#fff3cf",-6.6,4.4,-1.13),n.box(14,.9,8,3.6,5,2.4,"#ffffff").box(14.1,.35,8.1,3.6,5.15,2.4,Q);for(let t of[-.6,7.8]){n.box(.5,4.9,.5,t,.15,2.4,"#cfd6d8").box(3.4,.2,1.4,t,.15,2.4,"#d9d2c5");for(let e of[-1,1])n.box(.8,1.7,.7,t+e,.35,2.4,Q).box(.6,.5,.74,t+e,1.2,2.4,"#24343f");n.lamp(.25,t+1.5,4.95,2.4).lamp(.25,t-1.5,4.95,2.4)}n.at(3.4,.15,4.6,0,t=>Ye(t,"#2c5d8f")),n.box(.3,6,.3,10.8,.15,7,"#cfd6d8").box(2.6,2.6,.3,10.2,5.5,7,"#ffffff").sign("GAS",2.4,1.4,Q,"#ffffff",10.2,7.2,7.17,.34)}],sedan:["Car","Vehicles",n=>Ye(n,Q)],taxi:["Taxi","Vehicles",n=>{Ye(n,"#f0b51f"),n.box(.35,.25,.9,-.2,1.62,0,"#ffffff");for(let t of[.97,-.97])for(let e=0;e<12;e++)n.box(.18,.14,.02,-1.2+e*.2,.78+e%2*.14,t,"#22272c")}],shuttle:["Hotel shuttle","Vehicles",n=>{n.slab([[-2.9,.4],[2.9,.4],[2.95,1.3],[2.3,2.5],[2.1,2.6],[-2.9,2.6]],2.1,0,0,0,"#ffffff",.08).box(5.7,.35,2.14,0,.85,0,Xt);for(let t of[1.07,-1.07])for(let e=0;e<5;e++)n.box(.85,.8,.04,-2.3+e*.98,1.5,t,"#2b3f4c");n.slab([[2.96,1.35],[2.36,2.42],[2.42,2.44],[3,1.37]],1.8,.02,0,0,"#2b3f4c"),os(n,1.9,1.05),n.box(.06,.22,.4,2.97,.8,.7,"#fff7d6").box(.06,.22,.4,2.97,.8,-.7,"#fff7d6").box(2.4,.3,1.5,-.6,2.6,0,"#cfd6d8").brand("STARLITE",2.6,.34,Xt,"#ffffff",0,1.03,1.1)}],truck:["Delivery truck","Vehicles",n=>{n.box(4.4,2.5,2.2,-1.1,.75,0,"#f3ead6").box(4.42,.4,2.22,-1.1,1.6,0,"#e07a2e").slab([[1.2,.45],[3,.45],[3.05,1.3],[2.5,2.3],[1.2,2.3]],2,0,0,0,"#e07a2e",.07);for(let t of[1.02,-1.02])n.box(.8,.7,.04,1.9,1.4,t,"#2b3f4c");n.slab([[3.06,1.35],[2.56,2.2],[2.62,2.22],[3.11,1.37]],1.7,.02,0,0,"#2b3f4c").box(6,.25,1.8,-.2,.5,0,"#3a4147"),os(n,2,1.05)}],guest:["Guest with suitcase","People",n=>{ua(n,"#e9a820","#2c4a66","#6b4026","#c68a5e"),n.box(.42,.6,.24,.55,.1,.1,Q).box(.05,.5,.05,.42,.7,.1,"#55606a").box(.05,.5,.05,.68,.7,.1,"#55606a").box(.3,.05,.05,.55,1.18,.1,"#55606a").cyl(.33,.33,.04,0,1.68,0,"#f3e2b8",14).cyl(.2,.22,.16,0,1.7,0,"#f3e2b8",12)}],bellhop:["Bellhop with cart","People",n=>{ua(n,Q,"#24303a","#2c221e","#8d5b3c"),n.cyl(.17,.17,.16,0,1.68,0,Q,12).box(.06,.5,.02,0,.92,.19,Kt),n.at(1.4,0,0,0,t=>{t.box(1.5,.1,.8,0,.22,0,"#8c2f3c");for(let e of[-.7,.7]){t.cyl(.035,.035,1.4,e,.3,0,Kt,6);for(let i of[-.3,.3])t.ball(.11,e*.85,.11,i,"#22272c",1)}t.add(new nn(.7,.035,5,14,Y),0,1.7,0,Kt).box(.55,.5,.4,-.3,.32,0,"#2c5d8f").box(.45,.36,.4,.32,.32,0,"#a98560").box(.4,.3,.35,-.25,.82,0,Xt)})}],housekeeper:["Housekeeper with cart","People",n=>{ua(n,Xt,Xt,"#8b8b8b","#f0c9a4"),n.box(.36,.5,.05,0,.72,.27,"#ffffff").at(1.3,0,0,0,t=>{t.box(1.2,.8,.6,0,.2,0,"#e6e4dc").box(1.24,.06,.64,0,1,0,"#8b9498").box(.45,.28,.45,-.3,1.06,0,"#ffffff").box(.4,.2,.4,.3,1.06,0,"#a9d9e0").cyl(.05,.05,.3,.1,1.06,.2,"#5fae52",6).box(.3,.7,.5,.75,.3,0,"#e9a820");for(let e of[-.45,.45])t.ball(.1,e,.1,.25,"#22272c",1).ball(.1,e,.1,-.25,"#22272c",1)})}],tree:["Street tree","Street",n=>n.box(2.2,.12,2.2,0,0,0,"#8a6a48").tree(0,0,1,.1)],palm:["Palm","Street",n=>n.palm(0,0,1)],pine:["Pine","Street",n=>n.pine(0,0,1)],lamp:["Street lamp","Street",n=>n.cyl(.22,.3,.5,0,0,0,"#2c363d").cyl(.07,.1,4.4,0,.5,0,"#2c363d",8).box(1.8,.08,.08,0,4.7,0,"#2c363d").cyl(.1,.26,.22,-.85,4.45,0,"#2c363d").cyl(.1,.26,.22,.85,4.45,0,"#2c363d").lamp(.22,-.85,4.36,0).lamp(.22,.85,4.36,0).ball(.13,0,5,0,Kt)],bench:["Bench and planter","Street",n=>{for(let t=0;t<4;t++)n.box(2.2,.07,.13,0,.48,-.22+t*.16,"#a8713f");for(let t=0;t<3;t++)n.box(2.2,.13,.06,0,.66+t*.18,-.33,"#a8713f");for(let t of[-.9,.9])n.box(.08,.48,.6,t,0,0,"#2c363d").box(.08,.7,.07,t,.48,-.37,"#2c363d");n.box(1.1,.6,.9,2,0,0,"#c9c1b0").bush(2,0,.55,.55,"#e4586a")}],fountain:["Fountain","Street",n=>{n.cyl(3.8,4,.8,0,0,0,"#efe6d3",28).cyl(3.4,3.4,.06,0,.76,0,"#4fb9d3",28).cyl(.4,.7,1.7,0,.7,0,"#efe6d3",14).cyl(1.8,.5,.5,0,2.3,0,"#efe6d3",20).cyl(1.6,1.6,.04,0,2.79,0,"#7fd3e4",20).cyl(.2,.35,1,0,2.7,0,"#efe6d3").cyl(.8,.25,.35,0,3.6,0,"#efe6d3",16).ball(.26,0,4.15,0,Kt);for(let t=0;t<8;t++){let e=t*Y/4;n.at(0,0,0,e,i=>i.slab([[1.7,2.7],[2.2,2.5],[2.5,1.7],[2.6,.8],[2.45,.8],[2.3,1.7],[2.05,2.35],[1.7,2.55]],.16,0,0,0,"#c9eff6"))}}],busstop:["Bus stop","Street",n=>{n.box(5,.12,2,0,0,0,kn);for(let t of[-2.2,2.2])n.box(.12,2.6,.12,t,.12,-.8,"#2c363d").box(.12,2.6,.12,t,.12,.5,"#2c363d");n.box(5,.14,1.9,0,2.7,-.1,Xt).box(4.2,1.9,.05,0,.5,-.82,"#a9d9e0").box(2.8,.1,.5,-.5,.55,-.5,"#a8713f").box(.1,.45,.4,-1.6,.12,-.5,"#2c363d").box(.1,.45,.4,.6,.12,-.5,"#2c363d").box(.1,3.2,.1,2.9,0,.7,"#2c363d").sign("BUS",.9,.7,"#2c5d8f","#ffffff",2.9,2.9,.77,.14)}],hydrant:["Hydrant and mailbox","Street",n=>{n.cyl(.2,.22,.7,0,0,0,Q).dome(.21,0,.7,0,Q).cyl(.28,.28,.07,0,.1,0,Q).box(.62,.16,.16,0,.4,0,"#cfd6d8"),n.box(.75,1,.65,1.6,.25,0,"#2c5d8f").add(new Re(.325,.325,.75,14,1,!1,0,Y).rotateZ(Y/2),1.6,1.25,0,"#2c5d8f").box(.5,.07,.05,1.6,1.1,.33,"#16283a");for(let t of[1.3,1.9])for(let e of[-.25,.25])n.box(.07,.25,.07,t,0,e,"#16283a")}],crane:["Tower crane","Building work",n=>{n.box(5,.8,5,0,0,0,"#aeb1ad");let t="#f0b51f",e=(i,s,r)=>{for(let o=0;o<i;o++)r(o,s)};for(let i of[-.7,.7])for(let s of[-.7,.7])n.box(.18,34,.18,i,.8,s,t);for(let i=0;i<17;i++)for(let s=0;s<4;s++)n.at(0,.8+i*2,0,s*Y/2,r=>r.box(1.4,.1,.1,0,0,.7,t).slab([[-.7,0],[-.58,0],[.7,2],[.58,2]],.08,0,0,.7,t));n.box(2.4,.5,2.4,0,34.8,0,"#55606a").box(1.6,1.9,1.5,1.3,35.3,1.2,"#ffffff").pane(1.3,36.4,1.98,1.2,1),n.box(26,.16,.16,10,35.4,.6,t).box(26,.16,.16,10,35.4,-.6,t).box(24,.16,.16,9,37,0,t);for(let i=0;i<13;i++)n.slab([[0,0],[.14,0],[1,1.6],[.86,1.6]],.1,-2.8+i*2,35.4,.3,t).slab([[1,1.6],[1.14,1.6],[2,0],[1.86,0]],.1,-2.8+i*2,35.4,.3,t).box(.1,.1,1.2,-2.8+i*2,35.4,0,t);n.box(.3,4.6,.3,0,35.3,0,t).box(7,.3,1.4,-5,35.3,0,t).box(2.4,2.2,1.6,-7.4,33.4,0,"#8b9498").slab([[0,0],[.1,0],[15,-2.8],[14.8,-2.8]],.08,0,39.8,0,"#3a4147").slab([[0,0],[-.1,0],[-7.6,-4.2],[-7.4,-4.2]],.08,0,39.8,0,"#3a4147").box(.07,14,.07,17,21.4,0,"#3a4147").box(1,.5,.5,17,21,0,Q).box(3.6,.3,.5,17,19.6,0,"#d8553e").lamp(.22,0,40.1,0)}],site:["Hotel being built","Building work",n=>{Ee(n,"#b89a72");for(let t=0;t<5;t++)if(n.box(26,.4,14,0,.15+t*3.3,-3,"#c4c6c2"),t<4)for(let e=0;e<6;e++)for(let i of[-9,-3,3])n.box(.6,3,.6,-12+e*4.8,.5+t*3.3,i,"#aeb1ad");for(let t=0;t<6;t++)for(let e of[-9,-3,3])for(let i of[-.15,.15])n.box(.06,1.5,.06,-12+t*4.8+i,13.7,e,"#a5583c");for(let t=0;t<5;t++)n.box(4,2.9,.3,-9.6+t*4.8,.55,-9.7,"#d98f6c").box(4,2.9,.3,-9.6+t*4.8,.55,3.7,t%2?"#d98f6c":"#e8d7b4");for(let t=0;t<3;t++)n.box(4,2.9,.3,-9.6+t*4.8,3.85,3.7,"#d98f6c");for(let t=0;t<=8;t++)for(let e of[5,6.4])n.cyl(.07,.07,15,-13+t*3.25,.15,e,"#e07a2e",6);for(let t=1;t<5;t++)n.box(26.4,.14,1.4,0,t*3,5.7,"#b48a5e").box(26.4,.08,.08,0,t*3+1.1,6.4,"#e07a2e");for(let t=0;t<4;t++)n.slab([[0,0],[.12,0],[3.25,3],[3.13,3]],.08,-13+t*6.5,.15+t*3,6.5,"#e07a2e");n.sides(41,31,(t,e,i)=>{for(let s=0;s<i/4-1;s++)t.box(3.9,1.6,.12,-i/2+2.1+s*4,.15,e,s%2?"#ffffff":Xt)}),n.box(6,2.7,2.6,15.5,.15,6,"#2c5d8f").box(6.1,.2,2.7,15.5,2.85,6,"#ffffff").at(15.5,0,6,0,t=>t.win(-1.5,1.1,1.32,1.3,1).door(1.5,.15,1.32,"#ffffff")),n.add(new _n(2.4,1.7,10),-15,1,10.5,"#d9b778").box(3,.9,1.6,-9,.15,11,"#a5583c").box(2.6,.8,1.4,-9,1.05,11,"#b8674a");for(let t=0;t<6;t++)n.box(5,.2,.3,0,.15+Math.floor(t/3)*.25,10.5+t%3*.5,"#c99a5e")}]};function os(n,t,e){for(let i of[-t,t])for(let s of[-e,e])n.add(new Re(.4,.4,.24,14).rotateX(Y/2),i,.4,s-Math.sign(s)*.08,"#22272c").add(new Re(.2,.2,.26,10).rotateX(Y/2),i,.4,s-Math.sign(s)*.07,"#cfd6d8")}function Ye(n,t){n.slab([[-2.15,.35],[2.15,.35],[2.2,.75],[1.95,.98],[1.05,1.08],[-1.7,1.12],[-2.15,1]],1.86,0,0,0,t,.08).slab([[-1.65,1.05],[1.15,1.05],[.5,1.62],[-1.15,1.62]],1.62,0,0,0,"#2b3f4c",.05).box(1.55,.07,1.5,-.33,1.63,0,t).box(.09,.55,1.68,-.3,1.07,0,t),os(n,1.35,.92);for(let e of[-.62,.62])n.box(.07,.16,.36,2.22,.68,e,"#fff7d6").box(.07,.16,.36,-2.22,.78,e,"#b3261a");n.box(.08,.14,1.7,2.2,.4,0,"#cfd6d8")}function ua(n,t,e,i,s){for(let r of[-.11,.11])n.box(.17,.68,.2,r,.05,0,e).box(.18,.08,.3,r,0,.04,"#2a2422");n.cyl(.2,.26,.62,0,.7,0,t,10).ball(.2,0,1.52,0,s,2).add(new qi(.215,12,6,0,Y*2,0,Y*.5),0,1.54,-.03,i);for(let r of[-.3,.3])n.cyl(.065,.06,.55,r,.72,.03,t,7).ball(.07,r,.7,.03,s,1)}var Eu={motelWorn:1,motelNew:1,inn:2,business:3,gatehouse:1,manor:2,grand:3,chateau:3,designMotel:1,stacked:2,skybridge:3,walkUp:1,corner:2,deco:3,bungalows:1,palazzo:2,lodge:2,resort:3,skiInn:1,summitLodge:3};function Au(n){n.forEach((t,e)=>{typeof t!="string"&&(af[t.id]=[t.name,"City style of its own",t.draw],Eu[t.id]=e+1,Iu[t.id]=t.wall,t.roof&&(ql[t.id]=t.roof))})}var _u={roof:[0,.14,0,14,3.4,11,.5],roof2:[0,.14,0,14,3.6,11,.55],park:[0,.14,-3,17,3.2,7,.4],park2:[0,.14,0,17.3,8.9,14.3,.45]},eb=Object.entries(af).map(([n,[t,e]])=>({id:n,name:t,group:e,size:Eu[n]})).sort((n,t)=>n.group===t.group&&n.size&&t.size?n.size-t.size:0);function qe(n){Zs=11+n.length*97+n.charCodeAt(0);let t=new ye;return af[n][2](t),_u[n]&&t.room(..._u[n]),t.done(n)}var _x={round:null,square:[[-2,0],[2,0],[2,4.4],[-2,4.4]],cut:[[-1.1,0],[1.1,0],[2.1,1],[2.1,3.4],[1.1,4.4],[-1.1,4.4],[-2.1,3.4],[-2.1,1]],lean:[[-2.3,0],[1.5,0],[2.3,4.4],[-1.5,4.4]],peak:[[-2,0],[2,0],[2,3.6],[1.1,4.7],[-1.1,4.7],[-2,3.6]],tilt:[[-2,.15],[2,-.15],[2,4.1],[-2,4.4]]};function xa(n,t=1){let e=_x[n.plate]||Array.from({length:20},(l,f)=>{let h=f*Y/10,d=Math.cos(h),u=Math.sin(h);return[2.1*Math.sign(d)*Math.abs(d)**.55,2.2+2.2*Math.sign(u)*Math.abs(u)**.55]}),i=new ye;i.box(1.5,.3,1.5,0,0,0,"#c9c1b0").box(.45,3.4,.45,0,0,0,"#2c363d").at(0,3.2,0,0,l=>l.slab(e.map(([f,h])=>[f*1.09,2.2+(h-2.2)*1.09]),.5,0,0,0,"#ffffff"));let s=i.done("plate"),r=new Gs(new ci(e.map(l=>new xt(...l)))),o=r.attributes.position,a=r.attributes.uv;for(let l=0;l<o.count;l++)a.setXY(l,o.getX(l)/5+.5,(o.getY(l)+.3)/5);r.translate(0,3.2,.27);let c=new Le(r,nf(1,1,(l,f,h)=>{l.fillStyle=n.color,l.fillRect(0,0,f,h),n.mark&&da(l,n.mark,f/2,h*.5,f*.054,"#ffffff")}));return c.name="sign",c.receiveShadow=!0,s.add(c),s.rotation.y=Y/4,s.scale.setScalar(t),s}var Cu=n=>nf(1,1,(t,e,i)=>{t.fillStyle=n.color,t.fillRect(0,0,e,i),n.mark&&da(t,n.mark,e/2,i*.5,e*.07,"#ffffff")});function Js(n,t){let e=new Set;if(n.traverse(i=>{let s=i.userData.sign;if(!s||!s.kind)return;let r=s.kind==="hotel",o=String((r?t.name:t.company||t.name)||s.text).toUpperCase();r&&s.h>s.w*1.6&&(o=o.replace(/^THE /,"")),r||(o=s.text.replace(Wn,o));let a=r||s.bg===Q||s.bg===ke;i.material=wu({...s,text:o,bg:a&&t.color||s.bg,fg:a?"#ffffff":s.fg,logo:a?t.mark:null}),r||e.add(i.parent)}),t.color)for(let i of e)/^(office|tower|signLift)/.test(i.name)&&Ru(i.getObjectByName("body"),Q,t.color);return n}function Ru(n,t,e){let i=n.geometry=n.geometry.clone(),s=i.attributes.color,r=new oe(t),o=new oe(e);for(let a=0;a<s.count;a++){let c=s.getX(a)/r.r;c>.5&&c<1.02&&Math.abs(s.getY(a)-r.g*c)<.012&&Math.abs(s.getZ(a)-r.b*c)<.012&&s.setXYZ(a,Math.min(1,o.r*c),Math.min(1,o.g*c),Math.min(1,o.b*c))}}var Iu={motelWorn:"#b9a88b",motelNew:ns,inn:"#a9573d",business:"#c96a35",gatehouse:"#d8cbb0",manor:"#a4553f",grand:"#ecd9b2",chateau:"#e9e2d2",designMotel:"#b27a45",stacked:"#b27a45",skybridge:"#2d4a5c",walkUp:"#8f4a3a",corner:"#9c4a38",deco:"#e6d6b4",bungalows:"#fff6e3",palazzo:"#f2c99a",lodge:di,skiInn:di,summitLodge:di,resort:Xt},cf=(n,t,e)=>{let i=n.getObjectByName("body");return Ru(i,Iu[t],e),i.userData.own=1,n};function Pu(n){let t=n.getObjectByName("body"),e=t.geometry=t.geometry.clone(),i=e.attributes.color;t.userData.own=1;for(let s=0;s<i.count;s++){let r=i.getX(s),o=i.getY(s),a=i.getZ(s),c=(r+o+a)/3*.62;i.setXYZ(s,r*.5+c*.5,o*.5+c*.47,a*.5+c*.4)}return n}function Or(n){n.traverse(t=>{t.name==="sign"&&t.material!==t.userData.shared&&(jl.delete(t.material),t.material.map.dispose(),t.material.dispose())})}var ui={w:71.6,d:36.8,x:14.8,z:0};var yx=.78,Lu=n=>[28.7+n%2*14.5,.15,-12+Math.floor(n/2)*12],ql={inn:[0,17.4,-3,.74],business:[-3,59.1,-5,1],corner:[9,36.2,-2.4,.78],stacked:[-2,53.8,-7,.76],skybridge:[14,83.8,-7,.68],grand:[12,37.3,-9,.8]};var ts={},yu=n=>{let t=(ts[n]=ts[n]||qe(n)).clone();return t.traverse(e=>{e.name==="sign"&&(e.userData.shared=e.material)}),t};function vx(n){Zs=77;let t=new ye;t.box(29.4,.15,ui.d,35.9,0,0,Xn).box(42.2,.14,(ui.d-32)/2,0,0,17.2,kn).box(42.2,.14,(ui.d-32)/2,0,0,-17.2,Xn).box(.5,.8,ui.d-.4,50.4,.1,0,"#3f8a4d");for(let e=0;e<6;e++)if(!n.has(e)){let[i,s,r]=Lu(e);t.tree(i-3+e%3*2,r-1,.85,s,1).bush(i+3.4,r+2,.6,s,ve(["#e4586a","#ffffff","#f0b429"]))}return t.done("strip")}var Mx={bakery:["BAKERY","#e9b46a","#c4452f"],bookshop:["BOOKS","#4d6b8a","#e9b949"],"shoe repair shop":["SHOES","#b5654a","#2f5d46"],laundromat:["WASH","#7fb7c4","#2c5d8f"],diner:["DINER","#d8dee0","#d63d2a"],"flower shop":["FLOWERS","#e7a3a8","#3f8a4d"],"hardware store":["TOOLS","#8c9a5b","#7a4a2c"],"barber shop":["BARBER","#f0e2c6","#2c5d8f"],"camera shop":["CAMERAS","#5f5a6e","#e9a820"],"tea room":["TEA","#a8c49a","#8c4a6b"],"record store":["RECORDS","#b0587a","#24303a"]};function Sx(n){let t=new ye;if(Zs=5+n.length*31,n==="parking lot"){t.box(13,.2,11,0,0,0,"#5a6068");for(let f=0;f<5;f++)t.box(.16,.03,4.4,-5.4+f*2.7,.2,-2.6,"#f3e9c8");for(let[f,h]of[[-4,"#c4452f"],[1.4,"#f3ead6"],[4.1,"#2c5d8f"]])t.box(1.9,.8,4,f,.5,-2.6,h).box(1.7,.7,2.1,f,1.3,-2.9,"#33424b");return t.box(1.9,2.3,1.9,5,.2,3.6,"#e9b949").box(2.4,.25,2.4,5,2.5,3.6,"#ffffff").sign("PARKING",5,1.5,"#2c5d8f","#ffffff",-2.6,3.4,4.6).box(.2,3.2,.2,-2.6,0,4.5,"#55606a"),t.done("shop")}let[e,i,s]=Mx[n],r=n.length%3?2:1,o=4.9+r*3,a=12.4,c=9,l=-.6;t.box(13.4,.2,11.4,0,0,0,"#e3dac6").box(a,o,c,0,.2,l,i),t.store(a-1,0,.3,l+c/2+.03,s,"#ffffff",2.3),t.box(a+.3,.3,.5,0,5.6,l+c/2,"#ffffff").sign(e,9.6,1.6,s,s==="#e9b949"||s==="#e9a820"?"#24303a":"#fff6e2",0,4.75,l+c/2+.3);for(let f=0;f<r;f++){for(let h of[-4.1,0,4.1])t.win(h,6.2+f*3,l+c/2+.03,1.5,1.6);t.at(a/2,0,l,Y/2,h=>{for(let d of[-2.4,2.4])h.win(d,6.2+f*3,.03,1.4,1.6)})}return r===1?t.at(0,o+.2,l,Y/2,f=>f.gable(c+.9,a+.8,3,0,0,0,s)):t.at(0,0,l,0,f=>f.roof(a,c,o+.2,s).ac(3,o+.6,-1.6)),t.box(1,1.8,1,-3.8,o+(r===1?1.6:.5),l-1.6,"#8c4a3a"),t.box(1.3,.6,.7,-5.2,.2,4.9,"#7a5636").bush(-5.2,4.9,.55,.7,"#e4586a").box(1.3,.6,.7,5.2,.2,4.9,"#7a5636").bush(5.2,4.9,.55,.7,"#f0b429"),t.done("shop")}var wx=[[43.2,11.4],[28.7,11.4]],Tx=[58.6,11];function lf(n,t=[],e=!0){t.forEach((s,r)=>{let o=r===t.length-1,a="shop-"+s;if(!o&&!e)return;let c=(ts[a]=ts[a]||Sx(s)).clone();c.traverse(h=>{h.name==="sign"&&(h.userData.shared=h.material)});let[l,f]=o?Tx:wx[t.length-2-r];c.position.set(l,.1,f),c.name="next",n.add(c)});let i=t.length?"yard":"grounds";if(!ts[i]){Zs=23;let s=new ye,r=!t.length;s.box(14.6,.12,r?36.8:19,58.4,0,r?0:-8.6,r?"#7ccc4e":"#8fae6a");for(let[o,a]of r?[[55,-12],[61,-7],[56,0],[62,6],[57,13]]:[[54,-13],[62,-11],[58,-5]])s.tree(o,a,.95,.1);r||s.box(14.4,1.3,.2,58.4,.1,-18,"#e9ddc4").box(.2,1.3,18.6,65.6,.1,-8.7,"#e9ddc4").box(3,2.4,2.6,62.6,.1,-15,"#a5795a").box(3.4,.3,3,62.6,2.5,-15,"#5a4636"),ts[i]=s.done(i)}n.add(ts[i].clone())}function Uu(n,t=[],e=[],i=null,s=null){let r=new Je,o=new Set;r.name="plot-"+n;let a=yu(n);a.name="hotel",r.add(a);let c=0;for(let l of t){let f=yu(e.includes(l)?l+"2":l);if(f.name="addon-"+l,l==="roof"&&ql[n]){let[h,d,u,m]=ql[n];f.position.set(h,d,u),f.scale.setScalar(m)}else{if(c>5)continue;let[h,d,u]=Lu(c);if(o.add(c++),f.position.set(h,d,u),f.scale.setScalar(yx),l==="roof"){f.position.y+=4.3,f.scale.setScalar(.86);let m=new ye;m.box(12.2,4.3,9.6,h,d,u,"#d9cdb6").box(12.6,.3,10,h,d+4.05,u,"#ffffff").door(h-3.6,d,u+4.84,Q);for(let x of[-.8,2,4.6])m.win(h+x,d+1.2,u+4.83,1.6,1.7);m.at(h+6.1,0,u,Y/2,x=>x.win(-2,d+1.2,.03,1.6,1.7).win(2,d+1.2,.03,1.6,1.7)),r.add(m.done("terrace"))}}r.add(f)}if(s){let l=c<5;if(l)for(let f=0;f<s.length-1;f++)o.add(5-(s.length-2-f?1:0));lf(r,s,l)}if(r.add(vx(o)),i){Js(a,i);let l=xa(i);if(l.position.set(-19.2,.14,17),r.add(l),i.flag){let f=xa({plate:"square",...i.flag},.72);f.name="flag",f.position.set(-14.6,.14,17),r.add(f)}}return r}var Pi=Math.PI/2,rb=94,ob=44,Ln=(n,t)=>[n+38.8,t+21.4,0],Ks=(n,t)=>[n+21.4,t+52,Pi],ff=(n,t,e,i,s)=>{let r=e===s;return{len:r?i-t:s-e,d:n,at:(a,c)=>r?[t+a,e+c,0]:[t+c,s-a,Pi]}};function ab(n,t){let e=new Tt.CatmullRomCurve3(t.map(([o,a])=>new Tt.Vector3(o,0,a)),!1,"centripetal"),i=Math.max(8,Math.round(e.getLength()/4));e.arcLengthDivisions=i*4;let s=e.getSpacedPoints(i).map(o=>[o.x,o.z]),r=e.getLength();return{d:n,len:r,P:s,at:(o,a)=>{let c=Math.max(0,Math.min(i-.001,o/r*i)),l=Math.floor(c),f=c-l,[h,d]=s[l],[u,m]=s[l+1],x=Math.atan2(d-m,u-h);return[h+(u-h)*f+a*Math.sin(x),d+(m-d)*f+a*Math.cos(x),x]}}}function cb(n,t,e,i,s,r=0){let o=[],a=[];for(let f=0;f<=60;f++){let h=t.len*f/60;o.push(t.at(h,r-e/2)),a.push(t.at(h,r+e/2))}let c=[];for(let f=0;f<60;f++)for(let h of[o[f],a[f],a[f+1],o[f],a[f+1],o[f+1]])c.push(h[0],i,h[1]);let l=new Tt.BufferGeometry;return l.setAttribute("position",new Tt.Float32BufferAttribute(c,3)),l.computeVertexNormals(),n.raw(l,s)}var Nu=(n,t)=>({roads:t.filter(e=>e[4]>6&&e[5]!==void 0&&Math.hypot(e[2]-e[0],e[3]-e[1])>90).map(e=>ff(e[5],...e)),walks:n.flatMap(e=>{let i=(s,r)=>t.reduce((o,a)=>{let c=Math.max(0,a[0]-s,s-a[2])+Math.max(0,a[1]-r,r-a[3]);return a[5]!==void 0&&c<o[0]?[c,a[5]]:o},[1e9,0])[1];return[...e[2]-e[0]>60?[ff(i((e[0]+e[2])/2,e[3]),e[0]+3,e[3]-1.6,e[2]-3,e[3]-1.6)]:[],...e[3]-e[1]>60?[ff(i(e[2],(e[1]+e[3])/2),e[2]-1.6,e[1]+3,e[2]-1.6,e[3]-3)]:[]]})}),as=([n,t,e,i])=>[[n,t],[e,t],[e,i],[n,i]];function Fr(n,t){let e=[];return n.forEach((i,s)=>{let r=c=>{let l=Math.hypot(c[0]-i[0],c[1]-i[1]),f=Math.min(t,l/2.2)/l;return[i[0]+(c[0]-i[0])*f,i[1]+(c[1]-i[1])*f]},o=r(n[(s+n.length-1)%n.length]),a=r(n[(s+1)%n.length]);for(let c=0;c<=5;c++){let l=c/5;e.push([0,1].map(f=>(1-l)**2*o[f]+2*l*(1-l)*i[f]+l*l*a[f]))}}),e}function hf(n,t){let e=0;n.forEach((r,o)=>{let a=n[(o+1)%n.length];e+=r[0]*a[1]-a[0]*r[1]});let i=e>0?1:-1,s=(r,o)=>{let a=Math.hypot(o[0]-r[0],o[1]-r[1]);return[(o[1]-r[1])/a*i,-(o[0]-r[0])/a*i]};return n.map((r,o)=>{let a=s(n[(o+n.length-1)%n.length],r),c=s(r,n[(o+1)%n.length]),l=t/Math.max(.3,1+a[0]*c[0]+a[1]*c[1]);return[r[0]+(a[0]+c[0])*l,r[1]+(a[1]+c[1])*l]})}var Ou=(n,t)=>{let e=new Tt.ShapeGeometry(new Tt.Shape(n.map(([i,s])=>new Tt.Vector2(i,-s))));return e.rotateX(-Pi),e.translate(0,t,0),e},Br=n=>new Tt.MeshStandardMaterial({color:n,roughness:.95}),Yn=(n,t,e,i)=>{let s=new Tt.Mesh(Ou(t,e),i.isMaterial?i:Br(i));return s.receiveShadow=!0,n.add(s),s};function Ex(n,t,e,i,s,r){let o=[],a=[];t.forEach((f,h)=>{let d=t[(h+1)%t.length],u=o.length/3;o.push(f[0],e,f[1],d[0],e,d[1],d[0],i,d[1],f[0],i,f[1]),a.push(...r?[u,u+1,u+2,u,u+2,u+3]:[u,u+2,u+1,u,u+3,u+2])});let c=new Tt.BufferGeometry;c.setAttribute("position",new Tt.Float32BufferAttribute(o,3)),c.setIndex(a),c.computeVertexNormals();let l=new Tt.Mesh(c,Br(s));return l.material.side=Tt.DoubleSide,n.add(l),l}function uf(n,t,{road:e="#5a6068",stone:i="#b9ad98",shoal:s="#49b3c6",deep:r=-2.6,corner:o=9,reach:a=7}={}){let c=s?t.map(l=>Yn(n,Fr(hf(l,a),o+6),r+.2,s)):[];for(let l of t){let f=Fr(l,o);Ex(n,f,r,.1,i),Yn(n,f,.02,e)}return c}function Fu(n,t,e="#d8d0c1",i=5){let s=[],r=[];for(let c of t){let l=Ou(Fr(as(c),i),.17),f=s.length/3,h=l.attributes.position;for(let d=0;d<h.count;d++)s.push(h.getX(d),h.getY(d),h.getZ(d));for(let d of l.index.array)r.push(d+f)}let o=new Tt.BufferGeometry;o.setAttribute("position",new Tt.Float32BufferAttribute(s,3)),o.setIndex(r),o.computeVertexNormals();let a=new Tt.Mesh(o,Br(e));return a.receiveShadow=!0,n.add(a),a}function Bu(n,t,e,{color:i="#f3e9c8",dash:s=!0,zebra:r=!0}={}){let o=new Tt.Object3D,a=[],c=(d,u)=>!t.some(m=>d>m[0]&&d<m[2]&&u>m[1]&&u<m[3]),l=d=>d[1]===d[3],f=(d,u,m,x=1,g=1)=>a.push([d,u,m,x,g]);if(s)for(let d of e){let u=l(d),m=d[4],x=m/2+2,g=u?d[2]-d[0]:d[3]-d[1];if(!(m<10))for(let p=4;p<g;p+=8){let y=u?d[0]+p:d[0],b=u?d[1]:d[1]+p,_=u?c(y,b-x):c(y-x,b),R=u?c(y,b+x):c(y+x,b);if(!(_&&R))for(let T of m>16?[-.45,.45]:[0])f(u?y:y+T,u?b+T:b,u?0:Pi,m>16?2.6:1,m>16?.9:1)}}if(r){for(let d of e)if(l(d)){for(let u of e)if(!l(u)&&u[0]>d[0]-u[4]/2-3&&u[0]<d[2]+u[4]/2+3&&d[1]>u[1]-d[4]/2-3&&d[1]<u[3]+d[4]/2+3)for(let m of[-1,1]){let x=d[1]+m*(d[4]/2+3.4),g=u[0]+m*(u[4]/2+3.4),p=2,y=(b,_)=>{for(let R=0;R<Math.round(b/2)-1;R++)_(-b/2+2+R*2)};x>u[1]&&x<u[3]&&!c(u[0]-u[4]/2-p,x)&&!c(u[0]+u[4]/2+p,x)&&y(u[4],b=>f(u[0]+b,x,Pi,1,3.4)),g>d[0]&&g<d[2]&&!c(g,d[1]-d[4]/2-p)&&!c(g,d[1]+d[4]/2+p)&&y(d[4],b=>f(g,d[1]+b,0,1,3.4))}}}if(!a.length)return null;let h=new Tt.InstancedMesh(new Tt.PlaneGeometry(3,.25).rotateX(-Pi),Br(i),a.length);return a.forEach(([d,u,m,x,g],p)=>{o.position.set(d,.12,u),o.rotation.y=m,o.scale.set(x,1,g),o.updateMatrix(),h.setMatrixAt(p,o.matrix)}),h.receiveShadow=!0,n.add(h),h}var Du={walls:["#e8dcc4","#c98f6b","#a9573d","#d9c39a","#b9c4c4","#8f5a45","#efe6d3","#c7a27c","#9aa7a0","#d8b7a0"],trims:["#ffffff","#f3ead6","#5a6068","#ffffff"],roofs:["#8c4a3a","#5a4a44","#6b737b","#a5533a"],awn:["#c4452f","#1d8f94","#e9a820","#2f5d46"],pitch:.45,shop:.6,top:"#9a9d99",floor:3.1};function Ax(n,t,e,i,s,r=Du){let o={...Du,...r},a=y=>y[t()*y.length|0],c=Math.max(1,Math.round(s*(.75+t()*.5))),l=o.floor,f=c*l+1.2,h=a(o.walls),d=a(o.trims),u=c<5&&t()<o.pitch,m=o.kind||"brick",x=m==="glass";n.box(e,f,i,0,0,0,h),m==="cabin"&&n.box(e+.3,.5,i+.3,0,0,0,"#8b8f8a");let g=(y,b,_)=>{let R=Math.max(2,Math.round(b/(x?4:3.1))),T=b/R,I=t()<o.shop?1:0;for(let E=I;E<c;E++)if(x){y.box(b-.8,l*.62,.06,0,.9+E*l,_,"#4d7486");for(let v=0;v<R;v++)y.pane(-b/2+T*(v+.5),.9+E*l+l*.31,_+.06,T-.7,l*.55)}else for(let v=0;v<R;v++)y.pane(-b/2+T*(v+.5),2.1+E*l,_+.04,m==="adobe"?1.1:1.5,m==="adobe"?1.2:1.7);if(m==="timber"){for(let E=0;E<=c;E++)y.box(b+.1,.26,.14,0,Math.min(f-.3,E*l+.5),_,"#4f3626");for(let E=0;E<=R;E++)y.box(.24,f,.14,-b/2+E*T,0,_,"#4f3626")}else if(m==="cabin")for(let E=.7;E<f;E+=.75)y.box(b+.2,.12,.12,0,E,_,"#5b3a24");else if(m==="adobe")for(let E=0;E<R;E++)y.box(.3,.3,.7,-b/2+T*(E+.5),f-1.1,_+.3,"#6b4a30");else if(c>2&&!x)for(let E=1;E<c;E+=2)y.box(b+.16,.22,.16,0,E*l+.5,_,d)};g(n,e,i/2),n.at(0,0,0,Pi,y=>g(y,i,e/2)),t()<o.shop&&n.box(e-.8,2.2,.1,0,.3,i/2+.03,"#33424b").box(e-.4,.25,1.4,0,2.7,i/2+.7,a(o.awn));let p=a(o.roofs);if(u&&m==="villa")n.hip(e+1.2,i+1.2,2.2,Math.max(1,Math.abs(e-i)),0,f,0,p);else if(u){let y=m==="nordic"||m==="timber"?.55:.3,b=e>i,_=b?i:e;n.at(0,f,0,b!==(m==="timber"||m==="nordic")?Pi:0,R=>{let T=m==="timber"||m==="nordic",I=T?e:_,E=T?i:b?e:i;R.gable(I+.9,E+.7,I*y,0,0,0,p)}),t()<.6&&n.box(.9,2.4,.9,e*.25,f+.4,-i*.2,"#8c5a48")}else n.box(e+.5,.7,i+.5,0,f,0,m==="adobe"?h:d).box(e-.3,.1,i-.3,0,f+.66,0,o.top),e>8&&m!=="adobe"&&(n.box(2,1.2,1.6,e*.2-1,f+.7,-i*.15,"#c9cfd1").box(3,2,2.6,-e*.22,f+.7,-i*.2,h),o.garden&&t()<o.garden&&n.box(e*.5,.3,i*.4,e*.1,f+.72,i*.2,"#5fae52"))}function zu(n,t,[e,i,s,r],o,a,{wide:c=13,deep:l=12,gap:f=.8,y:h=.15,yard:d=3}={}){let u=Math.max(1,Math.floor((r-i)/(l+d))),m=(r-i)/u;for(let x=0;x<u;x++)for(let g=e;g<s-5;){let p=Math.min(c*(.75+t()*.6),s-g);s-g-p<7&&(p=s-g);let y=Math.min(l,m-1)*(.88+t()*.12),b=1+Math.floor(t()*99999);n.kit(_=>Ax(_,vn(b),p-f,y,o,a),g+p/2,i+m*(x+1)-y/2-.8,0,h),g+=p}}function qs(n,t,e,i,s,r,o,a=.15,c=1,l){let f=Math.hypot(i-t,s-e);for(let h=o/2;h<f;h+=o){let d=t+(i-t)*h/f,u=e+(s-e)*h/f;(!l||!l(d,u))&&n(r,d,u,h,a,c)}}function lb(n,t,{lamp:e="lamp",step:i=24,tree:s,every:r=13,s:o=.8,skip:a}={}){for(let[c,l,f,h]of t)e&&f-c>26&&qs(n,c+4,h-1.4,f-4,h-1.4,e,i,.15,1,a),e&&h-l>26&&qs(n,f-1.4,l+4,f-1.4,h-4,e,i,.15,1,a),s&&(qs(n,c+6,h-2.6,f-6,h-2.6,s,r,.1,o,a),qs(n,f-2.6,l+6,f-2.6,h-6,s,r,.1,o,a))}var yn=(n,t,e,i,s,r="#f3ead6",o=1.1)=>{let a=Math.hypot(i-t,s-e),c=Math.max(1,Math.round(a/6)),l=e===s;n.box(l?a:.16,.14,l?.16:a,(t+i)/2,o,(e+s)/2,r);for(let f=0;f<=c;f++)n.box(.24,o+.1,.24,t+(i-t)*f/c,0,e+(s-e)*f/c,r)},df=(n,t,{stone:e="#e6dcc6",post:i="#d8cbb0",road:s="#5a6068",arches:r=Math.max(1,Math.round(n/11))}={})=>o=>{o.box(n,1,t,0,-.8,0,"#6b6f73").box(n,.05,t-2.6,0,.22,0,s);for(let a of[-1,1]){o.box(n,1.3,.7,0,.2,a*(t/2-.35),e).box(n,1.5,.5,0,-1.4,a*(t/2-.1),e);for(let c=0;c<r;c++)o.box(n/r*.66,1.5,.2,-n/2+(c+.5)*n/r,-2.7,a*(t/2+.1),"#33454f");for(let c=0;c<=r;c++)o.box(1.4,3.4,1.4,Cx(-n/2+c*n/r,n/2-.8),-2.6,a*(t/2-.1),i);for(let c of[-n/2+1,n/2-1])o.box(1.8,3.4,1.8,c,0,a*(t/2-.3),i).lamp(.5,c,4,a*(t/2-.3))}},Cx=(n,t)=>Math.max(-t,Math.min(t,n)),pn=[-249,-160,145,170],$s=n=>-128+51*n;function Rx(n={},t={},e=[0,1,2],i=[]){let s=[86,-86,0],r=[...i.map(f=>[...f.from,f.to,1,f.small]),...[0,1,2,3].map(f=>[-226,$s(f)-25.5,-142,$s(f)+25.5,n["w"+f]]),[-249,$s(4)-25.5,-132,$s(5)+30,n.big],...[0,1,2].map(f=>[s[f]-43,$s(e[f]*2+1)-25.5,s[f]+43,$s(e[f]*2+1)+25.5,n["b"+f]])],{n:o=0,e:a=0,s:c=0,w:l=0}=t;return(f,h,d)=>{for(let x of r)if((!x[6]||d)&&f>x[0]&&f<x[2]&&h>x[1]&&h<x[3])return x[5]?x[4]:x[4]?[x[4][0]-(x[0]===-249?-195:(x[0]+x[2])/2),x[4][1]-(x[1]+x[3]-(x[0]===-249?4.5:0))/2]:null;if(f>pn[0]&&f<pn[2]&&h>pn[1]&&h<pn[3])return null;let u=h>pn[1]&&h<pn[3],m=f>pn[0]&&f<pn[2];return[u||t.all?f<=pn[0]?-l:f>=pn[2]?a:0:0,m||t.all?h<=pn[1]?-o:h>=pn[3]?c:0:0]}}function Ix(n,t,e,i=pn){let s=new Tt.Matrix4,r=new Tt.Vector3,o=[];n.updateMatrixWorld(!0),n.traverse(c=>{if(c.isPoints||c.isLine){let E=c.geometry,v=E.attributes.position;if(!v||!v.count)return;E.computeBoundingBox();let M=E.boundingBox;if(M.max.x-M.min.x<8)return;for(let L=0;L<v.count;L++){r.fromBufferAttribute(v,L);let X=e(r.x,r.z,1);X?v.setXYZ(L,r.x+X[0],r.y,r.z+X[1]):v.setY(L,-900)}v.needsUpdate=!0,E.computeBoundingSphere();return}if(c.isInstancedMesh){let E=0,v=c.frustumCulled,M=c.instanceColor&&c.instanceColor.array;for(let L=0;L<c.count;L++){c.getMatrixAt(L,s);let X=e(s.elements[12],s.elements[14],1);if(X)s.elements[12]+=X[0],s.elements[14]+=X[1];else{if(v)continue;s.elements[13]=-900}let z=v?E++:L;c.setMatrixAt(z,s),c.userData.list&&s.toArray(c.userData.list,L*16),M&&z!==L&&M.copyWithin(z*3,L*3,L*3+3)}if(v&&(c.count=E,c.userData.all&&(c.userData.all=E),!E)){c.visible=!1,c.userData.empty=1;return}c.computeBoundingSphere();return}if(!c.isMesh)return;let l=c.geometry;if(c.userData.dress){let E=l.attributes.position,v=l.index&&l.index.array,M=v?v.length:E.count,L=z=>(r.fromBufferAttribute(E,z).applyMatrix4(c.matrixWorld),r.x>i[0]&&r.x<i[2]&&r.z>i[1]&&r.z<i[3]),X=[];for(let z=0;z<M;z+=3){let Z=v?[v[z],v[z+1],v[z+2]]:[z,z+1,z+2];Z.some(L)||X.push(...Z)}l.setIndex(X);return}l.computeBoundingBox();let f=l.boundingBox.clone().applyMatrix4(c.matrixWorld);if(c.userData.fixed)return;if(f.max.x-f.min.x<70&&f.max.z-f.min.z<48||c.name==="sign"){let E=e((f.min.x+f.max.x)/2,(f.min.z+f.max.z)/2);E?(c.position.x+=E[0],c.position.z+=E[1],c.updateMatrix()):o.push(c);return}let d=l.attributes.position,u=Math.max(f.max.x-f.min.x,f.max.z-f.min.z)>700,m=l.index&&l.index.array,x=new Uint8Array(d.count),g=new Float32Array(d.count*2),p=E=>Math.abs(g[E[0]*2]-g[E[1]*2])+Math.abs(g[E[0]*2]-g[E[2]*2])+Math.abs(g[E[0]*2+1]-g[E[1]*2+1])+Math.abs(g[E[0]*2+1]-g[E[2]*2+1])>.5,y=c.matrixWorld.clone().invert(),b=l.clone().attributes.position;for(let E=0;E<d.count;E++){r.fromBufferAttribute(d,E).applyMatrix4(c.matrixWorld);let v=e(r.x,r.z);if(!v){x[E]=1;continue}g[E*2]=v[0],g[E*2+1]=v[1],r.x+=v[0],r.z+=v[1],r.applyMatrix4(y),b.setXYZ(E,r.x,r.y,r.z)}let _=l.clone();_.setAttribute("position",b),_.userData={};let R=[],T=m?m.length:d.count;for(let E=0;E<T;E+=3){let v=m?[m[E],m[E+1],m[E+2]]:[E,E+1,E+2];(!(x[v[0]]||x[v[1]]||x[v[2]]||p(v))||u&&!(x[v[0]]&&x[v[1]]&&x[v[2]])&&T<200)&&R.push(...v)}if(!R.length){o.push(c);return}let I=R[0];for(let E=0;E<d.count;E++)x[E]&&b.setXYZ(E,b.getX(I),b.getY(I),b.getZ(I));_.setIndex(R),_.computeBoundingSphere(),_.boundingBox=null,c.geometry=_});for(let c of o)c.removeFromParent();if(!t)return()=>{};t.userData.move=n.userData.move=e;let a=t.children.filter(c=>!c.isInstancedMesh&&!c.isPoints).map(c=>{let l=new Tt.Group;return t.remove(c),l.add(c),t.add(l),l});return()=>{for(let c of a){let l=c.children[0],f=l&&e(l.position.x,l.position.z);f?c.position.set(f[0],0,f[1]):l&&c.position.set(0,-900,0)}}}var fb=(n,t)=>e=>{let i=new Tt.Mesh(new Tt.BoxGeometry(1,1,1),Br("#ffffff")),s=n({...e,streets:()=>(e.town.add(i),i)}),r=Rx(t.to,t.out,t.order,t.extra),o=i.material;i.removeFromParent();let a=Ix(e.town,s.group,r,t.gap),c=e.bag(120),l={},f=(u,m,x,g=0,p=.15,y=1)=>c.add(l[u]=l[u]||(typeof u=="string"?qe(u):u),m,x,g,p,y),h=t.draw({...e,road:o,B:c,put:f,rnd:vn(t.seed||41),group:s.group,was:s})||{};c.done(),h.curb&&Object.hasOwn(i,"onBeforeRender")&&(h.curb.onBeforeRender=i.onBeforeRender);let d=(...u)=>{s.move(...u),a(),h.move&&h.move(...u)};return{...s,curb:h.curb||i,move:d,mood:u=>{s.mood(u);for(let[m,x]of h.tint||[])m.material.color.set(x[u.season]);h.mood&&h.mood(u)}}};var Tt={Group:Je,Mesh:Le,InstancedMesh:Zi,Points:ko,PointsMaterial:Tr,LineSegments:Xo,LineBasicMaterial:wr,Object3D:Ue,Color:oe,Vector2:xt,Vector3:O,Matrix4:pe,BufferGeometry:we,BufferAttribute:Oe,Float32BufferAttribute:ne,MeshStandardMaterial:sn,MeshBasicMaterial:Ci,Shape:ci,Path:zs,ShapeGeometry:Gs,ExtrudeGeometry:Vs,BoxGeometry:$e,CylinderGeometry:Re,ConeGeometry:_n,SphereGeometry:qi,IcosahedronGeometry:li,PlaneGeometry:Rn,CircleGeometry:Ji,RingGeometry:ta,TorusGeometry:nn,LatheGeometry:Qo,TubeGeometry:ea,CatmullRomCurve3:Ar,DoubleSide:An,AdditiveBlending:Ro};var js=[-86,0,86],Mn=n=>-128+51*n,pf=-184,mf=[2,0,1],mn=(n,t,e)=>Math.max(t,Math.min(e,n)),Vu=(n,t,e)=>n+(t-n)*e,Gu=(n,t,e)=>{let i=mn((e-n)/(t-n),0,1);return i*i*(3-2*i)},Px=(n,t)=>Math.sin(n*.051+t*.023)*Math.cos(t*.047-n*.019)+.5*Math.sin(n*.13+1.7)*Math.cos(t*.117),vn=(n=9)=>()=>(n=n*16807%2147483647)/2147483647,Hu=(n,t="x")=>{let e=new ye;return n(e),e.done(t)},zr=n=>Hu(n).getObjectByName("body").geometry;function mb({x0:n=-588,x1:t=504,z0:e=-602,z1:i=546,step:s=14,parts:r=3,height:o,tint:a,skip:c}){let l=new Tt.Group,f=new Tt.Color,h=[],d=Math.round((t-n)/s),u=Math.round((i-e)/s),m=(x,g)=>{let p=n+x*s,y=e+g*s;return[p,o(p,y)-.12,y]};for(let x=0;x<r;x++)for(let g=0;g<r;g++){let p=[],y=[[],[],[],[]],b=(I,E,v)=>{let M=(I[0]+E[0]+v[0])/3,L=(I[2]+E[2]+v[2])/3;if(c&&c(M,L))return;let X=(I[1]+E[1]+v[1])/3,z=(Math.max(I[1],E[1],v[1])-Math.min(I[1],E[1],v[1]))/s,Z=.95+.05*Px(M*3,L*3);p.push(...I,...E,...v),y.forEach((st,$)=>{f.set(a($,M,L,X,z));for(let ut=0;ut<3;ut++)st.push(f.r*Z,f.g*Z,f.b*Z)})};for(let I=Math.floor(d*x/r);I<Math.floor(d*(x+1)/r);I++)for(let E=Math.floor(u*g/r);E<Math.floor(u*(g+1)/r);E++){let v=m(I,E),M=m(I,E+1),L=m(I+1,E+1),X=m(I+1,E);b(v,M,L),b(v,L,X)}if(!p.length)continue;let _=new Tt.BufferGeometry;_.setAttribute("position",new Tt.Float32BufferAttribute(p,3)),_.computeVertexNormals();let R=y.map(I=>new Tt.Float32BufferAttribute(I,3));_.setAttribute("color",R[0]);let T=new Tt.Mesh(_,new Tt.MeshStandardMaterial({vertexColors:!0,roughness:.96}));T.receiveShadow=!0,T.userData.dress=R,l.add(T),h.push(T)}return l.look=x=>{for(let g of h)g.geometry.setAttribute("color",g.userData.dress[x])},l}function Wu(n,t=190){let e=new Map,i=new Tt.Object3D,s=new Tt.Vector3;return{add(r,o=0,a=0,c=0,l=.2,f=1){typeof r=="string"&&(r=qe(r)),i.position.set(o,l,a),i.rotation.set(0,c,0),i.scale.setScalar(f),i.updateMatrix();for(let h of r.children){if(h.name==="sign"){let m=new Tt.Mesh(h.geometry,h.material);m.name="sign",m.applyMatrix4(i.matrix),m.receiveShadow=!0,n.add(m);continue}let d=h.geometry.clone().applyMatrix4(i.matrix);d.computeBoundingSphere(),s.copy(d.boundingSphere.center);let u=[h.name,Math.floor(s.x/t),Math.floor(s.z/t)].join();e.has(u)||e.set(u,[]),e.get(u).push(d)}return this},kit(r,o,a,c,l,f){return this.add(Hu(r),o,a,c,l,f)},done(){for(let[r,o]of e){let a=r.split(",")[0],c=o.length>1?Pn(o):o[0];if(a==="lit"){let f=c.index.array.slice(),h=f.length/6,d=vn(h+3),u=Array.from({length:h},(m,x)=>x);for(let m=h-1;m>0;m--){let x=Math.floor(d()*(m+1));[u[m],u[x]]=[u[x],u[m]]}u.forEach((m,x)=>c.index.array.set(f.subarray(m*6,m*6+6),x*6))}let l=new Tt.Mesh(c,Hn[a]);if(l.name=a,l.castShadow=a==="body"||a==="lamps",l.receiveShadow=a!=="lit",n.add(l),o.length>1)for(let f of o)f.dispose()}e.clear()}}}function gb(n,t,e,{cell:i=220,material:s=Hn.body,shadow:r=!0}={}){let o=[...new Set(e.map(u=>u[4]||0))],a=s.side===0&&!s.transparent&&!e.some(u=>Array.isArray(u[3])),c=(Array.isArray(t)?t:[t]).map(u=>a&&e.length?Ql(u,o.length>6?null:o.map(m=>new Tt.Vector3(rn.x*Math.cos(m)-rn.z*Math.sin(m),rn.y,rn.x*Math.sin(m)+rn.z*Math.cos(m)))):u),l=new Map,f=new Tt.Object3D,h=new Tt.Color,d=[];for(let u of e){let m=Math.floor(u[0]/i)+","+Math.floor(u[2]/i);l.has(m)||l.set(m,[]),l.get(m).push(u)}for(let u of l.values()){let m=new Tt.InstancedMesh(c[0],s,u.length);u.forEach(([x,g,p,y=1,b=0,_],R)=>{f.position.set(x,g,p),f.rotation.set(0,b,0),Array.isArray(y)?f.scale.set(...y):f.scale.setScalar(y),f.updateMatrix(),m.setMatrixAt(R,f.matrix),_&&m.setColorAt(R,h.set(_))}),m.castShadow=r,a&&r&&tf(m),m.receiveShadow=!0,m.computeBoundingSphere(),n.add(m),d.push(m)}return{meshes:d,look(u){if(c.length>1)for(let m of d)m.geometry=c[u]},show(u){for(let m of d)m.visible=u}}}function xb(n,t,e,{material:i=Hn.body,colors:s}={}){let r=new Tt.InstancedMesh(t,i,e),o=new Tt.Object3D;if(r.frustumCulled=!1,o.rotation.order="YXZ",n.add(r),s){let a=new Tt.Color;for(let c=0;c<e;c++)r.setColorAt(c,a.set(s[c%s.length]))}r.set=(a,c,l,f,h=0,d=1,u=0,m=0)=>{let x=n.userData.move;if(x&&l>-400){let g=x(c,f);g?(c+=g[0],f+=g[1]):l=-900}o.position.set(c,l,f),o.rotation.set(m,h,u),Array.isArray(d)?o.scale.set(...d):o.scale.setScalar(d),o.updateMatrix(),r.setMatrixAt(a,o.matrix)},r.flush=()=>{r.instanceMatrix.needsUpdate=!0};for(let a=0;a<e;a++)r.set(a,0,-500,0,0,0);return r}function bb(n,{n:t=220,color:e="#ffffff",size:i=3,speed:s=8,wind:r=0,opacity:o=.9,high:a=130}={}){let c=vn(5),l=new Tt.BufferGeometry,f=new Float32Array(t*3);for(let d=0;d<t;d++)f.set([(c()-.5)*300,c()*a,(c()-.5)*300],d*3);l.setAttribute("position",new Tt.BufferAttribute(f,3));let h=new Tt.Points(l,new Tt.PointsMaterial({color:e,size:i,sizeAttenuation:!1,transparent:!0,opacity:o,depthWrite:!1}));return h.frustumCulled=!1,n.add(h),h.fall=(d,u,m)=>{if(!h.visible)return;h.position.set(u,0,m);let x=l.attributes.position;for(let g=0;g<t;g++){let p=x.getY(g)-d*s*(.8+g%5*.1),y=x.getX(g)+d*r;p<0&&(p+=a),y>150&&(y-=300),x.setXYZ(g,y,p,x.getZ(g))}x.needsUpdate=!0},h}var _b=(n,t="#24303a",e="#f0c9a4",i)=>zr(s=>{s.box(.42,.8,.3,0,0,0,t).cyl(.24,.33,.75,0,.75,0,n,6).ball(.24,0,1.68,0,e,0).ball(.25,0,1.8,-.04,"#4a3427",0),i&&i(s)}),yb=(n,{trunk:t="#7a5636",bare:e=!1,tall:i=1}={})=>zr(s=>{let r=Array.isArray(n)?n:[n];if(s.cyl(.16,.3,2.4*i,0,0,0,t,5),e){for(let o=0;o<5;o++)s.at(0,2*i,0,o*1.26,a=>a.slab([[0,0],[.16,0],[1.3,2.3],[1.2,2.35]],.12,0,0,0,t));return}s.ball(1.6,0,3.4*i,0,r[0],0).ball(1.2,.8,4.2*i,-.3,r[1]||r[0],0).ball(1.1,-.7,4.3*i,.4,r[2]||r[0],0)}),vb=(n="#2f7350",t="#286546")=>zr(e=>{e.cyl(.2,.26,1.4,0,0,0,"#6b4a30",5);for(let i=0;i<3;i++)e.cone(2.1-i*.55,2.7,0,1+i*1.6,0,i%2?n:t,7)}),Mb=(n="#3f9a56",t="#58b566",e=7)=>zr(i=>{i.cyl(.17,.3,e,0,0,0,"#a98560",5);for(let s=0;s<9;s++){let r=new Tt.BufferGeometry,o=s%3*.12,a=[[0,.1,0],[1.6,.75-o,.5],[1.6,.75-o,-.5],[3.5,-.75-o*3,0],[1.6,1-o,0]],c=[0,1,4,0,4,2,1,3,4,4,3,2];r.setAttribute("position",new Tt.Float32BufferAttribute(c.flatMap(l=>a[l]),3)),r.computeVertexNormals(),r.rotateY(s*.698+.2),i.add(r,0,e,0,s%2?n:t)}});function Xu(n,t,e=.85){let i=new Tt.Mesh(typeof t=="function"?zr(t):t,new Tt.MeshBasicMaterial({vertexColors:!0}));return i.power=s=>{i.material.color.setScalar(s),i.visible=s>0},i.power(e),n.add(i),i}function Vr(n,t,e=.5){let i=[],s=[],r=new Tt.Color,o=[[0,1],[.3,.62],[.6,.22],[1,0]],a=(f,h,d,u,m,[x,g])=>{i.push(f+Math.cos(m)*u*x,d,h+Math.sin(m)*u*x),g*=e,s.push(r.r*g,r.g*g,r.b*g)};for(let[f,h,d,u,m=.35]of t){r.set(u);for(let x=0;x<18;x++)for(let g=0;g<3;g++){let p=x*Math.PI/9,y=p+Math.PI/9,b=o[g],_=o[g+1];for(let[R,T]of[[y,b],[y,_],[p,_],...g?[[y,b],[p,_],[p,b]]:[]])a(f,h,m,d,R,T)}}let c=new Tt.BufferGeometry;c.setAttribute("position",new Tt.Float32BufferAttribute(i,3)),c.setAttribute("color",new Tt.Float32BufferAttribute(s,3));let l=new Tt.Mesh(c,new Tt.MeshBasicMaterial({vertexColors:!0,transparent:!0,blending:Tt.AdditiveBlending,depthWrite:!1}));return l.visible=!1,n.add(l),l}var Qs="#2c363d",Gr="#e9b949",ku="#fff6e2",Lx="#d8cbb0",Ux=Math.PI/2,Zu={avalon:{arch:[[-60.2,-40,0,17.4],[-85.2,17,0,17.5],[27,38,1,17.5]],lamps:{"0,3":[-7,15,33],"0,4":[-6,13,37],"1,0":[-7,15,38],"1,1":[-7,15,35],"1,3":[-7,18,37]}},pine:{arch:[[-56.2,71.5,0,20.5],[-67.2,11.5,0,20.5],[82.8,-106.5,0,16.4]],lamps:{"1,3":[-6,15,37],"2,3":[-7,15]}},kings:{arch:[[-5.2,-55.5,0,18.4],[-150.2,50.5,0,14.5],[131.8,99.5,0,12.4]],lamps:{"0,1":[-7,15,41],"0,4":[-7,15,37.5],"1,1":[-7,15,37.5],"2,1":[-7,15,37.5],"2,2":[-7,15,37.5]}},millbrook:{arch:[[-38.2,-48,0,17.4],[-160.2,-3,0,11.5],[-278.2,-54,0,11.4]],lamps:{"0,0":[-4.5,16,39],"0,1":[-4.5,16,39],"0,2":[-5,16,39],"0,3":[-4.5,15.5,39],"1,1":[-4.5,15.5,39],"1,2":[-5.5,15.5,39],"1,3":[-5,15.5],"1,4":[-7,15,39],"2,0":[-5,16.5,39],"2,1":[-4.5,15.5,39],"2,2":[-5,15.5,39],"2,3":[-5.5,15.5,39],"2,4":[-4.5,16.5,39]}},calder:{arch:[[-20.2,16,0,13.5],[38.8,-104.5,0,12.4],[275.8,16,0,13.5]],lamps:{"1,3":[-7,15,41]}},merrin:{arch:[[-140.2,-32.5,0,20.5],[97.8,-95.5,0,26.4],[232.8,53.5,0,24.5]],lamps:{"2,2":[-7,19,37]}},mesa:{arch:[[119.8,-103.5,0,10.4],[365.8,16.5,0,22.5],[119.8,79.5,0,28.5]],lamps:{"0,0":[-7,13,37],"0,1":[-7,13,37],"1,0":[-7,13,37],"1,1":[-7,13,37],"1,2":[-7,13,37],"1,3":[-7,13,37],"1,4":[-7,13,37],"2,0":[-7,13,37],"2,1":[-7,13,37],"2,2":[-7,13,37],"2,3":[-7,13,37],"2,4":[-7,13,37]}},halden:{arch:[[-58.2,-100.5,0,12.4],[224.8,70.5,0,14.5],[-36.2,70.5,0,14.5]],lamps:{"0,0":[-7,15,36],"0,2":[-7,15,37.5],"1,1":[-7,15,37.5],"2,2":[-7,15,43.5],"2,3":[-7,15,37.5]}},frost:{arch:[[-156.2,-108.5,0,12.4],[-37.2,-108.5,0,12.4],[-11.2,93.5,0,12.4]],lamps:{"2,1":[-7,14,37]}},vine:{arch:[[-6.2,-82.5,0,12.4],[49.8,132.5,0,14.4],[229.8,25.5,0,12.5]],lamps:{"0,2":[-7,15,38],"2,1":[-7,14,37]}},brisa:{arch:[[67.8,18.5,0,14.5],[-72.2,-108.5,0,12.4],[-47.2,148.5,0,14.4]],lamps:{"1,2":[-7,16,37],"2,3":[-7,15,41]}},carrow:{arch:[[59.5,-122,1,12.5],[-56.2,-10.5,0,12.5],[43.5,22,1,12.5]],lamps:{"0,0":[-7,13,37],"0,1":[-7,13,37],"0,2":[-7,13,37],"0,4":[-7,13,37],"1,0":[-7,13,37],"1,2":[-7,13,37],"1,3":[-7,13,37],"1,4":[-7,13,37],"2,0":[-7,13,37],"2,1":[-7,13,37],"2,3":[-7,13,37],"2,4":[-7,13,37]}},silver:{arch:[[-13,-44,1,21],[240.5,-101,1,26.4],[-115,81,1,21]]},coral:{arch:[[-38.2,-96.5,0,12.4],[131.8,97.5,0,12.4],[381.8,-76.5,0,12.4]],lamps:{"0,0":[-7,15,40]}},aurelia:{arch:[[-60.2,-108.5,0,12.4],[-40.2,46,0,15.5],[188.8,-56.5,0,12.4]],lamps:{"0,4":[-7,15,37.5],"1,3":[-7,15,37.5],"2,0":[-7,15,37.5]}}},Dx=[-7,15,37],Yu=19.7;var Nx=(n,t,e,i)=>{let[s,r,o=0]=t[e][i];return((Zu[n].lamps||{})[e+","+i]||Dx).map(a=>o?[s+Yu,r-a,o]:[s+a,r+Yu,o])};function Ox(n,t,e,i,s){let r=t/2,o=Math.min(t-2.4,17);for(let a of[-r,r])n.box(1.8,1.4,1.8,a,0,0,Lx).box(1.4,9.6,1.4,a,1.4,0,ku).box(2,.5,2,a,11,0,Gr).box(1,3.2,.16,a,6.4,.72,i).lamp(.75,a,12.2,0);n.box(t-1.4,1,.7,0,10.2,0,Qs).box(o,3.4,.9,0,10.2,0,Qs).box(o+.4,.35,1.2,0,13.6,0,Gr).box(o+.4,.35,1.2,0,9.9,0,Gr).sign(e.toUpperCase(),o-.6,2.9,i,ku,0,11.9,.5),n.slab([[-3.4,0],[3.4,0],[2.2,1.5],[0,2.3],[-2.2,1.5]],.9,0,13.95,0,i),s(n,1.8,0,14.95,.48);for(let a=0;a<9;a++)n.lamp(.2,(a-4)*o/9.5,9.75,.3)}function Fx(n,t,e){n.cyl(.5,.7,1.2,0,0,0,Qs,8).cyl(.2,.26,9,0,1.2,0,Qs,8).box(3.4,.2,.2,0,9.6,0,Qs).ball(.3,0,10.4,0,Gr,1);for(let i of[-1,1])n.cyl(.4,.25,.3,i*1.6,9.8,0,Qs,8).lamp(.85,i*1.6,10.8,0).box(2.1,4.6,.14,i*1.45,4.4,0,t).box(2.1,.4,.2,i*1.45,8.9,0,Gr),e(n,1.9,i*1.45,6.7,.09)}function Ju(n,t,{d:e,name:i,who:s,slots:r}){let o=e%3,a=new ye,[c,l,f,h]=Zu[n].arch[o],d=[],u=[],m=(p,y,b,_,R)=>u.push(new Tt.PlaneGeometry(y,y).translate(b,_,R).applyMatrix4(p.m));a.at(c,.15,l,f?0:Ux,p=>Ox(p,h,i,s.color,m));for(let p of r)for(let[y,b,_]of Nx(n,t,o,p))a.at(y,.15,b,_,R=>Fx(R,s.color,m)),d.push([y,b,9,"#ffc873"]);let x=a.done("gate"),g=new Tt.Mesh(Pn(u),Cu(s));return g.name="sign",x.add(g),x.traverse(p=>{p.userData.own=1}),{group:x,lit:d}}var $u={avalon:[128,262,0,[26,34,38,40]]},Zn=Math.PI/2,Hr="#e9b949",gf="#a8824f",qu=["#3f7a45","#4f8f4a","#5f9a4c"];function tr(n,t,e,i,s,r,o,a,c,l,f=0){let h=Math.max(3,Math.round(e/1.5)),d=[],u=t()<.5;for(let x=0;x<=h;x++){let g=u?x/h:1-x/h;d.push([e/2-e*x/h,i*Math.min(1,s+(1-s)*(1-g)*1.25-t()*.16)])}let m=new Tt.Shape([[-e/2,0],[e/2,0],...d].map(x=>new Tt.Vector2(...x)));for(let x=0;x<f;x++){let g=-e/2+(x+.5)*e/f,p=3.6;if(d.reduce((_,R)=>Math.abs(R[0]-g)<1.6?Math.min(_,R[1]):_,i)<p+2)continue;let b=new Tt.Path;b.moveTo(g-.8,1.2),b.lineTo(g+.8,1.2),b.lineTo(g+.8,p),b.absarc(g,p,.8,0,Math.PI,!1),b.lineTo(g-.8,1.2),m.holes.push(b)}return n.at(r,o,a,c,x=>x.add(new Tt.ExtrudeGeometry(m,{depth:.8,bevelEnabled:!1,curveSegments:6}),0,0,-.4,l,.78))}var Wr=(n,t,e,i,s,r,o,a=0)=>{for(let c=0;c<r;c++){let l=t()*6.28,f=Math.sqrt(t())*s,h=.5+t()*1.1;n.at(e+Math.cos(l)*f,a,i+Math.sin(l)*f*.7,t()*3,d=>d.box(h*1.5,h*.8,h,0,0,0,o[c%o.length]))}},Xr=(n,t,e,i,s,r,o,a)=>{for(let c=0;c<a;c++)n.ball(.5+t()*.7,e+(t()-.5)*r,i+t()*t()*o,s+t()*.3,qu[c%3],0)},ya=(n,t,e,i,s,r,o,a=0)=>{for(let c=0;c<o;c++){let l=e+(t()-.5)*s,f=i+(t()-.5)*r;n.ball(.5+t()*.8,l,a+.3,f,qu[c%3],0)}},kr=(n,t,e,i,s,r,o=0)=>n.at(i,s,r,o,a=>{let c=Math.max(1,Math.round(t/3)),l=Math.round(e/2.6);for(let f=0;f<=c;f++)for(let h of[0,1.5])a.box(.16,e+.8,.16,-t/2+f*t/c,0,h,"#7f8b92");for(let f=1;f<=l;f++)a.box(t+.4,.16,1.6,0,f*e/l-.2,.75,"#d2a866").box(t,.1,.1,0,f*e/l+.7,1.5,"#7f8b92");for(let f=0;f<c;f++)a.slab([[-.07,0],[.07,0],[t/c+.07,e/l],[t/c-.07,e/l]],.08,-t/2+f*t/c,f%l*e/l,1.5,"#7f8b92")});function Bx(n,t){let e=vn(210),i=t<2,s=t===3,r=t>1,o=r?"#f6e6cf":"#c9bda6",a=r?"#e8c9a8":"#ab9f8a",c=r?"#ffffff":"#ded5c3",l=s?"#2a9d94":"#6f9188",f="#8d8570",h="#8c8471",d=["#b3a892","#9d937f","#c4b9a3","#8d7058"];n.box(74,1.6,31,0,0,-8,s?"#e9dcc3":r?"#d8ccb4":"#a9a18c").box(75,.4,32,0,1.4,-8,s?"#fff6e2":"#bdb39c");for(let b=0;b<4;b++)n.box(16-b*.1,1.6-b*.4,1,0,0,8+b,r?"#fff6e2":"#b5ab95");let u=1.8;for(let b of[-1,1]){let _=b*19.5;if(i&&b>0){tr(n,e,21,10,.42,_,u,-2,0,o,6),tr(n,e,21,10,.7,_,u,-16,0,a,6),n.box(20,.2,13,_,u,-9,"#6d6553");for(let T of[13,18.4,23.6])n.box(.6,6+e()*3,.6,T,u,-9,a);if(t<1){Wr(n,e,_,-9,8,34,d,u);for(let T=0;T<6;T++)n.at(_-7+T*3,u+.6,-9+(e()-.5)*6,e()*3,I=>I.slab([[-4,0],[4,1.8],[4,2.3],[-4,.5]],.5,0,0,0,"#5b4632"));ya(n,e,_,-9,16,9,12,u),n.tree(_+2,-10,1.5,u,0)}else for(let T=0;T<5;T++)n.slab([[0,0],[.4,0],[3.4,6.5],[3,6.5]],.4,_-8+T*4,u,-.6,gf)}else{if(n.box(21,10,14,_,u,-9,o).box(21.6,.5,14.6,_,u+5,-9,c).box(21.8,.7,14.8,_,u+10,-9,c),r){if(n.hip(21,14,4.2,14,_,u+10.7,-9,l),s)for(let T=0;T<3;T++)n.at(_-5+T*5,u+12,-4.6,0,I=>I.box(1.9,1.9,2.4,0,0,0,c).gable(2.6,2.8,1.1,0,1.9,0,l).pane(0,1,1.25,1.1,1.2))}else{n.hip(21,14,4.2,14,_,u+10.7,-9,"#7d8a80");for(let[T,I,E]of[[-5,-5.6,2.6],[2,-4.6,1.9],[6,-5.4,1.6]])n.at(_+T,u+11.6,I,0,v=>v.slab([[-E,0],[E*.8,.2],[E,1.2],[E*.3,1.7],[-E*.7,1.3]],.2,0,.4,1.1,"#3b3a35"))}for(let T=0;T<6;T++){let I=_-8.6+T*3.44;r?n.arch(I,u+.5,-1.96,1.9,2.4,c).win(I,u+6.6,-1.96,1.5,2.2,{frame:c}):(n.box(1.9,3.4,.12,I,u+.5,-1.95,"#3b3a35").box(1.5,2.2,.12,I,u+6.6,-1.95,"#3b3a35"),T%2&&n.box(2.2,.4,.2,I,u+1.4,-1.86,"#8a6b45").box(2.2,.4,.2,I,u+2.5,-1.86,"#8a6b45"),n.box(.5,1+e()*2.4,.05,I+1.5,u+6-e(),-1.97,h))}}}for(let b of[-1,1]){let _=b*32.4;if(i&&b>0){tr(n,e,9.6,11,.5,_,u,-3.4,0,o,2),tr(n,e,9.6,13,.6,_+4.4,u,-8,Zn,a,2),tr(n,e,9.6,12,.8,_,u,-12.6,0,a),tr(n,e,9.6,12,.7,_-4.4,u,-8,Zn,a),t||(Wr(n,e,_+1,-1,4.4,16,d,u),Xr(n,e,_+5,u,-8,1,5,9));continue}n.box(9.6,14,10,_,u,-8,o).box(10.2,.5,10.6,_,u+5,-8,c).box(10.6,.9,11,_,u+13.6,-8,c);for(let T of[-4.7,4.7])n.box(.7,13.6,.3,_+T,u,-2.9,c);if(r){if(n.arch(_,u+.6,-2.94,2.8,2.6,c).win(_,u+7.4,-2.94,2.4,3.4,{frame:c}),b>0)for(let T of[-10.4,-5.6])n.at(_+4.84,u,T,Zn,I=>I.arch(0,.6,0,1.9,2.6,c).win(0,7.4,0,1.7,3.2,{frame:c}))}else n.box(2.8,4,.12,_,u+.6,-2.94,"#3b3a35").box(2.4,3.4,.12,_,u+7.4,-2.94,"#3b3a35").box(3.4,.4,.2,_,u+8.2,-2.86,"#8a6b45").box(3.4,.4,.2,_,u+9.6,-2.86,"#8a6b45");n.cyl(4,4.3,1.6,_,u+14.5,-8,o,16).dome(4.3,_,u+16.1,-8,i?"#7b9086":l),s&&n.cyl(.8,.9,1.4,_,u+20,-8,c,10).dome(1,_,u+21.4,-8,Hr).finial(_,u+22.2,-8,.9)}n.box(20,12.4,19,0,u,-8.5,o).box(20.8,.8,19.8,0,u+12,-8.5,c);let m=u+12.8,x=-8.5;n.cyl(8.6,9,4.6,0,m,x,o,24).cyl(9.2,9.2,.6,0,m+4.4,x,c,24);for(let b=0;b<12;b++)n.at(0,m,x,b*Math.PI/6+.26,_=>r?_.win(0,1,8.98,1.7,2.6,{frame:c}):_.box(1.7,2.6,.12,0,1,8.92,"#3b3a35"));let g=(b,_,R=Zn,T=.5)=>{for(let v=0;v<8;v++){let M=v/8*R,L=(v+1)/8*R;n.at(0,m+5,x,b,X=>{let z=new Tt.BoxGeometry(T,8.9*R/8*1.08,T);z.rotateX(-(M+L)/2),X.add(z,0,Math.sin((M+L)/2)*8.9,Math.cos((M+L)/2)*8.9,_)})}};if(s){n.dome(8.5,0,m+5,x,"#59bdb8");for(let b=0;b<12;b++)g(b*Math.PI/6,Hr,Zn,.34);for(let b=0;b<24;b++)for(let[_,R]of[[.12,.3],[.7,.22]])n.lamp(R,Math.sin(b*Math.PI/12)*Math.cos(_)*9,m+5+Math.sin(_)*9,x+Math.cos(b*Math.PI/12)*Math.cos(_)*9);n.cyl(1.7,2,2.4,0,m+13.4,x,c,12).dome(2,0,m+15.8,x,l).cyl(.14,.2,1.4,0,m+17.6,x,Hr,8).finial(0,m+18.6,x,2.2)}else for(let b=0;b<12;b++){let _=b*Math.PI/6;g(_,r?"#55636b":"#6b5d4c",i&&b>0&&b<5?.45+e()*.5:Zn,.42)}if(!s){n.cyl(8.3,8.3,.2,0,m+4.95,x,"#3f3d37",24);for(let b of[.45,.95]){let _=new Tt.TorusGeometry(8.9*Math.cos(b),.18,5,24,i?4.2:6.283).rotateX(Zn).rotateY(i?1.75:0);n.add(_,0,m+5+8.9*Math.sin(b),x,r?"#55636b":"#6b5d4c")}}if(i)for(let[b,_]of[[3.5,1.3],[5.1,.9]])n.add(new Tt.SphereGeometry(8.7,10,7,b,_,.25,1.3),0,m+5,x,"#7b9086");if([-7.4,-4.4,-1.5,1.5,4.4,7.4].forEach((b,_)=>{if(!t&&(_===4||_===5)){n.cyl(.75,.85,_===4?2.6:4.4,b,u,4.4,a,10);return}n.cyl(.62,.74,9.2,b,u,4.4,c,12).box(1.9,.5,1.9,b,u+9.2,4.4,c).box(1.9,.4,1.9,b,u,4.4,c)}),t)n.box(18.4,1.6,5.4,0,u+9.7,3,o).gable(19.2,5.6,3.6,0,u+11.3,3,c),s&&n.gable(15,.1,2.6,0,u+11.75,5.86,l).sign("THE HALCYON",13,1.15,"#1c6f78","#f6dc98",0,u+10.5,5.76);else{n.box(12,1.6,5,-2.8,u+9.7,3,a).slab([[-8.8,0],[3,0],[1.6,1.9],[0,2.9]],4.6,0,u+11.3,3,a);for(let[b,_,R]of[[8.6,9.8,.5],[4.2,14.6,-.9]])n.at(b,1,_,R,T=>{let I=new Tt.CylinderGeometry(.62,.72,5.6,10);I.rotateZ(Zn),T.add(I,0,0,0,c)})}if(r)n.at(0,0,0,0,b=>{for(let _ of[-6,0,6])b.arch(_,u+.1,1.06,2.6,4.2,c)});else for(let b of[-6,0,6])n.box(2.6,5.6,.12,b,u,1.06,"#2f2e2a");if(n.box(30,.5,12,0,0,19,s?"#fff6e2":r?"#d8ccb4":"#a39a86").box(27,.1,9,0,.46,19,s?"#4fd0d6":"#6f7a5e"),s)for(let b=0;b<5;b++)n.box(27,.03,.16,0,.56,15.4+b*1.8,"#c9f3f2");if(s){for(let b of[-1,1]){n.hedge(15,1.2,b*25,9.6).hedge(15,1.2,b*25,23.6);for(let _=0;_<4;_++)n.cypress(b*(19+_*4),11.8,.95);for(let _=0;_<3;_++)n.parasol(b*(20+_*4.4),19.5,["#e9a820","#2a9d94","#ffffff"][_],.1).lounger(b*(20+_*4.4)+1.6,20,.1);n.palm(b*36,15,1.2).palm(b*37.4,21,1).flag(b*14,.5,10.6,b>0?Hr:"#2a9d94",7),n.lamp(.5,b*9,3.6,12.6).cyl(.1,.14,3.2,b*9,.2,12.6,"#2c363d",6).lamp(.5,b*16.4,3.6,26).cyl(.1,.14,3.2,b*16.4,.2,26,"#2c363d",6)}for(let b=0;b<10;b++)n.lamp(.24,-13.6+b*3,1.1,25.2)}if(!t){ya(n,e,0,19,26,9,16,.4),ya(n,e,-26,14,22,18,26),ya(n,e,26,14,22,18,26);for(let[b,_,R]of[[-34,12,1.5],[-27,22,1.2],[23,13,1.7],[35,19,1.3],[-18,11,1],[30,24,.9]])n.tree(b,_,R,0,0);Wr(n,e,11,10.5,6,14,d),Wr(n,e,24,1,7,14,d,u),Xr(n,e,-20,u,-1.8,20,7,36),Xr(n,e,-32,u,-2.7,9,10,22),Xr(n,e,-5,u,1.2,9,9,18),Xr(n,e,6,m-1,1.4,8,3,10)}let y=(b,_=gf)=>n.box(7,.35,1.5,0,-.3,b,_);if(t){for(let b=0;b<7;b++)y(31.4+b*1.6,b%2?"#b48a5e":gf);for(let b of[32,36.5,41])for(let _ of[-3.3,3.3])n.cyl(.3,.3,5,_,-4,b,"#7a5a3a",6)}else{for(let b of[0,1,3])y(31.4+b*1.6,"#8a7455");for(let b of[32,36.5,41])for(let _ of[-3.3,3.3])n.cyl(.3,.3,3.4+e()*2,_,-4,b,"#6b5540",6)}if(t&&n.at(9,-2.6,37,Zn,b=>{b.slab([[-5,1.7],[5.4,2],[4,0],[-4.6,0]],3.4,0,0,0,s?"#1c6f78":"#55606a",.1),s?b.box(5,1.3,2.4,-.8,1.8,0,"#ffffff").box(5.8,.2,3,-.8,3.1,0,Hr):b.box(5,1.2,2.4,-1.4,1.8,0,"#c98b5a")}),t===1||t===2){let b=[[-28,13,"#2c5d8f"],[-28,18.4,"#e9a820"]];for(let[_,R,T]of b)n.box(9,3,3.2,_,.1,R,T).box(9.2,.2,3.4,_,3.1,R,"#dfe6ea").box(1.2,2.2,.1,_+2.6,.1,R+1.62,"#ffffff").box(2.2,1.1,.1,_-1.4,1.2,R+1.62,"#33424b");for(let[_,R,T]of[[22,12,"#c98b5a"],[26,12,"#c98b5a"],[22,15.6,"#d8ccb4"],[26.6,15.6,"#d2a866"],[31,13,"#d2a866"]])n.box(3,1.7,2.4,_,.1,R,T);t<2&&Wr(n,e,25,22,5,26,d),kr(n,18,12.6,0,u,6.6),kr(n,9,15,-32.4,u,-2.4),t>1?(kr(n,9,15,32.4,u,-2.4),kr(n,9,15,37.6,u,-8,Zn),kr(n,16,5.4,0,m,1.2),n.box(18.6,1.4,.1,0,u+6,8.2,"#1c6f78").sign("OPENING SOON",12,1.1,"#1c6f78","#fff6e2",0,u+6.7,8.32)):n.at(-19.5,u+10.9,-5.4,0,_=>_.slab([[0,0],[3.6,-4.2],[3.8,-4],[.2,.2]],15,0,4.4,0,"#3f7fb0").fixLast(0,4.6,0))}}var zx={avalon:Bx},Vx={avalon:[[-9,12.6,9,"#ffd9a0"],[9,12.6,9,"#ffd9a0"],[-16.4,26,8,"#ffc873"],[16.4,26,8,"#ffc873"],[0,19,13,"#2c7f86",.65],[-24,2,12,"#6b4c22",2.1],[24,2,12,"#6b4c22",2.1]]},Gx={avalon:[-12,-26]};function Ku(n,t){let e=new ye;return zx[n](e,t),{model:e.done("landmark"),lit:t===3?Vx[n]:[],crane:t===1||t===2?Gx[n]:null}}var er=Math.PI/2,va=[[-306,-166,-257,-122],[-244,-166,-150,-122],[-137,-166,-43,-122],[-23,-166,71,-122],[84,-166,172,-122],[185,-166,300,-122],[-306,-102,-150,11],[-137,-102,-43,-46],[-137,-33,-43,11],[-98,24,-43,112],[-98,125,-4,169],[-23,-102,71,-58],[-23,-45,71,-1],[-23,12,21,112],[9,125,21,169],[34,12,100,46],[84,-102,178,-58],[84,-45,178,-1],[191,-102,298,-58],[191,-45,298,-1],[113,12,157,100],[170,12,222,100],[113,113,207,157],[-306,58,-207,146],[-194,58,-150,146]],xf=[[-306,-112,300,-112,20,0],[-306,17.5,-43,17.5,13,1],[-137,-39.5,-43,-39.5,13,0],[-23,-51.5,298,-51.5,13,1],[-23,5.5,300,5.5,13,1],[-98,118.5,20,118.5,13,2],[-98,175.5,30,175.5,13,2],[34,52,100,52,12,2],[113,106.5,222,106.5,13,2],[113,163.5,222,163.5,13,2],[-300,52.8,-140,52.8,9],[-143.5,-102,-143.5,11,13,0],[-250.5,-166,-250.5,-122,13],[-33,-102,-33,112,20,1],[-33,-172,-33,-122,20],[-104.5,24,-104.5,180,13,2],[27.5,12,27.5,180,13,2],[77.5,-166,77.5,-122,13],[77.5,-102,77.5,-1,13,1],[106.5,12,106.5,164,13,2],[178.5,-166,178.5,-122,13],[184.5,-102,184.5,-1,13,1],[163.5,12,163.5,100,13,2],[-200.5,58,-200.5,146,13],[-143.5,58,-143.5,152,12]],Hx={lots:[[Ln(-137,-166),Ln(-244,-166),Ks(-194,-102),Ln(-137,-90),Ln(-23,-166)],[Ln(-23,-45),Ln(84,-45),Ks(-87,24),Ln(-137,-33),Ln(84,-102)],[Ln(-98,125),Ks(113,12),Ln(113,113),Ks(-23,18),Ks(-194,58)]],hq:[49,-80,0],view:[[-60,-120],[20,-20],[20,110]],blocks:va,streets:xf,...Nu(va,xf)},bf={order:[0,1,2],styles:[["starter","modern","city"],["city","modern","old","starter"],["resort","old","resort","modern"]],plan:Hx,open:[16,46,250],lim:{x:[-250,260],z:[-190,262]},spots:()=>({bank:[212,-81,27],club:[-254,92,22],hall:[2,-80,44],exchange:[260,-80,53],auction:[57,28,24],deals:[89,30,17],home:[-220,-64,19]}),gifts:()=>({school:[210,-23,0],library:[250,-23,0],wing:[192,34,0]}),build:kx},Wx=[[900,-900],[900,-260],[312,-260],[312,12],[236,12],[236,196],[100,196],[100,58],[34,58],[34,208],[-111,208],[-111,24],[-900,24],[-900,-900]],ju=[[84,232],[172,232],[172,293],[84,293]],Xx=[[-900,48],[-137,48],[-137,158],[-320,158],[-320,196],[-900,196]];function kx({town:n,scene:t,slab:e,bag:i,calm:s}){let r=i(120),o=vn(41),a={},c=(F,H,it,St=0,W=.15,et=1)=>r.add(a[F]=a[F]||qe(F),H,it,St,W,et),l=e(2600,2600,0,0,"#2f93b5",-2.6,.3),f=[...uf(n,[Wx,Xx]),...uf(n,[ju],{road:"#d3c8b2"})];Yn(n,Fr(hf(ju,-1.4),8),.09,"#9dbb6c");for(let F of[[[-900,-900],[900,-900],[900,-262],[312,-262],[312,-172],[-312,-172],[-312,24],[-900,24]],[[-900,48],[-312,48],[-312,158],[-320,158],[-320,196],[-900,196]]])Yn(n,F,.07,"#86b566");let h=Fu(n,va);Bu(n,va,xf),Yn(n,as([-109,182,32,190]),.1,"#e6d9bf"),Yn(n,as([-109,190,32,206]),.09,"#efdfb4"),Yn(n,as([112,170,234,194]),.09,"#efdfb4"),Yn(n,as([222,14,234,194]),.085,"#efdfb4"),Yn(n,as([112,166,222,171]),.11,"#e6d9bf"),r.kit(F=>{yn(F,33.2,66,33.2,180),yn(F,100.8,66,100.8,164),yn(F,42,57.2,92,57.2),yn(F,-110.2,32,-110.2,92),yn(F,-110.2,114,-110.2,180),yn(F,-137.8,58,-137.8,92),yn(F,-137.8,114,-137.8,150),yn(F,-300,23.2,-210,23.2),yn(F,-190,23.2,-120,23.2),yn(F,-300,48.8,-210,48.8),yn(F,-190,48.8,-146,48.8)},0,0,0,0),r.kit(df(32,13),-124,103,0,0),r.kit(df(30,13),-200,36,er,0),c("cityHall",2,-80),c("bank",212,-81),c("office",260,-80),c("auction",57,28),c("shops",89,30,0,.15,.8),c("ballpark",-256,99),c("gas",104,-140),c("flats",146,-146),c("townhouses",-220,-64);let d=(F,H,it,St,W,et,bt)=>zu(r,o,[F,H,it,St],W,void 0,{wide:et,deep:bt});d(-304,-164,-259,-124,3),d(-304,-100,-241,9,3),d(-240,-100,-198,-78,3),d(-240,-50,-198,9,4,14,13),d(-135,-100,-45,-91,2,12,8),d(-197,-12,-152,9,4,12,13),d(-97,26,-88,110,3,9,10),d(187,-164,298,-124,3,15,13),d(122,-164,170,-152,2),d(272,-43,296,-3,6,12,12),d(284,-100,297,-60,5,13,12),d(172,54,220,98,3,12,12),d(210,16,221,50,3,11,11),d(-21,13,19,19,1,12,5);let u=(...F)=>qs(c,...F);u(-33,-98,-33,108,"tree",14,.1,.78),r.kit(F=>{for(let[H,it]of[[-96,-52],[-28,6],[32,108]])F.box(3,.3,it-H,-33,0,(H+it)/2,"#d8d0c1").box(2.4,.15,it-H-.6,-33,.3,(H+it)/2,"#5fae52")},0,0,0,0),u(-98,186.5,30,186.5,"palm",12,.1),u(116,168.6,220,168.6,"palm",13,.1),u(29.8,60,29.8,176,"lamp",19,.05),u(104,60,104,160,"lamp",19,.05),u(-108,32,-108,176,"lamp",20,.05),u(-21.4,-56,70,-56-3.4,"lamp",23),u(86,-59.6,296,-59.6,"lamp",26),u(-240,-123.6,296,-123.6,"lamp",26),u(-20,-2.6,296,-2.6,"lamp",28),u(-96,167.6,-6,167.6,"lamp",24),c("bench",25.6,-62.6),c("tree",21,-94),c("tree",30,-94);for(let F of[131,143,155])c("tree",15,F,F,.15,.9);c("bench",15,164),c("busstop",-70,-99,0),c("busstop",60,14.6),c("busstop",130,-99.4);let m=["#d63d2a","#1d8f94","#e9a820","#2c5d8f"],x=["#e9a3a8","#8fc7cf","#f2d48c","#a9cf9a","#c9b2dd"],g=new ye,p=0;for(let F=0;F<17;F++){let H=-104+F*7.6,it=197+o()*6;Math.abs(H+48)>8&&g.parasol(H,it,m[F%4],.1).lounger(H+1.7,it+.6,.1).lounger(H-1.7,it+.6,.1)}for(let F=0;F<26;F++){let H=F>12,it=H?226+o()*4:120+F*8,St=H?24+(F-13)*12:178+o()*9;g.parasol(it,St,m[F%4],.1).lounger(it+1.5,St+.6,.1)}for(let F=0;F<12;F++)g.at(118+F*5.2,.1,173.4,0,H=>H.box(4,3,3.6,0,0,0,x[p++%5]).box(1.3,2.1,.1,0,0,1.82,"#ffffff").gable(4.8,4.4,1.9,0,3,0,"#ffffff"));g.box(12,.8,72,-48,-.1,240,"#b48a5e").box(54,.8,36,-48,-.1,290,"#b48a5e");for(let F of[-53.8,-42.2]){g.box(.16,1,66,F,.7,238,"#ffffff");for(let H=0;H<7;H++)g.box(.7,4,.7,F,-4,212+H*10,"#7a5a3a").cyl(.08,.1,3,F,.7,212+H*10,"#2c363d",6).lamp(.34,F,3.9,212+H*10)}for(let F=0;F<6;F++)for(let H of[274,306])g.box(.7,4,.7,-72+F*9.6,-4,H,"#7a5a3a");for(let[F,H,it]of[[-70,278,0],[-60,278,1],[-36,278,2],[-26,278,3]])g.box(7,3.4,5,F,.7,H,"#fff6e2").hip(8.4,6.4,2,2,F,4.1,H,m[it]);r.add(g.done("shore"),0,0,0,0),r.kit(F=>{for(let H=0;H<34;H++){let it=H*2.4;F.ball(2+H%4*.9,Math.sin(it)*(8+H*.55),-1.2,Math.cos(it)*(8+H*.55),H%2?"#8b918d":"#a3a8a2",0)}F.cyl(9,11,2,0,-.6,0,"#8fae6a",20).cyl(4.8,5.2,1.4,0,1.4,0,"#c9c1b0",20),["#ffffff","#d63d2a","#ffffff","#d63d2a"].forEach((H,it)=>F.cyl(3.6-it*.4,4-it*.4,6,0,2.8+it*6,0,H,20)),F.cyl(3.4,3.4,.5,0,26.8,0,"#2c363d",20).cyl(1.7,1.7,3,0,27.3,0,"#dff0f5",14).lamp(1.2,0,28.8,0).cone(2.5,2.2,0,30.3,0,"#d63d2a",16).box(8,4,6,9,1.2,-4,"#ffffff").hip(9,7,2.6,3,9,5.2,-4,"#d63d2a")},232,214,0,-1);let y=(F,H,it,St,W,et)=>F.at(H,-1.2,it,St,bt=>{bt.slab([[-3.6,1.1],[4,1.3],[2.9,0],[-3.2,0]],2.2,0,0,0,W,.08).box(2.4,.8,1.4,-1.2,1.1,0,"#fff6e2"),et&&bt.cyl(.07,.08,8,.4,1.1,0,"#efe6d3",6).box(3,.3,.3,-1.2,2.4,0,et)});r.kit(F=>{for(let[H,it,St]of[[78,34,44],[104,34,34],[130,34,44]]){F.box(St,.5,2.6,it+St/2,-1.2,H,"#c9a676");for(let W=0;W<Math.floor((St-4)/6);W++)for(let et of[-1,1])F.box(.4,.4,6,it+7+W*6,-1.2,H+et*4,"#c9a676"),(W*7+H+et)%6&&y(F,it+10+W*6,H+et*5.4,et*er,["#ffffff","#24415c","#c4452f","#1d8f94","#f3ead6"][(W*3+H+et+5)%5],m[(W+(et>0?1:0))%4])}y(F,-124,70,er,"#c4452f","#f2d48c"),y(F,-124,86,er,"#ffffff"),y(F,-124,134,er,"#24415c","#e9a3a8"),y(F,-250,36,0,"#1d8f94"),y(F,-168,36,0,"#ffffff","#c4452f")},0,0,0,-.9),r.kit(F=>F.at(88,-2,172,er,H=>H.slab([[-17,2.4],[18,2.8],[14,0],[-16,0]],9,0,0,0,"#24415c",.1).box(26,3,7.6,-2,2.4,0,"#ffffff").box(18,2.6,6.4,-3,5.4,0,"#ffffff").box(5,2.2,5,5,8,0,"#ffffff").cyl(1.2,1.4,4,-5,8,0,"#d63d2a",12).box(24,.7,7.8,-2,3.7,0,"#33424b").box(16,.7,6.6,-3,6.6,0,"#33424b")),0,0,0,0),r.kit(F=>{F.box(700,.1,26,0,.05,-246,"#4d545c").box(230,.1,44,-33,.06,-212,"#6b737b");for(let H=0;H<42;H++)F.box(9,.03,.7,-330+H*16,.15,-246,"#ffffff");for(let H=0;H<46;H++)for(let it of[-13.6,13.6])F.lamp(.3,-340+H*15.2,.5,-246+it);F.box(74,7,13,-33,.1,-182,"#f3ead6").box(76,.6,15,-33,7,-182,"#1d8f94").box(26,3,11,-33,7.6,-182,"#f3ead6").box(27,.5,12,-33,10.6,-182,"#1d8f94");for(let H=0;H<22;H++)F.win(-67+H*3.25,1.6,-175.45,2.4,3.6);F.sign("PORT AVALON",24,2.6,"#1d8f94","#fff6e2",-33,9.3,-176).cyl(2.4,3,19,18,.1,-184,"#f3ead6",14).cyl(5,3.6,4,18,19,-184,"#33424b",14).cyl(5.4,5.4,.7,18,23,-184,"#d63d2a",14)},0,0,0,0);let b=F=>{let H=new ye,it=new Tt.CylinderGeometry(1.7,1.7,17,14).rotateZ(Math.PI/2);H.add(it,0,3,0,"#ffffff").add(new Tt.SphereGeometry(1.7,14,10).scale(1.7,1,1),8.5,3,0,"#ffffff").add(new Tt.ConeGeometry(1.7,6,14).rotateZ(Math.PI/2),-11.4,3,0,F);for(let St of[-1,1])H.at(0,0,0,0,W=>{let et=new Tt.BufferGeometry,bt=[[2.5,0,0],[-2.5,0,0],[-4.6,.6,11],[-2.6,.6,11]].map(([zt,Yt,ie])=>[zt,Yt,ie*St]),dt=St>0?[0,1,2,0,2,3]:[0,2,1,0,3,2],Bt=[...dt,...dt.slice().reverse()];et.setAttribute("position",new Tt.Float32BufferAttribute(Bt.flatMap(zt=>bt[zt]),3)),et.computeVertexNormals(),W.add(et,0,2.4,0,"#dfe6ea").box(3,1.2,1.2,-.6,1.2,St*4.4,"#8b969e").box(2.2,.2,4,-12,3.6,St*2.2,"#dfe6ea")});return H.slab([[-13.6,0],[-9.4,0],[-12.4,5.4],[-14.4,5.4]],.4,0,4,0,F).box(3,.5,2.5,7.9,3.5,0,"#33424b").done("jet")};r.add(b("#d63d2a"),-112,-210,0,.1),r.add(b("#1d8f94"),-60,-210,0,.1),r.add(b("#e9a820"),4,-210,0,.1);for(let[F,H,it,St]of[[-360,-120,26,40],[-370,0,24,34],[-370,110,26,40],[-200,-300,26,44],[-40,-310,26,44],[130,-300,26,44],[280,-290,20,36],[-400,-240,30,50],[200,-200,14,18],[250,-206,12,16],[-220,-200,14,20],[-280,-204,12,18]])for(let W=0;W<it;W++){let et=o()*6.28,bt=Math.sqrt(o())*St;c(W%3?"tree":"pine",F+Math.cos(et)*bt,H+Math.sin(et)*bt*.7,et,.05,.9+o()*.5)}r.done();let _=new Tt.Group;t.add(_);let R=-48,T=293,I=0,E=new Tt.Group,v=new ye,M=new ye,L=23;for(let F=0;F<24;F++){let H=F*Math.PI/12;for(let St of[-1.5,1.5])v.b.push(...(()=>{let W=new ye;W.box(.45,5.4,.45,0,17.6,St,"#ffffff");let et=W.b[0];return et.translate(0,-20.3,0),et.rotateZ(Math.PI/2),et.translate(0,20.3,0),et.rotateZ(H),[et]})());if(F%2===0)for(let St of[-1.5,1.5]){let W=new ye;W.box(.28,20.3,.28,0,0,St,"#dfe6ea"),W.b[0].rotateZ(H),v.b.push(W.b[0])}let it=new ye;it.lamp(.42,Math.sin(H)*20.3,Math.cos(H)*20.3,1.9),v.l.push(...it.l)}v.add(new Tt.CylinderGeometry(1.6,1.6,4.4,16).rotateX(Math.PI/2),0,0,0,"#d63d2a"),E.add(v.done("wheel"));for(let F of[-3,3])for(let H of[-9,9]){M.box(1,L+1,1,0,0,0,"#1d8f94");let it=M.b[M.b.length-1];it.translate(0,-(L+1),0),it.rotateZ(Math.atan2(H,L)),it.translate(0,L+1.6,F)}M.box(24,.8,9,0,.6,0,"#efe6d3");let X=M.done("stand");X.position.set(R,.2,T),_.add(X),E.position.set(R,L+1.6,T),_.add(E);let z=[];for(let[F,H,it,St,W]of[[-98,182,30,182,12],[30,62,30,176,19],[104,62,104,160,19],[-107,34,-107,176,20],[-20,-61,296,-61,25],[-240,-121,296,-121,26],[-20,0,296,0,28],[116,166,220,166,13]]){let et=Math.hypot(it-F,St-H);for(let bt=W/2;bt<et;bt+=W)z.push([F+(it-F)*bt/et,H+(St-H)*bt/et,9,"#ffc873"])}for(let F=0;F<7;F++)z.push([-48,212+F*10,9,"#ffd08a",1]);z.push([R,T-3,27,"#ff9d6b",1],[2,-64,18,"#ffd9a0"],[228,214,24,"#fff0c0",2]);let Z=Vr(n,z,.62),st=Xu(E,F=>{for(let H=0;H<48;H++){let it=H*Math.PI/24;for(let St of[-1.8,1.8])F.ball(.5,Math.sin(it)*20.4,Math.cos(it)*20.4,St,["#ffd45c","#ff6b57","#59d6d6","#ff8fc0"][H>>2&3],0)}for(let H=0;H<12;H++)for(let it=1;it<6;it++){let St=H*Math.PI/6;F.ball(.3,Math.sin(St)*it*3.3,Math.cos(St)*it*3.3,1.9,"#fff0c0",0)}},0),$=Array.from({length:12},(F,H)=>{let it=new ye;it.cyl(1.5,1.3,2,0,-3,0,m[H%4],10).cyl(1.7,1.7,.3,0,-.6,0,"#ffffff",10).box(.14,1.8,.14,1.2,-1.4,0,"#ffffff").box(.14,1.8,.14,-1.2,-1.4,0,"#ffffff");let St=it.done("cab");return _.add(St),St}),ut=[[-190,214,2],[70,330,-1.6],[250,292,1.8],[290,120,1.6]].map(([F,H,it],St)=>{let W=new ye;W.slab([[-6,1.6],[6.4,1.9],[4.6,0],[-5.4,0]],3.4,0,0,0,St===2?"#24415c":"#ffffff",.1).box(4,1.2,2.2,-2,1.7,0,St===2?"#ffffff":"#c4452f").cyl(.12,.12,11,.6,1.6,0,"#7a5a3a",6).slab([[1,0],[5.4,0],[1,9]],.1,0,3,0,"#fff8e8").slab([[.2,0],[-4.4,0],[.2,8]].reverse(),.1,0,3,0,["#f3ead6","#e9a820","#f3ead6","#d63d2a"][St]);let et=W.done("boat");return et.userData={v:it,x:F,z:H},_.add(et),et}),j=b("#d63d2a");_.add(j);let Mt=s?.06:.3;return{group:_,curb:h,move(F,H){let it=F*.09;E.rotation.z=-it,$.forEach((et,bt)=>{let dt=it+bt*Math.PI/6;et.position.set(R+Math.sin(dt)*20.3,L+1.6+Math.cos(dt)*20.3,T)});for(let et of ut){let bt=et.userData,dt=Math.sin(F*bt.v*.02);et.position.set(bt.x+dt*46,-3.2+Math.sin(F+bt.x)*.2,bt.z),et.rotation.y=Math.cos(F*bt.v*.02)*bt.v>0?0:Math.PI}Mt=(Mt+H*.022)%1;let St=Vu(-300,560,Gu(0,1,Mt)),W=Math.max(0,St-80);j.position.set(St,.1+W*.22,-246),j.rotation.set(0,0,mn(W/60,0,1)*.2),j.visible=Mt<.86},mood({night:F}){Z.visible=!!F,st.power(F?1.35:0),l.material.color.set(F?"#1d4a72":"#2f93b5");for(let H of f)H.material.color.set(F?"#27607f":"#49b3c6")}}}var Ma=[,"pine","kings","millbrook","calder","merrin","mesa","halden","frost","vine","brisa","carrow","silver","coral","aurelia"],_f=[bf],Ke=0,Qt=bf,Ta=n=>Qt.order[n%3],yf=(n,t)=>Qt.plan?Qt.plan.lots[n%3][t]:t<3?[js[t],Mn(Ta(n)*2)]:[js.filter((e,i)=>i!==mf[n%3])[t-3],Mn(Ta(n)*2+1)],vf=(n,t,e=0,i=ui.x)=>[n-i*Math.cos(e),t+i*Math.sin(e)],Mf=n=>[js[mf[n]],Mn(Ta(n)*2+1)],Qu={starter:["motelWorn","inn","business"],old:["gatehouse","manor","grand"],modern:["designMotel","stacked","skybridge"],city:["walkUp","corner","deco"],resort:["bungalows","palazzo","resort"],alpine:["skiInn","lodge","summitLodge"]},td=(n,t)=>!!n&&Object.hasOwn(n,t),Sa=(n,t=Qt)=>{let e=t.styles[n.d%3],i=td(Qu,n.look)||td(t.hotels,n.look)?n.look:e[(n.id-1)%e.length],s=t.hotels&&t.hotels[i],r=s?s[n.t-1].id||s[n.t-1]:Qu[i][n.t-1];return r==="motelWorn"&&n.cond>=50?"motelNew":r==="grand"&&(t.chateau||n.id%2)?"chateau":r},Sf=rn.y,wa=Math.SQRT1_2,wf=n=>(n.updateMatrixWorld(!0),n.traverse(t=>{t.matrixAutoUpdate=!1,t.isMesh&&Mu(t)}),n);async function zb({calm:n,onReady:t,onSlow:e}){Su("Figtree, sans-serif"),await document.fonts.load("800 40px Figtree").catch(()=>{});let i=document.createElement("div");i.className="street3",i.innerHTML='<canvas aria-hidden="true"></canvas><div class="tags"></div><div class="zoom"><button aria-label="Zoom in">+</button><button aria-label="Zoom out">&minus;</button></div>';let[s,r,o]=i.children,a=new Go({canvas:s,antialias:!0,powerPreference:"low-power"});a.toneMapping=Dl,a.shadowMap.enabled=!0,a.shadowMap.type=Ul,a.shadowMap.autoUpdate=!1;let c=new Mr,l=new Yi(-1,1,1,-1,1,1700),f=new Pr,h=new Lr;c.background=new oe,h.castShadow=!0,h.shadow.mapSize.setScalar(Math.min(4096,a.capabilities.maxTextureSize)),h.shadow.bias=-5e-4,h.shadow.normalBias=.3,h.position.set(-160,240,176),h.target.position.set(-40,0,0),Object.assign(h.shadow.camera,{left:-230,right:230,top:230,bottom:-230,near:20,far:620}),c.add(f,h,h.target);let d,u=vn(),m=(S,C,U,N,ct,ft=0,Ct=.4)=>{let jt=new Le(new $e(S,Ct,C),new sn({color:ct,roughness:.95}));return jt.position.set(U,ft-Ct/2,N),jt.receiveShadow=!0,d.add(jt),jt},x=(S,C,U,N=0,ct=d,ft=.2)=>{let Ct=qe(S);return Ct.position.set(C,ft,U),Ct.rotation.y=N,ct.add(Ct),Ct},g={},p=(S,C,U,N=0,ct=d,ft=.2)=>{let Ct=(g[S]=g[S]||qe(S)).clone();return Ct.position.set(C,ft,U),Ct.rotation.y=N,ct.add(Ct),Ct},y=new Ue,b=(S,C)=>{let U=qe(S).getObjectByName("body"),N=new Zi(U.geometry,U.material,C);return N.frustumCulled=!1,c.add(N),N};function _(){let S=[],C=(N,ct)=>S.push(new $e(74,.4,39).translate(N,-.07,ct));m(394,326,-52,3,Qt.road||"#5a6068");for(let N=0;N<6;N++)for(let ct of js)C(ct,Mn(N));for(let N=0;N<4;N++)C(pf,Mn(N));let U=new Le(Pn(S),new sn({color:"#d8d0c1",roughness:.95}));if(U.receiveShadow=!0,d.add(U),Qt.dash!==null){let N=new Zi(new Rn(3,.25).rotateX(-Math.PI/2).translate(0,.03,0),new sn({color:Qt.dash||"#f3e9c8"}),900),ct=new Ue,ft=0,Ct=[-135,-43,43],jt=(te,Te,qt,rt=1,gt=1)=>{ct.position.set(te,.04,Te),ct.rotation.y=qt,ct.scale.set(rt,1,gt),ct.updateMatrix(),N.setMatrixAt(ft++,ct.matrix)};for(let te=-1;te<6;te++){let Te=Mn(te)+25.5;for(let qt=-244;qt<144;qt+=8)Ct.some(rt=>Math.abs(qt-rt)<10)||jt(qt,Te,0);for(let qt of Ct)for(let rt=-2;rt<3;rt++)jt(qt-8.5,Te+rt*2,0,.8,4)}for(let te of Ct)for(let Te=0;Te<6;Te++)for(let qt=-15;qt<16;qt+=7.5)jt(te,Mn(Te)+qt,Math.PI/2);N.count=ft,N.receiveShadow=!0,d.add(N)}return U}let R=[],T=[],I={},E={},v=[],M=S=>E[S]=E[S]||import(new URL(`./city-${Ma[S]}.js`,import.meta.url).href).then(C=>{_f[S]=C.city;for(let U in C.city.hotels)Au(C.city.hotels[U]);t()}).catch(()=>{delete E[S]}),L=S=>{c.remove(S),Or(S),S.traverse(C=>{C.geometry&&C.geometry.dispose(),C.isInstancedMesh&&C.dispose()})};function X(S){if(R[Ke]&&(R[Ke].town.visible=R[Ke].group.visible=!1),Ke=S,Qt=_f[S],!R[S]){d=new Je,c.add(d);let U=Qt.build({town:d,scene:c,slab:m,streets:_,put:x,again:p,bag:N=>Wu(d,N),seeded:S>1?vn(9+S):u,block:Mf,calm:n});R[S]={...U,town:d},wf(d)}se=null,v=[S,...v.filter(U=>U!==S)];for(let U of v.splice(4))if(U){L(R[U].town),L(R[U].group);for(let N of T[U].values())N.G&&L(N.G);delete R[U],delete T[U]}else v.push(U);let C=R[S];if(d=C.town,d.visible=C.group.visible=!0,Qt.plan){let{roads:U,walks:N}=Qt.plan;Z.forEach((ct,ft)=>{let Ct=ct.road=U[ft%U.length],jt=Ct.len;ct.lo=0,ct.hi=jt,ct.x=(ct.x%jt+jt)%jt,ct.d=Qt.order.indexOf(Ct.d)}),$.forEach((ct,ft)=>{let Ct=ct.road=N[ft%N.length];ct.d=Qt.order.indexOf(Ct.d),ct.x=(ct.x%Ct.len+Ct.len)%Ct.len})}else{for(let U of Z)U.road=null,[U.lo,U.hi]=Qt.main&&Qt.main[U.r]||[U.r===4?-138:-244,142],U.d=Qt.order.indexOf(mn(Math.floor(U.r/2),0,2));for(let U of $)U.road=null,U.d=Qt.order.indexOf(Math.floor(U.r/2))}z.forEach((U,N)=>{U.own=U.own||U.m.geometry,U.m.geometry=C.rides&&C.rides[N]||U.own}),st.geometry=C.walker||(Qt.cold?I.cold:I.warm),Mt(0)}let z=["sedan","taxi","sedan","truck","shuttle"].map((S,C)=>({m:b(S,6),k:C})),Z=z.flatMap(({m:S,k:C})=>Array.from({length:6},(U,N)=>{let ct=(N*3+C)%7-1,ft=(N+C)%2?1:-1;return{m:S,i:N,z:Mn(ct)+25.5+ft*2.6,r:ct,way:ft,lo:-244,hi:142,x:-244+u()*386,v:9+u()*5,on:u()}}));{let S=z[2].m,C=S.geometry.attributes.color.clone(),U=S.geometry.clone();for(let N=0;N<C.count;N++){let ct=C.getX(N),ft=C.getY(N);ct>.4&&ft<.08&&C.setXYZ(N,.05*ct,.24*ct,.42*ct)}U.setAttribute("color",C),S.geometry=U}let st=b("guest",34),$=Array.from({length:34},(S,C)=>{let U=C%6;return{x:-220+u()*340,z:Mn(U)+18.2+u()*1.6,r:U,v:(1+u())*(C%2?1:-1),on:u()}});I.warm=st.geometry;{let S=new ye;S.box(.44,.8,.3,0,0,0,"#24303a").cyl(.26,.34,.75,0,.7,0,"#c4452f",8).ball(.24,0,1.66,0,"#f0c9a4",1).ball(.27,0,1.8,-.03,"#f3ead6",1).ball(.1,0,2.08,0,"#c4452f",0),I.cold=S.done("x").getObjectByName("body").geometry}let ut=[1,1,1],j=0;function Mt(S){j+=S;for(let C of Z){C.x+=C.v*C.way*S;let U=C.hi-C.lo;C.x>C.hi&&(C.x-=U),C.x<C.lo&&(C.x+=U);let N=C.on<.62*ut[C.d]*(Qt.cars??1)?mn(Math.min(C.hi-C.x,C.x-C.lo)/6,.01,1):0;if(C.road){let[ct,ft,Ct]=C.road.at(C.x,C.way*2.6);y.position.set(ct,.05,ft),y.rotation.set(0,Ct+(C.way>0?0:Math.PI),0)}else y.position.set(C.x,.05,C.z),y.rotation.set(0,C.way>0?0:Math.PI,0);y.scale.setScalar(N*1.15),y.updateMatrix(),C.m.setMatrixAt(C.i,y.matrix)}$.forEach((C,U)=>{C.x+=C.v*S;let N=C.road?C.road.len:122,ct=C.road?0:C.r===4?-138:-222,ft=N-ct;C.x>N&&(C.x-=ft),C.x<ct&&(C.x+=ft);let[Ct,jt,te]=C.road?C.road.at(C.x,U%3*.7-.7):[C.x,C.z,0];y.position.set(Ct,.15+Math.abs(Math.sin(j*6+U))*.1,jt),y.rotation.set(0,te+(C.v>0?Math.PI/2:-Math.PI/2),0),y.scale.setScalar(C.on<.7*ut[C.d]*(Qt.folk??1)?1.25:0),y.updateMatrix(),st.setMatrixAt(U,y.matrix)});for(let C of z)C.m.instanceMatrix.needsUpdate=!0;st.instanceMatrix.needsUpdate=!0,R[Ke]&&R[Ke].move(j,S,wt,Jt,ut)}let F=new Map,H=0,it=[],St=!1,W=null,et=0,bt="",dt=!0,Bt=!0,zt=!1,Yt=!1,ie=(()=>{let S=new Je,C=new Ci({color:"#ffd34d"});for(let[U,N,ct,ft]of[[74,1.4,0,19.2],[74,1.4,0,-19.2],[1.4,39.8,36.6,0],[1.4,39.8,-36.6,0]]){let Ct=new Le(new $e(U,.5,N),C);Ct.position.set(ct,.3,ft),S.add(Ct)}return S.visible=!1,c.add(S),S})(),lt=S=>S.traverse(C=>{if(C.name!=="lit")return;let U=new we;U.index=C.geometry.index,U.attributes=C.geometry.attributes,U.boundingSphere=C.geometry.boundingSphere,C.geometry=U}),_t=(S,C)=>S.traverse(U=>{U.name==="lit"&&ef(U.geometry,C)});function D(S="#a3b56f"){let C=new ye;C.box(71,.12,36,0,0,0,S);for(let U of[-17.6,17.6])for(let N=0;N<18;N++)C.box(3.6,.5,.16,-33.6+N*3.95,1,U,"#ffffff").box(.2,1.7,.2,-35.4+N*3.95,0,U,"#ffffff");for(let U of[-35.4,35.4])for(let N=0;N<9;N++)C.box(.16,.5,3.6,U,1,-15.6+N*3.9,"#ffffff");for(let U=0;U<12;U++)C.bush(-30+u()*60,-13+u()*22,.5+u()*.6,.1);return C.done("lot")}function Ht(){let S=new ye,C="#a9573d",U="#f7efdd";S.box(30,.15,26,0,0,0,"#79bd58").box(20,7,10,0,.15,-3,C).box(20.6,.5,10.6,0,7,-3,U).hip(21,11,3.6,12,0,7.5,-3,"#4d5a66").grid(20,10,0,2,3.3,{gap:3.2,on:"enw"}),S.box(5,11,5,0,.15,2.4,C).box(5.6,.4,5.6,0,11,2.4,U).hip(6,6.01,3,.2,0,11.4,2.4,"#4d5a66").finial(0,14.2,2.4).door(0,.3,4.95,"#2f5d46").win(0,7.4,4.93,1.6,2).sign("YOUR NAME SCHOLARS",9,1,"#2f4a3c","#f3d58c",0,4.6,5.02).box(9.2,1.2,.1,0,4,4.9,U);for(let N of[-7.5,-4.2,4.2,7.5])S.win(N,1.2,2.03,1.4,1.7).win(N,4.4,2.03,1.4,1.7);return S.tree(-11,8,1,.15).tree(11,8,1,.15),S.done("school")}let pt=(S,C,U,N,ct=1)=>{let ft=qe(S.show);Js(ft,S.who),ft.position.set(U,0,N),ft.scale.setScalar(ct),C.add(ft)};g.forsale=(()=>{let S=new ye,C="#ffffff",U="#5b3a24";for(let N of[-6.2,6.2])S.box(.9,10.2,.9,N,0,0,U).box(1.3,.5,1.3,N,10.2,0,C);S.box(13.6,.8,.8,0,8.9,0,U).box(11.2,5.6,.5,0,2.7,0,C);for(let N of[-4.4,4.4])S.box(.22,.9,.22,N,8.2,0,"#2c363d");return S.sign("FOR SALE",10.6,5,"#c93a26","#ffffff",0,5.5,.28),S.done("forsale")})();let Ot={hotel(S,C){if(S.work==="build"){C.add(p("site",0,0,0,C,0)),p("crane",-14,-11,0,C,0).scale.setScalar(.9);let Ct=xa(S.who);Ct.position.set(-19.2,.14,17),C.add(Ct);return}let U=Sa(S),N=Uu(U,S.am,S.plus,{...S.who,name:S.name,flag:S.flag},S.next),ct=N.getObjectByName("hotel");if(S.paint&&cf(ct,U,S.paint),S.cond<45&&U!=="motelWorn"&&Pu(ct),C.add(N),S.work==="shut"?p("crane",24,-13,0,C,0).scale.setScalar(.95):S.work&&p("truck",-12,21.6,0,C,0),S.sale){let ft=p("forsale",12.5,19,Math.PI/4,C,.1);ft.name="forsale"}S.show&&(S.show==="ribbon"?pt(S,C,0,17.4,1.2):pt(S,C,-1,20.6))},lot(S,C){let U=(g["lot"+Qt.lot]=g["lot"+Qt.lot]||D(Qt.lot)).clone();U.position.x=ui.x,C.add(U),S.next&&lf(C,S.next)},hq(S,C){let U=qe(["","officeShop","officeFloor",S.own?"towerOwn":"towerRent"][S.lv]);Js(U,S.who),C.add(U),S.show&&pt(S,C,20,20.6,1.15)},gift(S,C){let U=S.k==="school"?Ht():qe(S.k==="wing"?"hospital":"library");Js(U,S.who),C.add(U)},gate(S,C){let{group:U,lit:N}=Ju(Ma[Ke]||"avalon",Qt.plan.lots,S);C.add(U);let ct=Vr(C,N,.5);ct.name="pool",ct.userData.own=1},mark(S,C){let{model:U,crane:N,lit:ct}=Ku(Ma[Ke]||"avalon",S.stage);if(C.add(U),ct.length){let ft=Vr(C,ct,.6);ft.name="pool",ft.userData.own=1}N&&p("crane",...N,0,C,0)},green(S,C){if(Qt.green){let N=new ye;Qt.green(N),C.add(N.done("green"));return}let U=new ye;U.box(34,.1,32,0,0,0,"#79bd58").box(34,.06,2.4,0,.1,4,"#e4d6b5").box(2.4,.06,32,0,.1,0,"#e4d6b5").cyl(4,4,.08,0,.1,4,"#e4d6b5",20),C.add(U.done("green"));for(let[N,ct]of[[-12,-9],[-7,-4],[9,-10],[13,-3],[-13,11],[12,11]])p(N===9?"pine":"tree",N,ct,0,C,.1);p("bench",-6,7.4,Math.PI,C,.1),p("bench",6,7.4,Math.PI,C,.1)},park(S,C){p("fountain",0,0,0,C,0);for(let[U,N]of[[-14,-8],[14,-8],[-14,9],[14,9],[0,-13]])p("tree",U,N,0,C,0);p("bench",-6,9,0,C,0),p("bench",8,9,0,C,0)}},vt=new hn,Zt={exchange:12,auction:17,deals:15,home:15};function Dt(S){let C=new Je;Ot[S.kind](S.want,C),C.position.set(S.x,.14,S.z),C.rotation.y=S.ry||0,S.kind==="hotel"&&lt(C),wf(C),S.G&&(c.remove(S.G),Or(S.G),S.G.traverse(N=>{N.userData.own&&N.geometry.dispose()})),S.G=C,S.built=S.look,S.occ=-1,c.add(C);let U=C.getObjectByName("hotel")||C;vt.setFromObject(U),S.top=Math.min(vt.max.y,110),S.tall=vt.clone(),vt.setFromObject(C),S.all=vt.clone(),S.all.max.y=Math.min(S.all.max.y,7),P(C),dt=Bt=!0}let P=(S,C=!!W)=>S.traverse(U=>{(U.name==="lit"||U.name==="pool")&&(U.visible=C)});function w(S){if(H=S.city,!_f[H]){M(H);return}let C=S.city!==Ke||!R[Ke];if(C){for(let rt of F.values())rt.G&&(rt.G.visible=!1),rt.btn&&(rt.btn.remove(),rt.btn=null);it=[],F=T[S.city]=T[S.city]||new Map,X(S.city),bt="";for(let rt of F.values())rt.G&&(rt.G.visible=!0);ot=null,Pt=[0,0],Bt=!0}let U=new Set,N=(rt,gt,ge,xe,be,Jn,fs)=>{U.add(rt);let gn=F.get(rt);return gn||F.set(rt,gn={key:rt,kind:gt}),gn.kind!==gt&&(gn.kind=gt,gn.built=null),Object.assign(gn,{x:ge,z:xe,want:be,look:Jn,tag:fs,ry:0,cx:ge+ui.x,cz:xe}),gn.built!==Jn&&!it.includes(gn)&&it.push(gn),gn},ct=new Set(S.hide||[]),ft=(rt,gt)=>Qt.plan&&S.doors?S.doors[rt+","+gt]||[]:null,Ct=(rt,gt,ge,xe=0)=>Object.assign(rt,{ry:xe,cx:gt,cz:ge});for(let rt of S.hotels){let gt={...rt,next:ft(rt.d,rt.slot)},[ge,xe,be]=yf(gt.d,gt.slot),[Jn,fs]=vf(ge,xe,be),gn=[gt.who.color,gt.who.mark.d,gt.who.plate,gt.flag&&gt.flag.color+gt.flag.mark.d];Ct(N(`${gt.d},${gt.slot}`,"hotel",Jn,fs,gt,JSON.stringify([gt.next,gt.id,gt.name,gt.t,gt.am,gt.plus,gt.work,gt.paint,gt.work==="build"?0:Sa(gt),gt.cond<45,gn,gt.show,gt.sale]),!gt.on&&ct.has(gt.mine?"you":gt.sale?"sale":"foe")?null:{a:"sel",v:""+gt.id,name:gt.name,sub:gt.sub,say:gt.say,icon:gt.icon,color:gt.who.color,cls:gt.mine?"mine":gt.sale?"sale":"",on:gt.on,pop:gt.pop,rank:gt.on?0:gt.mine||gt.sale?1:2}),ge,xe,be)}for(let rt of S.lots){let[gt,ge,xe]=yf(...rt),[be,Jn]=vf(gt,ge,xe),fs=ft(...rt);Ct(N(rt.join(),"lot",be,Jn,{l:rt,next:fs},"lot"+fs,ct.has("sale")&&S.lotOn!==rt.join()?null:{a:"lot",v:rt.join(),name:"Lot",say:S.lotSay[rt[0]%3],cls:"lot",on:S.lotOn===rt.join(),rank:4}),gt,ge,xe)}if(S.hq){let[rt,gt,ge]=Qt.plan?Qt.plan.hq:[pf+(S.hq.lv?0:2),Mn(3),0];Ct(N("hq",S.hq.lv?"hq":"park",rt,gt,S.hq,JSON.stringify([S.hq.lv,S.hq.own,S.hq.who.color,S.hq.who.company,S.hq.who.mark.d,S.hq.show]),S.hq.lv&&!ct.has("you")?{a:"go",v:"money",name:S.hq.name,say:S.hq.name+", your office",cls:"place",rank:3}:null),rt,gt,ge)}let jt=Qt.gifts(Mf);for(let rt in jt)S.gifts.some(gt=>gt.k===rt)||Ct(N("gift"+rt,"green",jt[rt][0],jt[rt][1],0,"green",null),...jt[rt]);for(let rt of S.gifts)Ct(N("gift"+rt.k,"gift",jt[rt.k][0],jt[rt.k][1],rt,JSON.stringify([rt.k,rt.who.company]),{name:rt.name,cls:"plain",rank:5}),...jt[rt.k]);for(let rt of S.own||[])N("gate"+rt.d,"gate",0,0,rt,JSON.stringify(rt),null);let te=S.mark&&$u[Ma[H]||"avalon"];te&&Ct(N("mark","mark",te[0],te[1],S.mark,"mark"+S.mark.stage,ct.has("place")?null:{a:"go",v:"mark",name:S.mark.name,say:S.mark.say,cls:"place",rank:3}),...te);let Te=Qt.spots(Mf);for(let rt of S.places){let gt=Te[rt.k];gt&&(U.add(rt.k),F.has(rt.k)||F.set(rt.k,{}),Object.assign(F.get(rt.k),{key:rt.k,kind:"place",built:1,look:1,x:gt[0],z:gt[1],top:gt[2],tag:ct.has("place")?null:{a:rt.a,v:rt.v,name:rt.name,say:rt.say,cls:"place",rank:3},all:new hn(new O(gt[0]-(Zt[rt.k]||20),0,gt[1]-13),new O(gt[0]+(Zt[rt.k]||20),14,gt[1]+13))}))}for(let[rt,gt]of F)U.has(rt)||(gt.G&&(c.remove(gt.G),Or(gt.G),Bt=!0),gt.btn&&gt.btn.remove(),F.delete(rt));it=it.filter(rt=>F.get(rt.key)===rt);for(let rt of F.values())rt.kind==="hotel"&&rt.want.on&&(ie.position.set(rt.cx,0,rt.cz),ie.rotation.y=rt.ry);if(ie.visible=S.hotels.some(rt=>rt.on)||!!S.lotOn,S.lotOn){let[rt,gt,ge=0]=yf(...S.lotOn.split(",").map(Number));ie.position.set(rt,0,gt),ie.rotation.y=ge}Wt!==S.pad&&(Wt=S.pad,K&&B()),ut=S.busy.map(rt=>mn(rt,.5,1.7));let qt=[Ke,S.night,S.season].join();if(bt!==qt){bt=qt,W=S.night;let rt=S.season;et=Qt.snow?+Qt.snow(rt):0;let gt=et>.5,ge=R[Ke];ba(et),_a(W?1:0),ge.mood({season:rt,snow:gt,night:W,calm:n}),ge.curb.material.color.set(gt?"#d5dde2":Qt.curb||"#d8d0c1");let xe={bg:gt?W?"#5b7fa0":"#dbe6ee":W?"#1f4d4a":"#86b566",hemi:[W?"#6d8fd0":"#d8efff",W?"#4a5378":"#b9a98c",W?gt?1.3:1.9:gt?2:2.3],sun:[W?"#8fb0ff":"#fff1d6",W?.8:gt?2.9:3.2],...Qt.sky&&Qt.sky(rt,W)};c.background.set(xe.bg),f.color.set(xe.hemi[0]),f.groundColor.set(xe.hemi[1]),f.intensity=xe.hemi[2],h.color.set(xe.sun[0]),h.intensity=xe.sun[1],d.traverse(be=>{be.name==="lit"&&(be.visible=!!W,ef(be.geometry,.55))});for(let be of F.values())be.G&&P(be.G);Bt=!0}if(C&&St&&zt){let rt=S.hotels.find(gt=>gt.mine);Ut(()=>rt?Lt(rt.id):Ae())}k(),le()}function k(){for(let S of F.values()){let C=S.tag;if(!C){S.btn&&(S.btn.remove(),S.btn=null);continue}(!S.btn||S.btn.tagName==="BUTTON"!=!!C.a)&&(S.btn&&S.btn.remove(),S.btn=document.createElement(C.a?"button":"span"),r.append(S.btn),S.sig="");let U=JSON.stringify(C);if(S.sig===U)continue;S.sig=U;let N=S.btn;N.style.background=C.cls==="mine"?C.color:"",N.className="tag "+(C.cls||"")+(C.on?" on":""),C.a&&(N.dataset.a=C.a,N.dataset.v=C.v,N.setAttribute("aria-label",C.say)),N.replaceChildren(),C.icon&&(N.insertAdjacentHTML("beforeend",C.icon),N.firstElementChild.style.background=C.color);let ct=document.createElement("b");if(ct.textContent=C.name,N.append(ct),C.sub){let ft=document.createElement("small");ft.textContent=C.sub,N.append(ft)}if(C.pop&&!n){let ft=document.createElement("i");ft.className="pop3 "+(C.pop[0]==="-"?"dn":"up"),ft.textContent=C.pop,N.append(ft)}N.w=0}dt=!0}let nt=new O;function ht(){let S=[...F.values()].filter(U=>U.btn).sort((U,N)=>U.tag.rank-N.tag.rank||N.x+N.z-U.x-U.z),C=[];for(let U of S)U.btn.w||(U.btn.classList.remove("small"),U.btn.w=U.btn.offsetWidth,U.btn.h=U.btn.offsetHeight);for(let U of S){nt.set(U.x,(U.top||8)+2,U.z).project(l);let N=(nt.x+1)/2*K,ct=(1-nt.y)/2*Rt,ft=U.btn.w,Ct=U.btn.h,jt=qt=>C.some(rt=>Math.abs(rt[0]-N)<(rt[2]+qt)/2+3&&ct-Ct<rt[1]+3&&rt[1]-rt[3]<ct+3),te=U.tag.rank&&(mt<1.9&&U.tag.rank>1||jt(ft));te&&(ft=30,Ct=30);let Te=!U.tag.a&&te;U.btn.classList.toggle("small",!!te),U.btn.style.display=Te?"none":"",Te||C.push([N,ct,ft,Ct]),U.btn.style.transform=`translate(${N.toFixed(1)}px,${ct.toFixed(1)}px) translate(-50%,-100%)`}}let K=0,Rt=0,mt=2.4,wt=0,Jt=0,ot=null,Pt=[0,0],kt=0,Wt=0,Nt=()=>[Math.max(K/360,Rt/330,.9),Math.max(K,380)/42],he=(S,C)=>{let U=S/mt,N=C/mt/Sf;return[(U+N)*wa,(N-U)*wa]},se=null,Me=()=>{let S=Qt.plan?262:230,C=Qt.plan?Math.round(wt/50)*50:-40,U=Qt.plan?Math.round(Jt/50)*50:0,N=[C,U,S].join();N!==se&&(se=N,h.position.set(C-120,240,U+176),h.target.position.set(C,0,U),h.target.updateMatrixWorld(),Object.assign(h.shadow.camera,{left:-S,right:S,top:S,bottom:-S}),h.shadow.camera.updateProjectionMatrix(),Bt=!0)};function B(){let[S,C]=Nt(),U={x:[-200,118],z:[-138,190],...Qt.lim};mt=mn(mt,S,C),wt=mn(wt,...U.x),Jt=mn(Jt,...U.z),Object.assign(l,{left:-K/2/mt,right:K/2/mt,top:(Rt+Wt)/2/mt,bottom:-(Rt-Wt)/2/mt}),l.position.set(wt,0,Jt).addScaledVector(rn,700),l.lookAt(wt,0,Jt),l.updateProjectionMatrix(),l.updateMatrixWorld(),Me(),dt=!0}let At=(S,C)=>{let[U,N]=he(S,C);wt-=U,Jt-=N,B()};function tt(S,C=K/2,U=(Rt+Wt)/2){ot=null;let[N,ct]=Nt(),ft=mn(mt*S,N,ct),[Ct,jt]=he(C-K/2,U-(Rt+Wt)/2),te=1-mt/ft;wt+=Ct*te,Jt+=jt*te,mt=ft,kt=mt,B(),le()}function at(S,C,U=mt){let[N,ct]=Nt();if(U=mn(U,N,ct),n||!zt)return wt=S,Jt=C,mt=U,B(),le();ot={x:S,z:C,n:U,x0:wt,z0:Jt,n0:mt,k:0},le()}function Lt(S,C){let U=[...F.values()].find(te=>te.kind==="hotel"&&te.want.id===S);if(!U)return;let N=(U.top||14)*.82,ct=N/2/Sf*wa,ft=Math.min(K/88,(Rt-Wt)/(N+52)),[Ct,jt]=vf(U.cx,U.cz,U.ry,ui.x*.3);at(Ct-ct,jt-ct,C?Math.min(kt||mt,ft):Math.max(kt||mt,Math.min(ft,3)))}let Ut=S=>{let C=zt;zt=!1,S(),zt=C},re=S=>{let C=Math.min(K/270,(Rt-Wt)/150);if(Qt.plan)return at(...Qt.plan.view[S],Math.max(C,1.2));at(js[1],Mn(Ta(S)*2)+(Qt.dist&&Qt.dist[S]!==void 0?Qt.dist[S]:18),Math.max(C,1.2))},Ae=()=>{let S=Qt.open||0;if(!Array.isArray(S))return re(S);let[C,U]=Nt(),N=mn(Math.min(K/S[2],(Rt-Wt)/S[2]/1.25),C,U),ct=Wt&&K<700?(Qt.rise||0)/N/Sf*wa:0;at(S[0]-ct,S[1]-ct,N)};function Fe(){let S=i.parentElement;if(!S)return;let C=S.clientWidth,U=S.clientHeight;if(!C||!U)return;let N=!K;K=C,Rt=U,a.setPixelRatio(Math.min(devicePixelRatio,2)),a.setSize(K,Rt,!1),N&&(mt=kt=Math.max(K/190,2)),B(),zt&&Ft(0),le()}let ae=new Map,Ve=0,on=0,nr=0,ir=()=>{let S=[...ae.values()];return[S.reduce((C,U)=>C+U[0],0)/S.length,S.reduce((C,U)=>C+U[1],0)/S.length]},Un=()=>{let[S,C]=[...ae.values()];return Math.hypot(S[0]-C[0],S[1]-C[1])};i.addEventListener("pointerdown",S=>{ae.size||(Ve=0),!(S.target.closest(".zoom")||S.button)&&(ae.set(S.pointerId,[S.clientX,S.clientY]),ot=null,Pt=[0,0],ae.size===2&&(on=Un(),Ve=99))}),i.addEventListener("pointermove",S=>{if(!ae.get(S.pointerId))return;let U=ir();ae.set(S.pointerId,[S.clientX,S.clientY]);let N=ir(),ct=N[0]-U[0],ft=N[1]-U[1];if(Ve+=Math.abs(ct)+Math.abs(ft),!(Ve<8)){if(!i.hasPointerCapture(S.pointerId))try{i.setPointerCapture(S.pointerId)}catch{}if(ae.size===2){let Ct=Un(),jt=i.getBoundingClientRect();tt(Ct/on,N[0]-jt.left,N[1]-jt.top),on=Ct}At(ct,ft),Pt=[ct,ft],nr=S.timeStamp,le()}});let cs=S=>{ae.delete(S.pointerId)&&(S.type==="pointerup"&&!ae.size&&Ve<8&&!S.target.closest(".tag")&&ls(S),(n||S.timeStamp-nr>60)&&(Pt=[0,0]),le())};i.addEventListener("pointerup",cs),i.addEventListener("pointercancel",cs),i.addEventListener("click",S=>{Ve>=8&&S.detail&&(S.stopPropagation(),S.preventDefault())},!0),i.addEventListener("wheel",S=>{S.preventDefault();let C=i.getBoundingClientRect();ot=null,S.ctrlKey||!S.deltaX?tt(Math.exp(-S.deltaY*(S.ctrlKey?.01:.0015)),S.clientX-C.left,S.clientY-C.top):At(-S.deltaX,-S.deltaY),le()},{passive:!1}),o.children[0].onclick=()=>{tt(1.4)},o.children[1].onclick=()=>{tt(.71)};let sr={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]},Yr=S=>{if(sr[S.key])At(...sr[S.key]);else if(S.key==="+"||S.key==="=")tt(1.25);else if(S.key==="-")tt(.8);else return;S.preventDefault(),le()},pi=new sa,rr=new O;function ls(S){let C=i.getBoundingClientRect();pi.setFromCamera(new xt((S.clientX-C.left)/K*2-1,1-(S.clientY-C.top)/Rt*2),l);let U=null,N=1e9;for(let ct of F.values())if(ct.tag&&ct.tag.a){for(let ft of[ct.all,ct.kind==="hotel"&&ct.tall])if(ft&&pi.ray.intersectBox(ft,rr)){let Ct=rr.distanceTo(pi.ray.origin);Ct<N&&(N=Ct,U=ct)}}U&&U.btn.click()}let mi=new Mr,Dn=new Yi(-1,1,1,-1,1,900),Li=new Map,Nn=300,Sn=220,A=[];{let S=new Pr("#d8efff","#b9a98c",2.3),C=new Lr("#fff1d6",3.2);C.position.set(-80,120,88),C.castShadow=!0,C.shadow.mapSize.setScalar(1024),C.shadow.bias=-5e-4,C.shadow.normalBias=.3,Object.assign(C.shadow.camera,{left:-60,right:60,top:90,bottom:-60,near:10,far:330}),mi.add(S,C,C.target)}let V=(S,C)=>{let U={...S,look:C,cond:80};return{id:Sa(U),who:{...S.who,name:S.name},paint:S.paint}},J=S=>JSON.stringify([S.id,S.paint,S.who.name,S.who.color,S.who.mark.d]);function q(S){let C=qe(S.id);Js(C,S.who),S.paint&&cf(C,S.id,S.paint),wf(C),P(C,!1),mi.add(C);let U=new hn().setFromObject(C),N=U.getCenter(new O),ct=new O;Dn.position.copy(N).addScaledVector(rn,400),Dn.lookAt(N),Dn.updateMatrixWorld(!0);let ft=1e9,Ct=-1e9,jt=-1e9,te=1e9;for(let be=0;be<8;be++)ct.set(be&1?U.max.x:U.min.x,be&2?U.max.y:U.min.y,be&4?U.max.z:U.min.z).applyMatrix4(Dn.matrixWorldInverse),ft=Math.min(ft,ct.x),Ct=Math.max(Ct,ct.x),te=Math.min(te,ct.y),jt=Math.max(jt,ct.y);let Te=Math.max((Ct-ft)/Nn,(jt-te)/Sn)*1.03/2,qt=(ft+Ct)/2,rt=(jt+te)/2;Object.assign(Dn,{left:qt-Nn*Te,right:qt+Nn*Te,top:rt+Sn*Te,bottom:rt-Sn*Te}),Dn.updateProjectionMatrix();let gt=a.getPixelRatio(),ge=a.shadowMap.needsUpdate;_a(0),ba(0),a.shadowMap.needsUpdate=!0,a.setViewport(0,0,Nn/gt,Sn/gt),a.setScissor(0,0,Nn/gt,Sn/gt),a.setScissorTest(!0),mi.background=c.background.clone().set("#dfe9ec"),a.render(mi,Dn),a.setScissorTest(!1),a.setViewport(0,0,K,Rt),a.shadowMap.needsUpdate=ge;let xe=document.createElement("canvas");return xe.width=Nn,xe.height=Sn,xe.getContext("2d").drawImage(s,0,s.height-Sn,Nn,Sn,0,0,Nn,Sn),_a(W?1:0),ba(et),mi.remove(C),Or(C),C.traverse(be=>{be.geometry&&be.geometry.dispose()}),dt=!0,xe.toDataURL("image/jpeg",.85)}function G(S,C,U){A=[];let N=[...F.values()].find(ft=>ft.kind==="hotel"&&ft.want.id===S);if(!N||!zt||!K)return!1;let ct=Sa({...N.want,cond:80});for(let ft of C){let Ct=V(N.want,ft),jt=J(Ct),te=Ct.id===ct,Te=Li.get(jt);U(ft,Te||"",te),Te||A.push(()=>{let qt=q(Ct);Li.set(jt,qt),Li.size>40&&Li.delete(Li.keys().next().value),U(ft,qt,te)})}return le(),!0}function yt(S,C){if(!St||H!==Ke||!K)return null;let U=ie.visible,N=document.createElement("canvas");for(N.width=S,N.height=C,ot=null,Pt=[0,0];it.length;)Dt(it.shift());return ie.visible=!1,a.setPixelRatio(1),a.setSize(S,C,!1),B(),Ft(0),N.getContext("2d").drawImage(s,0,0,S,C),ie.visible=U,a.setPixelRatio(Math.min(devicePixelRatio,2)),a.setSize(K,Rt,!1),Ft(0),N}let Et=0,Vt=0,Gt=0,$t=!1,ee=!0;function Ft(S){if(ot){ot.k=Math.min(1,ot.k+S/.6);let C=1-(1-ot.k)**3;wt=ot.x0+(ot.x-ot.x0)*C,Jt=ot.z0+(ot.z-ot.z0)*C,mt=ot.n0*(ot.n/ot.n0)**C,B(),ot.k===1&&(ot=null)}for(let C of F.values())C.kind==="hotel"&&C.G&&C.occ!==C.want.occ&&(C.occ=C.want.occ,_t(C.G,C.occ));Bt&&(a.shadowMap.needsUpdate=!0,Bt=!1),a.render(c,l),ht(),dt=!1}function de(S){if(Yt){if(it.length)Dt(it.shift()),St&&zt&&(Bt=!it.length,Ft(Math.min(.1,(S-Et)/1e3)),Bt=!!it.length),!it.length&&!St&&(St=!0,t()),Et=S;else if(zt&&A.length)A.shift()(),Ft(0),Et=S;else if(zt){let C=Math.min(.1,(S-Et)/1e3),U=!n&&!$t;if(U&&!ot&&!ae.size&&S-Et<30)return requestAnimationFrame(de);U&&(Mt(C),ee&&++Gt>20&&(Vt+=S-Et>90?1:0,Vt>40&&Vt>(Gt-20)*.6&&(ee=!1,e()))),!ae.size&&(Math.abs(Pt[0])>.3||Math.abs(Pt[1])>.3)&&(At(...Pt),Pt=Pt.map(N=>N*.92)),(U||dt||ot)&&Ft(C),Et=S}if(document.hidden||!it.length&&(!zt||!A.length)&&(!zt||(n||$t)&&!dt&&!ot)){Yt=!1;return}requestAnimationFrame(de)}}function le(){Yt||(Yt=!0,requestAnimationFrame(de))}return document.addEventListener("visibilitychange",le),s.addEventListener("webglcontextlost",S=>{S.preventDefault(),e()}),i.info=()=>({...a.info.render,x:wt,z:Jt,s:mt,left:it.length+(ot?1:0),at:S=>{let C=[...F.values()].find(N=>N.kind==="hotel"&&N.want.id===S);nt.set(C.x,3,C.z+10).project(l);let U=i.getBoundingClientRect();return[U.left+(nt.x+1)/2*K,U.top+(1-nt.y)/2*Rt]}}),{el:i,data:w,look:Lt,pics:G,shot:yt,dist:re,open:Ae,at:(S,C,U)=>at(S,C,K/U),size:Fe,key:Yr,ready:()=>St&&H===Ke&&!!R[Ke],mount(S){zt=S,S&&(Fe(),le())},still(S){$t!==S&&($t=S,S&&(kt=kt||mt),le())},patient(){ee=!1}}}export{mf as CITY_COL,js as COL,Ma as FILES,ye as Kit,ob as LOTD,rb as LOTW,Mn as ROW,Tt as T,Du as TOWN,pf as WEST,qs as along,Wu as bag,Fu as blocksOf,df as bridge,Ix as carry,mn as clamp,zb as create,xb as crowd,Hu as draw,lb as dressed,bb as drift,Gu as ease,Ks as east,_b as figure,vb as fir,Ou as flat,hf as grow,zu as homes,Ax as house,uf as islands,Yn as lay,qe as make,Hn as mats,Br as matte,Pn as mergeGeometries,Vu as mix,Sa as modelOf,Xu as neon,Bu as paint,Mb as palm,Vr as pools,yn as rail,vn as random,as as rect,fb as replan,Rx as rezone,Px as rough,Fr as round,zr as solid,Ln as south,gb as spread,mb as terrain,cb as track,Nu as traffic,yb as tree,Ex as wall,ab as winding};

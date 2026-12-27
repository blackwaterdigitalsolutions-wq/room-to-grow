/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var hd=0,Df=1,ud=2;var $h=1,Zr=2,li=3,Jn=0,an=1,On=2,Di=0,Ws=1,Ho=2,Nf=3,Of=4,dd=5,Ki=100,pd=101,md=102,gd=103,xd=104,bd=200,_d=201,yd=202,vd=203,_c=204,yc=205,Md=206,Sd=207,wd=208,Td=209,Ed=210,Ad=211,Cd=212,Rd=213,Id=214,vc=0,Mc=1,Sc=2,Zs=3,wc=4,Tc=5,Ec=6,Ac=7,qh=0,Pd=1,Ld=2,Ni=0,Ud=1,Dd=2,Nd=3,Od=4,Fd=5,Bd=6,Jr=7;var Kh=300,Js=301,$s=302,Cc=303,Rc=304,xa=306,Ic=1e3,ts=1001,Pc=1002,bn=1003,zd=1004;var oo=1005;var kn=1006,Ba=1007;var es=1008;var di=1009,jh=1010,Qh=1011,Or=1012,Yl=1013,ns=1014,Zn=1015,$r=1016,kl=1017,Zl=1018,qs=1020,tu=35902,eu=1021,nu=1022,Fn=1023,iu=1024,su=1025,Xs=1026,Ks=1027,Jl=1028,$l=1029,ru=1030,ql=1031;var Kl=1033,Fo=33776,Bo=33777,zo=33778,Vo=33779,Lc=35840,Uc=35841,Dc=35842,Nc=35843,Oc=36196,Fc=37492,Bc=37496,zc=37808,Vc=37809,Gc=37810,Hc=37811,Wc=37812,Xc=37813,Yc=37814,kc=37815,Zc=37816,Jc=37817,$c=37818,qc=37819,Kc=37820,jc=37821,Go=36492,Qc=36494,tl=36495,ou=36283,el=36284,nl=36285,il=36286;var Wo=2300,sl=2301,za=2302,Ff=2400,Bf=2401,zf=2402;var Vd=3200,Gd=3201;var au=0,Hd=1,Ui="",on="srgb",rr="srgb-linear",ba="linear",Te="srgb";var Es=7680;var Vf=519,Wd=512,Xd=513,Yd=514,cu=515,kd=516,Zd=517,Jd=518,$d=519,Gf=35044;var Hf="300 es",hi=2e3,Xo=2001,Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Va=Math.PI/180,rl=180/Math.PI;function or(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function Ze(n,t,e){return Math.max(t,Math.min(e,n))}function qd(n,t){return(n%t+t)%t}function Ga(n,t,e){return(1-e)*n+e*t}function Sr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _t=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fe=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],d=i[7],u=i[2],h=i[5],p=i[8],x=s[0],g=s[3],m=s[6],y=s[1],_=s[4],b=s[7],C=s[2],T=s[5],R=s[8];return r[0]=o*x+a*y+c*C,r[3]=o*g+a*_+c*T,r[6]=o*m+a*b+c*R,r[1]=l*x+f*y+d*C,r[4]=l*g+f*_+d*T,r[7]=l*m+f*b+d*R,r[2]=u*x+h*y+p*C,r[5]=u*g+h*_+p*T,r[8]=u*m+h*b+p*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-i*r*f+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],d=f*o-a*l,u=a*c-f*r,h=l*r-o*c,p=e*d+i*u+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*l-f*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(f*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=h*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ha.makeScale(t,e)),this}rotate(t){return this.premultiply(Ha.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ha=new fe;function lu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Yo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kd(){let n=Yo("canvas");return n.style.display="block",n}var Wf={};function Pr(n){n in Wf||(Wf[n]=!0,console.warn(n))}function jd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Qd(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var xe={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Te&&(n.r=ui(n.r),n.g=ui(n.g),n.b=ui(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Te&&(n.r=Ys(n.r),n.g=Ys(n.g),n.b=Ys(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ui?ba:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xf=[.64,.33,.3,.6,.15,.06],Yf=[.2126,.7152,.0722],kf=[.3127,.329],Zf=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xe.define({[rr]:{primaries:Xf,whitePoint:kf,transfer:ba,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:Yf,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:Xf,whitePoint:kf,transfer:Te,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:Yf,outputColorSpaceConfig:{drawingBufferColorSpace:on}}});var As,ol=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{As===void 0&&(As=Yo("canvas")),As.width=t.width,As.height=t.height;let i=As.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=As}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ui(e[i]/255)*255):e[i]=ui(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ep=0,ko=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=or(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wa(s[o].image)):r.push(Wa(s[o]))}else r=Wa(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Wa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ol.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var np=0,cn=class n extends Fi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ts,s=ts,r=kn,o=es,a=Fn,c=di,l=n.DEFAULT_ANISOTROPY,f=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=or(),this.name="",this.source=new ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ic:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case Pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ic:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case Pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Kh;cn.DEFAULT_ANISOTROPY=1;var De=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],f=c[4],d=c[8],u=c[1],h=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,b=(h+1)/2,C=(m+1)/2,T=(f+u)/4,R=(d+x)/4,E=(p+g)/4;return _>b&&_>C?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=T/i,r=R/i):b>C?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=T/s,r=E/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=R/r,s=E/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(d-x)/y,this.z=(u-f)/y,this.w=Math.acos((l+h+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends Fi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new cn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ko(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends al{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Zo=class extends cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends cn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],f=i[s+2],d=i[s+3],u=r[o+0],h=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=h,t[e+2]=p,t[e+3]=x;return}if(d!==x||c!==u||l!==h||f!==p){let g=1-a,m=c*u+l*h+f*p+d*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let C=Math.sqrt(_),T=Math.atan2(C,m*y);g=Math.sin(g*T)/C,a=Math.sin(a*T)/C}let b=a*y;if(c=c*g+u*b,l=l*g+h*b,f=f*g+p*b,d=d*g+x*b,g===1-a){let C=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=C,l*=C,f*=C,d*=C}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],f=i[s+3],d=r[o],u=r[o+1],h=r[o+2],p=r[o+3];return t[e]=a*p+f*d+c*h-l*u,t[e+1]=c*p+f*u+l*d-a*h,t[e+2]=l*p+f*h+a*u-c*d,t[e+3]=f*p-a*d-c*u-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(s/2),d=a(r/2),u=c(i/2),h=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*f*d+l*h*p,this._y=l*h*d-u*f*p,this._z=l*f*p+u*h*d,this._w=l*f*d-u*h*p;break;case"YXZ":this._x=u*f*d+l*h*p,this._y=l*h*d-u*f*p,this._z=l*f*p-u*h*d,this._w=l*f*d+u*h*p;break;case"ZXY":this._x=u*f*d-l*h*p,this._y=l*h*d+u*f*p,this._z=l*f*p+u*h*d,this._w=l*f*d-u*h*p;break;case"ZYX":this._x=u*f*d-l*h*p,this._y=l*h*d+u*f*p,this._z=l*f*p-u*h*d,this._w=l*f*d+u*h*p;break;case"YZX":this._x=u*f*d+l*h*p,this._y=l*h*d+u*f*p,this._z=l*f*p-u*h*d,this._w=l*f*d-u*h*p;break;case"XZY":this._x=u*f*d-l*h*p,this._y=l*h*d-u*f*p,this._z=l*f*p+u*h*d,this._w=l*f*d+u*h*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],d=e[10],u=i+a+d;if(u>0){let h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(f-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(i>a&&i>d){let h=2*Math.sqrt(1+i-a-d);this._w=(f-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>d){let h=2*Math.sqrt(1+a-i-d);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+f)/h}else{let h=2*Math.sqrt(1+d-i-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-i*l,this._z=r*f+o*l+i*c-s*a,this._w=o*f-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*i+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),d=Math.sin((1-e)*f)/l,u=Math.sin(e*f)/l;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($f.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($f.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),f=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+c*l+o*d-a*f,this.y=i+c*f+a*l-r*d,this.z=s+c*d+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xa.copy(this).projectOnVector(t),this.sub(Xa)}reflect(t){return this.sub(Xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xa=new O,$f=new Bi,_n=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ao.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ao.copy(i.boundingBox)),ao.applyMatrix4(t.matrixWorld),this.union(ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wr),co.subVectors(this.max,wr),Cs.subVectors(t.a,wr),Rs.subVectors(t.b,wr),Is.subVectors(t.c,wr),Ai.subVectors(Rs,Cs),Ci.subVectors(Is,Rs),Xi.subVectors(Cs,Is);let e=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-Xi.z,Xi.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,Xi.z,0,-Xi.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-Xi.y,Xi.x,0];return!Ya(e,Cs,Rs,Is,co)||(e=[1,0,0,0,1,0,0,0,1],!Ya(e,Cs,Rs,Is,co))?!1:(lo.crossVectors(Ai,Ci),e=[lo.x,lo.y,lo.z],Ya(e,Cs,Rs,Is,co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},si=[new O,new O,new O,new O,new O,new O,new O,new O],Un=new O,ao=new _n,Cs=new O,Rs=new O,Is=new O,Ai=new O,Ci=new O,Xi=new O,wr=new O,co=new O,lo=new O,Yi=new O;function Ya(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Yi.fromArray(n,r);let a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),c=t.dot(Yi),l=e.dot(Yi),f=i.dot(Yi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var ip=new _n,Tr=new O,ka=new O,mi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ip.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Tr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(ka)),this.expandByPoint(Tr.copy(t.center).sub(ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ri=new O,Za=new O,fo=new O,Ri=new O,Ja=new O,ho=new O,$a=new O,js=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Za.copy(t).add(e).multiplyScalar(.5),fo.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(Za);let r=t.distanceTo(e)*.5,o=-this.direction.dot(fo),a=Ri.dot(this.direction),c=-Ri.dot(fo),l=Ri.lengthSq(),f=Math.abs(1-o*o),d,u,h,p;if(f>0)if(d=o*c-a,u=o*a-c,p=r*f,d>=0)if(u>=-p)if(u<=p){let x=1/f;d*=x,u*=x,h=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),h=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),h=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),h=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Za).addScaledVector(fo,u),h}intersectSphere(t,e){ri.subVectors(t.center,this.origin);let i=ri.dot(this.direction),s=ri.dot(ri)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),f>=0?(r=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,i,s,r){Ja.subVectors(e,t),ho.subVectors(i,t),$a.crossVectors(Ja,ho);let o=this.direction.dot($a),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);let c=a*this.direction.dot(ho.crossVectors(Ri,ho));if(c<0)return null;let l=a*this.direction.dot(Ja.cross(Ri));if(l<0||c+l>o)return null;let f=-a*Ri.dot($a);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class n{constructor(t,e,i,s,r,o,a,c,l,f,d,u,h,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,f,d,u,h,p,x,g)}set(t,e,i,s,r,o,a,c,l,f,d,u,h,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=f,m[10]=d,m[14]=u,m[3]=h,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*f,h=o*d,p=a*f,x=a*d;e[0]=c*f,e[4]=-c*d,e[8]=l,e[1]=h+p*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=p+h*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*f,h=c*d,p=l*f,x=l*d;e[0]=u+x*a,e[4]=p*a-h,e[8]=o*l,e[1]=o*d,e[5]=o*f,e[9]=-a,e[2]=h*a-p,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*f,h=c*d,p=l*f,x=l*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+h*a,e[1]=h+p*a,e[5]=o*f,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*f,h=o*d,p=a*f,x=a*d;e[0]=c*f,e[4]=p*l-h,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=h*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,h=o*l,p=a*c,x=a*l;e[0]=c*f,e[4]=x-u*d,e[8]=p*d+h,e[1]=d,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=h*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*c,h=o*l,p=a*c,x=a*l;e[0]=c*f,e[4]=-d,e[8]=l*f,e[1]=u*d+x,e[5]=o*f,e[9]=h*d-p,e[2]=p*d-h,e[6]=a*f,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sp,t,rp)}lookAt(t,e,i){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ii.crossVectors(i,mn),Ii.lengthSq()===0&&(Math.abs(i.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ii.crossVectors(i,mn)),Ii.normalize(),uo.crossVectors(mn,Ii),s[0]=Ii.x,s[4]=uo.x,s[8]=mn.x,s[1]=Ii.y,s[5]=uo.y,s[9]=mn.y,s[2]=Ii.z,s[6]=uo.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],d=i[5],u=i[9],h=i[13],p=i[2],x=i[6],g=i[10],m=i[14],y=i[3],_=i[7],b=i[11],C=i[15],T=s[0],R=s[4],E=s[8],v=s[12],M=s[1],L=s[5],Y=s[9],V=s[13],J=s[2],rt=s[6],q=s[10],pt=s[14],Q=s[3],wt=s[7],B=s[11],W=s[15];return r[0]=o*T+a*M+c*J+l*Q,r[4]=o*R+a*L+c*rt+l*wt,r[8]=o*E+a*Y+c*q+l*B,r[12]=o*v+a*V+c*pt+l*W,r[1]=f*T+d*M+u*J+h*Q,r[5]=f*R+d*L+u*rt+h*wt,r[9]=f*E+d*Y+u*q+h*B,r[13]=f*v+d*V+u*pt+h*W,r[2]=p*T+x*M+g*J+m*Q,r[6]=p*R+x*L+g*rt+m*wt,r[10]=p*E+x*Y+g*q+m*B,r[14]=p*v+x*V+g*pt+m*W,r[3]=y*T+_*M+b*J+C*Q,r[7]=y*R+_*L+b*rt+C*wt,r[11]=y*E+_*Y+b*q+C*B,r[15]=y*v+_*V+b*pt+C*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],d=t[6],u=t[10],h=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*d-s*l*d-r*a*u+i*l*u+s*a*h-i*c*h)+x*(+e*c*h-e*l*u+r*o*u-s*o*h+s*l*f-r*c*f)+g*(+e*l*d-e*a*h-r*o*d+i*o*h+r*a*f-i*l*f)+m*(-s*a*f-e*c*d+e*a*u+s*o*d-i*o*u+i*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],d=t[9],u=t[10],h=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=d*g*l-x*u*l+x*c*h-a*g*h-d*c*m+a*u*m,_=p*u*l-f*g*l-p*c*h+o*g*h+f*c*m-o*u*m,b=f*x*l-p*d*l+p*a*h-o*x*h-f*a*m+o*d*m,C=p*d*c-f*x*c-p*a*u+o*x*u+f*a*g-o*d*g,T=e*y+i*_+s*b+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=y*R,t[1]=(x*u*r-d*g*r-x*s*h+i*g*h+d*s*m-i*u*m)*R,t[2]=(a*g*r-x*c*r+x*s*l-i*g*l-a*s*m+i*c*m)*R,t[3]=(d*c*r-a*u*r-d*s*l+i*u*l+a*s*h-i*c*h)*R,t[4]=_*R,t[5]=(f*g*r-p*u*r+p*s*h-e*g*h-f*s*m+e*u*m)*R,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*m-e*c*m)*R,t[7]=(o*u*r-f*c*r+f*s*l-e*u*l-o*s*h+e*c*h)*R,t[8]=b*R,t[9]=(p*d*r-f*x*r-p*i*h+e*x*h+f*i*m-e*d*m)*R,t[10]=(o*x*r-p*a*r+p*i*l-e*x*l-o*i*m+e*a*m)*R,t[11]=(f*a*r-o*d*r-f*i*l+e*d*l+o*i*h-e*a*h)*R,t[12]=C*R,t[13]=(f*x*s-p*d*s+p*i*u-e*x*u-f*i*g+e*d*g)*R,t[14]=(p*a*s-o*x*s-p*i*c+e*x*c+o*i*g-e*a*g)*R,t[15]=(o*d*s-f*a*s+f*i*c-e*d*c-o*i*u+e*a*u)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+i,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,d=a+a,u=r*l,h=r*f,p=r*d,x=o*f,g=o*d,m=a*d,y=c*l,_=c*f,b=c*d,C=i.x,T=i.y,R=i.z;return s[0]=(1-(x+m))*C,s[1]=(h+b)*C,s[2]=(p-_)*C,s[3]=0,s[4]=(h-b)*T,s[5]=(1-(u+m))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(p+_)*R,s[9]=(g-y)*R,s[10]=(1-(u+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Dn.copy(this);let l=1/r,f=1/o,d=1/a;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=f,Dn.elements[5]*=f,Dn.elements[6]*=f,Dn.elements[8]*=d,Dn.elements[9]*=d,Dn.elements[10]*=d,e.setFromRotationMatrix(Dn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=hi){let c=this.elements,l=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),h,p;if(a===hi)h=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Xo)h=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=hi){let c=this.elements,l=1/(e-t),f=1/(i-s),d=1/(o-r),u=(e+t)*l,h=(i+s)*f,p,x;if(a===hi)p=(o+r)*d,x=-2*d;else if(a===Xo)p=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ps=new O,Dn=new ge,sp=new O(0,0,0),rp=new O(1,1,1),Ii=new O,uo=new O,mn=new O,qf=new ge,Kf=new Bi,$n=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],d=s[2],u=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kf.setFromEuler(this),this.setFromQuaternion(Kf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},op=0,jf=new O,Ls=new Bi,oi=new ge,po=new O,Er=new O,ap=new O,cp=new Bi,Qf=new O(1,0,0),th=new O(0,1,0),eh=new O(0,0,1),nh={type:"added"},lp={type:"removed"},Us={type:"childadded",child:null},qa={type:"childremoved",child:null},Oe=class n extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new $n,i=new Bi,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new fe}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(Qf,t)}rotateY(t){return this.rotateOnAxis(th,t)}rotateZ(t){return this.rotateOnAxis(eh,t)}translateOnAxis(t,e){return jf.copy(t).applyQuaternion(this.quaternion),this.position.add(jf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qf,t)}translateY(t){return this.translateOnAxis(th,t)}translateZ(t){return this.translateOnAxis(eh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?po.copy(t):po.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Er,po,this.up):oi.lookAt(po,Er,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(oi),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nh),Us.child=t,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lp),qa.child=t,this.dispatchEvent(qa),qa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nh),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),d=o(t.shapes),u=o(t.skeletons),h=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Oe.DEFAULT_UP=new O(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new O,ai=new O,Ka=new O,ci=new O,Ds=new O,Ns=new O,ih=new O,ja=new O,Qa=new O,tc=new O,ec=new De,nc=new De,ic=new De,ji=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Nn.subVectors(s,e),ai.subVectors(i,e),Ka.subVectors(t,e);let o=Nn.dot(Nn),a=Nn.dot(ai),c=Nn.dot(Ka),l=ai.dot(ai),f=ai.dot(Ka),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,h=(l*c-a*f)*u,p=(o*f-a*c)*u;return r.set(1-h-p,p,h)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(o,ci.y),c.addScaledVector(a,ci.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return ec.setScalar(0),nc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(t,e),nc.fromBufferAttribute(t,i),ic.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ec,r.x),o.addScaledVector(nc,r.y),o.addScaledVector(ic,r.z),o}static isFrontFacing(t,e,i,s){return Nn.subVectors(i,e),ai.subVectors(t,e),Nn.cross(ai).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Nn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ds.subVectors(s,i),Ns.subVectors(r,i),ja.subVectors(t,i);let c=Ds.dot(ja),l=Ns.dot(ja);if(c<=0&&l<=0)return e.copy(i);Qa.subVectors(t,s);let f=Ds.dot(Qa),d=Ns.dot(Qa);if(f>=0&&d<=f)return e.copy(s);let u=c*d-f*l;if(u<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(Ds,o);tc.subVectors(t,r);let h=Ds.dot(tc),p=Ns.dot(tc);if(p>=0&&h<=p)return e.copy(r);let x=h*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(Ns,a);let g=f*p-h*d;if(g<=0&&d-f>=0&&h-p>=0)return ih.subVectors(r,s),a=(d-f)/(d-f+(h-p)),e.copy(s).addScaledVector(ih,a);let m=1/(g+x+u);return o=x*m,a=u*m,e.copy(i).addScaledVector(Ds,o).addScaledVector(Ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},mo={h:0,s:0,l:0};function sc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ce=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=qd(t,1),e=Ze(e,0,1),i=Ze(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=sc(o,r,t+1/3),this.g=sc(o,r,t),this.b=sc(o,r,t-1/3)}return xe.toWorkingColorSpace(this,s),this}setStyle(t,e=on){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let i=fu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return xe.fromWorkingColorSpace(qe.copy(this),t),Math.round(Ze(qe.r*255,0,255))*65536+Math.round(Ze(qe.g*255,0,255))*256+Math.round(Ze(qe.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(qe.copy(this),e);let i=qe.r,s=qe.g,r=qe.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=f<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=on){xe.fromWorkingColorSpace(qe.copy(this),t);let e=qe.r,i=qe.g,s=qe.b;return t!==on?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(mo);let i=Ga(Pi.h,mo.h,e),s=Ga(Pi.s,mo.s,e),r=Ga(Pi.l,mo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new ce;ce.NAMES=fu;var fp=0,gi=class extends Fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=or(),this.name="",this.blending=Ws,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=yc,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(i.blending=this.blending),this.side!==Jn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_c&&(i.blendSrc=this.blendSrc),this.blendDst!==yc&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},zi=class extends gi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new O,go=new _t,Ve=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Gf,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)go.fromBufferAttribute(this,e),go.applyMatrix3(t),this.setXY(e,go.x,go.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Sr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=rn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sr(e,this.array)),e}setX(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sr(e,this.array)),e}setY(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sr(e,this.array)),e}setW(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array),s=rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),i=rn(i,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gf&&(t.usage=this.usage),t}};var Jo=class extends Ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $o=class extends Ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var se=class extends Ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},hp=0,An=new ge,rc=new Oe,Os=new O,gn=new _n,Ar=new _n,ke=new O,Ee=class n extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lu(t)?$o:Jo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new fe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,i){return An.makeTranslation(t,e,i),this.applyMatrix4(An),this}scale(t,e,i){return An.makeScale(t,e,i),this.applyMatrix4(An),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(gn.min,Ar.min),gn.expandByPoint(ke),ke.addVectors(gn.max,Ar.max),gn.expandByPoint(ke)):(gn.expandByPoint(Ar.min),gn.expandByPoint(Ar.max))}gn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)ke.fromBufferAttribute(a,l),c&&(Os.fromBufferAttribute(t,l),ke.add(Os)),s=Math.max(s,i.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new O,c[E]=new O;let l=new O,f=new O,d=new O,u=new _t,h=new _t,p=new _t,x=new O,g=new O;function m(E,v,M){l.fromBufferAttribute(i,E),f.fromBufferAttribute(i,v),d.fromBufferAttribute(i,M),u.fromBufferAttribute(r,E),h.fromBufferAttribute(r,v),p.fromBufferAttribute(r,M),f.sub(l),d.sub(l),h.sub(u),p.sub(u);let L=1/(h.x*p.y-p.x*h.y);isFinite(L)&&(x.copy(f).multiplyScalar(p.y).addScaledVector(d,-h.y).multiplyScalar(L),g.copy(d).multiplyScalar(h.x).addScaledVector(f,-p.x).multiplyScalar(L),a[E].add(x),a[v].add(x),a[M].add(x),c[E].add(g),c[v].add(g),c[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,v=y.length;E<v;++E){let M=y[E],L=M.start,Y=M.count;for(let V=L,J=L+Y;V<J;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let _=new O,b=new O,C=new O,T=new O;function R(E){C.fromBufferAttribute(s,E),T.copy(C);let v=a[E];_.copy(v),_.sub(C.multiplyScalar(C.dot(v))).normalize(),b.crossVectors(T,v);let L=b.dot(c[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,L)}for(let E=0,v=y.length;E<v;++E){let M=y[E],L=M.start,Y=M.count;for(let V=L,J=L+Y;V<J;V+=3)R(t.getX(V+0)),R(t.getX(V+1)),R(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,h=i.count;u<h;u++)i.setXYZ(u,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,f=new O,d=new O;if(t)for(let u=0,h=t.count;u<h;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(f),c.add(f),l.add(f),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,h=e.count;u<h;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,d=a.normalized,u=new l.constructor(c.length*f),h=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?h=c[x]*a.data.stride+a.offset:h=c[x]*f;for(let m=0;m<f;m++)u[p++]=l[h++]}return new Ve(u,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,d=l.length;f<d;f++){let u=l[f],h=t(u,i);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let d=0,u=l.length;d<u;d++){let h=l[d];f.push(h.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],d=r[l];for(let u=0,h=d.length;u<h;u++)f.push(d[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sh=new ge,ki=new js,xo=new mi,rh=new O,bo=new O,_o=new O,yo=new O,oc=new O,vo=new O,oh=new O,Mo=new O,Ne=class extends Oe{constructor(t=new Ee,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){vo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],d=r[c];f!==0&&(oc.fromBufferAttribute(d,t),o?vo.addScaledVector(oc,f):vo.addScaledVector(oc.sub(e),f))}e.add(vo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(xo.containsPoint(ki.origin)===!1&&(ki.intersectSphere(xo,rh)===null||ki.origin.distanceToSquared(rh)>(t.far-t.near)**2))&&(sh.copy(r).invert(),ki.copy(t.ray).applyMatrix4(sh),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],y=Math.max(g.start,h.start),_=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let b=y,C=_;b<C;b+=3){let T=a.getX(b),R=a.getX(b+1),E=a.getX(b+2);s=So(this,m,t,i,l,f,d,T,R,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),_=a.getX(g+1),b=a.getX(g+2);s=So(this,o,t,i,l,f,d,y,_,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],y=Math.max(g.start,h.start),_=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let b=y,C=_;b<C;b+=3){let T=b,R=b+1,E=b+2;s=So(this,m,t,i,l,f,d,T,R,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let g=p,m=x;g<m;g+=3){let y=g,_=g+1,b=g+2;s=So(this,o,t,i,l,f,d,y,_,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function up(n,t,e,i,s,r,o,a){let c;if(t.side===an?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Jn,a),c===null)return null;Mo.copy(a),Mo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Mo);return l<e.near||l>e.far?null:{distance:l,point:Mo.clone(),object:n}}function So(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,bo),n.getVertexPosition(c,_o),n.getVertexPosition(l,yo);let f=up(n,t,e,i,bo,_o,yo,oh);if(f){let d=new O;ji.getBarycoord(oh,bo,_o,yo,d),s&&(f.uv=ji.getInterpolatedAttribute(s,a,c,l,d,new _t)),r&&(f.uv1=ji.getInterpolatedAttribute(r,a,c,l,d,new _t)),o&&(f.normal=ji.getInterpolatedAttribute(o,a,c,l,d,new O),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new O,materialIndex:0};ji.getNormal(bo,_o,yo,u.normal),f.face=u,f.barycoord=d}return f}var nn=class n extends Ee{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],d=[],u=0,h=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function p(x,g,m,y,_,b,C,T,R,E,v){let M=b/R,L=C/E,Y=b/2,V=C/2,J=T/2,rt=R+1,q=E+1,pt=0,Q=0,wt=new O;for(let B=0;B<q;B++){let W=B*L-V;for(let st=0;st<rt;st++){let Tt=st*M-Y;wt[x]=Tt*y,wt[g]=W*_,wt[m]=J,l.push(wt.x,wt.y,wt.z),wt[x]=0,wt[g]=0,wt[m]=T>0?1:-1,f.push(wt.x,wt.y,wt.z),d.push(st/R),d.push(1-B/E),pt+=1}}for(let B=0;B<E;B++)for(let W=0;W<R;W++){let st=u+W+rt*B,Tt=u+W+rt*(B+1),X=u+(W+1)+rt*(B+1),nt=u+(W+1)+rt*B;c.push(st,Tt,nt),c.push(Tt,X,nt),Q+=6}a.addGroup(h,Q,v),h+=Q,u+=pt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function tn(n){let t={};for(let e=0;e<n.length;e++){let i=Qs(n[e]);for(let s in i)t[s]=i[s]}return t}function dp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var pp={clone:Qs,merge:tn},mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends gi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},qo=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=hi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new O,ah=new _t,ch=new _t,xn=class extends qo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rl*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,ah,ch),e.subVectors(ch,ah)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Va*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fs=-90,Bs=1,ll=class extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Fs,Bs,t,e);s.layers=this.layers,this.add(s);let r=new xn(Fs,Bs,t,e);r.layers=this.layers,this.add(r);let o=new xn(Fs,Bs,t,e);o.layers=this.layers,this.add(o);let a=new xn(Fs,Bs,t,e);a.layers=this.layers,this.add(a);let c=new xn(Fs,Bs,t,e);c.layers=this.layers,this.add(c);let l=new xn(Fs,Bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(d,u,h),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ko=class extends cn{constructor(t,e,i,s,r,o,a,c,l,f){t=t!==void 0?t:[],e=e!==void 0?e:Js,super(t,e,i,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fl=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ko(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:kn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:Di});r.uniforms.tEquirect.value=e;let o=new Ne(s,r),a=e.minFilter;return e.minFilter===es&&(e.minFilter=kn),new ll(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ac=new O,xp=new O,bp=new fe,fi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ac.subVectors(i,e).cross(xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ac),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||bp.getNormalMatrix(t),s=this.coplanarPoint(ac).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new mi,wo=new O,Br=class{constructor(t=new fi,e=new fi,i=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=hi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],f=s[5],d=s[6],u=s[7],h=s[8],p=s[9],x=s[10],g=s[11],m=s[12],y=s[13],_=s[14],b=s[15];if(i[0].setComponents(c-r,u-l,g-h,b-m).normalize(),i[1].setComponents(c+r,u+l,g+h,b+m).normalize(),i[2].setComponents(c+o,u+f,g+p,b+y).normalize(),i[3].setComponents(c-o,u-f,g-p,b-y).normalize(),i[4].setComponents(c-a,u-d,g-x,b-_).normalize(),e===hi)i[5].setComponents(c+a,u+d,g+x,b+_).normalize();else if(e===Xo)i[5].setComponents(a,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(wo.x=s.normal.x>0?t.max.x:t.min.x,wo.y=s.normal.y>0?t.max.y:t.min.y,wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function uu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _p(n){let t=new WeakMap;function e(a,c){let l=a.array,f=a.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let f=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,f);else{d.sort((h,p)=>h.start-p.start);let u=0;for(let h=1;h<d.length;h++){let p=d[u],x=d[h];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let h=0,p=d.length;h<p;h++){let x=d[h];n.bufferSubData(l,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Bn=class n extends Ee{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,f=c+1,d=t/a,u=e/c,h=[],p=[],x=[],g=[];for(let m=0;m<f;m++){let y=m*u-o;for(let _=0;_<l;_++){let b=_*d-r;p.push(b,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let _=y+l*m,b=y+l*(m+1),C=y+1+l*(m+1),T=y+1+l*m;h.push(_,b,T),h.push(b,C,T)}this.setIndex(h),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vp=`#ifdef USE_ALPHAHASH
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
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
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
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cp=`#ifdef USE_BATCHING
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
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Up=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wp=`#define PI 3.141592653589793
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
} // validated`,Xp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a0=`#ifdef USE_GRADIENTMAP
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
}`,c0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h0=`uniform bool receiveShadow;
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
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x0=`PhysicalMaterial material;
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
#endif`,b0=`struct PhysicalMaterial {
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
}`,_0=`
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R0=`#if defined( USE_POINTS_UV )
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
#endif`,I0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H0=`#ifdef USE_NORMALMAP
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
#endif`,W0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s1=`float getShadowMask() {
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
}`,r1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o1=`#ifdef USE_SKINNING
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
#endif`,a1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,l1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y1=`uniform sampler2D t2D;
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`#include <common>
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
}`,E1=`#if DEPTH_PACKING == 3200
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
}`,A1=`#define DISTANCE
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
}`,C1=`#define DISTANCE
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`uniform float scale;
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
}`,L1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,D1=`uniform vec3 diffuse;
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
}`,N1=`#define LAMBERT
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
}`,O1=`#define LAMBERT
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
}`,F1=`#define MATCAP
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
}`,B1=`#define MATCAP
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
}`,z1=`#define NORMAL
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
}`,V1=`#define NORMAL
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
}`,G1=`#define PHONG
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
}`,H1=`#define PHONG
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
}`,W1=`#define STANDARD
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
}`,X1=`#define STANDARD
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
}`,Y1=`#define TOON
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
}`,k1=`#define TOON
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
}`,Z1=`uniform float size;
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
}`,J1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,q1=`uniform vec3 color;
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
}`,K1=`uniform float rotation;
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
}`,j1=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:yp,alphahash_pars_fragment:vp,alphamap_fragment:Mp,alphamap_pars_fragment:Sp,alphatest_fragment:wp,alphatest_pars_fragment:Tp,aomap_fragment:Ep,aomap_pars_fragment:Ap,batching_pars_vertex:Cp,batching_vertex:Rp,begin_vertex:Ip,beginnormal_vertex:Pp,bsdfs:Lp,iridescence_fragment:Up,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Np,clipping_planes_pars_fragment:Op,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Bp,color_fragment:zp,color_pars_fragment:Vp,color_pars_vertex:Gp,color_vertex:Hp,common:Wp,cube_uv_reflection_fragment:Xp,defaultnormal_vertex:Yp,displacementmap_pars_vertex:kp,displacementmap_vertex:Zp,emissivemap_fragment:Jp,emissivemap_pars_fragment:$p,colorspace_fragment:qp,colorspace_pars_fragment:Kp,envmap_fragment:jp,envmap_common_pars_fragment:Qp,envmap_pars_fragment:t0,envmap_pars_vertex:e0,envmap_physical_pars_fragment:u0,envmap_vertex:n0,fog_vertex:i0,fog_pars_vertex:s0,fog_fragment:r0,fog_pars_fragment:o0,gradientmap_pars_fragment:a0,lightmap_pars_fragment:c0,lights_lambert_fragment:l0,lights_lambert_pars_fragment:f0,lights_pars_begin:h0,lights_toon_fragment:d0,lights_toon_pars_fragment:p0,lights_phong_fragment:m0,lights_phong_pars_fragment:g0,lights_physical_fragment:x0,lights_physical_pars_fragment:b0,lights_fragment_begin:_0,lights_fragment_maps:y0,lights_fragment_end:v0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:S0,logdepthbuf_pars_vertex:w0,logdepthbuf_vertex:T0,map_fragment:E0,map_pars_fragment:A0,map_particle_fragment:C0,map_particle_pars_fragment:R0,metalnessmap_fragment:I0,metalnessmap_pars_fragment:P0,morphinstance_vertex:L0,morphcolor_vertex:U0,morphnormal_vertex:D0,morphtarget_pars_vertex:N0,morphtarget_vertex:O0,normal_fragment_begin:F0,normal_fragment_maps:B0,normal_pars_fragment:z0,normal_pars_vertex:V0,normal_vertex:G0,normalmap_pars_fragment:H0,clearcoat_normal_fragment_begin:W0,clearcoat_normal_fragment_maps:X0,clearcoat_pars_fragment:Y0,iridescence_pars_fragment:k0,opaque_fragment:Z0,packing:J0,premultiplied_alpha_fragment:$0,project_vertex:q0,dithering_fragment:K0,dithering_pars_fragment:j0,roughnessmap_fragment:Q0,roughnessmap_pars_fragment:t1,shadowmap_pars_fragment:e1,shadowmap_pars_vertex:n1,shadowmap_vertex:i1,shadowmask_pars_fragment:s1,skinbase_vertex:r1,skinning_pars_vertex:o1,skinning_vertex:a1,skinnormal_vertex:c1,specularmap_fragment:l1,specularmap_pars_fragment:f1,tonemapping_fragment:h1,tonemapping_pars_fragment:u1,transmission_fragment:d1,transmission_pars_fragment:p1,uv_pars_fragment:m1,uv_pars_vertex:g1,uv_vertex:x1,worldpos_vertex:b1,background_vert:_1,background_frag:y1,backgroundCube_vert:v1,backgroundCube_frag:M1,cube_vert:S1,cube_frag:w1,depth_vert:T1,depth_frag:E1,distanceRGBA_vert:A1,distanceRGBA_frag:C1,equirect_vert:R1,equirect_frag:I1,linedashed_vert:P1,linedashed_frag:L1,meshbasic_vert:U1,meshbasic_frag:D1,meshlambert_vert:N1,meshlambert_frag:O1,meshmatcap_vert:F1,meshmatcap_frag:B1,meshnormal_vert:z1,meshnormal_frag:V1,meshphong_vert:G1,meshphong_frag:H1,meshphysical_vert:W1,meshphysical_frag:X1,meshtoon_vert:Y1,meshtoon_frag:k1,points_vert:Z1,points_frag:J1,shadow_vert:$1,shadow_frag:q1,sprite_vert:K1,sprite_frag:j1},Pt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Yn={basic:{uniforms:tn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:tn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ce(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:tn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:tn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:tn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new ce(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:tn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:tn([Pt.points,Pt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:tn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:tn([Pt.common,Pt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:tn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:tn([Pt.sprite,Pt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:tn([Pt.common,Pt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:tn([Pt.lights,Pt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Yn.physical={uniforms:tn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var To={r:0,b:0,g:0},Ji=new $n,Q1=new ge;function tm(n,t,e,i,s,r,o){let a=new ce(0),c=r===!0?0:1,l,f,d=null,u=0,h=null;function p(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,b=p(y);b===null?m(a,c):b&&b.isColor&&(m(b,1),_=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,_){let b=p(_);b&&(b.isCubeTexture||b.mapping===xa)?(f===void 0&&(f=new Ne(new nn(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Qs(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(C,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Ji.copy(_.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),f.material.uniforms.envMap.value=b,f.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(Ji)),f.material.toneMapped=xe.getTransfer(b.colorSpace)!==Te,(d!==b||u!==b.version||h!==n.toneMapping)&&(f.material.needsUpdate=!0,d=b,u=b.version,h=n.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ne(new Bn(2,2),new qn({name:"BackgroundMaterial",uniforms:Qs(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=xe.getTransfer(b.colorSpace)!==Te,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||u!==b.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=b,u=b.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,_){y.getRGB(To,hu(n)),i.buffers.color.setClear(To.r,To.g,To.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:x,addToRenderList:g}}function em(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(M,L,Y,V,J){let rt=!1,q=d(V,Y,L);r!==q&&(r=q,l(r.object)),rt=h(M,V,Y,J),rt&&p(M,V,Y,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(rt||o)&&(o=!1,b(M,L,Y,V),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function f(M){return n.deleteVertexArray(M)}function d(M,L,Y){let V=Y.wireframe===!0,J=i[M.id];J===void 0&&(J={},i[M.id]=J);let rt=J[L.id];rt===void 0&&(rt={},J[L.id]=rt);let q=rt[V];return q===void 0&&(q=u(c()),rt[V]=q),q}function u(M){let L=[],Y=[],V=[];for(let J=0;J<e;J++)L[J]=0,Y[J]=0,V[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:Y,attributeDivisors:V,object:M,attributes:{},index:null}}function h(M,L,Y,V){let J=r.attributes,rt=L.attributes,q=0,pt=Y.getAttributes();for(let Q in pt)if(pt[Q].location>=0){let B=J[Q],W=rt[Q];if(W===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(W=M.instanceColor)),B===void 0||B.attribute!==W||W&&B.data!==W.data)return!0;q++}return r.attributesNum!==q||r.index!==V}function p(M,L,Y,V){let J={},rt=L.attributes,q=0,pt=Y.getAttributes();for(let Q in pt)if(pt[Q].location>=0){let B=rt[Q];B===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(B=M.instanceColor));let W={};W.attribute=B,B&&B.data&&(W.data=B.data),J[Q]=W,q++}r.attributes=J,r.attributesNum=q,r.index=V}function x(){let M=r.newAttributes;for(let L=0,Y=M.length;L<Y;L++)M[L]=0}function g(M){m(M,0)}function m(M,L){let Y=r.newAttributes,V=r.enabledAttributes,J=r.attributeDivisors;Y[M]=1,V[M]===0&&(n.enableVertexAttribArray(M),V[M]=1),J[M]!==L&&(n.vertexAttribDivisor(M,L),J[M]=L)}function y(){let M=r.newAttributes,L=r.enabledAttributes;for(let Y=0,V=L.length;Y<V;Y++)L[Y]!==M[Y]&&(n.disableVertexAttribArray(Y),L[Y]=0)}function _(M,L,Y,V,J,rt,q){q===!0?n.vertexAttribIPointer(M,L,Y,J,rt):n.vertexAttribPointer(M,L,Y,V,J,rt)}function b(M,L,Y,V){x();let J=V.attributes,rt=Y.getAttributes(),q=L.defaultAttributeValues;for(let pt in rt){let Q=rt[pt];if(Q.location>=0){let wt=J[pt];if(wt===void 0&&(pt==="instanceMatrix"&&M.instanceMatrix&&(wt=M.instanceMatrix),pt==="instanceColor"&&M.instanceColor&&(wt=M.instanceColor)),wt!==void 0){let B=wt.normalized,W=wt.itemSize,st=t.get(wt);if(st===void 0)continue;let Tt=st.buffer,X=st.type,nt=st.bytesPerElement,yt=X===n.INT||X===n.UNSIGNED_INT||wt.gpuType===Yl;if(wt.isInterleavedBufferAttribute){let mt=wt.data,zt=mt.stride,Vt=wt.offset;if(mt.isInstancedInterleavedBuffer){for(let Zt=0;Zt<Q.locationSize;Zt++)m(Q.location+Zt,mt.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Zt=0;Zt<Q.locationSize;Zt++)g(Q.location+Zt);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let Zt=0;Zt<Q.locationSize;Zt++)_(Q.location+Zt,W/Q.locationSize,X,B,zt*nt,(Vt+W/Q.locationSize*Zt)*nt,yt)}else{if(wt.isInstancedBufferAttribute){for(let mt=0;mt<Q.locationSize;mt++)m(Q.location+mt,wt.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let mt=0;mt<Q.locationSize;mt++)g(Q.location+mt);n.bindBuffer(n.ARRAY_BUFFER,Tt);for(let mt=0;mt<Q.locationSize;mt++)_(Q.location+mt,W/Q.locationSize,X,B,W*nt,W/Q.locationSize*mt*nt,yt)}}else if(q!==void 0){let B=q[pt];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(Q.location,B);break;case 3:n.vertexAttrib3fv(Q.location,B);break;case 4:n.vertexAttrib4fv(Q.location,B);break;default:n.vertexAttrib1fv(Q.location,B)}}}}y()}function C(){E();for(let M in i){let L=i[M];for(let Y in L){let V=L[Y];for(let J in V)f(V[J].object),delete V[J];delete L[Y]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;let L=i[M.id];for(let Y in L){let V=L[Y];for(let J in V)f(V[J].object),delete V[J];delete L[Y]}delete i[M.id]}function R(M){for(let L in i){let Y=i[L];if(Y[M.id]===void 0)continue;let V=Y[M.id];for(let J in V)f(V[J].object),delete V[J];delete Y[M.id]}}function E(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:v,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function nm(n,t,e){let i;function s(l){i=l}function r(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function o(l,f,d){d!==0&&(n.drawArraysInstanced(i,l,f,d),e.update(f,i,d))}function a(l,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,d);let h=0;for(let p=0;p<d;p++)h+=f[p];e.update(h,i,1)}function c(l,f,d,u){if(d===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let p=0;p<l.length;p++)o(l[p],f[p],u[p]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,f,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=f[x]*u[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function im(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Fn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let E=R===$r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==di&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Zn&&!E)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=p>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:h,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:C,maxSamples:T}}function sm(n){let t=this,e=null,i=0,s=!1,r=!1,o=new fi,a=new fe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let h=d.length!==0||u||i!==0||s;return s=u,i=d.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=f(d,u,0)},this.setState=function(d,u,h){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!g)r?f(null):l();else{let y=r?0:i,_=y*4,b=m.clippingState||null;c.value=b,b=f(p,u,_,h);for(let C=0;C!==_;++C)b[C]=e[C];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(d,u,h,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=h+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,b=h;_!==x;++_,b+=4)o.copy(d[_]).applyMatrix4(y,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function rm(n){let t=new WeakMap;function e(o,a){return a===Cc?o.mapping=Js:a===Rc&&(o.mapping=$s),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Cc||a===Rc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new fl(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var xi=class extends qo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gs=4,lh=[.125,.215,.35,.446,.526,.582],Qi=20,cc=new xi,fh=new ce,lc=null,fc=0,hc=0,uc=!1,qi=(1+Math.sqrt(5))/2,zs=1/qi,hh=[new O(-qi,zs,0),new O(qi,zs,0),new O(-zs,0,qi),new O(zs,0,qi),new O(0,qi,-zs),new O(0,qi,zs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],jo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){lc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lc,fc,hc),this._renderer.xr.enabled=uc,t.scissorTest=!1,Eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===$s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),hc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:$r,format:Fn,colorSpace:rr,depthBuffer:!1},s=uh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=om(r)),this._blurMaterial=am(r,t,e)}return s}_compileMaterial(t){let e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,cc)}_sceneToCubeUV(t,e,i,s){let a=new xn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(fh),f.toneMapping=Ni,f.autoClear=!1;let h=new zi({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),p=new Ne(new nn,h),x=!1,g=t.background;g?g.isColor&&(h.color.copy(g),t.background=null,x=!0):(h.color.copy(fh),x=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let _=this._cubeSize;Eo(s,y*_,m>2?_:0,_,_),f.setRenderTarget(s),x&&f.render(p,a),f.render(t,a)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Js||t.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Eo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,cc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hh[(s-r-1)%hh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new Ne(this._lodPlanes[s],l),u=l.uniforms,h=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Qi-1),x=r/p,g=isFinite(r)?1+Math.floor(f*x):Qi;g>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Qi}`);let m=[],y=0;for(let R=0;R<Qi;++R){let E=R/x,v=Math.exp(-E*E/2);m.push(v),R===0?y+=v:R<g&&(y+=2*v)}for(let R=0;R<m.length;R++)m[R]=m[R]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=p,u.mipInt.value=_-i;let b=this._sizeLods[s],C=3*b*(s>_-Gs?s-_+Gs:0),T=4*(this._cubeSize-b);Eo(e,C,T,3*b,2*b),c.setRenderTarget(e),c.render(d,cc)}};function om(n){let t=[],e=[],i=[],s=n,r=n-Gs+1+lh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Gs?c=lh[o-n+Gs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),f=-l,d=1+l,u=[f,f,d,f,d,d,f,f,d,d,f,d],h=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*h),_=new Float32Array(g*p*h),b=new Float32Array(m*p*h);for(let T=0;T<h;T++){let R=T%3*2/3-1,E=T>2?0:-1,v=[R,E,0,R+2/3,E,0,R+2/3,E+1,0,R,E,0,R+2/3,E+1,0,R,E+1,0];y.set(v,x*p*T),_.set(u,g*p*T);let M=[T,T,T,T,T,T];b.set(M,m*p*T)}let C=new Ee;C.setAttribute("position",new Ve(y,x)),C.setAttribute("uv",new Ve(_,g)),C.setAttribute("faceIndex",new Ve(b,m)),t.push(C),s>Gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function uh(n,t,e){let i=new pi(n,t,e);return i.texture.mapping=xa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Eo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function am(n,t,e){let i=new Float32Array(Qi),s=new O(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jl(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function dh(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jl(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function ph(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function jl(){return`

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
	`}function cm(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Cc||c===Rc,f=c===Js||c===$s;if(l||f){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new jo(n)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let h=a.image;return l&&h&&h.height>0||f&&h&&s(h)?(e===null&&(e=new jo(n)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function lm(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Pr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function fm(n,t,e,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let x=u.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}u.removeEventListener("dispose",o),delete s[u.id];let h=r.get(u);h&&(t.remove(h),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let p in u)t.update(u[p],n.ARRAY_BUFFER);let h=d.morphAttributes;for(let p in h){let x=h[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],n.ARRAY_BUFFER)}}function l(d){let u=[],h=d.index,p=d.attributes.position,x=0;if(h!==null){let y=h.array;x=h.version;for(let _=0,b=y.length;_<b;_+=3){let C=y[_+0],T=y[_+1],R=y[_+2];u.push(C,T,T,R,R,C)}}else if(p!==void 0){let y=p.array;x=p.version;for(let _=0,b=y.length/3-1;_<b;_+=3){let C=_+0,T=_+1,R=_+2;u.push(C,T,T,R,R,C)}}else return;let g=new(lu(u)?$o:Jo)(u,1);g.version=x;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function f(d){let u=r.get(d);if(u){let h=d.index;h!==null&&u.version<h.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:f}}function hm(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,h){n.drawElements(i,h,r,u*o),e.update(h,i,1)}function l(u,h,p){p!==0&&(n.drawElementsInstanced(i,h,r,u*o,p),e.update(h,i,p))}function f(u,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=h[m];e.update(g,i,1)}function d(u,h,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)l(u[m]/o,h[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,h,0,r,u,0,x,0,p);let m=0;for(let y=0;y<p;y++)m+=h[y]*x[y];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function um(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function dm(n,t,e){let i=new WeakMap,s=new De;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(a);if(u===void 0||u.count!==d){let v=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;h===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let b=a.attributes.position.count*_,C=1;b>t.maxTextureSize&&(C=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*C*4*d),R=new Zo(T,b,C,d);R.type=Zn,R.needsUpdate=!0;let E=_*4;for(let M=0;M<d;M++){let L=g[M],Y=m[M],V=y[M],J=b*C*4*M;for(let rt=0;rt<L.count;rt++){let q=rt*E;h===!0&&(s.fromBufferAttribute(L,rt),T[J+q+0]=s.x,T[J+q+1]=s.y,T[J+q+2]=s.z,T[J+q+3]=0),p===!0&&(s.fromBufferAttribute(Y,rt),T[J+q+4]=s.x,T[J+q+5]=s.y,T[J+q+6]=s.z,T[J+q+7]=0),x===!0&&(s.fromBufferAttribute(V,rt),T[J+q+8]=s.x,T[J+q+9]=s.y,T[J+q+10]=s.z,T[J+q+11]=V.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new _t(b,C)},i.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let h=0;for(let x=0;x<l.length;x++)h+=l[x];let p=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function pm(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,f=c.geometry,d=t.get(c,f);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Qo=class extends cn{constructor(t,e,i,s,r,o,a,c,l,f=Xs){if(f!==Xs&&f!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Xs&&(i=ns),i===void 0&&f===Ks&&(i=qs),super(null,s,r,o,a,c,f,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:bn,this.minFilter=c!==void 0?c:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},du=new cn,mh=new Qo(1,1),pu=new Zo,mu=new cl,gu=new Ko,gh=[],xh=[],bh=new Float32Array(16),_h=new Float32Array(9),yh=new Float32Array(4);function ar(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=gh[s];if(r===void 0&&(r=new Float32Array(s),gh[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _a(n,t){let e=xh[t];e===void 0&&(e=new Int32Array(t),xh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function mm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function gm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function xm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function bm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function _m(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;yh.set(i),n.uniformMatrix2fv(this.addr,!1,yh),We(e,i)}}function ym(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;_h.set(i),n.uniformMatrix3fv(this.addr,!1,_h),We(e,i)}}function vm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;bh.set(i),n.uniformMatrix4fv(this.addr,!1,bh),We(e,i)}}function Mm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Sm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function wm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function Tm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function Em(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Am(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function Cm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function Rm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function Im(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(mh.compareFunction=cu,r=mh):r=du,e.setTexture2D(t||r,s)}function Pm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||mu,s)}function Lm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||gu,s)}function Um(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||pu,s)}function Dm(n){switch(n){case 5126:return mm;case 35664:return gm;case 35665:return xm;case 35666:return bm;case 35674:return _m;case 35675:return ym;case 35676:return vm;case 5124:case 35670:return Mm;case 35667:case 35671:return Sm;case 35668:case 35672:return wm;case 35669:case 35673:return Tm;case 5125:return Em;case 36294:return Am;case 36295:return Cm;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Pm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Um}}function Nm(n,t){n.uniform1fv(this.addr,t)}function Om(n,t){let e=ar(t,this.size,2);n.uniform2fv(this.addr,e)}function Fm(n,t){let e=ar(t,this.size,3);n.uniform3fv(this.addr,e)}function Bm(n,t){let e=ar(t,this.size,4);n.uniform4fv(this.addr,e)}function zm(n,t){let e=ar(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Vm(n,t){let e=ar(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Gm(n,t){let e=ar(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hm(n,t){n.uniform1iv(this.addr,t)}function Wm(n,t){n.uniform2iv(this.addr,t)}function Xm(n,t){n.uniform3iv(this.addr,t)}function Ym(n,t){n.uniform4iv(this.addr,t)}function km(n,t){n.uniform1uiv(this.addr,t)}function Zm(n,t){n.uniform2uiv(this.addr,t)}function Jm(n,t){n.uniform3uiv(this.addr,t)}function $m(n,t){n.uniform4uiv(this.addr,t)}function qm(n,t,e){let i=this.cache,s=t.length,r=_a(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||du,r[o])}function Km(n,t,e){let i=this.cache,s=t.length,r=_a(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mu,r[o])}function jm(n,t,e){let i=this.cache,s=t.length,r=_a(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||gu,r[o])}function Qm(n,t,e){let i=this.cache,s=t.length,r=_a(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pu,r[o])}function t2(n){switch(n){case 5126:return Nm;case 35664:return Om;case 35665:return Fm;case 35666:return Bm;case 35674:return zm;case 35675:return Vm;case 35676:return Gm;case 5124:case 35670:return Hm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return Ym;case 5125:return km;case 36294:return Zm;case 36295:return Jm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Qm}}var hl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Dm(e.type)}},ul=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t2(e.type)}},dl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},dc=/(\w+)(\])?(\[|\.)?/g;function vh(n,t){n.seq.push(t),n.map[t.id]=t}function e2(n,t,e){let i=n.name,s=i.length;for(dc.lastIndex=0;;){let r=dc.exec(i),o=dc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){vh(e,l===void 0?new hl(a,n,t):new ul(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new dl(a),vh(e,d)),e=d}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);e2(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Mh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var n2=37297,i2=0;function s2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Sh=new fe;function r2(n){xe._getMatrix(Sh,xe.workingColorSpace,n);let t=`mat3( ${Sh.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case ba:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function wh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+s2(n.getShaderSource(t),o)}else return s}function o2(n,t){let e=r2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function a2(n,t){let e;switch(t){case Ud:e="Linear";break;case Dd:e="Reinhard";break;case Nd:e="Cineon";break;case Od:e="ACESFilmic";break;case Bd:e="AgX";break;case Jr:e="Neutral";break;case Fd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ao=new O;function c2(){xe.getLuminanceCoefficients(Ao);let n=Ao.x.toFixed(4),t=Ao.y.toFixed(4),e=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function f2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function h2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Lr(n){return n!==""}function Th(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Eh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u2=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(n){return n.replace(u2,p2)}var d2=new Map;function p2(n,t){let e=ue[t];if(e===void 0){let i=d2.get(t);if(i!==void 0)e=ue[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return pl(e)}var m2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ah(n){return n.replace(m2,g2)}function g2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ch(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function x2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Zr?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function b2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Js:case $s:t="ENVMAP_TYPE_CUBE";break;case xa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _2(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===$s&&(t="ENVMAP_MODE_REFRACTION"),t}function y2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case qh:t="ENVMAP_BLENDING_MULTIPLY";break;case Pd:t="ENVMAP_BLENDING_MIX";break;case Ld:t="ENVMAP_BLENDING_ADD";break}return t}function v2(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function M2(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=x2(e),l=b2(e),f=_2(e),d=y2(e),u=v2(e),h=l2(e),p=f2(r),x=s.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Lr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Lr).join(`
`),m.length>0&&(m+=`
`)):(g=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),m=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?ue.tonemapping_pars_fragment:"",e.toneMapping!==Ni?a2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,o2("linearToOutputTexel",e.outputColorSpace),c2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lr).join(`
`)),o=pl(o),o=Th(o,e),o=Eh(o,e),a=pl(a),a=Th(a,e),a=Eh(a,e),o=Ah(o),a=Ah(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+g+o,b=y+m+a,C=Mh(s,s.VERTEX_SHADER,_),T=Mh(s,s.FRAGMENT_SHADER,b);s.attachShader(x,C),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(L){if(n.debug.checkShaderErrors){let Y=s.getProgramInfoLog(x).trim(),V=s.getShaderInfoLog(C).trim(),J=s.getShaderInfoLog(T).trim(),rt=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(rt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,C,T);else{let pt=wh(s,C,"vertex"),Q=wh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+Y+`
`+pt+`
`+Q)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(V===""||J==="")&&(q=!1);q&&(L.diagnostics={runnable:rt,programLog:Y,vertexShader:{log:V,prefix:g},fragmentShader:{log:J,prefix:m}})}s.deleteShader(C),s.deleteShader(T),E=new ks(s,x),v=h2(s,x)}let E;this.getUniforms=function(){return E===void 0&&R(this),E};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,n2)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=T,this}var S2=0,ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new gl(t),e.set(t,i)),i}},gl=class{constructor(t){this.id=S2++,this.code=t,this.usedTimes=0}};function w2(n,t,e,i,s,r,o){let a=new Fr,c=new ml,l=new Set,f=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,h=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,L,Y,V){let J=Y.fog,rt=V.geometry,q=v.isMeshStandardMaterial?Y.environment:null,pt=(v.isMeshStandardMaterial?e:t).get(v.envMap||q),Q=pt&&pt.mapping===xa?pt.image.height:null,wt=p[v.type];v.precision!==null&&(h=s.getMaxPrecision(v.precision),h!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));let B=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,W=B!==void 0?B.length:0,st=0;rt.morphAttributes.position!==void 0&&(st=1),rt.morphAttributes.normal!==void 0&&(st=2),rt.morphAttributes.color!==void 0&&(st=3);let Tt,X,nt,yt;if(wt){let le=Yn[wt];Tt=le.vertexShader,X=le.fragmentShader}else Tt=v.vertexShader,X=v.fragmentShader,c.update(v),nt=c.getVertexShaderID(v),yt=c.getFragmentShaderID(v);let mt=n.getRenderTarget(),zt=n.state.buffers.depth.getReversed(),Vt=V.isInstancedMesh===!0,Zt=V.isBatchedMesh===!0,re=!!v.map,ut=!!v.matcap,vt=!!pt,D=!!v.aoMap,Wt=!!v.lightMap,gt=!!v.bumpMap,Ft=!!v.normalMap,St=!!v.displacementMap,Jt=!!v.emissiveMap,Nt=!!v.metalnessMap,P=!!v.roughnessMap,w=v.anisotropy>0,k=v.clearcoat>0,it=v.dispersion>0,dt=v.iridescence>0,j=v.sheen>0,It=v.transmission>0,xt=w&&!!v.anisotropyMap,Et=k&&!!v.clearcoatMap,$t=k&&!!v.clearcoatNormalMap,at=k&&!!v.clearcoatRoughnessMap,Lt=dt&&!!v.iridescenceMap,kt=dt&&!!v.iridescenceThicknessMap,Xt=j&&!!v.sheenColorMap,Ot=j&&!!v.sheenRoughnessMap,de=!!v.specularMap,oe=!!v.specularColorMap,we=!!v.specularIntensityMap,z=It&&!!v.transmissionMap,Ct=It&&!!v.thicknessMap,et=!!v.gradientMap,ct=!!v.alphaMap,Ut=v.alphaTest>0,Dt=!!v.alphaHash,ae=!!v.extensions,Re=Ni;v.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Re=n.toneMapping);let Ge={shaderID:wt,shaderType:v.type,shaderName:v.name,vertexShader:Tt,fragmentShader:X,defines:v.defines,customVertexShaderID:nt,customFragmentShaderID:yt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:Zt,batchingColor:Zt&&V._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&V.instanceColor!==null,instancingMorph:Vt&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:mt===null?n.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:rr,alphaToCoverage:!!v.alphaToCoverage,map:re,matcap:ut,envMap:vt,envMapMode:vt&&pt.mapping,envMapCubeUVHeight:Q,aoMap:D,lightMap:Wt,bumpMap:gt,normalMap:Ft,displacementMap:u&&St,emissiveMap:Jt,normalMapObjectSpace:Ft&&v.normalMapType===Hd,normalMapTangentSpace:Ft&&v.normalMapType===au,metalnessMap:Nt,roughnessMap:P,anisotropy:w,anisotropyMap:xt,clearcoat:k,clearcoatMap:Et,clearcoatNormalMap:$t,clearcoatRoughnessMap:at,dispersion:it,iridescence:dt,iridescenceMap:Lt,iridescenceThicknessMap:kt,sheen:j,sheenColorMap:Xt,sheenRoughnessMap:Ot,specularMap:de,specularColorMap:oe,specularIntensityMap:we,transmission:It,transmissionMap:z,thicknessMap:Ct,gradientMap:et,opaque:v.transparent===!1&&v.blending===Ws&&v.alphaToCoverage===!1,alphaMap:ct,alphaTest:Ut,alphaHash:Dt,combine:v.combine,mapUv:re&&x(v.map.channel),aoMapUv:D&&x(v.aoMap.channel),lightMapUv:Wt&&x(v.lightMap.channel),bumpMapUv:gt&&x(v.bumpMap.channel),normalMapUv:Ft&&x(v.normalMap.channel),displacementMapUv:St&&x(v.displacementMap.channel),emissiveMapUv:Jt&&x(v.emissiveMap.channel),metalnessMapUv:Nt&&x(v.metalnessMap.channel),roughnessMapUv:P&&x(v.roughnessMap.channel),anisotropyMapUv:xt&&x(v.anisotropyMap.channel),clearcoatMapUv:Et&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:$t&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&x(v.sheenRoughnessMap.channel),specularMapUv:de&&x(v.specularMap.channel),specularColorMapUv:oe&&x(v.specularColorMap.channel),specularIntensityMapUv:we&&x(v.specularIntensityMap.channel),transmissionMapUv:z&&x(v.transmissionMap.channel),thicknessMapUv:Ct&&x(v.thicknessMap.channel),alphaMapUv:ct&&x(v.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(Ft||w),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!rt.attributes.uv&&(re||ct),fog:!!J,useFog:v.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:zt,skinning:V.isSkinnedMesh===!0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:st,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Re,decodeVideoTexture:re&&v.map.isVideoTexture===!0&&xe.getTransfer(v.map.colorSpace)===Te,decodeVideoTextureEmissive:Jt&&v.emissiveMap.isVideoTexture===!0&&xe.getTransfer(v.emissiveMap.colorSpace)===Te,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===On,flipSided:v.side===an,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ae&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&v.extensions.multiDraw===!0||Zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function m(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)M.push(L),M.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(y(M,v),_(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function y(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function _(v,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),v.push(a.mask)}function b(v){let M=p[v.type],L;if(M){let Y=Yn[M];L=pp.clone(Y.uniforms)}else L=v.uniforms;return L}function C(v,M){let L;for(let Y=0,V=f.length;Y<V;Y++){let J=f[Y];if(J.cacheKey===M){L=J,++L.usedTimes;break}}return L===void 0&&(L=new M2(n,M,v,r),f.push(L)),L}function T(v){if(--v.usedTimes===0){let M=f.indexOf(v);f[M]=f[f.length-1],f.pop(),v.destroy()}}function R(v){c.remove(v)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:C,releaseProgram:T,releaseShaderCache:R,programs:f,dispose:E}}function T2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function E2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Rh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ih(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,u,h,p,x,g){let m=n[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:h,groupOrder:p,renderOrder:d.renderOrder,z:x,group:g},n[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=h,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=x,m.group=g),t++,m}function a(d,u,h,p,x,g){let m=o(d,u,h,p,x,g);h.transmission>0?i.push(m):h.transparent===!0?s.push(m):e.push(m)}function c(d,u,h,p,x,g){let m=o(d,u,h,p,x,g);h.transmission>0?i.unshift(m):h.transparent===!0?s.unshift(m):e.unshift(m)}function l(d,u){e.length>1&&e.sort(d||E2),i.length>1&&i.sort(u||Rh),s.length>1&&s.sort(u||Rh)}function f(){for(let d=t,u=n.length;d<u;d++){let h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function A2(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Ih,n.set(i,[o])):s>=r.length?(o=new Ih,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function C2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new ce};break;case"SpotLight":e={position:new O,direction:new O,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function R2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var I2=0;function P2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function L2(n){let t=new C2,e=R2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let s=new O,r=new ge,o=new ge;function a(l){let f=0,d=0,u=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let h=0,p=0,x=0,g=0,m=0,y=0,_=0,b=0,C=0,T=0,R=0;l.sort(P2);for(let v=0,M=l.length;v<M;v++){let L=l[v],Y=L.color,V=L.intensity,J=L.distance,rt=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=Y.r*V,d+=Y.g*V,u+=Y.b*V;else if(L.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(L.sh.coefficients[q],V);R++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let pt=L.shadow,Q=e.get(L);Q.shadowIntensity=pt.intensity,Q.shadowBias=pt.bias,Q.shadowNormalBias=pt.normalBias,Q.shadowRadius=pt.radius,Q.shadowMapSize=pt.mapSize,i.directionalShadow[h]=Q,i.directionalShadowMap[h]=rt,i.directionalShadowMatrix[h]=L.shadow.matrix,y++}i.directional[h]=q,h++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(Y).multiplyScalar(V),q.distance=J,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[x]=q;let pt=L.shadow;if(L.map&&(i.spotLightMap[C]=L.map,C++,pt.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[x]=pt.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=pt.intensity,Q.shadowBias=pt.bias,Q.shadowNormalBias=pt.normalBias,Q.shadowRadius=pt.radius,Q.shadowMapSize=pt.mapSize,i.spotShadow[x]=Q,i.spotShadowMap[x]=rt,b++}x++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(Y).multiplyScalar(V),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=q,g++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let pt=L.shadow,Q=e.get(L);Q.shadowIntensity=pt.intensity,Q.shadowBias=pt.bias,Q.shadowNormalBias=pt.normalBias,Q.shadowRadius=pt.radius,Q.shadowMapSize=pt.mapSize,Q.shadowCameraNear=pt.camera.near,Q.shadowCameraFar=pt.camera.far,i.pointShadow[p]=Q,i.pointShadowMap[p]=rt,i.pointShadowMatrix[p]=L.shadow.matrix,_++}i.point[p]=q,p++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(V),q.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[m]=q,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pt.LTC_FLOAT_1,i.rectAreaLTC2=Pt.LTC_FLOAT_2):(i.rectAreaLTC1=Pt.LTC_HALF_1,i.rectAreaLTC2=Pt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let E=i.hash;(E.directionalLength!==h||E.pointLength!==p||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==m||E.numDirectionalShadows!==y||E.numPointShadows!==_||E.numSpotShadows!==b||E.numSpotMaps!==C||E.numLightProbes!==R)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=b+C-T,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,E.directionalLength=h,E.pointLength=p,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=m,E.numDirectionalShadows=y,E.numPointShadows=_,E.numSpotShadows=b,E.numSpotMaps=C,E.numLightProbes=R,i.version=I2++)}function c(l,f){let d=0,u=0,h=0,p=0,x=0,g=f.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let _=l[m];if(_.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(_.isSpotLight){let b=i.spot[h];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),h++}else if(_.isRectAreaLight){let b=i.rectArea[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let b=i.point[u];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function Ph(n){let t=new L2(n),e=[],i=[];function s(f){l.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function U2(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ph(n),t.set(s,[a])):r>=o.length?(a=new Ph(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var xl=class extends gi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends gi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},D2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N2=`uniform sampler2D shadow_pass;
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
}`;function O2(n,t,e){let i=new Br,s=new _t,r=new _t,o=new De,a=new xl({depthPacking:Gd}),c=new bl,l={},f=e.maxTextureSize,d={[Jn]:an,[an]:Jn,[On]:On},u=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:D2,fragmentShader:N2}),h=u.clone();h.defines.HORIZONTAL_PASS=1;let p=new Ee;p.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ne(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$h;let m=this.type;this.render=function(T,R,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let v=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(Di),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let V=m!==li&&this.type===li,J=m===li&&this.type!==li;for(let rt=0,q=T.length;rt<q;rt++){let pt=T[rt],Q=pt.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",pt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let wt=Q.getFrameExtents();if(s.multiply(wt),r.copy(Q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/wt.x),s.x=r.x*wt.x,Q.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/wt.y),s.y=r.y*wt.y,Q.mapSize.y=r.y)),Q.map===null||V===!0||J===!0){let W=this.type!==li?{minFilter:bn,magFilter:bn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new pi(s.x,s.y,W),Q.map.texture.name=pt.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();let B=Q.getViewportCount();for(let W=0;W<B;W++){let st=Q.getViewport(W);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),Y.viewport(o),Q.updateMatrices(pt,W),i=Q.getFrustum(),b(R,E,Q.camera,pt,this.type)}Q.isPointLightShadow!==!0&&this.type===li&&y(Q,E),Q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(v,M,L)};function y(T,R){let E=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new pi(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(R,null,E,u,x,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(R,null,E,h,x,null)}function _(T,R,E,v){let M=null,L=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)M=L;else if(M=E.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let Y=M.uuid,V=R.uuid,J=l[Y];J===void 0&&(J={},l[Y]=J);let rt=J[V];rt===void 0&&(rt=M.clone(),J[V]=rt,R.addEventListener("dispose",C)),M=rt}if(M.visible=R.visible,M.wireframe=R.wireframe,v===li?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:d[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let Y=n.properties.get(M);Y.light=E}return M}function b(T,R,E,v,M){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===li)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let V=t.update(T),J=T.material;if(Array.isArray(J)){let rt=V.groups;for(let q=0,pt=rt.length;q<pt;q++){let Q=rt[q],wt=J[Q.materialIndex];if(wt&&wt.visible){let B=_(T,wt,v,M);T.onBeforeShadow(n,T,R,E,V,B,Q),n.renderBufferDirect(E,null,V,B,T,Q),T.onAfterShadow(n,T,R,E,V,B,Q)}}}else if(J.visible){let rt=_(T,J,v,M);T.onBeforeShadow(n,T,R,E,V,rt,null),n.renderBufferDirect(E,null,V,rt,T,null),T.onAfterShadow(n,T,R,E,V,rt,null)}}let Y=T.children;for(let V=0,J=Y.length;V<J;V++)b(Y[V],R,E,v,M)}function C(T){T.target.removeEventListener("dispose",C);for(let E in l){let v=l[E],M=T.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}var F2={[vc]:Mc,[Sc]:Ec,[wc]:Ac,[Zs]:Tc,[Mc]:vc,[Ec]:Sc,[Ac]:wc,[Tc]:Zs};function B2(n,t){function e(){let z=!1,Ct=new De,et=null,ct=new De(0,0,0,0);return{setMask:function(Ut){et!==Ut&&!z&&(n.colorMask(Ut,Ut,Ut,Ut),et=Ut)},setLocked:function(Ut){z=Ut},setClear:function(Ut,Dt,ae,Re,Ge){Ge===!0&&(Ut*=Re,Dt*=Re,ae*=Re),Ct.set(Ut,Dt,ae,Re),ct.equals(Ct)===!1&&(n.clearColor(Ut,Dt,ae,Re),ct.copy(Ct))},reset:function(){z=!1,et=null,ct.set(-1,0,0,0)}}}function i(){let z=!1,Ct=!1,et=null,ct=null,Ut=null;return{setReversed:function(Dt){if(Ct!==Dt){let ae=t.get("EXT_clip_control");Ct?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT);let Re=Ut;Ut=null,this.setClear(Re)}Ct=Dt},getReversed:function(){return Ct},setTest:function(Dt){Dt?mt(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(Dt){et!==Dt&&!z&&(n.depthMask(Dt),et=Dt)},setFunc:function(Dt){if(Ct&&(Dt=F2[Dt]),ct!==Dt){switch(Dt){case vc:n.depthFunc(n.NEVER);break;case Mc:n.depthFunc(n.ALWAYS);break;case Sc:n.depthFunc(n.LESS);break;case Zs:n.depthFunc(n.LEQUAL);break;case wc:n.depthFunc(n.EQUAL);break;case Tc:n.depthFunc(n.GEQUAL);break;case Ec:n.depthFunc(n.GREATER);break;case Ac:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=Dt}},setLocked:function(Dt){z=Dt},setClear:function(Dt){Ut!==Dt&&(Ct&&(Dt=1-Dt),n.clearDepth(Dt),Ut=Dt)},reset:function(){z=!1,et=null,ct=null,Ut=null,Ct=!1}}}function s(){let z=!1,Ct=null,et=null,ct=null,Ut=null,Dt=null,ae=null,Re=null,Ge=null;return{setTest:function(le){z||(le?mt(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(le){Ct!==le&&!z&&(n.stencilMask(le),Ct=le)},setFunc:function(le,Ye,pn){(et!==le||ct!==Ye||Ut!==pn)&&(n.stencilFunc(le,Ye,pn),et=le,ct=Ye,Ut=pn)},setOp:function(le,Ye,pn){(Dt!==le||ae!==Ye||Re!==pn)&&(n.stencilOp(le,Ye,pn),Dt=le,ae=Ye,Re=pn)},setLocked:function(le){z=le},setClear:function(le){Ge!==le&&(n.clearStencil(le),Ge=le)},reset:function(){z=!1,Ct=null,et=null,ct=null,Ut=null,Dt=null,ae=null,Re=null,Ge=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,f={},d={},u=new WeakMap,h=[],p=null,x=!1,g=null,m=null,y=null,_=null,b=null,C=null,T=null,R=new ce(0,0,0),E=0,v=!1,M=null,L=null,Y=null,V=null,J=null,rt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,pt=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=pt>=1):Q.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=pt>=2);let wt=null,B={},W=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),Tt=new De().fromArray(W),X=new De().fromArray(st);function nt(z,Ct,et,ct){let Ut=new Uint8Array(4),Dt=n.createTexture();n.bindTexture(z,Dt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ae=0;ae<et;ae++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(Ct,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,Ut):n.texImage2D(Ct+ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ut);return Dt}let yt={};yt[n.TEXTURE_2D]=nt(n.TEXTURE_2D,n.TEXTURE_2D,1),yt[n.TEXTURE_CUBE_MAP]=nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[n.TEXTURE_2D_ARRAY]=nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),yt[n.TEXTURE_3D]=nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(n.DEPTH_TEST),o.setFunc(Zs),gt(!1),Ft(Df),mt(n.CULL_FACE),D(Di);function mt(z){f[z]!==!0&&(n.enable(z),f[z]=!0)}function zt(z){f[z]!==!1&&(n.disable(z),f[z]=!1)}function Vt(z,Ct){return d[z]!==Ct?(n.bindFramebuffer(z,Ct),d[z]=Ct,z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Ct),z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Ct),!0):!1}function Zt(z,Ct){let et=h,ct=!1;if(z){et=u.get(Ct),et===void 0&&(et=[],u.set(Ct,et));let Ut=z.textures;if(et.length!==Ut.length||et[0]!==n.COLOR_ATTACHMENT0){for(let Dt=0,ae=Ut.length;Dt<ae;Dt++)et[Dt]=n.COLOR_ATTACHMENT0+Dt;et.length=Ut.length,ct=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,ct=!0);ct&&n.drawBuffers(et)}function re(z){return p!==z?(n.useProgram(z),p=z,!0):!1}let ut={[Ki]:n.FUNC_ADD,[pd]:n.FUNC_SUBTRACT,[md]:n.FUNC_REVERSE_SUBTRACT};ut[gd]=n.MIN,ut[xd]=n.MAX;let vt={[bd]:n.ZERO,[_d]:n.ONE,[yd]:n.SRC_COLOR,[_c]:n.SRC_ALPHA,[Ed]:n.SRC_ALPHA_SATURATE,[wd]:n.DST_COLOR,[Md]:n.DST_ALPHA,[vd]:n.ONE_MINUS_SRC_COLOR,[yc]:n.ONE_MINUS_SRC_ALPHA,[Td]:n.ONE_MINUS_DST_COLOR,[Sd]:n.ONE_MINUS_DST_ALPHA,[Ad]:n.CONSTANT_COLOR,[Cd]:n.ONE_MINUS_CONSTANT_COLOR,[Rd]:n.CONSTANT_ALPHA,[Id]:n.ONE_MINUS_CONSTANT_ALPHA};function D(z,Ct,et,ct,Ut,Dt,ae,Re,Ge,le){if(z===Di){x===!0&&(zt(n.BLEND),x=!1);return}if(x===!1&&(mt(n.BLEND),x=!0),z!==dd){if(z!==g||le!==v){if((m!==Ki||b!==Ki)&&(n.blendEquation(n.FUNC_ADD),m=Ki,b=Ki),le)switch(z){case Ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ho:n.blendFunc(n.ONE,n.ONE);break;case Nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Of:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ho:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Of:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,_=null,C=null,T=null,R.set(0,0,0),E=0,g=z,v=le}return}Ut=Ut||Ct,Dt=Dt||et,ae=ae||ct,(Ct!==m||Ut!==b)&&(n.blendEquationSeparate(ut[Ct],ut[Ut]),m=Ct,b=Ut),(et!==y||ct!==_||Dt!==C||ae!==T)&&(n.blendFuncSeparate(vt[et],vt[ct],vt[Dt],vt[ae]),y=et,_=ct,C=Dt,T=ae),(Re.equals(R)===!1||Ge!==E)&&(n.blendColor(Re.r,Re.g,Re.b,Ge),R.copy(Re),E=Ge),g=z,v=!1}function Wt(z,Ct){z.side===On?zt(n.CULL_FACE):mt(n.CULL_FACE);let et=z.side===an;Ct&&(et=!et),gt(et),z.blending===Ws&&z.transparent===!1?D(Di):D(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let ct=z.stencilWrite;a.setTest(ct),ct&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Jt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(z){M!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),M=z)}function Ft(z){z!==hd?(mt(n.CULL_FACE),z!==L&&(z===Df?n.cullFace(n.BACK):z===ud?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),L=z}function St(z){z!==Y&&(q&&n.lineWidth(z),Y=z)}function Jt(z,Ct,et){z?(mt(n.POLYGON_OFFSET_FILL),(V!==Ct||J!==et)&&(n.polygonOffset(Ct,et),V=Ct,J=et)):zt(n.POLYGON_OFFSET_FILL)}function Nt(z){z?mt(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function P(z){z===void 0&&(z=n.TEXTURE0+rt-1),wt!==z&&(n.activeTexture(z),wt=z)}function w(z,Ct,et){et===void 0&&(wt===null?et=n.TEXTURE0+rt-1:et=wt);let ct=B[et];ct===void 0&&(ct={type:void 0,texture:void 0},B[et]=ct),(ct.type!==z||ct.texture!==Ct)&&(wt!==et&&(n.activeTexture(et),wt=et),n.bindTexture(z,Ct||yt[z]),ct.type=z,ct.texture=Ct)}function k(){let z=B[wt];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function it(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Et(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $t(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function at(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Lt(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function kt(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xt(z){Tt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Tt.copy(z))}function Ot(z){X.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),X.copy(z))}function de(z,Ct){let et=l.get(Ct);et===void 0&&(et=new WeakMap,l.set(Ct,et));let ct=et.get(z);ct===void 0&&(ct=n.getUniformBlockIndex(Ct,z.name),et.set(z,ct))}function oe(z,Ct){let ct=l.get(Ct).get(z);c.get(Ct)!==ct&&(n.uniformBlockBinding(Ct,ct,z.__bindingPointIndex),c.set(Ct,ct))}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},wt=null,B={},d={},u=new WeakMap,h=[],p=null,x=!1,g=null,m=null,y=null,_=null,b=null,C=null,T=null,R=new ce(0,0,0),E=0,v=!1,M=null,L=null,Y=null,V=null,J=null,Tt.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:zt,bindFramebuffer:Vt,drawBuffers:Zt,useProgram:re,setBlending:D,setMaterial:Wt,setFlipSided:gt,setCullFace:Ft,setLineWidth:St,setPolygonOffset:Jt,setScissorTest:Nt,activeTexture:P,bindTexture:w,unbindTexture:k,compressedTexImage2D:it,compressedTexImage3D:dt,texImage2D:Lt,texImage3D:kt,updateUBOMapping:de,uniformBlockBinding:oe,texStorage2D:$t,texStorage3D:at,texSubImage2D:j,texSubImage3D:It,compressedTexSubImage2D:xt,compressedTexSubImage3D:Et,scissor:Xt,viewport:Ot,reset:we}}function Lh(n,t,e,i){let s=z2(i);switch(e){case eu:return n*t;case iu:return n*t;case su:return n*t*2;case Jl:return n*t/s.components*s.byteLength;case $l:return n*t/s.components*s.byteLength;case ru:return n*t*2/s.components*s.byteLength;case ql:return n*t*2/s.components*s.byteLength;case nu:return n*t*3/s.components*s.byteLength;case Fn:return n*t*4/s.components*s.byteLength;case Kl:return n*t*4/s.components*s.byteLength;case Fo:case Bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zo:case Vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uc:case Nc:return Math.max(n,16)*Math.max(t,8)/4;case Lc:case Dc:return Math.max(n,8)*Math.max(t,8)/2;case Oc:case Fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case kc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case $c:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case qc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Kc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case jc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Go:case Qc:case tl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ou:case el:return Math.ceil(n/4)*Math.ceil(t/4)*8;case nl:case il:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z2(n){switch(n){case di:case jh:return{byteLength:1,components:1};case Or:case Qh:case $r:return{byteLength:2,components:1};case kl:case Zl:return{byteLength:2,components:4};case ns:case Yl:case Zn:return{byteLength:4,components:1};case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function V2(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _t,f=new WeakMap,d,u=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,w){return h?new OffscreenCanvas(P,w):Yo("canvas")}function x(P,w,k){let it=1,dt=Nt(P);if((dt.width>k||dt.height>k)&&(it=k/Math.max(dt.width,dt.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let j=Math.floor(it*dt.width),It=Math.floor(it*dt.height);d===void 0&&(d=p(j,It));let xt=w?p(j,It):d;return xt.width=j,xt.height=It,xt.getContext("2d").drawImage(P,0,0,j,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+j+"x"+It+")."),xt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){n.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(P,w,k,it,dt=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=w;if(w===n.RED&&(k===n.FLOAT&&(j=n.R32F),k===n.HALF_FLOAT&&(j=n.R16F),k===n.UNSIGNED_BYTE&&(j=n.R8)),w===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.R8UI),k===n.UNSIGNED_SHORT&&(j=n.R16UI),k===n.UNSIGNED_INT&&(j=n.R32UI),k===n.BYTE&&(j=n.R8I),k===n.SHORT&&(j=n.R16I),k===n.INT&&(j=n.R32I)),w===n.RG&&(k===n.FLOAT&&(j=n.RG32F),k===n.HALF_FLOAT&&(j=n.RG16F),k===n.UNSIGNED_BYTE&&(j=n.RG8)),w===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RG8UI),k===n.UNSIGNED_SHORT&&(j=n.RG16UI),k===n.UNSIGNED_INT&&(j=n.RG32UI),k===n.BYTE&&(j=n.RG8I),k===n.SHORT&&(j=n.RG16I),k===n.INT&&(j=n.RG32I)),w===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGB8UI),k===n.UNSIGNED_SHORT&&(j=n.RGB16UI),k===n.UNSIGNED_INT&&(j=n.RGB32UI),k===n.BYTE&&(j=n.RGB8I),k===n.SHORT&&(j=n.RGB16I),k===n.INT&&(j=n.RGB32I)),w===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),k===n.UNSIGNED_INT&&(j=n.RGBA32UI),k===n.BYTE&&(j=n.RGBA8I),k===n.SHORT&&(j=n.RGBA16I),k===n.INT&&(j=n.RGBA32I)),w===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),w===n.RGBA){let It=dt?ba:xe.getTransfer(it);k===n.FLOAT&&(j=n.RGBA32F),k===n.HALF_FLOAT&&(j=n.RGBA16F),k===n.UNSIGNED_BYTE&&(j=It===Te?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function b(P,w){let k;return P?w===null||w===ns||w===qs?k=n.DEPTH24_STENCIL8:w===Zn?k=n.DEPTH32F_STENCIL8:w===Or&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ns||w===qs?k=n.DEPTH_COMPONENT24:w===Zn?k=n.DEPTH_COMPONENT32F:w===Or&&(k=n.DEPTH_COMPONENT16),k}function C(P,w){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==bn&&P.minFilter!==kn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function T(P){let w=P.target;w.removeEventListener("dispose",T),E(w),w.isVideoTexture&&f.delete(w)}function R(P){let w=P.target;w.removeEventListener("dispose",R),M(w)}function E(P){let w=i.get(P);if(w.__webglInit===void 0)return;let k=P.source,it=u.get(k);if(it){let dt=it[w.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&v(P),Object.keys(it).length===0&&u.delete(k)}i.remove(P)}function v(P){let w=i.get(P);n.deleteTexture(w.__webglTexture);let k=P.source,it=u.get(k);delete it[w.__cacheKey],o.memory.textures--}function M(P){let w=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let dt=0;dt<w.__webglFramebuffer[it].length;dt++)n.deleteFramebuffer(w.__webglFramebuffer[it][dt]);else n.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)n.deleteFramebuffer(w.__webglFramebuffer[it]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let k=P.textures;for(let it=0,dt=k.length;it<dt;it++){let j=i.get(k[it]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(k[it])}i.remove(P)}let L=0;function Y(){L=0}function V(){let P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function J(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function rt(P,w){let k=i.get(P);if(P.isVideoTexture&&St(P),P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){let it=P.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(k,P,w);return}}e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+w)}function q(P,w){let k=i.get(P);if(P.version>0&&k.__version!==P.version){X(k,P,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+w)}function pt(P,w){let k=i.get(P);if(P.version>0&&k.__version!==P.version){X(k,P,w);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+w)}function Q(P,w){let k=i.get(P);if(P.version>0&&k.__version!==P.version){nt(k,P,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+w)}let wt={[Ic]:n.REPEAT,[ts]:n.CLAMP_TO_EDGE,[Pc]:n.MIRRORED_REPEAT},B={[bn]:n.NEAREST,[zd]:n.NEAREST_MIPMAP_NEAREST,[oo]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[Ba]:n.LINEAR_MIPMAP_NEAREST,[es]:n.LINEAR_MIPMAP_LINEAR},W={[Wd]:n.NEVER,[$d]:n.ALWAYS,[Xd]:n.LESS,[cu]:n.LEQUAL,[Yd]:n.EQUAL,[Jd]:n.GEQUAL,[kd]:n.GREATER,[Zd]:n.NOTEQUAL};function st(P,w){if(w.type===Zn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===kn||w.magFilter===Ba||w.magFilter===oo||w.magFilter===es||w.minFilter===kn||w.minFilter===Ba||w.minFilter===oo||w.minFilter===es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,wt[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,wt[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,wt[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,B[w.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,B[w.minFilter]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,W[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===bn||w.minFilter!==oo&&w.minFilter!==es||w.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Tt(P,w){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",T));let it=w.source,dt=u.get(it);dt===void 0&&(dt={},u.set(it,dt));let j=J(w);if(j!==P.__cacheKey){dt[j]===void 0&&(dt[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),dt[j].usedTimes++;let It=dt[P.__cacheKey];It!==void 0&&(dt[P.__cacheKey].usedTimes--,It.usedTimes===0&&v(w)),P.__cacheKey=j,P.__webglTexture=dt[j].texture}return k}function X(P,w,k){let it=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=n.TEXTURE_3D);let dt=Tt(P,w),j=w.source;e.bindTexture(it,P.__webglTexture,n.TEXTURE0+k);let It=i.get(j);if(j.version!==It.__version||dt===!0){e.activeTexture(n.TEXTURE0+k);let xt=xe.getPrimaries(xe.workingColorSpace),Et=w.colorSpace===Ui?null:xe.getPrimaries(w.colorSpace),$t=w.colorSpace===Ui||xt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let at=x(w.image,!1,s.maxTextureSize);at=Jt(w,at);let Lt=r.convert(w.format,w.colorSpace),kt=r.convert(w.type),Xt=_(w.internalFormat,Lt,kt,w.colorSpace,w.isVideoTexture);st(it,w);let Ot,de=w.mipmaps,oe=w.isVideoTexture!==!0,we=It.__version===void 0||dt===!0,z=j.dataReady,Ct=C(w,at);if(w.isDepthTexture)Xt=b(w.format===Ks,w.type),we&&(oe?e.texStorage2D(n.TEXTURE_2D,1,Xt,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Xt,at.width,at.height,0,Lt,kt,null));else if(w.isDataTexture)if(de.length>0){oe&&we&&e.texStorage2D(n.TEXTURE_2D,Ct,Xt,de[0].width,de[0].height);for(let et=0,ct=de.length;et<ct;et++)Ot=de[et],oe?z&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,Ot.width,Ot.height,Lt,kt,Ot.data):e.texImage2D(n.TEXTURE_2D,et,Xt,Ot.width,Ot.height,0,Lt,kt,Ot.data);w.generateMipmaps=!1}else oe?(we&&e.texStorage2D(n.TEXTURE_2D,Ct,Xt,at.width,at.height),z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at.width,at.height,Lt,kt,at.data)):e.texImage2D(n.TEXTURE_2D,0,Xt,at.width,at.height,0,Lt,kt,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){oe&&we&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Xt,de[0].width,de[0].height,at.depth);for(let et=0,ct=de.length;et<ct;et++)if(Ot=de[et],w.format!==Fn)if(Lt!==null)if(oe){if(z)if(w.layerUpdates.size>0){let Ut=Lh(Ot.width,Ot.height,w.format,w.type);for(let Dt of w.layerUpdates){let ae=Ot.data.subarray(Dt*Ut/Ot.data.BYTES_PER_ELEMENT,(Dt+1)*Ut/Ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,Dt,Ot.width,Ot.height,1,Lt,ae)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,Ot.width,Ot.height,at.depth,Lt,Ot.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,Xt,Ot.width,Ot.height,at.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,Ot.width,Ot.height,at.depth,Lt,kt,Ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,Xt,Ot.width,Ot.height,at.depth,0,Lt,kt,Ot.data)}else{oe&&we&&e.texStorage2D(n.TEXTURE_2D,Ct,Xt,de[0].width,de[0].height);for(let et=0,ct=de.length;et<ct;et++)Ot=de[et],w.format!==Fn?Lt!==null?oe?z&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,Ot.width,Ot.height,Lt,Ot.data):e.compressedTexImage2D(n.TEXTURE_2D,et,Xt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?z&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,Ot.width,Ot.height,Lt,kt,Ot.data):e.texImage2D(n.TEXTURE_2D,et,Xt,Ot.width,Ot.height,0,Lt,kt,Ot.data)}else if(w.isDataArrayTexture)if(oe){if(we&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Xt,at.width,at.height,at.depth),z)if(w.layerUpdates.size>0){let et=Lh(at.width,at.height,w.format,w.type);for(let ct of w.layerUpdates){let Ut=at.data.subarray(ct*et/at.data.BYTES_PER_ELEMENT,(ct+1)*et/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,at.width,at.height,1,Lt,kt,Ut)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Lt,kt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Xt,at.width,at.height,at.depth,0,Lt,kt,at.data);else if(w.isData3DTexture)oe?(we&&e.texStorage3D(n.TEXTURE_3D,Ct,Xt,at.width,at.height,at.depth),z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Lt,kt,at.data)):e.texImage3D(n.TEXTURE_3D,0,Xt,at.width,at.height,at.depth,0,Lt,kt,at.data);else if(w.isFramebufferTexture){if(we)if(oe)e.texStorage2D(n.TEXTURE_2D,Ct,Xt,at.width,at.height);else{let et=at.width,ct=at.height;for(let Ut=0;Ut<Ct;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,Xt,et,ct,0,Lt,kt,null),et>>=1,ct>>=1}}else if(de.length>0){if(oe&&we){let et=Nt(de[0]);e.texStorage2D(n.TEXTURE_2D,Ct,Xt,et.width,et.height)}for(let et=0,ct=de.length;et<ct;et++)Ot=de[et],oe?z&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,Lt,kt,Ot):e.texImage2D(n.TEXTURE_2D,et,Xt,Lt,kt,Ot);w.generateMipmaps=!1}else if(oe){if(we){let et=Nt(at);e.texStorage2D(n.TEXTURE_2D,Ct,Xt,et.width,et.height)}z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,kt,at)}else e.texImage2D(n.TEXTURE_2D,0,Xt,Lt,kt,at);g(w)&&m(it),It.__version=j.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function nt(P,w,k){if(w.image.length!==6)return;let it=Tt(P,w),dt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+k);let j=i.get(dt);if(dt.version!==j.__version||it===!0){e.activeTexture(n.TEXTURE0+k);let It=xe.getPrimaries(xe.workingColorSpace),xt=w.colorSpace===Ui?null:xe.getPrimaries(w.colorSpace),Et=w.colorSpace===Ui||It===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let $t=w.isCompressedTexture||w.image[0].isCompressedTexture,at=w.image[0]&&w.image[0].isDataTexture,Lt=[];for(let ct=0;ct<6;ct++)!$t&&!at?Lt[ct]=x(w.image[ct],!0,s.maxCubemapSize):Lt[ct]=at?w.image[ct].image:w.image[ct],Lt[ct]=Jt(w,Lt[ct]);let kt=Lt[0],Xt=r.convert(w.format,w.colorSpace),Ot=r.convert(w.type),de=_(w.internalFormat,Xt,Ot,w.colorSpace),oe=w.isVideoTexture!==!0,we=j.__version===void 0||it===!0,z=dt.dataReady,Ct=C(w,kt);st(n.TEXTURE_CUBE_MAP,w);let et;if($t){oe&&we&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,de,kt.width,kt.height);for(let ct=0;ct<6;ct++){et=Lt[ct].mipmaps;for(let Ut=0;Ut<et.length;Ut++){let Dt=et[Ut];w.format!==Fn?Xt!==null?oe?z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ut,0,0,Dt.width,Dt.height,Xt,Dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ut,de,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ut,0,0,Dt.width,Dt.height,Xt,Ot,Dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ut,de,Dt.width,Dt.height,0,Xt,Ot,Dt.data)}}}else{if(et=w.mipmaps,oe&&we){et.length>0&&Ct++;let ct=Nt(Lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,de,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(at){oe?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Lt[ct].width,Lt[ct].height,Xt,Ot,Lt[ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,de,Lt[ct].width,Lt[ct].height,0,Xt,Ot,Lt[ct].data);for(let Ut=0;Ut<et.length;Ut++){let ae=et[Ut].image[ct].image;oe?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ut+1,0,0,ae.width,ae.height,Xt,Ot,ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ut+1,de,ae.width,ae.height,0,Xt,Ot,ae.data)}}else{oe?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Xt,Ot,Lt[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,de,Xt,Ot,Lt[ct]);for(let Ut=0;Ut<et.length;Ut++){let Dt=et[Ut];oe?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ut+1,0,0,Xt,Ot,Dt.image[ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ut+1,de,Xt,Ot,Dt.image[ct])}}}g(w)&&m(n.TEXTURE_CUBE_MAP),j.__version=dt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function yt(P,w,k,it,dt,j){let It=r.convert(k.format,k.colorSpace),xt=r.convert(k.type),Et=_(k.internalFormat,It,xt,k.colorSpace),$t=i.get(w),at=i.get(k);if(at.__renderTarget=w,!$t.__hasExternalTextures){let Lt=Math.max(1,w.width>>j),kt=Math.max(1,w.height>>j);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,j,Et,Lt,kt,w.depth,0,It,xt,null):e.texImage2D(dt,j,Et,Lt,kt,0,It,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Ft(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,dt,at.__webglTexture,0,gt(w)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,dt,at.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(P,w,k){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){let it=w.depthTexture,dt=it&&it.isDepthTexture?it.type:null,j=b(w.stencilBuffer,dt),It=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=gt(w);Ft(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,j,w.width,w.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,j,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,j,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,P)}else{let it=w.textures;for(let dt=0;dt<it.length;dt++){let j=it[dt],It=r.convert(j.format,j.colorSpace),xt=r.convert(j.type),Et=_(j.internalFormat,It,xt,j.colorSpace),$t=gt(w);k&&Ft(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,Et,w.width,w.height):Ft(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t,Et,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Et,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=i.get(w.depthTexture);it.__renderTarget=w,(!it.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),rt(w.depthTexture,0);let dt=it.__webglTexture,j=gt(w);if(w.depthTexture.format===Xs)Ft(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0);else if(w.depthTexture.format===Ks)Ft(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function Vt(P){let w=i.get(P),k=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let it=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),it){let dt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,it.removeEventListener("dispose",dt)};it.addEventListener("dispose",dt),w.__depthDisposeCallback=dt}w.__boundDepthTexture=it}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");zt(w.__webglFramebuffer,P)}else if(k){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]===void 0)w.__webglDepthbuffer[it]=n.createRenderbuffer(),mt(w.__webglDepthbuffer[it],P,!1);else{let dt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,j)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),mt(w.__webglDepthbuffer,P,!1);else{let it=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(P,w,k){let it=i.get(P);w!==void 0&&yt(it.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Vt(P)}function re(P){let w=P.texture,k=i.get(P),it=i.get(w);P.addEventListener("dispose",R);let dt=P.textures,j=P.isWebGLCubeRenderTarget===!0,It=dt.length>1;if(It||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=w.version,o.memory.textures++),j){k.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[xt]=[];for(let Et=0;Et<w.mipmaps.length;Et++)k.__webglFramebuffer[xt][Et]=n.createFramebuffer()}else k.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let xt=0;xt<w.mipmaps.length;xt++)k.__webglFramebuffer[xt]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(It)for(let xt=0,Et=dt.length;xt<Et;xt++){let $t=i.get(dt[xt]);$t.__webglTexture===void 0&&($t.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Ft(P)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let xt=0;xt<dt.length;xt++){let Et=dt[xt];k.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[xt]);let $t=r.convert(Et.format,Et.colorSpace),at=r.convert(Et.type),Lt=_(Et.internalFormat,$t,at,Et.colorSpace,P.isXRRenderTarget===!0),kt=gt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,kt,Lt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,k.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(k.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),st(n.TEXTURE_CUBE_MAP,w);for(let xt=0;xt<6;xt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Et=0;Et<w.mipmaps.length;Et++)yt(k.__webglFramebuffer[xt][Et],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else yt(k.__webglFramebuffer[xt],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);g(w)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let xt=0,Et=dt.length;xt<Et;xt++){let $t=dt[xt],at=i.get($t);e.bindTexture(n.TEXTURE_2D,at.__webglTexture),st(n.TEXTURE_2D,$t),yt(k.__webglFramebuffer,P,$t,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,0),g($t)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(xt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,it.__webglTexture),st(xt,w),w.mipmaps&&w.mipmaps.length>0)for(let Et=0;Et<w.mipmaps.length;Et++)yt(k.__webglFramebuffer[Et],P,w,n.COLOR_ATTACHMENT0,xt,Et);else yt(k.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,xt,0);g(w)&&m(xt),e.unbindTexture()}P.depthBuffer&&Vt(P)}function ut(P){let w=P.textures;for(let k=0,it=w.length;k<it;k++){let dt=w[k];if(g(dt)){let j=y(P),It=i.get(dt).__webglTexture;e.bindTexture(j,It),m(j),e.unbindTexture()}}}let vt=[],D=[];function Wt(P){if(P.samples>0){if(Ft(P)===!1){let w=P.textures,k=P.width,it=P.height,dt=n.COLOR_BUFFER_BIT,j=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(P),xt=w.length>1;if(xt)for(let Et=0;Et<w.length;Et++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Et=0;Et<w.length;Et++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);let $t=i.get(w[Et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$t,0)}n.blitFramebuffer(0,0,k,it,0,0,k,it,dt,n.NEAREST),c===!0&&(vt.length=0,D.length=0,vt.push(n.COLOR_ATTACHMENT0+Et),P.depthBuffer&&P.resolveDepthBuffer===!1&&(vt.push(j),D.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Et=0;Et<w.length;Et++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);let $t=i.get(w[Et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,$t,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function gt(P){return Math.min(s.maxSamples,P.samples)}function Ft(P){let w=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function St(P){let w=o.render.frame;f.get(P)!==w&&(f.set(P,w),P.update())}function Jt(P,w){let k=P.colorSpace,it=P.format,dt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==rr&&k!==Ui&&(xe.getTransfer(k)===Te?(it!==Fn||dt!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),w}function Nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=Y,this.setTexture2D=rt,this.setTexture2DArray=q,this.setTexture3D=pt,this.setTextureCube=Q,this.rebindTextures=Zt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Ft}function G2(n,t){function e(i,s=Ui){let r,o=xe.getTransfer(s);if(i===di)return n.UNSIGNED_BYTE;if(i===kl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jh)return n.BYTE;if(i===Qh)return n.SHORT;if(i===Or)return n.UNSIGNED_SHORT;if(i===Yl)return n.INT;if(i===ns)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===$r)return n.HALF_FLOAT;if(i===eu)return n.ALPHA;if(i===nu)return n.RGB;if(i===Fn)return n.RGBA;if(i===iu)return n.LUMINANCE;if(i===su)return n.LUMINANCE_ALPHA;if(i===Xs)return n.DEPTH_COMPONENT;if(i===Ks)return n.DEPTH_STENCIL;if(i===Jl)return n.RED;if(i===$l)return n.RED_INTEGER;if(i===ru)return n.RG;if(i===ql)return n.RG_INTEGER;if(i===Kl)return n.RGBA_INTEGER;if(i===Fo||i===Bo||i===zo||i===Vo)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lc||i===Uc||i===Dc||i===Nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oc||i===Fc||i===Bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oc||i===Fc)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===zc||i===Vc||i===Gc||i===Hc||i===Wc||i===Xc||i===Yc||i===kc||i===Zc||i===Jc||i===$c||i===qc||i===Kc||i===jc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$c)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Go||i===Qc||i===tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Go)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ou||i===el||i===nl||i===il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(i===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var _l=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},en=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},H2={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=f.position.distanceTo(d.position),h=.02,p=.005;l.inputState.pinching&&u>h+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=h-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(H2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new en;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},W2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X2=`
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

}`,yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new qn({vertexShader:W2,fragmentShader:X2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vl=class extends Fi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,d=null,u=null,h=null,p=null,x=new yl,g=e.getContextAttributes(),m=null,y=null,_=[],b=[],C=new _t,T=null,R=new xn;R.viewport=new De;let E=new xn;E.viewport=new De;let v=[R,E],M=new _l,L=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let nt=_[X];return nt===void 0&&(nt=new Ur,_[X]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(X){let nt=_[X];return nt===void 0&&(nt=new Ur,_[X]=nt),nt.getGripSpace()},this.getHand=function(X){let nt=_[X];return nt===void 0&&(nt=new Ur,_[X]=nt),nt.getHandSpace()};function V(X){let nt=b.indexOf(X.inputSource);if(nt===-1)return;let yt=_[nt];yt!==void 0&&(yt.update(X.inputSource,X.frame,l||o),yt.dispatchEvent({type:X.type,data:X.inputSource}))}function J(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",rt);for(let X=0;X<_.length;X++){let nt=b[X];nt!==null&&(b[X]=null,_[X].disconnect(nt))}L=null,Y=null,x.reset(),t.setRenderTarget(m),h=null,u=null,d=null,s=null,y=null,Tt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",J),s.addEventListener("inputsourceschange",rt),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new pi(h.framebufferWidth,h.framebufferHeight,{format:Fn,type:di,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,yt=null,mt=null;g.depth&&(mt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?Ks:Xs,yt=g.stencil?qs:ns);let zt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new pi(u.textureWidth,u.textureHeight,{format:Fn,type:di,depthTexture:new Qo(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function rt(X){for(let nt=0;nt<X.removed.length;nt++){let yt=X.removed[nt],mt=b.indexOf(yt);mt>=0&&(b[mt]=null,_[mt].disconnect(yt))}for(let nt=0;nt<X.added.length;nt++){let yt=X.added[nt],mt=b.indexOf(yt);if(mt===-1){for(let Vt=0;Vt<_.length;Vt++)if(Vt>=b.length){b.push(yt),mt=Vt;break}else if(b[Vt]===null){b[Vt]=yt,mt=Vt;break}if(mt===-1)break}let zt=_[mt];zt&&zt.connect(yt)}}let q=new O,pt=new O;function Q(X,nt,yt){q.setFromMatrixPosition(nt.matrixWorld),pt.setFromMatrixPosition(yt.matrixWorld);let mt=q.distanceTo(pt),zt=nt.projectionMatrix.elements,Vt=yt.projectionMatrix.elements,Zt=zt[14]/(zt[10]-1),re=zt[14]/(zt[10]+1),ut=(zt[9]+1)/zt[5],vt=(zt[9]-1)/zt[5],D=(zt[8]-1)/zt[0],Wt=(Vt[8]+1)/Vt[0],gt=Zt*D,Ft=Zt*Wt,St=mt/(-D+Wt),Jt=St*-D;if(nt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Jt),X.translateZ(St),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),zt[10]===-1)X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Nt=Zt+St,P=re+St,w=gt-Jt,k=Ft+(mt-Jt),it=ut*re/P*Nt,dt=vt*re/P*Nt;X.projectionMatrix.makePerspective(w,k,it,dt,Nt,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function wt(X,nt){nt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(nt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let nt=X.near,yt=X.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(yt=x.depthFar)),M.near=E.near=R.near=nt,M.far=E.far=R.far=yt,(L!==M.near||Y!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,Y=M.far),R.layers.mask=X.layers.mask|2,E.layers.mask=X.layers.mask|4,M.layers.mask=R.layers.mask|E.layers.mask;let mt=X.parent,zt=M.cameras;wt(M,mt);for(let Vt=0;Vt<zt.length;Vt++)wt(zt[Vt],mt);zt.length===2?Q(M,R,E):M.projectionMatrix.copy(R.projectionMatrix),B(X,M,mt)};function B(X,nt,yt){yt===null?X.matrix.copy(nt.matrixWorld):(X.matrix.copy(yt.matrixWorld),X.matrix.invert(),X.matrix.multiply(nt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=rl*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&h===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let W=null;function st(X,nt){if(f=nt.getViewerPose(l||o),p=nt,f!==null){let yt=f.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let mt=!1;yt.length!==M.cameras.length&&(M.cameras.length=0,mt=!0);for(let Vt=0;Vt<yt.length;Vt++){let Zt=yt[Vt],re=null;if(h!==null)re=h.getViewport(Zt);else{let vt=d.getViewSubImage(u,Zt);re=vt.viewport,Vt===0&&(t.setRenderTargetTextures(y,vt.colorTexture,u.ignoreDepthValues?void 0:vt.depthStencilTexture),t.setRenderTarget(y))}let ut=v[Vt];ut===void 0&&(ut=new xn,ut.layers.enable(Vt),ut.viewport=new De,v[Vt]=ut),ut.matrix.fromArray(Zt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(Zt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(re.x,re.y,re.width,re.height),Vt===0&&(M.matrix.copy(ut.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),mt===!0&&M.cameras.push(ut)}let zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")){let Vt=d.getDepthInformation(yt[0]);Vt&&Vt.isValid&&Vt.texture&&x.init(t,Vt,s.renderState)}}for(let yt=0;yt<_.length;yt++){let mt=b[yt],zt=_[yt];mt!==null&&zt!==void 0&&zt.update(mt,nt,l||o)}W&&W(X,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),p=null}let Tt=new uu;Tt.setAnimationLoop(st),this.setAnimationLoop=function(X){W=X},this.dispose=function(){}}},$i=new $n,Y2=new ge;function k2(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,hu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&h(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===an&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===an&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),_=y.envMap,b=y.envMapRotation;_&&(g.envMap.value=_,$i.copy(b),$i.x*=-1,$i.y*=-1,$i.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),g.envMapRotation.value.setFromMatrix4(Y2.makeRotationFromEuler($i)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function h(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Z2(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let b=_.program;i.uniformBlockBinding(y,b)}function l(y,_){let b=s[y.id];b===void 0&&(p(y),b=f(y),s[y.id]=b,y.addEventListener("dispose",g));let C=_.program;i.updateUBOMapping(y,C);let T=t.render.frame;r[y.id]!==T&&(u(y),r[y.id]=T)}function f(y){let _=d();y.__bindingPointIndex=_;let b=n.createBuffer(),C=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,C,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,b),b}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let _=s[y.id],b=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let T=0,R=b.length;T<R;T++){let E=Array.isArray(b[T])?b[T]:[b[T]];for(let v=0,M=E.length;v<M;v++){let L=E[v];if(h(L,T,v,C)===!0){let Y=L.__offset,V=Array.isArray(L.value)?L.value:[L.value],J=0;for(let rt=0;rt<V.length;rt++){let q=V[rt],pt=x(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,Y+J,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,J),J+=pt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,_,b,C){let T=y.value,R=_+"_"+b;if(C[R]===void 0)return typeof T=="number"||typeof T=="boolean"?C[R]=T:C[R]=T.clone(),!0;{let E=C[R];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return C[R]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function p(y){let _=y.uniforms,b=0,C=16;for(let R=0,E=_.length;R<E;R++){let v=Array.isArray(_[R])?_[R]:[_[R]];for(let M=0,L=v.length;M<L;M++){let Y=v[M],V=Array.isArray(Y.value)?Y.value:[Y.value];for(let J=0,rt=V.length;J<rt;J++){let q=V[J],pt=x(q),Q=b%C,wt=Q%pt.boundary,B=Q+wt;b+=wt,B!==0&&C-B<pt.storage&&(b+=C-B),Y.__data=new Float32Array(pt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=b,b+=pt.storage}}}let T=b%C;return T>0&&(b+=C-T),y.__size=b,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let b=o.indexOf(_.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var tr=class{constructor(t={}){let{canvas:e=Kd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this.toneMapping=Ni,this.toneMappingExposure=1;let b=this,C=!1,T=0,R=0,E=null,v=-1,M=null,L=new De,Y=new De,V=null,J=new ce(0),rt=0,q=e.width,pt=e.height,Q=1,wt=null,B=null,W=new De(0,0,q,pt),st=new De(0,0,q,pt),Tt=!1,X=new Br,nt=!1,yt=!1,mt=new ge,zt=new ge,Vt=new O,Zt=new De,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function vt(){return E===null?Q:1}let D=i;function Wt(A,G){return e.getContext(A,G)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),D===null){let G="webgl2";if(D=Wt(G,A),D===null)throw Wt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let gt,Ft,St,Jt,Nt,P,w,k,it,dt,j,It,xt,Et,$t,at,Lt,kt,Xt,Ot,de,oe,we,z;function Ct(){gt=new lm(D),gt.init(),oe=new G2(D,gt),Ft=new im(D,gt,t,oe),St=new B2(D,gt),Ft.reverseDepthBuffer&&u&&St.buffers.depth.setReversed(!0),Jt=new um(D),Nt=new T2,P=new V2(D,gt,St,Nt,Ft,oe,Jt),w=new rm(b),k=new cm(b),it=new _p(D),we=new em(D,it),dt=new fm(D,it,Jt,we),j=new pm(D,dt,it,Jt),Xt=new dm(D,Ft,P),at=new sm(Nt),It=new w2(b,w,k,gt,Ft,we,at),xt=new k2(b,Nt),Et=new A2,$t=new U2(gt),kt=new tm(b,w,k,St,j,h,c),Lt=new O2(b,j,Ft),z=new Z2(D,Jt,Ft,St),Ot=new nm(D,gt,Jt),de=new hm(D,gt,Jt),Jt.programs=It.programs,b.capabilities=Ft,b.extensions=gt,b.properties=Nt,b.renderLists=Et,b.shadowMap=Lt,b.state=St,b.info=Jt}Ct();let et=new vl(b,D);this.xr=et,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=gt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=gt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(A){A!==void 0&&(Q=A,this.setSize(q,pt,!1))},this.getSize=function(A){return A.set(q,pt)},this.setSize=function(A,G,$=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=A,pt=G,e.width=Math.floor(A*Q),e.height=Math.floor(G*Q),$===!0&&(e.style.width=A+"px",e.style.height=G+"px"),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(q*Q,pt*Q).floor()},this.setDrawingBufferSize=function(A,G,$){q=A,pt=G,Q=$,e.width=Math.floor(A*$),e.height=Math.floor(G*$),this.setViewport(0,0,A,G)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(W)},this.setViewport=function(A,G,$,K){A.isVector4?W.set(A.x,A.y,A.z,A.w):W.set(A,G,$,K),St.viewport(L.copy(W).multiplyScalar(Q).round())},this.getScissor=function(A){return A.copy(st)},this.setScissor=function(A,G,$,K){A.isVector4?st.set(A.x,A.y,A.z,A.w):st.set(A,G,$,K),St.scissor(Y.copy(st).multiplyScalar(Q).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(A){St.setScissorTest(Tt=A)},this.setOpaqueSort=function(A){wt=A},this.setTransparentSort=function(A){B=A},this.getClearColor=function(A){return A.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(A=!0,G=!0,$=!0){let K=0;if(A){let H=!1;if(E!==null){let Mt=E.texture.format;H=Mt===Kl||Mt===ql||Mt===$l}if(H){let Mt=E.texture.type,At=Mt===di||Mt===ns||Mt===Or||Mt===qs||Mt===kl||Mt===Zl,Gt=kt.getClearColor(),Ht=kt.getClearAlpha(),qt=Gt.r,ie=Gt.g,Bt=Gt.b;At?(p[0]=qt,p[1]=ie,p[2]=Bt,p[3]=Ht,D.clearBufferuiv(D.COLOR,0,p)):(x[0]=qt,x[1]=ie,x[2]=Bt,x[3]=Ht,D.clearBufferiv(D.COLOR,0,x))}else K|=D.COLOR_BUFFER_BIT}G&&(K|=D.DEPTH_BUFFER_BIT),$&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Et.dispose(),$t.dispose(),Nt.dispose(),w.dispose(),k.dispose(),j.dispose(),we.dispose(),z.dispose(),It.dispose(),et.dispose(),et.removeEventListener("sessionstart",_r),et.removeEventListener("sessionend",yr),Hn.stop()};function ct(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let A=Jt.autoReset,G=Lt.enabled,$=Lt.autoUpdate,K=Lt.needsUpdate,H=Lt.type;Ct(),Jt.autoReset=A,Lt.enabled=G,Lt.autoUpdate=$,Lt.needsUpdate=K,Lt.type=H}function Dt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ae(A){let G=A.target;G.removeEventListener("dispose",ae),Re(G)}function Re(A){Ge(A),Nt.remove(A)}function Ge(A){let G=Nt.get(A).programs;G!==void 0&&(G.forEach(function($){It.releaseProgram($)}),A.isShaderMaterial&&It.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,$,K,H,Mt){G===null&&(G=re);let At=H.isMesh&&H.matrixWorld.determinant()<0,Gt=Wi(A,G,$,K,H);St.setMaterial(K,At);let Ht=$.index,qt=1;if(K.wireframe===!0){if(Ht=dt.getWireframeAttribute($),Ht===void 0)return;qt=2}let ie=$.drawRange,Bt=$.attributes.position,me=ie.start*qt,he=(ie.start+ie.count)*qt;Mt!==null&&(me=Math.max(me,Mt.start*qt),he=Math.min(he,(Mt.start+Mt.count)*qt)),Ht!==null?(me=Math.max(me,0),he=Math.min(he,Ht.count)):Bt!=null&&(me=Math.max(me,0),he=Math.min(he,Bt.count));let S=he-me;if(S<0||S===1/0)return;we.setup(H,K,Gt,$,Ht);let I,U=Ot;if(Ht!==null&&(I=it.get(Ht),U=de,U.setIndex(I)),H.isMesh)K.wireframe===!0?(St.setLineWidth(K.wireframeLinewidth*vt()),U.setMode(D.LINES)):U.setMode(D.TRIANGLES);else if(H.isLine){let N=K.linewidth;N===void 0&&(N=1),St.setLineWidth(N*vt()),H.isLineSegments?U.setMode(D.LINES):H.isLineLoop?U.setMode(D.LINE_LOOP):U.setMode(D.LINE_STRIP)}else H.isPoints?U.setMode(D.POINTS):H.isSprite&&U.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)U.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))U.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let N=H._multiDrawStarts,lt=H._multiDrawCounts,ft=H._multiDrawCount,Rt=Ht?it.get(Ht).bytesPerElement:1,te=Nt.get(K).currentProgram.getUniforms();for(let ne=0;ne<ft;ne++)te.setValue(D,"_gl_DrawID",ne),U.render(N[ne]/Rt,lt[ne])}else if(H.isInstancedMesh)U.renderInstances(me,S,H.count);else if($.isInstancedBufferGeometry){let N=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,lt=Math.min($.instanceCount,N);U.renderInstances(me,S,lt)}else U.render(me,S)};function le(A,G,$){A.transparent===!0&&A.side===On&&A.forceSinglePass===!1?(A.side=an,A.needsUpdate=!0,ws(A,G,$),A.side=Jn,A.needsUpdate=!0,ws(A,G,$),A.side=On):ws(A,G,$)}this.compile=function(A,G,$=null){$===null&&($=A),m=$t.get($),m.init(G),_.push(m),$.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),A!==$&&A.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();let K=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Mt=H.material;if(Mt)if(Array.isArray(Mt))for(let At=0;At<Mt.length;At++){let Gt=Mt[At];le(Gt,$,H),K.add(Gt)}else le(Mt,$,H),K.add(Mt)}),_.pop(),m=null,K},this.compileAsync=function(A,G,$=null){let K=this.compile(A,G,$);return new Promise(H=>{function Mt(){if(K.forEach(function(At){Nt.get(At).currentProgram.isReady()&&K.delete(At)}),K.size===0){H(A);return}setTimeout(Mt,10)}gt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Ye=null;function pn(A){Ye&&Ye(A)}function _r(){Hn.stop()}function yr(){Hn.start()}let Hn=new uu;Hn.setAnimationLoop(pn),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(A){Ye=A,et.setAnimationLoop(A),A===null?Hn.stop():Hn.start()},et.addEventListener("sessionstart",_r),et.addEventListener("sessionend",yr),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(G),G=et.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,G,E),m=$t.get(A,_.length),m.init(G),_.push(m),zt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),X.setFromProjectionMatrix(zt),yt=this.localClippingEnabled,nt=at.init(this.clippingPlanes,yt),g=Et.get(A,y.length),g.init(),y.push(g),et.enabled===!0&&et.isPresenting===!0){let Mt=b.xr.getDepthSensingMesh();Mt!==null&&Ss(Mt,G,-1/0,b.sortObjects)}Ss(A,G,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(wt,B),ut=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ut&&kt.addToRenderList(g,A),this.info.render.frame++,nt===!0&&at.beginShadows();let $=m.state.shadowsArray;Lt.render($,A,G),nt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=g.opaque,H=g.transmissive;if(m.setupLights(),G.isArrayCamera){let Mt=G.cameras;if(H.length>0)for(let At=0,Gt=Mt.length;At<Gt;At++){let Ht=Mt[At];ro(K,H,A,Ht)}ut&&kt.render(A);for(let At=0,Gt=Mt.length;At<Gt;At++){let Ht=Mt[At];vr(g,A,Ht,Ht.viewport)}}else H.length>0&&ro(K,H,A,G),ut&&kt.render(A),vr(g,A,G);E!==null&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),A.isScene===!0&&A.onAfterRender(b,A,G),we.resetDefaultState(),v=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],nt===!0&&at.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Ss(A,G,$,K){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||X.intersectsSprite(A)){K&&Zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(zt);let At=j.update(A),Gt=A.material;Gt.visible&&g.push(A,At,Gt,$,Zt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||X.intersectsObject(A))){let At=j.update(A),Gt=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Zt.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Zt.copy(At.boundingSphere.center)),Zt.applyMatrix4(A.matrixWorld).applyMatrix4(zt)),Array.isArray(Gt)){let Ht=At.groups;for(let qt=0,ie=Ht.length;qt<ie;qt++){let Bt=Ht[qt],me=Gt[Bt.materialIndex];me&&me.visible&&g.push(A,At,me,$,Zt.z,Bt)}}else Gt.visible&&g.push(A,At,Gt,$,Zt.z,null)}}let Mt=A.children;for(let At=0,Gt=Mt.length;At<Gt;At++)Ss(Mt[At],G,$,K)}function vr(A,G,$,K){let H=A.opaque,Mt=A.transmissive,At=A.transparent;m.setupLightsView($),nt===!0&&at.setGlobalState(b.clippingPlanes,$),K&&St.viewport(L.copy(K)),H.length>0&&Ti(H,G,$),Mt.length>0&&Ti(Mt,G,$),At.length>0&&Ti(At,G,$),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function ro(A,G,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new pi(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?$r:di,minFilter:es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let Mt=m.state.transmissionRenderTarget[K.id],At=K.viewport||L;Mt.setSize(At.z,At.w);let Gt=b.getRenderTarget();b.setRenderTarget(Mt),b.getClearColor(J),rt=b.getClearAlpha(),rt<1&&b.setClearColor(16777215,.5),b.clear(),ut&&kt.render($);let Ht=b.toneMapping;b.toneMapping=Ni;let qt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),nt===!0&&at.setGlobalState(b.clippingPlanes,K),Ti(A,$,K),P.updateMultisampleRenderTarget(Mt),P.updateRenderTargetMipmap(Mt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Bt=0,me=G.length;Bt<me;Bt++){let he=G[Bt],S=he.object,I=he.geometry,U=he.material,N=he.group;if(U.side===On&&S.layers.test(K.layers)){let lt=U.side;U.side=an,U.needsUpdate=!0,Mr(S,$,K,I,U,N),U.side=lt,U.needsUpdate=!0,ie=!0}}ie===!0&&(P.updateMultisampleRenderTarget(Mt),P.updateRenderTargetMipmap(Mt))}b.setRenderTarget(Gt),b.setClearColor(J,rt),qt!==void 0&&(K.viewport=qt),b.toneMapping=Ht}function Ti(A,G,$){let K=G.isScene===!0?G.overrideMaterial:null;for(let H=0,Mt=A.length;H<Mt;H++){let At=A[H],Gt=At.object,Ht=At.geometry,qt=K===null?At.material:K,ie=At.group;Gt.layers.test($.layers)&&Mr(Gt,G,$,Ht,qt,ie)}}function Mr(A,G,$,K,H,Mt){A.onBeforeRender(b,G,$,K,H,Mt),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(b,G,$,K,A,Mt),H.transparent===!0&&H.side===On&&H.forceSinglePass===!1?(H.side=an,H.needsUpdate=!0,b.renderBufferDirect($,G,K,H,A,Mt),H.side=Jn,H.needsUpdate=!0,b.renderBufferDirect($,G,K,H,A,Mt),H.side=On):b.renderBufferDirect($,G,K,H,A,Mt),A.onAfterRender(b,G,$,K,H,Mt)}function ws(A,G,$){G.isScene!==!0&&(G=re);let K=Nt.get(A),H=m.state.lights,Mt=m.state.shadowsArray,At=H.state.version,Gt=It.getParameters(A,H.state,Mt,G,$),Ht=It.getProgramCacheKey(Gt),qt=K.programs;K.environment=A.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(A.isMeshStandardMaterial?k:w).get(A.envMap||K.environment),K.envMapRotation=K.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,qt===void 0&&(A.addEventListener("dispose",ae),qt=new Map,K.programs=qt);let ie=qt.get(Ht);if(ie!==void 0){if(K.currentProgram===ie&&K.lightsStateVersion===At)return Wn(A,Gt),ie}else Gt.uniforms=It.getUniforms(A),A.onBeforeCompile(Gt,b),ie=It.acquireProgram(Gt,Ht),qt.set(Ht,ie),K.uniforms=Gt.uniforms;let Bt=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Bt.clippingPlanes=at.uniform),Wn(A,Gt),K.needsLights=Ln(A),K.lightsStateVersion=At,K.needsLights&&(Bt.ambientLightColor.value=H.state.ambient,Bt.lightProbe.value=H.state.probe,Bt.directionalLights.value=H.state.directional,Bt.directionalLightShadows.value=H.state.directionalShadow,Bt.spotLights.value=H.state.spot,Bt.spotLightShadows.value=H.state.spotShadow,Bt.rectAreaLights.value=H.state.rectArea,Bt.ltc_1.value=H.state.rectAreaLTC1,Bt.ltc_2.value=H.state.rectAreaLTC2,Bt.pointLights.value=H.state.point,Bt.pointLightShadows.value=H.state.pointShadow,Bt.hemisphereLights.value=H.state.hemi,Bt.directionalShadowMap.value=H.state.directionalShadowMap,Bt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Bt.spotShadowMap.value=H.state.spotShadowMap,Bt.spotLightMatrix.value=H.state.spotLightMatrix,Bt.spotLightMap.value=H.state.spotLightMap,Bt.pointShadowMap.value=H.state.pointShadowMap,Bt.pointShadowMatrix.value=H.state.pointShadowMatrix),K.currentProgram=ie,K.uniformsList=null,ie}function Ei(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=ks.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Wn(A,G){let $=Nt.get(A);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function Wi(A,G,$,K,H){G.isScene!==!0&&(G=re),P.resetTextureUnits();let Mt=G.fog,At=K.isMeshStandardMaterial?G.environment:null,Gt=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:rr,Ht=(K.isMeshStandardMaterial?k:w).get(K.envMap||At),qt=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ie=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Bt=!!$.morphAttributes.position,me=!!$.morphAttributes.normal,he=!!$.morphAttributes.color,S=Ni;K.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(S=b.toneMapping);let I=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,U=I!==void 0?I.length:0,N=Nt.get(K),lt=m.state.lights;if(nt===!0&&(yt===!0||A!==M)){let be=A===M&&K.id===v;at.setState(K,A,be)}let ft=!1;K.version===N.__version?(N.needsLights&&N.lightsStateVersion!==lt.state.version||N.outputColorSpace!==Gt||H.isBatchedMesh&&N.batching===!1||!H.isBatchedMesh&&N.batching===!0||H.isBatchedMesh&&N.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&N.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&N.instancing===!1||!H.isInstancedMesh&&N.instancing===!0||H.isSkinnedMesh&&N.skinning===!1||!H.isSkinnedMesh&&N.skinning===!0||H.isInstancedMesh&&N.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&N.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&N.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&N.instancingMorph===!1&&H.morphTexture!==null||N.envMap!==Ht||K.fog===!0&&N.fog!==Mt||N.numClippingPlanes!==void 0&&(N.numClippingPlanes!==at.numPlanes||N.numIntersection!==at.numIntersection)||N.vertexAlphas!==qt||N.vertexTangents!==ie||N.morphTargets!==Bt||N.morphNormals!==me||N.morphColors!==he||N.toneMapping!==S||N.morphTargetsCount!==U)&&(ft=!0):(ft=!0,N.__version=K.version);let Rt=N.currentProgram;ft===!0&&(Rt=ws(K,G,H));let te=!1,ne=!1,Ae=!1,Kt=Rt.getUniforms(),ot=N.uniforms;if(St.useProgram(Rt.program)&&(te=!0,ne=!0,Ae=!0),K.id!==v&&(v=K.id,ne=!0),te||M!==A){St.buffers.depth.getReversed()?(mt.copy(A.projectionMatrix),Qd(mt),tp(mt),Kt.setValue(D,"projectionMatrix",mt)):Kt.setValue(D,"projectionMatrix",A.projectionMatrix),Kt.setValue(D,"viewMatrix",A.matrixWorldInverse);let _e=Kt.map.cameraPosition;_e!==void 0&&_e.setValue(D,Vt.setFromMatrixPosition(A.matrixWorld)),Ft.logarithmicDepthBuffer&&Kt.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Kt.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,ne=!0,Ae=!0)}if(H.isSkinnedMesh){Kt.setOptional(D,H,"bindMatrix"),Kt.setOptional(D,H,"bindMatrixInverse");let be=H.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),Kt.setValue(D,"boneTexture",be.boneTexture,P))}H.isBatchedMesh&&(Kt.setOptional(D,H,"batchingTexture"),Kt.setValue(D,"batchingTexture",H._matricesTexture,P),Kt.setOptional(D,H,"batchingIdTexture"),Kt.setValue(D,"batchingIdTexture",H._indirectTexture,P),Kt.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Kt.setValue(D,"batchingColorTexture",H._colorsTexture,P));let bt=$.morphAttributes;if((bt.position!==void 0||bt.normal!==void 0||bt.color!==void 0)&&Xt.update(H,$,Rt),(ne||N.receiveShadow!==H.receiveShadow)&&(N.receiveShadow=H.receiveShadow,Kt.setValue(D,"receiveShadow",H.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ot.envMap.value=Ht,ot.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(ot.envMapIntensity.value=G.environmentIntensity),ne&&(Kt.setValue(D,"toneMappingExposure",b.toneMappingExposure),N.needsLights&&Xn(ot,Ae),Mt&&K.fog===!0&&xt.refreshFogUniforms(ot,Mt),xt.refreshMaterialUniforms(ot,K,Q,pt,m.state.transmissionRenderTarget[A.id]),ks.upload(D,Ei(N),ot,P)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ks.upload(D,Ei(N),ot,P),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Kt.setValue(D,"center",H.center),Kt.setValue(D,"modelViewMatrix",H.modelViewMatrix),Kt.setValue(D,"normalMatrix",H.normalMatrix),Kt.setValue(D,"modelMatrix",H.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let be=K.uniformsGroups;for(let _e=0,ye=be.length;_e<ye;_e++){let ii=be[_e];z.update(ii,Rt),z.bind(ii,Rt)}}return Rt}function Xn(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Ln(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(A,G,$){Nt.get(A.texture).__webglTexture=G,Nt.get(A.depthTexture).__webglTexture=$;let K=Nt.get(A);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=$===void 0,K.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,G){let $=Nt.get(A);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,$=0){E=A,T=G,R=$;let K=!0,H=null,Mt=!1,At=!1;if(A){let Ht=Nt.get(A);if(Ht.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(D.FRAMEBUFFER,null),K=!1;else if(Ht.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Ht.__hasExternalTextures)P.rebindTextures(A,Nt.get(A.texture).__webglTexture,Nt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Bt=A.depthTexture;if(Ht.__boundDepthTexture!==Bt){if(Bt!==null&&Nt.has(Bt)&&(A.width!==Bt.image.width||A.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}let qt=A.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(At=!0);let ie=Nt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ie[G])?H=ie[G][$]:H=ie[G],Mt=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?H=Nt.get(A).__webglMultisampledFramebuffer:Array.isArray(ie)?H=ie[$]:H=ie,L.copy(A.viewport),Y.copy(A.scissor),V=A.scissorTest}else L.copy(W).multiplyScalar(Q).floor(),Y.copy(st).multiplyScalar(Q).floor(),V=Tt;if(St.bindFramebuffer(D.FRAMEBUFFER,H)&&K&&St.drawBuffers(A,H),St.viewport(L),St.scissor(Y),St.setScissorTest(V),Mt){let Ht=Nt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ht.__webglTexture,$)}else if(At){let Ht=Nt.get(A.texture),qt=G||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ht.__webglTexture,$||0,qt)}v=-1},this.readRenderTargetPixels=function(A,G,$,K,H,Mt,At){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Gt=Gt[At]),Gt){St.bindFramebuffer(D.FRAMEBUFFER,Gt);try{let Ht=A.texture,qt=Ht.format,ie=Ht.type;if(!Ft.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-K&&$>=0&&$<=A.height-H&&D.readPixels(G,$,K,H,oe.convert(qt),oe.convert(ie),Mt)}finally{let Ht=E!==null?Nt.get(E).__webglFramebuffer:null;St.bindFramebuffer(D.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(A,G,$,K,H,Mt,At){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&At!==void 0&&(Gt=Gt[At]),Gt){let Ht=A.texture,qt=Ht.format,ie=Ht.type;if(!Ft.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=A.width-K&&$>=0&&$<=A.height-H){St.bindFramebuffer(D.FRAMEBUFFER,Gt);let Bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.bufferData(D.PIXEL_PACK_BUFFER,Mt.byteLength,D.STREAM_READ),D.readPixels(G,$,K,H,oe.convert(qt),oe.convert(ie),0);let me=E!==null?Nt.get(E).__webglFramebuffer:null;St.bindFramebuffer(D.FRAMEBUFFER,me);let he=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await jd(D,he,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Mt),D.deleteBuffer(Bt),D.deleteSync(he),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,G=null,$=0){A.isTexture!==!0&&(Pr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1]);let K=Math.pow(2,-$),H=Math.floor(A.image.width*K),Mt=Math.floor(A.image.height*K),At=G!==null?G.x:0,Gt=G!==null?G.y:0;P.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,At,Gt,H,Mt),St.unbindTexture()},this.copyTextureToTexture=function(A,G,$=null,K=null,H=0){A.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,A=arguments[1],G=arguments[2],H=arguments[3]||0,$=null);let Mt,At,Gt,Ht,qt,ie,Bt,me,he,S=A.isCompressedTexture?A.mipmaps[H]:A.image;$!==null?(Mt=$.max.x-$.min.x,At=$.max.y-$.min.y,Gt=$.isBox3?$.max.z-$.min.z:1,Ht=$.min.x,qt=$.min.y,ie=$.isBox3?$.min.z:0):(Mt=S.width,At=S.height,Gt=S.depth||1,Ht=0,qt=0,ie=0),K!==null?(Bt=K.x,me=K.y,he=K.z):(Bt=0,me=0,he=0);let I=oe.convert(G.format),U=oe.convert(G.type),N;G.isData3DTexture?(P.setTexture3D(G,0),N=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(P.setTexture2DArray(G,0),N=D.TEXTURE_2D_ARRAY):(P.setTexture2D(G,0),N=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);let lt=D.getParameter(D.UNPACK_ROW_LENGTH),ft=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Rt=D.getParameter(D.UNPACK_SKIP_PIXELS),te=D.getParameter(D.UNPACK_SKIP_ROWS),ne=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,S.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,S.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ht),D.pixelStorei(D.UNPACK_SKIP_ROWS,qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ie);let Ae=A.isDataArrayTexture||A.isData3DTexture,Kt=G.isDataArrayTexture||G.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let ot=Nt.get(A),bt=Nt.get(G),be=Nt.get(ot.__renderTarget),_e=Nt.get(bt.__renderTarget);St.bindFramebuffer(D.READ_FRAMEBUFFER,be.__webglFramebuffer),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ye=0;ye<Gt;ye++)Ae&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.get(A).__webglTexture,H,ie+ye),A.isDepthTexture?(Kt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Nt.get(G).__webglTexture,H,he+ye),D.blitFramebuffer(Ht,qt,Mt,At,Bt,me,Mt,At,D.DEPTH_BUFFER_BIT,D.NEAREST)):Kt?D.copyTexSubImage3D(N,H,Bt,me,he+ye,Ht,qt,Mt,At):D.copyTexSubImage2D(N,H,Bt,me,he+ye,Ht,qt,Mt,At);St.bindFramebuffer(D.READ_FRAMEBUFFER,null),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Kt?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(N,H,Bt,me,he,Mt,At,Gt,I,U,S.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(N,H,Bt,me,he,Mt,At,Gt,I,S.data):D.texSubImage3D(N,H,Bt,me,he,Mt,At,Gt,I,U,S):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,H,Bt,me,Mt,At,I,U,S.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,H,Bt,me,S.width,S.height,I,S.data):D.texSubImage2D(D.TEXTURE_2D,H,Bt,me,Mt,At,I,U,S);D.pixelStorei(D.UNPACK_ROW_LENGTH,lt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ft),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Rt),D.pixelStorei(D.UNPACK_SKIP_ROWS,te),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ne),H===0&&G.generateMipmaps&&D.generateMipmap(N),St.unbindTexture()},this.copyTextureToTexture3D=function(A,G,$=null,K=null,H=0){return A.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,K=arguments[1]||null,A=arguments[2],G=arguments[3],H=arguments[4]||0),Pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,G,$,K,H)},this.initRenderTarget=function(A){Nt.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),St.unbindTexture()},this.resetState=function(){T=0,R=0,E=null,St.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var is=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ml=class extends cn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=bn,f=bn,d,u){super(null,o,a,c,l,f,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zr=class extends Ve{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new ge,Uh=new ge,Co=[],Dh=new _n,J2=new ge,Cr=new Ne,Rr=new mi,ss=class extends Ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,J2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vs),Dh.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Dh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vs),Rr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(i),t.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),Uh.multiplyMatrices(i,Vs),Cr.matrixWorld=Uh,Cr.raycast(t,Co);for(let o=0,a=Co.length;o<a;o++){let c=Co[o];c.instanceId=r,c.object=this,e.push(c)}Co.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ml(new Float32Array(s*this.count),s,this.count,Jl,Zn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Vr=class extends gi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ta=new O,ea=new O,Nh=new ge,Ir=new js,Ro=new mi,pc=new O,Oh=new O,Sl=class extends Oe{constructor(t=new Ee,e=new Vr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ta.fromBufferAttribute(e,s-1),ea.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ta.distanceTo(ea);t.setAttribute("lineDistance",new se(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;Nh.copy(s).invert(),Ir.copy(t.ray).applyMatrix4(Nh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=h,g=p-1;x<g;x+=l){let m=f.getX(x),y=f.getX(x+1),_=Io(this,t,Ir,c,m,y);_&&e.push(_)}if(this.isLineLoop){let x=f.getX(p-1),g=f.getX(h),m=Io(this,t,Ir,c,x,g);m&&e.push(m)}}else{let h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=h,g=p-1;x<g;x+=l){let m=Io(this,t,Ir,c,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=Io(this,t,Ir,c,p-1,h);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Io(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(ta.fromBufferAttribute(o,s),ea.fromBufferAttribute(o,r),e.distanceSqToSegment(ta,ea,pc,Oh)>i)return;pc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(pc);if(!(c<t.near||c>t.far))return{distance:c,point:Oh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Fh=new O,Bh=new O,na=class extends Sl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Fh.fromBufferAttribute(e,s),Bh.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Fh.distanceTo(Bh);t.setAttribute("lineDistance",new se(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Gr=class extends gi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zh=new ge,wl=new js,Po=new mi,Lo=new O,ia=class extends Oe{constructor(t=new Ee,e=new Gr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,t.ray.intersectsSphere(Po)===!1)return;zh.copy(s).invert(),wl.copy(t.ray).applyMatrix4(zh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),h=Math.min(l.count,o.start+o.count);for(let p=u,x=h;p<x;p++){let g=l.getX(p);Lo.fromBufferAttribute(d,g),Vh(Lo,g,c,s,t,e,this)}}else{let u=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let p=u,x=h;p<x;p++)Lo.fromBufferAttribute(d,p),Vh(Lo,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vh(n,t,e,i,s,r,o){let a=wl.distanceSqToPoint(n);if(a<e){let c=new O;wl.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var sa=class extends cn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let f=i[s],u=i[s+1]-f,h=(o-f)/u;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new _t:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new O,s=[],r=[],o=[],a=new O,c=new ge;for(let h=0;h<=t;h++){let p=h/t;s[h]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ze(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,p))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(Ze(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],h*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Hr=class extends Cn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new _t){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,h=l-this.aY;c=u*f-h*d+this.aX,l=u*d+h*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tl=class extends Hr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ql(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,d){let u=(o-r)/l-(a-r)/(l+f)+(a-o)/f,h=(a-o)/f-(c-o)/(f+d)+(c-a)/d;u*=f,h*=f,s(o,a,u,h)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Uo=new O,mc=new Ql,gc=new Ql,xc=new Ql,Wr=class extends Cn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(Uo.subVectors(s[0],s[1]).add(s[0]),l=Uo);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Uo.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Uo),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(u),h),g=Math.pow(u.distanceToSquared(f),h);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),mc.initNonuniformCatmullRom(l.x,d.x,u.x,f.x,p,x,g),gc.initNonuniformCatmullRom(l.y,d.y,u.y,f.y,p,x,g),xc.initNonuniformCatmullRom(l.z,d.z,u.z,f.z,p,x,g)}else this.curveType==="catmullrom"&&(mc.initCatmullRom(l.x,d.x,u.x,f.x,this.tension),gc.initCatmullRom(l.y,d.y,u.y,f.y,this.tension),xc.initCatmullRom(l.z,d.z,u.z,f.z,this.tension));return i.set(mc.calc(c),gc.calc(c),xc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gh(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function $2(n,t){let e=1-n;return e*e*t}function q2(n,t){return 2*(1-n)*n*t}function K2(n,t){return n*n*t}function Dr(n,t,e,i){return $2(n,t)+q2(n,e)+K2(n,i)}function j2(n,t){let e=1-n;return e*e*e*t}function Q2(n,t){let e=1-n;return 3*e*e*n*t}function tg(n,t){return 3*(1-n)*n*n*t}function eg(n,t){return n*n*n*t}function Nr(n,t,e,i,s){return j2(n,t)+Q2(n,e)+tg(n,i)+eg(n,s)}var ra=class extends Cn{constructor(t=new _t,e=new _t,i=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Nr(t,s.x,r.x,o.x,a.x),Nr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},El=class extends Cn{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Nr(t,s.x,r.x,o.x,a.x),Nr(t,s.y,r.y,o.y,a.y),Nr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oa=class extends Cn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends Cn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Cn{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Cn{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Dr(t,s.x,r.x,o.x),Dr(t,s.y,r.y,o.y),Dr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Gh(a,c.x,l.x,f.x,d.x),Gh(a,c.y,l.y,f.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},fa=Object.freeze({__proto__:null,ArcCurve:Tl,CatmullRomCurve3:Wr,CubicBezierCurve:ra,CubicBezierCurve3:El,EllipseCurve:Hr,LineCurve:oa,LineCurve3:Al,QuadraticBezierCurve:aa,QuadraticBezierCurve3:ca,SplineCurve:la}),Cl=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fa[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new fa[s.type]().fromJSON(s))}return this}},er=class extends Cl{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new oa(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new aa(this.currentPoint.clone(),new _t(t,e),new _t(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ra(this.currentPoint.clone(),new _t(t,e),new _t(i,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new la(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Hr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ha=class n extends Ee{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ze(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],f=1/e,d=new O,u=new _t,h=new O,p=new O,x=new O,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,h.x=m*1,h.y=-g,h.z=m*0,x.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,h.x=m*1,h.y=-g,h.z=m*0,p.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),c.push(h.x,h.y,h.z),x.copy(p)}for(let y=0;y<=e;y++){let _=i+y*f*s,b=Math.sin(_),C=Math.cos(_);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*b,d.y=t[T].y,d.z=t[T].x*C,o.push(d.x,d.y,d.z),u.x=y/e,u.y=T/(t.length-1),a.push(u.x,u.y);let R=c[3*T+0]*b,E=c[3*T+1],v=c[3*T+0]*C;l.push(R,E,v)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let b=_+y*t.length,C=b,T=b+t.length,R=b+t.length+1,E=b+1;r.push(C,T,E),r.push(R,E,T)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var rs=class n extends Ee{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new O,f=new _t;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let h=i+d/e*s;l.x=t*Math.cos(h),l.y=t*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[u]/t+1)/2,f.y=(o[u+1]/t+1)/2,c.push(f.x,f.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pe=class n extends Ee{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],u=[],h=[],p=0,x=[],g=i/2,m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(h,2));function y(){let b=new O,C=new O,T=0,R=(e-t)/i;for(let E=0;E<=r;E++){let v=[],M=E/r,L=M*(e-t)+t;for(let Y=0;Y<=s;Y++){let V=Y/s,J=V*c+a,rt=Math.sin(J),q=Math.cos(J);C.x=L*rt,C.y=-M*i+g,C.z=L*q,d.push(C.x,C.y,C.z),b.set(rt,R,q).normalize(),u.push(b.x,b.y,b.z),h.push(V,1-M),v.push(p++)}x.push(v)}for(let E=0;E<s;E++)for(let v=0;v<r;v++){let M=x[v][E],L=x[v+1][E],Y=x[v+1][E+1],V=x[v][E+1];(t>0||v!==0)&&(f.push(M,L,V),T+=3),(e>0||v!==r-1)&&(f.push(L,Y,V),T+=3)}l.addGroup(m,T,0),m+=T}function _(b){let C=p,T=new _t,R=new O,E=0,v=b===!0?t:e,M=b===!0?1:-1;for(let Y=1;Y<=s;Y++)d.push(0,g*M,0),u.push(0,M,0),h.push(.5,.5),p++;let L=p;for(let Y=0;Y<=s;Y++){let J=Y/s*c+a,rt=Math.cos(J),q=Math.sin(J);R.x=v*q,R.y=g*M,R.z=v*rt,d.push(R.x,R.y,R.z),u.push(0,M,0),T.x=rt*.5+.5,T.y=q*.5*M+.5,h.push(T.x,T.y),p++}for(let Y=0;Y<s;Y++){let V=C+Y,J=L+Y;b===!0?f.push(J,J+1,V):f.push(J+1,J,V),E+=3}l.addGroup(m,E,b===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rn=class n extends Pe{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rl=class n extends Ee{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),f(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new O,b=new O,C=new O;for(let T=0;T<e.length;T+=3)h(e[T+0],_),h(e[T+1],b),h(e[T+2],C),c(_,b,C,y)}function c(y,_,b,C){let T=C+1,R=[];for(let E=0;E<=T;E++){R[E]=[];let v=y.clone().lerp(b,E/T),M=_.clone().lerp(b,E/T),L=T-E;for(let Y=0;Y<=L;Y++)Y===0&&E===T?R[E][Y]=v:R[E][Y]=v.clone().lerp(M,Y/L)}for(let E=0;E<T;E++)for(let v=0;v<2*(T-E)-1;v++){let M=Math.floor(v/2);v%2===0?(u(R[E][M+1]),u(R[E+1][M]),u(R[E][M])):(u(R[E][M+1]),u(R[E+1][M+1]),u(R[E+1][M]))}}function l(y){let _=new O;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(y),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function f(){let y=new O;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let b=g(y)/2/Math.PI+.5,C=m(y)/Math.PI+.5;o.push(b,1-C)}p(),d()}function d(){for(let y=0;y<o.length;y+=6){let _=o[y+0],b=o[y+2],C=o[y+4],T=Math.max(_,b,C),R=Math.min(_,b,C);T>.9&&R<.1&&(_<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function h(y,_){let b=y*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function p(){let y=new O,_=new O,b=new O,C=new O,T=new _t,R=new _t,E=new _t;for(let v=0,M=0;v<r.length;v+=9,M+=6){y.set(r[v+0],r[v+1],r[v+2]),_.set(r[v+3],r[v+4],r[v+5]),b.set(r[v+6],r[v+7],r[v+8]),T.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),E.set(o[M+4],o[M+5]),C.copy(y).add(_).add(b).divideScalar(3);let L=g(C);x(T,M+0,y,L),x(R,M+2,_,L),x(E,M+4,b,L)}}function x(y,_,b,C){C<0&&y.x===1&&(o[_]=y.x-1),b.x===0&&b.z===0&&(o[_]=C/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var bi=class extends er{constructor(t){super(t),this.uuid=or(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new er().fromJSON(s))}return this}},ng={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=xu(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,f,d,u,h;if(i&&(r=ag(n,t,r,e)),n.length>80*e){a=l=n[0],c=f=n[1];for(let p=e;p<s;p+=e)d=n[p],u=n[p+1],d<a&&(a=d),u<c&&(c=u),d>l&&(l=d),u>f&&(f=u);h=Math.max(l-a,f-c),h=h!==0?32767/h:0}return Xr(r,o,e,a,c,h,0),o}};function xu(n,t,e,i,s){let r,o;if(s===bg(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Hh(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Hh(r,n[r],n[r+1],o);return o&&ya(o,o.next)&&(kr(o),o=o.next),o}function os(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ya(e,e.next)||Ue(e.prev,e,e.next)===0)){if(kr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Xr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&ug(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?sg(n,i,s,r):ig(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),kr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=rg(os(n),t,e),Xr(n,t,e,i,s,r,2)):o===2&&og(n,t,e,i,s,r):Xr(os(n),t,e,i,s,r,1);break}}}function ig(n){let t=n.prev,e=n,i=n.next;if(Ue(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,f=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,h=a>c?a>l?a:l:c>l?c:l,p=i.next;for(;p!==t;){if(p.x>=f&&p.x<=u&&p.y>=d&&p.y<=h&&Hs(s,a,r,c,o,l,p.x,p.y)&&Ue(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function sg(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ue(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,f=s.y,d=r.y,u=o.y,h=a<c?a<l?a:l:c<l?c:l,p=f<d?f<u?f:u:d<u?d:u,x=a>c?a>l?a:l:c>l?c:l,g=f>d?f>u?f:u:d>u?d:u,m=Il(h,p,t,e,i),y=Il(x,g,t,e,i),_=n.prevZ,b=n.nextZ;for(;_&&_.z>=m&&b&&b.z<=y;){if(_.x>=h&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Hs(a,f,c,d,l,u,_.x,_.y)&&Ue(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=h&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Hs(a,f,c,d,l,u,b.x,b.y)&&Ue(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=m;){if(_.x>=h&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Hs(a,f,c,d,l,u,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=y;){if(b.x>=h&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Hs(a,f,c,d,l,u,b.x,b.y)&&Ue(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function rg(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!ya(s,r)&&bu(s,i,i.next,r)&&Yr(s,r)&&Yr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),kr(i),kr(i.next),i=n=r),i=i.next}while(i!==n);return os(i)}function og(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mg(o,a)){let c=_u(o,a);o=os(o,o.next),c=os(c,c.next),Xr(o,t,e,i,s,r,0),Xr(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ag(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=xu(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(pg(l));for(s.sort(cg),r=0;r<s.length;r++)e=lg(s[r],e);return e}function cg(n,t){return n.x-t.x}function lg(n,t){let e=fg(n,t);if(!e)return t;let i=_u(e,n);return os(i,i.next),os(e,e.next)}function fg(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,f=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Hs(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Yr(e,n)&&(d<f||d===f&&(e.x>s.x||e.x===s.x&&hg(s,e)))&&(s=e,f=d)),e=e.next;while(e!==a);return s}function hg(n,t){return Ue(n.prev,n,t.prev)<0&&Ue(t.next,n,n.next)<0}function ug(n,t,e,i){let s=n;do s.z===0&&(s.z=Il(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,dg(s)}function dg(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Il(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function pg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Hs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function mg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!gg(n,t)&&(Yr(n,t)&&Yr(t,n)&&xg(n,t)&&(Ue(n.prev,n,t.prev)||Ue(n,t.prev,t))||ya(n,t)&&Ue(n.prev,n,n.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ya(n,t){return n.x===t.x&&n.y===t.y}function bu(n,t,e,i){let s=No(Ue(n,t,e)),r=No(Ue(n,t,i)),o=No(Ue(e,i,n)),a=No(Ue(e,i,t));return!!(s!==r&&o!==a||s===0&&Do(n,e,t)||r===0&&Do(n,i,t)||o===0&&Do(e,n,i)||a===0&&Do(e,t,i))}function Do(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function No(n){return n>0?1:n<0?-1:0}function gg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&bu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Yr(n,t){return Ue(n.prev,n,n.next)<0?Ue(n,t,n.next)>=0&&Ue(n,n.prev,t)>=0:Ue(n,t,n.prev)<0||Ue(n,n.next,t)<0}function xg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function _u(n,t){let e=new Pl(n.i,n.x,n.y),i=new Pl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Hh(n,t,e,i){let s=new Pl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function kr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Pl(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function bg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Oi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Wh(t),Xh(i,t);let o=t.length;e.forEach(Wh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Xh(i,e[c]);let a=ng.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Wh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var nr=class n extends Ee{constructor(t=new bi([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:h-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:_g,_,b=!1,C,T,R,E;m&&(_=m.getSpacedPoints(f),b=!0,u=!1,C=m.computeFrenetFrames(f,!1),T=new O,R=new O,E=new O),u||(g=0,h=0,p=0,x=0);let v=a.extractPoints(l),M=v.shape,L=v.holes;if(!Oi.isClockWise(M)){M=M.reverse();for(let ut=0,vt=L.length;ut<vt;ut++){let D=L[ut];Oi.isClockWise(D)&&(L[ut]=D.reverse())}}let V=Oi.triangulateShape(M,L),J=M;for(let ut=0,vt=L.length;ut<vt;ut++){let D=L[ut];M=M.concat(D)}function rt(ut,vt,D){return vt||console.error("THREE.ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(vt,D)}let q=M.length,pt=V.length;function Q(ut,vt,D){let Wt,gt,Ft,St=ut.x-vt.x,Jt=ut.y-vt.y,Nt=D.x-ut.x,P=D.y-ut.y,w=St*St+Jt*Jt,k=St*P-Jt*Nt;if(Math.abs(k)>Number.EPSILON){let it=Math.sqrt(w),dt=Math.sqrt(Nt*Nt+P*P),j=vt.x-Jt/it,It=vt.y+St/it,xt=D.x-P/dt,Et=D.y+Nt/dt,$t=((xt-j)*P-(Et-It)*Nt)/(St*P-Jt*Nt);Wt=j+St*$t-ut.x,gt=It+Jt*$t-ut.y;let at=Wt*Wt+gt*gt;if(at<=2)return new _t(Wt,gt);Ft=Math.sqrt(at/2)}else{let it=!1;St>Number.EPSILON?Nt>Number.EPSILON&&(it=!0):St<-Number.EPSILON?Nt<-Number.EPSILON&&(it=!0):Math.sign(Jt)===Math.sign(P)&&(it=!0),it?(Wt=-Jt,gt=St,Ft=Math.sqrt(w)):(Wt=St,gt=Jt,Ft=Math.sqrt(w/2))}return new _t(Wt/Ft,gt/Ft)}let wt=[];for(let ut=0,vt=J.length,D=vt-1,Wt=ut+1;ut<vt;ut++,D++,Wt++)D===vt&&(D=0),Wt===vt&&(Wt=0),wt[ut]=Q(J[ut],J[D],J[Wt]);let B=[],W,st=wt.concat();for(let ut=0,vt=L.length;ut<vt;ut++){let D=L[ut];W=[];for(let Wt=0,gt=D.length,Ft=gt-1,St=Wt+1;Wt<gt;Wt++,Ft++,St++)Ft===gt&&(Ft=0),St===gt&&(St=0),W[Wt]=Q(D[Wt],D[Ft],D[St]);B.push(W),st=st.concat(W)}for(let ut=0;ut<g;ut++){let vt=ut/g,D=h*Math.cos(vt*Math.PI/2),Wt=p*Math.sin(vt*Math.PI/2)+x;for(let gt=0,Ft=J.length;gt<Ft;gt++){let St=rt(J[gt],wt[gt],Wt);mt(St.x,St.y,-D)}for(let gt=0,Ft=L.length;gt<Ft;gt++){let St=L[gt];W=B[gt];for(let Jt=0,Nt=St.length;Jt<Nt;Jt++){let P=rt(St[Jt],W[Jt],Wt);mt(P.x,P.y,-D)}}}let Tt=p+x;for(let ut=0;ut<q;ut++){let vt=u?rt(M[ut],st[ut],Tt):M[ut];b?(R.copy(C.normals[0]).multiplyScalar(vt.x),T.copy(C.binormals[0]).multiplyScalar(vt.y),E.copy(_[0]).add(R).add(T),mt(E.x,E.y,E.z)):mt(vt.x,vt.y,0)}for(let ut=1;ut<=f;ut++)for(let vt=0;vt<q;vt++){let D=u?rt(M[vt],st[vt],Tt):M[vt];b?(R.copy(C.normals[ut]).multiplyScalar(D.x),T.copy(C.binormals[ut]).multiplyScalar(D.y),E.copy(_[ut]).add(R).add(T),mt(E.x,E.y,E.z)):mt(D.x,D.y,d/f*ut)}for(let ut=g-1;ut>=0;ut--){let vt=ut/g,D=h*Math.cos(vt*Math.PI/2),Wt=p*Math.sin(vt*Math.PI/2)+x;for(let gt=0,Ft=J.length;gt<Ft;gt++){let St=rt(J[gt],wt[gt],Wt);mt(St.x,St.y,d+D)}for(let gt=0,Ft=L.length;gt<Ft;gt++){let St=L[gt];W=B[gt];for(let Jt=0,Nt=St.length;Jt<Nt;Jt++){let P=rt(St[Jt],W[Jt],Wt);b?mt(P.x,P.y+_[f-1].y,_[f-1].x+D):mt(P.x,P.y,d+D)}}}X(),nt();function X(){let ut=s.length/3;if(u){let vt=0,D=q*vt;for(let Wt=0;Wt<pt;Wt++){let gt=V[Wt];zt(gt[2]+D,gt[1]+D,gt[0]+D)}vt=f+g*2,D=q*vt;for(let Wt=0;Wt<pt;Wt++){let gt=V[Wt];zt(gt[0]+D,gt[1]+D,gt[2]+D)}}else{for(let vt=0;vt<pt;vt++){let D=V[vt];zt(D[2],D[1],D[0])}for(let vt=0;vt<pt;vt++){let D=V[vt];zt(D[0]+q*f,D[1]+q*f,D[2]+q*f)}}i.addGroup(ut,s.length/3-ut,0)}function nt(){let ut=s.length/3,vt=0;yt(J,vt),vt+=J.length;for(let D=0,Wt=L.length;D<Wt;D++){let gt=L[D];yt(gt,vt),vt+=gt.length}i.addGroup(ut,s.length/3-ut,1)}function yt(ut,vt){let D=ut.length;for(;--D>=0;){let Wt=D,gt=D-1;gt<0&&(gt=ut.length-1);for(let Ft=0,St=f+g*2;Ft<St;Ft++){let Jt=q*Ft,Nt=q*(Ft+1),P=vt+Wt+Jt,w=vt+gt+Jt,k=vt+gt+Nt,it=vt+Wt+Nt;Vt(P,w,k,it)}}}function mt(ut,vt,D){c.push(ut),c.push(vt),c.push(D)}function zt(ut,vt,D){Zt(ut),Zt(vt),Zt(D);let Wt=s.length/3,gt=y.generateTopUV(i,s,Wt-3,Wt-2,Wt-1);re(gt[0]),re(gt[1]),re(gt[2])}function Vt(ut,vt,D,Wt){Zt(ut),Zt(vt),Zt(Wt),Zt(vt),Zt(D),Zt(Wt);let gt=s.length/3,Ft=y.generateSideWallUV(i,s,gt-6,gt-3,gt-2,gt-1);re(Ft[0]),re(Ft[1]),re(Ft[3]),re(Ft[1]),re(Ft[2]),re(Ft[3])}function Zt(ut){s.push(c[ut*3+0]),s.push(c[ut*3+1]),s.push(c[ut*3+2])}function re(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return yg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fa[s.type]().fromJSON(s)),new n(i,t.options)}},_g={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],f=t[s*3+1];return[new _t(r,o),new _t(a,c),new _t(l,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],f=t[i*3+1],d=t[i*3+2],u=t[s*3],h=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new _t(o,1-c),new _t(l,1-d),new _t(u,1-p),new _t(x,1-m)]:[new _t(a,1-c),new _t(f,1-d),new _t(h,1-p),new _t(g,1-m)]}};function yg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _i=class n extends Rl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ua=class n extends Ee{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],f=[],d=t,u=(e-t)/s,h=new O,p=new _t;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let m=r+g/i*o;h.x=d*Math.cos(m),h.y=d*Math.sin(m),c.push(h.x,h.y,h.z),l.push(0,0,1),p.x=(h.x/e+1)/2,p.y=(h.y/e+1)/2,f.push(p.x,p.y)}d+=u}for(let x=0;x<s;x++){let g=x*(i+1);for(let m=0;m<i;m++){let y=m+g,_=y,b=y+i+1,C=y+i+2,T=y+1;a.push(_,b,T),a.push(b,C,T)}}this.setIndex(a),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ir=class n extends Ee{constructor(t=new bi([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let f=0;f<t.length;f++)l(t[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(o,2));function l(f){let d=s.length/3,u=f.extractPoints(e),h=u.shape,p=u.holes;Oi.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,m=p.length;g<m;g++){let y=p[g];Oi.isClockWise(y)===!0&&(p[g]=y.reverse())}let x=Oi.triangulateShape(h,p);for(let g=0,m=p.length;g<m;g++){let y=p[g];h=h.concat(y)}for(let g=0,m=h.length;g<m;g++){let y=h[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,m=x.length;g<m;g++){let y=x[g],_=y[0]+d,b=y[1]+d,C=y[2]+d;i.push(_,b,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return vg(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function vg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var as=class n extends Ee{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,f=[],d=new O,u=new O,h=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],_=m/i,b=0;m===0&&o===0?b=.5/e:m===i&&c===Math.PI&&(b=-.5/e);for(let C=0;C<=e;C++){let T=C/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+_*a),d.y=t*Math.cos(o+_*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+_*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(T+b,1-_),y.push(l++)}f.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let _=f[m][y+1],b=f[m][y],C=f[m+1][y],T=f[m+1][y+1];(m!==0||o>0)&&h.push(_,b,T),(m!==i-1||c<Math.PI)&&h.push(b,C,T)}this.setIndex(h),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ln=class n extends Ee{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],f=new O,d=new O,u=new O;for(let h=0;h<=i;h++)for(let p=0;p<=s;p++){let x=p/s*r,g=h/i*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),u.subVectors(d,f).normalize(),c.push(u.x,u.y,u.z),l.push(p/s),l.push(h/i)}for(let h=1;h<=i;h++)for(let p=1;p<=s;p++){let x=(s+1)*h+p-1,g=(s+1)*(h-1)+p-1,m=(s+1)*(h-1)+p,y=(s+1)*h+p;o.push(x,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var da=class n extends Ee{constructor(t=new ca(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new _t,f=new O,d=[],u=[],h=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(h,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),y(),m()}function g(_){f=t.getPointAt(_/e,f);let b=o.normals[_],C=o.binormals[_];for(let T=0;T<=s;T++){let R=T/s*Math.PI*2,E=Math.sin(R),v=-Math.cos(R);c.x=v*b.x+E*C.x,c.y=v*b.y+E*C.y,c.z=v*b.z+E*C.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=f.x+i*c.x,a.y=f.y+i*c.y,a.z=f.z+i*c.z,d.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let b=1;b<=s;b++){let C=(s+1)*(_-1)+(b-1),T=(s+1)*_+(b-1),R=(s+1)*_+b,E=(s+1)*(_-1)+b;p.push(C,T,E),p.push(T,R,E)}}function y(){for(let _=0;_<=e;_++)for(let b=0;b<=s;b++)l.x=_/e,l.y=b/s,h.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new fa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var fn=class extends gi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=au,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Oo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Mg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var sr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ll=class extends sr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ff,endingEnd:Ff}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bf:r=t,a=2*e-i;break;case zf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Bf:o=t,c=2*i-e;break;case zf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,h=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,y=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,_=(-1-h)*g+(1.5+h)*x+.5*p,b=h*g-h*x;for(let C=0;C!==a;++C)r[C]=m*o[f+C]+y*o[l+C]+_*o[c+C]+b*o[d+C];return r}},Ul=class extends sr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(i-e)/(s-e),d=1-f;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*f;return r}},Dl=class extends sr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oo(e,this.TimeBufferType),this.values=Oo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Oo(t.times,Array),values:Oo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ll(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Wo:e=this.InterpolantFactoryMethodDiscrete;break;case sl:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return za}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Mg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===za,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*i,u=d-i,h=d+i;for(let p=0;p!==i;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[h+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let h=0;h!==i;++h)e[u+h]=e[d+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=sl;var cs=class extends zn{constructor(t,e,i){super(t,e,i)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Wo;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends zn{};Nl.prototype.ValueTypeName="color";var Ol=class extends zn{};Ol.prototype.ValueTypeName="number";var Fl=class extends sr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)Bi.slerpFlat(r,0,o,l-a,o,l,c);return r}},pa=class extends zn{InterpolantFactoryMethodLinear(t){return new Fl(this.times,this.values,this.getValueSize(),t)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends zn{constructor(t,e,i){super(t,e,i)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Wo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends zn{};Bl.prototype.ValueTypeName="vector";var zl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){let d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=l.length;d<u;d+=2){let h=l[d],p=l[d+1];if(h.global&&(h.lastIndex=0),h.test(f))return p}return null}}},Sg=new zl,Vl=class{constructor(t){this.manager=t!==void 0?t:Sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ma=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},fs=class extends ma{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},bc=new ge,Yh=new O,kh=new O,Gl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yh),kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kh),e.updateMatrixWorld(),bc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Hl=class extends Gl{constructor(){super(new xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new Hl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var tf="\\[\\]\\.:\\/",wg=new RegExp("["+tf+"]","g"),ef="[^"+tf+"]",Tg="[^"+tf.replace("\\.","")+"]",Eg=/((?:WC+[\/:])*)/.source.replace("WC",ef),Ag=/(WCOD+)?/.source.replace("WCOD",Tg),Cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ef),Rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ef),Ig=new RegExp("^"+Eg+Ag+Cg+Rg+"$"),Pg=["material","materials","bones","map"],Wl=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wg,"")}static parseTrackName(t){let e=Ig.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Pg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Wl;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ib=new Float32Array(1);var Zh=new ge,ga=class{constructor(t,e,i=0,s=1/0){this.ray=new js(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zh),this}intersectObject(t,e=!0,i=[]){return Xl(t,this,i,e),i.sort(Jh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Xl(t[s],this,i,e);return i.sort(Jh),i}};function Jh(n,t){return n.distance-t.distance}function Xl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Xl(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Vn(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Ee,l=0;for(let f=0;f<n.length;++f){let d=n[f],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in d.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(d.attributes[h]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in d.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(d.morphAttributes[h])}if(t){let h;if(e)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,f),l+=h}}if(e){let f=0,d=[];for(let u=0;u<n.length;++u){let h=n[u].index;for(let p=0;p<h.count;++p)d.push(h.getX(p)+f);f+=n[u].attributes.position.count}c.setIndex(d)}for(let f in r){let d=vu(r[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,d)}for(let f in o){let d=o[f][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let u=0;u<d;++u){let h=[];for(let x=0;x<o[f].length;++x)h.push(o[f][x][u]);let p=vu(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(p)}}return c}function vu(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let f=n[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let o=new t(r),a=new Ve(o,e,i),c=0;for(let l=0;l<n.length;++l){let f=n[l];if(f.isInterleavedBufferAttribute){let d=c/e;for(let u=0,h=f.count;u<h;u++)for(let p=0;p<e;p++){let x=f.getComponent(u,p);a.setComponent(u+d,p,x)}}else o.set(f.array,c);c+=f.count*e}return s!==void 0&&(a.gpuType=s),a}function Mu(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},l={},f=[],d=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let y=0,_=a.length;y<_;y++){let b=a[y],C=n.attributes[b];c[b]=new C.constructor(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);let T=n.morphAttributes[b];T&&(l[b]||(l[b]=[]),T.forEach((R,E)=>{let v=new R.array.constructor(R.count*R.itemSize);l[b][E]=new R.constructor(v,R.itemSize,R.normalized)}))}let h=t*.5,p=Math.log10(1/t),x=Math.pow(10,p),g=h*x;for(let y=0;y<r;y++){let _=i?i.getX(y):y,b="";for(let C=0,T=a.length;C<T;C++){let R=a[C],E=n.getAttribute(R),v=E.itemSize;for(let M=0;M<v;M++)b+=`${~~(E[d[M]](_)*x+g)},`}if(b in e)f.push(e[b]);else{for(let C=0,T=a.length;C<T;C++){let R=a[C],E=n.getAttribute(R),v=n.morphAttributes[R],M=E.itemSize,L=c[R],Y=l[R];for(let V=0;V<M;V++){let J=d[V],rt=u[V];if(L[rt](o,E[J](_)),v)for(let q=0,pt=v.length;q<pt;q++)Y[q][rt](o,v[q][J](_))}}e[b]=o,f.push(o),o++}}let m=n.clone();for(let y in n.attributes){let _=c[y];if(m.setAttribute(y,new _.constructor(_.array.slice(0,o*_.itemSize),_.itemSize,_.normalized)),y in l)for(let b=0;b<l[y].length;b++){let C=l[y][b];m.morphAttributes[y][b]=new C.constructor(C.array.slice(0,o*C.itemSize),C.itemSize,C.normalized)}}return m.setIndex(f),m}var lr=11,pe=()=>(lr=lr*16807%2147483647)/2147483647,Se=n=>n[Math.floor(pe()*n.length)],Z=Math.PI,Kn={body:new fn({name:"body",vertexColors:!0,roughness:.82}),glass:new fn({name:"glass",color:"#6fa3b8",roughness:.18,metalness:.15}),lit:new fn({name:"lit",color:"#000",emissive:"#ffc873",emissiveIntensity:1,roughness:1}),lamps:new fn({name:"lamps",color:"#fff3d6",emissive:"#ffd88a",emissiveIntensity:0,roughness:.5})},Ia={value:0},Iu={value:0};Kn.body.onBeforeCompile=n=>{n.uniforms.night=Ia,n.uniforms.snow=Iu,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance += vColor.rgb * vec3(1., .8, .55) * (1. - vColor.a) * night;`)};var cf=new Set,hn=new O(.575,.581,.575).normalize(),va=new WeakMap,cr=new WeakMap,Lg={start:0,count:1/0};function Ug(n,t,e){let i=n.index||n.attributes.position;va.has(i)||va.set(i,new Map);let s=va.get(i);if(s.has(e))return s.get(e);let r=n.attributes.position,o=n.index?n.index.count:r.count,a=n.index?n.index.array:null,c=new O,l=new O,f=new O,d=[],u=[],h=new Uint32Array(Math.floor(o/6)+1);for(let g=0;g<o;g+=3){let[m,y,_]=a?[a[g],a[g+1],a[g+2]]:[g,g+1,g+2];c.fromBufferAttribute(r,m),l.fromBufferAttribute(r,y).sub(c),f.fromBufferAttribute(r,_).sub(c),l.cross(f);let b=l.length()*-.002;((t?t.every(T=>l.dot(T)<b):l.y*hn.y+Math.hypot(l.x,l.z)*Math.hypot(hn.x,hn.z)<b)?u:d).push(m,y,_),g%6===3&&(h[(g+3)/6]=Math.floor(d.length/6))}let p=new(r.count>65535?Uint32Array:Uint16Array)(o);p.set(d),p.set(u,d.length);let x={index:new Ve(p,1),count:d.length,quads:h};return s.set(e,x),va.set(x.index,s),x}function lf(n,t){let e=t?t.map(o=>o.toArray().map(a=>a.toFixed(4)).join()).join("|"):"any";cr.has(n)||cr.set(n,new Map);let i=cr.get(n);if(i.has(e))return i.get(e);let s=Ug(n,t,e),r=new Ee;return r.attributes=n.attributes,r.boundingSphere=n.boundingSphere,r.boundingBox=n.boundingBox,r.setIndex(s.index),r.setDrawRange(0,s.count),r.userData={...n.userData,quads:s.quads,faces:s.count},i.set(e,r),cr.set(r,i),r}function ff(n){n.onBeforeShadow=(t,e,i,s,r)=>{r.drawRange=Lg},n.onAfterShadow=(t,e,i,s,r)=>{r.drawRange={start:0,count:r.userData.faces??1/0}}}var Dg=new ge;function hf(n){let t=n.geometry;t.userData.faces!==void 0&&!cr.has(t)&&t.setDrawRange(0,1/0),!(!n.isMesh||n.isInstancedMesh||Array.isArray(n.material)||n.material.side!==Jn||n.material.transparent||t.morphAttributes.position||t.groups.length>1||t.drawRange.count!==1/0&&!cr.has(t)||n.matrixWorld.determinant()<=0)&&(n.geometry=lf(t,[hn.clone().transformDirection(Dg.copy(n.matrixWorld).invert())]),n.castShadow&&ff(n))}var uf=(n,t)=>{let e=n.userData.quads,i=n.index.count/6;n.setDrawRange(0,(e?e[Math.round(i*t)]:Math.round(i*t))*6)};var Pa=n=>{Iu.value=n},Ng=()=>Ia.value,jr=n=>{Ia.value=n,Kn.lamps.emissiveIntensity=n*1.2,cf.forEach(t=>t.emissiveIntensity=.3+n*.5)},of='"Lilita One", Impact, sans-serif',df=n=>{of=n};function Ta(n,t,e,i,s,r){if(typeof Path2D>"u")return;n.save(),n.translate(e,i),n.scale(s,s);let o=new Path2D(t.d);t.line?(n.strokeStyle=r,n.lineWidth=1.2,n.lineCap="round",n.stroke(o)):(n.fillStyle=r,n.fill(o)),n.restore()}function pf(n,t,e){let i=document.createElement("canvas"),s=t>n;i.width=s?Math.max(48,Math.round(512*n/t)):512,i.height=s?512:Math.max(48,Math.round(512*t/n)),e(i.getContext("2d"),i.width,i.height);let r=new sa(i);r.colorSpace=on,r.anisotropy=4;let o=new fn({name:"sign",map:r,emissiveMap:r,emissive:"#ffffff",emissiveIntensity:.3+Ia.value*.5,roughness:.6});return cf.add(o),o}var Pu=({text:n,w:t,h:e,bg:i,fg:s,logo:r})=>pf(t,e,(o,a,c)=>{let l=Math.min(a,c)*.05;if(o.fillStyle=i,o.fillRect(0,0,a,c),o.strokeStyle=s,o.lineWidth=l*.7,o.strokeRect(l,l,a-l*2,c-l*2),o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",e>t*1.6){let p=r?a*1.02:l*3;r&&Ta(o,r,a/2,a*.56,a*.062,s);let x=n.length,g=Math.min((c-p-l*3)/x,a*1.1),m=p+(c-p-l*3-g*x)/2;o.font=`800 ${Math.min(g*.98,a*.72)}px ${of}`,[...n].forEach((y,_)=>o.fillText(y,a/2,m+g*(_+.54)));return}let f=r&&t>e*3?c*.95:0;f&&Ta(o,r,c*.58,c/2,c*.062,s);let d=c*.62,u=()=>o.font=`800 ${d}px ${of}`,h=a-f-l*5;for(u();o.measureText(n).width>h&&d>8;)d*=.94,u();o.fillText(n,f+(a-f)/2,c*.54)}),Me=class{constructor(){this.m=new ge,this.b=[],this.l=[],this.w=[],this.s=[],this.r=[]}at(t,e,i,s,r){let o=this.m;return this.m=o.clone().multiply(new ge().makeRotationY(s).setPosition(t,e,i)),r(this),this.m=o,this}raw(t,e,i=1){t.index&&(t=t.toNonIndexed()),t.deleteAttribute("uv"),t.computeBoundingBox();let s=new ce(e),r=t.attributes.position,o=t.boundingBox.min.y,a=t.boundingBox.max.y-o||1,c=new Uint8Array(r.count*4);for(let l=0;l<r.count;l++){let f=i+(1-i)*(r.getY(l)-o)/a;c.set([s.r*f*255,s.g*f*255,s.b*f*255,255],l*4)}return t.setAttribute("color",new Ve(c,4,!0)),t.applyMatrix4(this.m),this.b.push(t),this}add(t,e,i,s,r,o){return t.translate(e,i,s),this.raw(t,r,o)}box(t,e,i,s,r,o,a){return this.add(new nn(t,e,i),s,r+e/2,o,a,e>2?.8:1)}cyl(t,e,i,s,r,o,a,c=12){return this.add(new Pe(t,e,i,c),s,r+i/2,o,a,i>2?.85:1)}ball(t,e,i,s,r,o=1){return this.add(new _i(t,o),e,i,s,r,.72)}dome(t,e,i,s,r){return this.add(new as(t,18,8,0,Z*2,0,Z/2),e,i,s,r,.85)}taper(t,e,i,s,r,o,a,c,l){let f=new nn(1,i,1),d=f.attributes.position;for(let u=0;u<d.count;u++){let h=d.getY(u)>0;d.setX(u,d.getX(u)*(h?s:t)),d.setZ(u,d.getZ(u)*(h?r:e))}return f.computeVertexNormals(),this.add(f,o,a+i/2,c,l,.88)}slab(t,e,i,s,r,o,a=0){let c=new bi(t.map(f=>new _t(...f))),l=new nr(c,{depth:e-a*2,bevelEnabled:!!a,bevelSize:a,bevelThickness:a,bevelSegments:1,curveSegments:10});return this.add(l,i,s,r-e/2+a,o)}gable(t,e,i,s,r,o,a){return this.at(s,r,o,0,c=>c.slab([[-t/2,0],[t/2,0],[0,i]],e,0,0,0,a))}lamp(t,e,i,s){let r=new _i(t,1);return r.deleteAttribute("uv"),r.translate(e,i,s),r.applyMatrix4(this.m),this.l.push(r),this}pane(t,e,i,s,r){let o=new Bn(s,r);return o.deleteAttribute("uv"),o.translate(t,e,i),o.applyMatrix4(this.m),this.w.push(o),this}win(t,e,i,s,r,o={}){let a=o.frame??"#f7f3ea",c=.13;return this.box(s+c*2,c,.16,t,e+r,i,a).box(c,r,.16,t-s/2-c/2,e,i,a).box(c,r,.16,t+s/2+c/2,e,i,a).box(s+c*4,.14,.32,t,e-.14,i+.06,a),o.bar!==0&&this.box(.07,r,.1,t,e,i,a),o.awn&&this.slab([[0,0],[.9,-.55],[.9,-.75],[0,-.2]],s+.5,0,0,0,o.awn,0).fixLast(t,e+r+.45,i),this.pane(t,e+r/2,i+.03,s,r)}lite(t,e,i,s,r,o="#f7f3ea"){return this.box(s+.3,r+.3,.1,t,e-.15,i-.02,o).pane(t,e+r/2,i+.06,s,r).box(.08,r,.08,t,e,i+.04,o)}arch(t,e,i,s,r,o="#f7f3ea"){let a=s/2;this.box(s+.4,r,.16,t,e,i-.02,o).add(new Pe(a+.2,a+.2,.16,16,1,!1,-Z/2,Z).rotateX(-Z/2),t,e+r,i-.02,o).pane(t,e+r/2,i+.08,s,r);let c=new rs(a,8,0,Z);return c.deleteAttribute("uv"),c.translate(t,e+r,i+.08),c.applyMatrix4(this.m),this.w.push(c),this.box(.1,r+a,.1,t,e,i+.06,o).box(s,.1,.1,t,e+r-.05,i+.06,o)}glow(t,e,i,s,r,o){let a=new nn(t,e,i).toNonIndexed();return a.deleteAttribute("uv"),a.translate(s,r+e/2,o),a.applyMatrix4(this.m),this.l.push(a),this}cone(t,e,i,s,r,o,a=16){return this.add(new Rn(t,e,a),i,s+e/2,r,o,.82)}finial(t,e,i,s=1){return this.cyl(.09*s,.16*s,1.1*s,t,e,i,"#e9b949",8).ball(.3*s,t,e+.8*s,i,"#e9b949",1).cone(.12*s,1*s,t,e+1*s,i,"#e9b949",8)}cypress(t,e,i=1,s=0){this.cyl(.14*i,.18*i,.6*i,t,s,e,"#6b4a30",6);let r=new _i(1,2);return r.scale(.75*i,2.9*i,.75*i),this.add(r,t,s+3.2*i,e,"#2f6e4a",.7)}topiary(t,e,i=1,s=0){return this.box(1*i,.7*i,1*i,t,s,e,"#efe6d3").cyl(.06,.06,.6*i,t,s+.7*i,e,"#6b4a30",6).ball(.62*i,t,s+1.7*i,e,"#3f8a4d",2).ball(.4*i,t,s+2.6*i,e,"#4f9a4a",2)}hedge(t,e,i,s,r=0){return this.box(t,.8,e,i,r,s,"#3f8a4d").box(t-.12,.08,e-.12,i,r+.8,s,"#5fae52")}hip(t,e,i,s,r,o,a,c){return this.taper(t,e,i,t>e?s:.1,t>e?.1:s,r,o,a,c)}flag(t,e,i,s,r=4){return this.cyl(.06,.08,r,t,e,i,"#ffffff",6).box(1.7,.95,.05,t+.9,e+r-1.05,i,s).ball(.13,t,e+r,i,"#e9b949",1)}fixLast(t,e,i){let s=this.b[this.b.length-1],r=this.m.clone().invert();return s.applyMatrix4(r),s.rotateY(-Z/2),s.translate(t,e,i),s.applyMatrix4(this.m),this}sides(t,e,i,s="senw"){return[["s",0,e,t],["e",Z/2,t,e],["n",Z,e,t],["w",-Z/2,t,e]].forEach(([r,o,a,c])=>{s.includes(r)&&this.at(0,0,0,o,l=>i(l,a/2,c,r))}),this}grid(t,e,i,s,r,o={}){let a=o.ww??1.3,c=o.wh??1.6,l=o.gap??2.8;return this.sides(t,e,(f,d,u)=>{let h=Math.max(1,Math.floor((u-.8)/l));for(let p=0;p<s;p++)for(let x=0;x<h;x++)f.win((x-(h-1)/2)*l,i+p*r+(o.sill??.95),d+.02,a,c,o)},o.on)}roof(t,e,i,s,r="#8b8f90"){return this.box(t+.5,.35,e+.5,0,i,0,s).box(t,.1,e,0,i+.35,0,r).box(t+.5,.75,.35,0,i+.35,e/2+.08,s).box(t+.5,.75,.35,0,i+.35,-e/2-.08,s).box(.35,.75,e,t/2+.08,i+.35,0,s).box(.35,.75,e,-t/2-.08,i+.35,0,s)}ac(t,e,i){return this.box(1.9,1.1,1.4,t,e,i,"#c9cfd1").cyl(.5,.5,.1,t-.4,e+1.1,i,"#50585d").box(.5,.5,1.42,t+.6,e+.3,i,"#8b9498")}rail(t,e,i,s,r){this.box(t,.1,.1,e,i+1,s,r).box(t,.06,.06,e,i+.5,s,r);let o=Math.max(1,Math.round(t/1.4));for(let a=0;a<=o;a++)this.box(.08,1,.08,e-t/2+a*t/o,i,s,r);return this}door(t,e,i,s){return this.box(1.2,2.3,.14,t,e,i,"#f7f3ea").box(.95,2.15,.2,t,e,i+.02,s).ball(.07,t+.33,e+1.05,i+.16,"#e9b949",0)}store(t,e,i,s,r,o="#ffffff",a=2.3){this.box(t,.5,.3,e,i,s,"#4c4038").pane(e,i+.5+a/2,s+.06,t-.3,a);let c=Math.round(t/1.5);for(let f=0;f<=c;f++)this.box(.12,a,.2,e-t/2+.1+f*(t-.2)/c,i+.5,s,"#f7f3ea");let l=Math.round(t/.7);for(let f=0;f<l;f++)this.slab([[0,0],[1.5,-.7],[1.5,-.95],[0,-.2]],t/l,0,0,0,f%2?r:o).fixLast(e-t/2+(f+.5)*t/l,i+a+1.2,s);return this}tree(t,e,i=1,s=0,r=2){let o=Se(["#4f9a4a","#5fae52","#3f8a4d","#79b34a"]);return this.cyl(.16*i,.27*i,2.2*i,t,s,e,"#7a5636",7).ball(1.45*i,t,s+3*i,e,o,r).ball(1.05*i,t+.85*i,s+3.7*i,e-.2*i,o,r).ball(1*i,t-.7*i,s+3.9*i,e+.3*i,o,r).ball(.8*i,t+.1*i,s+4.7*i,e,o,r)}palm(t,e,i=1,s=0){for(let r=0;r<6;r++)this.cyl((.2-r*.012)*i,(.25-r*.012)*i,i,t+r*r*.025*i,s+r*i,e,r%2?"#b08a62":"#9d7850",8);for(let r=0;r<9;r++){let o=r*.698,a=new Ee,c=[],l=5,f=d=>{let u=d/l;return[u*3.3*i,(.75*Math.sin(u*Z*.55)-1.6*u*u)*i,.5*i*Math.sin(Z*Math.min(1,u*.9+.1))]};for(let d=0;d<l;d++){let[u,h,p]=f(d),[x,g,m]=f(d+1);for(let y of[1,-1]){let _=[u,h+.12,0],b=[x,g+.12,0],C=[x,g-.1,m*y],T=[u,h-.1,p*y];c.push(...(y>0?[_,T,C,_,C,b]:[_,C,T,_,b,C]).flat(),...(y>0?[_,C,T,_,b,C]:[_,T,C,_,C,b]).flat())}}a.setAttribute("position",new se(c,3)),a.computeVertexNormals(),a.rotateY(o),this.add(a,t+.7*i,s+6*i,e,r%2?"#3f9a56":"#58b566")}return this.ball(.22*i,t+.9*i,s+5.8*i,e+.2*i,"#6d4a2c",1).ball(.22*i,t+.5*i,s+5.8*i,e+.2*i,"#6d4a2c",1)}pine(t,e,i=1,s=0){this.cyl(.18*i,.26*i,1.2*i,t,s,e,"#6b4a30",7);for(let r=0;r<4;r++)this.add(new Rn((2.1-r*.42)*i,2.1*i,9),t,s+(2+r*1.25)*i,e,r%2?"#2f7350":"#286546",.7);return this}bush(t,e,i=.6,s=0,r){if(this.ball(i,t,s+i*.7,e,Se(["#4f9a4a","#5fae52","#3f8a4d"]),1),r)for(let o=0;o<5;o++)this.ball(.13,t+i*.8*Math.cos(o*1.3),s+i*(1+.3*Math.sin(o*2)),e+i*.8*Math.sin(o*1.3),r,0);return this}parasol(t,e,i,s=0){this.cyl(.06,.06,2.4,t,s,e,"#f7f3ea",6);for(let r=0;r<8;r++)this.add(new Rn(1.5,.7,3,1,!1,r*Z/4,Z/4),t,s+2.55,e,r%2?"#ffffff":i);return this}table(t,e,i=0,s="#d63d2a"){this.cyl(.6,.6,.08,t,i+.75,e,"#f7f3ea").cyl(.06,.2,.75,t,i,e,"#55606a",6);for(let r of[0,2.1,4.2])this.box(.45,.45,.45,t+Math.cos(r)*1.05,i,e+Math.sin(r)*1.05,s);return this}lounger(t,e,i=0){return this.box(.75,.3,1.3,t,i,e+.3,"#ffffff").slab([[0,0],[.75,.5],[.75,.35],[0,-.12]],.75,0,0,0,"#ffffff").spin(t,i+.3,e-.35)}spin(t,e,i){let s=this.b[this.b.length-1],r=this.m.clone().invert();return s.applyMatrix4(r),s.rotateY(Z/2),s.translate(t,e,i),s.applyMatrix4(this.m),this}water(t,e,i,s,r){return this.box(t+1,.35,e+1,i,s,r,"#f3ead6").box(t,.06,e,i,s+.33,r,"#35bcd8").box(t*.8,.02,.08,i,s+.39,r-e*.18,"#8fe0ee").box(t*.55,.02,.08,i+t*.1,s+.39,r+e*.16,"#8fe0ee")}sign(t,e,i,s,r,o,a,c,l){return this.s.push([t,e,i,s,r,this.m.clone().multiply(new ge().makeTranslation(o,a,c)),l]),this}room(t,e,i,s,r,o,a=.8){return this.r.push([new ge().copy(this.m).invert(),t-s/2,t+s/2,e,e+r,i-o/2,i+o/2,a]),this}brand(t,...e){return this.sign(t,...e),this.s[this.s.length-1].kind="hotel",this}done(t){let e=new O,i=new O,s=.02;for(let[c,l,f,d,u,h,p,x]of this.r)for(let g of this.b){let m=g.attributes.position,y=g.attributes.normal,_=g.attributes.color;for(let b=0;b<m.count;b++)e.fromBufferAttribute(m,b).applyMatrix4(c),!(e.x<l-s||e.x>f+s||e.y<d-s||e.y>u+s||e.z<h-s||e.z>p+s)&&(i.fromBufferAttribute(y,b).transformDirection(c),!(e.x<l+s&&i.x<-.5||e.x>f-s&&i.x>.5||e.z<h+s&&i.z<-.5||e.z>p-s&&i.z>.5)&&_.setW(b,1-x))}let r=new en;r.name=t;let o=(c,l,f)=>{let d=new Ne(l,f);d.name=c,d.castShadow=c!=="lit"&&c!=="glass",d.receiveShadow=c!=="lit",r.add(d)},a=c=>(c.deleteAttribute("uv"),Mu(c,.001));if(o("body",a(Vn(this.b.map(c=>c.index?c.toNonIndexed():c))),Kn.body),this.w.length){let c=this.w.map(h=>[pe(),h]).sort((h,p)=>h[0]-p[0]).map(h=>h[1]),l=Vn(c);o("glass",l,Kn.glass);let f=l.clone(),d=f.attributes.position,u=f.attributes.normal;for(let h=0;h<d.count;h++)d.setXYZ(h,d.getX(h)+u.getX(h)*.03,d.getY(h),d.getZ(h)+u.getZ(h)*.03);o("lit",f,Kn.lit)}this.l.length&&o("lamps",a(Vn(this.l)),Kn.lamps);for(let c of this.s){let[l,f,d,u,h,p,x]=c,g=Pu({text:l,w:f,h:d,bg:u,fg:h}),m=new Bn(f,d);if(x){let y=m.clone();y.rotateY(Z),y.translate(0,0,-(x+.02)),m.copy(Vn([m,y]))}m.applyMatrix4(p),o("sign",m,g),r.children[r.children.length-1].userData.sign={text:l,w:f,h:d,bg:u,fg:h,kind:c.kind||(l.includes(jn)?"you":"")}}return r}},jn="YOUR NAME",tt="#d63d2a",Yt="#1d8f94",ms="#fbf0da",jt="#e9a820",Ke="#24415c",Qn="#79bd58",ti="#d8d0c1",xs="#565b62",Ce=(n,t=ti)=>n.box(42,.15,32,0,0,0,t),Og=(n,t,e,i,s="#fff")=>{for(let r=0;r<=t;r++)n.box(.12,.03,4.6,e+r*2.8,.15,i,s)};function Su(n,t){let e=t?ms:"#b9a88b",i=t?Yt:"#7d6c58",s=t?tt:"#6f5b48",r=t?"#1a7d82":"#6d5f50",o=t?"#ffffff":"#cfc4ae";Ce(n,xs);let a=(l,f)=>{n.box(l,6.4,7,0,.15,0,e).box(l+.02,.5,7.04,0,.15,0,i).slab([[-4.2,0],[6,0],[6,.45],[-3.9,1.7],[-4.2,1.7]],l+1.4,0,0,0,r).fixLast(0,6.55,0);for(let d=1;d<l/1.6;d++)n.slab([[-4.1,1.7],[-3.9,1.7],[6.02,.45],[6.02,.57],[-3.9,1.84],[-4.1,1.84]],.12,0,0,0,t?"#23959b":"#7b6c5b").fixLast(-l/2-.7+d*1.6,6.55,0);n.box(l+1.4,.5,.15,0,6.5,6.05,i).box(l,.25,2.2,0,3.35,4.6,"#d9d2c5"),n.rail(l,0,3.6,5.55,i);for(let d=0;d<=f;d++)n.box(.22,6.4,.22,-l/2+.2+d*(l-.4)/f,.15,5.6,i);for(let d of[.15,3.6])for(let u=0;u<f;u++){let h=-l/2+(u+.5)*l/f;n.door(h-.95,d,3.55,s).win(h+.75,d+.95,3.52,1.4,1.2,{frame:o}).box(1,.45,.4,h+.75,d+.25,3.65,"#c3c8c8").lamp(.11,h-.1,d+2.3,3.72)}for(let d=0;d<f;d++)n.at(-l/2+(d+.5)*l/f,0,0,Z,u=>u.win(0,1.4,3.52,.9,.8,{frame:o,bar:0}).win(0,4.8,3.52,.9,.8,{frame:o,bar:0}))};n.at(2,0,-10.5,0,()=>a(31,9)),n.at(-15.5,0,0,Z/2,()=>a(26,7));for(let l=0;l<9;l++)n.box(1.6,.22,.4,17.4-.02*l,.2+l*.39,-4.2+l*0-l*.42,"#cfc8ba");n.box(1.7,1.9,.8,-7.3,.15,5.2,t?"#2c5d8f":"#5b6d7c").box(1.3,1,.06,-7.3,.9,5.63,"#dcebf2"),Og(n,7,-5,-2.4);let c=t?tt:"#6f665b";if(n.box(.5,9.6,.5,12.6,.15,12.5,c).box(.5,9.6,.5,18.4,.15,12.5,c).box(9.4,3.8,.5,15.5,7.5,12.5,t?jt:"#8a7c66").box(7,1.6,.4,15.5,5.6,12.5,t?Yt:"#5c5346"),n.brand("STARLITE",8.6,3,t?tt:"#8b7d68",t?"#fff3cf":"#ddd2b8",15.5,9.4,12.77,.54).sign(t?"POOL OPEN":"VACANCY",6.4,1.2,t?Yt:"#5c5346","#fff3cf",15.5,6.4,12.72,.44),n.slab([[-1,0],[0,1.6],[1,0],[.4,0],[.4,-1.4],[-.4,-1.4],[-.4,0]].map(([l,f])=>[l,-f]),.4,15.5,13.2,12.5,t?jt:"#8a7c66"),t){for(let l=0;l<13;l++)n.lamp(.16,11.1+l*.733,11.3,12.8).lamp(.16,11.1+l*.733,7.5,12.8);n.box(14,.12,9.5,4.5,.15,9,"#eaddc2").water(8.5,4.4,4.5,.25,8.4);for(let l of[.8,2.4,6.6,8.2])n.lounger(l,12.5,.27);n.parasol(-.8,11.6,tt,.27).parasol(4.5,12.4,Yt,.27).parasol(10.2,6.2,tt,.27),n.at(4.5,0,14,0,l=>l.rail(14,0,.15,0,"#ffffff")),n.palm(-4.5,13,1,.1).palm(12,4.5,.85,.1).palm(19.4,6,.95,.1);for(let l=0;l<6;l++)n.bush(-19.3+l*1.5,14.6,.6,.15,Se(["#e4586a","#f0b429","#ffffff"]))}else{for(let l=0;l<9;l++)n.cyl(.6+pe(),.6+pe(),.02,pe()*24-6,.15,1+pe()*12,"#474c52",9);n.box(3,1.7,1.8,19,.15,0,"#4d6b52").box(3.1,.2,1.9,19,1.85,0,"#3b5440");for(let l=0;l<5;l++)n.ball(.3+pe()*.3,-18+l*1.7,.4,14.4,"#a3a05c",0);n.box(2,1.4,.1,6.9,.15,9,"#a98560").box(1.4,.5,.8,8.5,.15,9.6,"#a98560")}}function Fg(n){Ce(n,Qn),n.box(8,.06,14,0,.15,9,ti).box(42,.06,3,0,.15,14.3,ti),n.box(30,13.4,13,0,.15,-3,"#a9573d").box(30.2,.9,13.2,0,.15,-3,"#d9cfbc");for(let e of[3.7,13.1])n.box(30.5,.4,13.5,0,e,-3,"#f3ead6");n.at(0,0,-3,0,e=>e.grid(30,13,4,3,3.05,{gap:3.6,ww:1.4,wh:1.7,on:"enw"}).grid(30,13,.6,1,3,{gap:3.6,ww:1.5,wh:1.8,on:"enw"}));for(let e of[-11.5,-5.8,5.8,11.5]){n.slab([[1.9,.2],[-1.9,.2],[-1.3,-1.3],[1.3,-1.3]],12.6,0,0,0,"#f3ead6");let i=n.b.pop();i.rotateX(-Z/2),i.translate(e,6.8,3.5),n.b.push(i),i.applyMatrix4(n.m);for(let s=0;s<4;s++)n.win(e,.9+s*3.15,4.84,1.9,1.9,{awn:s?0:"#2f5d46"}).box(3.9,.18,1.5,e,.3+s*3.15,4.2,"#c9b897")}for(let e=1;e<4;e++)n.win(-1.7,1+e*3.1,3.52,1.1,1.7).win(1.7,1+e*3.1,3.52,1.1,1.7);n.taper(31,14,3.6,25,8,0,13.5,-3,"#4a5861").box(25.4,.3,8.4,0,17.1,-3,"#f3ead6");for(let e of[-11.5,-5.8,0,5.8,11.5])n.box(2,2.2,3,e,13.9,1.6,"#f3ead6").gable(2.6,3.4,1,e,16.1,1.7,"#4a5861").win(e,14.2,3.12,1.1,1.4);for(let e of[-13,13])n.box(1.5,5,1.5,e,14,-5,"#8f4731").box(1.8,.3,1.8,e,19,-5,"#d9cfbc");n.door(-.55,.75,3.6,"#2f5d46").door(.55,.75,3.6,"#2f5d46").box(5,.3,3.4,0,.15,5,"#cfc6b4").box(6,.3,.8,0,.15,7,"#cfc6b4").box(5,.45,3.6,0,3.7,5.2,"#f3ead6");for(let e of[-2.2,2.2])n.cyl(.17,.2,3.3,e,.45,6.6,"#ffffff").lamp(.2,e,3,6.95).bush(e*1.7,7,.7,.15,"#e4586a");n.brand("THE LINDEN",4.6,.9,"#2f5d46","#fff3cf",0,4.65,7.04,.1),n.tree(-17,9,1.1,.15).tree(17,9,1,.15).tree(18,-6,1.2,.15).tree(-18.5,-4,1,.15);for(let e=0;e<5;e++)n.bush(-14+e*1.7,11.5,.55,.15,"#ffffff").bush(7+e*1.7,11.5,.55,.15,"#ffffff")}function Bg(n){Ce(n);let t=26,e=13,i=15,s=3.1,r=5.4;n.box(35,5,20,0,.15,-4,"#e9e4d8"),n.at(0,0,-4,0,o=>o.roof(35,20,5.1,"#c96a35","#a9c08a")),n.at(0,0,-5,0,o=>{o.box(t,i*s,e,-2,r,0,"#dfe3e0").box(4.5,i*s+9,e+1.4,t/2+.2,r,0,"#c96a35").glow(.2,i*s+7,.2,t/2+2.3,r+1,e/2+.8).box(30,.5,15,-1,r+i*s+6.5,0,"#ffffff").glow(29.6,.12,14.6,-1,r+i*s+6.36,0).box(.5,6.6,.5,-15,r+i*s,6.8,"#ffffff");for(let a=0;a<8;a++)for(let c=0;c<3;c++)o.box(2.7,.16,3.4,-12.6+a*3.1,r+i*s+7,-4.4+c*4.2,"#2a4d78");o.box(.5,6.6,.5,-15,r+i*s,-6.8,"#ffffff").box(27,3.4,13.6,-2,r+7*s-.1,0,"#2d4a5c").glow(27.1,.12,13.7,-2,r+7*s-.1,0),o.at(-2,0,0,0,a=>{for(let c=0;c<=i;c++)a.box(t+.5,.3,e+.5,0,r+c*s-.1,0,"#ffffff");for(let c of[e/2,-e/2])for(let l=0;l<=9;l++)a.box(.3,i*s,.5,-t/2+l*t/9,r,c,"#ffffff");a.grid(t,e,r,i,s,{gap:t/9,ww:2.3,wh:2,sill:.6,frame:"#7f8f96",on:"snw"}),a.at(0,0,0,0,c=>c.roof(t,e,r+i*s,"#ffffff")),a.ac(-8,r+i*s+.45,-2).ac(-4.5,r+i*s+.45,-2).box(6,2.6,5,4,r+i*s+.4,-2,"#cdd3d1")}),o.at(t/2+.2,0,0,Z/2,a=>{for(let c=0;c<i;c++)a.win(0,r+c*s+.7,2.27,1.6,1.8,{frame:"#f3d9c4"})})});for(let o=0;o<9;o++)o!==4&&n.pane(-15+o*3.75,2.6,6.06,3.2,3.6).box(.3,4.6,.5,-16.9+o*3.75,.15,6.1,"#c96a35");n.pane(0,1.7,6.08,3,2.9).box(.12,2.9,.2,0,.25,6.1,"#ffffff").box(3.6,.3,.4,0,3.15,6.1,"#c96a35"),n.box(12,.5,7.4,0,4.2,9.6,"#ffffff").box(12.2,.2,7.6,0,4.7,9.6,"#c96a35");for(let o of[-5,5])n.cyl(.25,.25,4,o,.15,12.4,"#f7f3ea");for(let o=0;o<5;o++)n.lamp(.14,-4+o*2,4.12,11.5);n.box(5,.05,7,0,.15,9.5,"#7c3a2a"),n.brand("HARBOR LIGHT",14,2.4,"#c96a35","#ffffff",-2,r+i*s+2.6,1.9,.3),n.box(14,2.4,.2,-2,r+i*s+1.4,1.75,"#8f4a22").box(.2,1.4,.2,-7,r+i*s+.3,1.6,"#555").box(.2,1.4,.2,3,r+i*s+.3,1.6,"#555");for(let o of[-18,-13.5,-9,9,13.5,18])n.box(2.4,.6,2.4,o,.15,12.8,"#c9c1b0").tree(o,12.8,.75,.6)}function zg(n){Ce(n,"#eadfc6");let t=18,e=3,i=30,s=9,r=.165;for(let o=0;o<s;o++){let a=(o-(s-1)/2)*r;n.at(Math.sin(a)*i,.15,-22+Math.cos(a)*i*.55+0,a*.55,c=>{let l=Math.abs(o-4)===4,f=t*e+4.6-(Math.abs(o-4)>2?(Math.abs(o-4)-2)*3:0),d=Math.round((f-4.6)/e),u=5.05;c.box(u,f,8,0,0,-5,"#ffffff").pane(0,2.3,-.94,u-.5,3.4).box(u+.1,.5,9.6,0,4.1,-4.4,Yt);for(let h=0;h<d;h++){let p=4.6+h*e;c.box(u+.06,.24,2,0,p,-.2,"#f1e6cf").box(.14,e,1.7,-u/2+.1,p,-.2,"#ffffff").box(u-.3,.85,.06,0,p+.24,.72,"#8fd0d6").box(u,.1,.12,0,p+1.08,.72,"#ffffff").pane(.2,p+1.45,-.95,3.4,2.1).box(.08,2.1,.06,.2,p+.4,-.93,"#ffffff"),c.at(0,0,-5,Z,x=>x.win(0,p+1,4.02,1.6,1.4)),l&&c.at(0,0,-5,Math.sign(a)*Z/2,x=>x.win(0,p+.9,u/2+.02,1.6,1.6))}c.glow(u,.12,.12,0,f-.1,1.12).glow(u,.1,.1,0,4.05,.45).box(u+.1,.7,10.4,0,f,-4.1,Yt).box(u-.4,.1,8,0,f+.7,-4.6,"#d8cfbb")})}n.at(0,t*e+5.4,-11,0,o=>o.box(13,3,6,0,0,0,ms).box(15,.4,8,0,3,0,tt).box(16,3.4,.3,0,3.8,2,"#8f2a1d").brand("STARLITE",15.6,3.1,tt,"#fff3cf",0,5.5,2.17).pane(0,1.5,3.05,11,2.2)),n.box(9,.4,6,0,4.2,0,tt).box(9.2,.15,6.2,0,4.6,0,jt);for(let o of[-4,4])n.cyl(.2,.2,4.1,o,.15,2.5,"#ffffff");for(let o of[-7.5,7.5])n.box(.3,3,.3,o,t*e+5.4,-7.5,"#ffffff");n.glow(9.3,.12,6.3,0,4.1,0);for(let o=-4;o<=4;o++)n.at(o*1.05,4.7,2.8,0,a=>a.box(.7,3.4-Math.abs(o)*.5,.3,0,0,0,o%2?jt:ms));n.water(13,5.5,-11,.15,7.5).cyl(3.6,3.6,.35,6,.15,8,"#f3ead6",26).cyl(3.1,3.1,.06,6,.49,8,"#35bcd8",26).cyl(1,1.2,.4,6,.4,8,"#f3ead6",14);for(let o=0;o<6;o++)n.lounger(-17+o*2.2,12.7,.15);for(let o of[-15.9,-11.5,-7.1])n.parasol(o,13.6,Se([tt,Yt]),.15);n.at(14.5,.15,9,0,o=>{o.cyl(2.6,2.6,1.1,0,0,0,"#a98560",14).cyl(2.8,2.8,.12,0,1.1,0,"#f3ead6",14);for(let a=0;a<5;a++)o.cyl(.09,.09,2.8,2.4*Math.cos(a*1.257),0,2.4*Math.sin(a*1.257),"#7a5636",6);o.add(new Rn(3.6,1.9,12),0,3.6,0,"#c9a45c",.7),o.lamp(.2,0,2.6,0)});for(let[o,a,c]of[[-19.5,5,1.05],[-19.5,12,.9],[-2,13,1],[1.5,4.8,.8],[10.5,13.5,.9],[19,13,1.05],[19.5,4,.9]])n.palm(o,a,c,.15);for(let o=0;o<9;o++)n.bush(-18+o*1.6,3.6,.55,.15,Se(["#e4586a","#f0b429"]))}function Vg(n){Ce(n);let t="#ecd9b2",e="#fff7e6",i="#4f9187",s="#e9b949",r=(o,a,c,l,f)=>n.at(o,0,a,0,d=>{let u=f*3.4+1.6;d.box(c,u,l,0,.15,0,t).box(c+.4,1.7,l+.4,0,.15,0,"#cdb88d").box(c+.6,.4,l+.6,0,4.9,0,e).box(c+.5,.3,l+.5,0,u-3.6,0,e).box(c+1.1,.6,l+1.1,0,u,0,e),d.grid(c,l,1.7,f,3.4,{gap:2.7,ww:1.15,wh:2,sill:.8,frame:e}),d.sides(c,l,(h,p,x)=>{let g=Math.round(x*1.2);for(let m=0;m<g;m++)h.box(.32,.35,.35,-x/2+(m+.5)*x/g,u-.35,p+.32,e);for(let m of[-x/2+.3,x/2-.3])for(let y=0;y<f*2;y++)h.box(y%2?.7:1.1,.9,.1,m,1.9+y*1.7,p+.03,e)},"se"),d.taper(c+.8,l+.8,4.2,c-2.8,l-2.8,0,u+.6,0,i).box(c-2.4,.3,l-2.4,0,u+4.8,0,e).glow(c-1.4,.12,.12,0,u+.62,l/2+.5),d.sides(c-2.6,l-2.6,(h,p,x)=>h.rail(x,0,u+5,p,s),"se"),d.sides(c,l,(h,p,x)=>{let g=Math.max(1,Math.floor(x/3.4));for(let m=0;m<g;m++){let y=(m-(g-1)/2)*3.4;h.box(1.6,2.2,1.8,y,u+.7,p-.8,e).arch(y,u+1,p+.12,.9,1.1,e).add(new Pe(.95,.95,2,12,1,!1,-Z/2,Z).rotateX(-Z/2),y,u+2.75,p-.75,i)}},"se")});r(0,-9,38,11.5,9),r(-14,1,9.5,12,7),r(14,1,9.5,12,7);for(let o of[-18.6,18.6,-9.4,9.4])n.at(o,0,6.8,0,a=>{a.cyl(1.9,1.9,28.5,0,.15,0,t,16).cyl(2.1,2.1,1.7,0,.15,0,"#cdb88d",16).cyl(2.2,2.2,.5,0,28.5,0,e,16).cyl(2.05,2.05,.3,0,4.9,0,e,16).cone(2.45,5.6,0,28.5+.5,0,i).finial(0,28.5+5.9,0,1.1);for(let l=0;l<8;l++)for(let f of[0,Z/2])a.at(0,0,0,f,d=>d.win(0,2.5+l*3.3,1.88,.9,1.9,{frame:e,bar:0}))});n.at(0,0,-5.5,0,o=>{o.box(12,37,9,0,.15,0,t).box(13,.7,10,0,37,0,e).box(12.8,.5,9.8,0,31,0,e);for(let c of[-5.6,-2,2,5.6])o.cyl(.38,.42,24,c,6,4.8,e,10).box(1.1,.5,1,c,30,4.8,e);for(let c=1;c<9;c++)for(let l of[-3.8,0,3.8])o.win(l,c*3.3+1.9,4.54,1.4,2,{frame:e});for(let c of[-3.8,0,3.8])o.arch(c,37-4.8,4.56,1.8,2.2,e);o.at(0,0,0,Z/2,c=>{for(let l of[-2.2,2.2])c.arch(l,37-4.8,6.06,1.8,2.2,e);c.win(0,34,6.02,.1,.1,{bar:0})});for(let c of[-5.7,5.7])for(let l of[-4.2,4.2])o.finial(c,37+.7,l,1.3);o.cyl(4.6,4.9,3.6,0,37+.7,0,e,20);for(let c=0;c<14;c++){let l=c*Z/7;o.cyl(.24,.24,3.2,5*Math.cos(l),37+.7,5*Math.sin(l),t,8),o.at(0,0,0,l,f=>f.pane(0,37+2.4,4.96,.9,2))}o.cyl(5.4,5.4,.4,0,41,0,e,24).glow(.1,.1,.1,0,41,0).dome(5.1,0,37+4.4,0,i);for(let c=0;c<8;c++)o.at(0,37+4.4,0,c*Z/4,l=>l.add(new ln(5.12,.1,5,12,Z/2),0,0,0,s));o.cyl(1,1.2,2.2,0,37+9.3,0,e).dome(1.15,0,37+11.5,0,s).cyl(.06,.06,4.5,0,37+12.4,0,"#ffffff",6).box(2.6,1.4,.06,1.35,37+15.3,0,tt)}),n.box(18,.5,5.4,0,.15,2.4,e).box(16,.35,6.6,0,.15,2.6,"#e2d6bd");for(let o=0;o<4;o++)n.box(9+o*.9,.28,.7,0,.15,5.4+o*.6,"#efe6d3").box(9+o*.3,.28*(3-o),.7,0,.15,5.4+o*.6,"#e2d6bd");for(let o of[-7,-4.6,-2.3,2.3,4.6,7])n.cyl(.4,.47,5.6,o,.6,4.4,e,14).box(1.1,.35,1.1,o,6.1,4.4,e).box(1.1,.3,1.1,o,.6,4.4,e);n.box(16.6,1.1,6,0,6.4,1.9,e).slab([[-8.6,0],[8.6,0],[0,2.7]],6.2,0,7.5,1.9,"#e2d6bd").ball(.7,0,8.6,5.1,s,1);for(let o of[-4.4,0,4.4])n.arch(o,.7,-.9,2.4,3,s);n.lamp(.4,0,5.4,3.2).lamp(.25,-3.4,5.4,3.2).lamp(.25,3.4,5.4,3.2);for(let o of[-8.6,0,8.6])n.finial(o,o?7.5:10.1,4.6,1);n.brand("PALM COURT",9,.95,"#4a2338","#f3d58c",0,6.95,4.93).box(3.6,.05,8.6,0,.16,11.4,"#8c2f3c");for(let o of[-12,12]){n.box(15,.08,5.6,o,.15,12,Qn).hedge(15,.5,o,9.4,.2).hedge(15,.5,o,14.7,.2).cyl(2.1,2.3,.6,o,.2,12,e,20).cyl(1.8,1.8,.05,o,.76,12,"#4fb9d3",20).cyl(.2,.35,1.3,o,.7,12,e).cyl(.9,.2,.35,o,1.9,12,e,14).finial(o,2.2,12,.7);for(let a of[-5,5])n.topiary(o+a,12,1,.2);for(let a=0;a<4;a++)n.bush(o-3.6+a*.5,10.6+a%2*.7,.35,.2,"#e4586a").bush(o+2.2+a*.5,12.9+a%2*.5,.35,.2,"#ffffff")}for(let o of[9.5,14.5])for(let a of[-2.9,2.9])n.cyl(.1,.18,3,a,.15,o,"#2c363d",8).lamp(.32,a,3.4,o)}function Gg(n){Ce(n,Qn);let t="#a4553f",e="#f7efdd",i="#4d5a66",s="#e6dcc4";n.cyl(9,9,.06,0,.15,9,s,30).box(7,.06,8,0,.15,12,s);let r=(o,a,c,l,f,d)=>n.at(o,0,a,0,u=>{let h=f*3.6+1.2;u.box(c,h,l,0,.15,0,t).box(c+.3,1.2,l+.3,0,.15,0,"#d9cfbc").box(c+.4,.3,l+.4,0,4.7,0,e).box(c+1.2,.6,l+1.2,0,h,0,e),u.grid(c,l,1.3,f,3.6,{gap:3.1,ww:1.4,wh:2.1,sill:.75,frame:e}),u.sides(c,l,(p,x,g)=>{for(let m of[-1,1])for(let y=0;y<f*2;y++)p.box(y%2?.8:1.2,1.1,.12,m*(g/2-.5),1.5+y*1.75,x+.03,e)},"se"),u.hip(c+1.2,l+1.2,5,d,0,h+.6,0,i),u.sides(c,l,(p,x,g)=>{let m=Math.floor(g/5);for(let y=0;y<m;y++){let _=(y-(m-1)/2)*5;p.box(1.7,1.8,2.2,_,h+.8,x-1.5,e).gable(2.3,2.6,1,_,h+2.6,x-1.5,i).win(_,h+1.1,x-.37,1,1.2,{frame:e})}},"se")});r(0,-7,27,11,3,15),r(-14.5,-3.5,9,15,3,6),r(14.5,-3.5,9,15,3,6);for(let[o,a]of[[-11,-9],[-6,-10.5],[6,-10.5],[11,-9],[-14.5,-7],[14.5,-7]])n.box(2.2,6.6,1.3,o,12.6,a,"#8f4633").box(2.5,.35,1.6,o,19.2,a,e).cyl(.25,.3,.8,o-.5,19.5,a,"#c98a5e",8).cyl(.25,.3,.8,o+.5,19.5,a,"#c98a5e",8);n.box(11,1,4,0,.15,.3,e);for(let o=0;o<3;o++)n.box(10,.3*(3-o),.6,0,.15,2.5+o*.55,"#e2d6bd");for(let o of[-4.4,-1.6,1.6,4.4])n.cyl(.42,.5,8.2,o,1.1,1.6,"#ffffff",14).box(1.2,.35,1.2,o,9.3,1.6,"#ffffff");n.box(11,1.1,4,0,9.6,.3,"#ffffff").slab([[-5.9,0],[5.9,0],[0,2.8]],4.4,0,10.7,.3,"#ffffff").cyl(.8,.8,.1,0,11.6,2.5,"#ffffff"),n.arch(0,1.2,-1.42,2,2.6,"#2f5d46").lamp(.35,0,8.4,1),n.brand("FOXGLOVE",7.5,.8,"#2f4a3c","#f3d58c",0,10.15,2.33);for(let o=0;o<26;o++)n.ball(.45+pe()*.35,-18.6+pe()*2.4,.8+o*.32,4.05,Se(["#3f7a45","#4f9a4a","#5f8f4a"]),1);n.cyl(3,3.2,.7,0,.2,9.4,e,24).cyl(2.6,2.6,.06,0,.85,9.4,"#4fb9d3",24).cyl(.3,.5,1.6,0,.8,9.4,e).cyl(1.3,.3,.4,0,2.3,9.4,e,16).finial(0,2.7,9.4);for(let o of[-1,1]){n.hedge(9,.8,o*15.5,14.5,.15).hedge(.8,7,o*11,11,.15).hedge(6,.6,o*15.5,9.2,.15);for(let a of[7,12])n.topiary(o*9.5,a,.9,.15);for(let a=0;a<6;a++)n.bush(o*(13+a),11.8,.45,.15,Se(["#e4586a","#ffffff","#f0b429"]));n.tree(o*19.3,7,1,.15)}n.at(-6.4,.2,9.6,-Z/2,o=>je(o,"#1f3a34"))}function Hg(n){Ce(n,Qn);let t="#e9e2d2",e="#ffffff",i="#625c66";n.box(18,.06,9,0,.15,11.5,"#e6dcc4");let s=(o,a,c,l,f=7)=>n.at(o,0,a,0,d=>{d.cyl(c,c,l,0,.15,0,t,18).cyl(c+.35,c,.9,0,l-.7,0,e,18).cone(c+.7,f,0,l+.2,0,i,18).finial(0,l+f-.1,0,1.2);for(let u=0;u<Math.floor(l/3.6);u++)for(let h of[0,Z/2])d.at(0,0,0,h,p=>p.arch(0,1.4+u*3.6,c+.01,.9,1.4,e))}),r=(o,a,c,l,f,d)=>n.at(o,0,a,0,u=>{let h=f*3.6+.6;u.box(c,h,l,0,.15,0,t).box(c+.3,1,l+.3,0,.15,0,"#c9c0ac").box(c+.9,.5,l+.9,0,h,0,e).hip(c+.9,l+.9,d,c*.5,0,h+.5,0,i),u.sides(c,l,(p,x,g)=>{let m=Math.floor(g/2.9);for(let y=0;y<m;y++)for(let _=0;_<f;_++)p.arch((y-(m-1)/2)*2.9,1.4+_*3.6,x+.02,1.2,1.5,e);for(let y=1;y<m;y+=2)p.box(1.7,2.6,2,(y-(m-1)/2)*2.9,h+.5,x-.9,t).cone(1.5,2.6,(y-(m-1)/2)*2.9,h+3.1,x-.9,i,4).arch((y-(m-1)/2)*2.9,h+.9,x+.12,.8,1,e)},"senw")});r(0,-8,32,11,5,8),r(0,-4.5,11,13,6,9),s(-16.5,-2.5,3,24,9),s(16.5,-2.5,3,24,9),s(-5.7,2.2,1.7,26,7),s(5.7,2.2,1.7,26,7),s(16.5,-13,2.4,28,8),s(-16.5,-13,2.4,28,8),s(0,-11,3,37,11),n.arch(0,.8,2.06,2.6,3,"#7a5230").box(8,.5,3.4,0,.15,3.6,e).box(7,.25,1,0,.15,5.7,"#e2d6bd").brand("SWAN HOUSE",5,.7,"#2a3c58","#f3d58c",0,5.7,2.2);for(let o of[-3.4,3.4])n.lamp(.28,o,3.4,2.7);n.flag(0,48,-11,"#2c5d8f",4);for(let o of[-1,1]){n.box(10,.3,6,o*15,.15,10.8,"#efe6d3").box(9.2,.05,5.2,o*15,.43,10.8,"#4fb9d3"),n.hedge(11,.6,o*15,15,.15).hedge(11,.6,o*15,6.9,.15),n.cypress(o*8.8,7,.9,.15).cypress(o*8.8,14.5,.9,.15).cypress(o*20.2,3,1,.15);for(let a=0;a<5;a++)n.bush(o*(4.5+a*.75),6.8,.4,.15,"#a86bc8")}n.cyl(1.4,1.6,.5,0,.2,11,e,18).ball(1,0,1.6,11,"#e4586a",1)}function Wg(n){Ce(n,"#e4e6e4");let t=23,e=3,i=t*e+8,s="#f4f7f7";n.box(38,7,18,0,.15,-5,"#2d4a5c");for(let o=0;o<12;o++)n.pane(-17.2+o*3.13,3.6,4.06,2.8,5.8);n.box(40,.7,20,0,7.1,-5,s).box(38.6,.1,18.6,0,7.8,-5,"#8cc66b").glow(40.1,.14,.1,0,7.05,5.02);for(let o of[-1,1])n.at(o*11.5,0,-5,0,a=>{a.box(12,i-7,12,0,7.8,0,"#4b7c98"),a.sides(12,12,(c,l,f)=>{for(let d=0;d<t;d++){let u=7.9+d*e,h=Math.sin(d*.55+(o>0?1.6:0))*.8;c.box(f+1.2,.28,1.5+h,0,u,l+.1,s);for(let p=0;p<5;p++)c.pane((p-2)*f/5,u+1.65,l+.05,f/5-.16,2.5)}});for(let[c,l]of[[-6,6],[6,6],[6,-6]])a.box(.6,i-7,.6,c,7.8,l,s)});n.at(0,i+.8,-5,0,o=>{o.box(41,2.2,13.5,0,0,0,s).box(41.6,.3,14.1,0,2.2,0,"#c89a62").glow(41.2,.16,13.7,0,-.12,0).box(24,.5,4,-3,2.5,3.8,"#f3ead6").box(23,.06,3.2,-3,2.96,4,"#35bcd8").box(8,3.2,6,14,2.5,-2.4,"#2d4a5c").box(10,.4,8,14,5.7,-2,s).pane(14,4.1,.64,7,2.6),o.sides(41,13.5,(a,c,l)=>a.box(l,.9,.06,0,2.5,c-.1,"#a9d9e0"),"se");for(let a=0;a<6;a++)o.palm(-18+a*4.6,-2.8,.6,2.5);for(let a=0;a<7;a++)o.lounger(-13+a*3.2,.6,2.5);for(let a of[-11.4,-5,1.4])o.parasol(a,.2,"#2d4a5c",2.5)});for(let o of[27,47])n.box(12,3,5,0,o,-5,"#9cc7d8").box(12,.3,5.6,0,o-.3,-5,s).box(12,.3,5.6,0,o+3,-5,s).pane(0,o+1.5,-2.46,11.6,2.5);n.at(17.6,0,0,Z/2,o=>0),n.brand("QUILL",7,2.4,"#1c3140","#ffffff",11.5,i-2.2,2.5),n.slab([[-9,0],[9,0],[7,.5],[-7,.5]],8,0,4.4,9,s).glow(13,.08,6,0,4.32,9).cyl(.3,.3,4.3,-6,.15,11.5,s).cyl(.3,.3,4.3,6,.15,11.5,s);for(let o of[-1,1]){n.box(10,.3,5,o*14.5,.15,11,"#c5ccca").box(9.6,.05,4.6,o*14.5,.43,11,"#4fb4cc");for(let a=0;a<4;a++)n.cyl(.07,.12,1.4,o*(11.5+a*2),.45,11,"#d6f2f7",6);for(let a of[10.5,14.5,18.5])n.tree(o*a,14.9,.65,.15)}}function Xg(n){Ce(n,"#dfe2df");let t="#ffffff",e="#b27a45";n.box(24,5,15,0,.15,-5,"#33424b");for(let s=0;s<8;s++)n.pane(-10.4+s*2.97,2.7,2.56,2.7,4.2);n.at(0,0,-5,Z/2,s=>{for(let r=0;r<5;r++)s.pane(-5.8+r*2.9,2.7,12.05,2.6,4.2)}),[[-2,-5,32,17,2],[3,-6.5,27,15,3],[-4,-5,25,16,2],[2,-6.5,26,14,3],[-2,-6,19,13,2]].reduce((s,[r,o,a,c,l],f)=>{let d=l*3.4+.9;return n.at(r,0,o,0,u=>{u.box(a,.5,c,0,s,0,t).box(a,.5,c,0,s+d-.5,0,t).box(.5,d,c,-a/2+.25,s,0,t).box(.5,d,c,a/2-.25,s,0,t).box(a-1,d-1,c-2.6,0,s+.5,0,f%2?e:"#d9dedd").glow(a-1,.1,.1,0,s+d-.62,c/2-.3);for(let h=0;h<l;h++){let p=Math.floor((a-1.4)/3.3),x=s+.5+h*3.4;h&&u.box(a-1,.25,c-.4,0,x,0,t);for(let[g,m]of[[0,1],[Z,1]])u.at(0,0,0,g,y=>{for(let _=0;_<p;_++){let b=(_-(p-1)/2)*3.3;y.pane(b,x+1.6,c/2-1.24,2.7,2.6).box(.12,3,1.1,b+1.65,x,c/2-.7,e)}y.box(a-1,.8,.05,0,x+.25,c/2-.15,"#a9d9e0")});u.sides(a,c,(g,m,y)=>{for(let _ of[-y/4,y/4])g.box(3.2,2.2,.1,_,x+.6,m,e).pane(_,x+1.7,m+.07,2.9,1.9)},"ew")}for(let h=0;h<7;h++)u.bush(-a/2+1.4+h*.8,c/2-1.1,.5,s+d,Se(["#ffffff","#f0b429",""])).bush(a/2-1.2,c/2-1.6-h*.9,.5,s+d);f<4&&u.tree(a/2-1.8,c/2-2,.5,s+d)}),s+d},5.1);let i=5.1+12*3.4+4.5;n.box(8,3,7,-2,i,-7.5,"#33424b").box(11,.35,9,-2,i+3,-7,e).water(6,3,0,i,-2.4).brand("JUNIPER",5.4,1.7,"#33424b","#ffffff",-2,i+1.55,-3.95),n.box(9,.4,6,0,4,5.6,e).glow(8,.06,5,0,3.94,5.6).box(.3,3.9,.3,-4,.15,8,t).box(.3,3.9,.3,4,.15,8,t);for(let s=0;s<4;s++)n.box(6,.06,1.2,0,.15,9.5+s*1.6,"#ffffff");n.box(12,.3,4.6,-13,.15,11,"#b9c2c0").box(11.4,.05,4,-13,.43,11,"#4fb4cc").hedge(12,1,13,9,.15).hedge(12,1,13,11.2,.15).hedge(12,1,13,13.4,.15);for(let s of[-19,-7,6.6,19.6])n.tree(s,14.3,.8,.15);n.ball(1.1,-13,1.4,11,"#cfd6d8",2).ball(.7,-12.4,2.8,11,"#cfd6d8",2)}function Yg(n){Ce(n,"#cfc8bb");let t="#e6d6b4",e="#fff6e0",i="#e0a83a",s="#23414a";n.box(38,1.2,25,0,.15,-3,s).box(37,10.5,24,0,.15,-3,t).box(37.8,.6,24.8,0,10.6,-3,i).box(37,.12,24,0,11.2,-3,"#a89d86");for(let o=0;o<7;o++)for(let a of[-1,1])n.box(1.7,.7,1.2,a*16.2,11.3,-12+o*3.2,"#4f9a4a");for(let o=0;o<9;o++)n.box(2.2,.7,1.1,-13+o*3.25,11.3,7.6,o%2?"#5fae52":"#4f9a4a");n.at(0,0,-3,0,o=>o.sides(37,24,(a,c,l)=>{let f=Math.floor(l/4);for(let d=0;d<f;d++){let u=(d-(f-1)/2)*4;a.pane(u,3.7,c+.07,2.6,4.4).box(2.9,.3,.3,u,6,c+.1,i).box(.16,4.4,.16,u,1.5,c+.05,i).pane(u,8.6,c+.07,2,2.2),a.box(.6,10.6,.5,u+2,.15,c+.1,e)}}));let r=(o,a,c,l)=>n.at(0,0,-4,0,f=>{let d=l*3.2+1.4;return f.box(o,d,a,0,c,0,t),f.sides(o,a,(u,h,p)=>{let x=Math.floor((p-1)/2.7),g=(p-1)/x;for(let m=0;m<=x;m++){let y=-p/2+.5+m*g;if(u.box(.55,d+1+(m%2?0:.7),.55,y,c,h+.15,e),m<x)for(let _=0;_<l;_++)u.box(g-.5,.9,.12,y+g/2,c+.3+_*3.2,h+.03,s).lite(y+g/2,c+1.4+_*3.2,h+.03,1.25,1.75,i)}u.glow(p-1,.14,.14,0,c+.1,h+.6)}),f.box(o+.3,.45,a+.3,0,c+d,0,i).box(o-.3,.1,a-.3,0,c+d+.45,0,"#a89d86"),d});r(28,18,11.2,9),r(21,14,41.4,7),r(14,10.5,65.2,4),n.at(0,79.9,-4,0,o=>{for(let a=0;a<5;a++){let c=11-a*2,l=8.6-a*1.5;(a%2?o.box(c,2.4,l,0,a*2.4,0,s):o.glow(c,2.4,l,0,a*2.4,0)).box(c+.4,.25,l+.4,0,a*2.4+2.2,0,i).glow(c+.5,.16,l+.5,0,a*2.4+2.05,0),o.sides(c,l,(f,d,u)=>{for(let h=0;h<3&&u>2;h++)f.add(new Rn(.4,1.7,3),(h-1)*u/3.4,a*2.4+1.2,d+.02,i)})}o.cyl(.5,1.1,5,0,12,0,i,10).cyl(.12,.4,9,0,17,0,"#f3ead6",8).ball(.45,0,17.4,0,i,1).lamp(.35,0,26.2,0)});for(let[o,a,c]of[[42.8,11.6,5.8],[66.6,8.4,3.6]])for(let l of[-1,1])n.at(l*a,o-.6,c-2,0,f=>f.box(1.4,2.6,1.4,0,0,0,e).cone(.95,1.8,0,2.6,0,i,4));n.box(15,1.7,6,0,5.6,11.4,s).box(15.3,.3,6.3,0,5.4,11.4,i).box(15.3,.3,6.3,0,7.2,11.4,i).glow(14,.08,5,0,5.34,11.4);for(let o=0;o<17;o++)n.lamp(.15,-7.2+o*.9,5.8,14.55).lamp(.15,-7.2+o*.9,7.1,14.55);n.brand("THE ELLERY",12,1.1,s,"#ffdf95",0,6.45,14.47);for(let o=-3;o<=3;o++)n.box(.5,4.6-Math.abs(o)*.9,.4,o*.9,7.5,11,i);n.brand("ELLERY",2.3,15,"#8c2f3c","#ffdf95",20.1,20.4,7.2,.5).box(2.7,15.6,.4,20.1,12.6,6.95,i).box(1.6,.4,.4,18.7,14,6.9,s).box(1.6,.4,.4,18.7,26,6.9,s),n.box(4.4,.05,6.6,0,.16,12.6,"#8c2f3c");for(let o of[-17,-12,12,17])n.box(1.5,.8,1.5,o,.15,13,s).ball(.95,o,1.8,13,"#3f8a4d",2);n.at(-9,.15,14.6,0,o=>je(o,"#1c2328"));for(let o of[-5.5,5.5])n.flag(o,7.5,13.6,"#8c2f3c",3.4)}function kg(n){Ce(n,"#cfc8bb");let t="#9c4a38",e="#f3e6cd",i="#26343c",s=9,r=6+s*3.2,o=(l,f)=>{};n.box(28,r,20,-5,.15,-5,t).box(8,r,13,13,.15,-8.5,t).cyl(7,7,r,9,.15,-2,t,28),n.box(28.4,5.4,20.4,-5,.15,-5,e).box(8.2,5.4,13.2,13.1,.15,-8.5,e).cyl(7.2,7.2,5.4,9,.15,-2,e,28);let a=(l,f,d,u,h)=>n.at(l,0,f,d,p=>{for(let x=0;x<u;x++){let g=(x-(u-1)/2)*h;for(let m=0;m<s;m++)p.win(g,6.9+m*3.2,.03,1.4,1.9,{frame:e}),m%3===1&&p.box(2.3,.16,1.1,g,6.6+m*3.2,.5,"#2c363d").rail(2.2,g,6.7+m*3.2,1,"#2c363d")}});a(-6.5,5,0,7,3.4),a(17,-9.4,Z/2,4,3),a(-5,-15,Z,7,3.6),a(-19,-5,-Z/2,5,3.6),n.at(9,0,-2,0,l=>{for(let f of[.3,.79,1.27])l.at(0,0,0,f,d=>{for(let u=0;u<s;u++)d.win(0,6.9+u*3.2,7,1.7,1.9,{frame:e})})});let c=(l,f,d,u)=>n.box(28+d*2,f,20+d*2,-5,l,-5,u).box(8+d*2,f,13+d*2,13,l,-8.5,u).cyl(7+d,7+d,f,9,l,-2,u,28);c(5.6,.5,.5,e),c(r-3.5,.35,.35,e),c(r,.9,.9,e),c(r+.9,.5,.6,"#7d828a"),n.store(6,-14.5,.15,5.3,"#8c2f3c","#f3d58c",2.6).store(6,-7.4,.15,5.3,"#8c2f3c","#f3d58c",2.6).store(5,-.4,.15,5.3,"#8c2f3c","#f3d58c",2.6),n.at(17.2,0,-9,Z/2,l=>l.store(8,0,.15,.1,"#8c2f3c","#f3d58c",2.6)),n.at(9,0,-2,Z/4,l=>{l.arch(0,.3,7.24,2.6,2.5,"#d9a441").box(6,.5,4,0,4.6,8.6,i).box(6.2,.15,4.2,0,5.1,8.6,"#d9a441").glow(5,.06,3,0,4.55,8.6);for(let f=0;f<8;f++)l.lamp(.13,-2.6+f*.75,4.8,10.7);l.box(3,.05,5,0,.16,9.4,"#8c2f3c"),l.box(2.8,17.4,.5,0,11,7.9,i).brand("MARLOW",2.4,16.8,i,"#ffcf70",0,19.7,8.18);for(let f=0;f<14;f++)l.lamp(.13,-1.35,11.4+f*1.26,8.2).lamp(.13,1.35,11.4+f*1.26,8.2)}),n.at(-7,r+1.3,1.5,0,l=>{for(let f of[-7,-2.4,2.4,7])l.box(.2,3,.2,f,0,0,i).slab([[0,0],[.15,0],[2,3],[1.85,3]],.12,0,0,0,i).spin(f,0,-1);l.box(16,.2,.2,0,2.8,0,i).brand("THE MARLOW",16,3,"#8c2f3c","#ffdf95",0,4.6,.15,.3)}),n.cyl(2.2,2.2,3.6,-14,r+3.2,-9,"#a98560",16).cone(2.5,1.7,-14,r+6.8,-9,"#6f5a44").ac(0,r+1.4,-9).ac(-4,r+1.4,-10).box(6,3,4,12,r+1.4,-12,"#b7a68a");for(let l of[-1.4,1.4])for(let f of[-1.4,1.4])n.box(.25,2,.25,-14+l,r+1.3,-9+f,"#6f4428");for(let l of[-17,-11,-4])n.box(2,.12,2,l,.15,12.5,"#8a6a48").tree(l,12.5,.9,.2);n.table(-14,9,.15,"#8c2f3c").table(-9,9.2,.15,"#8c2f3c").parasol(-14,9,"#8c2f3c",.15),n.box(2,.12,2,18.5,.15,5,"#8a6a48").tree(18.5,5,.8,.2),n.at(6,.15,13.6,0,l=>{je(l,"#f0b51f"),l.box(.35,.25,.9,-.2,1.62,0,"#ffffff")})}function Zg(n){Ce(n,"#eadcc0");let t="#f2c99a",e="#fff4e0",i="#c05f38",s=(r,o,a,c,l)=>n.at(r,0,o,0,f=>{let d=5+(l-1)*3.5;f.box(a,d,c,0,.15,0,t).box(a+.3,.4,c+.3,0,4.9,0,e).box(a+1.8,.3,c+1.8,0,d,0,e).hip(a+2,c+2,2.6,Math.abs(a-c)*.8+1,0,d+.3,0,i),f.sides(a,c,(u,h,p)=>{let x=Math.max(1,Math.floor(p/3.2));for(let g=0;g<x;g++){let m=(g-(x-1)/2)*3.2;u.arch(m,.5,h+.02,1.9,2.4,e);for(let y=1;y<l;y++)u.arch(m,2.4+y*3.5,h+.02,1.1,1.4,e).box(.45,1.8,.12,m-.95,2.4+y*3.5,h+.05,Yt).box(.45,1.8,.12,m+.95,2.4+y*3.5,h+.05,Yt),y===1&&u.box(2.2,.16,.9,m,5.6,h+.45,e).rail(2.1,m,5.75,h+.85,"#5c4632")}})});s(0,-10,38,9,5),s(-15.5,1.5,8,15,4),s(15.5,1.5,8,15,4),n.at(-9,0,-9,0,r=>{r.box(6,31,6,0,.15,0,t).box(6.8,.5,6.8,0,23,0,e).box(7,.6,7,0,30.6,0,e).hip(7.6,7.61,3.4,.2,0,31.2,0,i).finial(0,34.4,0,1.3),r.sides(6,6,(o,a)=>{for(let c of[-1.4,1.4])o.arch(c,24.4,a+.02,1.5,3,e);o.cyl(.01,.01,.01,0,20,a,e).add(new Pe(1.3,1.3,.16,20).rotateX(Z/2),0,20.2,a+.05,e).box(.12,.9,.1,0,20.2,a+.16,"#3a2a22").box(.7,.12,.1,.3,20.15,a+.16,"#3a2a22")}),r.lamp(.5,0,28,0)}),n.at(6,0,-8,0,r=>{r.box(9,21.6,9,0,.15,0,t).box(9.8,.6,9.8,0,21.4,0,e).cyl(3.9,4.1,2,0,22,0,e,20).dome(4,0,24,0,"#2f8f96").finial(0,27.8,0,1.6);for(let o of[-2.6,0,2.6])r.arch(o,16.6,4.52,1.5,2.6,e)}),n.box(22,.4,3.4,0,5.2,-3.4,e).hip(23,4.4,1.2,18,0,5.6,-3.4,i);for(let r=0;r<7;r++)n.cyl(.28,.34,4.8,-10.5+r*3.5,.15,-1.9,e,10);n.brand("SANDPIPER",8,1,Yt,"#fff3cf",0,5.55,-.95,.1),n.water(10,6.4,0,.15,4.6).cyl(1.3,1.5,.5,0,.5,4.6,e,16).cyl(.2,.3,1.3,0,.9,4.6,e).cyl(.8,.2,.3,0,2.1,4.6,e,14).finial(0,2.4,4.6,.8);for(let r of[-1,1]){for(let o of[2,5,8])n.at(r*7.9,0,o,-r*Z/2,a=>a.lounger(0,0,.15));n.cypress(r*9.8,10.8,1.1,.15).cypress(r*19.4,11.8,1.2,.15).cypress(r*14.6,12.4,1,.15).palm(r*6,11.8,.9,.15);for(let o=0;o<5;o++)n.bush(r*(11+o*.9),11.5,.5,.15,Se(["#d6458b","#f0b429"]));n.box(1.4,2.6,1.4,r*3.4,.15,14.6,t).box(1.8,.3,1.8,r*3.4,2.75,14.6,e).lamp(.35,r*3.4,3.4,14.6).box(16.5,1.2,.5,r*12.4,.15,14.9,t).box(16.5,.2,.8,r*12.4,1.35,14.9,e)}}function Jg(n){Ce(n,"#93b56a");let t="#8a5630",e="#5e3a22",i="#9a968c",s="#3d5a4c";n.box(12,.06,14,0,.15,9,"#c9bda4");let r=(c,l,f,d,u)=>n.at(d,0,u,0,h=>{h.box(c,3.8,l,0,.15,0,i).box(c-.3,f-3.8,l-.3,0,3.95,0,t),h.sides(c,l,(p,x,g)=>{for(let m=4.4;m<f;m+=.8)p.box(g,.16,.14,0,m,x-.06,e);for(let m=0;m<g*1.1;m++)p.ball(.42+pe()*.25,-g/2+pe()*g,.4+pe()*3,x-.12,Se(["#8b877d","#aaa69b","#7f7b72"]),0)},"se")}),o=c=>{let l=c*12.5;r(16,11,13.6,l,-6),n.at(l,0,-6,0,f=>{f.at(0,0,0,Z/2,d=>d.slab([[-7.2,0],[7.2,0],[0,6.6]],18.4,0,13.4,0,s)).at(0,0,0,Z/2,d=>d.slab([[-5.4,0],[5.4,0],[0,4.9]],16.2,0,13.4,c*.01,t));for(let d=0;d<4;d++)for(let u of[-5.4,-1.8,1.8,5.4])f.win(u,1.2+d*3.3,5.53,1.6,1.8,{frame:a,bar:1});for(let d=1;d<4;d++)f.box(15,.25,1.8,0,.4+d*3.3,6.3,e).rail(15,0,.65+d*3.3,7.1,a);for(let d of[-7.4,-3.6,0,3.6,7.4])f.cyl(.2,.24,13.4,d,.15,7.1,e,8);f.at(0,0,0,c*Z/2,d=>{for(let u=0;u<4;u++)for(let h of[-3,0,3])d.win(h,1.2+u*3.3,8.03,1.4,1.7,{frame:a});d.win(0,14.6,8.2,1.8,1.8,{frame:a})});for(let d of[-4.6,0,4.6])f.box(2.2,2.4,3.4,d,14.6,3.6,t).gable(3,4.4,1.5,d,17,3.6,s).win(d,15,5.32,1.3,1.5,{frame:a})})},a="#f0dcb4";o(-1),o(1),r(13,16,14,0,-4.5),n.at(0,0,-4.5,0,c=>{c.slab([[-9.4,0],[9.4,0],[0,13.6]],16.8,0,11.4,-.1,s).slab([[-7.6,0],[7.6,0],[0,11]],16.2,0,11.4,0,t);for(let l of[-4.2,-1.4,1.4,4.2]){c.pane(l,7.6,8.17,2.5,6.6);let f=9.6-Math.abs(l)*1.45;c.pane(l,11.4+f/2-.2,8.17,2.5,f-.6)}for(let l of[-5.6,-2.8,0,2.8,5.6])c.box(.4,7.4+(Math.abs(l)>5?3:11-Math.abs(l)*1.45),.4,l,4,8.25,e);c.box(12,.5,.5,0,11,8.3,e).at(0,0,8.6,0,l=>{l.slab([[-9.7,-.2],[-9.1,-.2],[0,13],[0,13.9]],.5,0,11.4,0,e).slab([[9.7,-.2],[9.1,-.2],[0,13],[0,13.9]].reverse(),.5,0,11.4,0,e).box(9,.5,.4,0,18,0,e).box(.5,6,.4,0,18,0,e)})});for(let[c,l,f]of[[-6.6,-11,27],[6.6,-11,27],[-19,-9,21],[19,-9,21]])n.box(2.8,f,2.2,c,.15,l,i).box(3.2,.5,2.6,c,f,l,"#7f7b72").cyl(.4,.5,.8,c,f+.5,l,e,8);n.slab([[-6,0],[6,0],[0,2.2]],6,0,4.4,7.6,s).slab([[-5,0],[5,0],[0,1.8]],5.8,0,4.4,7.85,t).box(11,.5,6,0,4,7.6,e);for(let c of[-5.2,5.2])n.box(1.3,2,1.3,c,.15,10,i).cyl(.35,.4,2,c,2.1,10,e,8).lamp(.3,c*.72,3.6,10);n.brand("NORTHLIGHT",8.4,1.1,e,"#ffdf95",0,4.35,10.85).door(-.6,.2,3.6,"#2f5d46").door(.6,.2,3.6,"#2f5d46");for(let[c,l,f]of[[-19.4,6,1.4],[-16,12,1.2],[19.2,5,1.5],[17,13,1.2],[-11.8,14,.8],[12,4.4,.8],[-19.6,13.4,.9]])n.pine(c,l,f,.15);n.cyl(1.4,1.6,.7,11,.15,10.5,i,12).lamp(.55,11,1.1,10.5);for(let c=0;c<5;c++){let l=c*1.257;n.at(11+3*Math.cos(l),.15,10.5+3*Math.sin(l),-l-Z/2,f=>f.box(1.2,.4,1,0,0,0,t).box(1.2,.9,.25,0,0,.5,t))}n.cyl(2,2.1,.8,-10,.15,8,t,16).cyl(1.7,1.7,.06,-10,.92,8,"#7ddbe8",16)}var Si="#8a5630",Be="#5e3a22",ps="#9a968c",Kr="#3d5a4c",vi="#f0dcb4";function Gi(n,t,e,i,s,r,o={}){let a=1+r*3.2,c=o.rh??i*.42,l=o.eave??1.6,f=Math.max(1,Math.floor((i-1)/3.1));return n.at(t,0,e,o.ry??0,d=>{d.box(i+.3,3.9,s+.3,0,.15,0,ps).box(i,a-3.9,s,0,4.05,0,Si).gable(i,s,c,0,a+.15,0,Si).slab([[-i/2-l,-l*c/i*2+.1],[0,c+.1],[i/2+l,-l*c/i*2+.1],[i/2+l,-l*c/i*2+.9],[0,c+1],[-i/2-l,-l*c/i*2+.9]],s+3.4,0,a+.15,0,Kr);for(let u of[s/2+1.75,-s/2-1.75])d.slab([[-i/2-l,-l*c/i*2-.1],[0,c-.1],[i/2+l,-l*c/i*2-.1],[i/2+l,-l*c/i*2+.5],[0,c+.6],[-i/2-l,-l*c/i*2+.5]],.3,0,a+.15,u,Be);for(let[u,h,p]of[[0,i,s],[Z/2,s,i]])d.at(0,0,0,u,x=>{for(let g=4.6;g<a;g+=1.6)x.box(h,.16,.14,0,g,p/2+.04,Be)});for(let u=0;u<r;u++){for(let h=0;h<f;h++)(u||!o.open)&&d.win((h-(f-1)/2)*3.1,1.3+u*3.2,s/2+(u?.03:.18),1.5,1.7,{frame:vi});if(u&&o.deck!==0){d.box(i-.6,.22,1.7,0,.4+u*3.2,s/2+.85,Be).rail(i-.8,0,.62+u*3.2,s/2+1.6,vi);for(let h=0;h<f;h++)(h+u)%2&&d.box(1.8,.4,.35,(h-(f-1)/2)*3.1,1.2+u*3.2,s/2+1.75,"#c8402c")}d.at(0,0,0,Z/2,h=>{let p=Math.max(1,Math.floor((s-1)/3.2));for(let x=0;x<p;x++)h.win((x-(p-1)/2)*3.2,1.3+u*3.2,i/2+(u?.03:.18),1.4,1.6,{frame:vi})})}c>4&&d.win(0,a+c*.24,s/2+.03,1.7,1.8,{frame:vi})}),n}var Ea=(n,t,e,i)=>n.box(2.2,i,1.8,t,.15,e,ps).box(2.6,.4,2.2,t,i,e,"#7f7b72").cyl(.32,.4,.7,t,i+.4,e,Be,8),mf=(n,t,e,i=6)=>{n.box(i*.55+.6,.12,.12,t,1.05,e,Be);for(let s=0;s<i;s++)n.box(.16,2.1,.06,t+(s-(i-1)/2)*.55,.2,e+.1,["#d63d2a","#2c5d8f","#e9a820","#1d8f94"][s%4]);return n};function $g(n){Ce(n,"#93b56a"),n.box(41,.06,8.5,0,.15,11.2,xs).box(5,.07,4.6,-10,.15,5,"#c9bda4"),Gi(n,9.5,-6.5,12,20,2,{ry:Z/2,rh:4.6}),Gi(n,-10,-5.5,15,16,3,{rh:7}),Ea(n,-15.2,-9,18.4),Ea(n,16.4,-9.6,13),n.at(9.5,0,-.5,0,t=>{for(let e=0;e<5;e++){let i=-8+e*4;t.door(i-.9,.3,.2,"#2f5d46").win(i+.9,1.3,.2,1.4,1.6,{frame:vi}).win(i,4.5,.03,1.6,1.6,{frame:vi})}t.box(19.4,.22,1.7,0,3.6,.9,Be).rail(19,0,3.8,1.65,vi);for(let e=0;e<6;e++)t.cyl(.14,.16,3.5,-9.4+e*3.76,.15,1.6,Be,8)}),n.box(6,.4,3.4,-10,3.3,4.2,Be).door(-10.6,.25,2.72,"#2f5d46").door(-9.4,.25,2.72,"#2f5d46");for(let t of[-12.7,-7.3])n.cyl(.2,.22,3.2,t,.15,5.6,Be,8).lamp(.22,t,2.9,5.9);n.brand("SNOWDROP",7,1,Be,"#ffdf95",-10,4.1,5.95);for(let t=0;t<7;t++)n.box(.12,.03,4,-2+t*3.3,.2,9.4,"#ffffff");n.at(1.4,.2,9.6,Z/2,t=>je(t,"#2c5d8f")).at(11.2,.2,9.6,Z/2,t=>je(t,tt)),mf(n,-16.6,4.2,5);for(let[t,e,i]of[[-19,8,1.2],[-18.8,13.4,1],[19.6,3.4,1.2],[-13.6,14.4,.7]])n.pine(t,e,i,.15)}function qg(n){Ce(n,"#93b56a"),n.box(15,.06,13,0,.15,9.4,"#c9bda4"),Gi(n,-13,-7,13,15,8,{rh:8,eave:1.3}),Gi(n,13,-7,13,15,8,{rh:8,eave:1.3}),Gi(n,0,-9,15,13,11,{rh:12,eave:1.8}),n.at(0,0,0,0,t=>{t.box(14,9.5,9,0,.15,-1.2,ps).gable(14,9,8.6,0,9.5+.15,-1.2,Si).slab([[-14/2-1.8,-2.2],[0,8.7],[14/2+1.8,-2.2],[14/2+1.8,-1.3],[0,9.7],[-14/2-1.8,-1.3]],12,0,9.5+.15,-.4,Kr);for(let r of[-4.8,-1.6,1.6,4.8]){let o=7.4-Math.abs(r)*1.25;t.pane(r,7,3.4,2.8,4.6).pane(r,9.5+.3+o/2,3.4,2.8,o)}for(let r of[-6.6,-3.2,0,3.2,6.6])t.box(.45,9.5+7.6-Math.abs(r)*1.2,.5,r,.15,3.4+.1,Be);t.box(14,.5,.6,0,9.5,3.4+.1,Be).box(14,.4,.5,0,4.4,3.4+.1,Be).slab([[-14/2-1.9,-2.5],[0,8.4],[14/2+1.9,-2.5],[14/2+1.9,-1.7],[0,9.3],[-14/2-1.9,-1.7]],.4,0,9.5+.15,5.6,Be)}),n.at(17.4,0,1.6,0,t=>{t.cyl(3.4,3.7,33,0,.15,0,ps,18).cyl(3.9,3.9,3.4,0,31,0,Si,18).cyl(4.2,4.2,.3,0,31,0,Be,18).cone(5.2,8.6,0,34.4,0,Kr,18).finial(0,42.8,0,1.4);for(let e of[0,Z/4,Z/2])t.at(0,0,0,e,i=>{for(let s=0;s<8;s++)i.win(0,2.4+s*3.5,3.62-s*.035,1.2,1.7,{frame:vi});i.pane(0,32.7,3.96,2.2,2.2)})});for(let[t,e,i]of[[-18.4,-10,33],[-5.6,-13.4,47],[5.6,-13.4,47]])Ea(n,t,e,i);n.box(10,.5,5,0,4.5,6.4,Be).slab([[-6.4,-.3],[0,2.6],[6.4,-.3],[6.4,.3],[0,3.2],[-6.4,.3]],5.4,0,5.1,6.5,Kr);for(let t of[-4.7,4.7])n.box(1.4,2.2,1.4,t,.15,8.4,ps).cyl(.36,.42,2.3,t,2.3,8.4,Be,10).lamp(.32,t*.7,4,8.6);n.brand("NORTHLIGHT",9,1.2,Be,"#ffdf95",0,4.7,9.1).door(-.65,.2,3.7,"#2f5d46").door(.65,.2,3.7,"#2f5d46"),n.water(8.5,4.4,-13.4,.15,7.4).cyl(1.7,1.9,.8,-6.4-1.5,.15,12.6,Si,16).cyl(1.4,1.4,.06,-7.9,.92,12.6,"#7ddbe8",16);for(let t=0;t<3;t++)n.lounger(-16+t*2.6,11.6,.15);mf(n,8.6,9.6,8),n.cyl(1.3,1.5,.7,12.6,.15,11.6,ps,12).lamp(.5,12.6,1.1,11.6);for(let[t,e,i]of[[-19.6,13,1.5],[-19.4,4.4,1.1],[19.4,9.4,1.5],[17.4,14,1.1],[-11.6,14.4,.8]])n.pine(t,e,i,.15)}function Kg(n){ve(n,34,30,"#93b56a"),Gi(n,-1,-4,15,14,3,{rh:7.4,eave:2.2}),Gi(n,10.4,-5.4,9,10,1,{rh:3.6,deck:0}),Ea(n,5.4,-7,18.4),n.box(5,.06,8,-1,.15,9.6,"#c9bda4").door(-1,.25,3.3,"#2f5d46").box(13,.4,7,-1,.15,7,"#b48a5e").cyl(1.6,1.8,.9,-5.4,.5,7.6,Si,16).cyl(1.3,1.3,.06,-5.4,1.36,7.6,"#7ddbe8",16),mf(n,3.6,9,4);for(let[t,e,i]of[[-14,6,1.3],[-13,-9,1.6],[15,7,1.1],[13.6,11.6,.8]])n.pine(t,e,i,.15)}function jg(n){ve(n,26,26,ti),Gi(n,0,-4,15,14,2,{rh:6.4,deck:0}),n.at(0,0,4.6,0,t=>{t.box(5.6,19,5.6,0,.15,0,"#efe6d3").box(6,1,6,0,.15,0,ps).box(6.2,.4,6.2,0,13,0,Be).box(6.2,.4,6.2,0,19,0,Be).taper(8,8,9.6,.2,.2,0,19.4,0,Kr).finial(0,28.6,0,1.5),t.sides(5.6,5.6,(e,i)=>e.add(new Pe(1.9,1.9,.16,24).rotateX(Z/2),0,16.2,i+.06,Be).add(new Pe(1.6,1.6,.16,24).rotateX(Z/2),0,16.2,i+.12,"#fffaf0").box(.16,1.2,.1,0,16.2,i+.22,"#2c363d").box(.85,.16,.1,.38,16.12,i+.22,"#2c363d").win(0,8.6,i+.03,1.2,2.4,{frame:vi}),"se"),t.arch(0,.3,2.83,2,2.4,"#2f5d46")})}function Qg(n){Ce(n,Qn);let t="#d8cbb0",e="#f7efdd",i="#57616b",s="#e6dcc4";n.box(12,.06,17,3,.15,7.4,s).cyl(6.5,6.5,.06,3,.15,7,s,26);let r=(o,a,c,l,f,d,u=0)=>n.at(o,0,a,u,h=>{h.box(c,f,l,0,.15,0,t).box(c+.2,.9,l+.2,0,.15,0,"#b8ab8e").gable(c+.02,l+.02,d,0,f+.14,0,t),h.slab([[-c/2-.9,-.8],[-c/2-.5,-1],[0,d-.1],[c/2+.5,-1],[c/2+.9,-.8],[0,d+.5]],l+1.2,0,f+.3,0,i),h.sides(c,l,(p,x,g,m)=>{let y=Math.floor(g/3);for(let _=0;_<y;_++)for(let b=0;b<Math.floor(f/3.1);b++)p.win((_-(y-1)/2)*3,1.2+b*3.1,x+.02,1.5,1.4,{frame:e});"sn".includes(m)&&p.arch(0,f+.8,x+.02,1.1,1,e)})});r(-2,-8,11,24,6.4,5,Z/2),r(-13,1,9,15,6.4,4.4),r(14.5,-5,8,11,6.4,4),r(3,-1.6,6,4.4,6.4,3.4),n.arch(3,.3,.68,2,2.2,"#2f5d46").lamp(.24,1.2,3,.9).lamp(.24,4.8,3,.9);for(let[o,a]of[[-13,-9],[-4,-10],[6,-10],[16.5,-8]])n.box(1.7,6,1.4,o,8,a,"#b8ab8e").cyl(.25,.3,.8,o,14,a,"#c98a5e",8);for(let o=0;o<34;o++)n.ball(.25+pe()*.25,.2+pe()*.9+o%2*4.9,1+pe()*4.6,.8,o%3?"#4f9a4a":"#e4586a",0);n.box(17,1.3,.7,-12.4,.15,14.6,t).box(9,1.3,.7,16.4,.15,14.6,t).box(17,.2,1,-12.4,1.45,14.6,e).box(9,.2,1,16.4,1.45,14.6,e);for(let o of[-3.4,11.4])n.box(1.4,2.8,1.4,o,.15,14.6,t).box(1.8,.3,1.8,o,2.95,14.6,e).ball(.5,o,3.7,14.6,e,1);n.brand("LANTERN HOUSE",4.4,.9,"#2f4a3c","#f3d58c",-8.4,1,14.98).cyl(1.6,1.8,.6,3,.2,7,e,18).ball(1.1,3,1.5,7,"#e4586a",1);for(let o=0;o<7;o++)n.bush(-18+o*1.6,11.6,.55,.15,Se(["#e4586a","#ffffff","#a86bc8"]));n.tree(18.5,6.5,1.2,.15).tree(-19.2,-11,1.1,.15).topiary(-1,3,.8,.15).topiary(7,3,.8,.15),n.at(9,.2,10,-Z/2,o=>je(o,"#1f3a34"))}function tx(n){Ce(n,"#dfe2df");let t="#33424b",e="#ffffff",i="#b27a45";n.box(42,.05,9,0,.15,3,xs);for(let s=0;s<6;s++)n.at(-16.6+s*6.65,0,-9,0,r=>{let o=s%2;r.box(6.2,.5,11,0,.15,0,t).box(6.2,3.7,9.6,0,.65,-.4,o?i:t).box(6.5,.45,11.4,0,4.3,0,e).pane(-.7,2.4,4.44,3.6,3.1).box(1.1,3,.14,2.1,.75,4.42,tt).box(.3,4,11,-3.1,.4,0,e).lamp(.12,1.2,3.6,4.6),r.at(0,0,0,Z,a=>a.win(0,2,5.24,3,1.2,{frame:t})),o?r.box(6.4,3.4,8,0,5,-1,e).pane(0,6.7,3.03,5.4,2.6).box(6.8,.3,8.8,0,8.4,-1,t).box(5.8,.7,.06,0,5,4.6,"#a9d9e0").at(0,0,0,Z,a=>a.win(0,6,5.04,3,1.4,{frame:t})):r.box(5.4,.15,9,0,4.75,0,"#8cc66b").bush(-1.4,3,.5,4.8,"#ffffff").bush(1.2,1.6,.5,4.8)});for(let s=0;s<7;s++)n.box(.12,.03,4.4,-19.9+s*6.65,.2,.6,e);n.at(-13.6,.2,.4,Z/2,s=>je(s,"#ffffff")).at(6.4,.2,.4,Z/2,s=>je(s,"#2c5d8f")),n.water(16,3.6,-9,.15,11.6).box(18,.1,1.6,-9,.15,14.6,i);for(let s=0;s<5;s++)n.lounger(-15+s*2.8,14.4,.2);n.box(9,4.2,7,14,.15,11,t).box(10.4,.5,8.4,14,4.35,11,e).pane(14,2.3,14.53,8,3.6).at(14,0,11,Z/2,s=>s.pane(0,2.3,4.53,6,3.6)),n.box(1.2,12,.7,6.4,.15,13,tt).brand("BLUEBIRD",1.9,8.6,t,e,6.4,7.2,13.4);for(let s of[2.4,4])n.tree(s,11.8,.6,.15);n.hedge(1,6,20.2,10,.15)}function ex(n){Ce(n,"#cfc8bb");let t="#8f4a3a",e="#f3e6cd",i="#26343c";n.at(-6,0,-4,0,s=>{s.box(24,17.6,17,0,.15,0,t).box(24.2,4,17.2,0,.15,0,e).box(24.4,.4,17.4,0,4.2,0,i).roof(24,17,17.6,e),s.grid(24,17,4.6,4,3.2,{gap:3.7,ww:1.6,wh:2,sill:.7,frame:e});for(let r=0;r<12;r++)s.box(.9,.7,.4,-11.5+r*2.09,17.1,8.7,e);s.store(8,-6.4,.15,8.65,i,"#f3d58c").store(6.4,7.4,.15,8.65,i,"#f3d58c").door(-.4,.4,8.66,tt).door(.9,.4,8.66,tt).box(4.4,.35,2.4,.2,3.5,9.8,tt).glow(4,.06,2,.2,3.44,9.8).box(4,.25,1.4,.2,.15,9.4,"#b9b1a3"),s.at(12,0,0,Z/2,r=>{for(let o=0;o<4;o++){let a=4.5+o*3.2;r.box(8,.12,1.5,0,a,.9,i).rail(8,0,a+.1,1.6,i),o<3&&r.slab([[o%2?3:-3,0],[o%2?3.5:-2.5,0],[o%2?-2.5:3.5,3.2],[o%2?-3:3,3.2]].sort(()=>0),.6,0,a,.9,i)}}),s.box(.5,9,1.7,-12.3,6.4,9.6,i).sign("ROOMS",1.7,8.4,i,"#ff8a6b",-12.2,10.9,10.5),s.cyl(1.8,1.8,3,7,19.6,-4,"#a98560",14).cone(2.1,1.4,7,22.6,-4,"#6f5a44",14);for(let r of[-1.1,1.1])for(let o of[-1.1,1.1])s.box(.2,1.6,.2,7+r,18.1,-4+o,"#6f4428");s.ac(-6,18.1,-3).ac(-2.5,18.1,-3).brand("THE PORTER",10,1.4,e,i,0,16.4,8.75)}),n.box(12.6,.1,17,14,.15,-4,"#a98560").table(11.5,1,.25,tt).table(16,1.6,.25,tt).table(12.4,-4,.25,tt).table(17,-4.4,.25,tt).parasol(11.5,1,tt,.25).parasol(17,-4.4,tt,.25).box(12.6,2.6,.4,14,.15,-12.4,t).hedge(12.4,.7,14,4.6,.15);for(let s=0;s<3;s++)for(let r=0;r<9;r++)n.lamp(.11,8.4+r*1.42,4-.5*Math.sin(r/8*Z),-9+s*5.4);for(let s of[-9,-3.6,1.8])n.cyl(.07,.07,4,19.9,.15,s,i,6);for(let s of[-17,-9.5,9,17])n.box(1.8,.1,1.8,s,.15,12,"#8a6a48").tree(s,12,.8,.2);n.at(0,.15,13.6,0,s=>{je(s,"#f0b51f"),s.box(.35,.25,.9,-.2,1.62,0,"#ffffff")})}function nx(n){Ce(n,"#f0dfb6");let t="#c9a04f",e="#fff6e3",i="#8a5f38";n.box(42,.3,7,0,.15,12.6,"#f6e8c6").box(34,.18,2,-2,.15,-1.4,"#b78a58").box(2,.18,13,-2,.15,5,"#b78a58");let s=(r,o,a,c=0)=>n.at(r,0,o,c,l=>{for(let f of[-2.8,2.8])for(let d of[-2.4,3.6])l.cyl(.16,.16,1,f,.15,d,i,6);l.box(7,.25,8,0,1,.4,"#b78a58").box(5.8,3,5,0,1.25,-.6,e).box(5.85,.5,5.05,0,1.25,-.6,a).win(-1.4,2.2,1.92,1.5,1.4,{frame:a}).door(1.3,1.25,1.95,a).rail(3.6,-1.6,1.25,4.3,"#ffffff").box(1.6,.5,.9,2.2,.15,4.9,"#b78a58").box(1.6,.3,.9,2.2,.65,4.6,"#b78a58");for(let f of[-3.1,3.1])l.cyl(.12,.12,3,f,1.25,4.1,i,6);l.hip(9,10.4,3.4,2,0,4.2,.4,t).box(1.2,.3,2.6,0,7.5,.4,"#a9823a").lamp(.18,0,3.8,3.6),l.at(0,0,-.6,Z/2,f=>f.win(0,2.2,2.92,1.6,1.4,{frame:a})).at(0,0,-.6,-Z/2,f=>f.win(0,2.2,2.92,1.6,1.4,{frame:a}))});[[-16,Yt],[-6.6,tt],[2.8,jt],[12.2,"#2c5d8f"]].forEach(([r,o])=>s(r,-9,o)),s(-15,5,tt,Z/2),n.at(14,0,4,0,r=>{r.cyl(3.4,3.4,1.1,0,.15,0,i,16).cyl(3.7,3.7,.14,0,1.25,0,"#f3ead6",16);for(let o=0;o<6;o++)r.cyl(.13,.13,3.6,3.2*Math.cos(o*Z/3),.15,3.2*Math.sin(o*Z/3),i,6).cyl(.3,.3,.1,4.6*Math.cos(o*Z/3),.95,4.6*Math.sin(o*Z/3),tt).cyl(.05,.14,.8,4.6*Math.cos(o*Z/3),.15,4.6*Math.sin(o*Z/3),i,6);r.cone(5.2,3,0,3.6,0,t,14).lamp(.24,0,3.4,0)}),n.water(9,5,4.4,.15,5);for(let r of[2,4.4,6.8])n.lounger(r,9.6,.3);n.parasol(3.2,10.4,Yt,.4).parasol(-8,13,tt,.4).parasol(9,13.4,jt,.4);for(let r of[-10,-7,8,11])n.lounger(r,12.8,.45);[[tt,-.2],[Yt,0],[jt,.2]].forEach(([r,o],a)=>{let c=new _i(1,2);c.scale(.36,1.6,.09),c.rotateZ(o),n.add(c,-3.8+a*.9,1.9,10.4,r)}),n.box(.25,4,.25,-19.6,.15,13.6,i).box(.25,4,.25,-14.6,.15,13.6,i).box(5.6,1.5,.25,-17.1,2.9,13.6,i).brand("GULL HOUSE",5.2,1.2,Yt,"#fff3cf",-17.1,3.65,13.76);for(let[r,o,a]of[[19.4,-3,1.1],[19.4,10.6,.95],[-19.6,-2.6,1],[-7.6,7.6,.85],[17.6,-13.5,.9]])n.palm(r,o,a,.15)}function ix(n){ve(n),n.box(13,11.4,10,0,.15,-1.6,"#c9805c").box(13.2,.4,10.2,0,4,-1.6,"#f3ead6"),n.at(0,0,-1.6,0,t=>{t.roof(13,10,11.5,"#f3ead6").ac(-3,12,-2).grid(13,10,4.3,2,3.4,{gap:3,ww:1.6,wh:1.9,on:"snew"})}),n.store(8,-2,.15,3.45,"#2f5d46").door(4.6,.15,3.46,tt).box(2,.2,1,4.6,2.9,3.9,tt).lamp(.14,5.7,2.6,3.7).sign(jn,2.2,.5,Ke,"#ffffff",4.6,3.5,3.52).sign("TAILOR",3.6,.7,"#2f5d46","#ffffff",-2,4.65,3.6);for(let t=0;t<4;t++)n.bush(-4+t*1,3.75,.28,7.9,"#e4586a");n.box(4.4,.4,.5,-2.5,7.6,3.8,"#6f4428").tree(-7.2,5,.7,.15).tree(7.2,5,.65,.15)}function sx(n){ve(n,22,18),n.box(18,9*3.3+5,13,0,.15,-1.5,"#cfc3ae").box(18+.3,4.6,13+.3,0,.15,-1.5,"#4c4f55"),n.at(0,0,-1.5,0,s=>{s.sides(18,13,(r,o,a)=>{let c=Math.floor(a/2.9);for(let l=0;l<9;l++){let f=l===5,d=5.2+l*3.3;for(let u=0;u<c;u++)r.lite((u-(c-1)/2)*2.9,d+.8,o+.03,2.1,1.9,f?tt:"#f7f3ea");r.box(a+.2,.3,.3,0,d-.1,o,f||l===6?tt:"#b5a88f"),f&&r.glow(a,.1,.12,0,d+3.05,o+.14)}for(let l=0;l<c;l++)r.pane((l-(c-1)/2)*2.9,2.5,o+.19,2.4,3.6)}),s.roof(18,13,9*3.3+5.1,"#b5a88f").ac(-4,9*3.3+5.6,-2).ac(-1,9*3.3+5.6,-2).box(4.4,2.6,4,5,9*3.3+5.5,-1.6,"#b5a88f")}),n.box(6,.4,3,0,3.8,6.4,"#4c4f55").glow(5,.06,2,0,3.74,6.4).sign(jn,2.4,.7,tt,"#ffffff",5.4,2,5.38).box(2.7,.95,.1,5.4,1.52,5.27,"#ffffff");for(let s of[-9,9])n.box(1.8,.6,1.8,s,.15,7.2,"#c9c1b0").tree(s,7.2,.7,.6)}function wu(n,t){Ce(n,"#d3d6d4");let e=24,i=3.2,s=e*i+8,r="#f1f4f4",o=t?"#315f7d":"#55707f";n.box(36,6.4,20,0,.15,-4,"#dfe3e2");for(let a=0;a<11;a++)n.pane(-15.8+a*3.16,3.3,6.06,2.8,5.4);n.at(18,0,-4,Z/2,a=>{for(let c=0;c<6;c++)a.pane(-7.8+c*3.12,3.3,.06,2.8,5.4)}),n.box(37,.6,21,0,6.5,-4,r).box(35.4,.1,19.4,0,7.1,-4,"#8cc66b"),n.at(0,0,-5,0,a=>{let c=(l,f,d,u,h)=>a.at(h,0,0,0,p=>{p.box(l,u*i,f,0,d,0,o),p.sides(l,f,(x,g,m)=>{let y=Math.round(m/2.4);for(let _=0;_<=y;_++)x.box(.22,u*i+.4,.5,-m/2+_*m/y,d,g+.1,r);for(let _=0;_<u;_++){x.box(m,.5,.16,0,d+_*i,g,"#24475f");for(let b=0;b<y;b++)x.pane((b+.5)*m/y-m/2,d+_*i+1.85,g+.05,m/y-.3,2.4)}}),p.box(l+.8,.5,f+.8,0,d+u*i,0,r).box(l,.1,f,0,d+u*i+.5,0,"#8d989b")});c(17,13,7.1,e,4),c(10,11,7.1,e-7,-9.4),a.at(4,s-.3,0,0,l=>{l.box(8,3,6,0,0,-1.5,"#c3ccce").ac(-6,0,-2).ac(-6,0,1),t&&(l.box(18.6,5.4,.5,0,.6,6.4,tt).box(18.6,.3,.8,0,6,6.4,r).box(18.6,.3,.8,0,.4,6.4,r).sign(jn,18,4.8,tt,"#ffffff",0,3.3,6.68).at(8.9,0,0,Z/2,f=>f.box(13.6,5.4,.5,0,.6,.4,tt).box(13.6,.3,.8,0,6,.4,r).box(13.6,.3,.8,0,.4,.4,r).sign(jn,13,4.6,tt,"#ffffff",0,3.3,.68)),l.glow(18.8,.16,.3,0,6.32,6.4).cyl(.12,.3,9,0,3,-1.5,r,8).lamp(.3,0,12.2,-1.5))})}),n.box(10,.5,6,0,4.6,8.4,t?tt:"#5d6a70").glow(9,.06,5,0,4.54,8.4);for(let a of[-4.4,4.4])n.cyl(.25,.25,4.5,a,.15,10.8,r);if(t){n.cyl(3.4,3.6,.7,-13,.15,11,"#e9ecea",24).cyl(3,3,.06,-13,.8,11,"#4fb4cc",24).add(new ln(1.7,.4,8,22),-13,3,11,tt);for(let a of[8.5,11,13.5])n.flag(a,.15,12.4,a===11?tt:"#ffffff",6.5)}else n.box(4.6,1.5,.5,9.6,.15,9.6,"#ffffff").sign(jn,3,.6,tt,"#ffffff",9.6,.8,9.87);for(let a of[-19,-6.8,6.8,19])n.tree(a,13.6,.75,.15);n.hedge(6,.8,17,8.6,.15).hedge(6,.8,-17.4,7.2,.15)}var gf=(n,t,e,i,s,r,o,a)=>{for(let c=0;c<t;c++){let l=i-e/2+c*e/(t-1);n.cyl(.5,.58,r,l,o,s,a,14).box(1.4,.4,1.4,l,o+r,s,a).box(1.4,.3,1.4,l,o,s,a)}},xf=(n,t,e,i,s,r)=>{for(let o=0;o<s;o++)n.box(t+o*.5,.3*(s-o),.7,e,.15,i+o*.65,r)};function rx(n){Ce(n);let t="#e6e0d2",e="#faf6ec",i="#d9a441";n.at(0,0,-4,0,s=>{s.box(30,13,18,0,.15,0,t).box(30.4,2,18.4,0,.15,0,"#bdb5a2").box(31,.8,19,0,13,0,e).box(30,2.4,18,0,13.8,0,t).box(30.6,.4,18.6,0,16.2,0,e).box(29.6,.1,17.6,0,16.55,0,"#9aa09e"),s.sides(30,18,(r,o,a,c)=>{if(c==="s")return;let l=Math.floor(a/4.4);for(let f=0;f<l;f++)r.arch((f-(l-1)/2)*4.4,3,o+.03,2.2,5.4,e)}),s.cyl(5,5.4,2.4,0,16.6,0,e,24).dome(5,0,19,0,"#6d9a92").finial(0,23.8,0,1.4)}),n.box(24,1.5,6,0,.15,6.4,e),xf(n,20,0,9.7,5,"#d8d1c0"),gf(n,6,20,0,7.8,9.6,1.65,e),n.box(23.4,1.7,6,0,11.7,6.4,e).slab([[-12.4,0],[12.4,0],[0,4.4]],6.4,0,13.4,6.4,e).cyl(.01,.01,.01,0,14,9,e).add(new Pe(1.3,1.3,.3,22).rotateX(Z/2),0,14.9,9.6,i),n.sign("HARBOR BANK",13,1.2,"#e6e0d2","#4a4030",0,12.55,9.43),n.box(4,6,.3,0,1.6,5.1,"#7a5a2a").box(3.4,5.4,.34,0,1.6,5.12,i).box(.12,5.4,.4,0,1.6,5.14,"#7a5a2a");for(let s of[-6,6])n.arch(s,3,5.05,2.4,5,e);for(let s of[-15,15])n.cyl(.12,.2,3.4,s,.15,11,"#2c363d",8).lamp(.36,s,3.9,11).tree(s*1.2,12.6,.9,.15).hedge(5,.8,s*1.05,8.4,.15)}function ox(n){Ce(n,Qn);let t="#efe7d6",e="#ffffff",i="#5f8f86",s="#e0a83a";n.box(12,.06,9,0,.15,11.4,ti);let r=(o,a,c,l,f)=>n.at(o,0,a,0,d=>{d.box(c,f,l,0,.15,0,t).box(c+.3,1.6,l+.3,0,.15,0,"#cfc5ae").box(c+.9,.6,l+.9,0,f,0,e).grid(c,l,1.4,3,3.7,{gap:3,ww:1.4,wh:2.2,sill:.6,frame:e}).hip(c+.9,l+.9,3.4,c*.55,0,f+.6,0,i)});r(-13,-6,15,12,13),r(13,-6,15,12,13),n.at(0,0,-5,0,o=>{o.box(15,16,15,0,.15,0,t).box(16,.7,16,0,16,0,e).box(9,18,9,0,16.7,-1,t).box(10,.6,10,0,34.7,-1,e).box(9.6,.4,9.6,0,26,-1,e),o.at(0,0,-1,0,a=>a.sides(9,9,(c,l)=>{c.add(new Pe(2.7,2.7,.3,28).rotateX(Z/2),0,30.4,l+.1,s).pane(0,30.4,l+.3,.01,.01);let f=new rs(2.35,26).toNonIndexed();f.deleteAttribute("uv"),f.translate(0,30.4,l+.28),f.applyMatrix4(c.m),c.l.push(f),c.box(.22,1.9,.1,0,30.4,l+.32,"#2a2422").box(1.4,.22,.1,.6,30.3,l+.32,"#2a2422");for(let d of[-2.4,0,2.4])c.arch(d,18.2,l+.03,1.3,4.4,e)})),o.cyl(3.6,4,3.4,0,35.3,-1,e,16);for(let a=0;a<8;a++)o.at(0,0,-1,a*Z/4,c=>c.pane(0,37,4.02,1,2.2));o.dome(4,0,38.7,-1,i).flag(0,42.6,-1,tt,5)}),n.box(16,1.6,4,0,.15,4,e),xf(n,13,0,6.3,5,"#ddd5c4"),gf(n,6,13.6,0,5,9.4,1.75,e),n.box(16,1.5,4.4,0,11.5,3.9,e).slab([[-8.6,0],[8.6,0],[0,3.2]],4.6,0,13,3.9,e),n.sign("CITY HALL",8,1,t,"#4a4030",0,12.25,6.13);for(let o of[-4,0,4])n.arch(o,1.8,2.54,2,4,"#7a5a2a");for(let o of[-1,1]){n.flag(o*8,.15,11,o>0?"#2c5d8f":tt,8).hedge(9,.8,o*13.5,4.2,.15).tree(o*18.6,7,1.1,.15).tree(o*13,12,1,.15);for(let a=0;a<6;a++)n.bush(o*(8.6+a*1.1),6.4,.45,.15,Se(["#e4586a","#f0b429","#ffffff"]))}}function ax(n){Ce(n);let t="#7f3444",e="#f7ecd6",i="#d9a441";n.at(0,0,-4,0,s=>{s.box(30,12.4,18,0,.15,0,t).box(30.3,1.4,18.3,0,.15,0,e).box(31,.8,19,0,12.4,0,e).box(30.4,.4,18.4,0,7,0,e).box(29,.3,17,0,13.2,0,"#8d8f90"),s.at(0,13.4,0,Z/2,r=>{r.slab([[-4,0],[4,0],[4,1.2],[0,3.8],[-4,1.2]],22,0,0,0,"#dfe8ea")});for(let r=0;r<9;r++)for(let o of[-1,1])s.at(-9.8+r*2.45,0,0,0,a=>a.box(.16,1.2,8.2,0,13.5,0,e));s.sides(30,18,(r,o,a,c)=>{let l=Math.floor(a/4.2);for(let f=0;f<l;f++){let d=(f-(l-1)/2)*4.2;(c!=="s"||Math.abs(d)>3)&&r.arch(d,1.8,o+.03,2.3,3,e),r.win(d,8,o+.03,1.9,2.7,{frame:e})}})});for(let s of[-2.9,2.9])n.cyl(.45,.5,6.4,s,.5,6.4,e,14);n.box(8.4,.5,4,0,.15,6.6,e).box(8,1,3.4,0,6.9,6.2,e).slab([[-4.4,0],[4.4,0],[0,2]],3.6,0,7.9,6.2,e).arch(0,.7,5.04,2.6,3.6,i).lamp(.3,0,6,6.4),n.sign("AUCTION HOUSE",13,1.3,"#3c1a24","#f3d58c",0,12,5.16);for(let s of[-9.4,9.4])n.box(1.9,6.4,.12,s,5.4,5.3,i).box(1.6,6,.16,s,5.6,5.32,"#3c1a24").box(.9,.4,.2,s,9,5.36,i).box(.22,1.3,.2,s,7.6,5.36,i);n.box(3.4,.05,7,0,.16,11.6,"#8c2f3c");for(let s of[-2.4,2.4])for(let r of[9.6,12,14.4])n.cyl(.07,.16,1.1,s,.15,r,i,8).ball(.13,s,1.3,r,i,0);n.topiary(-6,7,1.1,.15).topiary(6,7,1.1,.15),n.at(12,.15,12,0,s=>je(s,"#1c2328"));for(let s of[-18,18])n.tree(s,11,.9,.15);n.at(-10,.15,11,0,s=>s.box(2.4,.1,1.6,0,.4,0,Lu).box(.1,2.2,1.7,-1,.5,0,i).box(1.7,.1,1.3,.2,.5,0,"#ffffff"))}var Lu="#6f4428";function cx(n){Ce(n,Qn);let t="#d9c7a3",e="#fbf5e6",i="#7a4a3a";n.box(8,.06,9,0,.15,11.4,ti),n.at(0,0,-5,0,s=>{for(let r of[-1,1])s.at(r*12,0,0,0,o=>{o.box(14,10,14,0,.15,0,t).box(14.3,1.2,14.3,0,.15,0,"#b9a57e").box(14.8,.5,14.8,0,10,0,e).hip(14.8,14.81,3.6,5,0,10.5,0,i),o.sides(14,14,(a,c)=>{for(let l of[-4.4,0,4.4])a.arch(l,2,c+.03,2.6,5.2,e)})});s.box(12,14,16,0,.15,0,t).box(12.8,.7,16.8,0,14,0,e).cyl(5,5.2,3,0,14.7,0,e,24);for(let r=0;r<12;r++)s.at(0,0,0,r*Z/6,o=>o.pane(0,16.2,5.28,1.2,2));s.dome(5.1,0,17.7,0,"#6d9a92").finial(0,22.6,0,1.2).arch(0,1.6,8.05,3,4.4,"#7a5a2a").arch(-4,1.6,8.05,1.5,4,e).arch(4,1.6,8.05,1.5,4,e)}),n.box(12,1.2,3,0,.15,4.4,e),xf(n,10,0,6.1,4,"#e2d6bd"),gf(n,4,9.6,0,5,7.6,1.35,e),n.box(12,1.3,3.4,0,9.3,4.4,e).slab([[-6.4,0],[6.4,0],[0,2.6]],3.6,0,10.6,4.4,e),n.sign(jn+" LIBRARY",9.6,.95,t,"#4a3426",0,9.95,6.13),[[tt,0],["#2c5d8f",.8],[jt,1.5]].forEach(([s,r],o)=>n.at(-13,.15,11,o*.3,a=>a.box(3.2,.7,2.3,0,.8+r*.95,0,s).box(3,.5,2.2,.14,.9+r*.95,0,"#fffaf0"))),n.box(4,.8,3.4,-13,.15,11,"#c9c1b0").box(2.4,.1,.7,12,.6,11,Lu).box(.2,.5,.6,11.1,.15,11,"#2c363d").box(.2,.5,.6,12.9,.15,11,"#2c363d").tree(17.6,9.6,1.2,.15).tree(-18.4,6.4,1,.15).tree(8.4,13,.8,.15)}function lx(n){Ce(n);let t="#f6f7f4",e="#2f7fa6",i=6;n.at(0,0,-6,0,s=>{let r=(o,a,c,l,f=0)=>s.at(o,0,f,0,d=>{d.box(a,l*3.5+1,c,0,.15,0,t);for(let u=0;u<l;u++)d.box(a+.16,.5,c+.16,0,1+u*3.5-.3,0,u%2?"#dbe6ea":e);d.grid(a,c,.9,l,3.5,{gap:2.9,ww:2,wh:1.7,sill:.8,frame:"#c4d3d9"}).roof(a,c,l*3.5+1.1,"#dbe6ea")});r(-7,24,14,i),r(12.6,15,16,4,1),s.box(12,6,.6,-7,23,5,e).cyl(5.6,5.6,.5,12.6,15.8,1,"#5b666c",28).cyl(4.8,4.8,.06,12.6,16.3,1,"#e9b949",28).cyl(4.4,4.4,.06,12.6,16.33,1,"#5b666c",28).box(.8,.06,4,11.2,16.4,1,"#ffffff").box(.8,.06,4,14,16.4,1,"#ffffff").box(2.4,.06,.8,12.6,16.4,1,"#ffffff");for(let o=0;o<8;o++)s.lamp(.16,12.6+5.4*Math.cos(o*.785),16.5,1+5.4*Math.sin(o*.785));s.sign("HOSPITAL",11.4,2.4,e,"#ffffff",-7,27,5.33).sign(jn+" WING",10,1.2,tt,"#ffffff",12.6,13.9,9.2)}),n.box(13,.5,7,-7,4.2,4.6,e).glow(12,.06,6,-7,4.14,4.6);for(let s of[-12.6,-1.4])n.box(.5,4.1,.5,s,.15,7.4,t);n.pane(-7,2.2,1.1,7,3.2).box(.12,3.2,.1,-7,.6,1.14,"#ffffff"),n.box(16,.05,6,-7,.15,10,xs),n.at(-6,.2,9.6,0,s=>{s.box(3.6,2.1,2,-.8,.6,0,"#ffffff").box(3.64,.35,2.04,-.8,1.3,0,tt).slab([[1,.45],[2.7,.45],[2.7,1.2],[2.1,2.1],[1,2.1]],1.9,0,0,0,"#ffffff",.06).box(.6,.25,1.4,.6,2.7,0,tt).box(.7,.6,.04,1.6,1.3,.98,"#2b3f4c"),_s(s,1.7,.95)}),n.box(12,.1,6,13,.15,11,Qn).cyl(1.6,1.8,.6,13,.2,11,"#efe6d3",18).ball(1,13,1.5,11,"#e4586a",1).tree(8.6,11,.8,.2).tree(17.6,11,.8,.2).hedge(12,.6,13,14.2,.2)}function fx(n){n.box(98,.15,78,0,0,0,"#cfc8bb");let t=-27,e=-19,i=(c,l,f)=>{let d=new Pe(c,c,.06,48,1,!1,0,Z/2);n.add(d,t,l,e,f)};i(57,.2,"#b9855a"),i(54,.24,"#67b04e");for(let c=0;c<6;c++)n.add(new Pe(52-c*6.4,52-c*6.4,.05,40,1,!1,0,Z/2),t,.27+c*.012,e,c%2?"#67b04e":"#76bd59");i(25,.37,"#c08a5c"),n.at(t+9.2,0,e+9.2,0,c=>c.box(15.4,.05,15.4,0,.39,0,"#76bd59").cyl(1.7,2.2,.35,0,.4,0,"#c08a5c",18).box(.8,.08,.25,0,.75,0,"#ffffff")),n.cyl(3.4,3.4,.05,t+1,.4,e+1,"#c08a5c",20);for(let[c,l]of[[.8,.8],[18.4,.8],[18.4,18.4],[.8,18.4]])n.box(1,.14,1,t+c,.43,e+l,"#ffffff");n.box(54,.03,.25,t+27.4,.44,e+.2,"#ffffff").box(.25,.03,54,t+.2,.44,e+27.4,"#ffffff");for(let c=0;c<26;c++){let l=(c+.5)/26*Z/2;n.at(t+56.6*Math.sin(l),0,e+56.6*Math.cos(l),l,f=>{Math.abs(e+56.6*Math.cos(l))<37.5&&t+56.6*Math.sin(l)<47.5&&f.box(3.5,1.9,.3,0,.15,0,Ke).box(3.5,.18,.4,0,2.05,0,jt)})}let s=["#2c5d8f","#2f6699"],r=[tt,"#ffffff",jt,Yt,"#f4c7a1","#2c3e50"],o=(c,l)=>{for(let f=0;f<9;f++)if(l.box(c,1+f*.95,1.35,0,.15,-f*1.35,f===5?"#c9d2d6":s[f%2]),f!==5)for(let d=0;d<c/1.05;d++)pe()<.6&&l.box(.55,.85,.5,-c/2+.6+d*1.05,1.15+f*.95,-f*1.35+.1,Se(r));l.box(c,11,1,0,.15,-12.6,"#a5523c").box(c+.4,.5,1.4,0,11,-12.6,"#f3ead6");for(let f=0;f<=c/7;f++)l.box(.4,6,.4,-c/2+.4+f*(c-.8)/Math.floor(c/7),8.4,-10.4,"#ffffff");l.slab([[-4.6,0],[4.4,1.6],[4.4,2],[-4.6,.5]],c+.6,0,0,0,Yt).fixLast(0,13.6,-9.2),l.box(c,1,.2,0,.15,.8,Ke)};n.at(t+31,0,e-4.4,0,c=>o(58,c)),n.at(t-4.4,0,e+26,Z/2,c=>o(50,c)),n.box(15,15.6,13,t-11.4,.15,e-11.6,"#a5523c").box(15.6,.6,13.6,t-11.4,15.6,e-11.6,"#f3ead6").at(t-11.4,0,e-11.6,0,c=>{c.sides(15,13,(l,f,d)=>{for(let u=-2;u<3;u++)l.arch(u*2.7,1,f+.03,1.7,3,"#f3ead6").win(u*2.7,10.6,f+.03,2.3,2.8,{frame:"#f3ead6"})})}),n.at(t+38,13.4,e-16.5,0,c=>{for(let l of[-10,10])c.box(.8,8,.8,l,-2,-.6,Ke);c.box(27,10,1,0,4,0,Ke).box(27.6,.4,1.4,0,14,0,jt).sign("THE GULLS",24,3.6,Ke,"#ffffff",0,11.6,.55).sign("HOME 4  AWAY 2",24,3,"#16283a","#ffd34d",0,7,.55).glow(24,.12,.1,0,9.2,.55)});for(let[c,l]of[[t-17,e+10],[t-17,e+42],[t+12,e-18],[t+62,e-18],[-45,35]]){n.box(.8,26,.8,c,.15,l,"#8b9498");let f=Math.atan2(t+20-c,e+20-l);n.at(c,26,l,f,d=>{d.box(8,4.2,.4,0,0,0,"#5b666c");for(let u=0;u<6;u++)for(let h=0;h<3;h++)d.glow(1,1,.2,-3.3+u*1.32,.3+h*1.3,.3)})}let a=(c,l,f)=>n.at(t+c,.42,e+l,0,d=>d.box(.5,.8,.4,0,0,0,"#ffffff").box(.6,.8,.45,0,.8,0,f).ball(.28,0,1.85,0,"#c68a5e",1).dome(.3,0,1.9,0,f));[[9.2,9.2],[18,3],[16,13],[9,19],[3,18.6],[44,14],[33,33],[13,45],[-.6,-.6]].forEach(([c,l])=>a(c,l,Ke)),a(1.9,0,tt);for(let[c,l]of[[-40,35],[40,34],[45,27],[33,36]])n.tree(c,l,1.2,.15);n.table(44,34,.15,Ke).parasol(44,34,tt,.15)}var Aa=(n,t,e,i=0)=>{for(let s=0;s<5;s++){let r=s*1.257,o=t+Math.cos(r)*.55,a=i+3.2+s%3*.5,c=e+Math.sin(r)*.55;n.cyl(.015,.015,a-i,(t+o)/2,i,(e+c)/2,"#8b9498",4).ball(.42,o,a+.3,c,[tt,jt,"#ffffff",Yt,tt][s],2)}},yi=(n,t,e,i,s,r="#2c4a66",o="#3b2a20",a="#c68a5e",c=0)=>n.at(t,c,e,i,l=>wa(l,s,r,o,a));function hx(n){n.box(11,.06,8,0,0,0,"#8c2f3c").box(8,.5,3,0,.06,-1.6,"#efe6d3");for(let t of[-4.4,4.4])n.cyl(.09,.22,1.3,t,.06,1,jt).ball(.16,t,1.45,1,jt,1);n.box(8.8,.3,.06,0,.95,1,tt).ball(.32,0,1.1,1.05,tt,1).slab([[-.1,0],[.5,-.9],[.2,-.95],[-.3,0]],.05,.1,1.05,1.1,tt),yi(n,-.9,-.6,0,"#24303a","#24303a","#2c221e","#8d5b3c",.56),yi(n,.9,-.6,0,tt,"#24303a","#8b5a2b","#f0c9a4",.56),yi(n,2.4,-1.4,0,Yt,"#2c4a66","#1c1c22","#d79f74",.56),yi(n,-2.6,-1.4,0,jt,"#2c4a66","#8b8b8b","#c68a5e",.56),n.at(.1,1.3,-.1,.3,t=>t.box(1,.09,.12,.3,0,0,"#dfe5e8").box(1,.09,.12,.3,.16,0,"#dfe5e8").ball(.16,-.3,.02,0,jt,1).ball(.16,-.3,.22,0,jt,1)),Aa(n,-4.6,-2.6),Aa(n,4.6,-2.6);for(let t of[-4.4,4.4])n.cyl(.1,.12,5,t,.06,-3.3,"#ffffff",8);n.box(9,1.3,.12,0,3.8,-3.3,tt).sign("GRAND OPENING",8.8,1.2,tt,"#ffffff",0,4.45,-3.2);for(let t=0;t<7;t++)yi(n,-3.9+t*1.3,3+t%2*.8,Z,Se(["#2c5d8f",jt,Yt,"#c86b8a","#ffffff"]),"#2c4a66",Se(["#2c221e","#a5632f","#8b8b8b"]),Se(["#8d5b3c","#f0c9a4","#d79f74"]));for(let t=0;t<60;t++)n.box(.14,.03,.1,pe()*10-5,.07+(t%3?0:1+pe()*4),pe()*6-2.6,Se([tt,jt,Yt,"#ffffff"]))}function ux(n){n.box(5.6,.2,2.5,-1,.75,0,"#3a4147").box(5.6,2.9,.12,-1,.95,-1.2,"#ffffff").box(5.6,.12,2.5,-1,3.8,0,"#ffffff").box(.12,2.9,2.5,1.8,.95,0,"#ffffff").box(5.6,.7,.12,-1,.95,1.2,Yt).box(5.6,.5,.12,-1,3.35,1.2,Yt).box(.12,2.9,.12,-1,.95,1.2,"#ffffff").slab([[2,.45],[4,.45],[4,1.4],[3.4,2.7],[2,2.7]],2.3,0,0,0,Yt,.07);for(let e of[1.17,-1.17])n.box(.9,.8,.04,2.8,1.6,e,"#2b3f4c");n.slab([[4.01,1.45],[3.46,2.6],[3.52,2.62],[4.06,1.47]],2,.02,0,0,"#2b3f4c"),_s(n,2.5,1.15),n.sign("MOVING DAY",3.6,.46,Yt,"#ffffff",-1,1.3,1.28),n.slab([[-6.4,0],[-3.8,.85],[-3.8,.97],[-6.4,.12]],1.6,0,0,0,"#cfd6d8");let t=(e,i,s,r)=>n.box(r,r*.8,r,e,i,s,"#c99a5e").box(r+.01,.02,.14,e,i+r*.8,s,"#e9d8b0");t(-3,.95,-.4,1),t(-3,1.75,-.4,.8),t(-1.8,.95,-.5,1.1),t(-.4,.95,-.5,.9),t(-7.4,0,.9,.9),t(-8.4,0,.4,.8),t(-7.5,.72,.9,.7),n.at(-6.6,0,2.7,.3,e=>e.box(2.2,.45,.9,0,.15,0,tt).box(2.2,.7,.25,0,.5,-.4,tt).box(.25,.55,.9,-1,.4,0,tt).box(.25,.55,.9,1,.4,0,tt)),n.cyl(.05,.2,1.6,-4.4,0,2.6,jt,8).cyl(.22,.42,.5,-4.4,1.5,2.6,"#fff3d6",12),yi(n,-5.2,1.2,Z/2,"#2c5d8f","#3a4652"),n.at(-4.75,0,1.2,0,e=>e.box(.6,.5,.6,0,.9,0,"#c99a5e")),yi(n,.4,2.2,0,jt,"#3a4652","#a5632f","#f0c9a4")}function dx(n){let t="#f0b51f";n.box(8,.8,2.4,0,.7,0,t).slab([[2.6,.7],[4.6,.7],[4.6,1.5],[4.1,2.9],[2.6,2.9]],2.3,0,0,0,"#ffffff",.07).box(1,.9,.04,3.5,1.7,1.17,"#2b3f4c"),n.slab([[4.61,1.55],[4.16,2.8],[4.22,2.82],[4.66,1.57]],2,.02,0,0,"#2b3f4c"),_s(n,2.9,1.15),_s(n,1.6,1.15);for(let e of[-3.4,1.8])for(let i of[-2.4,2.4])n.box(.3,.3,2.4,e,.8,i*.55,"#5b666c").cyl(.14,.14,.9,e,.1,i,"#cfd6d8").cyl(.42,.42,.1,e,0,i,"#5b666c");n.cyl(1,1.1,.5,-1.6,1.5,0,"#5b666c",16).box(2.2,1.5,1.5,-2,2,-.3,t).box(1.1,1.4,.8,-.9,2,.9,"#ffffff").box(.8,.8,.04,-.9,2.5,1.32,"#2b3f4c"),n.slab([[-2.2,0],[-1.4,-.2],[10.4,19.6],[9.8,20]],.7,0,3,0,t).slab([[4,9.6],[4.4,9.3],[13.4,24.4],[13,24.7]],.45,0,3,0,"#ffffff").slab([[-1.2,-.4],[-.9,-.6],[3.4,6],[3.1,6.2]],.3,.9,3,0,"#cfd6d8").box(.08,8.4,.08,13.2,19,0,"#2c363d").box(.5,.6,.4,13.2,18.5,0,tt),n.at(13.2,13,0,0,e=>{e.slab([[-4,2.6],[0,5.5],[0,5.35],[-3.8,2.6]],.06,0,0,0,"#2c363d").slab([[4,2.6],[3.8,2.6],[0,5.35],[0,5.5]],.06,0,0,0,"#2c363d").box(9,2.6,.5,0,0,0,tt).sign(jn,8.7,2.3,tt,"#ffffff",0,1.3,.27);for(let i=0;i<10;i++)e.lamp(.12,-4.2+i*.93,2.72,0)}),yi(n,6.4,2.4,.8,"#f08a24","#3a4652",jt),yi(n,8,3,-.6,"#f08a24","#3a4652",jt);for(let[e,i]of[[6,-2],[9.4,1],[6,4.4],[-5.4,2]])n.cone(.3,.8,e,0,i,"#f08a24",10).box(.7,.05,.7,e,0,i,"#f08a24")}var ve=(n,t=18,e=15,i=ti)=>n.box(t,.15,e,0,0,0,i),yn="#b58250",Tu="#fbf3e2",us="#2f4a5e";function bs(n,t,e,i,s,r=0,o=-1,a="#ffffff"){n.box(t,.25,e,r,.15,o,s).box(t,3.6,.3,r,.4,o-e/2+.15,i).box(.3,3.6,e,r-t/2+.15,.4,o,i).box(t,.5,.16,r,.4,o+e/2,a).box(.16,.5,e,r+t/2,.4,o,a);let c=Math.round(t/3),l=Math.round(e/3);for(let f=0;f<=c;f++)n.box(.2,3.6,.2,r-t/2+f*t/c,.4,o+e/2,a);for(let f=0;f<l;f++)n.box(.2,3.6,.2,r+t/2,.4,o-e/2+f*e/l,a);n.box(t+.5,.35,.4,r,4,o+e/2,a).box(t+.5,.35,.4,r,4,o-e/2,a).box(.4,.35,e,r+t/2,4,o,a).box(.4,.35,e,r-t/2,4,o,a);for(let f=1;f<c;f++)n.box(.16,.2,e,r-t/2+f*t/c,4.1,o,a);n.room(r,.39,o,t,3.62,e)}var Vi=(n,t,e,i,s,r=.4)=>n.at(t,r,e,i,o=>o.box(.55,.45,.55,0,0,0,s).box(.55,.6,.12,0,.45,-.24,s)),Ma=(n,t,e,i,s,r,o=.4)=>n.at(e,o,i,s,a=>a.box(t,.45,1,0,0,0,r).box(t,.55,.28,0,.45,-.4,r).box(.25,.3,1,-t/2+.12,.45,0,r).box(.25,.3,1,t/2-.12,.45,0,r)),vn=(n,t,e,i=.4,s=1)=>n.cyl(.32*s,.24*s,.55*s,t,i,e,"#c97b4a",10).ball(.5*s,t,i+.95*s,e,"#4f9a4a",1).ball(.34*s,t+.2,i+1.4*s,e,"#5fae52",1),px=(n,t,e,i,s=.4)=>{n.cyl(.65,.65,.08,t,s+.72,e,"#ffffff",16).cyl(.06,.22,.72,t,s,e,"#55606a",6).cyl(.09,.07,.14,t+.2,s+.8,e,i,8).cyl(.16,.16,.03,t-.22,s+.8,e+.1,"#dfe8ea",10);for(let r=0;r<4;r++)Vi(n,t+Math.sin(r*Z/2)*1.05,e+Math.cos(r*Z/2)*1.05,r*Z/2+Z,i,s)},gs=(n,t,e,i,s=.22)=>n.cyl(.02,.02,4.1-e,t,e,i,"#55606a",4).lamp(s,t,e,i),Ca=(n,t,e,i,s,r,o,a)=>n.box(t,1,e,i,s,r,o).box(t+.2,.1,e+.2,i,s+1,r,a);function mx(n,t){ve(n);let e=t?15:11,i=t?10:8,s="#e2a23a";bs(n,e,i,"#f7e3b4","#d9b27c");let r=-e/2;Ca(n,t?8:5,1,r+(t?5.2:3.6),.4,-1-i/2+1.2,yn,"#ffffff");for(let o=0;o<(t?9:5);o++)n.cyl(.26,.2,.16,r+1.7+o*.86,1.5,-1-i/2+1.2,"#ffffff",10).ball(.2,r+1.7+o*.86,1.72,-1-i/2+1.2,["#e8b26a",tt,"#79b34a","#f08a24","#8a5a34"][o%5],1);for(let[o,a]of t?[[-5,-1],[-1.4,-1],[2.2,-1],[-5,2.3],[-1.4,2.3],[2.2,2.3],[5.6,.6]]:[[-3.4,-.6],[0,.8],[3.4,-.6]])px(n,o,a,s),gs(n,o,3,a,.18);if(t){n.box(3,2.4,.5,5.4,.4,-5.5,"#7a4a32").cyl(.6,.6,1.3,5.4,1.5,-4.6,"#cfd6d8",14).box(3.2,1,.8,5.4,.4,-4.6,"#7a4a32");for(let o of[-6,0,6])n.table(o,5.8,.15,s).parasol(o,5.8,s,.15);for(let o of[-8.2,8.2])vn(n,o,6.6,.15,1.2);n.sign("BREAKFAST",6,.9,s,"#ffffff",0,4.75,4.1).box(6.2,1.1,.12,0,4.2,4,s)}else n.table(0,5.2,.15,s).parasol(0,5.2,s,.15),vn(n,7,4,.15)}function gx(n,t){if(t){ve(n,18,15,"#eaddc2"),n.water(10,5.5,-1,.15,-1).cyl(1.9,1.9,.3,6.7,.15,-4,"#f3ead6",18).cyl(1.5,1.5,.06,6.7,.44,-4,"#7ddbe8",18);for(let e=0;e<5;e++)n.lounger(-6.5+e*2.6,5,.15);n.parasol(-5.2,6,tt,.15).parasol(0,6,Yt,.15).parasol(5.2,6,tt,.15),n.box(.1,1.2,.1,4.9,.3,-2,"#cfd6d8").box(.1,1.2,.1,4.9,.3,-1.2,"#cfd6d8"),n.palm(-7.8,-5.5,.8,.15).palm(7.8,1,.75,.15);for(let e=0;e<6;e++)n.bush(-4+e*1.5,-6.6,.5,.15,"#e4586a");n.box(1.3,.12,2,-6.8,1,-1,"#ffffff").box(.7,.9,.5,-7.3,.15,-1,"#cfd6d8"),n.box(4.2,.1,2.6,6,.15,-6,yn);for(let e of[4.2,7.8])n.box(.14,2.4,.14,e,.15,-4.9,"#ffffff").box(.14,2.4,.14,e,.15,-7.1,"#ffffff");n.box(4.2,.12,2.7,6,2.5,-6,tt),n.slab([[-1.6,0],[1.8,3],[1.8,3.25],[-1.6,.25]],.9,-4,.5,-4.6,"#f0b51f").box(1.2,.14,1.2,-1.6,3.4,-4.6,"#ffffff");for(let e of[-2.1,-1.1])for(let i of[-5.1,-4.1])n.box(.12,3.3,.12,e,.15,i,"#cfd6d8");return}ve(n,18,15,"#eaddc2"),n.water(8,4.4,-1,.15,-1);for(let e=0;e<3;e++)n.lounger(-4+e*2.8,4,.15);n.parasol(-2.6,4.9,Yt,.15).at(0,0,7,0,e=>e.rail(18,0,.15,0,"#ffffff")).at(8.6,0,0,Z/2,e=>e.rail(14,0,.15,0,"#ffffff")),n.palm(-7,-4.6,.7,.15)}function xx(n,t){if(ve(n),!t){bs(n,11,8,"#dfe6ea","#7d93a3"),n.box(5.4,.12,1.9,0,1.1,-.6,yn).box(3,.7,.3,0,.4,-.6,"#6f4428");for(let e=0;e<4;e++)Vi(n,-2.1+e*1.4,-2.1,0,us),Vi(n,-2.1+e*1.4,.9,Z,us);n.box(4,2,.1,0,1.4,-4.6,"#24343f").box(3.6,1.6,.02,0,1.6,-4.54,"#dff0f5"),gs(n,-1.4,3,-.6),gs(n,1.4,3,-.6),vn(n,4.6,-3.8),vn(n,-7,4.4,.15);return}bs(n,16,11,"#dfe6ea","#7d93a3"),n.box(.2,3.4,11,1.2,.4,-1,"#ffffff").box(5.6,.4,2,-3.4,.4,-5,yn).box(5,2.2,.1,-3.4,1.5,-6.2,"#24343f").box(4.6,1.8,.02,-3.4,1.7,-6.14,"#dff0f5").box(.7,1.1,.5,-5.6,.8,-4.6,"#6f4428");for(let e=0;e<4;e++)for(let i=0;i<6;i++)Vi(n,-6.6+i*1.25,-2.4+e*1.55,Z,e%2?us:"#3d6079");n.box(4.2,.12,1.8,4.7,1.1,-3.6,yn).box(2,.7,.3,4.7,.4,-3.6,"#6f4428");for(let e=0;e<3;e++)Vi(n,3.4+e*1.3,-5,0,Yt),Vi(n,3.4+e*1.3,-2.2,Z,Yt);Ca(n,4,.8,4.8,.4,2.6,us,"#ffffff");for(let e=0;e<4;e++)n.cyl(.12,.1,.2,3.4+e*.9,1.5,2.6,"#ffffff",8);for(let e of[-5,-2,3.4,6])gs(n,e,3.2,-1);n.box(7,1.3,.14,0,4.2,4.6,us).sign("MEETINGS",6.6,1.1,us,"#ffffff",0,4.85,4.7);for(let e of[-7.6,7.6])vn(n,e,6,.15,1.2)}function bx(n,t){if(!t){ve(n),n.box(9,4.1,6.4,-1,.15,-3,"#b85c3c"),n.at(-1,0,-3,0,e=>{e.roof(9,6.4,4.2,"#f3ead6").ac(-2,4.7,-1).at(4.5,0,0,Z/2,i=>i.win(0,1,.02,2,1.9))}),n.store(5,-2.4,.15,.25,tt).door(1.6,.15,.25,"#2f5d46").sign("BISTRO",3.6,.8,"#3a2a22","#ffd98a",-1,4.75,.62),n.table(-4,4,.15,tt).table(1,4.6,.15,tt).parasol(-4,4,tt,.15),vn(n,6,2,.15);return}ve(n),n.box(12,4.3,8,-2,.15,-3,"#b85c3c"),n.at(-2,0,-3,0,e=>e.roof(12,8,4.4,"#f3ead6").ac(-3,4.9,-1).cyl(.4,.4,1.4,3,4.9,-2,"#9aa3a6").cyl(.6,.6,.2,3,6.3,-2,"#7b8589").at(6,0,0,Z/2,i=>i.win(-1.8,1,.02,1.7,1.9).win(1.8,1,.02,1.7,1.9))),n.store(4.6,-5.4,.15,1.05,tt).store(4.6,1.4,.15,1.05,tt).door(-2,.15,1.05,"#2f5d46").sign("BISTRO",4.4,1.1,"#3a2a22","#ffd98a",-2,4.95,1.4,0),n.box(17,.1,5.4,0,.15,4.6,"#a98560");for(let e of[-6,-1.5,3,7])n.table(e,4.8,.25,Se([tt,Yt]));n.parasol(-6,4.8,tt,.25).parasol(3,4.8,tt,.25);for(let e of[-8.3,8.3])n.cyl(.08,.08,3.6,e,.15,7,"#3a2a22",6);for(let e=0;e<15;e++)n.lamp(.12,-8.3+e*1.186,3.7-.7*Math.sin(e/14*Z),7);n.box(11,.1,7,-2,5.2,-3,yn);for(let e of[-2,2.2])n.table(e,-2,5.3,jt);for(let e of[-7,3])for(let i of[-5.6,-.4])n.box(.16,2.8,.16,e,5.3,i,"#ffffff");for(let e=0;e<9;e++)n.box(.14,.16,6.2,-7+e*1.25,8.1,-3,"#ffffff");for(let e=0;e<8;e++)n.lamp(.12,-6.4+e*1.25,7.9,-.4)}function _x(n,t){if(t){ve(n,14,11,"#a98560");for(let e=0;e<13;e++)n.box(.05,.02,11,-6.5+e*1.08,.15,0,"#8a6a48");n.sides(14,11,(e,i,s)=>{e.box(s,.9,.06,0,.15,i-.1,"#a9d9e0").box(s,.1,.14,0,1.05,i-.1,"#ffffff")}),n.box(5.4,1.1,.8,-3.6,.15,-1.8,"#3a2a22").box(5.7,.12,1.1,-3.6,1.25,-1.7,"#f3ead6").box(5.4,2.4,.5,-3.6,.15,-4.6,"#3a2a22");for(let e=0;e<12;e++)n.cyl(.09,.09,.42,-5.9+e*.42,1.4+e%2*.5,-4.25,Se(["#4f9a4a",jt,tt,"#5fb3c4"]),6);for(let e=0;e<4;e++)n.cyl(.26,.26,.1,-5.6+e*1.35,.85,-.6,tt).cyl(.05,.15,.7,-5.6+e*1.35,.15,-.6,"#cfd6d8",6);for(let e of[-6.4,-.8])for(let i of[-5,-.2])n.box(.2,3.2,.2,e,.15,i,"#ffffff");for(let e=0;e<9;e++)n.box(.18,.22,5.6,-6.4+e*.7,3.35,-2.6,"#ffffff");n.table(2.6,-2.6,.15,Yt).table(5,1.4,.15,Yt).table(1.6,3,.15,tt).parasol(2.6,-2.6,Yt,.15),n.box(4,.45,1,-4.2,.15,4,"#f3ead6").box(4,.9,.3,-4.2,.15,4.6,"#f3ead6").cyl(.6,.6,.4,-4.2,.15,2.4,"#6d7478").lamp(.32,-4.2,.65,2.4);for(let e=0;e<12;e++)n.lamp(.1,-6.4+e*1.16,3.5-.5*Math.sin(e/11*Z),5.2);n.cyl(.07,.07,3.4,6.5,.15,5.2,"#ffffff",6).cyl(.07,.07,3.4,-6.5,.15,5.2,"#ffffff",6).palm(5.8,-4.4,.45,.15),n.box(3.4,.12,2.6,3.4,.15,3.6,"#c9a27a").water(2.6,1.6,4.2,.15,4);return}ve(n,14,11,"#a98560"),n.sides(14,11,(e,i,s)=>e.rail(s,0,.15,i-.1,"#ffffff")),n.box(4,1.1,.8,-3.6,.15,-2.6,"#3a2a22").box(4.3,.12,1.1,-3.6,1.25,-2.5,"#f3ead6").parasol(-3.6,-3.4,tt,.15);for(let e=0;e<3;e++)n.cyl(.26,.26,.1,-4.9+e*1.3,.85,-1.4,tt).cyl(.05,.15,.7,-4.9+e*1.3,.15,-1.4,"#cfd6d8",6);n.table(2.4,-1.6,.15,Yt).table(3.4,2.4,.15,Yt),vn(n,-5.6,3.8,.15),vn(n,5.8,-4.2,.15)}function yx(n,t){if(t){ve(n,18,15,"#8fbf6b"),n.box(11,.5,9,-2,.15,-2.5,"#a98560").box(9.4,3,7,-2,.65,-2.8,"#f6efe0");for(let e of[-6.6,-3.5,-.5,2.6])n.box(.3,3,.3,e,.65,.8,"#6f4428");for(let e of[-5,-2,1])n.pane(e,2.1,.74,2.2,2.3).box(2.3,.08,.1,e,2.1,.78,"#6f4428").box(.08,2.3,.1,e,.95,.78,"#6f4428");n.taper(13.4,11,1.7,8,5.5,-2,3.65,-2.6,"#35584e").box(7,1.1,4.4,-2,5.3,-2.6,"#f6efe0").taper(9.6,7,1.7,3.6,1.2,-2,6.3,-2.6,"#35584e").box(4,.3,.5,-2,8,-2.6,"#6f4428"),n.cyl(2.7,2.9,.3,5.6,.15,3.6,"#9aa19c",14).cyl(2.4,2.4,.06,5.6,.42,3.6,"#5cc3c9",14);for(let e=0;e<9;e++)n.ball(.35+pe()*.2,5.6+2.8*Math.cos(e*.7),.35,3.6+2.8*Math.sin(e*.7),"#8b918d",0);for(let e=0;e<5;e++)n.cyl(.6,.6,.1,-2+e*.4,.15,2.8+e*1,"#d9d4c6",9);for(let e=0;e<12;e++){let i=6+e%6*.45,s=-5+(e>5)*.7;n.cyl(.09,.09,4+pe()*1.4,i,.15,s,"#7fa84a",6).ball(.45,i,4.4+pe(),s,"#6cae4d",0)}n.box(.7,.9,.7,1.8,.15,5.4,"#9aa19c").lamp(.3,1.8,1.25,5.4).taper(1.2,1.2,.5,.2,.2,1.8,1.5,5.4,"#7f8783"),n.tree(-7,5,.7,.15);return}ve(n,18,15,"#8fbf6b"),n.box(9,.3,7,-1.6,.15,-2.6,yn).box(6,2.9,4.4,-2.6,.45,-3.4,"#a86f42");for(let e=0;e<7;e++)n.box(6.04,.06,4.44,-2.6,.8+e*.38,-3.4,"#8a5832");n.taper(7.4,5.8,1.5,4,.3,-2.6,3.35,-3.4,"#35584e").door(-3.8,.45,-1.16,"#6f4428").win(-1.4,1.5,-1.18,1.2,1,{frame:"#6f4428"}).cyl(.2,.2,1.4,-4.4,4,-4,"#7f8783",8),n.cyl(1.7,1.8,.9,4.6,.15,-1,yn,16).cyl(1.5,1.5,.06,4.6,1,-1,"#7ddbe8",16);for(let e=0;e<4;e++)n.cyl(.55,.55,.1,-2.6+e*.5,.15,1.8+e*1.2,"#d9d4c6",9);n.lamp(.26,1.2,1.1,2.2).box(.5,.8,.5,1.2,.15,2.2,"#9aa19c").tree(-7,4,.7,.15).bush(6.6,4.6,.6,.15)}var nf=(n,t,e)=>n.at(t,.4,e,0,i=>i.box(.8,.22,2,0,0,0,"#2c363d").box(.62,.03,1.7,0,.22,.05,"#59656c").box(.08,1.2,.08,-.36,.2,-.8,"#cfd6d8").box(.08,1.2,.08,.36,.2,-.8,"#cfd6d8").box(.9,.4,.1,0,1.3,-.8,"#2c363d")),Eu=(n,t,e)=>n.at(t,.4,e,0,i=>i.add(new Pe(.42,.42,.12,16).rotateZ(Z/2),0,.45,-.5,tt).box(.1,.9,.1,0,.2,.35,"#2c363d").box(.3,.1,.4,0,1.1,.35,"#2c363d").box(.1,1,.1,0,.3,-.4,"#cfd6d8").box(.6,.08,.1,0,1.3,-.4,"#2c363d").box(.7,.08,1.3,0,0,0,"#2c363d")),Au=(n,t,e)=>{n.box(2.6,.1,.5,t,.8,e,"#2c363d").box(2.6,.1,.5,t,1.4,e,"#2c363d").box(.1,1.2,.5,t-1.25,.4,e,"#2c363d").box(.1,1.2,.5,t+1.25,.4,e,"#2c363d");for(let i=0;i<2;i++)for(let s=0;s<4;s++)n.box(.42,.24,.34,t-.95+s*.62,.9+i*.6,e,[tt,jt,Yt,us][s])};function vx(n,t){ve(n);let e="#dfe8d8";if(!t){bs(n,11,8,e,"#6d7a80"),nf(n,-3.6,-3),nf(n,-2.1,-3),Eu(n,-.2,-3),Au(n,3.4,-4.2),n.box(1.8,.06,.8,.6,.4,.8,Yt).box(1.8,.06,.8,3,.4,.8,tt).ball(.45,-3.8,.85,.8,jt,2),vn(n,7,4.4,.15);return}bs(n,16,11,e,"#6d7a80");for(let i=0;i<5;i++)nf(n,-6.4+i*1.5,-4.4);for(let i=0;i<3;i++)Eu(n,2+i*1.3,-4.4);Au(n,-5.6,-.6),n.box(1,.5,2,-2.6,.4,-.4,tt).box(2.2,.08,.08,-2.6,1.7,-1.1,"#cfd6d8").box(.08,1.3,.08,-3.3,.4,-1.1,"#2c363d").box(.08,1.3,.08,-1.9,.4,-1.1,"#2c363d");for(let i of[-3.6,-1.6])n.add(new Pe(.4,.4,.16,14).rotateZ(Z/2),i,1.74,-1.1,"#2c363d");n.box(6,.08,6,4.4,.4,.8,"#2c5d8f");for(let i of[2,6.8])for(let s of[-1.6,3.2])n.box(.2,1.5,.2,i,.4,s,i===s?tt:"#ffffff");for(let i of[.8,1.2,1.6])n.box(4.8,.06,.06,4.4,i,-1.6,"#ffffff").box(4.8,.06,.06,4.4,i,3.2,"#ffffff").box(.06,.06,4.8,2,i,.8,"#ffffff").box(.06,.06,4.8,6.8,i,.8,"#ffffff");n.cyl(.36,.36,1.2,-.2,1.9,1,tt,12).box(.04,1,.04,-.2,3.1,1,"#2c363d");for(let i=0;i<3;i++)n.box(1.8,.06,.8,-6,.4,1.6+i*1,[Yt,jt,tt][i]);for(let i of[-6,-3,0,3,6])n.glow(.2,.08,9,i,3.95,-1);n.box(6,1.3,.14,0,4.2,4.6,tt).sign("FITNESS",5.6,1.1,tt,"#ffffff",0,4.85,4.7);for(let i of[-7.6,7.6])vn(n,i,6,.15,1.2)}function Mx(n,t){if(t){ve(n,18,15,xs);for(let e=1;e<4;e++){let i=e*3;n.box(17.4,.4,14.4,0,i,0,"#c4c6c2"),n.sides(17.4,14.4,(s,r,o)=>s.box(o,.9,.2,0,i+.4,r-.1,e===3?jt:"#e6e4dc"))}for(let e of[-8.3,-2.8,2.8,8.3])for(let i of[-6.8,0,6.8])n.box(.55,9,.55,e,.15,i,"#aeb1ad");for(let e=0;e<6;e++)n.box(.1,.03,4.4,-7+e*2.8,9.4,-4.6,"#ffffff");[[-5.6,tt],[0,"#f4f1ea"],[2.8,"#2c5d8f"]].forEach(([e,i])=>n.at(e,9.4,-4.4,Z/2,s=>je(s,i))),[[-5.4,0],[.2,0],[5.6,0],[-3,1],[3,1]].forEach(([e,i])=>n.at(e,i?3.4:.15,3.4,Z/2,s=>je(s,Se(["#5a6670","#1d8f94","#e9a820","#ffffff"])))),n.box(3,3.4,3,7,9.4,5.4,"#e6e4dc").box(3.3,.3,3.3,7,12.8,5.4,jt).sign("P",1.8,1.8,"#2c5d8f","#ffffff",7,11.2,6.94);return}ve(n,18,15,xs);for(let e=0;e<=5;e++)n.box(.12,.03,5,-7+e*2.8,.15,-3,"#ffffff");[[-5.6,tt],[-2.8,"#ffffff"],[2.8,"#2c5d8f"]].forEach(([e,i])=>n.at(e,.15,-3,Z/2,s=>je(s,i)));for(let e of[-7.4,0,7.4])n.box(.3,3.2,.3,e,.15,-5.8,"#cfd6d8");n.slab([[-3.6,0],[3.2,.9],[3.2,1.2],[-3.6,.3]],16,0,0,0,Yt).fixLast(0,3.3,-3),n.box(.24,3,.24,7.6,.15,5,"#cfd6d8").sign("P",1.5,1.5,"#2c5d8f","#ffffff",7.6,3.4,5.2,.16).hedge(12,.8,-1.6,6.6,.15)}function Sx(n,t){ve(n,18,15,"#8fcb6b");let e="#a86bc8";if(n.box(t?7:6,3.2,t?7:5.4,-4.8,.15,-3.2,"#fbe3a0"),n.at(-4.8,0,-3.2,0,s=>{let r=t?7:6,o=t?7:5.4;s.hip(r+1,o+1.01,2,.3,0,3.35,0,tt).door(-1.4,.15,o/2+.02,Yt).win(1.2,1,o/2+.02,1.7,1.4,{frame:"#ffffff"}).at(r/2,0,0,Z/2,a=>a.win(-1.1,1,.02,1.3,1.4).win(1.1,1,.02,1.3,1.4))}),n.cyl(1.7,1.8,.3,3.2,.15,4.4,yn,6).cyl(1.5,1.5,.06,3.2,.4,4.4,"#f0dca4",6).cone(.3,.4,3.4,.45,4.2,"#e2c27c",8).cyl(.16,.12,.3,2.7,.45,4.8,tt,8),(s=>{n.at(s,.15,-4.6,0,r=>{for(let o of[-1.8,1.8])r.slab([[-.9,0],[-.75,0],[.08,2.8],[-.08,2.8]],.12,0,0,0,Yt).fixLast(o,0,0).slab([[.9,0],[.75,0],[-.08,2.8],[.08,2.8]].reverse(),.12,0,0,0,Yt).fixLast(o,0,0);r.box(3.8,.14,.14,0,2.75,0,Yt);for(let o of[-.8,.8])r.box(.7,.08,.3,o,.7,0,tt).box(.04,2,.04,o-.3,.75,0,"#55606a").box(.04,2,.04,o+.3,.75,0,"#55606a")})})(4.4),t){n.box(7.4,.06,5,3.6,.15,0,"#e9b36b");for(let[s,r]of[[1.4,tt],[5,e]]){for(let o of[-.8,.8])for(let a of[-.8,.8])n.box(.16,3.4,.16,s+o,.15,a,"#ffffff");n.box(1.9,.14,1.9,s,1.7,0,jt).cone(1.6,1.4,s,3.5,0,r,4)}n.box(1.8,.14,.9,3.2,1.7,0,yn),n.at(5,0,1,-Z/2,s=>s.slab([[0,0],[2.6,-1.5],[2.6,-1.3],[0,.2]],.8,0,1.75,0,Yt));for(let s=0;s<5;s++)n.box(.7,.08,.12,.2,.4+s*.32,0,"#ffffff");n.cyl(1.6,1.6,.16,-3.2,.3,4.6,"#ffffff",18).cyl(1.62,1.62,.08,-3.2,.4,4.6,e,18);for(let s=0;s<4;s++)n.box(.08,.7,.08,-3.2+Math.cos(s*1.57)*1.2,.46,4.6+Math.sin(s*1.57)*1.2,tt);for(let s of[4.6,8])n.box(.16,2.6,.16,s,.15,6.4,"#ffffff");n.box(4.4,1.2,.16,6.3,1.9,6.4,e).sign("KIDS CLUB",4.2,1,e,"#ffffff",6.3,2.5,6.5),Aa(n,-8,1.6,.15)}for(let s=0;s<15;s++)n.box(.7,.9,.12,-8+s*1.15,.15,7.2,[tt,jt,Yt,e][s%4]);n.tree(-7.8,4.6,.7,.15)}function wx(n,t){ve(n);let e=t?"#22394a":"#3f5a53",i=t?"#a5673f":"#c49a6c";if(!t){bs(n,11,8,e,"#7a4f35",0,-1,"#d9a441"),Ma(n,2.8,-2.6,-3.4,0,i),Ma(n,2.8,-2.6,.4,Z,i),n.box(1.6,.4,.9,-2.6,.4,-1.5,"#3a2a22"),Ca(n,3,.8,3.2,.4,-3.6,"#3a2a22",Tu);for(let s=0;s<3;s++)n.cyl(.24,.24,.08,2.2+s,1.1,-2.4,i,10).cyl(.04,.14,.7,2.2+s,.4,-2.4,jt,6);gs(n,-2.6,2.9,-1.5),gs(n,3.2,2.9,-3.2),vn(n,4.6,1.6),vn(n,-7,4.4,.15);return}bs(n,16,11,e,"#7a4f35",0,-1,"#d9a441"),n.box(6.4,.03,4.6,-4,.4,-.6,"#8c2f3c"),Ma(n,3.4,-4,-2.6,0,i),Ma(n,3.4,-4,1.4,Z,i),Vi(n,-6.6,-.6,Z/2,i),Vi(n,-1.4,-.6,-Z/2,i),n.box(2,.4,1,-4,.4,-.6,"#3a2a22"),Ca(n,5.6,.9,4,.4,-4,"#3a2a22",Tu),n.box(5.6,2.8,.4,4,.4,-6,"#3a2a22");for(let s=0;s<3;s++){n.glow(5.2,.05,.2,4,1.35+s*.7,-5.72);for(let r=0;r<12;r++)n.cyl(.08,.08,.36,1.6+r*.43,1.4+s*.7,-5.72,Se(["#4f9a4a",jt,tt,"#5fb3c4"]),6)}for(let s=0;s<5;s++)n.cyl(.24,.24,.08,1.9+s*1.05,1.1,-2.8,i,10).cyl(.04,.14,.7,1.9+s*1.05,.4,-2.8,jt,6);n.at(4.6,.4,1.2,-.4,s=>s.slab([[-1.2,0],[1.1,0],[1.1,.7],[.2,1.6],[-1.2,1.5]].map(([r,o])=>[r,-o]),.35,0,0,0,"#1c2328"));{let s=n.b.pop();s.applyMatrix4(n.m.clone().invert()),s.computeBoundingBox();let r=s.boundingBox.getCenter(new O);s.translate(-r.x,-r.y,-r.z),s.rotateX(-Z/2),s.translate(4.6,1.3,1.2),s.applyMatrix4(n.m),n.b.push(s)}n.box(.12,.8,.12,3.8,.4,.7,"#1c2328").box(.12,.8,.12,5.4,.4,.7,"#1c2328").box(.12,.8,.12,4.6,.4,2,"#1c2328").box(1.7,.08,.4,4.6,1.2,2.5,"#ffffff").box(1,.5,.45,4.6,.4,3.2,"#1c2328");for(let[s,r]of[[-4,-.6],[3,-3.4],[5,-3.4],[4.6,1.2]])gs(n,s,3,r,.28);n.box(7,1.2,.14,0,4.2,4.6,"#22394a").sign("LOUNGE",6.6,1,"#22394a","#f3d58c",0,4.8,4.7);for(let s of[-7.6,7.6])n.topiary(s,6,.9,.15)}function Tx(n,t){if(!t){ve(n),n.box(16,4.4,10,0,.15,-2,"#e9e4d8").box(16.3,.4,10.3,0,4.5,-2,Ke),n.at(0,4.9,-2,0,r=>{r.add(new Pe(4.6,4.6,14.6,20,1,!1,0,Z).rotateZ(Z/2).scale(1,.62,1),0,0,0,"#5f8fae");for(let o=0;o<7;o++)r.add(new ln(4.65,.13,5,16,Z).scale(1,.62,1).rotateY(Z/2),-7.2+o*2.4,0,0,"#ffffff")});for(let r=0;r<7;r++)r!==3&&n.pane(-6.6+r*2.2,2.3,3.06,1.8,3.2).box(.2,4.2,.4,-7.7+r*2.2,.15,3.1,Ke);n.box(4.4,.35,3,0,3.7,4.4,Ke).pane(0,1.7,3.07,2.4,2.8).box(.1,2.8,.1,0,.3,3.12,"#ffffff").sign("BALLROOM",4.2,.8,Ke,"#ffffff",0,4.5,5.6,.1);for(let r of[-7.5,-5,5,7.5])n.box(1.4,.7,1.4,r,.15,5.8,"#c9c1b0").bush(r,5.8,.75,.7,"#ffffff");n.sides(16,10,(r,o,a)=>{for(let c of[-3,0,3])r.win(c,1.3,o+.02,1.6,1.9)},"n");return}ve(n,18,15,"#e7dcc6");let e="#f1e3c6",i="#ffffff",s="#d9a441";n.box(16,7,10,0,.15,-2,e).box(16.3,.9,10.3,0,.15,-2,"#cdb88d").box(17,.5,11,0,7,-2,i).box(16,.8,10,0,7.5,-2,e).box(16.4,.2,10.4,0,8.3,-2,i),n.at(0,0,-2,0,r=>{r.sides(16,10,(o,a,c,l)=>{let f=l==="s"||l==="n"?5:3;for(let d=0;d<f;d++){let u=(d-(f-1)/2)*3;l==="s"&&!u||o.arch(u,1.2,a+.03,1.8,3.4,i).box(.4,6,.25,u+1.5,.9,a+.05,i).box(.4,6,.25,u-1.5,.9,a+.05,i)}}),r.cyl(3.9,4.1,1.6,0,8.4,0,i,24);for(let o=0;o<12;o++)r.at(0,0,0,o*Z/6,a=>a.pane(0,9.2,4.12,1.1,1));r.dome(3.9,0,10,0,"#4f9187");for(let o=0;o<8;o++)r.at(0,10,0,o*Z/4,a=>a.add(new ln(3.92,.08,5,12,Z/2),0,0,0,s));r.finial(0,13.8,0,1.1).glow(15.8,.1,.1,0,6.88,5.4);for(let o of[-7.6,7.6])for(let a of[-4.6,4.6])r.finial(o,8.5,a,.9)});for(let r of[-2.6,2.6])n.cyl(.3,.35,4.6,r,.5,5,i,12);n.box(7,.35,3,0,.15,4.6,i).box(6.6,.7,3,0,5.1,4.4,i).box(6.8,.2,3.2,0,5.8,4.4,s).arch(0,.5,3.06,2,2.8,s).lamp(.34,0,4.3,4.4).sign("BALLROOM",5,.6,e,"#6b4a1e",0,5.45,5.94).box(2.4,.05,3,0,.16,6,"#8c2f3c");for(let r of[-7.4,-5,5,7.4])n.topiary(r,5.6,.8,.15)}var Sa=["#e4586a","#f0b429","#ffffff","#a86bc8","#f08aa8"],sf=(n,t,e,i,s,r=.15,o=1.7)=>{n.box(t,.4,e,i,r,s,"#a8653f").box(t-.2,.06,e-.2,i,r+.38,s,"#5a3d2a");for(let a=0;a<t*e*o;a++){let c=i+(pe()-.5)*(t-.4),l=s+(pe()-.5)*(e-.4),f=.2+pe()*.35;n.cyl(.03,.03,f,c,r+.42,l,"#3f8a4d",4).ball(.15+pe()*.07,c,r+.5+f,l,Se(Sa),0)}},Ex=(n,t,e,i,s,r,o=9)=>{for(let a=0;a<=o;a++){let c=a/o;n.lamp(.1,t+(i-t)*c,r-.6*Math.sin(c*Z),e+(s-e)*c)}};function Ax(n,t){let e="#c27a55";if(!t){ve(n,18,15,"#7cbc5b"),n.box(11,.1,8,-1,.15,-1,e);for(let r=0;r<10;r++)n.box(11,.02,.06,-1,.25,-4.6+r*.8,"#a8643f");for(let r=0;r<5;r++)n.cyl(.6,.6,.08,-1+Math.sin(r)*.3,.15,3.8+r*.85,"#d9d4c6",9);for(let r=0;r<10;r++)n.box(.1,2.6,.08,-6+r*1.1,.2,-5.1,"#ffffff");for(let r=0;r<4;r++)n.box(10.1,.1,.08,-1,.7+r*.6,-5.06,"#ffffff");for(let r=0;r<34;r++)n.ball(.24+pe()*.2,-6+pe()*10,.5+pe()*2.3,-4.95,r%3?"#4f9a4a":Se(Sa),0);sf(n,1.3,7,-7.4,-1),sf(n,1.3,7,5.4,-1),n.table(-3.6,-1.8,.25,"#2f5d46").table(1.6,-2,.25,"#2f5d46").table(-1,1.4,.25,"#2f5d46").parasol(-3.6,-1.8,"#2f5d46",.25).tree(7.4,-5,.8,.15);for(let[r,o]of[[-6.2,2.8],[4.2,2.8]])n.cyl(.07,.07,3.5,r,.15,o,"#2c363d",6);Ex(n,-6.2,2.8,4.2,2.8,3.6,11),n.cyl(.12,.3,.9,6.4,.15,4.6,"#e9e4da",10).cyl(.65,.3,.22,6.4,1.05,4.6,"#e9e4da",16).cyl(.52,.52,.03,6.4,1.25,4.6,"#5cc3d6",16);for(let r=0;r<5;r++)n.bush(-7.6+r*1.1,6.4,.42,.15,Se(Sa));return}ve(n,18,15,"#7cbc5b");let i="#eadfc6",s="#ffffff";n.hedge(17.4,.7,0,-7,.15).hedge(.7,13.4,-8.5,0,.15).hedge(6,.7,-5.7,7,.15).hedge(6,.7,5.7,7,.15),n.box(2.2,.06,14,0,.15,.2,i).box(16.2,.06,2,0,.15,.6,i).cyl(3.2,3.2,.07,0,.15,.6,i,28),n.at(-4.9,0,-3.7,0,r=>{r.cyl(2.7,2.8,.4,0,.15,0,"#e9e4da",8).box(1.4,.2,.7,1.6,.15,2.2,"#e9e4da");for(let o=0;o<8;o++){let a=(o+.5)*Z/4;r.cyl(.11,.11,2.8,2.35*Math.sin(a),.5,2.35*Math.cos(a),s,8),o!==0&&r.at(0,0,0,o*Z/4,c=>c.box(1.8,.08,.08,0,1.3,2.2,s).box(1.8,.5,.04,0,.6,2.2,s))}r.cyl(2.8,2.8,.25,0,3.3,0,s,8).cone(3.1,1.9,0,3.55,0,"#4f9187",8).finial(0,5.3,0,.8).lamp(.22,0,3,0),r.cyl(.5,.5,.08,0,1.2,0,s,12).cyl(.06,.16,.7,0,.5,0,"#55606a",6)}),n.at(4.7,0,-3.4,0,r=>{let o=new Pe(1,1,.1,26);o.scale(3.2,1,2.3),r.add(o,0,.2,0,"#4fb0cf");for(let a=0;a<20;a++){let c=a*Z/10;r.ball(.32+pe()*.16,3.25*Math.cos(c),.4,2.35*Math.sin(c),Se(["#9aa19c","#8b918d","#b0b5ae"]),0)}for(let[a,c]of[[-2,.6],[-1.4,-1],[2,.9],[1.8,-.7]])r.cyl(.4,.4,.03,a,.27,c,"#4f9a4a",10).ball(.14,a,.38,c,"#f08aa8",0);r.slab([[-2.9,0],[-1.4,.75],[0,1],[1.4,.75],[2.9,0],[2.9,-.2],[1.4,.55],[0,.8],[-1.4,.55],[-2.9,-.2]].reverse(),1.3,0,0,0,tt);{let a=r.b[r.b.length-1];a.applyMatrix4(r.m.clone().invert()),a.rotateY(Z/2),a.translate(0,.3,0),a.applyMatrix4(r.m)}for(let a of[-.6,.6])for(let c of[-2.2,-1.1,0,1.1,2.2])r.box(.1,.8,.1,a,1.2-c*c*.16,c,tt)}),n.cyl(1.5,1.6,.5,0,.2,.6,"#e9e4da",20).cyl(1.25,1.25,.05,0,.67,.6,"#4fb0cf",20).cyl(.3,.5,1,0,.6,.6,"#e9e4da").cyl(.75,.2,.3,0,1.6,.6,"#e9e4da",14).finial(0,1.8,.6,.8);for(let[r,o]of[[-5.4,3.9],[5,3.9]])sf(n,4.8,2.6,r,o,.15,2.2),n.topiary(r,o,.7,.5);for(let r=0;r<4;r++){let o=3.6+r*1.1;n.box(.14,2.7,.14,-1.35,.15,o,s).box(.14,2.7,.14,1.35,.15,o,s).at(0,2.8,o,0,a=>a.add(new ln(1.35,.09,5,12,Z),0,0,0,s));for(let a=0;a<11;a++){let c=a*Z/10;n.ball(.22+pe()*.14,1.4*Math.cos(c),2.85+1.4*Math.sin(c),o+(pe()-.5)*.7,a%2?"#4f9a4a":Se(Sa),0)}}for(let[r,o]of[[-2.7,2.2],[2.7,2.2],[-2.7,-1],[2.7,-1]])n.cyl(.06,.12,1.6,r,.15,o,"#2c363d",6).lamp(.2,r,1.95,o);for(let r of[-1,1])n.at(r*7.3,.2,.6,-r*Z/2,o=>{o.box(1.8,.1,.5,0,.4,0,yn).box(1.8,.5,.08,0,.6,-.26,yn).box(.1,.4,.5,-.8,0,0,"#2c363d").box(.1,.4,.5,.8,0,0,"#2c363d")})}var rf=(n,t,e)=>{n.cyl(.05,.3,1.7,t,.15,e,"#55606a",8);for(let i=0;i<3;i++)for(let s=0;s<4;s++)n.at(t,.65+i*.45,e,s*Z/2+.4,r=>r.box(.34,.3,.03,0,0,.24,Se([tt,jt,Yt,"#ffffff","#5fb3c4"])))},qr=(n,t,e,i,s,r,o)=>n.box(t,t*.8,t,e,i,s,r).box(t+.03,t*.82,t*.18,e,i,s,o).box(t*.18,t*.82,t+.03,e,i,s,o).ball(t*.14,e-t*.12,i+t*.9,s,o,1).ball(t*.14,e+t*.12,i+t*.9,s,o,1);function Cx(n,t){let e="#2f4a5e";if(!t){ve(n),n.box(8.4,3.7,6.4,0,.15,-2,ms).box(8.6,.8,6.6,0,.15,-2,e),n.at(0,0,-2,Z/2,i=>i.slab([[-3.9,0],[3.9,0],[0,2.7]],9.4,0,3.8,0,tt));for(let i=0;i<9;i++)n.at(-4.2+i*1.05,0,-2,Z/2,s=>s.slab([[-3.98,.05],[0,2.86],[3.98,.05],[3.8,-.03],[0,2.66],[-3.8,-.03]],.1,0,3.8,0,"#b8321f"));n.at(-1.6,0,1.4,0,i=>{i.box(4.2,.9,1.2,0,.15,.3,e).box(4.4,.16,1.4,0,1.05,.3,"#ffffff").pane(0,2.1,.92,3.9,1.9).box(4.4,.2,1.4,0,3.05,.3,"#ffffff");for(let r of[-2,-.7,.7,2])i.box(.12,1.9,.14,r,1.15,.92,"#ffffff");i.at(2.02,0,.3,Z/2,r=>r.pane(0,2.1,.02,1.1,1.9));let s=7;for(let r=0;r<s;r++)i.slab([[0,0],[1.3,-.6],[1.3,-.85],[0,-.2]],4.6/s,0,0,0,r%2?tt:"#ffffff").fixLast(-2.3+(r+.5)*4.6/s,4,.8)}),n.door(2.6,.15,1.24,tt).lamp(.16,3.7,2.8,1.5),n.at(0,0,-2,Z/2,i=>i.win(0,1.5,4.22,1.8,1.4)),n.box(3.6,.9,.14,2.2,3.1,1.95,e).sign("GIFTS",3.4,.75,e,"#ffdf95",2.2,3.55,2.04),n.box(1.4,3,1.1,-2.4,4.2,-3.2,"#a8553f").box(1.6,.2,1.3,-2.4,7.2,-3.2,ms),rf(n,5.4,2.4),qr(n,.8,-5.6,.15,1.6,Yt,jt),qr(n,.55,-5.4,.15,2.7,jt,tt),n.box(1.5,.05,1.2,2.6,.15,2.4,"#8c2f3c"),vn(n,4.2,1.9,.15,.9),n.tree(-7.2,-4,.7,.15);return}ve(n),n.box(15,4.6,9,0,.15,-2.2,ms).box(15.3,.8,9.3,0,.15,-2.2,e).box(15.6,.4,9.6,0,4.7,-2.2,"#ffffff").box(15,.1,9,0,5.1,-2.2,"#8b8f90").at(0,0,-2.2,0,i=>{i.sides(15.6,9.6,(s,r,o)=>{s.box(o,.7,.2,0,5.05,r-.1,e)}),i.at(7.5,0,0,Z/2,s=>{for(let r of[-2.6,0,2.6])s.arch(r,1.2,.03,1.6,1.9,"#ffffff")}).at(0,0,0,Z,s=>{for(let r of[-5,-1.7,1.7,5])s.win(r,1.4,4.52,1.8,1.9)})});for(let i of[-5,5])n.store(4.4,i,.75,2.4,tt,"#ffffff",2.4);n.box(5.6,7.2,3,0,.15,1.6,"#ffffff").pane(0,2.4,3.13,4.4,3.9).pane(0,5.6,3.13,4.4,1.6);for(let i of[-2.2,-.75,.75,2.2])n.box(.14,6.2,.16,i,.4,3.16,e);n.box(4.6,.3,.2,0,4.4,3.18,e).add(new Pe(2.8,2.8,3.2,22,1,!1,-Z/2,Z).rotateX(-Z/2),0,7.35,1.6,"#8fc4d4").at(0,7.35,0,0,i=>{for(let s of[.02,1.6,3.2])i.add(new ln(2.85,.13,5,20,Z),0,0,s,"#ffffff");for(let s=1;s<6;s++){let r=-2.8+s*.933;i.box(.07,Math.sqrt(2.8*2.8-r*r),.05,r,0,3.22,e)}}),n.box(6.4,1.3,.3,0,5.1,3.5,e).box(6.6,.12,.4,0,6.4,3.5,jt).box(6.6,.12,.4,0,5,3.5,jt).sign("GIFTS",6,1.1,e,"#ffdf95",0,5.75,3.67);for(let i=0;i<9;i++)n.lamp(.12,-2.8+i*.7,6.62,3.6);n.at(4.8,5.2,-3,0,i=>{i.cyl(1.9,2.2,.8,0,0,0,yn,20).cyl(1.95,1.95,.15,0,.8,0,jt,20).cyl(1.7,1.7,.12,0,.95,0,"#ffffff",20).cyl(.34,.44,1.9,.3,1,0,"#ffffff",12).cyl(.4,.42,.4,.3,1.5,0,tt,12).cyl(.36,.38,.4,.3,2.3,0,tt,12).cone(.5,.5,.3,3,0,tt,12).pine(-.8,.1,.3,1).pine(.2,-1,.24,1),i.lamp(.2,.3,2.95,0);for(let s=0;s<10;s++)i.at(0,2.35,0,s*Z/5,r=>r.add(new ln(1.85,.035,4,20,Z*1.32).rotateZ(-Z*.16),0,0,0,"#d5eef5"));for(let s=0;s<26;s++){let r=pe()*6.28,o=pe()*1.4;i.ball(.07,o*Math.cos(r),1.3+pe()*2.2,o*Math.sin(r),"#ffffff",0)}}),n.ac(-4.6,5.2,-4),rf(n,-3.3,4.6),rf(n,3.3,4.6),qr(n,1.1,-7,.15,4.4,tt,jt),qr(n,.7,-5.9,.15,5.2,Yt,"#ffffff"),qr(n,.6,-6.9,1.03,4.4,jt,tt),n.box(2.6,.05,3,0,.15,5,"#8c2f3c"),Aa(n,7,4.6,.15);for(let i of[-1.9,1.9])n.topiary(i,6.3,.7,.15)}var Rx={bfast:["Breakfast room",mx],pool:["Pool",gx],conf:["Meeting rooms",xx],dine:["Restaurant",bx],roof:["Rooftop bar",_x],spa:["Spa",yx],gym:["Gym",vx],park:["Parking garage",Mx],kids:["Kids club",Sx],lounge:["Executive lounge",wx],ball:["Ballroom",Tx],garden:["Garden terrace",Ax],shop:["Gift shop",Cx]},bf={motelWorn:["Worn motel","Starter",n=>Su(n,!1)],motelNew:["Refreshed motel","Starter",n=>Su(n,!0)],inn:["Corner inn","Starter",Fg],business:["Business hotel","Starter",Bg],grand:["Palace hotel","Old money",Vg],chateau:["Chateau","Old money",Hg],manor:["Country manor","Old money",Gg],gatehouse:["Gatehouse inn","Old money",Qg],skybridge:["Sky pool towers","Modern",Wg],stacked:["Stacked boutique","Modern",Xg],designMotel:["Design motel","Modern",tx],deco:["Art deco tower","City style",Yg],corner:["Corner hotel","City style",kg],walkUp:["Walk-up hotel","City style",ex],resort:["Beach tower","Resort",zg],palazzo:["Mediterranean palace","Resort",Zg],lodge:["Mountain lodge","Alpine",Jg],skiInn:["Ski inn","Alpine",$g],summitLodge:["Summit lodge","Alpine",qg],bungalows:["Beach bungalows","Resort",nx],officeShop:["Rooms above a shop","Your office",ix],officeFloor:["A floor downtown","Your office",sx],towerRent:["Tower, rented","Your office",n=>wu(n,!1)],towerOwn:["Tower, bought","Your office",n=>wu(n,!0)],bank:["Bank","Places",rx],chalet:["Ski chalet","Places",Kg],clockHall:["Clock hall","Places",jg],ballpark:["Ballpark","Places",fx],auction:["Auction house","Places",ax],cityHall:["City hall","Places",ox],library:["Library you gave","Places",cx],hospital:["Hospital wing you gave","Places",lx],ribbon:["Ribbon cutting","Big moments",hx],moving:["Moving day","Big moments",ux],signLift:["Your sign goes up","Big moments",dx],...Object.fromEntries(Object.entries(Rx).flatMap(([n,[t,e]])=>[[n,[t,"Add-ons",i=>e(i,!1)]],[n+"2",[t+", improved","Add-ons",i=>e(i,!0)]]])),cafe:["Coffee house","Buildings",n=>{ve(n,12,14),n.box(10,7.6,9,0,.15,-1.5,"#5b7f86").box(10.2,.4,9.2,0,4,-1.5,"#f3ead6"),n.at(0,0,-1.5,0,t=>t.roof(10,9,7.7,"#f3ead6").grid(10,9,4.2,1,3,{gap:3,ww:1.5,wh:1.8}).ac(-2,8.2,-1)),n.store(4.6,-2.2,.15,3.05,"#8a5a34").store(1.9,3.8,.15,3.05,"#8a5a34").door(1.55,.15,3.05,"#8a5a34").sign("COFFEE",4,.8,"#3a2a22","#fff3cf",-2,4.75,3.2),n.table(-3.6,5,.15,"#8a5a34").table(0,5.2,.15,"#8a5a34").parasol(-3.6,5,"#8a5a34",.15),n.cyl(.6,.45,1.1,3.4,8.8,1.6,"#ffffff",16).cyl(.5,.5,.05,3.4,9.85,1.6,"#6b3f22",16).add(new ln(.32,.09,6,12),4.1,9.35,1.6,"#ffffff").box(1.6,.15,1.6,3.4,8.65,1.6,"#8a5a34"),n.bush(4.8,4.2,.5,.15,"#f0b429")}],shops:["Row of shops","Buildings",n=>{ve(n,26,15),[[-8.5,8,7.4,"#d98f6c",tt,"BOOKS"],[0,9,10.4,"#e8d7b4",Yt,"MARKET"],[8.6,8.2,7.4,"#8fa7b5","#2c5d8f","FLOWERS"]].forEach(([t,e,i,s,r,o],a)=>n.at(t,0,-1.5,0,c=>{c.box(e,i,10,0,.15,0,s).box(e+.1,.4,10.1,0,3.9,0,"#f3ead6").grid(e,10,4.1,i>9?2:1,3,{gap:2.4,ww:1.2,wh:1.7,on:"sn"+(a===2?"e":a?"":"w")}).roof(e,10,i+.1,"#f3ead6"),c.ac(pe()*3-1.5,i+.55,-2),c.store(e-2.6,-.9,.15,5.05,r).door(e/2-1,.15,5.05,r).sign(o,3.6,.7,r,"#ffffff",-.6,4.65,5.2)}));for(let t=0;t<4;t++)n.box(1,.5,.7,6+t*1.2,.15,5.6,"#8a5a34").bush(6+t*1.2,5.6,.4,.6,["#e4586a","#f0b429","#ffffff","#a86bc8"][t]);for(let t=0;t<3;t++){n.box(1,.7,.8,-2.6+t*1.2,.15,5.6,"#a98560");for(let e=0;e<6;e++)n.ball(.17,-2.9+t*1.2+e%3*.3,.95,5.45+(e>2)*.3,[tt,"#f08a24","#79b34a"][t],0)}}],townhouses:["Townhouses","Buildings",n=>{ve(n,26,15),["#b8674a","#d9b778","#8f5a48","#a9b5a0"].forEach((t,e)=>n.at(-9.6+e*6.4,0,-1.5,0,i=>{let s=10.6+e%2*.8;i.box(6.3,s,10,0,.15,0,t).box(6.4,.9,10.1,0,.15,0,"#cfc4b0").box(6.5,.5,10.4,0,s,0,"#f3ead6").box(6,.2,9.6,0,s+.5,0,"#777d80");for(let r=0;r<3;r++)r?i.win(-1.7,1.9+r*3.2,5.02,1.2,1.8).win(1.7,1.9+r*3.2,5.02,1.2,1.8):i.win(1.3,1.9,5.02,1.8,1.9).box(2.2,.4,.4,1.3,1.4,5.3,"#6f4428").bush(.8,5.4,.3,1.7,"#e4586a").bush(1.8,5.4,.3,1.7,"#e4586a"),i.at(0,0,0,Z,o=>o.win(-1.5,1.9+r*3.2,5.02,1.2,1.6).win(1.5,1.9+r*3.2,5.02,1.2,1.6));i.door(-1.7,1.2,5.05,Se([tt,"#2f5d46",Ke])).box(2.2,.3,1,-1.7,3.8,5.4,"#f3ead6");for(let r=0;r<4;r++)i.box(1.7,.28,.4,-1.7,.15+(3-r)*.26,5.2+r*.4,"#d9d2c5").box(1.7,(3-r)*.26,.4,-1.7,.15,5.2+r*.4,"#c9c1b2");i.box(.9,1.7,.9,2,s+.5,-3,"#8f4731").lamp(.14,-.75,3,5.3),e===3&&i.at(0,0,0,Z/2,r=>{for(let o=0;o<3;o++)r.win(-2,1.9+o*3.2,3.17,1.2,1.7).win(2,1.9+o*3.2,3.17,1.2,1.7)})}));for(let t of[-6.4,0,6.4])n.tree(t,6,.7,.15)}],office:["Office tower","Buildings",n=>{ve(n,20,18);let t=14;n.box(15,t*3.1+5,13,0,.15,-1,"#4b7c98").box(16,4.6,14,0,.15,-1,"#dfe8ea"),n.at(0,0,-1,0,e=>{e.sides(15,13,(i,s,r)=>{let o=Math.round(r/1.9);for(let a=0;a<t;a++){i.box(r+.2,.28,.3,0,5+a*3.1,s,"#dfe8ea");for(let c=0;c<o;c++)i.pane((c-(o-1)/2)*r/o,6.8+a*3.1,s+.04,r/o-.25,2.4)}for(let a=0;a<=o;a++)i.box(.14,t*3.1,.26,-r/2+a*r/o,5,s,"#dfe8ea")}),e.roof(15,13,t*3.1+5.1,"#dfe8ea").ac(-3,t*3.1+5.6,-2).ac(0,t*3.1+5.6,-2).box(5,2.4,4,3.6,t*3.1+5.5,-1,"#b7c4c8").cyl(.08,.14,7,4,t*3.1+7.9,-1,tt,6).lamp(.2,4,t*3.1+15,-1),e.sides(16,14,(i,s,r)=>{for(let o=0;o<4;o++)i.pane((o-1.5)*r/4,2.4,s+.04,r/4-.5,3.6)})}),n.box(5,.3,2.6,0,3.6,7.2,Ke);for(let e of[-7.5,7.5])n.box(2,.6,2,e,.15,7.7,"#c9c1b0").tree(e,7.7,.65,.6)}],flats:["Apartments","Buildings",n=>{ve(n,22,17,"#8fbf6b"),n.box(22,.06,3,0,.15,6.9,ti).box(18,19.4,11,0,.15,-1.5,"#e2c9a6").box(18.2,.8,11.2,0,.15,-1.5,"#b99a70"),n.at(0,0,-1.5,0,t=>{t.grid(18,11,.6,6,3.15,{gap:3,ww:1.4,wh:1.7,on:"enw"}).roof(18,11,19.5,"#a5583c").ac(3,20,-2);for(let e=0;e<6;e++)for(let i=0;i<5;i++){let s=-7.2+i*3.6,r=.5+e*3.15;!e&&i===2||(e&&i%2===0?(t.box(3.1,.2,1.5,s,r,6.2,"#f7f0e2").rail(3,s,r+.2,6.85,"#a5583c").pane(s,r+1.3,5.54,1.9,2.2).box(.08,2.2,.1,s,r+.2,5.56,"#fff"),pe()>.4&&t.bush(s+1,6.4,.3,r+.2,Se(["#e4586a","#f0b429"]))):t.win(s,r+1,5.52,1.4,1.7))}t.cyl(1.7,1.7,2.6,-5.5,21,-1.5,"#a98560",14).add(new Rn(2,1.2,14),-5.5,24.2,-1.5,"#6f5a44");for(let[e,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.box(.2,1.4,.2,-5.5+e,19.8,-1.5+i,"#6f4428");t.door(-.55,.3,5.6,"#2f5d46").door(.55,.3,5.6,"#2f5d46").box(3.6,.3,1.8,0,2.9,6.3,"#a5583c")}),n.tree(-9,6,.8,.15).tree(9,6,.75,.15)}],gas:["Gas station","Buildings",n=>{ve(n,24,17,xs),n.box(9,3.9,6.5,-6,.15,-4.6,"#f3ead6").box(9.4,.8,6.9,-6,4,-4.6,tt).ac(-7,4.8,-5).pane(-7.4,2,-1.3,4.4,2.4).box(.1,2.4,.1,-7.4,.8,-1.27,"#fff").door(-3.4,.15,-1.25,Ke).sign("SNACKS",3.6,.6,tt,"#fff3cf",-6.6,4.4,-1.13),n.box(14,.9,8,3.6,5,2.4,"#ffffff").box(14.1,.35,8.1,3.6,5.15,2.4,tt);for(let t of[-.6,7.8]){n.box(.5,4.9,.5,t,.15,2.4,"#cfd6d8").box(3.4,.2,1.4,t,.15,2.4,"#d9d2c5");for(let e of[-1,1])n.box(.8,1.7,.7,t+e,.35,2.4,tt).box(.6,.5,.74,t+e,1.2,2.4,"#24343f");n.lamp(.25,t+1.5,4.95,2.4).lamp(.25,t-1.5,4.95,2.4)}n.at(3.4,.15,4.6,0,t=>je(t,"#2c5d8f")),n.box(.3,6,.3,10.8,.15,7,"#cfd6d8").box(2.6,2.6,.3,10.2,5.5,7,"#ffffff").sign("GAS",2.4,1.4,tt,"#ffffff",10.2,7.2,7.17,.34)}],sedan:["Car","Vehicles",n=>je(n,tt)],taxi:["Taxi","Vehicles",n=>{je(n,"#f0b51f"),n.box(.35,.25,.9,-.2,1.62,0,"#ffffff");for(let t of[.97,-.97])for(let e=0;e<12;e++)n.box(.18,.14,.02,-1.2+e*.2,.78+e%2*.14,t,"#22272c")}],shuttle:["Hotel shuttle","Vehicles",n=>{n.slab([[-2.9,.4],[2.9,.4],[2.95,1.3],[2.3,2.5],[2.1,2.6],[-2.9,2.6]],2.1,0,0,0,"#ffffff",.08).box(5.7,.35,2.14,0,.85,0,Yt);for(let t of[1.07,-1.07])for(let e=0;e<5;e++)n.box(.85,.8,.04,-2.3+e*.98,1.5,t,"#2b3f4c");n.slab([[2.96,1.35],[2.36,2.42],[2.42,2.44],[3,1.37]],1.8,.02,0,0,"#2b3f4c"),_s(n,1.9,1.05),n.box(.06,.22,.4,2.97,.8,.7,"#fff7d6").box(.06,.22,.4,2.97,.8,-.7,"#fff7d6").box(2.4,.3,1.5,-.6,2.6,0,"#cfd6d8").brand("STARLITE",2.6,.34,Yt,"#ffffff",0,1.03,1.1)}],truck:["Delivery truck","Vehicles",n=>{n.box(4.4,2.5,2.2,-1.1,.75,0,"#f3ead6").box(4.42,.4,2.22,-1.1,1.6,0,"#e07a2e").slab([[1.2,.45],[3,.45],[3.05,1.3],[2.5,2.3],[1.2,2.3]],2,0,0,0,"#e07a2e",.07);for(let t of[1.02,-1.02])n.box(.8,.7,.04,1.9,1.4,t,"#2b3f4c");n.slab([[3.06,1.35],[2.56,2.2],[2.62,2.22],[3.11,1.37]],1.7,.02,0,0,"#2b3f4c").box(6,.25,1.8,-.2,.5,0,"#3a4147"),_s(n,2,1.05)}],guest:["Guest with suitcase","People",n=>{wa(n,"#e9a820","#2c4a66","#6b4026","#c68a5e"),n.box(.42,.6,.24,.55,.1,.1,tt).box(.05,.5,.05,.42,.7,.1,"#55606a").box(.05,.5,.05,.68,.7,.1,"#55606a").box(.3,.05,.05,.55,1.18,.1,"#55606a").cyl(.33,.33,.04,0,1.68,0,"#f3e2b8",14).cyl(.2,.22,.16,0,1.7,0,"#f3e2b8",12)}],bellhop:["Bellhop with cart","People",n=>{wa(n,tt,"#24303a","#2c221e","#8d5b3c"),n.cyl(.17,.17,.16,0,1.68,0,tt,12).box(.06,.5,.02,0,.92,.19,jt),n.at(1.4,0,0,0,t=>{t.box(1.5,.1,.8,0,.22,0,"#8c2f3c");for(let e of[-.7,.7]){t.cyl(.035,.035,1.4,e,.3,0,jt,6);for(let i of[-.3,.3])t.ball(.11,e*.85,.11,i,"#22272c",1)}t.add(new ln(.7,.035,5,14,Z),0,1.7,0,jt).box(.55,.5,.4,-.3,.32,0,"#2c5d8f").box(.45,.36,.4,.32,.32,0,"#a98560").box(.4,.3,.35,-.25,.82,0,Yt)})}],housekeeper:["Housekeeper with cart","People",n=>{wa(n,Yt,Yt,"#8b8b8b","#f0c9a4"),n.box(.36,.5,.05,0,.72,.27,"#ffffff").at(1.3,0,0,0,t=>{t.box(1.2,.8,.6,0,.2,0,"#e6e4dc").box(1.24,.06,.64,0,1,0,"#8b9498").box(.45,.28,.45,-.3,1.06,0,"#ffffff").box(.4,.2,.4,.3,1.06,0,"#a9d9e0").cyl(.05,.05,.3,.1,1.06,.2,"#5fae52",6).box(.3,.7,.5,.75,.3,0,"#e9a820");for(let e of[-.45,.45])t.ball(.1,e,.1,.25,"#22272c",1).ball(.1,e,.1,-.25,"#22272c",1)})}],tree:["Street tree","Street",n=>n.box(2.2,.12,2.2,0,0,0,"#8a6a48").tree(0,0,1,.1)],palm:["Palm","Street",n=>n.palm(0,0,1)],pine:["Pine","Street",n=>n.pine(0,0,1)],lamp:["Street lamp","Street",n=>n.cyl(.22,.3,.5,0,0,0,"#2c363d").cyl(.07,.1,4.4,0,.5,0,"#2c363d",8).box(1.8,.08,.08,0,4.7,0,"#2c363d").cyl(.1,.26,.22,-.85,4.45,0,"#2c363d").cyl(.1,.26,.22,.85,4.45,0,"#2c363d").lamp(.22,-.85,4.36,0).lamp(.22,.85,4.36,0).ball(.13,0,5,0,jt)],bench:["Bench and planter","Street",n=>{for(let t=0;t<4;t++)n.box(2.2,.07,.13,0,.48,-.22+t*.16,"#a8713f");for(let t=0;t<3;t++)n.box(2.2,.13,.06,0,.66+t*.18,-.33,"#a8713f");for(let t of[-.9,.9])n.box(.08,.48,.6,t,0,0,"#2c363d").box(.08,.7,.07,t,.48,-.37,"#2c363d");n.box(1.1,.6,.9,2,0,0,"#c9c1b0").bush(2,0,.55,.55,"#e4586a")}],fountain:["Fountain","Street",n=>{n.cyl(3.8,4,.8,0,0,0,"#efe6d3",28).cyl(3.4,3.4,.06,0,.76,0,"#4fb9d3",28).cyl(.4,.7,1.7,0,.7,0,"#efe6d3",14).cyl(1.8,.5,.5,0,2.3,0,"#efe6d3",20).cyl(1.6,1.6,.04,0,2.79,0,"#7fd3e4",20).cyl(.2,.35,1,0,2.7,0,"#efe6d3").cyl(.8,.25,.35,0,3.6,0,"#efe6d3",16).ball(.26,0,4.15,0,jt);for(let t=0;t<8;t++){let e=t*Z/4;n.at(0,0,0,e,i=>i.slab([[1.7,2.7],[2.2,2.5],[2.5,1.7],[2.6,.8],[2.45,.8],[2.3,1.7],[2.05,2.35],[1.7,2.55]],.16,0,0,0,"#c9eff6"))}}],busstop:["Bus stop","Street",n=>{n.box(5,.12,2,0,0,0,ti);for(let t of[-2.2,2.2])n.box(.12,2.6,.12,t,.12,-.8,"#2c363d").box(.12,2.6,.12,t,.12,.5,"#2c363d");n.box(5,.14,1.9,0,2.7,-.1,Yt).box(4.2,1.9,.05,0,.5,-.82,"#a9d9e0").box(2.8,.1,.5,-.5,.55,-.5,"#a8713f").box(.1,.45,.4,-1.6,.12,-.5,"#2c363d").box(.1,.45,.4,.6,.12,-.5,"#2c363d").box(.1,3.2,.1,2.9,0,.7,"#2c363d").sign("BUS",.9,.7,"#2c5d8f","#ffffff",2.9,2.9,.77,.14)}],hydrant:["Hydrant and mailbox","Street",n=>{n.cyl(.2,.22,.7,0,0,0,tt).dome(.21,0,.7,0,tt).cyl(.28,.28,.07,0,.1,0,tt).box(.62,.16,.16,0,.4,0,"#cfd6d8"),n.box(.75,1,.65,1.6,.25,0,"#2c5d8f").add(new Pe(.325,.325,.75,14,1,!1,0,Z).rotateZ(Z/2),1.6,1.25,0,"#2c5d8f").box(.5,.07,.05,1.6,1.1,.33,"#16283a");for(let t of[1.3,1.9])for(let e of[-.25,.25])n.box(.07,.25,.07,t,0,e,"#16283a")}],crane:["Tower crane","Building work",n=>{n.box(5,.8,5,0,0,0,"#aeb1ad");let t="#f0b51f",e=(i,s,r)=>{for(let o=0;o<i;o++)r(o,s)};for(let i of[-.7,.7])for(let s of[-.7,.7])n.box(.18,34,.18,i,.8,s,t);for(let i=0;i<17;i++)for(let s=0;s<4;s++)n.at(0,.8+i*2,0,s*Z/2,r=>r.box(1.4,.1,.1,0,0,.7,t).slab([[-.7,0],[-.58,0],[.7,2],[.58,2]],.08,0,0,.7,t));n.box(2.4,.5,2.4,0,34.8,0,"#55606a").box(1.6,1.9,1.5,1.3,35.3,1.2,"#ffffff").pane(1.3,36.4,1.98,1.2,1),n.box(26,.16,.16,10,35.4,.6,t).box(26,.16,.16,10,35.4,-.6,t).box(24,.16,.16,9,37,0,t);for(let i=0;i<13;i++)n.slab([[0,0],[.14,0],[1,1.6],[.86,1.6]],.1,-2.8+i*2,35.4,.3,t).slab([[1,1.6],[1.14,1.6],[2,0],[1.86,0]],.1,-2.8+i*2,35.4,.3,t).box(.1,.1,1.2,-2.8+i*2,35.4,0,t);n.box(.3,4.6,.3,0,35.3,0,t).box(7,.3,1.4,-5,35.3,0,t).box(2.4,2.2,1.6,-7.4,33.4,0,"#8b9498").slab([[0,0],[.1,0],[15,-2.8],[14.8,-2.8]],.08,0,39.8,0,"#3a4147").slab([[0,0],[-.1,0],[-7.6,-4.2],[-7.4,-4.2]],.08,0,39.8,0,"#3a4147").box(.07,14,.07,17,21.4,0,"#3a4147").box(1,.5,.5,17,21,0,tt).box(3.6,.3,.5,17,19.6,0,"#d8553e").lamp(.22,0,40.1,0)}],site:["Hotel being built","Building work",n=>{Ce(n,"#b89a72");for(let t=0;t<5;t++)if(n.box(26,.4,14,0,.15+t*3.3,-3,"#c4c6c2"),t<4)for(let e=0;e<6;e++)for(let i of[-9,-3,3])n.box(.6,3,.6,-12+e*4.8,.5+t*3.3,i,"#aeb1ad");for(let t=0;t<6;t++)for(let e of[-9,-3,3])for(let i of[-.15,.15])n.box(.06,1.5,.06,-12+t*4.8+i,13.7,e,"#a5583c");for(let t=0;t<5;t++)n.box(4,2.9,.3,-9.6+t*4.8,.55,-9.7,"#d98f6c").box(4,2.9,.3,-9.6+t*4.8,.55,3.7,t%2?"#d98f6c":"#e8d7b4");for(let t=0;t<3;t++)n.box(4,2.9,.3,-9.6+t*4.8,3.85,3.7,"#d98f6c");for(let t=0;t<=8;t++)for(let e of[5,6.4])n.cyl(.07,.07,15,-13+t*3.25,.15,e,"#e07a2e",6);for(let t=1;t<5;t++)n.box(26.4,.14,1.4,0,t*3,5.7,"#b48a5e").box(26.4,.08,.08,0,t*3+1.1,6.4,"#e07a2e");for(let t=0;t<4;t++)n.slab([[0,0],[.12,0],[3.25,3],[3.13,3]],.08,-13+t*6.5,.15+t*3,6.5,"#e07a2e");n.sides(41,31,(t,e,i)=>{for(let s=0;s<i/4-1;s++)t.box(3.9,1.6,.12,-i/2+2.1+s*4,.15,e,s%2?"#ffffff":Yt)}),n.box(6,2.7,2.6,15.5,.15,6,"#2c5d8f").box(6.1,.2,2.7,15.5,2.85,6,"#ffffff").at(15.5,0,6,0,t=>t.win(-1.5,1.1,1.32,1.3,1).door(1.5,.15,1.32,"#ffffff")),n.add(new Rn(2.4,1.7,10),-15,1,10.5,"#d9b778").box(3,.9,1.6,-9,.15,11,"#a5583c").box(2.6,.8,1.4,-9,1.05,11,"#b8674a");for(let t=0;t<6;t++)n.box(5,.2,.3,0,.15+Math.floor(t/3)*.25,10.5+t%3*.5,"#c99a5e")}]};function _s(n,t,e){for(let i of[-t,t])for(let s of[-e,e])n.add(new Pe(.4,.4,.24,14).rotateX(Z/2),i,.4,s-Math.sign(s)*.08,"#22272c").add(new Pe(.2,.2,.26,10).rotateX(Z/2),i,.4,s-Math.sign(s)*.07,"#cfd6d8")}function je(n,t){n.slab([[-2.15,.35],[2.15,.35],[2.2,.75],[1.95,.98],[1.05,1.08],[-1.7,1.12],[-2.15,1]],1.86,0,0,0,t,.08).slab([[-1.65,1.05],[1.15,1.05],[.5,1.62],[-1.15,1.62]],1.62,0,0,0,"#2b3f4c",.05).box(1.55,.07,1.5,-.33,1.63,0,t).box(.09,.55,1.68,-.3,1.07,0,t),_s(n,1.35,.92);for(let e of[-.62,.62])n.box(.07,.16,.36,2.22,.68,e,"#fff7d6").box(.07,.16,.36,-2.22,.78,e,"#b3261a");n.box(.08,.14,1.7,2.2,.4,0,"#cfd6d8")}function wa(n,t,e,i,s){for(let r of[-.11,.11])n.box(.17,.68,.2,r,.05,0,e).box(.18,.08,.3,r,0,.04,"#2a2422");n.cyl(.2,.26,.62,0,.7,0,t,10).ball(.2,0,1.52,0,s,2).add(new as(.215,12,6,0,Z*2,0,Z*.5),0,1.54,-.03,i);for(let r of[-.3,.3])n.cyl(.065,.06,.55,r,.72,.03,t,7).ball(.07,r,.7,.03,s,1)}var Uu={motelWorn:1,motelNew:1,inn:2,business:3,gatehouse:1,manor:2,grand:3,chateau:3,designMotel:1,stacked:2,skybridge:3,walkUp:1,corner:2,deco:3,bungalows:1,palazzo:2,lodge:2,resort:3,skiInn:1,summitLodge:3};function Du(n){n.forEach((t,e)=>{typeof t!="string"&&(bf[t.id]=[t.name,"City style of its own",t.draw],Uu[t.id]=e+1,Fu[t.id]=t.wall,t.roof&&(af[t.id]=t.roof))})}var Cu={roof:[0,.14,0,14,3.4,11,.5],roof2:[0,.14,0,14,3.6,11,.55],park:[0,.14,-3,17,3.2,7,.4],park2:[0,.14,0,17.3,8.9,14.3,.45]},ub=Object.entries(bf).map(([n,[t,e]])=>({id:n,name:t,group:e,size:Uu[n]})).sort((n,t)=>n.group===t.group&&n.size&&t.size?n.size-t.size:0);function sn(n){lr=11+n.length*97+n.charCodeAt(0);let t=new Me;return bf[n][2](t),Cu[n]&&t.room(...Cu[n]),t.done(n)}var Ix={round:null,square:[[-2,0],[2,0],[2,4.4],[-2,4.4]],cut:[[-1.1,0],[1.1,0],[2.1,1],[2.1,3.4],[1.1,4.4],[-1.1,4.4],[-2.1,3.4],[-2.1,1]],lean:[[-2.3,0],[1.5,0],[2.3,4.4],[-1.5,4.4]],peak:[[-2,0],[2,0],[2,3.6],[1.1,4.7],[-1.1,4.7],[-2,3.6]],tilt:[[-2,.15],[2,-.15],[2,4.1],[-2,4.4]]};function Ra(n,t=1){let e=Ix[n.plate]||Array.from({length:20},(l,f)=>{let d=f*Z/10,u=Math.cos(d),h=Math.sin(d);return[2.1*Math.sign(u)*Math.abs(u)**.55,2.2+2.2*Math.sign(h)*Math.abs(h)**.55]}),i=new Me;i.box(1.5,.3,1.5,0,0,0,"#c9c1b0").box(.45,3.4,.45,0,0,0,"#2c363d").at(0,3.2,0,0,l=>l.slab(e.map(([f,d])=>[f*1.09,2.2+(d-2.2)*1.09]),.5,0,0,0,"#ffffff"));let s=i.done("plate"),r=new ir(new bi(e.map(l=>new _t(...l)))),o=r.attributes.position,a=r.attributes.uv;for(let l=0;l<o.count;l++)a.setXY(l,o.getX(l)/5+.5,(o.getY(l)+.3)/5);r.translate(0,3.2,.27);let c=new Ne(r,pf(1,1,(l,f,d)=>{l.fillStyle=n.color,l.fillRect(0,0,f,d),n.mark&&Ta(l,n.mark,f/2,d*.5,f*.054,"#ffffff")}));return c.name="sign",c.receiveShadow=!0,s.add(c),s.rotation.y=Z/4,s.scale.setScalar(t),s}var Nu=n=>pf(1,1,(t,e,i)=>{t.fillStyle=n.color,t.fillRect(0,0,e,i),n.mark&&Ta(t,n.mark,e/2,i*.5,e*.07,"#ffffff")});function ys(n,t){let e=new Set;if(n.traverse(i=>{let s=i.userData.sign;if(!s||!s.kind)return;let r=s.kind==="hotel",o=String((r?t.name:t.company||t.name)||s.text).toUpperCase();r&&s.h>s.w*1.6&&(o=o.replace(/^THE /,"")),r||(o=s.text.replace(jn,o));let a=r||s.bg===tt||s.bg===Ke;i.material=Pu({...s,text:o,bg:a&&t.color||s.bg,fg:a?"#ffffff":s.fg,logo:a?t.mark:null}),r||e.add(i.parent)}),t.color)for(let i of e)/^(office|tower|signLift)/.test(i.name)&&Ou(i.getObjectByName("body"),tt,t.color);return n}function Ou(n,t,e){let i=n.geometry=n.geometry.clone(),s=i.attributes.color,r=new ce(t),o=new ce(e);for(let a=0;a<s.count;a++){let c=s.getX(a)/r.r;c>.5&&c<1.02&&Math.abs(s.getY(a)-r.g*c)<.012&&Math.abs(s.getZ(a)-r.b*c)<.012&&s.setXYZ(a,Math.min(1,o.r*c),Math.min(1,o.g*c),Math.min(1,o.b*c))}}var Fu={motelWorn:"#b9a88b",motelNew:ms,inn:"#a9573d",business:"#c96a35",gatehouse:"#d8cbb0",manor:"#a4553f",grand:"#ecd9b2",chateau:"#e9e2d2",designMotel:"#b27a45",stacked:"#b27a45",skybridge:"#2d4a5c",walkUp:"#8f4a3a",corner:"#9c4a38",deco:"#e6d6b4",bungalows:"#fff6e3",palazzo:"#f2c99a",lodge:Si,skiInn:Si,summitLodge:Si,resort:Yt},_f=(n,t,e)=>{let i=n.getObjectByName("body");return Ou(i,Fu[t],e),i.userData.own=1,n};function Bu(n){let t=n.getObjectByName("body"),e=t.geometry=t.geometry.clone(),i=e.attributes.color;t.userData.own=1;for(let s=0;s<i.count;s++){let r=i.getX(s),o=i.getY(s),a=i.getZ(s),c=(r+o+a)/3*.62;i.setXYZ(s,r*.5+c*.5,o*.5+c*.47,a*.5+c*.4)}return n}function fr(n){n.traverse(t=>{t.name==="sign"&&t.material!==t.userData.shared&&(cf.delete(t.material),t.material.map.dispose(),t.material.dispose())})}var Mi={w:71.6,d:36.8,x:14.8,z:0};var Px=.78,zu=n=>[28.7+n%2*14.5,.15,-12+Math.floor(n/2)*12],af={inn:[0,17.4,-3,.74],business:[-3,59.1,-5,1],corner:[9,36.2,-2.4,.78],stacked:[-2,53.8,-7,.76],skybridge:[14,83.8,-7,.68],grand:[12,37.3,-9,.8]};var ds={},Ru=n=>{let t=(ds[n]=ds[n]||sn(n)).clone();return t.traverse(e=>{e.name==="sign"&&(e.userData.shared=e.material)}),t};function Lx(n){lr=77;let t=new Me;t.box(29.4,.15,Mi.d,35.9,0,0,Qn).box(42.2,.14,(Mi.d-32)/2,0,0,17.2,ti).box(42.2,.14,(Mi.d-32)/2,0,0,-17.2,Qn).box(.5,.8,Mi.d-.4,50.4,.1,0,"#3f8a4d");for(let e=0;e<6;e++)if(!n.has(e)){let[i,s,r]=zu(e);t.tree(i-3+e%3*2,r-1,.85,s,1).bush(i+3.4,r+2,.6,s,Se(["#e4586a","#ffffff","#f0b429"]))}return t.done("strip")}var Ux={bakery:["BAKERY","#e9b46a","#c4452f"],bookshop:["BOOKS","#4d6b8a","#e9b949"],"shoe repair shop":["SHOES","#b5654a","#2f5d46"],laundromat:["WASH","#7fb7c4","#2c5d8f"],diner:["DINER","#d8dee0","#d63d2a"],"flower shop":["FLOWERS","#e7a3a8","#3f8a4d"],"hardware store":["TOOLS","#8c9a5b","#7a4a2c"],"barber shop":["BARBER","#f0e2c6","#2c5d8f"],"camera shop":["CAMERAS","#5f5a6e","#e9a820"],"tea room":["TEA","#a8c49a","#8c4a6b"],"record store":["RECORDS","#b0587a","#24303a"]};function Dx(n){let t=new Me;if(lr=5+n.length*31,n==="parking lot"){t.box(13,.2,11,0,0,0,"#5a6068");for(let f=0;f<5;f++)t.box(.16,.03,4.4,-5.4+f*2.7,.2,-2.6,"#f3e9c8");for(let[f,d]of[[-4,"#c4452f"],[1.4,"#f3ead6"],[4.1,"#2c5d8f"]])t.box(1.9,.8,4,f,.5,-2.6,d).box(1.7,.7,2.1,f,1.3,-2.9,"#33424b");return t.box(1.9,2.3,1.9,5,.2,3.6,"#e9b949").box(2.4,.25,2.4,5,2.5,3.6,"#ffffff").sign("PARKING",5,1.5,"#2c5d8f","#ffffff",-2.6,3.4,4.6).box(.2,3.2,.2,-2.6,0,4.5,"#55606a"),t.done("shop")}let[e,i,s]=Ux[n],r=n.length%3?2:1,o=4.9+r*3,a=12.4,c=9,l=-.6;t.box(13.4,.2,11.4,0,0,0,"#e3dac6").box(a,o,c,0,.2,l,i),t.store(a-1,0,.3,l+c/2+.03,s,"#ffffff",2.3),t.box(a+.3,.3,.5,0,5.6,l+c/2,"#ffffff").sign(e,9.6,1.6,s,s==="#e9b949"||s==="#e9a820"?"#24303a":"#fff6e2",0,4.75,l+c/2+.3);for(let f=0;f<r;f++){for(let d of[-4.1,0,4.1])t.win(d,6.2+f*3,l+c/2+.03,1.5,1.6);t.at(a/2,0,l,Z/2,d=>{for(let u of[-2.4,2.4])d.win(u,6.2+f*3,.03,1.4,1.6)})}return r===1?t.at(0,o+.2,l,Z/2,f=>f.gable(c+.9,a+.8,3,0,0,0,s)):t.at(0,0,l,0,f=>f.roof(a,c,o+.2,s).ac(3,o+.6,-1.6)),t.box(1,1.8,1,-3.8,o+(r===1?1.6:.5),l-1.6,"#8c4a3a"),t.box(1.3,.6,.7,-5.2,.2,4.9,"#7a5636").bush(-5.2,4.9,.55,.7,"#e4586a").box(1.3,.6,.7,5.2,.2,4.9,"#7a5636").bush(5.2,4.9,.55,.7,"#f0b429"),t.done("shop")}var Nx=[[43.2,11.4],[28.7,11.4]],Ox=[58.6,11];function yf(n,t=[],e=!0){t.forEach((s,r)=>{let o=r===t.length-1,a="shop-"+s;if(!o&&!e)return;let c=(ds[a]=ds[a]||Dx(s)).clone();c.traverse(d=>{d.name==="sign"&&(d.userData.shared=d.material)});let[l,f]=o?Ox:Nx[t.length-2-r];c.position.set(l,.1,f),c.name="next",n.add(c)});let i=t.length?"yard":"grounds";if(!ds[i]){lr=23;let s=new Me,r=!t.length;s.box(14.6,.12,r?36.8:19,58.4,0,r?0:-8.6,r?"#7ccc4e":"#8fae6a");for(let[o,a]of r?[[55,-12],[61,-7],[56,0],[62,6],[57,13]]:[[54,-13],[62,-11],[58,-5]])s.tree(o,a,.95,.1);r||s.box(14.4,1.3,.2,58.4,.1,-18,"#e9ddc4").box(.2,1.3,18.6,65.6,.1,-8.7,"#e9ddc4").box(3,2.4,2.6,62.6,.1,-15,"#a5795a").box(3.4,.3,3,62.6,2.5,-15,"#5a4636"),ds[i]=s.done(i)}n.add(ds[i].clone())}function Vu(n,t=[],e=[],i=null,s=null){let r=new en,o=new Set;r.name="plot-"+n;let a=Ru(n);a.name="hotel",r.add(a);let c=0;for(let l of t){let f=Ru(e.includes(l)?l+"2":l);if(f.name="addon-"+l,l==="roof"&&af[n]){let[d,u,h,p]=af[n];f.position.set(d,u,h),f.scale.setScalar(p)}else{if(c>5)continue;let[d,u,h]=zu(c);if(o.add(c++),f.position.set(d,u,h),f.scale.setScalar(Px),l==="roof"){f.position.y+=4.3,f.scale.setScalar(.86);let p=new Me;p.box(12.2,4.3,9.6,d,u,h,"#d9cdb6").box(12.6,.3,10,d,u+4.05,h,"#ffffff").door(d-3.6,u,h+4.84,tt);for(let x of[-.8,2,4.6])p.win(d+x,u+1.2,h+4.83,1.6,1.7);p.at(d+6.1,0,h,Z/2,x=>x.win(-2,u+1.2,.03,1.6,1.7).win(2,u+1.2,.03,1.6,1.7)),r.add(p.done("terrace"))}}r.add(f)}if(s){let l=c<5;if(l)for(let f=0;f<s.length-1;f++)o.add(5-(s.length-2-f?1:0));yf(r,s,l)}if(r.add(Lx(o)),i){ys(a,i);let l=Ra(i);if(l.position.set(-19.2,.14,17),r.add(l),i.flag){let f=Ra({plate:"square",...i.flag},.72);f.name="flag",f.position.set(-14.6,.14,17),r.add(f)}}return r}var Hi=Math.PI/2,gb=94,xb=44,Gn=(n,t)=>[n+38.8,t+21.4,0],dr=(n,t)=>[n+21.4,t+52,Hi],vf=(n,t,e,i,s)=>{let r=e===s;return{len:r?i-t:s-e,d:n,at:(a,c)=>r?[t+a,e+c,0]:[t+c,s-a,Hi]}};function bb(n,t){let e=new ht.CatmullRomCurve3(t.map(([o,a])=>new ht.Vector3(o,0,a)),!1,"centripetal"),i=Math.max(8,Math.round(e.getLength()/4));e.arcLengthDivisions=i*4;let s=e.getSpacedPoints(i).map(o=>[o.x,o.z]),r=e.getLength();return{d:n,len:r,P:s,at:(o,a)=>{let c=Math.max(0,Math.min(i-.001,o/r*i)),l=Math.floor(c),f=c-l,[d,u]=s[l],[h,p]=s[l+1],x=Math.atan2(u-p,h-d);return[d+(h-d)*f+a*Math.sin(x),u+(p-u)*f+a*Math.cos(x),x]}}}function _b(n,t,e,i,s,r=0){let o=[],a=[];for(let f=0;f<=60;f++){let d=t.len*f/60;o.push(t.at(d,r-e/2)),a.push(t.at(d,r+e/2))}let c=[];for(let f=0;f<60;f++)for(let d of[o[f],a[f],a[f+1],o[f],a[f+1],o[f+1]])c.push(d[0],i,d[1]);let l=new ht.BufferGeometry;return l.setAttribute("position",new ht.Float32BufferAttribute(c,3)),l.computeVertexNormals(),n.raw(l,s)}var Hu=(n,t)=>({roads:t.filter(e=>e[4]>6&&e[5]!==void 0&&Math.hypot(e[2]-e[0],e[3]-e[1])>90).map(e=>vf(e[5],...e)),walks:n.flatMap(e=>{let i=(s,r)=>t.reduce((o,a)=>{let c=Math.max(0,a[0]-s,s-a[2])+Math.max(0,a[1]-r,r-a[3]);return a[5]!==void 0&&c<o[0]?[c,a[5]]:o},[1e9,0])[1];return[...e[2]-e[0]>60?[vf(i((e[0]+e[2])/2,e[3]),e[0]+3,e[3]-1.6,e[2]-3,e[3]-1.6)]:[],...e[3]-e[1]>60?[vf(i(e[2],(e[1]+e[3])/2),e[2]-1.6,e[1]+3,e[2]-1.6,e[3]-3)]:[]]})}),wi=([n,t,e,i])=>[[n,t],[e,t],[e,i],[n,i]];function vs(n,t){let e=[];return n.forEach((i,s)=>{let r=c=>{let l=Math.hypot(c[0]-i[0],c[1]-i[1]),f=Math.min(t,l/2.2)/l;return[i[0]+(c[0]-i[0])*f,i[1]+(c[1]-i[1])*f]},o=r(n[(s+n.length-1)%n.length]),a=r(n[(s+1)%n.length]);for(let c=0;c<=5;c++){let l=c/5;e.push([0,1].map(f=>(1-l)**2*o[f]+2*l*(1-l)*i[f]+l*l*a[f]))}}),e}function Mf(n,t){let e=0;n.forEach((r,o)=>{let a=n[(o+1)%n.length];e+=r[0]*a[1]-a[0]*r[1]});let i=e>0?1:-1,s=(r,o)=>{let a=Math.hypot(o[0]-r[0],o[1]-r[1]);return[(o[1]-r[1])/a*i,-(o[0]-r[0])/a*i]};return n.map((r,o)=>{let a=s(n[(o+n.length-1)%n.length],r),c=s(r,n[(o+1)%n.length]),l=t/Math.max(.3,1+a[0]*c[0]+a[1]*c[1]);return[r[0]+(a[0]+c[0])*l,r[1]+(a[1]+c[1])*l]})}var Wu=(n,t)=>{let e=new ht.ShapeGeometry(new ht.Shape(n.map(([i,s])=>new ht.Vector2(i,-s))));return e.rotateX(-Hi),e.translate(0,t,0),e},Qr=n=>new ht.MeshStandardMaterial({color:n,roughness:.95}),ei=(n,t,e,i)=>{let s=new ht.Mesh(Wu(t,e),i.isMaterial?i:Qr(i));return s.receiveShadow=!0,n.add(s),s};function Fx(n,t,e,i,s,r){let o=[],a=[];t.forEach((f,d)=>{let u=t[(d+1)%t.length],h=o.length/3;o.push(f[0],e,f[1],u[0],e,u[1],u[0],i,u[1],f[0],i,f[1]),a.push(...r?[h,h+1,h+2,h,h+2,h+3]:[h,h+2,h+1,h,h+3,h+2])});let c=new ht.BufferGeometry;c.setAttribute("position",new ht.Float32BufferAttribute(o,3)),c.setIndex(a),c.computeVertexNormals();let l=new ht.Mesh(c,Qr(s));return l.material.side=ht.DoubleSide,n.add(l),l}function Sf(n,t,{road:e="#5a6068",stone:i="#b9ad98",shoal:s="#49b3c6",deep:r=-2.6,corner:o=9,reach:a=7}={}){let c=s?t.map(l=>ei(n,vs(Mf(l,a),o+6),r+.2,s)):[];for(let l of t){let f=vs(l,o);Fx(n,f,r,.1,i),ei(n,f,.02,e)}return c}function Xu(n,t,e="#d8d0c1",i=5){let s=[],r=[];for(let c of t){let l=Wu(vs(wi(c),i),.17),f=s.length/3,d=l.attributes.position;for(let u=0;u<d.count;u++)s.push(d.getX(u),d.getY(u),d.getZ(u));for(let u of l.index.array)r.push(u+f)}let o=new ht.BufferGeometry;o.setAttribute("position",new ht.Float32BufferAttribute(s,3)),o.setIndex(r),o.computeVertexNormals();let a=new ht.Mesh(o,Qr(e));return a.receiveShadow=!0,n.add(a),a}function Yu(n,t,e,{color:i="#f3e9c8",dash:s=!0,zebra:r=!0}={}){let o=new ht.Object3D,a=[],c=(u,h)=>!t.some(p=>u>p[0]&&u<p[2]&&h>p[1]&&h<p[3]),l=u=>u[1]===u[3],f=(u,h,p,x=1,g=1)=>a.push([u,h,p,x,g]);if(s)for(let u of e){let h=l(u),p=u[4],x=p/2+2,g=h?u[2]-u[0]:u[3]-u[1];if(!(p<10))for(let m=4;m<g;m+=8){let y=h?u[0]+m:u[0],_=h?u[1]:u[1]+m,b=h?c(y,_-x):c(y-x,_),C=h?c(y,_+x):c(y+x,_);if(!(b&&C))for(let T of p>16?[-.45,.45]:[0])f(h?y:y+T,h?_+T:_,h?0:Hi,p>16?2.6:1,p>16?.9:1)}}if(r){for(let u of e)if(l(u)){for(let h of e)if(!l(h)&&h[0]>u[0]-h[4]/2-3&&h[0]<u[2]+h[4]/2+3&&u[1]>h[1]-u[4]/2-3&&u[1]<h[3]+u[4]/2+3)for(let p of[-1,1]){let x=u[1]+p*(u[4]/2+3.4),g=h[0]+p*(h[4]/2+3.4),m=2,y=(_,b)=>{for(let C=0;C<Math.round(_/2)-1;C++)b(-_/2+2+C*2)};x>h[1]&&x<h[3]&&!c(h[0]-h[4]/2-m,x)&&!c(h[0]+h[4]/2+m,x)&&y(h[4],_=>f(h[0]+_,x,Hi,1,3.4)),g>u[0]&&g<u[2]&&!c(g,u[1]-u[4]/2-m)&&!c(g,u[1]+u[4]/2+m)&&y(u[4],_=>f(g,u[1]+_,0,1,3.4))}}}if(!a.length)return null;let d=new ht.InstancedMesh(new ht.PlaneGeometry(3,.25).rotateX(-Hi),Qr(i),a.length);return a.forEach(([u,h,p,x,g],m)=>{o.position.set(u,.12,h),o.rotation.y=p,o.scale.set(x,1,g),o.updateMatrix(),d.setMatrixAt(m,o.matrix)}),d.receiveShadow=!0,n.add(d),d}var Gu={walls:["#e8dcc4","#c98f6b","#a9573d","#d9c39a","#b9c4c4","#8f5a45","#efe6d3","#c7a27c","#9aa7a0","#d8b7a0"],trims:["#ffffff","#f3ead6","#5a6068","#ffffff"],roofs:["#8c4a3a","#5a4a44","#6b737b","#a5533a"],awn:["#c4452f","#1d8f94","#e9a820","#2f5d46"],pitch:.45,shop:.6,top:"#9a9d99",floor:3.1};function Bx(n,t,e,i,s,r=Gu){let o={...Gu,...r},a=y=>y[t()*y.length|0],c=Math.max(1,Math.round(s*(.75+t()*.5))),l=o.floor,f=c*l+1.2,d=a(o.walls),u=a(o.trims),h=c<5&&t()<o.pitch,p=o.kind||"brick",x=p==="glass";n.box(e,f,i,0,0,0,d),p==="cabin"&&n.box(e+.3,.5,i+.3,0,0,0,"#8b8f8a");let g=(y,_,b)=>{let C=Math.max(2,Math.round(_/(x?4:3.1))),T=_/C,R=t()<o.shop?1:0;for(let E=R;E<c;E++)if(x){y.box(_-.8,l*.62,.06,0,.9+E*l,b,"#4d7486");for(let v=0;v<C;v++)y.pane(-_/2+T*(v+.5),.9+E*l+l*.31,b+.06,T-.7,l*.55)}else for(let v=0;v<C;v++)y.pane(-_/2+T*(v+.5),2.1+E*l,b+.04,p==="adobe"?1.1:1.5,p==="adobe"?1.2:1.7);if(p==="timber"){for(let E=0;E<=c;E++)y.box(_+.1,.26,.14,0,Math.min(f-.3,E*l+.5),b,"#4f3626");for(let E=0;E<=C;E++)y.box(.24,f,.14,-_/2+E*T,0,b,"#4f3626")}else if(p==="cabin")for(let E=.7;E<f;E+=.75)y.box(_+.2,.12,.12,0,E,b,"#5b3a24");else if(p==="adobe")for(let E=0;E<C;E++)y.box(.3,.3,.7,-_/2+T*(E+.5),f-1.1,b+.3,"#6b4a30");else if(c>2&&!x)for(let E=1;E<c;E+=2)y.box(_+.16,.22,.16,0,E*l+.5,b,u)};g(n,e,i/2),n.at(0,0,0,Hi,y=>g(y,i,e/2)),t()<o.shop&&n.box(e-.8,2.2,.1,0,.3,i/2+.03,"#33424b").box(e-.4,.25,1.4,0,2.7,i/2+.7,a(o.awn));let m=a(o.roofs);if(h&&p==="villa")n.hip(e+1.2,i+1.2,2.2,Math.max(1,Math.abs(e-i)),0,f,0,m);else if(h){let y=p==="nordic"||p==="timber"?.55:.3,_=e>i,b=_?i:e;n.at(0,f,0,_!==(p==="timber"||p==="nordic")?Hi:0,C=>{let T=p==="timber"||p==="nordic",R=T?e:b,E=T?i:_?e:i;C.gable(R+.9,E+.7,R*y,0,0,0,m)}),t()<.6&&n.box(.9,2.4,.9,e*.25,f+.4,-i*.2,"#8c5a48")}else n.box(e+.5,.7,i+.5,0,f,0,p==="adobe"?d:u).box(e-.3,.1,i-.3,0,f+.66,0,o.top),e>8&&p!=="adobe"&&(n.box(2,1.2,1.6,e*.2-1,f+.7,-i*.15,"#c9cfd1").box(3,2,2.6,-e*.22,f+.7,-i*.2,d),o.garden&&t()<o.garden&&n.box(e*.5,.3,i*.4,e*.1,f+.72,i*.2,"#5fae52"))}function ku(n,t,[e,i,s,r],o,a,{wide:c=13,deep:l=12,gap:f=.8,y:d=.15,yard:u=3}={}){let h=Math.max(1,Math.floor((r-i)/(l+u))),p=(r-i)/h;for(let x=0;x<h;x++)for(let g=e;g<s-5;){let m=Math.min(c*(.75+t()*.6),s-g);s-g-m<7&&(m=s-g);let y=Math.min(l,p-1)*(.88+t()*.12),_=1+Math.floor(t()*99999);n.kit(b=>Bx(b,un(_),m-f,y,o,a),g+m/2,i+p*(x+1)-y/2-.8,0,d),g+=m}}function ur(n,t,e,i,s,r,o,a=.15,c=1,l){let f=Math.hypot(i-t,s-e);for(let d=o/2;d<f;d+=o){let u=t+(i-t)*d/f,h=e+(s-e)*d/f;(!l||!l(u,h))&&n(r,u,h,d,a,c)}}function yb(n,t,{lamp:e="lamp",step:i=24,tree:s,every:r=13,s:o=.8,skip:a}={}){for(let[c,l,f,d]of t)e&&f-c>26&&ur(n,c+4,d-1.4,f-4,d-1.4,e,i,.15,1,a),e&&d-l>26&&ur(n,f-1.4,l+4,f-1.4,d-4,e,i,.15,1,a),s&&(ur(n,c+6,d-2.6,f-6,d-2.6,s,r,.1,o,a),ur(n,f-2.6,l+6,f-2.6,d-6,s,r,.1,o,a))}var In=(n,t,e,i,s,r="#f3ead6",o=1.1)=>{let a=Math.hypot(i-t,s-e),c=Math.max(1,Math.round(a/6)),l=e===s;n.box(l?a:.16,.14,l?.16:a,(t+i)/2,o,(e+s)/2,r);for(let f=0;f<=c;f++)n.box(.24,o+.1,.24,t+(i-t)*f/c,0,e+(s-e)*f/c,r)},wf=(n,t,{stone:e="#e6dcc6",post:i="#d8cbb0",road:s="#5a6068",arches:r=Math.max(1,Math.round(n/11))}={})=>o=>{o.box(n,1,t,0,-.8,0,"#6b6f73").box(n,.05,t-2.6,0,.22,0,s);for(let a of[-1,1]){o.box(n,1.3,.7,0,.2,a*(t/2-.35),e).box(n,1.5,.5,0,-1.4,a*(t/2-.1),e);for(let c=0;c<r;c++)o.box(n/r*.66,1.5,.2,-n/2+(c+.5)*n/r,-2.7,a*(t/2+.1),"#33454f");for(let c=0;c<=r;c++)o.box(1.4,3.4,1.4,zx(-n/2+c*n/r,n/2-.8),-2.6,a*(t/2-.1),i);for(let c of[-n/2+1,n/2-1])o.box(1.8,3.4,1.8,c,0,a*(t/2-.3),i).lamp(.5,c,4,a*(t/2-.3))}},zx=(n,t)=>Math.max(-t,Math.min(t,n)),Mn=[-249,-160,145,170],hr=n=>-128+51*n;function Vx(n={},t={},e=[0,1,2],i=[]){let s=[86,-86,0],r=[...i.map(f=>[...f.from,f.to,1,f.small]),...[0,1,2,3].map(f=>[-226,hr(f)-25.5,-142,hr(f)+25.5,n["w"+f]]),[-249,hr(4)-25.5,-132,hr(5)+30,n.big],...[0,1,2].map(f=>[s[f]-43,hr(e[f]*2+1)-25.5,s[f]+43,hr(e[f]*2+1)+25.5,n["b"+f]])],{n:o=0,e:a=0,s:c=0,w:l=0}=t;return(f,d,u)=>{for(let x of r)if((!x[6]||u)&&f>x[0]&&f<x[2]&&d>x[1]&&d<x[3])return x[5]?x[4]:x[4]?[x[4][0]-(x[0]===-249?-195:(x[0]+x[2])/2),x[4][1]-(x[1]+x[3]-(x[0]===-249?4.5:0))/2]:null;if(f>Mn[0]&&f<Mn[2]&&d>Mn[1]&&d<Mn[3])return null;let h=d>Mn[1]&&d<Mn[3],p=f>Mn[0]&&f<Mn[2];return[h||t.all?f<=Mn[0]?-l:f>=Mn[2]?a:0:0,p||t.all?d<=Mn[1]?-o:d>=Mn[3]?c:0:0]}}function Gx(n,t,e,i=Mn){let s=new ht.Matrix4,r=new ht.Vector3,o=[];n.updateMatrixWorld(!0),n.traverse(c=>{if(c.isPoints||c.isLine){let E=c.geometry,v=E.attributes.position;if(!v||!v.count)return;E.computeBoundingBox();let M=E.boundingBox;if(M.max.x-M.min.x<8)return;for(let L=0;L<v.count;L++){r.fromBufferAttribute(v,L);let Y=e(r.x,r.z,1);Y?v.setXYZ(L,r.x+Y[0],r.y,r.z+Y[1]):v.setY(L,-900)}v.needsUpdate=!0,E.computeBoundingSphere();return}if(c.isInstancedMesh){let E=0,v=c.frustumCulled,M=c.instanceColor&&c.instanceColor.array;for(let L=0;L<c.count;L++){c.getMatrixAt(L,s);let Y=e(s.elements[12],s.elements[14],1);if(Y)s.elements[12]+=Y[0],s.elements[14]+=Y[1];else{if(v)continue;s.elements[13]=-900}let V=v?E++:L;c.setMatrixAt(V,s),c.userData.list&&s.toArray(c.userData.list,L*16),M&&V!==L&&M.copyWithin(V*3,L*3,L*3+3)}if(v&&(c.count=E,c.userData.all&&(c.userData.all=E),!E)){c.visible=!1,c.userData.empty=1;return}c.computeBoundingSphere();return}if(!c.isMesh)return;let l=c.geometry;if(c.userData.dress){let E=l.attributes.position,v=l.index&&l.index.array,M=v?v.length:E.count,L=V=>(r.fromBufferAttribute(E,V).applyMatrix4(c.matrixWorld),r.x>i[0]&&r.x<i[2]&&r.z>i[1]&&r.z<i[3]),Y=[];for(let V=0;V<M;V+=3){let J=v?[v[V],v[V+1],v[V+2]]:[V,V+1,V+2];J.some(L)||Y.push(...J)}l.setIndex(Y);return}l.computeBoundingBox();let f=l.boundingBox.clone().applyMatrix4(c.matrixWorld);if(c.userData.fixed)return;if(f.max.x-f.min.x<70&&f.max.z-f.min.z<48||c.name==="sign"){let E=e((f.min.x+f.max.x)/2,(f.min.z+f.max.z)/2);E?(c.position.x+=E[0],c.position.z+=E[1],c.updateMatrix()):o.push(c);return}let u=l.attributes.position,h=Math.max(f.max.x-f.min.x,f.max.z-f.min.z)>700,p=l.index&&l.index.array,x=new Uint8Array(u.count),g=new Float32Array(u.count*2),m=E=>Math.abs(g[E[0]*2]-g[E[1]*2])+Math.abs(g[E[0]*2]-g[E[2]*2])+Math.abs(g[E[0]*2+1]-g[E[1]*2+1])+Math.abs(g[E[0]*2+1]-g[E[2]*2+1])>.5,y=c.matrixWorld.clone().invert(),_=l.clone().attributes.position;for(let E=0;E<u.count;E++){r.fromBufferAttribute(u,E).applyMatrix4(c.matrixWorld);let v=e(r.x,r.z);if(!v){x[E]=1;continue}g[E*2]=v[0],g[E*2+1]=v[1],r.x+=v[0],r.z+=v[1],r.applyMatrix4(y),_.setXYZ(E,r.x,r.y,r.z)}let b=l.clone();b.setAttribute("position",_),b.userData={};let C=[],T=p?p.length:u.count;for(let E=0;E<T;E+=3){let v=p?[p[E],p[E+1],p[E+2]]:[E,E+1,E+2];(!(x[v[0]]||x[v[1]]||x[v[2]]||m(v))||h&&!(x[v[0]]&&x[v[1]]&&x[v[2]])&&T<200)&&C.push(...v)}if(!C.length){o.push(c);return}let R=C[0];for(let E=0;E<u.count;E++)x[E]&&_.setXYZ(E,_.getX(R),_.getY(R),_.getZ(R));b.setIndex(C),b.computeBoundingSphere(),b.boundingBox=null,c.geometry=b});for(let c of o)c.removeFromParent();if(!t)return()=>{};t.userData.move=n.userData.move=e;let a=t.children.filter(c=>!c.isInstancedMesh&&!c.isPoints).map(c=>{let l=new ht.Group;return t.remove(c),l.add(c),t.add(l),l});return()=>{for(let c of a){let l=c.children[0],f=l&&e(l.position.x,l.position.z);f?c.position.set(f[0],0,f[1]):l&&c.position.set(0,-900,0)}}}var vb=(n,t)=>e=>{let i=new ht.Mesh(new ht.BoxGeometry(1,1,1),Qr("#ffffff")),s=n({...e,streets:()=>(e.town.add(i),i)}),r=Vx(t.to,t.out,t.order,t.extra),o=i.material;i.removeFromParent();let a=Gx(e.town,s.group,r,t.gap),c=e.bag(120),l={},f=(h,p,x,g=0,m=.15,y=1)=>c.add(l[h]=l[h]||(typeof h=="string"?sn(h):h),p,x,g,m,y),d=t.draw({...e,road:o,B:c,put:f,rnd:un(t.seed||41),group:s.group,was:s})||{};c.done(),d.curb&&Object.hasOwn(i,"onBeforeRender")&&(d.curb.onBeforeRender=i.onBeforeRender);let u=(...h)=>{s.move(...h),a(),d.move&&d.move(...h)};return{...s,curb:d.curb||i,move:u,mood:h=>{s.mood(h);for(let[p,x]of d.tint||[])p.material.color.set(x[h.season]);d.mood&&d.mood(h)}}};var ht={Group:en,Mesh:Ne,InstancedMesh:ss,Points:ia,PointsMaterial:Gr,LineSegments:na,LineBasicMaterial:Vr,Object3D:Oe,Color:ce,Vector2:_t,Vector3:O,Matrix4:ge,BufferGeometry:Ee,BufferAttribute:Ve,Float32BufferAttribute:se,MeshStandardMaterial:fn,MeshBasicMaterial:zi,Shape:bi,Path:er,ShapeGeometry:ir,ExtrudeGeometry:nr,BoxGeometry:nn,CylinderGeometry:Pe,ConeGeometry:Rn,SphereGeometry:as,IcosahedronGeometry:_i,PlaneGeometry:Bn,CircleGeometry:rs,RingGeometry:ua,TorusGeometry:ln,LatheGeometry:ha,TubeGeometry:da,CatmullRomCurve3:Wr,DoubleSide:On,AdditiveBlending:Ho,WebGLRenderer:tr,Scene:is,OrthographicCamera:xi,HemisphereLight:fs,DirectionalLight:hs,NeutralToneMapping:Jr,PCFSoftShadowMap:Zr};var pr=[-86,0,86],Pn=n=>-128+51*n,Tf=-184,Ef=[2,0,1],Sn=(n,t,e)=>Math.max(t,Math.min(e,n)),Zu=(n,t,e)=>n+(t-n)*e,Ju=(n,t,e)=>{let i=Sn((e-n)/(t-n),0,1);return i*i*(3-2*i)},Hx=(n,t)=>Math.sin(n*.051+t*.023)*Math.cos(t*.047-n*.019)+.5*Math.sin(n*.13+1.7)*Math.cos(t*.117),un=(n=9)=>()=>(n=n*16807%2147483647)/2147483647,$u=(n,t="x")=>{let e=new Me;return n(e),e.done(t)},to=n=>$u(n).getObjectByName("body").geometry;function Eb({x0:n=-588,x1:t=504,z0:e=-602,z1:i=546,step:s=14,parts:r=3,height:o,tint:a,skip:c}){let l=new ht.Group,f=new ht.Color,d=[],u=Math.round((t-n)/s),h=Math.round((i-e)/s),p=(x,g)=>{let m=n+x*s,y=e+g*s;return[m,o(m,y)-.12,y]};for(let x=0;x<r;x++)for(let g=0;g<r;g++){let m=[],y=[[],[],[],[]],_=(R,E,v)=>{let M=(R[0]+E[0]+v[0])/3,L=(R[2]+E[2]+v[2])/3;if(c&&c(M,L))return;let Y=(R[1]+E[1]+v[1])/3,V=(Math.max(R[1],E[1],v[1])-Math.min(R[1],E[1],v[1]))/s,J=.95+.05*Hx(M*3,L*3);m.push(...R,...E,...v),y.forEach((rt,q)=>{f.set(a(q,M,L,Y,V));for(let pt=0;pt<3;pt++)rt.push(f.r*J,f.g*J,f.b*J)})};for(let R=Math.floor(u*x/r);R<Math.floor(u*(x+1)/r);R++)for(let E=Math.floor(h*g/r);E<Math.floor(h*(g+1)/r);E++){let v=p(R,E),M=p(R,E+1),L=p(R+1,E+1),Y=p(R+1,E);_(v,M,L),_(v,L,Y)}if(!m.length)continue;let b=new ht.BufferGeometry;b.setAttribute("position",new ht.Float32BufferAttribute(m,3)),b.computeVertexNormals();let C=y.map(R=>new ht.Float32BufferAttribute(R,3));b.setAttribute("color",C[0]);let T=new ht.Mesh(b,new ht.MeshStandardMaterial({vertexColors:!0,roughness:.96}));T.receiveShadow=!0,T.userData.dress=C,l.add(T),d.push(T)}return l.look=x=>{for(let g of d)g.geometry.setAttribute("color",g.userData.dress[x])},l}function qu(n,t=190){let e=new Map,i=new ht.Object3D,s=new ht.Vector3;return{add(r,o=0,a=0,c=0,l=.2,f=1){typeof r=="string"&&(r=sn(r)),i.position.set(o,l,a),i.rotation.set(0,c,0),i.scale.setScalar(f),i.updateMatrix();for(let d of r.children){if(d.name==="sign"){let p=new ht.Mesh(d.geometry,d.material);p.name="sign",p.applyMatrix4(i.matrix),p.receiveShadow=!0,n.add(p);continue}let u=d.geometry.clone().applyMatrix4(i.matrix);u.computeBoundingSphere(),s.copy(u.boundingSphere.center);let h=[d.name,Math.floor(s.x/t),Math.floor(s.z/t)].join();e.has(h)||e.set(h,[]),e.get(h).push(u)}return this},kit(r,o,a,c,l,f){return this.add($u(r),o,a,c,l,f)},done(){for(let[r,o]of e){let a=r.split(",")[0],c=o.length>1?Vn(o):o[0];if(a==="lit"){let f=c.index.array.slice(),d=f.length/6,u=un(d+3),h=Array.from({length:d},(p,x)=>x);for(let p=d-1;p>0;p--){let x=Math.floor(u()*(p+1));[h[p],h[x]]=[h[x],h[p]]}h.forEach((p,x)=>c.index.array.set(f.subarray(p*6,p*6+6),x*6))}let l=new ht.Mesh(c,Kn[a]);if(l.name=a,l.castShadow=a==="body"||a==="lamps",l.receiveShadow=a!=="lit",n.add(l),o.length>1)for(let f of o)f.dispose()}e.clear()}}}function Ab(n,t,e,{cell:i=220,material:s=Kn.body,shadow:r=!0}={}){let o=[...new Set(e.map(h=>h[4]||0))],a=s.side===0&&!s.transparent&&!e.some(h=>Array.isArray(h[3])),c=(Array.isArray(t)?t:[t]).map(h=>a&&e.length?lf(h,o.length>6?null:o.map(p=>new ht.Vector3(hn.x*Math.cos(p)-hn.z*Math.sin(p),hn.y,hn.x*Math.sin(p)+hn.z*Math.cos(p)))):h),l=new Map,f=new ht.Object3D,d=new ht.Color,u=[];for(let h of e){let p=Math.floor(h[0]/i)+","+Math.floor(h[2]/i);l.has(p)||l.set(p,[]),l.get(p).push(h)}for(let h of l.values()){let p=new ht.InstancedMesh(c[0],s,h.length);h.forEach(([x,g,m,y=1,_=0,b],C)=>{f.position.set(x,g,m),f.rotation.set(0,_,0),Array.isArray(y)?f.scale.set(...y):f.scale.setScalar(y),f.updateMatrix(),p.setMatrixAt(C,f.matrix),b&&p.setColorAt(C,d.set(b))}),p.castShadow=r,a&&r&&ff(p),p.receiveShadow=!0,p.computeBoundingSphere(),n.add(p),u.push(p)}return{meshes:u,look(h){if(c.length>1)for(let p of u)p.geometry=c[h]},show(h){for(let p of u)p.visible=h}}}function Cb(n,t,e,{material:i=Kn.body,colors:s}={}){let r=new ht.InstancedMesh(t,i,e),o=new ht.Object3D;if(r.frustumCulled=!1,o.rotation.order="YXZ",n.add(r),s){let a=new ht.Color;for(let c=0;c<e;c++)r.setColorAt(c,a.set(s[c%s.length]))}r.set=(a,c,l,f,d=0,u=1,h=0,p=0)=>{let x=n.userData.move;if(x&&l>-400){let g=x(c,f);g?(c+=g[0],f+=g[1]):l=-900}o.position.set(c,l,f),o.rotation.set(p,d,h),Array.isArray(u)?o.scale.set(...u):o.scale.setScalar(u),o.updateMatrix(),r.setMatrixAt(a,o.matrix)},r.flush=()=>{r.instanceMatrix.needsUpdate=!0};for(let a=0;a<e;a++)r.set(a,0,-500,0,0,0);return r}function Rb(n,{n:t=220,color:e="#ffffff",size:i=3,speed:s=8,wind:r=0,opacity:o=.9,high:a=130}={}){let c=un(5),l=new ht.BufferGeometry,f=new Float32Array(t*3);for(let u=0;u<t;u++)f.set([(c()-.5)*300,c()*a,(c()-.5)*300],u*3);l.setAttribute("position",new ht.BufferAttribute(f,3));let d=new ht.Points(l,new ht.PointsMaterial({color:e,size:i,sizeAttenuation:!1,transparent:!0,opacity:o,depthWrite:!1}));return d.frustumCulled=!1,n.add(d),d.fall=(u,h,p)=>{if(!d.visible)return;d.position.set(h,0,p);let x=l.attributes.position;for(let g=0;g<t;g++){let m=x.getY(g)-u*s*(.8+g%5*.1),y=x.getX(g)+u*r;m<0&&(m+=a),y>150&&(y-=300),x.setXYZ(g,y,m,x.getZ(g))}x.needsUpdate=!0},d}var Ib=(n,t="#24303a",e="#f0c9a4",i)=>to(s=>{s.box(.42,.8,.3,0,0,0,t).cyl(.24,.33,.75,0,.75,0,n,6).ball(.24,0,1.68,0,e,0).ball(.25,0,1.8,-.04,"#4a3427",0),i&&i(s)}),Pb=(n,{trunk:t="#7a5636",bare:e=!1,tall:i=1}={})=>to(s=>{let r=Array.isArray(n)?n:[n];if(s.cyl(.16,.3,2.4*i,0,0,0,t,5),e){for(let o=0;o<5;o++)s.at(0,2*i,0,o*1.26,a=>a.slab([[0,0],[.16,0],[1.3,2.3],[1.2,2.35]],.12,0,0,0,t));return}s.ball(1.6,0,3.4*i,0,r[0],0).ball(1.2,.8,4.2*i,-.3,r[1]||r[0],0).ball(1.1,-.7,4.3*i,.4,r[2]||r[0],0)}),Lb=(n="#2f7350",t="#286546")=>to(e=>{e.cyl(.2,.26,1.4,0,0,0,"#6b4a30",5);for(let i=0;i<3;i++)e.cone(2.1-i*.55,2.7,0,1+i*1.6,0,i%2?n:t,7)}),Ub=(n="#3f9a56",t="#58b566",e=7)=>to(i=>{i.cyl(.17,.3,e,0,0,0,"#a98560",5);for(let s=0;s<9;s++){let r=new ht.BufferGeometry,o=s%3*.12,a=[[0,.1,0],[1.6,.75-o,.5],[1.6,.75-o,-.5],[3.5,-.75-o*3,0],[1.6,1-o,0]],c=[0,1,4,0,4,2,1,3,4,4,3,2];r.setAttribute("position",new ht.Float32BufferAttribute(c.flatMap(l=>a[l]),3)),r.computeVertexNormals(),r.rotateY(s*.698+.2),i.add(r,0,e,0,s%2?n:t)}});function Ku(n,t,e=.85){let i=new ht.Mesh(typeof t=="function"?to(t):t,new ht.MeshBasicMaterial({vertexColors:!0}));return i.power=s=>{i.material.color.setScalar(s),i.visible=s>0},i.power(e),n.add(i),i}function eo(n,t,e=.5){let i=[],s=[],r=new ht.Color,o=[[0,1],[.3,.62],[.6,.22],[1,0]],a=(f,d,u,h,p,[x,g])=>{i.push(f+Math.cos(p)*h*x,u,d+Math.sin(p)*h*x),g*=e,s.push(r.r*g,r.g*g,r.b*g)};for(let[f,d,u,h,p=.35]of t){r.set(h);for(let x=0;x<18;x++)for(let g=0;g<3;g++){let m=x*Math.PI/9,y=m+Math.PI/9,_=o[g],b=o[g+1];for(let[C,T]of[[y,_],[y,b],[m,b],...g?[[y,_],[m,b],[m,_]]:[]])a(f,d,p,u,C,T)}}let c=new ht.BufferGeometry;c.setAttribute("position",new ht.Float32BufferAttribute(i,3)),c.setAttribute("color",new ht.Float32BufferAttribute(s,3));let l=new ht.Mesh(c,new ht.MeshBasicMaterial({vertexColors:!0,transparent:!0,blending:ht.AdditiveBlending,depthWrite:!1}));return l.visible=!1,n.add(l),l}var mr="#2c363d",no="#e9b949",ju="#fff6e2",Wx="#d8cbb0",Xx=Math.PI/2,td={avalon:{arch:[[-60.2,-40,0,17.4],[-85.2,17,0,17.5],[27,38,1,17.5]],lamps:{"0,3":[-7,15,33],"0,4":[-6,13,37],"1,0":[-7,15,38],"1,1":[-7,15,35],"1,3":[-7,18,37]}},pine:{arch:[[-56.2,71.5,0,20.5],[-67.2,11.5,0,20.5],[82.8,-106.5,0,16.4]],lamps:{"1,3":[-6,15,37],"2,3":[-7,15]}},kings:{arch:[[-5.2,-55.5,0,18.4],[-150.2,50.5,0,14.5],[131.8,99.5,0,12.4]],lamps:{"0,1":[-7,15,41],"0,4":[-7,15,37.5],"1,1":[-7,15,37.5],"2,1":[-7,15,37.5],"2,2":[-7,15,37.5]}},millbrook:{arch:[[-38.2,-48,0,17.4],[-160.2,-3,0,11.5],[-278.2,-54,0,11.4]],lamps:{"0,0":[-4.5,16,39],"0,1":[-4.5,16,39],"0,2":[-5,16,39],"0,3":[-4.5,15.5,39],"1,1":[-4.5,15.5,39],"1,2":[-5.5,15.5,39],"1,3":[-5,15.5],"1,4":[-7,15,39],"2,0":[-5,16.5,39],"2,1":[-4.5,15.5,39],"2,2":[-5,15.5,39],"2,3":[-5.5,15.5,39],"2,4":[-4.5,16.5,39]}},calder:{arch:[[-20.2,16,0,13.5],[38.8,-104.5,0,12.4],[275.8,16,0,13.5]],lamps:{"1,3":[-7,15,41]}},merrin:{arch:[[-140.2,-32.5,0,20.5],[97.8,-95.5,0,26.4],[232.8,53.5,0,24.5]],lamps:{"2,2":[-7,19,37]}},mesa:{arch:[[119.8,-103.5,0,10.4],[365.8,16.5,0,22.5],[119.8,79.5,0,28.5]],lamps:{"0,0":[-7,13,37],"0,1":[-7,13,37],"1,0":[-7,13,37],"1,1":[-7,13,37],"1,2":[-7,13,37],"1,3":[-7,13,37],"1,4":[-7,13,37],"2,0":[-7,13,37],"2,1":[-7,13,37],"2,2":[-7,13,37],"2,3":[-7,13,37],"2,4":[-7,13,37]}},halden:{arch:[[-58.2,-100.5,0,12.4],[224.8,70.5,0,14.5],[-36.2,70.5,0,14.5]],lamps:{"0,0":[-7,15,36],"0,2":[-7,15,37.5],"1,1":[-7,15,37.5],"2,2":[-7,15,43.5],"2,3":[-7,15,37.5]}},frost:{arch:[[-156.2,-108.5,0,12.4],[-37.2,-108.5,0,12.4],[-11.2,93.5,0,12.4]],lamps:{"2,1":[-7,14,37]}},vine:{arch:[[-6.2,-82.5,0,12.4],[49.8,132.5,0,14.4],[229.8,25.5,0,12.5]],lamps:{"0,2":[-7,15,38],"2,1":[-7,14,37]}},brisa:{arch:[[67.8,18.5,0,14.5],[-72.2,-108.5,0,12.4],[-47.2,148.5,0,14.4]],lamps:{"1,2":[-7,16,37],"2,3":[-7,15,41]}},carrow:{arch:[[59.5,-122,1,12.5],[-56.2,-10.5,0,12.5],[43.5,22,1,12.5]],lamps:{"0,0":[-7,13,37],"0,1":[-7,13,37],"0,2":[-7,13,37],"0,4":[-7,13,37],"1,0":[-7,13,37],"1,2":[-7,13,37],"1,3":[-7,13,37],"1,4":[-7,13,37],"2,0":[-7,13,37],"2,1":[-7,13,37],"2,3":[-7,13,37],"2,4":[-7,13,37]}},silver:{arch:[[-13,-44,1,21],[240.5,-101,1,26.4],[-115,81,1,21]]},coral:{arch:[[-38.2,-96.5,0,12.4],[131.8,97.5,0,12.4],[381.8,-76.5,0,12.4]],lamps:{"0,0":[-7,15,40]}},aurelia:{arch:[[-60.2,-108.5,0,12.4],[-40.2,46,0,15.5],[188.8,-56.5,0,12.4]],lamps:{"0,4":[-7,15,37.5],"1,3":[-7,15,37.5],"2,0":[-7,15,37.5]}}},Yx=[-7,15,37],Qu=19.7;var kx=(n,t,e,i)=>{let[s,r,o=0]=t[e][i];return((td[n].lamps||{})[e+","+i]||Yx).map(a=>o?[s+Qu,r-a,o]:[s+a,r+Qu,o])};function Zx(n,t,e,i,s){let r=t/2,o=Math.min(t-2.4,17);for(let a of[-r,r])n.box(1.8,1.4,1.8,a,0,0,Wx).box(1.4,9.6,1.4,a,1.4,0,ju).box(2,.5,2,a,11,0,no).box(1,3.2,.16,a,6.4,.72,i).lamp(.75,a,12.2,0);n.box(t-1.4,1,.7,0,10.2,0,mr).box(o,3.4,.9,0,10.2,0,mr).box(o+.4,.35,1.2,0,13.6,0,no).box(o+.4,.35,1.2,0,9.9,0,no).sign(e.toUpperCase(),o-.6,2.9,i,ju,0,11.9,.5),n.slab([[-3.4,0],[3.4,0],[2.2,1.5],[0,2.3],[-2.2,1.5]],.9,0,13.95,0,i),s(n,1.8,0,14.95,.48);for(let a=0;a<9;a++)n.lamp(.2,(a-4)*o/9.5,9.75,.3)}function Jx(n,t,e){n.cyl(.5,.7,1.2,0,0,0,mr,8).cyl(.2,.26,9,0,1.2,0,mr,8).box(3.4,.2,.2,0,9.6,0,mr).ball(.3,0,10.4,0,no,1);for(let i of[-1,1])n.cyl(.4,.25,.3,i*1.6,9.8,0,mr,8).lamp(.85,i*1.6,10.8,0).box(2.1,4.6,.14,i*1.45,4.4,0,t).box(2.1,.4,.2,i*1.45,8.9,0,no),e(n,1.9,i*1.45,6.7,.09)}function ed(n,t,{d:e,name:i,who:s,slots:r}){let o=e%3,a=new Me,[c,l,f,d]=td[n].arch[o],u=[],h=[],p=(m,y,_,b,C)=>h.push(new ht.PlaneGeometry(y,y).translate(_,b,C).applyMatrix4(m.m));a.at(c,.15,l,f?0:Xx,m=>Zx(m,d,i,s.color,p));for(let m of r)for(let[y,_,b]of kx(n,t,o,m))a.at(y,.15,_,b,C=>Jx(C,s.color,p)),u.push([y,_,9,"#ffc873"]);let x=a.done("gate"),g=new ht.Mesh(Vn(h),Nu(s));return g.name="sign",x.add(g),x.traverse(m=>{m.userData.own=1}),{group:x,lit:u}}var ee=Math.PI/2,Fe="#e9b949",so="#a8824f",id=["#3f7a45","#4f8f4a","#5f9a4c"];function Xe(n,t,e,i,s,r,o,a,c,l,f=0){let d=Math.max(3,Math.round(e/1.5)),u=[],h=t()<.5;for(let x=0;x<=d;x++){let g=h?x/d:1-x/d;u.push([e/2-e*x/d,i*Math.min(1,s+(1-s)*(1-g)*1.25-t()*.16)])}let p=new ht.Shape([[-e/2,0],[e/2,0],...u].map(x=>new ht.Vector2(...x)));for(let x=0;x<f;x++){let g=-e/2+(x+.5)*e/f,m=3.6;if(u.reduce((b,C)=>Math.abs(C[0]-g)<1.6?Math.min(b,C[1]):b,i)<m+2)continue;let _=new ht.Path;_.moveTo(g-.8,1.2),_.lineTo(g+.8,1.2),_.lineTo(g+.8,m),_.absarc(g,m,.8,0,Math.PI,!1),_.lineTo(g-.8,1.2),p.holes.push(_)}return n.at(r,o,a,c,x=>x.add(new ht.ExtrudeGeometry(p,{depth:.8,bevelEnabled:!1,curveSegments:6}),0,0,-.4,l,.78))}var Je=(n,t,e,i,s,r,o,a=0)=>{for(let c=0;c<r;c++){let l=t()*6.28,f=Math.sqrt(t())*s,d=.5+t()*1.1;n.at(e+Math.cos(l)*f,a,i+Math.sin(l)*f*.7,t()*3,u=>u.box(d*1.5,d*.8,d,0,0,0,o[c%o.length]))}},wn=(n,t,e,i,s,r,o,a)=>{for(let c=0;c<a;c++)n.ball(.5+t()*.7,e+(t()-.5)*r,i+t()*t()*o,s+t()*.3,id[c%3],0)},Tn=(n,t,e,i,s,r,o,a=0)=>{for(let c=0;c<o;c++){let l=e+(t()-.5)*s,f=i+(t()-.5)*r;n.ball(.5+t()*.8,l,a+.3,f,id[c%3],0)}},gr=(n,t,e,i,s,r,o=0)=>n.at(i,s,r,o,a=>{let c=Math.max(1,Math.round(t/3)),l=Math.round(e/2.6);for(let f=0;f<=c;f++)for(let d of[0,1.5])a.box(.16,e+.8,.16,-t/2+f*t/c,0,d,"#7f8b92");for(let f=1;f<=l;f++)a.box(t+.4,.16,1.6,0,f*e/l-.2,.75,"#d2a866").box(t,.1,.1,0,f*e/l+.7,1.5,"#7f8b92");for(let f=0;f<c;f++)a.slab([[-.07,0],[.07,0],[t/c+.07,e/l],[t/c-.07,e/l]],.08,-t/2+f*t/c,f%l*e/l,1.5,"#7f8b92")});function $x(n,t){let e=un(210),i=t<2,s=t===3,r=t>1,o=r?"#f6e6cf":"#c9bda6",a=r?"#e8c9a8":"#ab9f8a",c=r?"#ffffff":"#ded5c3",l=s?"#2a9d94":"#6f9188",f="#8d8570",d="#8c8471",u=["#b3a892","#9d937f","#c4b9a3","#8d7058"];n.box(74,1.6,31,0,0,-8,s?"#e9dcc3":r?"#d8ccb4":"#a9a18c").box(75,.4,32,0,1.4,-8,s?"#fff6e2":"#bdb39c");for(let _=0;_<4;_++)n.box(16-_*.1,1.6-_*.4,1,0,0,8+_,r?"#fff6e2":"#b5ab95");let h=1.8;for(let _ of[-1,1]){let b=_*19.5;if(i&&_>0){Xe(n,e,21,10,.42,b,h,-2,0,o,6),Xe(n,e,21,10,.7,b,h,-16,0,a,6),n.box(20,.2,13,b,h,-9,"#6d6553");for(let T of[13,18.4,23.6])n.box(.6,6+e()*3,.6,T,h,-9,a);if(t<1){Je(n,e,b,-9,8,34,u,h);for(let T=0;T<6;T++)n.at(b-7+T*3,h+.6,-9+(e()-.5)*6,e()*3,R=>R.slab([[-4,0],[4,1.8],[4,2.3],[-4,.5]],.5,0,0,0,"#5b4632"));Tn(n,e,b,-9,16,9,12,h),n.tree(b+2,-10,1.5,h,0)}else for(let T=0;T<5;T++)n.slab([[0,0],[.4,0],[3.4,6.5],[3,6.5]],.4,b-8+T*4,h,-.6,so)}else{if(n.box(21,10,14,b,h,-9,o).box(21.6,.5,14.6,b,h+5,-9,c).box(21.8,.7,14.8,b,h+10,-9,c),r){if(n.hip(21,14,4.2,14,b,h+10.7,-9,l),s)for(let T=0;T<3;T++)n.at(b-5+T*5,h+12,-4.6,0,R=>R.box(1.9,1.9,2.4,0,0,0,c).gable(2.6,2.8,1.1,0,1.9,0,l).pane(0,1,1.25,1.1,1.2))}else{n.hip(21,14,4.2,14,b,h+10.7,-9,"#7d8a80");for(let[T,R,E]of[[-5,-5.6,2.6],[2,-4.6,1.9],[6,-5.4,1.6]])n.at(b+T,h+11.6,R,0,v=>v.slab([[-E,0],[E*.8,.2],[E,1.2],[E*.3,1.7],[-E*.7,1.3]],.2,0,.4,1.1,"#3b3a35"))}for(let T=0;T<6;T++){let R=b-8.6+T*3.44;r?n.arch(R,h+.5,-1.96,1.9,2.4,c).win(R,h+6.6,-1.96,1.5,2.2,{frame:c}):(n.box(1.9,3.4,.12,R,h+.5,-1.95,"#3b3a35").box(1.5,2.2,.12,R,h+6.6,-1.95,"#3b3a35"),T%2&&n.box(2.2,.4,.2,R,h+1.4,-1.86,"#8a6b45").box(2.2,.4,.2,R,h+2.5,-1.86,"#8a6b45"),n.box(.5,1+e()*2.4,.05,R+1.5,h+6-e(),-1.97,d))}}}for(let _ of[-1,1]){let b=_*32.4;if(i&&_>0){Xe(n,e,9.6,11,.5,b,h,-3.4,0,o,2),Xe(n,e,9.6,13,.6,b+4.4,h,-8,ee,a,2),Xe(n,e,9.6,12,.8,b,h,-12.6,0,a),Xe(n,e,9.6,12,.7,b-4.4,h,-8,ee,a),t||(Je(n,e,b+1,-1,4.4,16,u,h),wn(n,e,b+5,h,-8,1,5,9));continue}n.box(9.6,14,10,b,h,-8,o).box(10.2,.5,10.6,b,h+5,-8,c).box(10.6,.9,11,b,h+13.6,-8,c);for(let T of[-4.7,4.7])n.box(.7,13.6,.3,b+T,h,-2.9,c);if(r){if(n.arch(b,h+.6,-2.94,2.8,2.6,c).win(b,h+7.4,-2.94,2.4,3.4,{frame:c}),_>0)for(let T of[-10.4,-5.6])n.at(b+4.84,h,T,ee,R=>R.arch(0,.6,0,1.9,2.6,c).win(0,7.4,0,1.7,3.2,{frame:c}))}else n.box(2.8,4,.12,b,h+.6,-2.94,"#3b3a35").box(2.4,3.4,.12,b,h+7.4,-2.94,"#3b3a35").box(3.4,.4,.2,b,h+8.2,-2.86,"#8a6b45").box(3.4,.4,.2,b,h+9.6,-2.86,"#8a6b45");n.cyl(4,4.3,1.6,b,h+14.5,-8,o,16).dome(4.3,b,h+16.1,-8,i?"#7b9086":l),s&&n.cyl(.8,.9,1.4,b,h+20,-8,c,10).dome(1,b,h+21.4,-8,Fe).finial(b,h+22.2,-8,.9)}n.box(20,12.4,19,0,h,-8.5,o).box(20.8,.8,19.8,0,h+12,-8.5,c);let p=h+12.8,x=-8.5;n.cyl(8.6,9,4.6,0,p,x,o,24).cyl(9.2,9.2,.6,0,p+4.4,x,c,24);for(let _=0;_<12;_++)n.at(0,p,x,_*Math.PI/6+.26,b=>r?b.win(0,1,8.98,1.7,2.6,{frame:c}):b.box(1.7,2.6,.12,0,1,8.92,"#3b3a35"));let g=(_,b,C=ee,T=.5)=>{for(let v=0;v<8;v++){let M=v/8*C,L=(v+1)/8*C;n.at(0,p+5,x,_,Y=>{let V=new ht.BoxGeometry(T,8.9*C/8*1.08,T);V.rotateX(-(M+L)/2),Y.add(V,0,Math.sin((M+L)/2)*8.9,Math.cos((M+L)/2)*8.9,b)})}};if(s){n.dome(8.5,0,p+5,x,"#59bdb8");for(let _=0;_<12;_++)g(_*Math.PI/6,Fe,ee,.34);for(let _=0;_<24;_++)for(let[b,C]of[[.12,.3],[.7,.22]])n.lamp(C,Math.sin(_*Math.PI/12)*Math.cos(b)*9,p+5+Math.sin(b)*9,x+Math.cos(_*Math.PI/12)*Math.cos(b)*9);n.cyl(1.7,2,2.4,0,p+13.4,x,c,12).dome(2,0,p+15.8,x,l).cyl(.14,.2,1.4,0,p+17.6,x,Fe,8).finial(0,p+18.6,x,2.2)}else for(let _=0;_<12;_++){let b=_*Math.PI/6;g(b,r?"#55636b":"#6b5d4c",i&&_>0&&_<5?.45+e()*.5:ee,.42)}if(!s){n.cyl(8.3,8.3,.2,0,p+4.95,x,"#3f3d37",24);for(let _ of[.45,.95]){let b=new ht.TorusGeometry(8.9*Math.cos(_),.18,5,24,i?4.2:6.283).rotateX(ee).rotateY(i?1.75:0);n.add(b,0,p+5+8.9*Math.sin(_),x,r?"#55636b":"#6b5d4c")}}if(i)for(let[_,b]of[[3.5,1.3],[5.1,.9]])n.add(new ht.SphereGeometry(8.7,10,7,_,b,.25,1.3),0,p+5,x,"#7b9086");if([-7.4,-4.4,-1.5,1.5,4.4,7.4].forEach((_,b)=>{if(!t&&(b===4||b===5)){n.cyl(.75,.85,b===4?2.6:4.4,_,h,4.4,a,10);return}n.cyl(.62,.74,9.2,_,h,4.4,c,12).box(1.9,.5,1.9,_,h+9.2,4.4,c).box(1.9,.4,1.9,_,h,4.4,c)}),t)n.box(18.4,1.6,5.4,0,h+9.7,3,o).gable(19.2,5.6,3.6,0,h+11.3,3,c),s&&n.gable(15,.1,2.6,0,h+11.75,5.86,l).sign("THE HALCYON",13,1.15,"#1c6f78","#f6dc98",0,h+10.5,5.76);else{n.box(12,1.6,5,-2.8,h+9.7,3,a).slab([[-8.8,0],[3,0],[1.6,1.9],[0,2.9]],4.6,0,h+11.3,3,a);for(let[_,b,C]of[[8.6,9.8,.5],[4.2,14.6,-.9]])n.at(_,1,b,C,T=>{let R=new ht.CylinderGeometry(.62,.72,5.6,10);R.rotateZ(ee),T.add(R,0,0,0,c)})}if(r)n.at(0,0,0,0,_=>{for(let b of[-6,0,6])_.arch(b,h+.1,1.06,2.6,4.2,c)});else for(let _ of[-6,0,6])n.box(2.6,5.6,.12,_,h,1.06,"#2f2e2a");if(n.box(30,.5,12,0,0,19,s?"#fff6e2":r?"#d8ccb4":"#a39a86").box(27,.1,9,0,.46,19,s?"#4fd0d6":"#6f7a5e"),s)for(let _=0;_<5;_++)n.box(27,.03,.16,0,.56,15.4+_*1.8,"#c9f3f2");if(s){for(let _ of[-1,1]){n.hedge(15,1.2,_*25,9.6).hedge(15,1.2,_*25,23.6);for(let b=0;b<4;b++)n.cypress(_*(19+b*4),11.8,.95);for(let b=0;b<3;b++)n.parasol(_*(20+b*4.4),19.5,["#e9a820","#2a9d94","#ffffff"][b],.1).lounger(_*(20+b*4.4)+1.6,20,.1);n.palm(_*36,15,1.2).palm(_*37.4,21,1).flag(_*14,.5,10.6,_>0?Fe:"#2a9d94",7),n.lamp(.5,_*9,3.6,12.6).cyl(.1,.14,3.2,_*9,.2,12.6,"#2c363d",6).lamp(.5,_*16.4,3.6,26).cyl(.1,.14,3.2,_*16.4,.2,26,"#2c363d",6)}for(let _=0;_<10;_++)n.lamp(.24,-13.6+_*3,1.1,25.2)}if(!t){Tn(n,e,0,19,26,9,16,.4),Tn(n,e,-26,14,22,18,26),Tn(n,e,26,14,22,18,26);for(let[_,b,C]of[[-34,12,1.5],[-27,22,1.2],[23,13,1.7],[35,19,1.3],[-18,11,1],[30,24,.9]])n.tree(_,b,C,0,0);Je(n,e,11,10.5,6,14,u),Je(n,e,24,1,7,14,u,h),wn(n,e,-20,h,-1.8,20,7,36),wn(n,e,-32,h,-2.7,9,10,22),wn(n,e,-5,h,1.2,9,9,18),wn(n,e,6,p-1,1.4,8,3,10)}let y=(_,b=so)=>n.box(7,.35,1.5,0,-.3,_,b);if(t){for(let _=0;_<7;_++)y(31.4+_*1.6,_%2?"#b48a5e":so);for(let _ of[32,36.5,41])for(let b of[-3.3,3.3])n.cyl(.3,.3,5,b,-4,_,"#7a5a3a",6)}else{for(let _ of[0,1,3])y(31.4+_*1.6,"#8a7455");for(let _ of[32,36.5,41])for(let b of[-3.3,3.3])n.cyl(.3,.3,3.4+e()*2,b,-4,_,"#6b5540",6)}if(t&&n.at(9,-2.6,37,ee,_=>{_.slab([[-5,1.7],[5.4,2],[4,0],[-4.6,0]],3.4,0,0,0,s?"#1c6f78":"#55606a",.1),s?_.box(5,1.3,2.4,-.8,1.8,0,"#ffffff").box(5.8,.2,3,-.8,3.1,0,Fe):_.box(5,1.2,2.4,-1.4,1.8,0,"#c98b5a")}),t===1||t===2){let _=[[-28,13,"#2c5d8f"],[-28,18.4,"#e9a820"]];for(let[b,C,T]of _)n.box(9,3,3.2,b,.1,C,T).box(9.2,.2,3.4,b,3.1,C,"#dfe6ea").box(1.2,2.2,.1,b+2.6,.1,C+1.62,"#ffffff").box(2.2,1.1,.1,b-1.4,1.2,C+1.62,"#33424b");for(let[b,C,T]of[[22,12,"#c98b5a"],[26,12,"#c98b5a"],[22,15.6,"#d8ccb4"],[26.6,15.6,"#d2a866"],[31,13,"#d2a866"]])n.box(3,1.7,2.4,b,.1,C,T);t<2&&Je(n,e,25,22,5,26,u),gr(n,18,12.6,0,h,6.6),gr(n,9,15,-32.4,h,-2.4),t>1?(gr(n,9,15,32.4,h,-2.4),gr(n,9,15,37.6,h,-8,ee),gr(n,16,5.4,0,p,1.2),n.box(18.6,1.4,.1,0,h+6,8.2,"#1c6f78").sign("OPENING SOON",12,1.1,"#1c6f78","#fff6e2",0,h+6.7,8.32)):n.at(-19.5,h+10.9,-5.4,0,b=>b.slab([[0,0],[3.6,-4.2],[3.8,-4],[.2,.2]],15,0,4.4,0,"#3f7fb0").fixLast(0,4.6,0))}}var ni=["#b3a892","#9d937f","#c4b9a3","#8d7058"],Le="#3b3a35",nd="#8a6b45",F=1.8,io=(n,t="#8f8873",e=.45)=>"#"+new ht.Color(n).lerp(new ht.Color(t),e).getHexString();function dn(n,t,e){let i=un(e.seed),s=t<2,r=!s,o=t===3,a=r?e.w:io(e.w),c=r?e.w2:io(e.w2),l=r?e.trim||"#ffffff":io(e.trim||"#ffffff","#8f8873",.3),f=o?e.tile:io(e.tile,"#8b8f86",r?.35:.6),d={k:n,r:i,stage:t,ruin:s,fresh:r,done:o,W:a,W2:c,TRIM:l,TILE:f};return d.row=(u,h,p,x,{step:g=3.4,arch:m=0,z:y=.04}={})=>{let _=Math.max(1,Math.floor((u-1)/g));for(let b=0;b<_;b++){let C=(b-(_-1)/2)*u/_;r?m?n.arch(C,h,y,x,p-x/2,l):n.win(C,h,y,x,p,{frame:l}):(n.box(x,p,.12,C,h,y,Le),i()<.4&&n.box(x+.4,.36,.2,C,h+p*.3,y+.08,nd).box(x+.4,.36,.2,C,h+p*.65,y+.08,nd))}},d.sides=(u,h,p,x,g)=>{n.at(u,0,h+x/2,0,()=>g(p)),n.at(u+p/2,0,h,ee,()=>g(x))},d.ruinBox=(u,h,p,x,g,m=F,y=a)=>{if(Xe(n,i,p,g,.4,u,m,h+x/2-.4,0,y,Math.max(1,Math.round(p/4))),Xe(n,i,x,g,.5,u+p/2-.4,m,h,ee,c,Math.max(1,Math.round(x/5))),Xe(n,i,p,g,.75,u,m,h-x/2+.4,0,c),Xe(n,i,x,g,.7,u-p/2+.4,m,h,ee,c),n.box(p-.8,.2,x-.8,u,m,h,"#6d6553"),!t)Je(n,i,u,h,Math.min(p,x)*.4,18,ni,m),Tn(n,i,u,h,p*.7,x*.6,7,m),Je(n,i,u+p*.2,h+x/2+2.4,3.4,10,ni,m),p>12&&n.tree(u+1,h,1.2,m,0);else for(let _=0;_<Math.floor(p/4);_++)n.slab([[0,0],[.4,0],[2.6,g*.6],[2.2,g*.6]],.4,u-p/2+1+_*4,m,h+x/2+1,so)},d.roof=(u,h,p,x,g,m,y,_=f)=>{if(y==="hip"?n.hip(x+1,g+1,m,Math.abs(x-g)+.1,u,h,p,_):y==="gable"?n.at(u,h,p,ee,b=>b.gable(g+1.4,x+1,m,0,0,0,_)).at(u,h,p,ee,b=>b.gable(g-.4,x+1.1,m*.8,0,.02,0,a)):y==="front"?n.gable(x+1.4,g+1,m,u,h,p,_).gable(x-.4,g+1.1,m*.8,u,h+.02,p,a):y==="mansard"?n.taper(x+.8,g+.8,m*.75,x-3,g-3,u,h,p,_).box(x-3,.3,g-3,u,h+m*.75,p,l).box(x-4.4,.1,g-4.4,u,h+m*.75+.3,p,"#a9a493"):n.box(x-.6,.3,g-.6,u,h-.1,p,"#a9a493").box(x+.5,1,.5,u,h,p+g/2,l).box(.5,1,g+.5,u+x/2,h,p,l).box(x+.5,1,.5,u,h,p-g/2,l).box(.5,1,g+.5,u-x/2,h,p,l),s&&y!=="flat")for(let b=0;b<3;b++){let C=.2+i()*.4,T=1+i()*1.1;(y==="hip"||y==="gable")&&n.at(u+(b-1)*x*.27,h+m*C+.15,p+(g+1.2)/2*(1-C)+.1,0,R=>R.add(new ht.CircleGeometry(T,6).rotateX(-ee+Math.atan2(m,g/2)*.98),0,.15,0,Le))}},d.wing=(u,h,p,x,g,{roof:m="hip",rh:y=4,floors:_=2,lost:b=0,arch:C=1,step:T=3.4,y:R=F,c:E=a}={})=>{if(b&&s)return d.ruinBox(u,h,p,x,g,R,E);let v=g/_;n.box(p,g,x,u,R,h,E).box(p+.7,.6,x+.7,u,R+g-.1,h,l);for(let M=1;M<_;M++)n.box(p+.4,.35,x+.4,u,R+M*v,h,l);d.sides(u,h,p,x,M=>{for(let L=0;L<_;L++)d.row(M,R+L*v+.9,v*(L?.5:.62),L?1.4:1.7,{step:T,arch:C&&!L})}),m!=="none"&&d.roof(u,R+g+.4,h,p,x,y,m),!t&&i()<.8&&wn(n,i,u-p*.2,R,h+x/2+.1,p*.5,g*.8,16)},d.cap=(u,h,p,x,g,m,y=f)=>{g==="dome"?n.cyl(x*.47,x*.5,1,u,h,p,a,16).dome(x*.5,u,h+1,p,y):g==="cone"?n.cone(x*.66,m,u,h,p,y,14):g==="pyr"?n.taper(x+1.4,x+1.4,m,.2,.2,u,h,p,y):g==="onion"?n.add(new ht.LatheGeometry([[.36,0],[.5,.12],[.56,.28],[.5,.46],[.32,.64],[.13,.8],[0,1]].map(([_,b])=>new ht.Vector2(_*x,b*m)),16),u,h,p,y,.8):g==="wall"&&d.teeth(u,h,p,x),o&&g!=="wall"&&n.finial(u,h+(g==="dome"?x*.5+.7:m-.3),p,Math.min(1.4,x*.16))},d.teeth=(u,h,p,x,g=x,m=a)=>{n.box(x+1,1,g+1,u,h,p,m);for(let[y,_,b]of[[x+1,0,g/2+.1],[x+1,0,-g/2-.1],[g+1,ee,x/2+.1],[g+1,ee,-x/2-.1]]){let C=Math.max(2,Math.round(y/2.4));for(let T=0;T<C;T++){if(s&&i()<.35)continue;let R=-y/2+(T+.5)*y/C;n.box(_?.8:1.2,1.3,_?1.2:.8,u+(_?b:R),h+1,p+(_?R:b),m)}}},d.tower=(u,h,p,x,{cap:g="cone",ch:m=p*1.3,lost:y=0,round:_=0,y:b=F,c:C=a,slit:T=1.2,step:R=5}={})=>{if(y&&s){if(_){n.cyl(p/2,p/2+.2,x*.36,u,b,h,C,14).cyl(p/2-.8,p/2-.8,.1,u,b+x*.36,h,Le,14);for(let E=0;E<6;E++)i()<.7&&n.at(u,b+x*.36,h,E*1.05,v=>v.box(p*.36,.8+i()*3,.8,0,0,p/2-.5,C));t||(Je(n,i,u,h+p/2+1,3,12,ni,b),wn(n,i,u,b,h+p/2,p*.7,x*.3,8))}else d.ruinBox(u,h,p,p,x*.55,b,C);return}if(_){n.cyl(p/2,p/2+.25,x,u,b,h,C,16).cyl(p/2+.5,p/2+.3,.8,u,b+x-.4,h,l,16);for(let E of[.1,ee-.1])for(let v=0;v<Math.floor(x/R);v++)n.at(u,b,h,E,M=>r?M.win(0,1.4+v*R,p/2+.12,T,2.2,{frame:l}):M.box(T,2.2,.2,0,1.4+v*R,p/2+.1,Le))}else n.box(p,x,p,u,b,h,C).box(p+.8,.8,p+.8,u,b+x-.4,h,l),d.sides(u,h,p,p,()=>{for(let E=0;E<Math.floor(x/R);E++)d.row(p,b+1.4+E*R,2.6,T,{step:p})});d.cap(u,b+x+.4,h,p,g,m),t||wn(n,i,u,b,h+p/2+.1,p*.7,x*.5,10)},d.porch=(u,h,p,x,g,m,y)=>{for(let _=0;_<g;_++){let b=u-p/2+1+_*(p-2)/(g-1);if(!t&&_>g-3){n.cyl(.75,.85,2+i()*3,b,F,h,c,10);continue}n.cyl(.6,.72,x,b,F,h,l,10).box(1.7,.4,1.7,b,F+x-.1,h,l)}t?(n.box(p+.6,1.6,m,u,F+x+.3,h-m/2+.8,a).gable(p+1.4,m+.2,p*.19,u,F+x+1.9,h-m/2+.8,l),o&&n.gable(p*.78,.1,p*.13,u,F+x+2.2,h+.95,f).sign(y,p*.72,1.1,e.sign||"#24415c","#f6dc98",u,F+x+1.1,h+.88)):(n.box(p*.6,1.3,m,u-p*.2,F+x+.3,h-m/2+.8,c),n.at(u+p*.34,1,h+5,.5,_=>_.add(new ht.CylinderGeometry(.6,.7,5,10).rotateZ(ee),0,.5,0,l)))},d.board=(u,h,p,x,g)=>{o&&n.box(h+.5,1.7,.2,p,x-.85,g-.12,"#2c363d").sign(u,h,1.3,e.sign||"#24415c","#f6dc98",p,x,g+.02)},d.base=(u=74,h=31,p=-8)=>{n.box(u,1.6,h,0,0,p,o?e.stone||"#e9dcc3":r?"#d8ccb4":"#a9a18c").box(u+1,.4,h+1,0,1.4,p,o?"#fff6e2":"#bdb39c");for(let x=0;x<4;x++)n.box(14,1.6-x*.4,1,0,0,p+h/2+.5+x,r?"#fff6e2":"#b5ab95")},d.busy=u=>{if(t===1||t===2)for(let[h,p,x,g,m=0,y=F]of u)gr(n,h,p,x,y,g,m)},d.yard=({plant:u="tree",front:h=0}={})=>{let p=(x,g,m)=>u==="palm"?n.palm(x,g,m,0):u==="cypress"?n.cypress(x,g,m):u==="none"?0:n.tree(x,g,m,0,0);if(!t){Tn(n,i,-22,18,26,14,22),Tn(n,i,22,18,26,14,22),Tn(n,i,0,16,16,8,6);for(let[x,g,m]of[[-32,13,1.4],[-25,23,1.1],[24,14,1.5],[34,21,1.2]])p(x,g,m);Je(n,i,13,13,5,12,ni)}if(t===1||t===2){for(let[x,g,m]of[[-28,14,"#2c5d8f"],[-28,19.4,"#e9a820"]])n.box(9,3,3.2,x,.1,g,m).box(9.2,.2,3.4,x,3.1,g,"#dfe6ea").box(1.2,2.2,.1,x+2.6,.1,g+1.62,"#ffffff").box(2.2,1.1,.1,x-1.4,1.2,g+1.62,"#33424b");for(let[x,g,m]of[[22,14,"#c98b5a"],[26,14,"#c98b5a"],[22,17.6,"#d8ccb4"],[26.6,17.6,"#d2a866"],[31,15,"#d2a866"]])n.box(3,1.7,2.4,x,.1,g,m);t<2&&Je(n,i,24,23,4,20,ni)}if(o&&!h){n.box(8,.1,18,0,.1,20,"#e6d9bf");for(let x of[-1,1]){n.box(20,.1,2,x*20,.1,19,"#e6d9bf").hedge(17,1.2,x*21,13.4).hedge(17,1.2,x*21,25);for(let g=0;g<4;g++)p(x*(13.5+g*5.4),15.8,u==="palm"?.9:.8);for(let g of[0,1,2])n.box(4.4,.35,2,x*(14.5+g*5.6),.1,22.2,["#d6504a","#e9b949","#b56aa8"][g]);n.lamp(.5,x*5.4,3.6,14).cyl(.1,.14,3.2,x*5.4,.2,14,"#2c363d",6).lamp(.5,x*5.4,3.6,26).cyl(.1,.14,3.2,x*5.4,.2,26,"#2c363d",6)}n.cyl(3.4,3.6,.8,0,.1,20,"#fff6e2",20).cyl(3,3,.1,0,.85,20,"#4fd0d6",20).cyl(.4,.7,2,0,.8,20,"#fff6e2",10).ball(.6,0,3,20,"#bdeef0",0)}},d}function qx(n,t,e,i,s,r,o,a){let c=(f,d)=>vs(wi([-t/2-f,i-e/2-f,t/2+f,i+e/2+f]),d).map(([u,h])=>new ht.Vector2(u,-h)),l=(f,d,u,h,p=9)=>n.add(new ht.ExtrudeGeometry(new ht.Shape(c(f,p)),{depth:u-d,bevelEnabled:!1}).rotateX(-ee),0,d,0,h);l(0,-s,.02,o),l(-1.4,0,.1,r,8),a&&l(7,-s,-s+.3,a,15)}var La=(n,t,e,i,s,r,o,a)=>n.at(t,e,i,0,c=>{let l=new ht.BoxGeometry(o,s,o);l.translate(0,s/2,0),l.rotateZ(r),c.add(l,0,0,0,a)}),Kx=(n,t,e,i,s,r,o=0)=>n.at(e,0,i,s,a=>{let c=un(77);for(let l=0;l<7;l++)(t||[0,1,3].includes(l))&&a.box(7,.35,1.5,0,-.3,.8+l*1.6,t?l%2?"#b48a5e":so:"#8a7455");for(let l of[2,6.5,11])for(let f of[-3.3,3.3])a.cyl(.3,.3,t?6:4+c()*2,f,-5,l,"#6b5540",6);t&&a.at(9,o-2.6,7,ee,l=>{l.slab([[-5,1.7],[5.4,2],[4,0],[-4.6,0]],3.4,0,0,0,t===3?r:"#55606a",.1),t===3?l.box(5,1.3,2.4,-.8,1.8,0,"#ffffff").box(5.8,.2,3,-.8,3.1,0,Fe):l.box(5,1.2,2.4,-1.4,1.8,0,"#c98b5a")})}),sd={pine(n,t){let e=dn(n,t,{seed:311,w:"#a9683c",w2:"#8f5732",tile:"#2f6b4d",trim:"#f0dcb8",sign:"#2f4a3c"}),{fresh:i,done:s,ruin:r}=e,o=i?"#b9b3a6":"#979184";e.base(),n.box(70,3,14,0,F,-9,o),e.wing(-19,-9,21,13,10,{roof:"gable",rh:8,arch:0}),e.wing(19,-9,21,13,10,{roof:"gable",rh:8,arch:0,lost:1}),e.wing(0,-7,17,19,12,{roof:"front",rh:11,arch:0,step:4}),e.tower(-33,-9,9,23,{cap:"pyr",ch:11,c:o}),e.tower(33,-9,9,16,{cap:"pyr",ch:9,c:o,lost:1});for(let[a,c]of[[-10,-13],[10,-13]])n.box(2.4,i||a<0?24:15,2.4,a,F,c,o);if(i)for(let a of[-24,-14,14,24])n.at(a,F+11.4,-3,0,c=>c.box(3,2.4,3,0,0,0,e.W).gable(4.4,4,2.4,0,2.4,0,e.TILE).pane(0,1.2,1.55,1.8,1.5));n.box(18,.4,4,0,F+6.4,4.4,e.TRIM);for(let a of[-8,-3,3,8])n.box(.7,6.4,.7,a,F,5.8,e.W2);if(r&&n.box(12,.3,4,2,F+3,5,"#5b4632"),s){for(let a of[-1,1])for(let[c,l,f,d]of[[.5,0,.95,2.6],[2.5,1.4,.15,2.4],[1.3,.7,.05,1.9],[2.5,1.4,1.3,1.4]])La(n,a*c,F+17.3+l,3.2,d,-a*f,.34,Fe);n.taper(.5,.4,1.8,1.4,.8,0,F+15.8,3.2,Fe),e.board("THE STAG LODGE",12,0,F+7.8,6.5)}e.busy([[17,12,0,3],[9,22,-33,-4.2],...i?[[9,15,33,-4.2],[9,15,37.8,-9,ee]]:[]]),e.yard()},kings(n,t){let e=dn(n,t,{seed:322,w:"#ece0c8",w2:"#d8c6a4",tile:"#4d9c86",sign:"#7d1f2c"}),{fresh:i,done:s,ruin:r,r:o}=e;e.base(74,34,-9),n.cyl(15,15.4,17,0,F,-11,e.W2,28).cyl(15.8,15.8,.9,0,F+16.6,-11,e.TRIM,28);for(let a=0;a<14;a++)n.at(0,F,-11,a*.45,c=>i?c.win(0,12.4,15.3,1.8,2.6,{frame:e.TRIM}):c.box(1.8,2.6,.3,0,12.4,15.2,Le));if(r?(n.cyl(14.4,14.4,.2,0,F+17.4,-11,"#3f3d37",28).add(new ht.SphereGeometry(15,22,7,2.6,3.4,0,ee).scale(1,.62,1),0,F+17.4,-11,e.TILE),t||Tn(n,o,5,-8,10,8,5,F+17.4)):n.add(new ht.SphereGeometry(15,28,8,0,6.3,0,ee).scale(1,.62,1),0,F+17.4,-11,e.TILE),i&&(n.cyl(2.6,3,2.6,0,F+26.2,-11,e.TRIM,14),e.cap(0,F+28.6,-11,5,"dome",4)),e.wing(-24,-10,20,20,13,{roof:"mansard",rh:5}),e.wing(24,-10,20,20,13,{roof:"mansard",rh:5,lost:1}),n.box(29,14.6,8,0,F,.4,e.W).box(30,.7,9,0,F+14.4,.4,e.TRIM),n.at(0,0,4.42,0,()=>{e.row(28,F+.4,6.4,2.6,{step:5,arch:1}),e.row(28,F+9.2,3,1.8,{step:5})}),e.porch(0,7.4,26,8.4,8,4,"THE QUEEN'S OPERA"),s){for(let a of[-13,13])n.cyl(.8,1,1.4,a,F+15,3,e.TRIM,10).ball(.7,a,F+18.6,3,Fe,1).cone(.9,2.4,a,F+16.2,3,Fe,10);for(let a of[-30,-18,18,30])n.box(1.8,7,.16,a,F+5,.3,"#b3263a").box(1.8,.4,.24,a,F+12,.3,Fe)}e.busy([[26,14,0,9],...i?[[20,13,24,.6],[20,13,34.6,-10,ee]]:[[20,13,-24,.6]]]),e.yard()},millbrook(n,t){let e=dn(n,t,{seed:333,w:"#b5583c",w2:"#9c4a33",tile:"#4f7f78",trim:"#f7efdd",sign:"#22384a"}),{fresh:i,done:s,ruin:r}=e;e.base(),e.wing(-20,-9,20,12,9.4,{roof:"hip",rh:4}),e.wing(20,-9,20,12,9.4,{roof:"hip",rh:4,lost:1}),n.cyl(10,10.4,14,0,F,-9,e.W,26).cyl(10.8,10.8,.9,0,F+13.6,-9,e.TRIM,26).cyl(10.6,10.6,.5,0,F+6.6,-9,e.TRIM,26);for(let a=0;a<9;a++)n.at(0,F,-9,-.62+a*.36,c=>{i?c.arch(0,1,10.35,1.8,3,e.TRIM).win(0,8.6,10.2,1.6,2.8,{frame:e.TRIM}):c.box(1.8,4,.3,0,1,10.2,Le).box(1.6,2.8,.3,0,8.6,10.1,Le)});let o=F+14.4;n.cyl(9.6,9.6,.3,0,o,-9,"#3f3d37",26),r?n.add(new ht.SphereGeometry(10,18,8,2.2,3.1,0,ee),0,o,-9,e.TILE).add(new ht.SphereGeometry(10,6,5,.1,.8,.7,.87),0,o,-9,e.TILE):n.add(new ht.SphereGeometry(10,26,9,3.58,5.6,0,ee),0,o,-9,s?"#dfe7e6":e.TILE),t!==1&&n.at(0,o+1,-9,r?.5:1.75,a=>{let c=new ht.CylinderGeometry(1.5,1.8,15,14);c.translate(0,6.5,0),c.rotateX(r?1.5:.78),a.add(c,0,.5,0,s?Fe:"#7d8a86")});for(let a of[-1,1])e.tower(a*33,-9,8.6,12,{cap:"dome",round:1,lost:a>0});e.porch(0,6,15,8,4,5,"MARLOW OBSERVATORY"),n.box(15,9,5,0,F,1,e.W),e.busy([[15,13,0,7],...i?[[20,9,20,-2.6],[8,13,33,-4]]:[[20,9,-20,-2.6]]]),e.yard()},calder(n,t){let e=dn(n,t,{seed:344,w:"#cdc6b4",w2:"#b8b09c",tile:"#b5452f",sign:"#24415c"}),{fresh:i,done:s,ruin:r,r:o}=e,a=24,c=12,l=2*a*Math.tan(Math.PI/c)+.8;n.cyl(a+3,a+4,1.8,0,0,-2,e.W2,24).cyl(a-1,a-1,.12,0,1.75,-2,s?"#9dbb6c":"#8d8570",24);for(let f=0;f<c;f++){let d=f*Math.PI*2/c,u=f===0,h=r&&[1,2,7].includes(f);n.at(0,F,-2,d,p=>{if(h){Xe(p,o,l,9,.3,0,0,a,0,e.W),t||Je(p,o,0,a+3,3.4,9,ni,-1);return}if(u){for(let x of[-1,1])p.box(4.4,13,6,x*4.6,0,a,e.W2);p.box(6,5,4,0,7,a,e.W2).box(5,6.4,.2,0,.2,a-2.4,Le);return}p.box(l,9,3.4,0,0,a,e.W).box(l,.6,4,0,6.8,a,e.TRIM);for(let x=0;x<4;x++)(!r||o()<.65)&&p.box(1.8,1.4,1,-l/2+(x+.5)*l/4,9,a+1.2,e.W);for(let x of[-3,3])p.box(1.1,2.2,.2,x,3,a+1.66,Le)})}t&&n.at(0,0,0,0,()=>{for(let f of[-1,1])e.teeth(f*4.6,F+13,22,4.4,6,e.W2)}),n.cyl(8.6,9.6,17,0,F,-4,e.W,20).cyl(9.4,9,1,0,F+16.6,-4,e.TRIM,20);for(let f of[0,.6,1.2,ee+.1,-.5])for(let d of[4,10.5])n.at(0,F,-4,f,u=>i?u.win(0,d,9.3,1.5,2.6,{frame:e.TRIM}):u.box(1.5,2.6,.5,0,d,9.1,Le));if(t)for(let f=0;f<10;f++)n.at(0,F+17.6,-4,f*.628,d=>d.box(1.9,1.4,1,0,0,8.6,e.W));else Je(n,o,0,-4,6,14,ni,F+17.4),Tn(n,o,0,-4,9,9,5,F+17.4);if(r||n.cyl(4,4.4,8,0,F+17.6,-4,e.W2,14).cyl(4.8,4.8,.5,0,F+25.4,-4,e.TRIM,14).cyl(3,3,4,0,F+25.8,-4,s?"#dff0f5":"#8d989c",12),s){n.lamp(1.8,0,F+27.8,-4).cone(4.2,3.6,0,F+29.8,-4,e.TILE,14).finial(0,F+33,-4,1.1);for(let f of[-4.6,4.6])n.flag(f,F+14,22,"#c4452f",5);for(let[f,d]of[[-14,4],[14,4],[-15,-8],[15,-10],[0,-19]])n.tree(f,d,.9,F,0);for(let[f,d]of[[-34,22],[-28,27],[34,-20],[33,24],[-34,-20]])n.tree(f,d,1.1,0,0);for(let f of[-1,1])n.cyl(.1,.14,3.2,f*7,.2,28,"#2c363d",6).lamp(.5,f*7,3.6,28);n.box(8,.1,6,0,.1,27,"#e6d9bf"),e.board("THE OLD SEA FORT",7.6,0,F+10.4,24.2)}else r&&n.cyl(4,4.4,3,0,F+17.4,-4,e.W2,14);if(t||(wn(n,o,-12,F,20.4,9,7,16),wn(n,o,0,F,5.6,10,12,18),Tn(n,o,-26,24,16,8,14),Tn(n,o,28,22,14,10,14),n.tree(-33,22,1.3,0,0).tree(32,20,1.1,0,0)),e.busy([[12,16,0,5.8],[11,9,13.4,21.2,.5236]]),t===1||t===2)for(let[f,d]of[[-31,"#2c5d8f"],[31,"#e9a820"]])n.box(9,3,3.2,f,.1,24,d).box(9.2,.2,3.4,f,3.1,24,"#dfe6ea")},merrin(n,t){let e=dn(n,t,{seed:355,w:"#f3ead6",w2:"#d9cbad",tile:"#3f7a5a",trim:"#7a4b2c",sign:"#2f4a3c"}),{fresh:i,done:s,ruin:r,r:o}=e;for(let c=-36;c<=36;c+=8)for(let l of[-22,-8,6,20])n.cyl(.5,.5,5,c,-4.6,l,"#5b4632",6);if(n.box(78,.8,46,0,.1,-1,s?"#c08f5c":r?"#8a7455":"#b48a5e"),!t)for(let[c,l,f,d]of[[24,17,11,6],[-30,18,6,9],[8,20,7,4]])n.box(f,.1,d,c,.86,l,"#1d4a52");let a=.9;e.wing(-22,-10,22,13,7,{roof:"gable",rh:6.4,floors:1,y:a,step:4.2}),e.wing(22,-10,22,13,7,{roof:"gable",rh:6.4,floors:1,y:a,step:4.2,lost:1}),n.cyl(12,12,8,0,a,-7,e.W,8).cyl(12.6,12.6,.6,0,a+7.8,-7,e.TRIM,8);for(let c=0;c<8;c++)n.at(0,a,-7,c*Math.PI/4+Math.PI/8,l=>{i?l.arch(-2,.4,11.2,2.6,4,e.TRIM).arch(2,.4,11.2,2.6,4,e.TRIM):l.box(2.6,5,.2,-2,.4,11.1,Le).box(2.6,5,.2,2,.4,11.1,Le)});n.cyl(8,15.6,6,0,a+8.4,-7,e.TILE,8).cyl(7.4,7.4,4.4,0,a+14.4,-7,e.W,8);for(let c=0;c<8;c++)n.at(0,a+15,-7,c*Math.PI/4+Math.PI/8,l=>i?l.win(0,.3,6.92,2.6,2.4,{frame:e.TRIM}):l.box(2.6,2.4,.2,0,.3,6.86,Le));if(r){n.cyl(6.6,6.6,.1,0,a+18.8,-7,"#3f3d37",8);for(let c=0;c<8;c++)c%3&&n.at(0,a+18.8,-7,c*Math.PI/4,l=>l.slab([[0,6],[.4,6.4],[9,.3],[9,0]],.35,-9,0,0,"#5b4632"))}else n.cone(10.6,7,0,a+18.6,-7,e.TILE,8);s&&n.cyl(.3,.4,1.4,0,a+25,-7,Fe,8).at(0,a+27,-7,0,c=>c.ball(1.3,0,0,0,"#ffffff",1).ball(1,-1.2,.3,0,"#ffffff",1).cyl(.26,.36,2.6,1,.3,0,"#ffffff",8).ball(.5,1.2,3,0,"#ffffff",1).slab([[0,0],[1,-.2],[0,-.4]],.3,1.6,3.1,0,"#e08a2c")),e.tower(-36,-8,6.6,18,{cap:"cone",ch:9,y:a,round:1});for(let c of[-1,1]){n.box(3,.5,14,c*14,-.6,27,r?"#7a6648":"#c08f5c");for(let l of[24,32])n.cyl(.3,.3,4,c*14,-3.6,l,"#5b4632",6)}if(s){for(let[c,l]of[[-18.4,"#c4452f"],[-9.6,"#ffffff"],[9.6,"#e9b949"],[18.4,"#3f7a5a"]])n.at(c,-1,28,ee,f=>f.slab([[-4,1.2],[4.4,1.6],[3,0],[-3,0]],2.4,0,0,0,l,.1).box(3,.3,1.6,0,1.2,0,"#a8824f"));for(let c of[-37,-26,-13,13,26,37])n.cyl(.1,.14,3.4,c,a,20.6,"#2c363d",6).lamp(.5,c,a+3.8,20.6);for(let c of[-30,-22,22,30])n.parasol(c,11,c<0?"#c4452f":"#e9b949",a).lounger(c+1.6,11.6,a);for(let c of[-1,1])n.box(24,.7,1.4,c*25,a,20.4,"#7a4b2c").box(23.6,.6,1.1,c*25,a+.6,20.4,"#d6504a");e.board("THE SWAN HOUSE",9,0,a+7,4.4)}if(t||(Tn(n,o,-20,12,30,14,14,a),Je(n,o,18,8,6,14,["#6b5540","#8a7455","#5b4632"],a),wn(n,o,-20,a,-3,18,5,22),wn(n,o,-36,a,-4.6,5,10,12)),e.busy([[18,5.4,0,4.6,0,a],...i?[[22,7,22,-3,0,a]]:[[22,7,-22,-3,0,a]]]),t===1||t===2)for(let[c,l,f]of[[-28,14,"#2c5d8f"],[28,14,"#d2a866"],[32,14,"#c98b5a"]])n.box(c<0?9:3,c<0?3:1.7,3,c,a,l,f)},mesa(n,t){let e=dn(n,t,{seed:366,w:"#f7ecd9",w2:"#ead8ba",tile:"#c65f3a",trim:"#d9a066",sign:"#1c6f78",stone:"#e3c795"}),{fresh:i,done:s,ruin:r,r:o}=e;e.base(),e.wing(20,-9,26,14,7.4,{roof:"hip",rh:3,floors:1,step:3.6,lost:1}),e.wing(-8,-11,24,16,11,{roof:"hip",rh:3.6}),e.wing(-30,-9,12,20,8,{roof:"hip",rh:3,floors:1});let a=-18,c=1;n.box(9,18,9,a,F,c,e.W).box(9.8,.8,9.8,a,F+18,c,e.TRIM),e.sides(a,c,9,9,()=>e.row(9,F+12,3,1.6,{step:4}));let l=(f,d,u)=>{for(let h of[-1,1])for(let p of[-1,1])n.box(1.6,u,1.6,a+h*(f/2-.8),d,c+p*(f/2-.8),e.W);n.box(f,1.6,f,a,d+u,c,e.W).box(f+.7,.5,f+.7,a,d+u+1.6,c,e.TRIM)};r?(Xe(n,o,8,6,.3,a,F+18.8,c+3.4,0,e.W),Xe(n,o,8,6,.4,a+3.4,F+18.8,c,ee,e.W2),t<1&&Je(n,o,a+8,c+6,3,12,ni)):(l(7.4,F+18.8,4.4),l(5,F+25.4,3),e.cap(a,F+30.4,c,5,"dome",3),n.cyl(.5,1.1,1.6,a,F+20.4,c,s?Fe:"#7d6a4a",10));for(let f=0;f<8;f++){let d=8.4+f*3.5;if(!t&&[3,5,6].includes(f)){n.box(.9,1.6+o()*2,.9,d,F,2.4,e.W);continue}n.box(.9,4.6,.9,d,F,2.4,e.W)}if(t&&n.box(25.6,1.4,1.2,20.6,F+4.6,2.4,e.W).box(26,.3,4.6,20.6,F+6,.8,e.TILE),n.cyl(5.4,5.6,2.4,-4,F+13,-11,e.W,18),r?n.add(new ht.SphereGeometry(5.6,14,7,2.4,3.9,0,ee),-4,F+15.4,-11,"#7f9a96"):n.dome(5.6,-4,F+15.4,-11,s?"#2a8fa8":"#7f9a96").finial(-4,F+20.6,-11,1),s){e.board("THE MIRADOR",11,-4,F+8.4,-2.7);for(let f=0;f<9;f++)n.lamp(.26,7+f*3.4,F+4,3.2);for(let[f,d,u]of[[-34,13,"#b8336a"],[-25,13,"#d6504a"],[9,8.4,"#b8336a"],[33,8.4,"#d6504a"]])for(let h=0;h<6;h++)n.ball(.7+o()*.5,f+o()*4,1+o()*1.6,d+o(),u,0)}e.busy([[9,20,a,c+5.2],...i?[[26,7,20,-1.6]]:[[18,11,-6,-2.6]]]),e.yard({plant:"palm"})},halden(n,t){let e=dn(n,t,{seed:377,w:"#dcc9a2",w2:"#c2ab80",tile:"#3d5a66",sign:"#7d1f2c"}),{fresh:i,done:s,ruin:r,r:o}=e;e.base();let a=62,c=8.6;for(let l=0;l<=10;l++)if(!(!t&&[6,7,9].includes(l))){n.at(-a/2+l*a/10,F+5,-15,ee,f=>f.add(new ht.TorusGeometry(c,.28,5,14,Math.PI),0,0,0,i?"#2f5d52":"#6b5d4c"));for(let f of[-1,1])n.box(.6,5,.6,-a/2+l*a/10,F,-15+f*c,i?"#2f5d52":"#6b5d4c")}s?n.add(new ht.CylinderGeometry(c-.2,c-.2,a,18,1,!0,0,Math.PI).rotateZ(ee),0,F+5,-15,"#a9d6d2").lamp(.5,a/2-1,F+9,-15):r&&n.add(new ht.CylinderGeometry(c-.2,c-.2,16,10,1,!0,.7,1.8).rotateZ(ee),-20,F+5,-15,"#8fa39d"),n.box(76,.2,1,0,F,-13.6,"#5b4632").box(76,.3,.2,0,F+.2,-14,"#8b969e").box(76,.3,.2,0,F+.2,-17,"#8b969e"),e.wing(-19,-2,24,8,9,{roof:"mansard",rh:4,step:3.8}),e.wing(19,-2,24,8,9,{roof:"mansard",rh:4,step:3.8,lost:1}),e.wing(0,-1,15,11,14,{roof:"front",rh:7,step:4.4}),e.tower(-33,-1,8,15,{cap:"cone",ch:11,round:1}),e.tower(33,-1,8,15,{cap:"cone",ch:11,round:1,lost:1}),n.add(new ht.CylinderGeometry(2.6,2.6,.4,24).rotateX(ee),0,F+16.6,5.2,e.TRIM).add(new ht.CylinderGeometry(2.2,2.2,.5,24).rotateX(ee),0,F+16.6,5.2,s?"#ffffff":"#a39c8b"),La(n,0,F+16.6,5.52,1.7,r?2:-.9,.2,Le),La(n,0,F+16.6,5.52,1.3,r?2.6:.7,.2,Le),t&&n.box(20,.5,6,0,F+6.4,7,i?"#2f5d52":"#7d8a80");for(let l of[-9,-3.4,3.4,9])n.cyl(.25,.3,6.4,l,F,9.6,i?"#2f5d52":"#6b5d4c",8);if(s){e.board("SOVEREIGN DEPOT",13,0,F+7.8,9.8),n.at(27,F+.4,-15.5,0,l=>l.box(17,4,3.4,0,.8,0,"#7d1f2c").box(17.2,.5,3.6,0,3,0,Fe).box(17,.6,3,0,4.8,0,"#fff6e2").box(16,.8,2.6,0,0,0,"#2c363d"));for(let l=0;l<6;l++)n.at(27-6.6+l*2.6,F,-13.7,0,f=>f.win(0,2.2,0,1.5,1.3,{frame:Fe,bar:0}));for(let l of[-26,-12,12,26])n.flag(l,F+13.4,1,"#7d1f2c",5)}e.busy([[15,14,0,5.4],[8,15,-33,3.6],...i?[[24,9,19,2.6],[8,15,33,3.6]]:[]]),e.yard()},frost(n,t){let e=dn(n,t,{seed:388,w:"#5a3a28",w2:"#4a2f22",tile:"#2b3138",trim:"#c9803a",sign:"#24303a",stone:"#8d9499"}),{fresh:i,done:s,ruin:r,r:o}=e;e.base(74,31,-8);let a=(c,l,f,d,u,h=0)=>{n.box(c,d,l,h,F+f,-8,e.W),e.sides(h,-8,c,l,p=>e.row(p,F+f+d*.25,d*.5,1.1,{step:3.6})),n.at(h,F+f+d,-8,ee,p=>p.gable(l+4.4,c+3,u,0,0,0,e.TILE));for(let p of[-1,1])n.at(h,F+f+d,-8,0,x=>x.box(c+3.2,.3,.4,0,-.1,p*(l/2+2.1),e.TRIM))};if(r){n.box(48,7,17,0,F,-8,e.W),e.sides(0,-8,48,17,c=>e.row(c,F+1.8,3.4,1.3,{step:4})),n.at(-10,F+7,-8,ee,c=>c.gable(21.4,30,9,0,0,0,e.TILE)),n.box(18,.2,15,15,F+7,-8,"#2d2620");for(let c=0;c<6;c++)for(let l of[-1,1])(t||(c+l)%3)&&n.at(8+c*3.4,F+7,-8,ee,f=>f.slab(l>0?[[10,0],[10.6,0],[.3,9],[-.3,9]]:[[-10,0],[-10.6,0],[-.3,9],[.3,9]].reverse(),.5,0,0,0,"#5b4632"));Xe(n,o,14,8,.4,-12,F+13,-5,0,e.W)}else a(48,17,0,7,8),a(34,11,11,4.4,6),a(20,7,18.4,3.6,5),n.box(4,5,4,0,F+25,-8,e.W),e.cap(0,F+30,-8,4,"pyr",11);for(let c of[-1,1])e.tower(c*32,-8,8,10,{cap:"pyr",ch:9,lost:c>0,c:e.W2,step:6});if(n.box(9,6,5,0,F,2.6,e.W2),t&&n.gable(13,7,7,0,F+6,3,e.TILE).gable(8,7.2,4,0,F+6.02,3,e.W2),n.box(3.4,4.6,.2,0,F,5.2,i?"#c9803a":Le),s){for(let[c,l]of[[-25.4,14.6],[25.4,14.6],[-18.4,21],[18.4,21],[-11.4,26.6],[11.4,26.6]])n.at(c,F+l,-8,c<0?Math.PI:0,f=>f.slab([[-1.4,0],[.6,-.4],[2.2,2.2],[3.8,2],[3.5,3],[1.6,3.6]],.7,0,0,0,Fe));e.board("SKALD HALL",7,0,F+6.2,6.7);for(let c of[-16,-8,8,16])n.box(1.6,4,.2,c,F+2,.9,"#b3263a").cyl(.1,.12,3,c*1.2,0,10.4,"#2c363d",6).lamp(.55,c*1.2,3.4,10.4);n.cyl(2.2,2.6,.7,0,.1,21,"#6d7479",10).lamp(1,0,1.4,21);for(let c of[-1,1])for(let l=0;l<3;l++)n.at(c*(18+l*7),0,18,0,f=>f.cone(1.8,5,0,.8,0,"#2f7350",7))}e.busy([[14,13,-14,1.6],...i?[[14,13,14,1.6],[8,10,32,-3.6]]:[[8,10,-32,-3.6]]]),e.yard({plant:"none",front:1}),t||Je(n,o,15,5,6,14,["#5b4632","#4a3a2a","#6b5540"],F)},vine(n,t){let e=dn(n,t,{seed:399,w:"#f0dfb8",w2:"#ddc794",tile:"#4a6b8a",sign:"#6b2440"}),{fresh:i,done:s}=e;if(e.base(),e.wing(-17,-9,19,13,11,{roof:"mansard",rh:7}),e.wing(17,-9,19,13,11,{roof:"mansard",rh:7,lost:1}),e.wing(0,-8,16,17,15,{roof:"hip",rh:10,floors:3}),e.tower(-30,-5,9,16,{round:1,cap:"cone",ch:13}),e.tower(30,-5,9,16,{round:1,cap:"cone",ch:13,lost:1}),e.tower(-8.6,-1,5.6,20,{round:1,cap:"cone",ch:10}),e.tower(8.6,-1,5.6,20,{round:1,cap:"cone",ch:10}),i)for(let r of[-21,-13,13,21])n.at(r,F+11.4,-3,0,o=>o.box(2.4,3,2,0,0,0,e.TRIM).gable(3.2,2.4,1.6,0,3,0,e.TILE).pane(0,1.5,1.05,1.4,1.9));n.box(7,.6,5,0,F+6.2,2.4,e.TRIM);for(let r of[-3,3])n.cyl(.5,.6,6.2,r,F,4.2,e.TRIM,10);if(n.box(3,4.6,.2,0,F,.6,i?"#6b2440":Le),e.board("CHATEAU VERDANE",11,0,F+7.8,1),s){for(let r of[-1,1])for(let o=0;o<4;o++)n.box(22,1.5,.8,r*22,.1,12+o*4,o%2?"#5f8f3c":"#4c7a34").box(22,.5,.5,r*22,1.5,12+o*4,"#7b4a8c");n.box(8,.1,18,0,.1,20,"#e6d9bf");for(let r of[-1,1])for(let o=0;o<3;o++)n.cypress(r*6,13+o*6,1);n.lamp(.5,-4.6,3.6,11).cyl(.1,.14,3.2,-4.6,.2,11,"#2c363d",6).lamp(.5,4.6,3.6,11).cyl(.1,.14,3.2,4.6,.2,11,"#2c363d",6)}e.busy([[14,15,0,3.4],...i?[[18,11,17,-2],[8,16,30,0]]:[[18,11,-17,-2]]]),e.yard({plant:"cypress",front:1})},brisa(n,t){let e=dn(n,t,{seed:410,w:"#f6b8a0",w2:"#e99a86",tile:"#2f6fb5",trim:"#fff6e2",sign:"#2f4f8f"}),{fresh:i,done:s,ruin:r,r:o}=e;e.base(),e.wing(-20,-9,22,13,9,{roof:"flat",step:3.2}),e.wing(20,-9,22,13,9,{roof:"flat",step:3.2,lost:1}),n.box(19,14,18,0,F,-8,e.W).box(20,.8,19,0,F+13.6,-8,e.TRIM),n.at(0,0,1.02,0,()=>{e.row(19,F+.4,7.4,3.6,{step:6,arch:1}),e.row(19,F+9.8,2.4,1.2,{step:2.6})}),n.at(9.52,0,-8,ee,()=>e.row(18,F+2,7,2.6,{step:5,arch:1})),n.cyl(7.4,7.8,5,0,F+14.4,-8,e.W2,20).cyl(8,8,.6,0,F+19,-8,e.TRIM,20);for(let a=0;a<12;a++)n.at(0,F+15,-8,a*.524,c=>i?c.win(0,.4,7.64,1.3,2.6,{frame:e.TRIM}):c.box(1.3,2.6,.2,0,.4,7.6,Le));if(r){n.cyl(7,7,.2,0,F+19.5,-8,"#3f3d37",20);for(let a=0;a<10;a++)(t||a%4!==1)&&n.at(0,F+19.6,-8,a*.628,c=>c.slab([[6.4,0],[7,0],[8.6,4],[7.6,8],[4,12],[3.7,11.6],[7,7.6],[7.9,4]],.35,0,0,0,"#7a6a58"))}else if(e.cap(0,F+19.6,-8,15.4,"onion",17),s)for(let a=0;a<16;a++)n.lamp(.26,Math.sin(a*.393)*8.8,F+24.6,-8+Math.cos(a*.393)*8.8);for(let[a,c,l]of[[-32.6,-4,0],[32.6,-4,1],[-11.4,1,0],[11.4,1,0]])e.tower(a,c,4.6,20,{round:1,cap:"onion",ch:6.4,lost:l,slit:.9,step:6.4,c:e.W2});for(let a of[-1,1])i&&e.teeth(a*20,F+9.4,-9,21,12,e.TRIM);if(s){e.board("THE ZAFIRA",9,0,F+9,1.3);for(let a=0;a<14;a++)n.box(2.4,.1,2.4,-33+a*5,1.86,5.2,a%2?"#2f6fb5":"#f6dc98")}e.busy([[18,14,0,2.6],...i?[[22,9,20,-2]]:[[22,9,-20,-2]]]),e.yard({plant:"palm"})},carrow(n,t){let e=dn(n,t,{seed:421,w:"#c9bfa8",w2:"#b3a88f",tile:"#8f4a34",trim:"#ded5c0",sign:"#5a1f2a",stone:"#b9ae96"}),{fresh:i,done:s,ruin:r,r:o}=e;e.base(66,40,-4),e.wing(0,-11,25,18,18,{roof:"none",floors:3,step:5,arch:1}),e.teeth(0,F+18,-11,24,17);for(let[a,c,l,f]of[[-14,-20,25,0],[14,-20,23,0],[-14,-2,24,0],[14,-2,24,1]])e.tower(a,c,8,l,{cap:"wall",lost:f,slit:.9,step:6});for(let[a,c,l]of[[-20,20,0],[20,20,1]])l&&r?Xe(n,o,c,8,.25,a,F,11,0,e.W,3):(n.box(c,8,2.6,a,F,11,e.W),e.teeth(a,F+8,11,c-1,1.8));for(let a of[-31,31])n.box(2.6,a<0||i?8:3,30,a,F,-4,e.W),e.tower(a,11,7,12,{cap:i?"cone":"wall",ch:7,round:1,lost:a>0});for(let a of[-1,1])n.box(4,13,6,a*5.4,F,11.6,e.W2);if(n.box(8,5,5,0,F+7.4,11.6,e.W2).box(6.4,7.4,.3,0,F,10,i?"#5b4632":Le),t&&e.teeth(0,F+13,11.6,14,5,e.W2),e.wing(-23,-8,11,20,7,{roof:"gable",rh:6,floors:1,lost:0}),s){for(let[a,c,l]of[[-14,-20,27.6],[14,-20,25.6],[-14,-2,26.6],[14,-2,26.6]])n.flag(a,F+l,c,"#b3263a",6);for(let a of[-6,0,6])n.box(2,7,.16,a,F+9,-1.9,"#b3263a").box(2,.4,.22,a,F+16,-1.9,Fe);e.board("CARROW KEEP",8,0,F+11,14.7);for(let a of[-1,1])n.lamp(.5,a*5.4,F+6,15).tree(a*20,4,.9,F,0)}if(t||(Je(n,o,18,15,6,22,ni,F),wn(n,o,-20,F,12.4,16,6,24)),e.busy([[20,18,0,-1.6],...i?[[8,24,14,2.2]]:[[14,8,-20,12.6]]]),e.yard({front:1}),s){n.box(7,.1,13,0,.1,22,"#e6d9bf");for(let a of[-1,1])for(let c=0;c<3;c++)n.tree(a*(12+c*8),23,.9,.1,0)}},silver(n,t){let e=dn(n,t,{seed:432,w:"#eef0ea",w2:"#d5dad4",tile:"#1f8f8a",trim:"#1f8f8a",sign:"#10363c"}),{fresh:i,done:s,ruin:r,r:o}=e;e.base();for(let l of[-1,1]){let f=l*23;if(r&&l>0)e.ruinBox(f,-8,24,13,9);else{n.box(20,9,13,l*21,F,-8,e.W).add(new ht.CylinderGeometry(6.5,6.5,9,20),l*31,F+4.5,-8,e.W);for(let d of[1.6,5.6])n.box(20.2,2,13.2,l*21,F+d,-8,i?"#6fa3b8":Le).cyl(6.6,6.6,2,l*31,F+d,-8,i?"#6fa3b8":Le,20),s&&n.glow(19.6,.16,.1,l*21,F+d+2.1,-1.4);n.box(20.6,.7,13.6,l*21,F+8.8,-8,e.TRIM).cyl(6.9,6.9,.7,l*31,F+8.8,-8,e.TRIM,20)}}let a=(l,f,d,u)=>{n.box(l,u,f,0,F+d,-8,e.W).box(l+.5,.6,f+.5,0,F+d+u,-8,e.TRIM);let h=Math.round(l/3);for(let p=0;p<=h;p++)n.box(.7,u+.8,.5,-l/2+p*l/h,F+d,-8+f/2+.2,i?"#ffffff":e.W2);for(let p=0;p<h;p++)for(let x=0;x<Math.floor(u/4);x++)i?n.lite(-l/2+(p+.5)*l/h,F+d+1+x*4,-8+f/2+.06,1.5,2.4):n.box(1.5,2.4,.1,-l/2+(p+.5)*l/h,F+d+1+x*4,-8+f/2+.04,Le);n.at(l/2,0,-8,ee,()=>{for(let p=0;p<Math.floor(u/4);p++)e.row(f,F+d+1+p*4,2.4,1.5,{step:3})})};a(24,17,0,14),a(16,12,14.4,10),r?(Xe(n,o,9,8,.4,0,F+24.8,-4,0,e.W),Xe(n,o,8,8,.5,4,F+24.8,-8,ee,e.W2)):a(9,8,24.8,9);let c=(l,f,d=0,u=0)=>n.at(d,l,-8,0,h=>{for(let p of[-1.1,1.1])for(let x of[-1.1,1.1]){let g=new ht.BoxGeometry(.3,f,.3);g.translate(p,f/2,0),g.rotateZ(u),h.add(g,0,0,x,s?"#e0523a":"#8a5a45")}for(let p=1;p<f/3;p++){let x=new ht.BoxGeometry(2.4,.24,2.4);x.translate(0,p*3,0),x.rotateZ(u),h.add(x,0,0,0,s&&p%2?"#ffffff":s?"#e0523a":"#8a5a45")}});if(r)c(F+25,8),t||c(F+27,17,1,-2.1);else if(c(F+34.4,s?24:12),s)for(let[l,f]of[[44,3.6],[50,2.8],[56,2]]){n.add(new ht.TorusGeometry(f,.22,6,20).rotateX(ee),0,F+l,-8,e.TILE);for(let d=0;d<8;d++)n.lamp(.24,Math.sin(d*.785)*f,F+l,-8+Math.cos(d*.785)*f)}s&&(n.lamp(.8,0,F+59,-8),e.board("THE RELAY",11,0,F+5.6,1.6)),n.box(13,.5,4,0,F+4.4,2.4,e.TRIM),n.box(5,4,.2,0,F,.64,i?"#33424b":Le),e.busy([[24,14,0,2.2],...i?[[16,10,0,-.6,0,F+14.6]]:[[18,9,-20,-1.4]]]),e.yard()},coral(n,t){let e=dn(n,t,{seed:443,w:"#fff1e0",w2:"#f3d6c2",tile:"#f08f7f",trim:"#ffffff",sign:"#1c6f78",stone:"#f3e3c3"}),{fresh:i,done:s,ruin:r,r:o}=e;e.base();let a=(c,l,f,d,u=1)=>{let p=Math.PI*.94/11;for(let x=0;x<11*u;x++){let g=Math.PI*.03+x*p,m=g+p,y=(g+m)/2,_=d*(.86+.14*Math.sin(y))*(r&&o()<.4?.6+o()*.3:1),b=[[0,0],[Math.cos(g)*_*.95,Math.sin(g)*_*.95],[Math.cos(y)*_*1.03,Math.sin(y)*_*1.03],[Math.cos(m)*_*.95,Math.sin(m)*_*.95]];n.slab(b,x%2?2.2:1.6,c,l,f,x%2?e.TILE:s?"#ffd3c4":io(e.TILE,"#ffffff",.25)),s&&n.lamp(.34,c+Math.cos(y)*_*1.04,l+Math.sin(y)*_*1.04,f+.6)}n.cyl(d*.16,d*.2,1,c,l-.4,f+.6,e.TRIM,12)};e.wing(-19,-9,22,13,7.4,{roof:"flat",floors:1,step:3.6}),e.wing(19,-9,22,13,7.4,{roof:"flat",floors:1,step:3.6,lost:1}),n.cyl(11.4,11.8,9.4,0,F,-8,e.W,26).cyl(12.2,12.2,.8,0,F+9.2,-8,e.TRIM,26);for(let c=0;c<9;c++)n.at(0,F,-8,-.75+c*.38,l=>i?l.arch(0,.4,11.75,2.5,4.6,e.TRIM):l.box(2.5,5.8,.4,0,.4,11.6,Le));a(0,F+9.6,-5,17,t?1:.8),a(-24,F+7.8,-6,9),i&&a(24,F+7.8,-6,9),s&&n.ball(2.2,0,F+12.2,-2.4,"#ffffff",2),r&&!t&&n.at(17,1.2,9,0,c=>c.at(0,0,0,.4,l=>l.slab([[0,0],[7,1.6],[6.4,4],[3,5]],1.6,0,0,0,e.TILE)));for(let c of[-34,34])e.tower(c,-7,6,11,{round:1,cap:"dome",lost:c>0});e.board("THE PEARL PALACE",11,0,F+7.6,4.3),e.busy([[18,12,0,4.8],...i?[[22,8,19,-2]]:[[22,8,-19,-2]]]),e.yard({plant:"palm"})},aurelia(n,t){let e=dn(n,t,{seed:454,w:"#f5e7c4",w2:"#e3cd98",tile:"#c99a35",sign:"#5a1f2a"}),{fresh:i,done:s,ruin:r,r:o}=e;e.base();for(let l of[-1,1])for(let f=0;f<9;f++){let d=.12+f*.155,u=l*(11+Math.sin(d)*25),h=12-Math.cos(d)*26,p=r&&l>0&&f>2;n.at(u,F,h,-l*d*.9,x=>{if(p){(!t||f%2)&&x.cyl(.8,.9,1+o()*3,0,0,0,e.W2,10);return}x.cyl(.75,.85,9,0,0,0,e.TRIM,10).cyl(.75,.85,9,0,0,-4.4,e.TRIM,10).box(4.6,1.8,6.6,0,9,-2.2,e.W).box(5,.5,7,0,10.8,-2.2,e.TRIM),s&&x.lamp(.35,0,8.4,-2.2).ball(.7,0,12,-2.2,Fe,1)})}t||Je(n,o,25,-2,7,20,ni,F);let a=(l,f,d)=>{n.box(l,d,l*.8,0,F+f,-11,e.W).box(l+.8,.8,l*.8+.8,0,F+f+d,-11,e.TRIM),e.sides(0,-11,l,l*.8,u=>{for(let h=0;h<Math.floor(d/6);h++)e.row(u,F+f+1.2+h*6,4,1.5,{step:3.4,arch:1})})};a(20,0,14),a(14,14.8,9),r?(Xe(n,o,9,9,.35,0,F+24.6,-7.6,0,e.W),Xe(n,o,7,9,.5,4,F+24.6,-11,ee,e.W2)):(a(9,24.6,10),n.taper(8,6.4,5,3,2.4,0,F+35.4,-11,e.TILE)),t!==1&&((l,f,d=24)=>{for(let u=0;u<d;u++)r&&o()<.45||La(n,Math.sin(u*6.283/d)*f*.5,l+Math.cos(u*6.283/d)*f*.5,-5.4,f*(u%2?.42:.62),-u*6.283/d,.5,s?Fe:"#9a8455");if(n.add(new ht.CylinderGeometry(f*.5,f*.5,.7,28).rotateX(ee),0,l,-5.4,s?"#ffd65c":"#a08a5a"),s)for(let u=0;u<12;u++)n.lamp(.34,Math.sin(u*.5236)*f*.43,l+Math.cos(u*.5236)*f*.43,-4.9)})(r?F+18:F+30,r?7:8.4),s&&n.cyl(.3,.5,6,0,F+40,-11,Fe,8).ball(1.2,0,F+46.4,-11,Fe,1),n.box(12,6,4,0,F,-1.6,e.W2).box(13,.7,5,0,F+6,-1.6,e.TRIM),n.at(0,0,.42,0,()=>e.row(12,F+.2,4.8,2.4,{step:3.6,arch:1})),e.board("THE SUNBURST PALACE",11.4,0,F+7.8,.6),e.busy([[20,15,0,-1.6],...i?[[14,9,0,-4.8,0,F+15]]:[]]),e.yard()}},jx=[[-5.4,14,8,"#ffc873"],[5.4,14,8,"#ffc873"],[-5.4,26,8,"#ffc873"],[5.4,26,8,"#ffc873"],[-22,8,11,"#6b4c22",2.1],[22,8,11,"#6b4c22",2.1]],xr={avalon:{at:[128,262],lit:[[-9,12.6,9,"#ffd9a0"],[9,12.6,9,"#ffd9a0"],[-16.4,26,8,"#ffc873"],[16.4,26,8,"#ffc873"],[0,19,13,"#2c7f86",.65],[-24,2,12,"#6b4c22",2.1],[24,2,12,"#6b4c22",2.1]]},pine:{at:[-240,10],y:4.6,also:[[-252,-54,-214,-20]],pad:[84,60,8,"#7fb35c","#a39c8d"]},kings:{at:[205,288],pad:[84,60,4,"#8fc257","#d3c8b2"]},millbrook:{at:[150,292],y:7.8,pad:[84,60,9,"#86bb50","#c9bda6"]},calder:{at:[250,256],boat:[42,8,ee,"#b5452f"],pad:[84,60,2.7,"#8f9a78","#9a9d98"]},merrin:{at:[130,262]},mesa:{at:[70,268],y:3,pad:[84,60,4,"#e6c78f","#cfa468"]},halden:{at:[398,138],pad:[84,60,4,"#93a566","#c2ab80"]},frost:{at:[272,178],boat:[0,32,0,"#b3263a"],pad:[84,60,5,"#7d8f6a","#3b4147"]},vine:{at:[448,92],y:2.8,pad:[84,60,6,"#b9bd62","#cbb27c"]},brisa:{at:[349,232],y:1.6,boat:[0,32,0,"#2f6fb5",1],pad:[84,60,1.8,"#e9d59c","#fff1d6","#7fe3df"]},carrow:{at:[-216,-262],y:13,pad:[76,58,15,"#8fae58","#a89e88"]},silver:{at:[-75,308],pad:[84,60,6,"#8fcb62","#dfe3da"]},coral:{at:[330,300],boat:[0,32,0,"#f08f7f",1.6],pad:[84,60,3,"#f0dca8","#f7ead0","#8ff0e2"]},aurelia:{at:[-352,135],y:1.2,pad:[84,60,4.2,"#7fb84f","#e3d3ad"]}};sd.avalon=$x;function rd(n,t){let e=new Me,i=xr[n],s=i.pad;return s&&qx(e,s[0],s[1],2,s[2],s[3],s[4],s[5]),sd[n](e,t),i.boat&&Kx(e,t,...i.boat),{model:e.done("landmark"),lit:t===3?i.lit||jx:[]}}function od(n,t){let{at:[e,i],pad:s}=xr[n],r=(s?s[0]:80)/2+2,o=(s?s[1]:56)/2+2,a=i+2,c=xr[n].also||[],l=(u,h)=>Math.abs(u-e)<r&&Math.abs(h-a)<o||c.some(p=>u>p[0]&&u<p[2]&&h>p[1]&&h<p[3]);if(n==="avalon")return;let f=new ht.Matrix4,d=new ht.Vector3;t.updateMatrixWorld(!0),t.traverse(u=>{if(u.isInstancedMesh){let b=0;for(let C=0;C<u.count;C++)u.getMatrixAt(C,f),l(f.elements[12],f.elements[14])&&(f.elements[13]=-900,u.setMatrixAt(C,f),u.userData.list&&f.toArray(u.userData.list,C*16),b=1);b&&(u.instanceMatrix.needsUpdate=!0);return}if(!u.isMesh||u.userData.dress||u.userData.fixed)return;let h=u.geometry;h.boundingBox||h.computeBoundingBox();let p=h.boundingBox.clone().applyMatrix4(u.matrixWorld);if(p.max.x-p.min.x>700||![[e-r,a-o,e+r,a+o],...c].some(b=>p.max.x>b[0]&&p.min.x<b[2]&&p.max.z>b[1]&&p.min.z<b[3]))return;let x=h.attributes.position,g=h.index&&h.index.array,m=g?g.length:x.count,y=[];for(let b=0;b<m;b+=3){let C=[0,1,2].map(T=>g?g[b+T]:b+T);C.some(T=>(d.fromBufferAttribute(x,T).applyMatrix4(u.matrixWorld),l(d.x,d.z)))||y.push(...C)}if(y.length===m)return;if(!y.length){u.visible=!1,u.userData.empty=1;return}let _=h.clone();_.setIndex(y),u.geometry=_})}var br=Math.PI/2,Ua=[[-306,-166,-257,-122],[-244,-166,-150,-122],[-137,-166,-43,-122],[-23,-166,71,-122],[84,-166,172,-122],[185,-166,300,-122],[-306,-102,-150,11],[-137,-102,-43,-46],[-137,-33,-43,11],[-98,24,-43,112],[-98,125,-4,169],[-23,-102,71,-58],[-23,-45,71,-1],[-23,12,21,112],[9,125,21,169],[34,12,100,46],[84,-102,178,-58],[84,-45,178,-1],[191,-102,298,-58],[191,-45,298,-1],[113,12,157,100],[170,12,222,100],[113,113,207,157],[-306,58,-207,146],[-194,58,-150,146]],Af=[[-306,-112,300,-112,20,0],[-306,17.5,-43,17.5,13,1],[-137,-39.5,-43,-39.5,13,0],[-23,-51.5,298,-51.5,13,1],[-23,5.5,300,5.5,13,1],[-98,118.5,20,118.5,13,2],[-98,175.5,30,175.5,13,2],[34,52,100,52,12,2],[113,106.5,222,106.5,13,2],[113,163.5,222,163.5,13,2],[-300,52.8,-140,52.8,9],[-143.5,-102,-143.5,11,13,0],[-250.5,-166,-250.5,-122,13],[-33,-102,-33,112,20,1],[-33,-172,-33,-122,20],[-104.5,24,-104.5,180,13,2],[27.5,12,27.5,180,13,2],[77.5,-166,77.5,-122,13],[77.5,-102,77.5,-1,13,1],[106.5,12,106.5,164,13,2],[178.5,-166,178.5,-122,13],[184.5,-102,184.5,-1,13,1],[163.5,12,163.5,100,13,2],[-200.5,58,-200.5,146,13],[-143.5,58,-143.5,152,12]],Qx={lots:[[Gn(-137,-166),Gn(-244,-166),dr(-194,-102),Gn(-137,-90),Gn(-23,-166)],[Gn(-23,-45),Gn(84,-45),dr(-87,24),Gn(-137,-33),Gn(84,-102)],[Gn(-98,125),dr(113,12),Gn(113,113),dr(-23,18),dr(-194,58)]],hq:[49,-80,0],view:[[-60,-120],[20,-20],[20,110]],blocks:Ua,streets:Af,...Hu(Ua,Af)},Cf={order:[0,1,2],styles:[["starter","modern","city"],["city","modern","old","starter"],["resort","old","resort","modern"]],plan:Qx,open:[16,46,250],lim:{x:[-250,260],z:[-190,262]},spots:()=>({bank:[212,-81,27],club:[-254,92,22],hall:[2,-80,44],exchange:[260,-80,53],auction:[57,28,24],deals:[89,30,17],home:[-220,-64,19]}),gifts:()=>({school:[210,-23,0],library:[250,-23,0],wing:[192,34,0]}),build:nb},tb=[[900,-900],[900,-260],[312,-260],[312,12],[236,12],[236,196],[100,196],[100,58],[34,58],[34,208],[-111,208],[-111,24],[-900,24],[-900,-900]],ad=[[84,232],[172,232],[172,293],[84,293]],eb=[[-900,48],[-137,48],[-137,158],[-320,158],[-320,196],[-900,196]];function nb({town:n,scene:t,slab:e,bag:i,calm:s}){let r=i(120),o=un(41),a={},c=(B,W,st,Tt=0,X=.15,nt=1)=>r.add(a[B]=a[B]||sn(B),W,st,Tt,X,nt),l=e(2600,2600,0,0,"#2f93b5",-2.6,.3),f=[...Sf(n,[tb,eb]),...Sf(n,[ad],{road:"#d3c8b2"})];ei(n,vs(Mf(ad,-1.4),8),.09,"#9dbb6c");for(let B of[[[-900,-900],[900,-900],[900,-262],[312,-262],[312,-172],[-312,-172],[-312,24],[-900,24]],[[-900,48],[-312,48],[-312,158],[-320,158],[-320,196],[-900,196]]])ei(n,B,.07,"#86b566");let d=Xu(n,Ua);Yu(n,Ua,Af),ei(n,wi([-109,182,32,190]),.1,"#e6d9bf"),ei(n,wi([-109,190,32,206]),.09,"#efdfb4"),ei(n,wi([112,170,234,194]),.09,"#efdfb4"),ei(n,wi([222,14,234,194]),.085,"#efdfb4"),ei(n,wi([112,166,222,171]),.11,"#e6d9bf"),r.kit(B=>{In(B,33.2,66,33.2,180),In(B,100.8,66,100.8,164),In(B,42,57.2,92,57.2),In(B,-110.2,32,-110.2,92),In(B,-110.2,114,-110.2,180),In(B,-137.8,58,-137.8,92),In(B,-137.8,114,-137.8,150),In(B,-300,23.2,-210,23.2),In(B,-190,23.2,-120,23.2),In(B,-300,48.8,-210,48.8),In(B,-190,48.8,-146,48.8)},0,0,0,0),r.kit(wf(32,13),-124,103,0,0),r.kit(wf(30,13),-200,36,br,0),c("cityHall",2,-80),c("bank",212,-81),c("office",260,-80),c("auction",57,28),c("shops",89,30,0,.15,.8),c("ballpark",-256,99),c("gas",104,-140),c("flats",146,-146),c("townhouses",-220,-64);let u=(B,W,st,Tt,X,nt,yt)=>ku(r,o,[B,W,st,Tt],X,void 0,{wide:nt,deep:yt});u(-304,-164,-259,-124,3),u(-304,-100,-241,9,3),u(-240,-100,-198,-78,3),u(-240,-50,-198,9,4,14,13),u(-135,-100,-45,-91,2,12,8),u(-197,-12,-152,9,4,12,13),u(-97,26,-88,110,3,9,10),u(187,-164,298,-124,3,15,13),u(122,-164,170,-152,2),u(272,-43,296,-3,6,12,12),u(284,-100,297,-60,5,13,12),u(172,54,220,98,3,12,12),u(210,16,221,50,3,11,11),u(-21,13,19,19,1,12,5);let h=(...B)=>ur(c,...B);h(-33,-98,-33,108,"tree",14,.1,.78),r.kit(B=>{for(let[W,st]of[[-96,-52],[-28,6],[32,108]])B.box(3,.3,st-W,-33,0,(W+st)/2,"#d8d0c1").box(2.4,.15,st-W-.6,-33,.3,(W+st)/2,"#5fae52")},0,0,0,0),h(-98,186.5,30,186.5,"palm",12,.1),h(116,168.6,220,168.6,"palm",13,.1),h(29.8,60,29.8,176,"lamp",19,.05),h(104,60,104,160,"lamp",19,.05),h(-108,32,-108,176,"lamp",20,.05),h(-21.4,-56,70,-56-3.4,"lamp",23),h(86,-59.6,296,-59.6,"lamp",26),h(-240,-123.6,296,-123.6,"lamp",26),h(-20,-2.6,296,-2.6,"lamp",28),h(-96,167.6,-6,167.6,"lamp",24),c("bench",25.6,-62.6),c("tree",21,-94),c("tree",30,-94);for(let B of[131,143,155])c("tree",15,B,B,.15,.9);c("bench",15,164),c("busstop",-70,-99,0),c("busstop",60,14.6),c("busstop",130,-99.4);let p=["#d63d2a","#1d8f94","#e9a820","#2c5d8f"],x=["#e9a3a8","#8fc7cf","#f2d48c","#a9cf9a","#c9b2dd"],g=new Me,m=0;for(let B=0;B<17;B++){let W=-104+B*7.6,st=197+o()*6;Math.abs(W+48)>8&&g.parasol(W,st,p[B%4],.1).lounger(W+1.7,st+.6,.1).lounger(W-1.7,st+.6,.1)}for(let B=0;B<26;B++){let W=B>12,st=W?226+o()*4:120+B*8,Tt=W?24+(B-13)*12:178+o()*9;g.parasol(st,Tt,p[B%4],.1).lounger(st+1.5,Tt+.6,.1)}for(let B=0;B<12;B++)g.at(118+B*5.2,.1,173.4,0,W=>W.box(4,3,3.6,0,0,0,x[m++%5]).box(1.3,2.1,.1,0,0,1.82,"#ffffff").gable(4.8,4.4,1.9,0,3,0,"#ffffff"));g.box(12,.8,72,-48,-.1,240,"#b48a5e").box(54,.8,36,-48,-.1,290,"#b48a5e");for(let B of[-53.8,-42.2]){g.box(.16,1,66,B,.7,238,"#ffffff");for(let W=0;W<7;W++)g.box(.7,4,.7,B,-4,212+W*10,"#7a5a3a").cyl(.08,.1,3,B,.7,212+W*10,"#2c363d",6).lamp(.34,B,3.9,212+W*10)}for(let B=0;B<6;B++)for(let W of[274,306])g.box(.7,4,.7,-72+B*9.6,-4,W,"#7a5a3a");for(let[B,W,st]of[[-70,278,0],[-60,278,1],[-36,278,2],[-26,278,3]])g.box(7,3.4,5,B,.7,W,"#fff6e2").hip(8.4,6.4,2,2,B,4.1,W,p[st]);r.add(g.done("shore"),0,0,0,0),r.kit(B=>{for(let W=0;W<34;W++){let st=W*2.4;B.ball(2+W%4*.9,Math.sin(st)*(8+W*.55),-1.2,Math.cos(st)*(8+W*.55),W%2?"#8b918d":"#a3a8a2",0)}B.cyl(9,11,2,0,-.6,0,"#8fae6a",20).cyl(4.8,5.2,1.4,0,1.4,0,"#c9c1b0",20),["#ffffff","#d63d2a","#ffffff","#d63d2a"].forEach((W,st)=>B.cyl(3.6-st*.4,4-st*.4,6,0,2.8+st*6,0,W,20)),B.cyl(3.4,3.4,.5,0,26.8,0,"#2c363d",20).cyl(1.7,1.7,3,0,27.3,0,"#dff0f5",14).lamp(1.2,0,28.8,0).cone(2.5,2.2,0,30.3,0,"#d63d2a",16).box(8,4,6,9,1.2,-4,"#ffffff").hip(9,7,2.6,3,9,5.2,-4,"#d63d2a")},232,214,0,-1);let y=(B,W,st,Tt,X,nt)=>B.at(W,-1.2,st,Tt,yt=>{yt.slab([[-3.6,1.1],[4,1.3],[2.9,0],[-3.2,0]],2.2,0,0,0,X,.08).box(2.4,.8,1.4,-1.2,1.1,0,"#fff6e2"),nt&&yt.cyl(.07,.08,8,.4,1.1,0,"#efe6d3",6).box(3,.3,.3,-1.2,2.4,0,nt)});r.kit(B=>{for(let[W,st,Tt]of[[78,34,44],[104,34,34],[130,34,44]]){B.box(Tt,.5,2.6,st+Tt/2,-1.2,W,"#c9a676");for(let X=0;X<Math.floor((Tt-4)/6);X++)for(let nt of[-1,1])B.box(.4,.4,6,st+7+X*6,-1.2,W+nt*4,"#c9a676"),(X*7+W+nt)%6&&y(B,st+10+X*6,W+nt*5.4,nt*br,["#ffffff","#24415c","#c4452f","#1d8f94","#f3ead6"][(X*3+W+nt+5)%5],p[(X+(nt>0?1:0))%4])}y(B,-124,70,br,"#c4452f","#f2d48c"),y(B,-124,86,br,"#ffffff"),y(B,-124,134,br,"#24415c","#e9a3a8"),y(B,-250,36,0,"#1d8f94"),y(B,-168,36,0,"#ffffff","#c4452f")},0,0,0,-.9),r.kit(B=>B.at(88,-2,172,br,W=>W.slab([[-17,2.4],[18,2.8],[14,0],[-16,0]],9,0,0,0,"#24415c",.1).box(26,3,7.6,-2,2.4,0,"#ffffff").box(18,2.6,6.4,-3,5.4,0,"#ffffff").box(5,2.2,5,5,8,0,"#ffffff").cyl(1.2,1.4,4,-5,8,0,"#d63d2a",12).box(24,.7,7.8,-2,3.7,0,"#33424b").box(16,.7,6.6,-3,6.6,0,"#33424b")),0,0,0,0),r.kit(B=>{B.box(700,.1,26,0,.05,-246,"#4d545c").box(230,.1,44,-33,.06,-212,"#6b737b");for(let W=0;W<42;W++)B.box(9,.03,.7,-330+W*16,.15,-246,"#ffffff");for(let W=0;W<46;W++)for(let st of[-13.6,13.6])B.lamp(.3,-340+W*15.2,.5,-246+st);B.box(74,7,13,-33,.1,-182,"#f3ead6").box(76,.6,15,-33,7,-182,"#1d8f94").box(26,3,11,-33,7.6,-182,"#f3ead6").box(27,.5,12,-33,10.6,-182,"#1d8f94");for(let W=0;W<22;W++)B.win(-67+W*3.25,1.6,-175.45,2.4,3.6);B.sign("PORT AVALON",24,2.6,"#1d8f94","#fff6e2",-33,9.3,-176).cyl(2.4,3,19,18,.1,-184,"#f3ead6",14).cyl(5,3.6,4,18,19,-184,"#33424b",14).cyl(5.4,5.4,.7,18,23,-184,"#d63d2a",14)},0,0,0,0);let _=B=>{let W=new Me,st=new ht.CylinderGeometry(1.7,1.7,17,14).rotateZ(Math.PI/2);W.add(st,0,3,0,"#ffffff").add(new ht.SphereGeometry(1.7,14,10).scale(1.7,1,1),8.5,3,0,"#ffffff").add(new ht.ConeGeometry(1.7,6,14).rotateZ(Math.PI/2),-11.4,3,0,B);for(let Tt of[-1,1])W.at(0,0,0,0,X=>{let nt=new ht.BufferGeometry,yt=[[2.5,0,0],[-2.5,0,0],[-4.6,.6,11],[-2.6,.6,11]].map(([Vt,Zt,re])=>[Vt,Zt,re*Tt]),mt=Tt>0?[0,1,2,0,2,3]:[0,2,1,0,3,2],zt=[...mt,...mt.slice().reverse()];nt.setAttribute("position",new ht.Float32BufferAttribute(zt.flatMap(Vt=>yt[Vt]),3)),nt.computeVertexNormals(),X.add(nt,0,2.4,0,"#dfe6ea").box(3,1.2,1.2,-.6,1.2,Tt*4.4,"#8b969e").box(2.2,.2,4,-12,3.6,Tt*2.2,"#dfe6ea")});return W.slab([[-13.6,0],[-9.4,0],[-12.4,5.4],[-14.4,5.4]],.4,0,4,0,B).box(3,.5,2.5,7.9,3.5,0,"#33424b").done("jet")};r.add(_("#d63d2a"),-112,-210,0,.1),r.add(_("#1d8f94"),-60,-210,0,.1),r.add(_("#e9a820"),4,-210,0,.1);for(let[B,W,st,Tt]of[[-360,-120,26,40],[-370,0,24,34],[-370,110,26,40],[-200,-300,26,44],[-40,-310,26,44],[130,-300,26,44],[280,-290,20,36],[-400,-240,30,50],[200,-200,14,18],[250,-206,12,16],[-220,-200,14,20],[-280,-204,12,18]])for(let X=0;X<st;X++){let nt=o()*6.28,yt=Math.sqrt(o())*Tt;c(X%3?"tree":"pine",B+Math.cos(nt)*yt,W+Math.sin(nt)*yt*.7,nt,.05,.9+o()*.5)}r.done();let b=new ht.Group;t.add(b);let C=-48,T=293,R=0,E=new ht.Group,v=new Me,M=new Me,L=23;for(let B=0;B<24;B++){let W=B*Math.PI/12;for(let Tt of[-1.5,1.5])v.b.push(...(()=>{let X=new Me;X.box(.45,5.4,.45,0,17.6,Tt,"#ffffff");let nt=X.b[0];return nt.translate(0,-20.3,0),nt.rotateZ(Math.PI/2),nt.translate(0,20.3,0),nt.rotateZ(W),[nt]})());if(B%2===0)for(let Tt of[-1.5,1.5]){let X=new Me;X.box(.28,20.3,.28,0,0,Tt,"#dfe6ea"),X.b[0].rotateZ(W),v.b.push(X.b[0])}let st=new Me;st.lamp(.42,Math.sin(W)*20.3,Math.cos(W)*20.3,1.9),v.l.push(...st.l)}v.add(new ht.CylinderGeometry(1.6,1.6,4.4,16).rotateX(Math.PI/2),0,0,0,"#d63d2a"),E.add(v.done("wheel"));for(let B of[-3,3])for(let W of[-9,9]){M.box(1,L+1,1,0,0,0,"#1d8f94");let st=M.b[M.b.length-1];st.translate(0,-(L+1),0),st.rotateZ(Math.atan2(W,L)),st.translate(0,L+1.6,B)}M.box(24,.8,9,0,.6,0,"#efe6d3");let Y=M.done("stand");Y.position.set(C,.2,T),b.add(Y),E.position.set(C,L+1.6,T),b.add(E);let V=[];for(let[B,W,st,Tt,X]of[[-98,182,30,182,12],[30,62,30,176,19],[104,62,104,160,19],[-107,34,-107,176,20],[-20,-61,296,-61,25],[-240,-121,296,-121,26],[-20,0,296,0,28],[116,166,220,166,13]]){let nt=Math.hypot(st-B,Tt-W);for(let yt=X/2;yt<nt;yt+=X)V.push([B+(st-B)*yt/nt,W+(Tt-W)*yt/nt,9,"#ffc873"])}for(let B=0;B<7;B++)V.push([-48,212+B*10,9,"#ffd08a",1]);V.push([C,T-3,27,"#ff9d6b",1],[2,-64,18,"#ffd9a0"],[228,214,24,"#fff0c0",2]);let J=eo(n,V,.62),rt=Ku(E,B=>{for(let W=0;W<48;W++){let st=W*Math.PI/24;for(let Tt of[-1.8,1.8])B.ball(.5,Math.sin(st)*20.4,Math.cos(st)*20.4,Tt,["#ffd45c","#ff6b57","#59d6d6","#ff8fc0"][W>>2&3],0)}for(let W=0;W<12;W++)for(let st=1;st<6;st++){let Tt=W*Math.PI/6;B.ball(.3,Math.sin(Tt)*st*3.3,Math.cos(Tt)*st*3.3,1.9,"#fff0c0",0)}},0),q=Array.from({length:12},(B,W)=>{let st=new Me;st.cyl(1.5,1.3,2,0,-3,0,p[W%4],10).cyl(1.7,1.7,.3,0,-.6,0,"#ffffff",10).box(.14,1.8,.14,1.2,-1.4,0,"#ffffff").box(.14,1.8,.14,-1.2,-1.4,0,"#ffffff");let Tt=st.done("cab");return b.add(Tt),Tt}),pt=[[-190,214,2],[70,330,-1.6],[250,292,1.8],[290,120,1.6]].map(([B,W,st],Tt)=>{let X=new Me;X.slab([[-6,1.6],[6.4,1.9],[4.6,0],[-5.4,0]],3.4,0,0,0,Tt===2?"#24415c":"#ffffff",.1).box(4,1.2,2.2,-2,1.7,0,Tt===2?"#ffffff":"#c4452f").cyl(.12,.12,11,.6,1.6,0,"#7a5a3a",6).slab([[1,0],[5.4,0],[1,9]],.1,0,3,0,"#fff8e8").slab([[.2,0],[-4.4,0],[.2,8]].reverse(),.1,0,3,0,["#f3ead6","#e9a820","#f3ead6","#d63d2a"][Tt]);let nt=X.done("boat");return nt.userData={v:st,x:B,z:W},b.add(nt),nt}),Q=_("#d63d2a");b.add(Q);let wt=s?.06:.3;return{group:b,curb:d,move(B,W){let st=B*.09;E.rotation.z=-st,q.forEach((nt,yt)=>{let mt=st+yt*Math.PI/6;nt.position.set(C+Math.sin(mt)*20.3,L+1.6+Math.cos(mt)*20.3,T)});for(let nt of pt){let yt=nt.userData,mt=Math.sin(B*yt.v*.02);nt.position.set(yt.x+mt*46,-3.2+Math.sin(B+yt.x)*.2,yt.z),nt.rotation.y=Math.cos(B*yt.v*.02)*yt.v>0?0:Math.PI}wt=(wt+W*.022)%1;let Tt=Zu(-300,560,Ju(0,1,wt)),X=Math.max(0,Tt-80);Q.position.set(Tt,.1+X*.22,-246),Q.rotation.set(0,0,Sn(X/60,0,1)*.2),Q.visible=wt<.86},mood({night:B}){J.visible=!!B,rt.power(B?1.35:0),l.material.color.set(B?"#1d4a72":"#2f93b5");for(let W of f)W.material.color.set(B?"#27607f":"#49b3c6")}}}var Ms=[,"pine","kings","millbrook","calder","merrin","mesa","halden","frost","vine","brisa","carrow","silver","coral","aurelia"],Oa=[Cf],Qe=0,Qt=Cf,Fa=n=>Qt.order[n%3],Rf=(n,t)=>Qt.plan?Qt.plan.lots[n%3][t]:t<3?[pr[t],Pn(Fa(n)*2)]:[pr.filter((e,i)=>i!==Ef[n%3])[t-3],Pn(Fa(n)*2+1)],If=(n,t,e=0,i=Mi.x)=>[n-i*Math.cos(e),t+i*Math.sin(e)],Pf=n=>[pr[Ef[n]],Pn(Fa(n)*2+1)],ld={starter:["motelWorn","inn","business"],old:["gatehouse","manor","grand"],modern:["designMotel","stacked","skybridge"],city:["walkUp","corner","deco"],resort:["bungalows","palazzo","resort"],alpine:["skiInn","lodge","summitLodge"]},cd=(n,t)=>!!n&&Object.hasOwn(n,t),fd=(n,t=Qt)=>{let e=t.styles[n.d%3];return cd(ld,n.look)||cd(t.hotels,n.look)?n.look:e[(n.id-1)%e.length]},qb=async(n,t)=>fd(n,Oa[t]||(await import(new URL(`./city-${Ms[t]}.js`,import.meta.url).href)).city),Da=(n,t=Qt)=>{let e=fd(n,t),i=t.hotels&&t.hotels[e],s=i?i[n.t-1].id||i[n.t-1]:ld[e][n.t-1];return s==="motelWorn"&&n.cond>=50?"motelNew":s==="grand"&&(t.chateau||n.id%2)?"chateau":s},Lf=hn.y,Na=Math.SQRT1_2,Uf=n=>(n.updateMatrixWorld(!0),n.traverse(t=>{t.matrixAutoUpdate=!1,t.isMesh&&hf(t)}),n);async function Kb({calm:n,onReady:t,onSlow:e}){df("Figtree, sans-serif"),await document.fonts.load("800 40px Figtree").catch(()=>{});let i=document.createElement("div");i.className="street3",i.innerHTML='<canvas aria-hidden="true"></canvas><div class="tags"></div><div class="zoom"><button aria-label="Zoom in">+</button><button aria-label="Zoom out">&minus;</button></div>';let[s,r,o]=i.children,a=new tr({canvas:s,antialias:!0,powerPreference:"low-power"});a.toneMapping=Jr,a.shadowMap.enabled=!0,a.shadowMap.type=Zr,a.shadowMap.autoUpdate=!1;let c=new is,l=new xi(-1,1,1,-1,1,1700),f=new fs,d=new hs;c.background=new ce,d.castShadow=!0,d.shadow.mapSize.setScalar(Math.min(4096,a.capabilities.maxTextureSize)),d.shadow.bias=-5e-4,d.shadow.normalBias=.3,d.position.set(-160,240,176),d.target.position.set(-40,0,0),Object.assign(d.shadow.camera,{left:-230,right:230,top:230,bottom:-230,near:20,far:620}),c.add(f,d,d.target);let u,h=un(),p=(S,I,U,N,lt,ft=0,Rt=.4)=>{let te=new Ne(new nn(S,Rt,I),new fn({color:lt,roughness:.95}));return te.position.set(U,ft-Rt/2,N),te.receiveShadow=!0,u.add(te),te},x=(S,I,U,N=0,lt=u,ft=.2)=>{let Rt=sn(S);return Rt.position.set(I,ft,U),Rt.rotation.y=N,lt.add(Rt),Rt},g={},m=(S,I,U,N=0,lt=u,ft=.2)=>{let Rt=(g[S]=g[S]||sn(S)).clone();return Rt.position.set(I,ft,U),Rt.rotation.y=N,lt.add(Rt),Rt},y=new Oe,_=(S,I)=>{let U=sn(S).getObjectByName("body"),N=new ss(U.geometry,U.material,I);return N.frustumCulled=!1,c.add(N),N};function b(){let S=[],I=(N,lt)=>S.push(new nn(74,.4,39).translate(N,-.07,lt));p(394,326,-52,3,Qt.road||"#5a6068");for(let N=0;N<6;N++)for(let lt of pr)I(lt,Pn(N));for(let N=0;N<4;N++)I(Tf,Pn(N));let U=new Ne(Vn(S),new fn({color:"#d8d0c1",roughness:.95}));if(U.receiveShadow=!0,u.add(U),Qt.dash!==null){let N=new ss(new Bn(3,.25).rotateX(-Math.PI/2).translate(0,.03,0),new fn({color:Qt.dash||"#f3e9c8"}),900),lt=new Oe,ft=0,Rt=[-135,-43,43],te=(ne,Ae,Kt,ot=1,bt=1)=>{lt.position.set(ne,.04,Ae),lt.rotation.y=Kt,lt.scale.set(ot,1,bt),lt.updateMatrix(),N.setMatrixAt(ft++,lt.matrix)};for(let ne=-1;ne<6;ne++){let Ae=Pn(ne)+25.5;for(let Kt=-244;Kt<144;Kt+=8)Rt.some(ot=>Math.abs(Kt-ot)<10)||te(Kt,Ae,0);for(let Kt of Rt)for(let ot=-2;ot<3;ot++)te(Kt-8.5,Ae+ot*2,0,.8,4)}for(let ne of Rt)for(let Ae=0;Ae<6;Ae++)for(let Kt=-15;Kt<16;Kt+=7.5)te(ne,Pn(Ae)+Kt,Math.PI/2);N.count=ft,N.receiveShadow=!0,u.add(N)}return U}let C=[],T=[],R={},E={},v=[],M=S=>E[S]=E[S]||import(new URL(`./city-${Ms[S]}.js`,import.meta.url).href).then(I=>{Oa[S]=I.city;for(let U in I.city.hotels)Du(I.city.hotels[U]);t()}).catch(()=>{delete E[S]}),L=S=>{c.remove(S),fr(S),S.traverse(I=>{I.geometry&&I.geometry.dispose(),I.isInstancedMesh&&I.dispose()})};function Y(S){if(C[Qe]&&(C[Qe].town.visible=C[Qe].group.visible=!1),Qe=S,Qt=Oa[S],!C[S]){u=new en,c.add(u);let U=Qt.build({town:u,scene:c,slab:p,streets:b,put:x,again:m,bag:N=>qu(u,N),seeded:S>1?un(9+S):h,block:Pf,calm:n});C[S]={...U,town:u},od(Ms[S]||"avalon",u),Uf(u)}oe=null,v=[S,...v.filter(U=>U!==S)];for(let U of v.splice(4))if(U){L(C[U].town),L(C[U].group);for(let N of T[U].values())N.G&&L(N.G);delete C[U],delete T[U]}else v.push(U);let I=C[S];if(u=I.town,u.visible=I.group.visible=!0,Qt.plan){let{roads:U,walks:N}=Qt.plan;J.forEach((lt,ft)=>{let Rt=lt.road=U[ft%U.length],te=Rt.len;lt.lo=0,lt.hi=te,lt.x=(lt.x%te+te)%te,lt.d=Qt.order.indexOf(Rt.d)}),q.forEach((lt,ft)=>{let Rt=lt.road=N[ft%N.length];lt.d=Qt.order.indexOf(Rt.d),lt.x=(lt.x%Rt.len+Rt.len)%Rt.len})}else{for(let U of J)U.road=null,[U.lo,U.hi]=Qt.main&&Qt.main[U.r]||[U.r===4?-138:-244,142],U.d=Qt.order.indexOf(Sn(Math.floor(U.r/2),0,2));for(let U of q)U.road=null,U.d=Qt.order.indexOf(Math.floor(U.r/2))}V.forEach((U,N)=>{U.own=U.own||U.m.geometry,U.m.geometry=I.rides&&I.rides[N]||U.own}),rt.geometry=I.walker||(Qt.cold?R.cold:R.warm),wt(0)}let V=["sedan","taxi","sedan","truck","shuttle"].map((S,I)=>({m:_(S,6),k:I})),J=V.flatMap(({m:S,k:I})=>Array.from({length:6},(U,N)=>{let lt=(N*3+I)%7-1,ft=(N+I)%2?1:-1;return{m:S,i:N,z:Pn(lt)+25.5+ft*2.6,r:lt,way:ft,lo:-244,hi:142,x:-244+h()*386,v:9+h()*5,on:h()}}));{let S=V[2].m,I=S.geometry.attributes.color.clone(),U=S.geometry.clone();for(let N=0;N<I.count;N++){let lt=I.getX(N),ft=I.getY(N);lt>.4&&ft<.08&&I.setXYZ(N,.05*lt,.24*lt,.42*lt)}U.setAttribute("color",I),S.geometry=U}let rt=_("guest",34),q=Array.from({length:34},(S,I)=>{let U=I%6;return{x:-220+h()*340,z:Pn(U)+18.2+h()*1.6,r:U,v:(1+h())*(I%2?1:-1),on:h()}});R.warm=rt.geometry;{let S=new Me;S.box(.44,.8,.3,0,0,0,"#24303a").cyl(.26,.34,.75,0,.7,0,"#c4452f",8).ball(.24,0,1.66,0,"#f0c9a4",1).ball(.27,0,1.8,-.03,"#f3ead6",1).ball(.1,0,2.08,0,"#c4452f",0),R.cold=S.done("x").getObjectByName("body").geometry}let pt=[1,1,1],Q=0;function wt(S){Q+=S;for(let I of J){I.x+=I.v*I.way*S;let U=I.hi-I.lo;I.x>I.hi&&(I.x-=U),I.x<I.lo&&(I.x+=U);let N=I.on<.62*pt[I.d]*(Qt.cars??1)?Sn(Math.min(I.hi-I.x,I.x-I.lo)/6,.01,1):0;if(I.road){let[lt,ft,Rt]=I.road.at(I.x,I.way*2.6);y.position.set(lt,.05,ft),y.rotation.set(0,Rt+(I.way>0?0:Math.PI),0)}else y.position.set(I.x,.05,I.z),y.rotation.set(0,I.way>0?0:Math.PI,0);y.scale.setScalar(N*1.15),y.updateMatrix(),I.m.setMatrixAt(I.i,y.matrix)}q.forEach((I,U)=>{I.x+=I.v*S;let N=I.road?I.road.len:122,lt=I.road?0:I.r===4?-138:-222,ft=N-lt;I.x>N&&(I.x-=ft),I.x<lt&&(I.x+=ft);let[Rt,te,ne]=I.road?I.road.at(I.x,U%3*.7-.7):[I.x,I.z,0];y.position.set(Rt,.15+Math.abs(Math.sin(Q*6+U))*.1,te),y.rotation.set(0,ne+(I.v>0?Math.PI/2:-Math.PI/2),0),y.scale.setScalar(I.on<.7*pt[I.d]*(Qt.folk??1)?1.25:0),y.updateMatrix(),rt.setMatrixAt(U,y.matrix)});for(let I of V)I.m.instanceMatrix.needsUpdate=!0;rt.instanceMatrix.needsUpdate=!0,C[Qe]&&C[Qe].move(Q,S,Et,$t,pt)}let B=new Map,W=0,st=[],Tt=!1,X=null,nt=0,yt="",mt=!0,zt=!0,Vt=!1,Zt=!1,re=(()=>{let S=new en,I=new zi({color:"#ffd34d"});for(let[U,N,lt,ft]of[[74,1.4,0,19.2],[74,1.4,0,-19.2],[1.4,39.8,36.6,0],[1.4,39.8,-36.6,0]]){let Rt=new Ne(new nn(U,.5,N),I);Rt.position.set(lt,.3,ft),S.add(Rt)}return S.visible=!1,c.add(S),S})(),ut=S=>S.traverse(I=>{if(I.name!=="lit")return;let U=new Ee;U.index=I.geometry.index,U.attributes=I.geometry.attributes,U.boundingSphere=I.geometry.boundingSphere,I.geometry=U}),vt=(S,I)=>S.traverse(U=>{U.name==="lit"&&uf(U.geometry,I)});function D(S="#a3b56f"){let I=new Me;I.box(71,.12,36,0,0,0,S);for(let U of[-17.6,17.6])for(let N=0;N<18;N++)I.box(3.6,.5,.16,-33.6+N*3.95,1,U,"#ffffff").box(.2,1.7,.2,-35.4+N*3.95,0,U,"#ffffff");for(let U of[-35.4,35.4])for(let N=0;N<9;N++)I.box(.16,.5,3.6,U,1,-15.6+N*3.9,"#ffffff");for(let U=0;U<12;U++)I.bush(-30+h()*60,-13+h()*22,.5+h()*.6,.1);return I.done("lot")}function Wt(){let S=new Me,I="#a9573d",U="#f7efdd";S.box(30,.15,26,0,0,0,"#79bd58").box(20,7,10,0,.15,-3,I).box(20.6,.5,10.6,0,7,-3,U).hip(21,11,3.6,12,0,7.5,-3,"#4d5a66").grid(20,10,0,2,3.3,{gap:3.2,on:"enw"}),S.box(5,11,5,0,.15,2.4,I).box(5.6,.4,5.6,0,11,2.4,U).hip(6,6.01,3,.2,0,11.4,2.4,"#4d5a66").finial(0,14.2,2.4).door(0,.3,4.95,"#2f5d46").win(0,7.4,4.93,1.6,2).sign("YOUR NAME SCHOLARS",9,1,"#2f4a3c","#f3d58c",0,4.6,5.02).box(9.2,1.2,.1,0,4,4.9,U);for(let N of[-7.5,-4.2,4.2,7.5])S.win(N,1.2,2.03,1.4,1.7).win(N,4.4,2.03,1.4,1.7);return S.tree(-11,8,1,.15).tree(11,8,1,.15),S.done("school")}let gt=(S,I,U,N,lt=1)=>{let ft=sn(S.show);ys(ft,S.who),ft.position.set(U,0,N),ft.scale.setScalar(lt),I.add(ft)};g.forsale=(()=>{let S=new Me,I="#ffffff",U="#5b3a24";for(let N of[-6.2,6.2])S.box(.9,10.2,.9,N,0,0,U).box(1.3,.5,1.3,N,10.2,0,I);S.box(13.6,.8,.8,0,8.9,0,U).box(11.2,5.6,.5,0,2.7,0,I);for(let N of[-4.4,4.4])S.box(.22,.9,.22,N,8.2,0,"#2c363d");return S.sign("FOR SALE",10.6,5,"#c93a26","#ffffff",0,5.5,.28),S.done("forsale")})();let Ft={hotel(S,I){if(S.work==="build"){I.add(m("site",0,0,0,I,0)),m("crane",-14,-11,0,I,0).scale.setScalar(.9);let Rt=Ra(S.who);Rt.position.set(-19.2,.14,17),I.add(Rt);return}let U=Da(S),N=Vu(U,S.am,S.plus,{...S.who,name:S.name,flag:S.flag},S.next),lt=N.getObjectByName("hotel");if(S.paint&&_f(lt,U,S.paint),S.cond<45&&U!=="motelWorn"&&Bu(lt),I.add(N),S.work==="shut"?m("crane",24,-13,0,I,0).scale.setScalar(.95):S.work&&m("truck",-12,21.6,0,I,0),S.sale){let ft=m("forsale",12.5,19,Math.PI/4,I,.1);ft.name="forsale"}S.show&&(S.show==="ribbon"?gt(S,I,0,17.4,1.2):gt(S,I,-1,20.6))},lot(S,I){let U=(g["lot"+Qt.lot]=g["lot"+Qt.lot]||D(Qt.lot)).clone();U.position.x=Mi.x,I.add(U),S.next&&yf(I,S.next)},hq(S,I){let U=sn(["","officeShop","officeFloor",S.own?"towerOwn":"towerRent"][S.lv]);ys(U,S.who),I.add(U),S.show&&gt(S,I,20,20.6,1.15)},gift(S,I){let U=S.k==="school"?Wt():sn(S.k==="wing"?"hospital":"library");ys(U,S.who),I.add(U)},gate(S,I){let{group:U,lit:N}=ed(Ms[Qe]||"avalon",Qt.plan.lots,S);I.add(U);let lt=eo(I,N,.5);lt.name="pool",lt.userData.own=1},mark(S,I){let{y:U=0}=xr[Ms[Qe]||"avalon"],{model:N,lit:lt}=rd(Ms[Qe]||"avalon",S.stage);if(I.add(N),lt.length){let ft=eo(I,lt,.6);ft.name="pool",ft.userData.own=1}S.busy&&m("crane",-12,-26,0,I,0);for(let ft of I.children)ft.position.y+=U},green(S,I){if(Qt.green){let N=new Me;Qt.green(N),I.add(N.done("green"));return}let U=new Me;U.box(34,.1,32,0,0,0,"#79bd58").box(34,.06,2.4,0,.1,4,"#e4d6b5").box(2.4,.06,32,0,.1,0,"#e4d6b5").cyl(4,4,.08,0,.1,4,"#e4d6b5",20),I.add(U.done("green"));for(let[N,lt]of[[-12,-9],[-7,-4],[9,-10],[13,-3],[-13,11],[12,11]])m(N===9?"pine":"tree",N,lt,0,I,.1);m("bench",-6,7.4,Math.PI,I,.1),m("bench",6,7.4,Math.PI,I,.1)},park(S,I){m("fountain",0,0,0,I,0);for(let[U,N]of[[-14,-8],[14,-8],[-14,9],[14,9],[0,-13]])m("tree",U,N,0,I,0);m("bench",-6,9,0,I,0),m("bench",8,9,0,I,0)}},St=new _n,Jt={exchange:12,auction:17,deals:15,home:15};function Nt(S){let I=new en;Ft[S.kind](S.want,I),I.position.set(S.x,.14,S.z),I.rotation.y=S.ry||0,S.kind==="hotel"&&ut(I),Uf(I),S.G&&(c.remove(S.G),fr(S.G),S.G.traverse(N=>{N.userData.own&&N.geometry.dispose()})),S.G=I,S.built=S.look,S.occ=-1,c.add(I);let U=I.getObjectByName("hotel")||I;St.setFromObject(U),S.top=Math.min(St.max.y,110),S.tall=St.clone(),St.setFromObject(I),S.all=St.clone(),S.all.max.y=Math.min(S.all.max.y,7),P(I),mt=zt=!0}let P=(S,I=!!X)=>S.traverse(U=>{(U.name==="lit"||U.name==="pool")&&(U.visible=I)});function w(S){if(W=S.city,!Oa[W]){M(W);return}let I=S.city!==Qe||!C[Qe];if(I){for(let ot of B.values())ot.G&&(ot.G.visible=!1),ot.btn&&(ot.btn.remove(),ot.btn=null);st=[],B=T[S.city]=T[S.city]||new Map,Y(S.city),yt="";for(let ot of B.values())ot.G&&(ot.G.visible=!0);at=null,Lt=[0,0],zt=!0}let U=new Set,N=(ot,bt,be,_e,ye,ii,Ts)=>{U.add(ot);let En=B.get(ot);return En||B.set(ot,En={key:ot,kind:bt}),En.kind!==bt&&(En.kind=bt,En.built=null),Object.assign(En,{x:be,z:_e,want:ye,look:ii,tag:Ts,ry:0,cx:be+Mi.x,cz:_e}),En.built!==ii&&!st.includes(En)&&st.push(En),En},lt=new Set(S.hide||[]),ft=(ot,bt)=>Qt.plan&&S.doors?S.doors[ot+","+bt]||[]:null,Rt=(ot,bt,be,_e=0)=>Object.assign(ot,{ry:_e,cx:bt,cz:be});for(let ot of S.hotels){let bt={...ot,next:ft(ot.d,ot.slot)},[be,_e,ye]=Rf(bt.d,bt.slot),[ii,Ts]=If(be,_e,ye),En=[bt.who.color,bt.who.mark.d,bt.who.plate,bt.flag&&bt.flag.color+bt.flag.mark.d];Rt(N(`${bt.d},${bt.slot}`,"hotel",ii,Ts,bt,JSON.stringify([bt.next,bt.id,bt.name,bt.t,bt.am,bt.plus,bt.work,bt.paint,bt.work==="build"?0:Da(bt),bt.cond<45,En,bt.show,bt.sale]),!bt.on&&lt.has(bt.mine?"you":bt.sale?"sale":"foe")?null:{a:"sel",v:""+bt.id,name:bt.name,sub:bt.sub,say:bt.say,icon:bt.icon,color:bt.who.color,cls:bt.mine?"mine":bt.sale?"sale":"",on:bt.on,pop:bt.pop,rank:bt.on?0:bt.mine||bt.sale?1:2}),be,_e,ye)}for(let ot of S.lots){let[bt,be,_e]=Rf(...ot),[ye,ii]=If(bt,be,_e),Ts=ft(...ot);Rt(N(ot.join(),"lot",ye,ii,{l:ot,next:Ts},"lot"+Ts,lt.has("sale")&&S.lotOn!==ot.join()?null:{a:"lot",v:ot.join(),name:"Lot",say:S.lotSay[ot[0]%3],cls:"lot",on:S.lotOn===ot.join(),rank:4}),bt,be,_e)}if(S.hq){let[ot,bt,be]=Qt.plan?Qt.plan.hq:[Tf+(S.hq.lv?0:2),Pn(3),0];Rt(N("hq",S.hq.lv?"hq":"park",ot,bt,S.hq,JSON.stringify([S.hq.lv,S.hq.own,S.hq.who.color,S.hq.who.company,S.hq.who.mark.d,S.hq.show]),S.hq.lv&&!lt.has("you")?{a:"go",v:"money",name:S.hq.name,say:S.hq.name+", your office",cls:"place",rank:3}:null),ot,bt,be)}let te=Qt.gifts(Pf);for(let ot in te)S.gifts.some(bt=>bt.k===ot)||Rt(N("gift"+ot,"green",te[ot][0],te[ot][1],0,"green",null),...te[ot]);for(let ot of S.gifts)Rt(N("gift"+ot.k,"gift",te[ot.k][0],te[ot.k][1],ot,JSON.stringify([ot.k,ot.who.company]),{name:ot.name,cls:"plain",rank:5}),...te[ot.k]);for(let ot of S.own||[])N("gate"+ot.d,"gate",0,0,ot,JSON.stringify(ot),null);let ne=S.mark&&xr[Ms[W]||"avalon"].at;ne&&Rt(N("mark","mark",ne[0],ne[1],S.mark,"mark"+S.mark.stage+!!S.mark.busy,lt.has("place")?null:{a:"go",v:"mark",name:S.mark.name,say:S.mark.say,cls:"place",rank:3}),...ne);let Ae=Qt.spots(Pf);for(let ot of S.places){let bt=Ae[ot.k];bt&&(U.add(ot.k),B.has(ot.k)||B.set(ot.k,{}),Object.assign(B.get(ot.k),{key:ot.k,kind:"place",built:1,look:1,x:bt[0],z:bt[1],top:bt[2],tag:lt.has("place")?null:{a:ot.a,v:ot.v,name:ot.name,say:ot.say,cls:"place",rank:3},all:new _n(new O(bt[0]-(Jt[ot.k]||20),0,bt[1]-13),new O(bt[0]+(Jt[ot.k]||20),14,bt[1]+13))}))}for(let[ot,bt]of B)U.has(ot)||(bt.G&&(c.remove(bt.G),fr(bt.G),zt=!0),bt.btn&&bt.btn.remove(),B.delete(ot));st=st.filter(ot=>B.get(ot.key)===ot);for(let ot of B.values())ot.kind==="hotel"&&ot.want.on&&(re.position.set(ot.cx,0,ot.cz),re.rotation.y=ot.ry);if(re.visible=S.hotels.some(ot=>ot.on)||!!S.lotOn,S.lotOn){let[ot,bt,be=0]=Rf(...S.lotOn.split(",").map(Number));re.position.set(ot,0,bt),re.rotation.y=be}Xt!==S.pad&&(Xt=S.pad,j&&z()),pt=S.busy.map(ot=>Sn(ot,.5,1.7));let Kt=[Qe,S.night,S.season].join();if(yt!==Kt){yt=Kt,X=S.night;let ot=S.season;nt=Qt.snow?+Qt.snow(ot):0;let bt=nt>.5,be=C[Qe];Pa(nt),jr(X?1:0),be.mood({season:ot,snow:bt,night:X,calm:n}),be.curb.material.color.set(bt?"#d5dde2":Qt.curb||"#d8d0c1");let _e={bg:bt?X?"#5b7fa0":"#dbe6ee":X?"#1f4d4a":"#86b566",hemi:[X?"#6d8fd0":"#d8efff",X?"#4a5378":"#b9a98c",X?bt?1.3:1.9:bt?2:2.3],sun:[X?"#8fb0ff":"#fff1d6",X?.8:bt?2.9:3.2],...Qt.sky&&Qt.sky(ot,X)};c.background.set(_e.bg),f.color.set(_e.hemi[0]),f.groundColor.set(_e.hemi[1]),f.intensity=_e.hemi[2],d.color.set(_e.sun[0]),d.intensity=_e.sun[1],u.traverse(ye=>{ye.name==="lit"&&(ye.visible=!!X,uf(ye.geometry,.55))});for(let ye of B.values())ye.G&&P(ye.G);zt=!0}if(I&&Tt&&Vt){let ot=S.hotels.find(bt=>bt.mine);Dt(()=>ot?Ut(ot.id):Re())}k(),he()}function k(){for(let S of B.values()){let I=S.tag;if(!I){S.btn&&(S.btn.remove(),S.btn=null);continue}(!S.btn||S.btn.tagName==="BUTTON"!=!!I.a)&&(S.btn&&S.btn.remove(),S.btn=document.createElement(I.a?"button":"span"),r.append(S.btn),S.sig="");let U=JSON.stringify(I);if(S.sig===U)continue;S.sig=U;let N=S.btn;N.style.background=I.cls==="mine"?I.color:"",N.className="tag "+(I.cls||"")+(I.on?" on":""),I.a&&(N.dataset.a=I.a,N.dataset.v=I.v,N.setAttribute("aria-label",I.say)),N.replaceChildren(),I.icon&&(N.insertAdjacentHTML("beforeend",I.icon),N.firstElementChild.style.background=I.color);let lt=document.createElement("b");if(lt.textContent=I.name,N.append(lt),I.sub){let ft=document.createElement("small");ft.textContent=I.sub,N.append(ft)}if(I.pop&&!n){let ft=document.createElement("i");ft.className="pop3 "+(I.pop[0]==="-"?"dn":"up"),ft.textContent=I.pop,N.append(ft)}N.w=0}mt=!0}let it=new O;function dt(){let S=[...B.values()].filter(U=>U.btn).sort((U,N)=>U.tag.rank-N.tag.rank||N.x+N.z-U.x-U.z),I=[];for(let U of S)U.btn.w||(U.btn.classList.remove("small"),U.btn.w=U.btn.offsetWidth,U.btn.h=U.btn.offsetHeight);for(let U of S){it.set(U.x,(U.top||8)+2,U.z).project(l);let N=(it.x+1)/2*j,lt=(1-it.y)/2*It,ft=U.btn.w,Rt=U.btn.h,te=Kt=>I.some(ot=>Math.abs(ot[0]-N)<(ot[2]+Kt)/2+3&&lt-Rt<ot[1]+3&&ot[1]-ot[3]<lt+3),ne=U.tag.rank&&(xt<1.9&&U.tag.rank>1||te(ft));ne&&(ft=30,Rt=30);let Ae=!U.tag.a&&ne;U.btn.classList.toggle("small",!!ne),U.btn.style.display=Ae?"none":"",Ae||I.push([N,lt,ft,Rt]),U.btn.style.transform=`translate(${N.toFixed(1)}px,${lt.toFixed(1)}px) translate(-50%,-100%)`}}let j=0,It=0,xt=2.4,Et=0,$t=0,at=null,Lt=[0,0],kt=0,Xt=0,Ot=()=>[Math.max(j/360,It/330,.9),Math.max(j,380)/42],de=(S,I)=>{let U=S/xt,N=I/xt/Lf;return[(U+N)*Na,(N-U)*Na]},oe=null,we=()=>{let S=Qt.plan?262:230,I=Qt.plan?Math.round(Et/50)*50:-40,U=Qt.plan?Math.round($t/50)*50:0,N=[I,U,S].join();N!==oe&&(oe=N,d.position.set(I-120,240,U+176),d.target.position.set(I,0,U),d.target.updateMatrixWorld(),Object.assign(d.shadow.camera,{left:-S,right:S,top:S,bottom:-S}),d.shadow.camera.updateProjectionMatrix(),zt=!0)};function z(){let[S,I]=Ot(),U={x:[-200,118],z:[-138,190],...Qt.lim};xt=Sn(xt,S,I),Et=Sn(Et,...U.x),$t=Sn($t,...U.z),Object.assign(l,{left:-j/2/xt,right:j/2/xt,top:(It+Xt)/2/xt,bottom:-(It-Xt)/2/xt}),l.position.set(Et,0,$t).addScaledVector(hn,700),l.lookAt(Et,0,$t),l.updateProjectionMatrix(),l.updateMatrixWorld(),we(),mt=!0}let Ct=(S,I)=>{let[U,N]=de(S,I);Et-=U,$t-=N,z()};function et(S,I=j/2,U=(It+Xt)/2){at=null;let[N,lt]=Ot(),ft=Sn(xt*S,N,lt),[Rt,te]=de(I-j/2,U-(It+Xt)/2),ne=1-xt/ft;Et+=Rt*ne,$t+=te*ne,xt=ft,kt=xt,z(),he()}function ct(S,I,U=xt){let[N,lt]=Ot();if(U=Sn(U,N,lt),n||!Vt)return Et=S,$t=I,xt=U,z(),he();at={x:S,z:I,n:U,x0:Et,z0:$t,n0:xt,k:0},he()}function Ut(S,I){let U=[...B.values()].find(ne=>ne.kind==="hotel"&&ne.want.id===S);if(!U)return;let N=(U.top||14)*.82,lt=N/2/Lf*Na,ft=Math.min(j/88,(It-Xt)/(N+52)),[Rt,te]=If(U.cx,U.cz,U.ry,Mi.x*.3);ct(Rt-lt,te-lt,I?Math.min(kt||xt,ft):Math.max(kt||xt,Math.min(ft,3)))}let Dt=S=>{let I=Vt;Vt=!1,S(),Vt=I},ae=S=>{let I=Math.min(j/270,(It-Xt)/150);if(Qt.plan)return ct(...Qt.plan.view[S],Math.max(I,1.2));ct(pr[1],Pn(Fa(S)*2)+(Qt.dist&&Qt.dist[S]!==void 0?Qt.dist[S]:18),Math.max(I,1.2))},Re=()=>{let S=Qt.open||0;if(!Array.isArray(S))return ae(S);let[I,U]=Ot(),N=Sn(Math.min(j/S[2],Math.max((It-Xt)/S[2]/1.25,2)),I,U),lt=Xt&&j<700?(Qt.rise||0)/N/Lf*Na:0;ct(S[0]-lt,S[1]-lt,N)};function Ge(){let S=i.parentElement;if(!S)return;let I=S.clientWidth,U=S.clientHeight;if(!I||!U)return;let N=!j;j=I,It=U,a.setPixelRatio(Math.min(devicePixelRatio,2)),a.setSize(j,It,!1),N&&(xt=kt=Math.max(j/190,2)),z(),Vt&&Bt(0),he()}let le=new Map,Ye=0,pn=0,_r=0,yr=()=>{let S=[...le.values()];return[S.reduce((I,U)=>I+U[0],0)/S.length,S.reduce((I,U)=>I+U[1],0)/S.length]},Hn=()=>{let[S,I]=[...le.values()];return Math.hypot(S[0]-I[0],S[1]-I[1])};i.addEventListener("pointerdown",S=>{le.size||(Ye=0),!(S.target.closest(".zoom")||S.button)&&(le.set(S.pointerId,[S.clientX,S.clientY]),at=null,Lt=[0,0],le.size===2&&(pn=Hn(),Ye=99))}),i.addEventListener("pointermove",S=>{if(!le.get(S.pointerId))return;let U=yr();le.set(S.pointerId,[S.clientX,S.clientY]);let N=yr(),lt=N[0]-U[0],ft=N[1]-U[1];if(Ye+=Math.abs(lt)+Math.abs(ft),!(Ye<8)){if(!i.hasPointerCapture(S.pointerId))try{i.setPointerCapture(S.pointerId)}catch{}if(le.size===2){let Rt=Hn(),te=i.getBoundingClientRect();et(Rt/pn,N[0]-te.left,N[1]-te.top),pn=Rt}Ct(lt,ft),Lt=[lt,ft],_r=S.timeStamp,he()}});let Ss=S=>{le.delete(S.pointerId)&&(S.type==="pointerup"&&!le.size&&Ye<8&&!S.target.closest(".tag")&&ws(S),(n||S.timeStamp-_r>60)&&(Lt=[0,0]),he())};i.addEventListener("pointerup",Ss),i.addEventListener("pointercancel",Ss),i.addEventListener("click",S=>{Ye>=8&&S.detail&&(S.stopPropagation(),S.preventDefault())},!0),i.addEventListener("wheel",S=>{S.preventDefault();let I=i.getBoundingClientRect();at=null,S.ctrlKey||!S.deltaX?et(Math.exp(-S.deltaY*(S.ctrlKey?.01:.0015)),S.clientX-I.left,S.clientY-I.top):Ct(-S.deltaX,-S.deltaY),he()},{passive:!1}),o.children[0].onclick=()=>{et(1.4)},o.children[1].onclick=()=>{et(.71)};let vr={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]},ro=S=>{if(vr[S.key])Ct(...vr[S.key]);else if(S.key==="+"||S.key==="=")et(1.25);else if(S.key==="-")et(.8);else return;S.preventDefault(),he()},Ti=new ga,Mr=new O;function ws(S){let I=i.getBoundingClientRect();Ti.setFromCamera(new _t((S.clientX-I.left)/j*2-1,1-(S.clientY-I.top)/It*2),l);let U=null,N=1e9;for(let lt of B.values())if(lt.tag&&lt.tag.a){for(let ft of[lt.all,lt.kind==="hotel"&&lt.tall])if(ft&&Ti.ray.intersectBox(ft,Mr)){let Rt=Mr.distanceTo(Ti.ray.origin);Rt<N&&(N=Rt,U=lt)}}U&&U.btn.click()}let Ei=new is,Wn=new xi(-1,1,1,-1,1,900),Wi=new Map,Xn=300,Ln=220,A=[];{let S=new fs("#d8efff","#b9a98c",2.3),I=new hs("#fff1d6",3.2);I.position.set(-80,120,88),I.castShadow=!0,I.shadow.mapSize.setScalar(1024),I.shadow.bias=-5e-4,I.shadow.normalBias=.3,Object.assign(I.shadow.camera,{left:-60,right:60,top:90,bottom:-60,near:10,far:330}),Ei.add(S,I,I.target)}let G=(S,I)=>{let U={...S,look:I,cond:80};return{id:Da(U),who:{...S.who,name:S.name},paint:S.paint}},$=S=>JSON.stringify([S.id,S.paint,S.who.name,S.who.color,S.who.mark.d]);function K(S){let I=sn(S.id);ys(I,S.who),S.paint&&_f(I,S.id,S.paint),Uf(I),P(I,!1),Ei.add(I);let U=new _n().setFromObject(I),N=U.getCenter(new O),lt=new O;Wn.position.copy(N).addScaledVector(hn,400),Wn.lookAt(N),Wn.updateMatrixWorld(!0);let ft=1e9,Rt=-1e9,te=-1e9,ne=1e9;for(let ye=0;ye<8;ye++)lt.set(ye&1?U.max.x:U.min.x,ye&2?U.max.y:U.min.y,ye&4?U.max.z:U.min.z).applyMatrix4(Wn.matrixWorldInverse),ft=Math.min(ft,lt.x),Rt=Math.max(Rt,lt.x),ne=Math.min(ne,lt.y),te=Math.max(te,lt.y);let Ae=Math.max((Rt-ft)/Xn,(te-ne)/Ln)*1.03/2,Kt=(ft+Rt)/2,ot=(te+ne)/2;Object.assign(Wn,{left:Kt-Xn*Ae,right:Kt+Xn*Ae,top:ot+Ln*Ae,bottom:ot-Ln*Ae}),Wn.updateProjectionMatrix();let bt=a.getPixelRatio(),be=a.shadowMap.needsUpdate;jr(0),Pa(0),a.shadowMap.needsUpdate=!0,a.setViewport(0,0,Xn/bt,Ln/bt),a.setScissor(0,0,Xn/bt,Ln/bt),a.setScissorTest(!0),Ei.background=c.background.clone().set("#dfe9ec"),a.render(Ei,Wn),a.setScissorTest(!1),a.setViewport(0,0,j,It),a.shadowMap.needsUpdate=be;let _e=document.createElement("canvas");return _e.width=Xn,_e.height=Ln,_e.getContext("2d").drawImage(s,0,s.height-Ln,Xn,Ln,0,0,Xn,Ln),jr(X?1:0),Pa(nt),Ei.remove(I),fr(I),I.traverse(ye=>{ye.geometry&&ye.geometry.dispose()}),mt=!0,_e.toDataURL("image/jpeg",.85)}function H(S,I,U){A=[];let N=[...B.values()].find(ft=>ft.kind==="hotel"&&ft.want.id===S);if(!N||!Vt||!j)return!1;let lt=Da({...N.want,cond:80});for(let ft of I){let Rt=G(N.want,ft),te=$(Rt),ne=Rt.id===lt,Ae=Wi.get(te);U(ft,Ae||"",ne),Ae||A.push(()=>{let Kt=K(Rt);Wi.set(te,Kt),Wi.size>40&&Wi.delete(Wi.keys().next().value),U(ft,Kt,ne)})}return he(),!0}function Mt(S,I){if(!Tt||W!==Qe||!j)return null;let U=re.visible,N=document.createElement("canvas");for(N.width=S,N.height=I,at=null,Lt=[0,0];st.length;)Nt(st.shift());return re.visible=!1,a.setPixelRatio(1),a.setSize(S,I,!1),z(),Bt(0),N.getContext("2d").drawImage(s,0,0,S,I),re.visible=U,a.setPixelRatio(Math.min(devicePixelRatio,2)),a.setSize(j,It,!1),Bt(0),N}let At=0,Gt=0,Ht=0,qt=!1,ie=!0;function Bt(S){if(at){at.k=Math.min(1,at.k+S/.6);let I=1-(1-at.k)**3;Et=at.x0+(at.x-at.x0)*I,$t=at.z0+(at.z-at.z0)*I,xt=at.n0*(at.n/at.n0)**I,z(),at.k===1&&(at=null)}for(let I of B.values())I.kind==="hotel"&&I.G&&I.occ!==I.want.occ&&(I.occ=I.want.occ,vt(I.G,I.occ));zt&&(a.shadowMap.needsUpdate=!0,zt=!1),a.render(c,l),dt(),mt=!1}function me(S){if(Zt){if(st.length)Nt(st.shift()),Tt&&Vt&&(zt=!st.length,Bt(Math.min(.1,(S-At)/1e3)),zt=!!st.length),!st.length&&!Tt&&(Tt=!0,t()),At=S;else if(Vt&&A.length)A.shift()(),Bt(0),At=S;else if(Vt){let I=Math.min(.1,(S-At)/1e3),U=!n&&!qt;if(U&&!at&&!le.size&&S-At<30)return requestAnimationFrame(me);U&&(wt(I),ie&&++Ht>20&&(Gt+=S-At>90?1:0,Gt>40&&Gt>(Ht-20)*.6&&(ie=!1,e()))),!le.size&&(Math.abs(Lt[0])>.3||Math.abs(Lt[1])>.3)&&(Ct(...Lt),Lt=Lt.map(N=>N*.92)),(U||mt||at)&&Bt(I),At=S}if(document.hidden||!st.length&&(!Vt||!A.length)&&(!Vt||(n||qt)&&!mt&&!at)){Zt=!1;return}requestAnimationFrame(me)}}function he(){Zt||(Zt=!0,requestAnimationFrame(me))}return document.addEventListener("visibilitychange",he),s.addEventListener("webglcontextlost",S=>{S.preventDefault(),e()}),i.info=()=>({...a.info.render,x:Et,z:$t,s:xt,left:st.length+(at?1:0),at:S=>{let I=[...B.values()].find(N=>N.kind==="hotel"&&N.want.id===S);it.set(I.x,3,I.z+10).project(l);let U=i.getBoundingClientRect();return[U.left+(it.x+1)/2*j,U.top+(1-it.y)/2*It]}}),{el:i,data:w,look:Ut,pics:H,shot:Mt,dist:ae,open:Re,at:(S,I,U)=>ct(S,I,j/U),size:Ge,key:ro,ready:()=>Tt&&W===Qe&&!!C[Qe],mount(S){Vt=S,S&&(Ge(),he())},still(S){qt!==S&&(qt=S,S&&(kt=kt||xt),he())},patient(){ie=!1}}}export{Ef as CITY_COL,pr as COL,hn as EYE,Ms as FILES,Me as Kit,xb as LOTD,gb as LOTW,Pn as ROW,ht as T,Gu as TOWN,Tf as WEST,ur as along,qu as bag,Xu as blocksOf,wf as bridge,Gx as carry,Sn as clamp,Kb as create,Cb as crowd,$u as draw,ys as dress,yb as dressed,Rb as drift,fr as drop,Ju as ease,dr as east,hf as faceCamera,Ib as figure,Lb as fir,Wu as flat,Mf as grow,ku as homes,Bx as house,Sf as islands,ei as lay,qb as lookIn,fd as lookOf,sn as make,Kn as mats,Qr as matte,Vn as mergeGeometries,Zu as mix,Da as modelOf,Ku as neon,Ng as nightNow,Yu as paint,Ub as palm,eo as pools,In as rail,un as random,wi as rect,vb as replan,Vx as rezone,Hx as rough,vs as round,df as setFont,jr as setNight,to as solid,Gn as south,Ab as spread,Eb as terrain,_b as track,Hu as traffic,Pb as tree,Fx as wall,bb as winding};

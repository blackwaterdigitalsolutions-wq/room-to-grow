/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var $h=0,Pl=1,qh=2;var Zf=1,Qc=2,zn=3,hi=0,Xe=1,mn=2,ci=0,ds=1,Kr=2,Ll=3,Ul=4,Kh=5,Ci=100,jh=101,Qh=102,tu=103,eu=104,nu=200,iu=201,su=202,ru=203,Aa=204,Ca=205,ou=206,au=207,cu=208,lu=209,fu=210,hu=211,uu=212,du=213,pu=214,Ra=0,Ia=1,Pa=2,xs=3,La=4,Ua=5,Da=6,Na=7,Jf=0,mu=1,gu=2,li=0,xu=1,_u=2,bu=3,yu=4,vu=5,Mu=6,tl=7;var $f=300,_s=301,bs=302,Oa=303,Fa=304,Po=306,Ba=1e3,Pi=1001,za=1002,Qe=1003,Su=1004;var gr=1005;var Mn=1006,Yo=1007;var Li=1008;var Wn=1009,qf=1010,Kf=1011,js=1012,el=1013,Ui=1014,Sn=1015,lr=1016,nl=1017,il=1018,ys=1020,jf=35902,Qf=1021,th=1022,gn=1023,eh=1024,nh=1025,ps=1026,vs=1027,sl=1028,rl=1029,ih=1030,ol=1031;var al=1033,Yr=33776,Zr=33777,Jr=33778,$r=33779,Va=35840,Ha=35841,Ga=35842,Wa=35843,ka=36196,Xa=37492,Ya=37496,Za=37808,Ja=37809,$a=37810,qa=37811,Ka=37812,ja=37813,Qa=37814,tc=37815,ec=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,qr=36492,ac=36494,cc=36495,sh=36283,lc=36284,fc=36285,hc=36286;var jr=2300,uc=2301,Zo=2302,Dl=2400,Nl=2401,Ol=2402;var wu=3200,Tu=3201;var rh=0,Eu=1,ai="",ke="srgb",Rs="srgb-linear",Lo="linear",ue="srgb";var qi=7680;var Fl=519,Au=512,Cu=513,Ru=514,oh=515,Iu=516,Pu=517,Lu=518,Uu=519,Bl=35044;var zl="300 es",Hn=2e3,Qr=2001,ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jo=Math.PI/180,dc=180/Math.PI;function Is(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]).toLowerCase()}function Le(n,t,e){return Math.max(t,Math.min(e,n))}function Du(n,t){return(n%t+t)%t}function $o(n,t,e){return(1-e)*n+e*t}function zs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function We(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ot=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],h=i[7],u=i[2],d=i[5],x=i[8],_=s[0],m=s[3],p=s[6],b=s[1],v=s[4],y=s[7],L=s[2],R=s[5],I=s[8];return r[0]=o*_+a*b+c*L,r[3]=o*m+a*v+c*R,r[6]=o*p+a*y+c*I,r[1]=l*_+f*b+h*L,r[4]=l*m+f*v+h*R,r[7]=l*p+f*y+h*I,r[2]=u*_+d*b+x*L,r[5]=u*m+d*v+x*R,r[8]=u*p+d*y+x*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-i*r*f+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=f*o-a*l,u=a*c-f*r,d=l*r-o*c,x=e*h+i*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=h*_,t[1]=(s*l-f*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(f*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qo.makeScale(t,e)),this}rotate(t){return this.premultiply(qo.makeRotation(-t)),this}translate(t,e){return this.premultiply(qo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qo=new Jt;function ah(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function to(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nu(){let n=to("canvas");return n.style.display="block",n}var Vl={};function Zs(n){n in Vl||(Vl[n]=!0,console.warn(n))}function Ou(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Fu(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Bu(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(n.r=Gn(n.r),n.g=Gn(n.g),n.b=Gn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(n.r=ms(n.r),n.g=ms(n.g),n.b=ms(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ai?Lo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Gn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Hl=[.64,.33,.3,.6,.15,.06],Gl=[.2126,.7152,.0722],Wl=[.3127,.329],kl=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Rs]:{primaries:Hl,whitePoint:Wl,transfer:Lo,toXYZ:kl,fromXYZ:Xl,luminanceCoefficients:Gl,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:Hl,whitePoint:Wl,transfer:ue,toXYZ:kl,fromXYZ:Xl,luminanceCoefficients:Gl,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}});var Ki,pc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ki===void 0&&(Ki=to("canvas")),Ki.width=t.width,Ki.height=t.height;let i=Ki.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=to("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gn(e[i]/255)*255):e[i]=Gn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zu=0,eo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Is(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ko(s[o].image)):r.push(Ko(s[o]))}else r=Ko(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ko(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vu=0,Ye=class n extends ui{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=Mn,o=Li,a=gn,c=Wn,l=n.DEFAULT_ANISOTROPY,f=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Is(),this.name="",this.source=new eo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$f)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ba:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ba:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=$f;Ye.DEFAULT_ANISOTROPY=1;var ve=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],x=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+_)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(d+1)/2,L=(p+1)/2,R=(f+u)/4,I=(h+_)/4,D=(x+m)/4;return v>y&&v>L?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=R/i,r=I/i):y>L?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=R/s,r=D/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=I/r,s=D/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-x)*(m-x)+(h-_)*(h-_)+(u-f)*(u-f));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(h-_)/b,this.z=(u-f)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends ui{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ye(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new eo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends mc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},no=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],f=i[s+2],h=i[s+3],u=r[o+0],d=r[o+1],x=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=x,t[e+3]=_;return}if(h!==_||c!==u||l!==d||f!==x){let m=1-a,p=c*u+l*d+f*x+h*_,b=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let L=Math.sqrt(v),R=Math.atan2(L,p*b);m=Math.sin(m*R)/L,a=Math.sin(a*R)/L}let y=a*b;if(c=c*m+u*y,l=l*m+d*y,f=f*m+x*y,h=h*m+_*y,m===1-a){let L=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=L,l*=L,f*=L,h*=L}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],f=i[s+3],h=r[o],u=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+f*h+c*d-l*u,t[e+1]=c*x+f*u+l*h-a*d,t[e+2]=l*x+f*d+a*u-c*h,t[e+3]=f*x-a*h-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(s/2),h=a(r/2),u=c(i/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=u*f*h+l*d*x,this._y=l*d*h-u*f*x,this._z=l*f*x+u*d*h,this._w=l*f*h-u*d*x;break;case"YXZ":this._x=u*f*h+l*d*x,this._y=l*d*h-u*f*x,this._z=l*f*x-u*d*h,this._w=l*f*h+u*d*x;break;case"ZXY":this._x=u*f*h-l*d*x,this._y=l*d*h+u*f*x,this._z=l*f*x+u*d*h,this._w=l*f*h-u*d*x;break;case"ZYX":this._x=u*f*h-l*d*x,this._y=l*d*h+u*f*x,this._z=l*f*x-u*d*h,this._w=l*f*h+u*d*x;break;case"YZX":this._x=u*f*h+l*d*x,this._y=l*d*h+u*f*x,this._z=l*f*x-u*d*h,this._w=l*f*h-u*d*x;break;case"XZY":this._x=u*f*h-l*d*x,this._y=l*d*h-u*f*x,this._z=l*f*x+u*d*h,this._w=l*f*h+u*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],h=e[10],u=i+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(f-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-i*l,this._z=r*f+o*l+i*c-s*a,this._w=o*f-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-e)*f)/l,u=Math.sin(e*f)/l;return this._w=o*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),f=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*f,this.y=i+c*f+a*l-r*h,this.z=s+c*h+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return jo.copy(this).projectOnVector(t),this.sub(jo)}reflect(t){return this.sub(jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jo=new O,Yl=new di,on=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,un):un.fromBufferAttribute(r,o),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xr.copy(i.boundingBox)),xr.applyMatrix4(t.matrixWorld),this.union(xr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vs),_r.subVectors(this.max,Vs),ji.subVectors(t.a,Vs),Qi.subVectors(t.b,Vs),ts.subVectors(t.c,Vs),ei.subVectors(Qi,ji),ni.subVectors(ts,Qi),vi.subVectors(ji,ts);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-vi.z,vi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,vi.z,0,-vi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-vi.y,vi.x,0];return!Qo(e,ji,Qi,ts,_r)||(e=[1,0,0,0,1,0,0,0,1],!Qo(e,ji,Qi,ts,_r))?!1:(br.crossVectors(ei,ni),e=[br.x,br.y,br.z],Qo(e,ji,Qi,ts,_r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Dn=[new O,new O,new O,new O,new O,new O,new O,new O],un=new O,xr=new on,ji=new O,Qi=new O,ts=new O,ei=new O,ni=new O,vi=new O,Vs=new O,_r=new O,br=new O,Mi=new O;function Qo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Mi.fromArray(n,r);let a=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),c=t.dot(Mi),l=e.dot(Mi),f=i.dot(Mi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var Hu=new on,Hs=new O,ta=new O,Xn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Hu.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);let e=Hs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Hs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ta.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(ta)),this.expandByPoint(Hs.copy(t.center).sub(ta))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Nn=new O,ea=new O,yr=new O,ii=new O,na=new O,vr=new O,ia=new O,Ms=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ea.copy(t).add(e).multiplyScalar(.5),yr.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(ea);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yr),a=ii.dot(this.direction),c=-ii.dot(yr),l=ii.lengthSq(),f=Math.abs(1-o*o),h,u,d,x;if(f>0)if(h=o*c-a,u=o*a-c,x=r*f,h>=0)if(u>=-x)if(u<=x){let _=1/f;h*=_,u*=_,d=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u<=-x?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l):u<=x?(h=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ea).addScaledVector(yr,u),d}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);let i=Nn.dot(this.direction),s=Nn.dot(Nn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),f>=0?(r=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,i,s,r){na.subVectors(e,t),vr.subVectors(i,t),ia.crossVectors(na,vr);let o=this.direction.dot(ia),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ii.subVectors(this.origin,t);let c=a*this.direction.dot(vr.crossVectors(ii,vr));if(c<0)return null;let l=a*this.direction.dot(na.cross(ii));if(l<0||c+l>o)return null;let f=-a*ii.dot(ia);return f<0?null:this.at(f/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class n{constructor(t,e,i,s,r,o,a,c,l,f,h,u,d,x,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,f,h,u,d,x,_,m)}set(t,e,i,s,r,o,a,c,l,f,h,u,d,x,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=x,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),o=1/es.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*f,d=o*h,x=a*f,_=a*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=d+x*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*f,d=c*h,x=l*f,_=l*h;e[0]=u+_*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=d*a-x,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*f,d=c*h,x=l*f,_=l*h;e[0]=u-_*a,e[4]=-o*h,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*f,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*f,d=o*h,x=a*f,_=a*h;e[0]=c*f,e[4]=x*l-d,e[8]=u*l+_,e[1]=c*h,e[5]=_*l+u,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,x=a*c,_=a*l;e[0]=c*f,e[4]=_-u*h,e[8]=x*h+d,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=d*h+x,e[10]=u-_*h}else if(t.order==="XZY"){let u=o*c,d=o*l,x=a*c,_=a*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=u*h+_,e[5]=o*f,e[9]=d*h-x,e[2]=x*h-d,e[6]=a*f,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gu,t,Wu)}lookAt(t,e,i){let s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),si.crossVectors(i,qe),si.lengthSq()===0&&(Math.abs(i.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),si.crossVectors(i,qe)),si.normalize(),Mr.crossVectors(qe,si),s[0]=si.x,s[4]=Mr.x,s[8]=qe.x,s[1]=si.y,s[5]=Mr.y,s[9]=qe.y,s[2]=si.z,s[6]=Mr.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],h=i[5],u=i[9],d=i[13],x=i[2],_=i[6],m=i[10],p=i[14],b=i[3],v=i[7],y=i[11],L=i[15],R=s[0],I=s[4],D=s[8],T=s[12],S=s[1],N=s[5],G=s[9],V=s[13],W=s[2],Q=s[6],k=s[10],st=s[14],Z=s[3],mt=s[7],lt=s[11],At=s[15];return r[0]=o*R+a*S+c*W+l*Z,r[4]=o*I+a*N+c*Q+l*mt,r[8]=o*D+a*G+c*k+l*lt,r[12]=o*T+a*V+c*st+l*At,r[1]=f*R+h*S+u*W+d*Z,r[5]=f*I+h*N+u*Q+d*mt,r[9]=f*D+h*G+u*k+d*lt,r[13]=f*T+h*V+u*st+d*At,r[2]=x*R+_*S+m*W+p*Z,r[6]=x*I+_*N+m*Q+p*mt,r[10]=x*D+_*G+m*k+p*lt,r[14]=x*T+_*V+m*st+p*At,r[3]=b*R+v*S+y*W+L*Z,r[7]=b*I+v*N+y*Q+L*mt,r[11]=b*D+v*G+y*k+L*lt,r[15]=b*T+v*V+y*st+L*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],h=t[6],u=t[10],d=t[14],x=t[3],_=t[7],m=t[11],p=t[15];return x*(+r*c*h-s*l*h-r*a*u+i*l*u+s*a*d-i*c*d)+_*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*f-r*c*f)+m*(+e*l*h-e*a*d-r*o*h+i*o*d+r*a*f-i*l*f)+p*(-s*a*f-e*c*h+e*a*u+s*o*h-i*o*u+i*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],x=t[12],_=t[13],m=t[14],p=t[15],b=h*m*l-_*u*l+_*c*d-a*m*d-h*c*p+a*u*p,v=x*u*l-f*m*l-x*c*d+o*m*d+f*c*p-o*u*p,y=f*_*l-x*h*l+x*a*d-o*_*d-f*a*p+o*h*p,L=x*h*c-f*_*c-x*a*u+o*_*u+f*a*m-o*h*m,R=e*b+i*v+s*y+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return t[0]=b*I,t[1]=(_*u*r-h*m*r-_*s*d+i*m*d+h*s*p-i*u*p)*I,t[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*p+i*c*p)*I,t[3]=(h*c*r-a*u*r-h*s*l+i*u*l+a*s*d-i*c*d)*I,t[4]=v*I,t[5]=(f*m*r-x*u*r+x*s*d-e*m*d-f*s*p+e*u*p)*I,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*p-e*c*p)*I,t[7]=(o*u*r-f*c*r+f*s*l-e*u*l-o*s*d+e*c*d)*I,t[8]=y*I,t[9]=(x*h*r-f*_*r-x*i*d+e*_*d+f*i*p-e*h*p)*I,t[10]=(o*_*r-x*a*r+x*i*l-e*_*l-o*i*p+e*a*p)*I,t[11]=(f*a*r-o*h*r-f*i*l+e*h*l+o*i*d-e*a*d)*I,t[12]=L*I,t[13]=(f*_*s-x*h*s+x*i*u-e*_*u-f*i*m+e*h*m)*I,t[14]=(x*a*s-o*_*s-x*i*c+e*_*c+o*i*m-e*a*m)*I,t[15]=(o*h*s-f*a*s+f*i*c-e*h*c-o*i*u+e*a*u)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+i,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,h=a+a,u=r*l,d=r*f,x=r*h,_=o*f,m=o*h,p=a*h,b=c*l,v=c*f,y=c*h,L=i.x,R=i.y,I=i.z;return s[0]=(1-(_+p))*L,s[1]=(d+y)*L,s[2]=(x-v)*L,s[3]=0,s[4]=(d-y)*R,s[5]=(1-(u+p))*R,s[6]=(m+b)*R,s[7]=0,s[8]=(x+v)*I,s[9]=(m-b)*I,s[10]=(1-(u+_))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=es.set(s[0],s[1],s[2]).length(),o=es.set(s[4],s[5],s[6]).length(),a=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],dn.copy(this);let l=1/r,f=1/o,h=1/a;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=f,dn.elements[5]*=f,dn.elements[6]*=f,dn.elements[8]*=h,dn.elements[9]*=h,dn.elements[10]*=h,e.setFromRotationMatrix(dn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Hn){let c=this.elements,l=2*r/(e-t),f=2*r/(i-s),h=(e+t)/(e-t),u=(i+s)/(i-s),d,x;if(a===Hn)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qr)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Hn){let c=this.elements,l=1/(e-t),f=1/(i-s),h=1/(o-r),u=(e+t)*l,d=(i+s)*f,x,_;if(a===Hn)x=(o+r)*h,_=-2*h;else if(a===Qr)x=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},es=new O,dn=new te,Gu=new O(0,0,0),Wu=new O(1,1,1),si=new O,Mr=new O,qe=new O,Zl=new te,Jl=new di,wn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Zl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ku=0,$l=new O,ns=new di,On=new te,Sr=new O,Gs=new O,Xu=new O,Yu=new di,ql=new O(1,0,0),Kl=new O(0,1,0),jl=new O(0,0,1),Ql={type:"added"},Zu={type:"removed"},is={type:"childadded",child:null},sa={type:"childremoved",child:null},Se=class n extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new wn,i=new di,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Jt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(ql,t)}rotateY(t){return this.rotateOnAxis(Kl,t)}rotateZ(t){return this.rotateOnAxis(jl,t)}translateOnAxis(t,e){return $l.copy(t).applyQuaternion(this.quaternion),this.position.add($l.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ql,t)}translateY(t){return this.translateOnAxis(Kl,t)}translateZ(t){return this.translateOnAxis(jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sr.copy(t):Sr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Gs,Sr,this.up):On.lookAt(Sr,Gs,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(On),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ql),is.child=t,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zu),sa.child=t,this.dispatchEvent(sa),sa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ql),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,Xu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,Yu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),h=o(t.shapes),u=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Se.DEFAULT_UP=new O(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new O,Fn=new O,ra=new O,Bn=new O,ss=new O,rs=new O,tf=new O,oa=new O,aa=new O,ca=new O,la=new ve,fa=new ve,ha=new ve,Ri=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),pn.subVectors(t,e),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){pn.subVectors(s,e),Fn.subVectors(i,e),ra.subVectors(t,e);let o=pn.dot(pn),a=pn.dot(Fn),c=pn.dot(ra),l=Fn.dot(Fn),f=Fn.dot(ra),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(l*c-a*f)*u,x=(o*f-a*c)*u;return r.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(o,Bn.y),c.addScaledVector(a,Bn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return la.setScalar(0),fa.setScalar(0),ha.setScalar(0),la.fromBufferAttribute(t,e),fa.fromBufferAttribute(t,i),ha.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(la,r.x),o.addScaledVector(fa,r.y),o.addScaledVector(ha,r.z),o}static isFrontFacing(t,e,i,s){return pn.subVectors(i,e),Fn.subVectors(t,e),pn.cross(Fn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),pn.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ss.subVectors(s,i),rs.subVectors(r,i),oa.subVectors(t,i);let c=ss.dot(oa),l=rs.dot(oa);if(c<=0&&l<=0)return e.copy(i);aa.subVectors(t,s);let f=ss.dot(aa),h=rs.dot(aa);if(f>=0&&h<=f)return e.copy(s);let u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(ss,o);ca.subVectors(t,r);let d=ss.dot(ca),x=rs.dot(ca);if(x>=0&&d<=x)return e.copy(r);let _=d*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(rs,a);let m=f*x-d*h;if(m<=0&&h-f>=0&&d-x>=0)return tf.subVectors(r,s),a=(h-f)/(h-f+(d-x)),e.copy(s).addScaledVector(tf,a);let p=1/(m+_+u);return o=_*p,a=u*p,e.copy(i).addScaledVector(ss,o).addScaledVector(rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},wr={h:0,s:0,l:0};function ua(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=Du(t,1),e=Le(e,0,1),i=Le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ua(o,r,t+1/3),this.g=ua(o,r,t),this.b=ua(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let i=ch[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return ie.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Le(Ne.r*255,0,255))*65536+Math.round(Le(Ne.g*255,0,255))*256+Math.round(Le(Ne.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Ne.copy(this),e);let i=Ne.r,s=Ne.g,r=Ne.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=ke){ie.fromWorkingColorSpace(Ne.copy(this),t);let e=Ne.r,i=Ne.g,s=Ne.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(wr);let i=$o(ri.h,wr.h,e),s=$o(ri.s,wr.s,e),r=$o(ri.l,wr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new Xt;Xt.NAMES=ch;var Ju=0,Yn=class extends ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Is(),this.name="",this.blending=ds,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ca,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(i.blending=this.blending),this.side!==hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Aa&&(i.blendSrc=this.blendSrc),this.blendDst!==Ca&&(i.blendDst=this.blendDst),this.blendEquation!==Ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},pi=class extends Yn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Jf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new O,Tr=new ot,Ce=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bl,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Tr.fromBufferAttribute(this,e),Tr.applyMatrix3(t),this.setXY(e,Tr.x,Tr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=zs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=We(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zs(e,this.array)),e}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zs(e,this.array)),e}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zs(e,this.array)),e}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),i=We(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),i=We(i,this.array),s=We(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),i=We(i,this.array),s=We(s,this.array),r=We(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bl&&(t.usage=this.usage),t}};var io=class extends Ce{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var so=class extends Ce{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var kt=class extends Ce{constructor(t,e,i){super(new Float32Array(t),e,i)}},$u=0,rn=new te,da=new Se,os=new O,Ke=new on,Ws=new on,Pe=new O,pe=class n extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ah(t)?so:io)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,i){return rn.makeTranslation(t,e,i),this.applyMatrix4(rn),this}scale(t,e,i){return rn.makeScale(t,e,i),this.applyMatrix4(rn),this}lookAt(t){return da.lookAt(t),da.updateMatrix(),this.applyMatrix4(da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(Ke.min,Ws.min),Ke.expandByPoint(Pe),Pe.addVectors(Ke.max,Ws.max),Ke.expandByPoint(Pe)):(Ke.expandByPoint(Ws.min),Ke.expandByPoint(Ws.max))}Ke.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Pe.fromBufferAttribute(a,l),c&&(os.fromBufferAttribute(t,l),Pe.add(os)),s=Math.max(s,i.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<i.count;D++)a[D]=new O,c[D]=new O;let l=new O,f=new O,h=new O,u=new ot,d=new ot,x=new ot,_=new O,m=new O;function p(D,T,S){l.fromBufferAttribute(i,D),f.fromBufferAttribute(i,T),h.fromBufferAttribute(i,S),u.fromBufferAttribute(r,D),d.fromBufferAttribute(r,T),x.fromBufferAttribute(r,S),f.sub(l),h.sub(l),d.sub(u),x.sub(u);let N=1/(d.x*x.y-x.x*d.y);isFinite(N)&&(_.copy(f).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(N),m.copy(h).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(N),a[D].add(_),a[T].add(_),a[S].add(_),c[D].add(m),c[T].add(m),c[S].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,T=b.length;D<T;++D){let S=b[D],N=S.start,G=S.count;for(let V=N,W=N+G;V<W;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let v=new O,y=new O,L=new O,R=new O;function I(D){L.fromBufferAttribute(s,D),R.copy(L);let T=a[D];v.copy(T),v.sub(L.multiplyScalar(L.dot(T))).normalize(),y.crossVectors(R,T);let N=y.dot(c[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,N)}for(let D=0,T=b.length;D<T;++D){let S=b[D],N=S.start,G=S.count;for(let V=N,W=N+G;V<W;V+=3)I(t.getX(V+0)),I(t.getX(V+1)),I(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,f=new O,h=new O;if(t)for(let u=0,d=t.count;u<d;u+=3){let x=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(f),c.add(f),l.add(f),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f),d=0,x=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*f;for(let p=0;p<f;p++)u[x++]=l[d++]}return new Ce(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){let u=l[f],d=t(u,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],h=r[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ef=new te,Si=new Ms,Er=new Xn,nf=new O,Ar=new O,Cr=new O,Rr=new O,pa=new O,Ir=new O,sf=new O,Pr=new O,Me=class extends Se{constructor(t=new pe,e=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ir.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],h=r[c];f!==0&&(pa.fromBufferAttribute(h,t),o?Ir.addScaledVector(pa,f):Ir.addScaledVector(pa.sub(e),f))}e.add(Ir)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Er.copy(i.boundingSphere),Er.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(Er.containsPoint(Si.origin)===!1&&(Si.intersectSphere(Er,nf)===null||Si.origin.distanceToSquared(nf)>(t.far-t.near)**2))&&(ef.copy(r).invert(),Si.copy(t.ray).applyMatrix4(ef),!(i.boundingBox!==null&&Si.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let m=u[x],p=o[m.materialIndex],b=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,L=v;y<L;y+=3){let R=a.getX(y),I=a.getX(y+1),D=a.getX(y+2);s=Lr(this,p,t,i,l,f,h,R,I,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=x,p=_;m<p;m+=3){let b=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=Lr(this,o,t,i,l,f,h,b,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=u.length;x<_;x++){let m=u[x],p=o[m.materialIndex],b=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,L=v;y<L;y+=3){let R=y,I=y+1,D=y+2;s=Lr(this,p,t,i,l,f,h,R,I,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=x,p=_;m<p;m+=3){let b=m,v=m+1,y=m+2;s=Lr(this,o,t,i,l,f,h,b,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function qu(n,t,e,i,s,r,o,a){let c;if(t.side===Xe?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===hi,a),c===null)return null;Pr.copy(a),Pr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Pr);return l<e.near||l>e.far?null:{distance:l,point:Pr.clone(),object:n}}function Lr(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Ar),n.getVertexPosition(c,Cr),n.getVertexPosition(l,Rr);let f=qu(n,t,e,i,Ar,Cr,Rr,sf);if(f){let h=new O;Ri.getBarycoord(sf,Ar,Cr,Rr,h),s&&(f.uv=Ri.getInterpolatedAttribute(s,a,c,l,h,new ot)),r&&(f.uv1=Ri.getInterpolatedAttribute(r,a,c,l,h,new ot)),o&&(f.normal=Ri.getInterpolatedAttribute(o,a,c,l,h,new O),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new O,materialIndex:0};Ri.getNormal(Ar,Cr,Rr,u.normal),f.face=u,f.barycoord=h}return f}var Ve=class n extends pe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],h=[],u=0,d=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(h,2));function x(_,m,p,b,v,y,L,R,I,D,T){let S=y/I,N=L/D,G=y/2,V=L/2,W=R/2,Q=I+1,k=D+1,st=0,Z=0,mt=new O;for(let lt=0;lt<k;lt++){let At=lt*N-V;for(let Ot=0;Ot<Q;Ot++){let jt=Ot*S-G;mt[_]=jt*b,mt[m]=At*v,mt[p]=W,l.push(mt.x,mt.y,mt.z),mt[_]=0,mt[m]=0,mt[p]=R>0?1:-1,f.push(mt.x,mt.y,mt.z),h.push(Ot/I),h.push(1-lt/D),st+=1}}for(let lt=0;lt<D;lt++)for(let At=0;At<I;At++){let Ot=u+At+Q*lt,jt=u+At+Q*(lt+1),q=u+(At+1)+Q*(lt+1),ct=u+(At+1)+Q*lt;c.push(Ot,jt,ct),c.push(jt,q,ct),Z+=6}a.addGroup(d,Z,T),d+=Z,u+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ss(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Be(n){let t={};for(let e=0;e<n.length;e++){let i=Ss(n[e]);for(let s in i)t[s]=i[s]}return t}function Ku(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function lh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var ju={clone:Ss,merge:Be},Qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Yn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qu,this.fragmentShader=td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=Ku(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ro=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},oi=new O,rf=new ot,of=new ot,je=class extends ro{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=dc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dc*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,rf,of),e.subVectors(of,rf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},as=-90,cs=1,xc=class extends Se{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(as,cs,t,e);s.layers=this.layers,this.add(s);let r=new je(as,cs,t,e);r.layers=this.layers,this.add(r);let o=new je(as,cs,t,e);o.layers=this.layers,this.add(o);let a=new je(as,cs,t,e);a.layers=this.layers,this.add(a);let c=new je(as,cs,t,e);c.layers=this.layers,this.add(c);let l=new je(as,cs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},oo=class extends Ye{constructor(t,e,i,s,r,o,a,c,l,f){t=t!==void 0?t:[],e=e!==void 0?e:_s,super(t,e,i,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_c=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new oo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ve(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:Ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:ci});r.uniforms.tEquirect.value=e;let o=new Me(s,r),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=Mn),new xc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ma=new O,ed=new O,nd=new Jt,Vn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ma.subVectors(i,e).cross(ed.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ma),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||nd.getNormalMatrix(t),s=this.coplanarPoint(ma).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},wi=new Xn,Ur=new O,tr=class{constructor(t=new Vn,e=new Vn,i=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Hn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],f=s[5],h=s[6],u=s[7],d=s[8],x=s[9],_=s[10],m=s[11],p=s[12],b=s[13],v=s[14],y=s[15];if(i[0].setComponents(c-r,u-l,m-d,y-p).normalize(),i[1].setComponents(c+r,u+l,m+d,y+p).normalize(),i[2].setComponents(c+o,u+f,m+x,y+b).normalize(),i[3].setComponents(c-o,u-f,m-x,y-b).normalize(),i[4].setComponents(c-a,u-h,m-_,y-v).normalize(),e===Hn)i[5].setComponents(c+a,u+h,m+_,y+v).normalize();else if(e===Qr)i[5].setComponents(a,h,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ur.x=s.normal.x>0?t.max.x:t.min.x,Ur.y=s.normal.y>0?t.max.y:t.min.y,Ur.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fh(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function id(n){let t=new WeakMap;function e(a,c){let l=a.array,f=a.usage,h=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let f=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,f);else{h.sort((d,x)=>d.start-x.start);let u=0;for(let d=1;d<h.length;d++){let x=h[u],_=h[d];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++u,h[u]=_)}h.length=u+1;for(let d=0,x=h.length;d<x;d++){let _=h[d];n.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var xn=class n extends pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,f=c+1,h=t/a,u=e/c,d=[],x=[],_=[],m=[];for(let p=0;p<f;p++){let b=p*u-o;for(let v=0;v<l;v++){let y=v*h-r;x.push(y,-b,0),_.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let v=b+l*p,y=b+l*(p+1),L=b+1+l*(p+1),R=b+1+l*p;d.push(v,y,R),d.push(y,L,R)}this.setIndex(d),this.setAttribute("position",new kt(x,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rd=`#ifdef USE_ALPHAHASH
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
#endif`,od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fd=`#ifdef USE_AOMAP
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
#endif`,hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ud=`#ifdef USE_BATCHING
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
#endif`,dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xd=`#ifdef USE_IRIDESCENCE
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
#endif`,_d=`#ifdef USE_BUMPMAP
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ad=`#define PI 3.141592653589793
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
} // validated`,Cd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rd=`vec3 transformedNormal = objectNormal;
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
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Od=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xd=`#ifdef USE_GRADIENTMAP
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
}`,Yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$d=`uniform bool receiveShadow;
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
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ep=`PhysicalMaterial material;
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
#endif`,np=`struct PhysicalMaterial {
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
}`,ip=`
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,op=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ap=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`#ifdef USE_MORPHTARGETS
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
#endif`,yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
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
#endif`,Ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gp=`float getShadowMask() {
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
}`,Wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kp=`#ifdef USE_SKINNING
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
#endif`,Xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,Zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sm=`uniform sampler2D t2D;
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`#ifdef ENVMAP_TYPE_CUBE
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`#include <common>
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
}`,fm=`#if DEPTH_PACKING == 3200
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
}`,hm=`#define DISTANCE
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
}`,um=`#define DISTANCE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`uniform float scale;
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,_m=`uniform vec3 diffuse;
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
}`,bm=`#define LAMBERT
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
}`,ym=`#define LAMBERT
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
}`,vm=`#define MATCAP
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
}`,Mm=`#define MATCAP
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
}`,Sm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,Tm=`#define PHONG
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
}`,Em=`#define PHONG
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
}`,Am=`#define STANDARD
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
}`,Cm=`#define STANDARD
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
}`,Rm=`#define TOON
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
}`,Im=`#define TOON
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
}`,Pm=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Dm=`uniform vec3 color;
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
}`,Nm=`uniform float rotation;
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
}`,Om=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:sd,alphahash_pars_fragment:rd,alphamap_fragment:od,alphamap_pars_fragment:ad,alphatest_fragment:cd,alphatest_pars_fragment:ld,aomap_fragment:fd,aomap_pars_fragment:hd,batching_pars_vertex:ud,batching_vertex:dd,begin_vertex:pd,beginnormal_vertex:md,bsdfs:gd,iridescence_fragment:xd,bumpmap_pars_fragment:_d,clipping_planes_fragment:bd,clipping_planes_pars_fragment:yd,clipping_planes_pars_vertex:vd,clipping_planes_vertex:Md,color_fragment:Sd,color_pars_fragment:wd,color_pars_vertex:Td,color_vertex:Ed,common:Ad,cube_uv_reflection_fragment:Cd,defaultnormal_vertex:Rd,displacementmap_pars_vertex:Id,displacementmap_vertex:Pd,emissivemap_fragment:Ld,emissivemap_pars_fragment:Ud,colorspace_fragment:Dd,colorspace_pars_fragment:Nd,envmap_fragment:Od,envmap_common_pars_fragment:Fd,envmap_pars_fragment:Bd,envmap_pars_vertex:zd,envmap_physical_pars_fragment:qd,envmap_vertex:Vd,fog_vertex:Hd,fog_pars_vertex:Gd,fog_fragment:Wd,fog_pars_fragment:kd,gradientmap_pars_fragment:Xd,lightmap_pars_fragment:Yd,lights_lambert_fragment:Zd,lights_lambert_pars_fragment:Jd,lights_pars_begin:$d,lights_toon_fragment:Kd,lights_toon_pars_fragment:jd,lights_phong_fragment:Qd,lights_phong_pars_fragment:tp,lights_physical_fragment:ep,lights_physical_pars_fragment:np,lights_fragment_begin:ip,lights_fragment_maps:sp,lights_fragment_end:rp,logdepthbuf_fragment:op,logdepthbuf_pars_fragment:ap,logdepthbuf_pars_vertex:cp,logdepthbuf_vertex:lp,map_fragment:fp,map_pars_fragment:hp,map_particle_fragment:up,map_particle_pars_fragment:dp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphinstance_vertex:gp,morphcolor_vertex:xp,morphnormal_vertex:_p,morphtarget_pars_vertex:bp,morphtarget_vertex:yp,normal_fragment_begin:vp,normal_fragment_maps:Mp,normal_pars_fragment:Sp,normal_pars_vertex:wp,normal_vertex:Tp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Ap,clearcoat_normal_fragment_maps:Cp,clearcoat_pars_fragment:Rp,iridescence_pars_fragment:Ip,opaque_fragment:Pp,packing:Lp,premultiplied_alpha_fragment:Up,project_vertex:Dp,dithering_fragment:Np,dithering_pars_fragment:Op,roughnessmap_fragment:Fp,roughnessmap_pars_fragment:Bp,shadowmap_pars_fragment:zp,shadowmap_pars_vertex:Vp,shadowmap_vertex:Hp,shadowmask_pars_fragment:Gp,skinbase_vertex:Wp,skinning_pars_vertex:kp,skinning_vertex:Xp,skinnormal_vertex:Yp,specularmap_fragment:Zp,specularmap_pars_fragment:Jp,tonemapping_fragment:$p,tonemapping_pars_fragment:qp,transmission_fragment:Kp,transmission_pars_fragment:jp,uv_pars_fragment:Qp,uv_pars_vertex:tm,uv_vertex:em,worldpos_vertex:nm,background_vert:im,background_frag:sm,backgroundCube_vert:rm,backgroundCube_frag:om,cube_vert:am,cube_frag:cm,depth_vert:lm,depth_frag:fm,distanceRGBA_vert:hm,distanceRGBA_frag:um,equirect_vert:dm,equirect_frag:pm,linedashed_vert:mm,linedashed_frag:gm,meshbasic_vert:xm,meshbasic_frag:_m,meshlambert_vert:bm,meshlambert_frag:ym,meshmatcap_vert:vm,meshmatcap_frag:Mm,meshnormal_vert:Sm,meshnormal_frag:wm,meshphong_vert:Tm,meshphong_frag:Em,meshphysical_vert:Am,meshphysical_frag:Cm,meshtoon_vert:Rm,meshtoon_frag:Im,points_vert:Pm,points_frag:Lm,shadow_vert:Um,shadow_frag:Dm,sprite_vert:Nm,sprite_frag:Om},bt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},vn={basic:{uniforms:Be([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Be([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Be([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Be([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Be([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Be([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Be([bt.points,bt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Be([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Be([bt.common,bt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Be([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Be([bt.sprite,bt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Be([bt.common,bt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Be([bt.lights,bt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};vn.physical={uniforms:Be([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Dr={r:0,b:0,g:0},Ti=new wn,Fm=new te;function Bm(n,t,e,i,s,r,o){let a=new Xt(0),c=r===!0?0:1,l,f,h=null,u=0,d=null;function x(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function _(b){let v=!1,y=x(b);y===null?p(a,c):y&&y.isColor&&(p(y,1),v=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,v){let y=x(v);y&&(y.isCubeTexture||y.mapping===Po)?(f===void 0&&(f=new Me(new Ve(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Ss(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(L,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Ti.copy(v.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Fm.makeRotationFromEuler(Ti)),f.material.toneMapped=ie.getTransfer(y.colorSpace)!==ue,(h!==y||u!==y.version||d!==n.toneMapping)&&(f.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Me(new xn(2,2),new Tn({name:"BackgroundMaterial",uniforms:Ss(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ie.getTransfer(y.colorSpace)!==ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,v){b.getRGB(Dr,lh(n)),i.buffers.color.setClear(Dr.r,Dr.g,Dr.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:_,addToRenderList:m}}function zm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(S,N,G,V,W){let Q=!1,k=h(V,G,N);r!==k&&(r=k,l(r.object)),Q=d(S,V,G,W),Q&&x(S,V,G,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,y(S,N,G,V),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function h(S,N,G){let V=G.wireframe===!0,W=i[S.id];W===void 0&&(W={},i[S.id]=W);let Q=W[N.id];Q===void 0&&(Q={},W[N.id]=Q);let k=Q[V];return k===void 0&&(k=u(c()),Q[V]=k),k}function u(S){let N=[],G=[],V=[];for(let W=0;W<e;W++)N[W]=0,G[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:V,object:S,attributes:{},index:null}}function d(S,N,G,V){let W=r.attributes,Q=N.attributes,k=0,st=G.getAttributes();for(let Z in st)if(st[Z].location>=0){let lt=W[Z],At=Q[Z];if(At===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(At=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(At=S.instanceColor)),lt===void 0||lt.attribute!==At||At&&lt.data!==At.data)return!0;k++}return r.attributesNum!==k||r.index!==V}function x(S,N,G,V){let W={},Q=N.attributes,k=0,st=G.getAttributes();for(let Z in st)if(st[Z].location>=0){let lt=Q[Z];lt===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor));let At={};At.attribute=lt,lt&&lt.data&&(At.data=lt.data),W[Z]=At,k++}r.attributes=W,r.attributesNum=k,r.index=V}function _(){let S=r.newAttributes;for(let N=0,G=S.length;N<G;N++)S[N]=0}function m(S){p(S,0)}function p(S,N){let G=r.newAttributes,V=r.enabledAttributes,W=r.attributeDivisors;G[S]=1,V[S]===0&&(n.enableVertexAttribArray(S),V[S]=1),W[S]!==N&&(n.vertexAttribDivisor(S,N),W[S]=N)}function b(){let S=r.newAttributes,N=r.enabledAttributes;for(let G=0,V=N.length;G<V;G++)N[G]!==S[G]&&(n.disableVertexAttribArray(G),N[G]=0)}function v(S,N,G,V,W,Q,k){k===!0?n.vertexAttribIPointer(S,N,G,W,Q):n.vertexAttribPointer(S,N,G,V,W,Q)}function y(S,N,G,V){_();let W=V.attributes,Q=G.getAttributes(),k=N.defaultAttributeValues;for(let st in Q){let Z=Q[st];if(Z.location>=0){let mt=W[st];if(mt===void 0&&(st==="instanceMatrix"&&S.instanceMatrix&&(mt=S.instanceMatrix),st==="instanceColor"&&S.instanceColor&&(mt=S.instanceColor)),mt!==void 0){let lt=mt.normalized,At=mt.itemSize,Ot=t.get(mt);if(Ot===void 0)continue;let jt=Ot.buffer,q=Ot.type,ct=Ot.bytesPerElement,Ct=q===n.INT||q===n.UNSIGNED_INT||mt.gpuType===el;if(mt.isInterleavedBufferAttribute){let at=mt.data,It=at.stride,Ht=mt.offset;if(at.isInstancedInterleavedBuffer){for(let Bt=0;Bt<Z.locationSize;Bt++)p(Z.location+Bt,at.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Bt=0;Bt<Z.locationSize;Bt++)m(Z.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,jt);for(let Bt=0;Bt<Z.locationSize;Bt++)v(Z.location+Bt,At/Z.locationSize,q,lt,It*ct,(Ht+At/Z.locationSize*Bt)*ct,Ct)}else{if(mt.isInstancedBufferAttribute){for(let at=0;at<Z.locationSize;at++)p(Z.location+at,mt.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let at=0;at<Z.locationSize;at++)m(Z.location+at);n.bindBuffer(n.ARRAY_BUFFER,jt);for(let at=0;at<Z.locationSize;at++)v(Z.location+at,At/Z.locationSize,q,lt,At*ct,At/Z.locationSize*at*ct,Ct)}}else if(k!==void 0){let lt=k[st];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(Z.location,lt);break;case 3:n.vertexAttrib3fv(Z.location,lt);break;case 4:n.vertexAttrib4fv(Z.location,lt);break;default:n.vertexAttrib1fv(Z.location,lt)}}}}b()}function L(){D();for(let S in i){let N=i[S];for(let G in N){let V=N[G];for(let W in V)f(V[W].object),delete V[W];delete N[G]}delete i[S]}}function R(S){if(i[S.id]===void 0)return;let N=i[S.id];for(let G in N){let V=N[G];for(let W in V)f(V[W].object),delete V[W];delete N[G]}delete i[S.id]}function I(S){for(let N in i){let G=i[N];if(G[S.id]===void 0)continue;let V=G[S.id];for(let W in V)f(V[W].object),delete V[W];delete G[S.id]}}function D(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function Vm(n,t,e){let i;function s(l){i=l}function r(l,f){n.drawArrays(i,l,f),e.update(f,i,1)}function o(l,f,h){h!==0&&(n.drawArraysInstanced(i,l,f,h),e.update(f,i,h))}function a(l,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,h);let d=0;for(let x=0;x<h;x++)d+=f[x];e.update(d,i,1)}function c(l,f,h,u){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],f[x],u[x]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,f,0,u,0,h);let x=0;for(let _=0;_<h;_++)x+=f[_]*u[_];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Hm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==gn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let D=I===lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Wn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Sn&&!D)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=x>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:L,maxSamples:R}}function Gm(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Vn,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let x=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||x===null||x.length===0||r&&!m)r?f(null):l();else{let b=r?0:i,v=b*4,y=p.clippingState||null;c.value=y,y=f(x,u,v,d);for(let L=0;L!==v;++L)y[L]=e[L];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,d,x){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=c.value,x!==!0||m===null){let p=d+_*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=d;v!==_;++v,y+=4)o.copy(h[v]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Wm(n){let t=new WeakMap;function e(o,a){return a===Oa?o.mapping=_s:a===Fa&&(o.mapping=bs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oa||a===Fa)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _c(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ws=class extends ro{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hs=4,af=[.125,.215,.35,.446,.526,.582],Ii=20,ga=new ws,cf=new Xt,xa=null,_a=0,ba=0,ya=!1,Ai=(1+Math.sqrt(5))/2,ls=1/Ai,lf=[new O(-Ai,ls,0),new O(Ai,ls,0),new O(-ls,0,Ai),new O(ls,0,Ai),new O(0,Ai,-ls),new O(0,Ai,ls),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],ao=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){xa=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),ba=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xa,_a,ba),this._renderer.xr.enabled=ya,t.scissorTest=!1,Nr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_s||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xa=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),ba=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:lr,format:gn,colorSpace:Rs,depthBuffer:!1},s=ff(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ff(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=km(r)),this._blurMaterial=Xm(r,t,e)}return s}_compileMaterial(t){let e=new Me(this._lodPlanes[0],t);this._renderer.compile(e,ga)}_sceneToCubeUV(t,e,i,s){let a=new je(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,u=f.toneMapping;f.getClearColor(cf),f.toneMapping=li,f.autoClear=!1;let d=new pi({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),x=new Me(new Ve,d),_=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(cf),_=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):b===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let v=this._cubeSize;Nr(s,b*v,p>2?v:0,v,v),f.setRenderTarget(s),_&&f.render(x,a),f.render(t,a)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=u,f.autoClear=h,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===_s||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Nr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ga)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=lf[(s-r-1)%lf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new Me(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ii-1),_=r/x,m=isFinite(r)?1+Math.floor(f*_):Ii;m>Ii&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ii}`);let p=[],b=0;for(let I=0;I<Ii;++I){let D=I/_,T=Math.exp(-D*D/2);p.push(T),I===0?b+=T:I<m&&(b+=2*T)}for(let I=0;I<p.length;I++)p[I]=p[I]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=x,u.mipInt.value=v-i;let y=this._sizeLods[s],L=3*y*(s>v-hs?s-v+hs:0),R=4*(this._cubeSize-y);Nr(e,L,R,3*y,2*y),c.setRenderTarget(e),c.render(h,ga)}};function km(n){let t=[],e=[],i=[],s=n,r=n-hs+1+af.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-hs?c=af[o-n+hs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,x=6,_=3,m=2,p=1,b=new Float32Array(_*x*d),v=new Float32Array(m*x*d),y=new Float32Array(p*x*d);for(let R=0;R<d;R++){let I=R%3*2/3-1,D=R>2?0:-1,T=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];b.set(T,_*x*R),v.set(u,m*x*R);let S=[R,R,R,R,R,R];y.set(S,p*x*R)}let L=new pe;L.setAttribute("position",new Ce(b,_)),L.setAttribute("uv",new Ce(v,m)),L.setAttribute("faceIndex",new Ce(y,p)),t.push(L),s>hs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ff(n,t,e){let i=new kn(n,t,e);return i.texture.mapping=Po,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Nr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Xm(n,t,e){let i=new Float32Array(Ii),s=new O(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:Ii,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function hf(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function uf(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function cl(){return`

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
	`}function Ym(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oa||c===Fa,f=c===_s||c===bs;if(l||f){let h=t.get(a),u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new ao(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new ao(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Zm(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Zs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Jm(n,t,e,i){let s={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);for(let x in u.morphAttributes){let _=u.morphAttributes[x];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(h){let u=h.attributes;for(let x in u)t.update(u[x],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let x in d){let _=d[x];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function l(h){let u=[],d=h.index,x=h.attributes.position,_=0;if(d!==null){let b=d.array;_=d.version;for(let v=0,y=b.length;v<y;v+=3){let L=b[v+0],R=b[v+1],I=b[v+2];u.push(L,R,R,I,I,L)}}else if(x!==void 0){let b=x.array;_=x.version;for(let v=0,y=b.length/3-1;v<y;v+=3){let L=v+0,R=v+1,I=v+2;u.push(L,R,R,I,I,L)}}else return;let m=new(ah(u)?so:io)(u,1);m.version=_;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function f(h){let u=r.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function $m(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function l(u,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,u*o,x),e.update(d,i,x))}function f(u,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];e.update(m,i,1)}function h(u,d,x,_){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,_,0,x);let p=0;for(let b=0;b<x;b++)p+=d[b]*_[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function qm(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Km(n,t,e){let i=new WeakMap,s=new ve;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(a);if(u===void 0||u.count!==h){let T=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;d===!0&&(v=1),x===!0&&(v=2),_===!0&&(v=3);let y=a.attributes.position.count*v,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let R=new Float32Array(y*L*4*h),I=new no(R,y,L,h);I.type=Sn,I.needsUpdate=!0;let D=v*4;for(let S=0;S<h;S++){let N=m[S],G=p[S],V=b[S],W=y*L*4*S;for(let Q=0;Q<N.count;Q++){let k=Q*D;d===!0&&(s.fromBufferAttribute(N,Q),R[W+k+0]=s.x,R[W+k+1]=s.y,R[W+k+2]=s.z,R[W+k+3]=0),x===!0&&(s.fromBufferAttribute(G,Q),R[W+k+4]=s.x,R[W+k+5]=s.y,R[W+k+6]=s.z,R[W+k+7]=0),_===!0&&(s.fromBufferAttribute(V,Q),R[W+k+8]=s.x,R[W+k+9]=s.y,R[W+k+10]=s.z,R[W+k+11]=V.itemSize===4?s.w:1)}}u={count:h,texture:I,size:new ot(y,L)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function jm(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,f=c.geometry,h=t.get(c,f);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var co=class extends Ye{constructor(t,e,i,s,r,o,a,c,l,f=ps){if(f!==ps&&f!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===ps&&(i=Ui),i===void 0&&f===vs&&(i=ys),super(null,s,r,o,a,c,f,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Qe,this.minFilter=c!==void 0?c:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},hh=new Ye,df=new co(1,1),uh=new no,dh=new gc,ph=new oo,pf=[],mf=[],gf=new Float32Array(16),xf=new Float32Array(9),_f=new Float32Array(4);function Ps(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=pf[s];if(r===void 0&&(r=new Float32Array(s),pf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Re(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ie(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Uo(n,t){let e=mf[t];e===void 0&&(e=new Int32Array(t),mf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Qm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function t0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2fv(this.addr,t),Ie(e,t)}}function e0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;n.uniform3fv(this.addr,t),Ie(e,t)}}function n0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4fv(this.addr,t),Ie(e,t)}}function i0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,i))return;_f.set(i),n.uniformMatrix2fv(this.addr,!1,_f),Ie(e,i)}}function s0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,i))return;xf.set(i),n.uniformMatrix3fv(this.addr,!1,xf),Ie(e,i)}}function r0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,i))return;gf.set(i),n.uniformMatrix4fv(this.addr,!1,gf),Ie(e,i)}}function o0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function a0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2iv(this.addr,t),Ie(e,t)}}function c0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3iv(this.addr,t),Ie(e,t)}}function l0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4iv(this.addr,t),Ie(e,t)}}function f0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function h0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2uiv(this.addr,t),Ie(e,t)}}function u0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3uiv(this.addr,t),Ie(e,t)}}function d0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4uiv(this.addr,t),Ie(e,t)}}function p0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(df.compareFunction=oh,r=df):r=hh,e.setTexture2D(t||r,s)}function m0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||dh,s)}function g0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ph,s)}function x0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||uh,s)}function _0(n){switch(n){case 5126:return Qm;case 35664:return t0;case 35665:return e0;case 35666:return n0;case 35674:return i0;case 35675:return s0;case 35676:return r0;case 5124:case 35670:return o0;case 35667:case 35671:return a0;case 35668:case 35672:return c0;case 35669:case 35673:return l0;case 5125:return f0;case 36294:return h0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return x0}}function b0(n,t){n.uniform1fv(this.addr,t)}function y0(n,t){let e=Ps(t,this.size,2);n.uniform2fv(this.addr,e)}function v0(n,t){let e=Ps(t,this.size,3);n.uniform3fv(this.addr,e)}function M0(n,t){let e=Ps(t,this.size,4);n.uniform4fv(this.addr,e)}function S0(n,t){let e=Ps(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function w0(n,t){let e=Ps(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function T0(n,t){let e=Ps(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function E0(n,t){n.uniform1iv(this.addr,t)}function A0(n,t){n.uniform2iv(this.addr,t)}function C0(n,t){n.uniform3iv(this.addr,t)}function R0(n,t){n.uniform4iv(this.addr,t)}function I0(n,t){n.uniform1uiv(this.addr,t)}function P0(n,t){n.uniform2uiv(this.addr,t)}function L0(n,t){n.uniform3uiv(this.addr,t)}function U0(n,t){n.uniform4uiv(this.addr,t)}function D0(n,t,e){let i=this.cache,s=t.length,r=Uo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||hh,r[o])}function N0(n,t,e){let i=this.cache,s=t.length,r=Uo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||dh,r[o])}function O0(n,t,e){let i=this.cache,s=t.length,r=Uo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ph,r[o])}function F0(n,t,e){let i=this.cache,s=t.length,r=Uo(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||uh,r[o])}function B0(n){switch(n){case 5126:return b0;case 35664:return y0;case 35665:return v0;case 35666:return M0;case 35674:return S0;case 35675:return w0;case 35676:return T0;case 5124:case 35670:return E0;case 35667:case 35671:return A0;case 35668:case 35672:return C0;case 35669:case 35673:return R0;case 5125:return I0;case 36294:return P0;case 36295:return L0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return F0}}var bc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_0(e.type)}},yc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B0(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},va=/(\w+)(\])?(\[|\.)?/g;function bf(n,t){n.seq.push(t),n.map[t.id]=t}function z0(n,t,e){let i=n.name,s=i.length;for(va.lastIndex=0;;){let r=va.exec(i),o=va.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){bf(e,l===void 0?new bc(a,n,t):new yc(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new vc(a),bf(e,h)),e=h}}}var gs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);z0(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function yf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var V0=37297,H0=0;function G0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var vf=new Jt;function W0(n){ie._getMatrix(vf,ie.workingColorSpace,n);let t=`mat3( ${vf.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case Lo:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Mf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+G0(n.getShaderSource(t),o)}else return s}function k0(n,t){let e=W0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function X0(n,t){let e;switch(t){case xu:e="Linear";break;case _u:e="Reinhard";break;case bu:e="Cineon";break;case yu:e="ACESFilmic";break;case Mu:e="AgX";break;case tl:e="Neutral";break;case vu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Or=new O;function Y0(){ie.getLuminanceCoefficients(Or);let n=Or.x.toFixed(4),t=Or.y.toFixed(4),e=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function J0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Js(n){return n!==""}function Sf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(n){return n.replace(q0,j0)}var K0=new Map;function j0(n,t){let e=$t[t];if(e===void 0){let i=K0.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Mc(e)}var Q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(n){return n.replace(Q0,t1)}function t1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ef(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function e1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Zf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Qc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function n1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _s:case bs:t="ENVMAP_TYPE_CUBE";break;case Po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function i1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===bs&&(t="ENVMAP_MODE_REFRACTION"),t}function s1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Jf:t="ENVMAP_BLENDING_MULTIPLY";break;case mu:t="ENVMAP_BLENDING_MIX";break;case gu:t="ENVMAP_BLENDING_ADD";break}return t}function r1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function o1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=e1(e),l=n1(e),f=i1(e),h=s1(e),u=r1(e),d=Z0(e),x=J0(r),_=s.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Js).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Js).join(`
`),p.length>0&&(p+=`
`)):(m=[Ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),p=[Ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?$t.tonemapping_pars_fragment:"",e.toneMapping!==li?X0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,k0("linearToOutputTexel",e.outputColorSpace),Y0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Js).join(`
`)),o=Mc(o),o=Sf(o,e),o=wf(o,e),a=Mc(a),a=Sf(a,e),a=wf(a,e),o=Tf(o),a=Tf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=b+m+o,y=b+p+a,L=yf(s,s.VERTEX_SHADER,v),R=yf(s,s.FRAGMENT_SHADER,y);s.attachShader(_,L),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(N){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(_).trim(),V=s.getShaderInfoLog(L).trim(),W=s.getShaderInfoLog(R).trim(),Q=!0,k=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,L,R);else{let st=Mf(s,L,"vertex"),Z=Mf(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+G+`
`+st+`
`+Z)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(V===""||W==="")&&(k=!1);k&&(N.diagnostics={runnable:Q,programLog:G,vertexShader:{log:V,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(L),s.deleteShader(R),D=new gs(s,_),T=$0(s,_)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let T;this.getAttributes=function(){return T===void 0&&I(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,V0)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=R,this}var a1=0,Sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wc(t),e.set(t,i)),i}},wc=class{constructor(t){this.id=a1++,this.code=t,this.usedTimes=0}};function c1(n,t,e,i,s,r,o){let a=new Qs,c=new Sc,l=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return l.add(T),T===0?"uv":`uv${T}`}function m(T,S,N,G,V){let W=G.fog,Q=V.geometry,k=T.isMeshStandardMaterial?G.environment:null,st=(T.isMeshStandardMaterial?e:t).get(T.envMap||k),Z=st&&st.mapping===Po?st.image.height:null,mt=x[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let lt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,At=lt!==void 0?lt.length:0,Ot=0;Q.morphAttributes.position!==void 0&&(Ot=1),Q.morphAttributes.normal!==void 0&&(Ot=2),Q.morphAttributes.color!==void 0&&(Ot=3);let jt,q,ct,Ct;if(mt){let se=vn[mt];jt=se.vertexShader,q=se.fragmentShader}else jt=T.vertexShader,q=T.fragmentShader,c.update(T),ct=c.getVertexShaderID(T),Ct=c.getFragmentShaderID(T);let at=n.getRenderTarget(),It=n.state.buffers.depth.getReversed(),Ht=V.isInstancedMesh===!0,Bt=V.isBatchedMesh===!0,Qt=!!T.map,nt=!!T.matcap,ft=!!st,U=!!T.aoMap,Pt=!!T.lightMap,rt=!!T.bumpMap,St=!!T.normalMap,dt=!!T.displacementMap,zt=!!T.emissiveMap,Et=!!T.metalnessMap,A=!!T.roughnessMap,w=T.anisotropy>0,z=T.clearcoat>0,j=T.dispersion>0,K=T.iridescence>0,J=T.sheen>0,pt=T.transmission>0,ut=w&&!!T.anisotropyMap,xt=z&&!!T.clearcoatMap,Lt=z&&!!T.clearcoatNormalMap,it=z&&!!T.clearcoatRoughnessMap,Tt=K&&!!T.iridescenceMap,Ut=K&&!!T.iridescenceThicknessMap,Vt=J&&!!T.sheenColorMap,Rt=J&&!!T.sheenRoughnessMap,Zt=!!T.specularMap,Wt=!!T.specularColorMap,ne=!!T.specularIntensityMap,F=pt&&!!T.transmissionMap,_t=pt&&!!T.thicknessMap,$=!!T.gradientMap,tt=!!T.alphaMap,Mt=T.alphaTest>0,yt=!!T.alphaHash,Ft=!!T.extensions,he=li;T.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(he=n.toneMapping);let Te={shaderID:mt,shaderType:T.type,shaderName:T.name,vertexShader:jt,fragmentShader:q,defines:T.defines,customVertexShaderID:ct,customFragmentShaderID:Ct,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Bt,batchingColor:Bt&&V._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&V.instanceColor!==null,instancingMorph:Ht&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:at===null?n.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Rs,alphaToCoverage:!!T.alphaToCoverage,map:Qt,matcap:nt,envMap:ft,envMapMode:ft&&st.mapping,envMapCubeUVHeight:Z,aoMap:U,lightMap:Pt,bumpMap:rt,normalMap:St,displacementMap:u&&dt,emissiveMap:zt,normalMapObjectSpace:St&&T.normalMapType===Eu,normalMapTangentSpace:St&&T.normalMapType===rh,metalnessMap:Et,roughnessMap:A,anisotropy:w,anisotropyMap:ut,clearcoat:z,clearcoatMap:xt,clearcoatNormalMap:Lt,clearcoatRoughnessMap:it,dispersion:j,iridescence:K,iridescenceMap:Tt,iridescenceThicknessMap:Ut,sheen:J,sheenColorMap:Vt,sheenRoughnessMap:Rt,specularMap:Zt,specularColorMap:Wt,specularIntensityMap:ne,transmission:pt,transmissionMap:F,thicknessMap:_t,gradientMap:$,opaque:T.transparent===!1&&T.blending===ds&&T.alphaToCoverage===!1,alphaMap:tt,alphaTest:Mt,alphaHash:yt,combine:T.combine,mapUv:Qt&&_(T.map.channel),aoMapUv:U&&_(T.aoMap.channel),lightMapUv:Pt&&_(T.lightMap.channel),bumpMapUv:rt&&_(T.bumpMap.channel),normalMapUv:St&&_(T.normalMap.channel),displacementMapUv:dt&&_(T.displacementMap.channel),emissiveMapUv:zt&&_(T.emissiveMap.channel),metalnessMapUv:Et&&_(T.metalnessMap.channel),roughnessMapUv:A&&_(T.roughnessMap.channel),anisotropyMapUv:ut&&_(T.anisotropyMap.channel),clearcoatMapUv:xt&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&_(T.sheenRoughnessMap.channel),specularMapUv:Zt&&_(T.specularMap.channel),specularColorMapUv:Wt&&_(T.specularColorMap.channel),specularIntensityMapUv:ne&&_(T.specularIntensityMap.channel),transmissionMapUv:F&&_(T.transmissionMap.channel),thicknessMapUv:_t&&_(T.thicknessMap.channel),alphaMapUv:tt&&_(T.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(St||w),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Q.attributes.uv&&(Qt||tt),fog:!!W,useFog:T.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:It,skinning:V.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Ot,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:Qt&&T.map.isVideoTexture===!0&&ie.getTransfer(T.map.colorSpace)===ue,decodeVideoTextureEmissive:zt&&T.emissiveMap.isVideoTexture===!0&&ie.getTransfer(T.emissiveMap.colorSpace)===ue,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===mn,flipSided:T.side===Xe,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ft&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&T.extensions.multiDraw===!0||Bt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function p(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let N in T.defines)S.push(N),S.push(T.defines[N]);return T.isRawShaderMaterial===!1&&(b(S,T),v(S,T),S.push(n.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function b(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function v(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){let S=x[T.type],N;if(S){let G=vn[S];N=ju.clone(G.uniforms)}else N=T.uniforms;return N}function L(T,S){let N;for(let G=0,V=f.length;G<V;G++){let W=f[G];if(W.cacheKey===S){N=W,++N.usedTimes;break}}return N===void 0&&(N=new o1(n,S,T,r),f.push(N)),N}function R(T){if(--T.usedTimes===0){let S=f.indexOf(T);f[S]=f[f.length-1],f.pop(),T.destroy()}}function I(T){c.remove(T)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:R,releaseShaderCache:I,programs:f,dispose:D}}function l1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function f1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Af(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Cf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,u,d,x,_,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:d,groupOrder:x,renderOrder:h.renderOrder,z:_,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=d,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function a(h,u,d,x,_,m){let p=o(h,u,d,x,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,u,d,x,_,m){let p=o(h,u,d,x,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,u){e.length>1&&e.sort(h||f1),i.length>1&&i.sort(u||Af),s.length>1&&s.sort(u||Af)}function f(){for(let h=t,u=n.length;h<u;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:f,sort:l}}function h1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Cf,n.set(i,[o])):s>=r.length?(o=new Cf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function u1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Xt};break;case"SpotLight":e={position:new O,direction:new O,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function d1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var p1=0;function m1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function g1(n){let t=new u1,e=d1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);let s=new O,r=new te,o=new te;function a(l){let f=0,h=0,u=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,x=0,_=0,m=0,p=0,b=0,v=0,y=0,L=0,R=0,I=0;l.sort(m1);for(let T=0,S=l.length;T<S;T++){let N=l[T],G=N.color,V=N.intensity,W=N.distance,Q=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=G.r*V,h+=G.g*V,u+=G.b*V;else if(N.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(N.sh.coefficients[k],V);I++}else if(N.isDirectionalLight){let k=t.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let st=N.shadow,Z=e.get(N);Z.shadowIntensity=st.intensity,Z.shadowBias=st.bias,Z.shadowNormalBias=st.normalBias,Z.shadowRadius=st.radius,Z.shadowMapSize=st.mapSize,i.directionalShadow[d]=Z,i.directionalShadowMap[d]=Q,i.directionalShadowMatrix[d]=N.shadow.matrix,b++}i.directional[d]=k,d++}else if(N.isSpotLight){let k=t.get(N);k.position.setFromMatrixPosition(N.matrixWorld),k.color.copy(G).multiplyScalar(V),k.distance=W,k.coneCos=Math.cos(N.angle),k.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),k.decay=N.decay,i.spot[_]=k;let st=N.shadow;if(N.map&&(i.spotLightMap[L]=N.map,L++,st.updateMatrices(N),N.castShadow&&R++),i.spotLightMatrix[_]=st.matrix,N.castShadow){let Z=e.get(N);Z.shadowIntensity=st.intensity,Z.shadowBias=st.bias,Z.shadowNormalBias=st.normalBias,Z.shadowRadius=st.radius,Z.shadowMapSize=st.mapSize,i.spotShadow[_]=Z,i.spotShadowMap[_]=Q,y++}_++}else if(N.isRectAreaLight){let k=t.get(N);k.color.copy(G).multiplyScalar(V),k.halfWidth.set(N.width*.5,0,0),k.halfHeight.set(0,N.height*.5,0),i.rectArea[m]=k,m++}else if(N.isPointLight){let k=t.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),k.distance=N.distance,k.decay=N.decay,N.castShadow){let st=N.shadow,Z=e.get(N);Z.shadowIntensity=st.intensity,Z.shadowBias=st.bias,Z.shadowNormalBias=st.normalBias,Z.shadowRadius=st.radius,Z.shadowMapSize=st.mapSize,Z.shadowCameraNear=st.camera.near,Z.shadowCameraFar=st.camera.far,i.pointShadow[x]=Z,i.pointShadowMap[x]=Q,i.pointShadowMatrix[x]=N.shadow.matrix,v++}i.point[x]=k,x++}else if(N.isHemisphereLight){let k=t.get(N);k.skyColor.copy(N.color).multiplyScalar(V),k.groundColor.copy(N.groundColor).multiplyScalar(V),i.hemi[p]=k,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let D=i.hash;(D.directionalLength!==d||D.pointLength!==x||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==b||D.numPointShadows!==v||D.numSpotShadows!==y||D.numSpotMaps!==L||D.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+L-R,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=I,D.directionalLength=d,D.pointLength=x,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=b,D.numPointShadows=v,D.numSpotShadows=y,D.numSpotMaps=L,D.numLightProbes=I,i.version=p1++)}function c(l,f){let h=0,u=0,d=0,x=0,_=0,m=f.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let v=l[p];if(v.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let y=i.rectArea[x];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function Rf(n){let t=new g1(n),e=[],i=[];function s(f){l.camera=f,e.length=0,i.length=0}function r(f){e.push(f)}function o(f){i.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function x1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Rf(n),t.set(s,[a])):r>=o.length?(a=new Rf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Tc=class extends Yn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ec=class extends Yn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},_1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b1=`uniform sampler2D shadow_pass;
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
}`;function y1(n,t,e){let i=new tr,s=new ot,r=new ot,o=new ve,a=new Tc({depthPacking:Tu}),c=new Ec,l={},f=e.maxTextureSize,h={[hi]:Xe,[Xe]:hi,[mn]:mn},u=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:_1,fragmentShader:b1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new pe;x.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Me(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zf;let p=this.type;this.render=function(R,I,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let T=n.getRenderTarget(),S=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),G=n.state;G.setBlending(ci),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let V=p!==zn&&this.type===zn,W=p===zn&&this.type!==zn;for(let Q=0,k=R.length;Q<k;Q++){let st=R[Q],Z=st.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let mt=Z.getFrameExtents();if(s.multiply(mt),r.copy(Z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/mt.x),s.x=r.x*mt.x,Z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/mt.y),s.y=r.y*mt.y,Z.mapSize.y=r.y)),Z.map===null||V===!0||W===!0){let At=this.type!==zn?{minFilter:Qe,magFilter:Qe}:{};Z.map!==null&&Z.map.dispose(),Z.map=new kn(s.x,s.y,At),Z.map.texture.name=st.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let lt=Z.getViewportCount();for(let At=0;At<lt;At++){let Ot=Z.getViewport(At);o.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),G.viewport(o),Z.updateMatrices(st,At),i=Z.getFrustum(),y(I,D,Z.camera,st,this.type)}Z.isPointLightShadow!==!0&&this.type===zn&&b(Z,D),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(T,S,N)};function b(R,I){let D=t.update(_);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new kn(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(I,null,D,u,_,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(I,null,D,d,_,null)}function v(R,I,D,T){let S=null,N=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(N!==void 0)S=N;else if(S=D.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let G=S.uuid,V=I.uuid,W=l[G];W===void 0&&(W={},l[G]=W);let Q=W[V];Q===void 0&&(Q=S.clone(),W[V]=Q,I.addEventListener("dispose",L)),S=Q}if(S.visible=I.visible,S.wireframe=I.wireframe,T===zn?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:h[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let G=n.properties.get(S);G.light=D}return S}function y(R,I,D,T,S){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===zn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let V=t.update(R),W=R.material;if(Array.isArray(W)){let Q=V.groups;for(let k=0,st=Q.length;k<st;k++){let Z=Q[k],mt=W[Z.materialIndex];if(mt&&mt.visible){let lt=v(R,mt,T,S);R.onBeforeShadow(n,R,I,D,V,lt,Z),n.renderBufferDirect(D,null,V,lt,R,Z),R.onAfterShadow(n,R,I,D,V,lt,Z)}}}else if(W.visible){let Q=v(R,W,T,S);R.onBeforeShadow(n,R,I,D,V,Q,null),n.renderBufferDirect(D,null,V,Q,R,null),R.onAfterShadow(n,R,I,D,V,Q,null)}}let G=R.children;for(let V=0,W=G.length;V<W;V++)y(G[V],I,D,T,S)}function L(R){R.target.removeEventListener("dispose",L);for(let D in l){let T=l[D],S=R.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var v1={[Ra]:Ia,[Pa]:Da,[La]:Na,[xs]:Ua,[Ia]:Ra,[Da]:Pa,[Na]:La,[Ua]:xs};function M1(n,t){function e(){let F=!1,_t=new ve,$=null,tt=new ve(0,0,0,0);return{setMask:function(Mt){$!==Mt&&!F&&(n.colorMask(Mt,Mt,Mt,Mt),$=Mt)},setLocked:function(Mt){F=Mt},setClear:function(Mt,yt,Ft,he,Te){Te===!0&&(Mt*=he,yt*=he,Ft*=he),_t.set(Mt,yt,Ft,he),tt.equals(_t)===!1&&(n.clearColor(Mt,yt,Ft,he),tt.copy(_t))},reset:function(){F=!1,$=null,tt.set(-1,0,0,0)}}}function i(){let F=!1,_t=!1,$=null,tt=null,Mt=null;return{setReversed:function(yt){if(_t!==yt){let Ft=t.get("EXT_clip_control");_t?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);let he=Mt;Mt=null,this.setClear(he)}_t=yt},getReversed:function(){return _t},setTest:function(yt){yt?at(n.DEPTH_TEST):It(n.DEPTH_TEST)},setMask:function(yt){$!==yt&&!F&&(n.depthMask(yt),$=yt)},setFunc:function(yt){if(_t&&(yt=v1[yt]),tt!==yt){switch(yt){case Ra:n.depthFunc(n.NEVER);break;case Ia:n.depthFunc(n.ALWAYS);break;case Pa:n.depthFunc(n.LESS);break;case xs:n.depthFunc(n.LEQUAL);break;case La:n.depthFunc(n.EQUAL);break;case Ua:n.depthFunc(n.GEQUAL);break;case Da:n.depthFunc(n.GREATER);break;case Na:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}tt=yt}},setLocked:function(yt){F=yt},setClear:function(yt){Mt!==yt&&(_t&&(yt=1-yt),n.clearDepth(yt),Mt=yt)},reset:function(){F=!1,$=null,tt=null,Mt=null,_t=!1}}}function s(){let F=!1,_t=null,$=null,tt=null,Mt=null,yt=null,Ft=null,he=null,Te=null;return{setTest:function(se){F||(se?at(n.STENCIL_TEST):It(n.STENCIL_TEST))},setMask:function(se){_t!==se&&!F&&(n.stencilMask(se),_t=se)},setFunc:function(se,He,nn){($!==se||tt!==He||Mt!==nn)&&(n.stencilFunc(se,He,nn),$=se,tt=He,Mt=nn)},setOp:function(se,He,nn){(yt!==se||Ft!==He||he!==nn)&&(n.stencilOp(se,He,nn),yt=se,Ft=He,he=nn)},setLocked:function(se){F=se},setClear:function(se){Te!==se&&(n.clearStencil(se),Te=se)},reset:function(){F=!1,_t=null,$=null,tt=null,Mt=null,yt=null,Ft=null,he=null,Te=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,f={},h={},u=new WeakMap,d=[],x=null,_=!1,m=null,p=null,b=null,v=null,y=null,L=null,R=null,I=new Xt(0,0,0),D=0,T=!1,S=null,N=null,G=null,V=null,W=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,st=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(Z)[1]),k=st>=1):Z.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),k=st>=2);let mt=null,lt={},At=n.getParameter(n.SCISSOR_BOX),Ot=n.getParameter(n.VIEWPORT),jt=new ve().fromArray(At),q=new ve().fromArray(Ot);function ct(F,_t,$,tt){let Mt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(F,yt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<$;Ft++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,tt,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(_t+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return yt}let Ct={};Ct[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(n.DEPTH_TEST),o.setFunc(xs),rt(!1),St(Pl),at(n.CULL_FACE),U(ci);function at(F){f[F]!==!0&&(n.enable(F),f[F]=!0)}function It(F){f[F]!==!1&&(n.disable(F),f[F]=!1)}function Ht(F,_t){return h[F]!==_t?(n.bindFramebuffer(F,_t),h[F]=_t,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=_t),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function Bt(F,_t){let $=d,tt=!1;if(F){$=u.get(_t),$===void 0&&($=[],u.set(_t,$));let Mt=F.textures;if($.length!==Mt.length||$[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Ft=Mt.length;yt<Ft;yt++)$[yt]=n.COLOR_ATTACHMENT0+yt;$.length=Mt.length,tt=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,tt=!0);tt&&n.drawBuffers($)}function Qt(F){return x!==F?(n.useProgram(F),x=F,!0):!1}let nt={[Ci]:n.FUNC_ADD,[jh]:n.FUNC_SUBTRACT,[Qh]:n.FUNC_REVERSE_SUBTRACT};nt[tu]=n.MIN,nt[eu]=n.MAX;let ft={[nu]:n.ZERO,[iu]:n.ONE,[su]:n.SRC_COLOR,[Aa]:n.SRC_ALPHA,[fu]:n.SRC_ALPHA_SATURATE,[cu]:n.DST_COLOR,[ou]:n.DST_ALPHA,[ru]:n.ONE_MINUS_SRC_COLOR,[Ca]:n.ONE_MINUS_SRC_ALPHA,[lu]:n.ONE_MINUS_DST_COLOR,[au]:n.ONE_MINUS_DST_ALPHA,[hu]:n.CONSTANT_COLOR,[uu]:n.ONE_MINUS_CONSTANT_COLOR,[du]:n.CONSTANT_ALPHA,[pu]:n.ONE_MINUS_CONSTANT_ALPHA};function U(F,_t,$,tt,Mt,yt,Ft,he,Te,se){if(F===ci){_===!0&&(It(n.BLEND),_=!1);return}if(_===!1&&(at(n.BLEND),_=!0),F!==Kh){if(F!==m||se!==T){if((p!==Ci||y!==Ci)&&(n.blendEquation(n.FUNC_ADD),p=Ci,y=Ci),se)switch(F){case ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kr:n.blendFunc(n.ONE,n.ONE);break;case Ll:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ul:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ll:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ul:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,v=null,L=null,R=null,I.set(0,0,0),D=0,m=F,T=se}return}Mt=Mt||_t,yt=yt||$,Ft=Ft||tt,(_t!==p||Mt!==y)&&(n.blendEquationSeparate(nt[_t],nt[Mt]),p=_t,y=Mt),($!==b||tt!==v||yt!==L||Ft!==R)&&(n.blendFuncSeparate(ft[$],ft[tt],ft[yt],ft[Ft]),b=$,v=tt,L=yt,R=Ft),(he.equals(I)===!1||Te!==D)&&(n.blendColor(he.r,he.g,he.b,Te),I.copy(he),D=Te),m=F,T=!1}function Pt(F,_t){F.side===mn?It(n.CULL_FACE):at(n.CULL_FACE);let $=F.side===Xe;_t&&($=!$),rt($),F.blending===ds&&F.transparent===!1?U(ci):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let tt=F.stencilWrite;a.setTest(tt),tt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),zt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):It(n.SAMPLE_ALPHA_TO_COVERAGE)}function rt(F){S!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),S=F)}function St(F){F!==$h?(at(n.CULL_FACE),F!==N&&(F===Pl?n.cullFace(n.BACK):F===qh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):It(n.CULL_FACE),N=F}function dt(F){F!==G&&(k&&n.lineWidth(F),G=F)}function zt(F,_t,$){F?(at(n.POLYGON_OFFSET_FILL),(V!==_t||W!==$)&&(n.polygonOffset(_t,$),V=_t,W=$)):It(n.POLYGON_OFFSET_FILL)}function Et(F){F?at(n.SCISSOR_TEST):It(n.SCISSOR_TEST)}function A(F){F===void 0&&(F=n.TEXTURE0+Q-1),mt!==F&&(n.activeTexture(F),mt=F)}function w(F,_t,$){$===void 0&&(mt===null?$=n.TEXTURE0+Q-1:$=mt);let tt=lt[$];tt===void 0&&(tt={type:void 0,texture:void 0},lt[$]=tt),(tt.type!==F||tt.texture!==_t)&&(mt!==$&&(n.activeTexture($),mt=$),n.bindTexture(F,_t||Ct[F]),tt.type=F,tt.texture=_t)}function z(){let F=lt[mt];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(F){jt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),jt.copy(F))}function Rt(F){q.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),q.copy(F))}function Zt(F,_t){let $=l.get(_t);$===void 0&&($=new WeakMap,l.set(_t,$));let tt=$.get(F);tt===void 0&&(tt=n.getUniformBlockIndex(_t,F.name),$.set(F,tt))}function Wt(F,_t){let tt=l.get(_t).get(F);c.get(_t)!==tt&&(n.uniformBlockBinding(_t,tt,F.__bindingPointIndex),c.set(_t,tt))}function ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},mt=null,lt={},h={},u=new WeakMap,d=[],x=null,_=!1,m=null,p=null,b=null,v=null,y=null,L=null,R=null,I=new Xt(0,0,0),D=0,T=!1,S=null,N=null,G=null,V=null,W=null,jt.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:It,bindFramebuffer:Ht,drawBuffers:Bt,useProgram:Qt,setBlending:U,setMaterial:Pt,setFlipSided:rt,setCullFace:St,setLineWidth:dt,setPolygonOffset:zt,setScissorTest:Et,activeTexture:A,bindTexture:w,unbindTexture:z,compressedTexImage2D:j,compressedTexImage3D:K,texImage2D:Tt,texImage3D:Ut,updateUBOMapping:Zt,uniformBlockBinding:Wt,texStorage2D:Lt,texStorage3D:it,texSubImage2D:J,texSubImage3D:pt,compressedTexSubImage2D:ut,compressedTexSubImage3D:xt,scissor:Vt,viewport:Rt,reset:ne}}function If(n,t,e,i){let s=S1(i);switch(e){case Qf:return n*t;case eh:return n*t;case nh:return n*t*2;case sl:return n*t/s.components*s.byteLength;case rl:return n*t/s.components*s.byteLength;case ih:return n*t*2/s.components*s.byteLength;case ol:return n*t*2/s.components*s.byteLength;case th:return n*t*3/s.components*s.byteLength;case gn:return n*t*4/s.components*s.byteLength;case al:return n*t*4/s.components*s.byteLength;case Yr:case Zr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jr:case $r:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ha:case Wa:return Math.max(n,16)*Math.max(t,8)/4;case Va:case Ga:return Math.max(n,8)*Math.max(t,8)/2;case ka:case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case $a:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case qa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case qr:case ac:case cc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sh:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case fc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function S1(n){switch(n){case Wn:case qf:return{byteLength:1,components:1};case js:case Kf:case lr:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case Ui:case el:case Sn:return{byteLength:4,components:1};case jf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function w1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,f=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,w){return d?new OffscreenCanvas(A,w):to("canvas")}function _(A,w,z){let j=1,K=Et(A);if((K.width>z||K.height>z)&&(j=z/Math.max(K.width,K.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let J=Math.floor(j*K.width),pt=Math.floor(j*K.height);h===void 0&&(h=x(J,pt));let ut=w?x(J,pt):h;return ut.width=J,ut.height=pt,ut.getContext("2d").drawImage(A,0,0,J,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+J+"x"+pt+")."),ut}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(A,w,z,j,K=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=w;if(w===n.RED&&(z===n.FLOAT&&(J=n.R32F),z===n.HALF_FLOAT&&(J=n.R16F),z===n.UNSIGNED_BYTE&&(J=n.R8)),w===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.R8UI),z===n.UNSIGNED_SHORT&&(J=n.R16UI),z===n.UNSIGNED_INT&&(J=n.R32UI),z===n.BYTE&&(J=n.R8I),z===n.SHORT&&(J=n.R16I),z===n.INT&&(J=n.R32I)),w===n.RG&&(z===n.FLOAT&&(J=n.RG32F),z===n.HALF_FLOAT&&(J=n.RG16F),z===n.UNSIGNED_BYTE&&(J=n.RG8)),w===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RG8UI),z===n.UNSIGNED_SHORT&&(J=n.RG16UI),z===n.UNSIGNED_INT&&(J=n.RG32UI),z===n.BYTE&&(J=n.RG8I),z===n.SHORT&&(J=n.RG16I),z===n.INT&&(J=n.RG32I)),w===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RGB8UI),z===n.UNSIGNED_SHORT&&(J=n.RGB16UI),z===n.UNSIGNED_INT&&(J=n.RGB32UI),z===n.BYTE&&(J=n.RGB8I),z===n.SHORT&&(J=n.RGB16I),z===n.INT&&(J=n.RGB32I)),w===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),z===n.UNSIGNED_INT&&(J=n.RGBA32UI),z===n.BYTE&&(J=n.RGBA8I),z===n.SHORT&&(J=n.RGBA16I),z===n.INT&&(J=n.RGBA32I)),w===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),w===n.RGBA){let pt=K?Lo:ie.getTransfer(j);z===n.FLOAT&&(J=n.RGBA32F),z===n.HALF_FLOAT&&(J=n.RGBA16F),z===n.UNSIGNED_BYTE&&(J=pt===ue?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(A,w){let z;return A?w===null||w===Ui||w===ys?z=n.DEPTH24_STENCIL8:w===Sn?z=n.DEPTH32F_STENCIL8:w===js&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ui||w===ys?z=n.DEPTH_COMPONENT24:w===Sn?z=n.DEPTH_COMPONENT32F:w===js&&(z=n.DEPTH_COMPONENT16),z}function L(A,w){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Qe&&A.minFilter!==Mn?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function R(A){let w=A.target;w.removeEventListener("dispose",R),D(w),w.isVideoTexture&&f.delete(w)}function I(A){let w=A.target;w.removeEventListener("dispose",I),S(w)}function D(A){let w=i.get(A);if(w.__webglInit===void 0)return;let z=A.source,j=u.get(z);if(j){let K=j[w.__cacheKey];K.usedTimes--,K.usedTimes===0&&T(A),Object.keys(j).length===0&&u.delete(z)}i.remove(A)}function T(A){let w=i.get(A);n.deleteTexture(w.__webglTexture);let z=A.source,j=u.get(z);delete j[w.__cacheKey],o.memory.textures--}function S(A){let w=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let K=0;K<w.__webglFramebuffer[j].length;K++)n.deleteFramebuffer(w.__webglFramebuffer[j][K]);else n.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)n.deleteFramebuffer(w.__webglFramebuffer[j]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let z=A.textures;for(let j=0,K=z.length;j<K;j++){let J=i.get(z[j]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(z[j])}i.remove(A)}let N=0;function G(){N=0}function V(){let A=N;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),N+=1,A}function W(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function Q(A,w){let z=i.get(A);if(A.isVideoTexture&&dt(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){let j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,A,w);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+w)}function k(A,w){let z=i.get(A);if(A.version>0&&z.__version!==A.version){q(z,A,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+w)}function st(A,w){let z=i.get(A);if(A.version>0&&z.__version!==A.version){q(z,A,w);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+w)}function Z(A,w){let z=i.get(A);if(A.version>0&&z.__version!==A.version){ct(z,A,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+w)}let mt={[Ba]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[za]:n.MIRRORED_REPEAT},lt={[Qe]:n.NEAREST,[Su]:n.NEAREST_MIPMAP_NEAREST,[gr]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[Yo]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},At={[Au]:n.NEVER,[Uu]:n.ALWAYS,[Cu]:n.LESS,[oh]:n.LEQUAL,[Ru]:n.EQUAL,[Lu]:n.GEQUAL,[Iu]:n.GREATER,[Pu]:n.NOTEQUAL};function Ot(A,w){if(w.type===Sn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Mn||w.magFilter===Yo||w.magFilter===gr||w.magFilter===Li||w.minFilter===Mn||w.minFilter===Yo||w.minFilter===gr||w.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,mt[w.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,mt[w.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,mt[w.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,lt[w.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,lt[w.minFilter]),w.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,At[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Qe||w.minFilter!==gr&&w.minFilter!==Li||w.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function jt(A,w){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",R));let j=w.source,K=u.get(j);K===void 0&&(K={},u.set(j,K));let J=W(w);if(J!==A.__cacheKey){K[J]===void 0&&(K[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),K[J].usedTimes++;let pt=K[A.__cacheKey];pt!==void 0&&(K[A.__cacheKey].usedTimes--,pt.usedTimes===0&&T(w)),A.__cacheKey=J,A.__webglTexture=K[J].texture}return z}function q(A,w,z){let j=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=n.TEXTURE_3D);let K=jt(A,w),J=w.source;e.bindTexture(j,A.__webglTexture,n.TEXTURE0+z);let pt=i.get(J);if(J.version!==pt.__version||K===!0){e.activeTexture(n.TEXTURE0+z);let ut=ie.getPrimaries(ie.workingColorSpace),xt=w.colorSpace===ai?null:ie.getPrimaries(w.colorSpace),Lt=w.colorSpace===ai||ut===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let it=_(w.image,!1,s.maxTextureSize);it=zt(w,it);let Tt=r.convert(w.format,w.colorSpace),Ut=r.convert(w.type),Vt=v(w.internalFormat,Tt,Ut,w.colorSpace,w.isVideoTexture);Ot(j,w);let Rt,Zt=w.mipmaps,Wt=w.isVideoTexture!==!0,ne=pt.__version===void 0||K===!0,F=J.dataReady,_t=L(w,it);if(w.isDepthTexture)Vt=y(w.format===vs,w.type),ne&&(Wt?e.texStorage2D(n.TEXTURE_2D,1,Vt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,Vt,it.width,it.height,0,Tt,Ut,null));else if(w.isDataTexture)if(Zt.length>0){Wt&&ne&&e.texStorage2D(n.TEXTURE_2D,_t,Vt,Zt[0].width,Zt[0].height);for(let $=0,tt=Zt.length;$<tt;$++)Rt=Zt[$],Wt?F&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,Rt.width,Rt.height,Tt,Ut,Rt.data):e.texImage2D(n.TEXTURE_2D,$,Vt,Rt.width,Rt.height,0,Tt,Ut,Rt.data);w.generateMipmaps=!1}else Wt?(ne&&e.texStorage2D(n.TEXTURE_2D,_t,Vt,it.width,it.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,Tt,Ut,it.data)):e.texImage2D(n.TEXTURE_2D,0,Vt,it.width,it.height,0,Tt,Ut,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Wt&&ne&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Vt,Zt[0].width,Zt[0].height,it.depth);for(let $=0,tt=Zt.length;$<tt;$++)if(Rt=Zt[$],w.format!==gn)if(Tt!==null)if(Wt){if(F)if(w.layerUpdates.size>0){let Mt=If(Rt.width,Rt.height,w.format,w.type);for(let yt of w.layerUpdates){let Ft=Rt.data.subarray(yt*Mt/Rt.data.BYTES_PER_ELEMENT,(yt+1)*Mt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,yt,Rt.width,Rt.height,1,Tt,Ft)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Rt.width,Rt.height,it.depth,Tt,Rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Vt,Rt.width,Rt.height,it.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Rt.width,Rt.height,it.depth,Tt,Ut,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,$,Vt,Rt.width,Rt.height,it.depth,0,Tt,Ut,Rt.data)}else{Wt&&ne&&e.texStorage2D(n.TEXTURE_2D,_t,Vt,Zt[0].width,Zt[0].height);for(let $=0,tt=Zt.length;$<tt;$++)Rt=Zt[$],w.format!==gn?Tt!==null?Wt?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,Rt.width,Rt.height,Tt,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,$,Vt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?F&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,Rt.width,Rt.height,Tt,Ut,Rt.data):e.texImage2D(n.TEXTURE_2D,$,Vt,Rt.width,Rt.height,0,Tt,Ut,Rt.data)}else if(w.isDataArrayTexture)if(Wt){if(ne&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Vt,it.width,it.height,it.depth),F)if(w.layerUpdates.size>0){let $=If(it.width,it.height,w.format,w.type);for(let tt of w.layerUpdates){let Mt=it.data.subarray(tt*$/it.data.BYTES_PER_ELEMENT,(tt+1)*$/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,it.width,it.height,1,Tt,Ut,Mt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Tt,Ut,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Vt,it.width,it.height,it.depth,0,Tt,Ut,it.data);else if(w.isData3DTexture)Wt?(ne&&e.texStorage3D(n.TEXTURE_3D,_t,Vt,it.width,it.height,it.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Tt,Ut,it.data)):e.texImage3D(n.TEXTURE_3D,0,Vt,it.width,it.height,it.depth,0,Tt,Ut,it.data);else if(w.isFramebufferTexture){if(ne)if(Wt)e.texStorage2D(n.TEXTURE_2D,_t,Vt,it.width,it.height);else{let $=it.width,tt=it.height;for(let Mt=0;Mt<_t;Mt++)e.texImage2D(n.TEXTURE_2D,Mt,Vt,$,tt,0,Tt,Ut,null),$>>=1,tt>>=1}}else if(Zt.length>0){if(Wt&&ne){let $=Et(Zt[0]);e.texStorage2D(n.TEXTURE_2D,_t,Vt,$.width,$.height)}for(let $=0,tt=Zt.length;$<tt;$++)Rt=Zt[$],Wt?F&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,Tt,Ut,Rt):e.texImage2D(n.TEXTURE_2D,$,Vt,Tt,Ut,Rt);w.generateMipmaps=!1}else if(Wt){if(ne){let $=Et(it);e.texStorage2D(n.TEXTURE_2D,_t,Vt,$.width,$.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,Ut,it)}else e.texImage2D(n.TEXTURE_2D,0,Vt,Tt,Ut,it);m(w)&&p(j),pt.__version=J.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function ct(A,w,z){if(w.image.length!==6)return;let j=jt(A,w),K=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);let J=i.get(K);if(K.version!==J.__version||j===!0){e.activeTexture(n.TEXTURE0+z);let pt=ie.getPrimaries(ie.workingColorSpace),ut=w.colorSpace===ai?null:ie.getPrimaries(w.colorSpace),xt=w.colorSpace===ai||pt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Lt=w.isCompressedTexture||w.image[0].isCompressedTexture,it=w.image[0]&&w.image[0].isDataTexture,Tt=[];for(let tt=0;tt<6;tt++)!Lt&&!it?Tt[tt]=_(w.image[tt],!0,s.maxCubemapSize):Tt[tt]=it?w.image[tt].image:w.image[tt],Tt[tt]=zt(w,Tt[tt]);let Ut=Tt[0],Vt=r.convert(w.format,w.colorSpace),Rt=r.convert(w.type),Zt=v(w.internalFormat,Vt,Rt,w.colorSpace),Wt=w.isVideoTexture!==!0,ne=J.__version===void 0||j===!0,F=K.dataReady,_t=L(w,Ut);Ot(n.TEXTURE_CUBE_MAP,w);let $;if(Lt){Wt&&ne&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,Zt,Ut.width,Ut.height);for(let tt=0;tt<6;tt++){$=Tt[tt].mipmaps;for(let Mt=0;Mt<$.length;Mt++){let yt=$[Mt];w.format!==gn?Vt!==null?Wt?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,0,0,yt.width,yt.height,Vt,yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,Zt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,0,0,yt.width,yt.height,Vt,Rt,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,Zt,yt.width,yt.height,0,Vt,Rt,yt.data)}}}else{if($=w.mipmaps,Wt&&ne){$.length>0&&_t++;let tt=Et(Tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,Zt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(it){Wt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Tt[tt].width,Tt[tt].height,Vt,Rt,Tt[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Zt,Tt[tt].width,Tt[tt].height,0,Vt,Rt,Tt[tt].data);for(let Mt=0;Mt<$.length;Mt++){let Ft=$[Mt].image[tt].image;Wt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,0,0,Ft.width,Ft.height,Vt,Rt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,Zt,Ft.width,Ft.height,0,Vt,Rt,Ft.data)}}else{Wt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Vt,Rt,Tt[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Zt,Vt,Rt,Tt[tt]);for(let Mt=0;Mt<$.length;Mt++){let yt=$[Mt];Wt?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,0,0,Vt,Rt,yt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,Zt,Vt,Rt,yt.image[tt])}}}m(w)&&p(n.TEXTURE_CUBE_MAP),J.__version=K.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Ct(A,w,z,j,K,J){let pt=r.convert(z.format,z.colorSpace),ut=r.convert(z.type),xt=v(z.internalFormat,pt,ut,z.colorSpace),Lt=i.get(w),it=i.get(z);if(it.__renderTarget=w,!Lt.__hasExternalTextures){let Tt=Math.max(1,w.width>>J),Ut=Math.max(1,w.height>>J);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,J,xt,Tt,Ut,w.depth,0,pt,ut,null):e.texImage2D(K,J,xt,Tt,Ut,0,pt,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),St(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,K,it.__webglTexture,0,rt(w)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,K,it.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function at(A,w,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),w.depthBuffer){let j=w.depthTexture,K=j&&j.isDepthTexture?j.type:null,J=y(w.stencilBuffer,K),pt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=rt(w);St(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,J,w.width,w.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,J,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,J,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,A)}else{let j=w.textures;for(let K=0;K<j.length;K++){let J=j[K],pt=r.convert(J.format,J.colorSpace),ut=r.convert(J.type),xt=v(J.internalFormat,pt,ut,J.colorSpace),Lt=rt(w);z&&St(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,xt,w.width,w.height):St(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,xt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,xt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function It(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),Q(w.depthTexture,0);let K=j.__webglTexture,J=rt(w);if(w.depthTexture.format===ps)St(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(w.depthTexture.format===vs)St(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ht(A){let w=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let j=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){let K=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",K)};j.addEventListener("dispose",K),w.__depthDisposeCallback=K}w.__boundDepthTexture=j}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");It(w.__webglFramebuffer,A)}else if(z){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=n.createRenderbuffer(),at(w.__webglDepthbuffer[j],A,!1);else{let K=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,J)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),at(w.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,K)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bt(A,w,z){let j=i.get(A);w!==void 0&&Ct(j.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Ht(A)}function Qt(A){let w=A.texture,z=i.get(A),j=i.get(w);A.addEventListener("dispose",I);let K=A.textures,J=A.isWebGLCubeRenderTarget===!0,pt=K.length>1;if(pt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=w.version,o.memory.textures++),J){z.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[ut]=[];for(let xt=0;xt<w.mipmaps.length;xt++)z.__webglFramebuffer[ut][xt]=n.createFramebuffer()}else z.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let ut=0;ut<w.mipmaps.length;ut++)z.__webglFramebuffer[ut]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(pt)for(let ut=0,xt=K.length;ut<xt;ut++){let Lt=i.get(K[ut]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&St(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ut=0;ut<K.length;ut++){let xt=K[ut];z.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ut]);let Lt=r.convert(xt.format,xt.colorSpace),it=r.convert(xt.type),Tt=v(xt.internalFormat,Lt,it,xt.colorSpace,A.isXRRenderTarget===!0),Ut=rt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,Tt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,z.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),at(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Ot(n.TEXTURE_CUBE_MAP,w);for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)Ct(z.__webglFramebuffer[ut][xt],A,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,xt);else Ct(z.__webglFramebuffer[ut],A,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(w)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){for(let ut=0,xt=K.length;ut<xt;ut++){let Lt=K[ut],it=i.get(Lt);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),Ot(n.TEXTURE_2D,Lt),Ct(z.__webglFramebuffer,A,Lt,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,0),m(Lt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ut=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,j.__webglTexture),Ot(ut,w),w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)Ct(z.__webglFramebuffer[xt],A,w,n.COLOR_ATTACHMENT0,ut,xt);else Ct(z.__webglFramebuffer,A,w,n.COLOR_ATTACHMENT0,ut,0);m(w)&&p(ut),e.unbindTexture()}A.depthBuffer&&Ht(A)}function nt(A){let w=A.textures;for(let z=0,j=w.length;z<j;z++){let K=w[z];if(m(K)){let J=b(A),pt=i.get(K).__webglTexture;e.bindTexture(J,pt),p(J),e.unbindTexture()}}}let ft=[],U=[];function Pt(A){if(A.samples>0){if(St(A)===!1){let w=A.textures,z=A.width,j=A.height,K=n.COLOR_BUFFER_BIT,J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=i.get(A),ut=w.length>1;if(ut)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pt.__webglColorRenderbuffer[xt]);let Lt=i.get(w[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Lt,0)}n.blitFramebuffer(0,0,z,j,0,0,z,j,K,n.NEAREST),c===!0&&(ft.length=0,U.length=0,ft.push(n.COLOR_ATTACHMENT0+xt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ft.push(J),U.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,pt.__webglColorRenderbuffer[xt]);let Lt=i.get(w[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,Lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let w=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function rt(A){return Math.min(s.maxSamples,A.samples)}function St(A){let w=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function dt(A){let w=o.render.frame;f.get(A)!==w&&(f.set(A,w),A.update())}function zt(A,w){let z=A.colorSpace,j=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Rs&&z!==ai&&(ie.getTransfer(z)===ue?(j!==gn||K!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function Et(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=G,this.setTexture2D=Q,this.setTexture2DArray=k,this.setTexture3D=st,this.setTextureCube=Z,this.rebindTextures=Bt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=St}function T1(n,t){function e(i,s=ai){let r,o=ie.getTransfer(s);if(i===Wn)return n.UNSIGNED_BYTE;if(i===nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===il)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qf)return n.BYTE;if(i===Kf)return n.SHORT;if(i===js)return n.UNSIGNED_SHORT;if(i===el)return n.INT;if(i===Ui)return n.UNSIGNED_INT;if(i===Sn)return n.FLOAT;if(i===lr)return n.HALF_FLOAT;if(i===Qf)return n.ALPHA;if(i===th)return n.RGB;if(i===gn)return n.RGBA;if(i===eh)return n.LUMINANCE;if(i===nh)return n.LUMINANCE_ALPHA;if(i===ps)return n.DEPTH_COMPONENT;if(i===vs)return n.DEPTH_STENCIL;if(i===sl)return n.RED;if(i===rl)return n.RED_INTEGER;if(i===ih)return n.RG;if(i===ol)return n.RG_INTEGER;if(i===al)return n.RGBA_INTEGER;if(i===Yr||i===Zr||i===Jr||i===$r)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Va||i===Ha||i===Ga||i===Wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ka||i===Xa||i===Ya)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ka||i===Xa)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ya)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Za||i===Ja||i===$a||i===qa||i===Ka||i===ja||i===Qa||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Za)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ja)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$a)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ka)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ja)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ec)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ic)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qr||i===ac||i===cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===qr)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sh||i===lc||i===fc||i===hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ac=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ze=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},E1={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,x=.005;l.inputState.pinching&&u>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(E1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ze;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},A1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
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

}`,Cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Ye,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Tn({vertexShader:A1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new xn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rc=class extends ui{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,u=null,d=null,x=null,_=new Cc,m=e.getContextAttributes(),p=null,b=null,v=[],y=[],L=new ot,R=null,I=new je;I.viewport=new ve;let D=new je;D.viewport=new ve;let T=[I,D],S=new Ac,N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ct=v[q];return ct===void 0&&(ct=new $s,v[q]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(q){let ct=v[q];return ct===void 0&&(ct=new $s,v[q]=ct),ct.getGripSpace()},this.getHand=function(q){let ct=v[q];return ct===void 0&&(ct=new $s,v[q]=ct),ct.getHandSpace()};function V(q){let ct=y.indexOf(q.inputSource);if(ct===-1)return;let Ct=v[ct];Ct!==void 0&&(Ct.update(q.inputSource,q.frame,l||o),Ct.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Q);for(let q=0;q<v.length;q++){let ct=y[q];ct!==null&&(y[q]=null,v[q].disconnect(ct))}N=null,G=null,_.reset(),t.setRenderTarget(p),d=null,u=null,h=null,s=null,b=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new kn(d.framebufferWidth,d.framebufferHeight,{format:gn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ct=null,Ct=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?vs:ps,Ct=m.stencil?ys:Ui);let It={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(It),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new kn(u.textureWidth,u.textureHeight,{format:gn,type:Wn,depthTexture:new co(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Q(q){for(let ct=0;ct<q.removed.length;ct++){let Ct=q.removed[ct],at=y.indexOf(Ct);at>=0&&(y[at]=null,v[at].disconnect(Ct))}for(let ct=0;ct<q.added.length;ct++){let Ct=q.added[ct],at=y.indexOf(Ct);if(at===-1){for(let Ht=0;Ht<v.length;Ht++)if(Ht>=y.length){y.push(Ct),at=Ht;break}else if(y[Ht]===null){y[Ht]=Ct,at=Ht;break}if(at===-1)break}let It=v[at];It&&It.connect(Ct)}}let k=new O,st=new O;function Z(q,ct,Ct){k.setFromMatrixPosition(ct.matrixWorld),st.setFromMatrixPosition(Ct.matrixWorld);let at=k.distanceTo(st),It=ct.projectionMatrix.elements,Ht=Ct.projectionMatrix.elements,Bt=It[14]/(It[10]-1),Qt=It[14]/(It[10]+1),nt=(It[9]+1)/It[5],ft=(It[9]-1)/It[5],U=(It[8]-1)/It[0],Pt=(Ht[8]+1)/Ht[0],rt=Bt*U,St=Bt*Pt,dt=at/(-U+Pt),zt=dt*-U;if(ct.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(zt),q.translateZ(dt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),It[10]===-1)q.projectionMatrix.copy(ct.projectionMatrix),q.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let Et=Bt+dt,A=Qt+dt,w=rt-zt,z=St+(at-zt),j=nt*Qt/A*Et,K=ft*Qt/A*Et;q.projectionMatrix.makePerspective(w,z,j,K,Et,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function mt(q,ct){ct===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ct.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ct=q.near,Ct=q.far;_.texture!==null&&(_.depthNear>0&&(ct=_.depthNear),_.depthFar>0&&(Ct=_.depthFar)),S.near=D.near=I.near=ct,S.far=D.far=I.far=Ct,(N!==S.near||G!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),N=S.near,G=S.far),I.layers.mask=q.layers.mask|2,D.layers.mask=q.layers.mask|4,S.layers.mask=I.layers.mask|D.layers.mask;let at=q.parent,It=S.cameras;mt(S,at);for(let Ht=0;Ht<It.length;Ht++)mt(It[Ht],at);It.length===2?Z(S,I,D):S.projectionMatrix.copy(I.projectionMatrix),lt(q,S,at)};function lt(q,ct,Ct){Ct===null?q.matrix.copy(ct.matrixWorld):(q.matrix.copy(Ct.matrixWorld),q.matrix.invert(),q.matrix.multiply(ct.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ct.projectionMatrix),q.projectionMatrixInverse.copy(ct.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=dc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let At=null;function Ot(q,ct){if(f=ct.getViewerPose(l||o),x=ct,f!==null){let Ct=f.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let at=!1;Ct.length!==S.cameras.length&&(S.cameras.length=0,at=!0);for(let Ht=0;Ht<Ct.length;Ht++){let Bt=Ct[Ht],Qt=null;if(d!==null)Qt=d.getViewport(Bt);else{let ft=h.getViewSubImage(u,Bt);Qt=ft.viewport,Ht===0&&(t.setRenderTargetTextures(b,ft.colorTexture,u.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(b))}let nt=T[Ht];nt===void 0&&(nt=new je,nt.layers.enable(Ht),nt.viewport=new ve,T[Ht]=nt),nt.matrix.fromArray(Bt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Bt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Ht===0&&(S.matrix.copy(nt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),at===!0&&S.cameras.push(nt)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){let Ht=h.getDepthInformation(Ct[0]);Ht&&Ht.isValid&&Ht.texture&&_.init(t,Ht,s.renderState)}}for(let Ct=0;Ct<v.length;Ct++){let at=y[Ct],It=v[Ct];at!==null&&It!==void 0&&It.update(at,ct,l||o)}At&&At(q,ct),ct.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ct}),x=null}let jt=new fh;jt.setAnimationLoop(Ot),this.setAnimationLoop=function(q){At=q},this.dispose=function(){}}},Ei=new wn,R1=new te;function I1(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,lh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),v=b.envMap,y=b.envMapRotation;v&&(m.envMap.value=v,Ei.copy(y),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),m.envMapRotation.value.setFromMatrix4(R1.makeRotationFromEuler(Ei)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function P1(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,v){let y=v.program;i.uniformBlockBinding(b,y)}function l(b,v){let y=s[b.id];y===void 0&&(x(b),y=f(b),s[b.id]=y,b.addEventListener("dispose",m));let L=v.program;i.updateUBOMapping(b,L);let R=t.render.frame;r[b.id]!==R&&(u(b),r[b.id]=R)}function f(b){let v=h();b.__bindingPointIndex=v;let y=n.createBuffer(),L=b.__size,R=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,L,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let v=s[b.id],y=b.uniforms,L=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let R=0,I=y.length;R<I;R++){let D=Array.isArray(y[R])?y[R]:[y[R]];for(let T=0,S=D.length;T<S;T++){let N=D[T];if(d(N,R,T,L)===!0){let G=N.__offset,V=Array.isArray(N.value)?N.value:[N.value],W=0;for(let Q=0;Q<V.length;Q++){let k=V[Q],st=_(k);typeof k=="number"||typeof k=="boolean"?(N.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,G+W,N.__data)):k.isMatrix3?(N.__data[0]=k.elements[0],N.__data[1]=k.elements[1],N.__data[2]=k.elements[2],N.__data[3]=0,N.__data[4]=k.elements[3],N.__data[5]=k.elements[4],N.__data[6]=k.elements[5],N.__data[7]=0,N.__data[8]=k.elements[6],N.__data[9]=k.elements[7],N.__data[10]=k.elements[8],N.__data[11]=0):(k.toArray(N.__data,W),W+=st.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,v,y,L){let R=b.value,I=v+"_"+y;if(L[I]===void 0)return typeof R=="number"||typeof R=="boolean"?L[I]=R:L[I]=R.clone(),!0;{let D=L[I];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return L[I]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function x(b){let v=b.uniforms,y=0,L=16;for(let I=0,D=v.length;I<D;I++){let T=Array.isArray(v[I])?v[I]:[v[I]];for(let S=0,N=T.length;S<N;S++){let G=T[S],V=Array.isArray(G.value)?G.value:[G.value];for(let W=0,Q=V.length;W<Q;W++){let k=V[W],st=_(k),Z=y%L,mt=Z%st.boundary,lt=Z+mt;y+=mt,lt!==0&&L-lt<st.storage&&(y+=L-lt),G.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=st.storage}}}let R=y%L;return R>0&&(y+=L-R),b.__size=y,b.__cache={},this}function _(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var lo=class{constructor(t={}){let{canvas:e=Nu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=li,this.toneMappingExposure=1;let y=this,L=!1,R=0,I=0,D=null,T=-1,S=null,N=new ve,G=new ve,V=null,W=new Xt(0),Q=0,k=e.width,st=e.height,Z=1,mt=null,lt=null,At=new ve(0,0,k,st),Ot=new ve(0,0,k,st),jt=!1,q=new tr,ct=!1,Ct=!1,at=new te,It=new te,Ht=new O,Bt=new ve,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function ft(){return D===null?Z:1}let U=i;function Pt(g,M){return e.getContext(g,M)}try{let g={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),U===null){let M="webgl2";if(U=Pt(M,g),U===null)throw Pt(M)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(g){throw console.error("THREE.WebGLRenderer: "+g.message),g}let rt,St,dt,zt,Et,A,w,z,j,K,J,pt,ut,xt,Lt,it,Tt,Ut,Vt,Rt,Zt,Wt,ne,F;function _t(){rt=new Zm(U),rt.init(),Wt=new T1(U,rt),St=new Hm(U,rt,t,Wt),dt=new M1(U,rt),St.reverseDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),zt=new qm(U),Et=new l1,A=new w1(U,rt,dt,Et,St,Wt,zt),w=new Wm(y),z=new Ym(y),j=new id(U),ne=new zm(U,j),K=new Jm(U,j,zt,ne),J=new jm(U,K,j,zt),Vt=new Km(U,St,A),it=new Gm(Et),pt=new c1(y,w,z,rt,St,ne,it),ut=new I1(y,Et),xt=new h1,Lt=new x1(rt),Ut=new Bm(y,w,z,dt,J,d,c),Tt=new y1(y,J,St),F=new P1(U,zt,St,dt),Rt=new Vm(U,rt,zt),Zt=new $m(U,rt,zt),zt.programs=pt.programs,y.capabilities=St,y.extensions=rt,y.properties=Et,y.renderLists=xt,y.shadowMap=Tt,y.state=dt,y.info=zt}_t();let $=new Rc(y,U);this.xr=$,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let g=rt.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){let g=rt.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(g){g!==void 0&&(Z=g,this.setSize(k,st,!1))},this.getSize=function(g){return g.set(k,st)},this.setSize=function(g,M,E=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=g,st=M,e.width=Math.floor(g*Z),e.height=Math.floor(M*Z),E===!0&&(e.style.width=g+"px",e.style.height=M+"px"),this.setViewport(0,0,g,M)},this.getDrawingBufferSize=function(g){return g.set(k*Z,st*Z).floor()},this.setDrawingBufferSize=function(g,M,E){k=g,st=M,Z=E,e.width=Math.floor(g*E),e.height=Math.floor(M*E),this.setViewport(0,0,g,M)},this.getCurrentViewport=function(g){return g.copy(N)},this.getViewport=function(g){return g.copy(At)},this.setViewport=function(g,M,E,C){g.isVector4?At.set(g.x,g.y,g.z,g.w):At.set(g,M,E,C),dt.viewport(N.copy(At).multiplyScalar(Z).round())},this.getScissor=function(g){return g.copy(Ot)},this.setScissor=function(g,M,E,C){g.isVector4?Ot.set(g.x,g.y,g.z,g.w):Ot.set(g,M,E,C),dt.scissor(G.copy(Ot).multiplyScalar(Z).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(g){dt.setScissorTest(jt=g)},this.setOpaqueSort=function(g){mt=g},this.setTransparentSort=function(g){lt=g},this.getClearColor=function(g){return g.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(g=!0,M=!0,E=!0){let C=0;if(g){let P=!1;if(D!==null){let Y=D.texture.format;P=Y===al||Y===ol||Y===rl}if(P){let Y=D.texture.type,et=Y===Wn||Y===Ui||Y===js||Y===ys||Y===nl||Y===il,gt=Ut.getClearColor(),B=Ut.getClearAlpha(),ht=gt.r,wt=gt.g,vt=gt.b;et?(x[0]=ht,x[1]=wt,x[2]=vt,x[3]=B,U.clearBufferuiv(U.COLOR,0,x)):(_[0]=ht,_[1]=wt,_[2]=vt,_[3]=B,U.clearBufferiv(U.COLOR,0,_))}else C|=U.COLOR_BUFFER_BIT}M&&(C|=U.DEPTH_BUFFER_BIT),E&&(C|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),xt.dispose(),Lt.dispose(),Et.dispose(),w.dispose(),z.dispose(),J.dispose(),ne.dispose(),F.dispose(),pt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ls),$.removeEventListener("sessionend",Us),Ln.stop()};function tt(g){g.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let g=zt.autoReset,M=Tt.enabled,E=Tt.autoUpdate,C=Tt.needsUpdate,P=Tt.type;_t(),zt.autoReset=g,Tt.enabled=M,Tt.autoUpdate=E,Tt.needsUpdate=C,Tt.type=P}function yt(g){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function Ft(g){let M=g.target;M.removeEventListener("dispose",Ft),he(M)}function he(g){Te(g),Et.remove(g)}function Te(g){let M=Et.get(g).programs;M!==void 0&&(M.forEach(function(E){pt.releaseProgram(E)}),g.isShaderMaterial&&pt.releaseShaderCache(g))}this.renderBufferDirect=function(g,M,E,C,P,Y){M===null&&(M=Qt);let et=P.isMesh&&P.matrixWorld.determinant()<0,gt=Ns(g,M,E,C,P);dt.setMaterial(C,et);let B=E.index,ht=1;if(C.wireframe===!0){if(B=K.getWireframeAttribute(E),B===void 0)return;ht=2}let wt=E.drawRange,vt=E.attributes.position,Yt=wt.start*ht,qt=(wt.start+wt.count)*ht;Y!==null&&(Yt=Math.max(Yt,Y.start*ht),qt=Math.min(qt,(Y.start+Y.count)*ht)),B!==null?(Yt=Math.max(Yt,0),qt=Math.min(qt,B.count)):vt!=null&&(Yt=Math.max(Yt,0),qt=Math.min(qt,vt.count));let de=qt-Yt;if(de<0||de===1/0)return;ne.setup(P,C,gt,E,B);let ge,ce=Rt;if(B!==null&&(ge=j.get(B),ce=Zt,ce.setIndex(ge)),P.isMesh)C.wireframe===!0?(dt.setLineWidth(C.wireframeLinewidth*ft()),ce.setMode(U.LINES)):ce.setMode(U.TRIANGLES);else if(P.isLine){let Dt=C.linewidth;Dt===void 0&&(Dt=1),dt.setLineWidth(Dt*ft()),P.isLineSegments?ce.setMode(U.LINES):P.isLineLoop?ce.setMode(U.LINE_LOOP):ce.setMode(U.LINE_STRIP)}else P.isPoints?ce.setMode(U.POINTS):P.isSprite&&ce.setMode(U.TRIANGLES);if(P.isBatchedMesh)if(P._multiDrawInstances!==null)ce.renderMultiDrawInstances(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount,P._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))ce.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let Dt=P._multiDrawStarts,Un=P._multiDrawCounts,le=P._multiDrawCount,hn=B?j.get(B).bytesPerElement:1,$i=Et.get(C).currentProgram.getUniforms();for(let $e=0;$e<le;$e++)$i.setValue(U,"_gl_DrawID",$e),ce.render(Dt[$e]/hn,Un[$e])}else if(P.isInstancedMesh)ce.renderInstances(Yt,de,P.count);else if(E.isInstancedBufferGeometry){let Dt=E._maxInstanceCount!==void 0?E._maxInstanceCount:1/0,Un=Math.min(E.instanceCount,Dt);ce.renderInstances(Yt,de,Un)}else ce.render(Yt,de)};function se(g,M,E){g.transparent===!0&&g.side===mn&&g.forceSinglePass===!1?(g.side=Xe,g.needsUpdate=!0,bi(g,M,E),g.side=hi,g.needsUpdate=!0,bi(g,M,E),g.side=mn):bi(g,M,E)}this.compile=function(g,M,E=null){E===null&&(E=g),p=Lt.get(E),p.init(M),v.push(p),E.traverseVisible(function(P){P.isLight&&P.layers.test(M.layers)&&(p.pushLight(P),P.castShadow&&p.pushShadow(P))}),g!==E&&g.traverseVisible(function(P){P.isLight&&P.layers.test(M.layers)&&(p.pushLight(P),P.castShadow&&p.pushShadow(P))}),p.setupLights();let C=new Set;return g.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let Y=P.material;if(Y)if(Array.isArray(Y))for(let et=0;et<Y.length;et++){let gt=Y[et];se(gt,E,P),C.add(gt)}else se(Y,E,P),C.add(Y)}),v.pop(),p=null,C},this.compileAsync=function(g,M,E=null){let C=this.compile(g,M,E);return new Promise(P=>{function Y(){if(C.forEach(function(et){Et.get(et).currentProgram.isReady()&&C.delete(et)}),C.size===0){P(g);return}setTimeout(Y,10)}rt.get("KHR_parallel_shader_compile")!==null?Y():setTimeout(Y,10)})};let He=null;function nn(g){He&&He(g)}function Ls(){Ln.stop()}function Us(){Ln.start()}let Ln=new fh;Ln.setAnimationLoop(nn),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(g){He=g,$.setAnimationLoop(g),g===null?Ln.stop():Ln.start()},$.addEventListener("sessionstart",Ls),$.addEventListener("sessionend",Us),this.render=function(g,M){if(M!==void 0&&M.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),M.parent===null&&M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(M),M=$.getCamera()),g.isScene===!0&&g.onBeforeRender(y,g,M,D),p=Lt.get(g,v.length),p.init(M),v.push(p),It.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),q.setFromProjectionMatrix(It),Ct=this.localClippingEnabled,ct=it.init(this.clippingPlanes,Ct),m=xt.get(g,b.length),m.init(),b.push(m),$.enabled===!0&&$.isPresenting===!0){let Y=y.xr.getDepthSensingMesh();Y!==null&&_i(Y,M,-1/0,y.sortObjects)}_i(g,M,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(mt,lt),nt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,nt&&Ut.addToRenderList(m,g),this.info.render.frame++,ct===!0&&it.beginShadows();let E=p.state.shadowsArray;Tt.render(E,g,M),ct===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let C=m.opaque,P=m.transmissive;if(p.setupLights(),M.isArrayCamera){let Y=M.cameras;if(P.length>0)for(let et=0,gt=Y.length;et<gt;et++){let B=Y[et];mr(C,P,g,B)}nt&&Ut.render(g);for(let et=0,gt=Y.length;et<gt;et++){let B=Y[et];Ds(m,g,B,B.viewport)}}else P.length>0&&mr(C,P,g,M),nt&&Ut.render(g),Ds(m,g,M);D!==null&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),g.isScene===!0&&g.onAfterRender(y,g,M),ne.resetDefaultState(),T=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],ct===!0&&it.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function _i(g,M,E,C){if(g.visible===!1)return;if(g.layers.test(M.layers)){if(g.isGroup)E=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(M);else if(g.isLight)p.pushLight(g),g.castShadow&&p.pushShadow(g);else if(g.isSprite){if(!g.frustumCulled||q.intersectsSprite(g)){C&&Bt.setFromMatrixPosition(g.matrixWorld).applyMatrix4(It);let et=J.update(g),gt=g.material;gt.visible&&m.push(g,et,gt,E,Bt.z,null)}}else if((g.isMesh||g.isLine||g.isPoints)&&(!g.frustumCulled||q.intersectsObject(g))){let et=J.update(g),gt=g.material;if(C&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),Bt.copy(g.boundingSphere.center)):(et.boundingSphere===null&&et.computeBoundingSphere(),Bt.copy(et.boundingSphere.center)),Bt.applyMatrix4(g.matrixWorld).applyMatrix4(It)),Array.isArray(gt)){let B=et.groups;for(let ht=0,wt=B.length;ht<wt;ht++){let vt=B[ht],Yt=gt[vt.materialIndex];Yt&&Yt.visible&&m.push(g,et,Yt,E,Bt.z,vt)}}else gt.visible&&m.push(g,et,gt,E,Bt.z,null)}}let Y=g.children;for(let et=0,gt=Y.length;et<gt;et++)_i(Y[et],M,E,C)}function Ds(g,M,E,C){let P=g.opaque,Y=g.transmissive,et=g.transparent;p.setupLightsView(E),ct===!0&&it.setGlobalState(y.clippingPlanes,E),C&&dt.viewport(N.copy(C)),P.length>0&&fn(P,M,E),Y.length>0&&fn(Y,M,E),et.length>0&&fn(et,M,E),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function mr(g,M,E,C){if((E.isScene===!0?E.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[C.id]===void 0&&(p.state.transmissionRenderTarget[C.id]=new kn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?lr:Wn,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let Y=p.state.transmissionRenderTarget[C.id],et=C.viewport||N;Y.setSize(et.z,et.w);let gt=y.getRenderTarget();y.setRenderTarget(Y),y.getClearColor(W),Q=y.getClearAlpha(),Q<1&&y.setClearColor(16777215,.5),y.clear(),nt&&Ut.render(E);let B=y.toneMapping;y.toneMapping=li;let ht=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),p.setupLightsView(C),ct===!0&&it.setGlobalState(y.clippingPlanes,C),fn(g,E,C),A.updateMultisampleRenderTarget(Y),A.updateRenderTargetMipmap(Y),rt.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let vt=0,Yt=M.length;vt<Yt;vt++){let qt=M[vt],de=qt.object,ge=qt.geometry,ce=qt.material,Dt=qt.group;if(ce.side===mn&&de.layers.test(C.layers)){let Un=ce.side;ce.side=Xe,ce.needsUpdate=!0,Zi(de,E,C,ge,ce,Dt),ce.side=Un,ce.needsUpdate=!0,wt=!0}}wt===!0&&(A.updateMultisampleRenderTarget(Y),A.updateRenderTargetMipmap(Y))}y.setRenderTarget(gt),y.setClearColor(W,Q),ht!==void 0&&(C.viewport=ht),y.toneMapping=B}function fn(g,M,E){let C=M.isScene===!0?M.overrideMaterial:null;for(let P=0,Y=g.length;P<Y;P++){let et=g[P],gt=et.object,B=et.geometry,ht=C===null?et.material:C,wt=et.group;gt.layers.test(E.layers)&&Zi(gt,M,E,B,ht,wt)}}function Zi(g,M,E,C,P,Y){g.onBeforeRender(y,M,E,C,P,Y),g.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),P.onBeforeRender(y,M,E,C,g,Y),P.transparent===!0&&P.side===mn&&P.forceSinglePass===!1?(P.side=Xe,P.needsUpdate=!0,y.renderBufferDirect(E,M,C,P,g,Y),P.side=hi,P.needsUpdate=!0,y.renderBufferDirect(E,M,C,P,g,Y),P.side=mn):y.renderBufferDirect(E,M,C,P,g,Y),g.onAfterRender(y,M,E,C,P,Y)}function bi(g,M,E){M.isScene!==!0&&(M=Qt);let C=Et.get(g),P=p.state.lights,Y=p.state.shadowsArray,et=P.state.version,gt=pt.getParameters(g,P.state,Y,M,E),B=pt.getProgramCacheKey(gt),ht=C.programs;C.environment=g.isMeshStandardMaterial?M.environment:null,C.fog=M.fog,C.envMap=(g.isMeshStandardMaterial?z:w).get(g.envMap||C.environment),C.envMapRotation=C.environment!==null&&g.envMap===null?M.environmentRotation:g.envMapRotation,ht===void 0&&(g.addEventListener("dispose",Ft),ht=new Map,C.programs=ht);let wt=ht.get(B);if(wt!==void 0){if(C.currentProgram===wt&&C.lightsStateVersion===et)return Ji(g,gt),wt}else gt.uniforms=pt.getUniforms(g),g.onBeforeCompile(gt,y),wt=pt.acquireProgram(gt,B),ht.set(B,wt),C.uniforms=gt.uniforms;let vt=C.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(vt.clippingPlanes=it.uniform),Ji(g,gt),C.needsLights=Ge(g),C.lightsStateVersion=et,C.needsLights&&(vt.ambientLightColor.value=P.state.ambient,vt.lightProbe.value=P.state.probe,vt.directionalLights.value=P.state.directional,vt.directionalLightShadows.value=P.state.directionalShadow,vt.spotLights.value=P.state.spot,vt.spotLightShadows.value=P.state.spotShadow,vt.rectAreaLights.value=P.state.rectArea,vt.ltc_1.value=P.state.rectAreaLTC1,vt.ltc_2.value=P.state.rectAreaLTC2,vt.pointLights.value=P.state.point,vt.pointLightShadows.value=P.state.pointShadow,vt.hemisphereLights.value=P.state.hemi,vt.directionalShadowMap.value=P.state.directionalShadowMap,vt.directionalShadowMatrix.value=P.state.directionalShadowMatrix,vt.spotShadowMap.value=P.state.spotShadowMap,vt.spotLightMatrix.value=P.state.spotLightMatrix,vt.spotLightMap.value=P.state.spotLightMap,vt.pointShadowMap.value=P.state.pointShadowMap,vt.pointShadowMatrix.value=P.state.pointShadowMatrix),C.currentProgram=wt,C.uniformsList=null,wt}function yi(g){if(g.uniformsList===null){let M=g.currentProgram.getUniforms();g.uniformsList=gs.seqWithValue(M.seq,g.uniforms)}return g.uniformsList}function Ji(g,M){let E=Et.get(g);E.outputColorSpace=M.outputColorSpace,E.batching=M.batching,E.batchingColor=M.batchingColor,E.instancing=M.instancing,E.instancingColor=M.instancingColor,E.instancingMorph=M.instancingMorph,E.skinning=M.skinning,E.morphTargets=M.morphTargets,E.morphNormals=M.morphNormals,E.morphColors=M.morphColors,E.morphTargetsCount=M.morphTargetsCount,E.numClippingPlanes=M.numClippingPlanes,E.numIntersection=M.numClipIntersection,E.vertexAlphas=M.vertexAlphas,E.vertexTangents=M.vertexTangents,E.toneMapping=M.toneMapping}function Ns(g,M,E,C,P){M.isScene!==!0&&(M=Qt),A.resetTextureUnits();let Y=M.fog,et=C.isMeshStandardMaterial?M.environment:null,gt=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Rs,B=(C.isMeshStandardMaterial?z:w).get(C.envMap||et),ht=C.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,wt=!!E.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),vt=!!E.morphAttributes.position,Yt=!!E.morphAttributes.normal,qt=!!E.morphAttributes.color,de=li;C.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(de=y.toneMapping);let ge=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,ce=ge!==void 0?ge.length:0,Dt=Et.get(C),Un=p.state.lights;if(ct===!0&&(Ct===!0||g!==S)){let sn=g===S&&C.id===T;it.setState(C,g,sn)}let le=!1;C.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Un.state.version||Dt.outputColorSpace!==gt||P.isBatchedMesh&&Dt.batching===!1||!P.isBatchedMesh&&Dt.batching===!0||P.isBatchedMesh&&Dt.batchingColor===!0&&P.colorTexture===null||P.isBatchedMesh&&Dt.batchingColor===!1&&P.colorTexture!==null||P.isInstancedMesh&&Dt.instancing===!1||!P.isInstancedMesh&&Dt.instancing===!0||P.isSkinnedMesh&&Dt.skinning===!1||!P.isSkinnedMesh&&Dt.skinning===!0||P.isInstancedMesh&&Dt.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&Dt.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&Dt.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&Dt.instancingMorph===!1&&P.morphTexture!==null||Dt.envMap!==B||C.fog===!0&&Dt.fog!==Y||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==it.numPlanes||Dt.numIntersection!==it.numIntersection)||Dt.vertexAlphas!==ht||Dt.vertexTangents!==wt||Dt.morphTargets!==vt||Dt.morphNormals!==Yt||Dt.morphColors!==qt||Dt.toneMapping!==de||Dt.morphTargetsCount!==ce)&&(le=!0):(le=!0,Dt.__version=C.version);let hn=Dt.currentProgram;le===!0&&(hn=bi(C,M,P));let $i=!1,$e=!1,Fs=!1,xe=hn.getUniforms(),yn=Dt.uniforms;if(dt.useProgram(hn.program)&&($i=!0,$e=!0,Fs=!0),C.id!==T&&(T=C.id,$e=!0),$i||S!==g){dt.buffers.depth.getReversed()?(at.copy(g.projectionMatrix),Fu(at),Bu(at),xe.setValue(U,"projectionMatrix",at)):xe.setValue(U,"projectionMatrix",g.projectionMatrix),xe.setValue(U,"viewMatrix",g.matrixWorldInverse);let Qn=xe.map.cameraPosition;Qn!==void 0&&Qn.setValue(U,Ht.setFromMatrixPosition(g.matrixWorld)),St.logarithmicDepthBuffer&&xe.setValue(U,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&xe.setValue(U,"isOrthographic",g.isOrthographicCamera===!0),S!==g&&(S=g,$e=!0,Fs=!0)}if(P.isSkinnedMesh){xe.setOptional(U,P,"bindMatrix"),xe.setOptional(U,P,"bindMatrixInverse");let sn=P.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),xe.setValue(U,"boneTexture",sn.boneTexture,A))}P.isBatchedMesh&&(xe.setOptional(U,P,"batchingTexture"),xe.setValue(U,"batchingTexture",P._matricesTexture,A),xe.setOptional(U,P,"batchingIdTexture"),xe.setValue(U,"batchingIdTexture",P._indirectTexture,A),xe.setOptional(U,P,"batchingColorTexture"),P._colorsTexture!==null&&xe.setValue(U,"batchingColorTexture",P._colorsTexture,A));let Bs=E.morphAttributes;if((Bs.position!==void 0||Bs.normal!==void 0||Bs.color!==void 0)&&Vt.update(P,E,hn),($e||Dt.receiveShadow!==P.receiveShadow)&&(Dt.receiveShadow=P.receiveShadow,xe.setValue(U,"receiveShadow",P.receiveShadow)),C.isMeshGouraudMaterial&&C.envMap!==null&&(yn.envMap.value=B,yn.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1),C.isMeshStandardMaterial&&C.envMap===null&&M.environment!==null&&(yn.envMapIntensity.value=M.environmentIntensity),$e&&(xe.setValue(U,"toneMappingExposure",y.toneMappingExposure),Dt.needsLights&&Os(yn,Fs),Y&&C.fog===!0&&ut.refreshFogUniforms(yn,Y),ut.refreshMaterialUniforms(yn,C,Z,st,p.state.transmissionRenderTarget[g.id]),gs.upload(U,yi(Dt),yn,A)),C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(gs.upload(U,yi(Dt),yn,A),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&xe.setValue(U,"center",P.center),xe.setValue(U,"modelViewMatrix",P.modelViewMatrix),xe.setValue(U,"normalMatrix",P.normalMatrix),xe.setValue(U,"modelMatrix",P.matrixWorld),C.isShaderMaterial||C.isRawShaderMaterial){let sn=C.uniformsGroups;for(let Qn=0,ti=sn.length;Qn<ti;Qn++){let Il=sn[Qn];F.update(Il,hn),F.bind(Il,hn)}}return hn}function Os(g,M){g.ambientLightColor.needsUpdate=M,g.lightProbe.needsUpdate=M,g.directionalLights.needsUpdate=M,g.directionalLightShadows.needsUpdate=M,g.pointLights.needsUpdate=M,g.pointLightShadows.needsUpdate=M,g.spotLights.needsUpdate=M,g.spotLightShadows.needsUpdate=M,g.rectAreaLights.needsUpdate=M,g.hemisphereLights.needsUpdate=M}function Ge(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(g,M,E){Et.get(g.texture).__webglTexture=M,Et.get(g.depthTexture).__webglTexture=E;let C=Et.get(g);C.__hasExternalTextures=!0,C.__autoAllocateDepthBuffer=E===void 0,C.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),C.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(g,M){let E=Et.get(g);E.__webglFramebuffer=M,E.__useDefaultFramebuffer=M===void 0},this.setRenderTarget=function(g,M=0,E=0){D=g,R=M,I=E;let C=!0,P=null,Y=!1,et=!1;if(g){let B=Et.get(g);if(B.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(U.FRAMEBUFFER,null),C=!1;else if(B.__webglFramebuffer===void 0)A.setupRenderTarget(g);else if(B.__hasExternalTextures)A.rebindTextures(g,Et.get(g.texture).__webglTexture,Et.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){let vt=g.depthTexture;if(B.__boundDepthTexture!==vt){if(vt!==null&&Et.has(vt)&&(g.width!==vt.image.width||g.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(g)}}let ht=g.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(et=!0);let wt=Et.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(wt[M])?P=wt[M][E]:P=wt[M],Y=!0):g.samples>0&&A.useMultisampledRTT(g)===!1?P=Et.get(g).__webglMultisampledFramebuffer:Array.isArray(wt)?P=wt[E]:P=wt,N.copy(g.viewport),G.copy(g.scissor),V=g.scissorTest}else N.copy(At).multiplyScalar(Z).floor(),G.copy(Ot).multiplyScalar(Z).floor(),V=jt;if(dt.bindFramebuffer(U.FRAMEBUFFER,P)&&C&&dt.drawBuffers(g,P),dt.viewport(N),dt.scissor(G),dt.setScissorTest(V),Y){let B=Et.get(g.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+M,B.__webglTexture,E)}else if(et){let B=Et.get(g.texture),ht=M||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,B.__webglTexture,E||0,ht)}T=-1},this.readRenderTargetPixels=function(g,M,E,C,P,Y,et){if(!(g&&g.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Et.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&et!==void 0&&(gt=gt[et]),gt){dt.bindFramebuffer(U.FRAMEBUFFER,gt);try{let B=g.texture,ht=B.format,wt=B.type;if(!St.textureFormatReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}M>=0&&M<=g.width-C&&E>=0&&E<=g.height-P&&U.readPixels(M,E,C,P,Wt.convert(ht),Wt.convert(wt),Y)}finally{let B=D!==null?Et.get(D).__webglFramebuffer:null;dt.bindFramebuffer(U.FRAMEBUFFER,B)}}},this.readRenderTargetPixelsAsync=async function(g,M,E,C,P,Y,et){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Et.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&et!==void 0&&(gt=gt[et]),gt){let B=g.texture,ht=B.format,wt=B.type;if(!St.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(M>=0&&M<=g.width-C&&E>=0&&E<=g.height-P){dt.bindFramebuffer(U.FRAMEBUFFER,gt);let vt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,vt),U.bufferData(U.PIXEL_PACK_BUFFER,Y.byteLength,U.STREAM_READ),U.readPixels(M,E,C,P,Wt.convert(ht),Wt.convert(wt),0);let Yt=D!==null?Et.get(D).__webglFramebuffer:null;dt.bindFramebuffer(U.FRAMEBUFFER,Yt);let qt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ou(U,qt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,vt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Y),U.deleteBuffer(vt),U.deleteSync(qt),Y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(g,M=null,E=0){g.isTexture!==!0&&(Zs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),M=arguments[0]||null,g=arguments[1]);let C=Math.pow(2,-E),P=Math.floor(g.image.width*C),Y=Math.floor(g.image.height*C),et=M!==null?M.x:0,gt=M!==null?M.y:0;A.setTexture2D(g,0),U.copyTexSubImage2D(U.TEXTURE_2D,E,0,0,et,gt,P,Y),dt.unbindTexture()},this.copyTextureToTexture=function(g,M,E=null,C=null,P=0){g.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture function signature has changed."),C=arguments[0]||null,g=arguments[1],M=arguments[2],P=arguments[3]||0,E=null);let Y,et,gt,B,ht,wt,vt,Yt,qt,de=g.isCompressedTexture?g.mipmaps[P]:g.image;E!==null?(Y=E.max.x-E.min.x,et=E.max.y-E.min.y,gt=E.isBox3?E.max.z-E.min.z:1,B=E.min.x,ht=E.min.y,wt=E.isBox3?E.min.z:0):(Y=de.width,et=de.height,gt=de.depth||1,B=0,ht=0,wt=0),C!==null?(vt=C.x,Yt=C.y,qt=C.z):(vt=0,Yt=0,qt=0);let ge=Wt.convert(M.format),ce=Wt.convert(M.type),Dt;M.isData3DTexture?(A.setTexture3D(M,0),Dt=U.TEXTURE_3D):M.isDataArrayTexture||M.isCompressedArrayTexture?(A.setTexture2DArray(M,0),Dt=U.TEXTURE_2D_ARRAY):(A.setTexture2D(M,0),Dt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,M.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,M.unpackAlignment);let Un=U.getParameter(U.UNPACK_ROW_LENGTH),le=U.getParameter(U.UNPACK_IMAGE_HEIGHT),hn=U.getParameter(U.UNPACK_SKIP_PIXELS),$i=U.getParameter(U.UNPACK_SKIP_ROWS),$e=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,de.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,de.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,B),U.pixelStorei(U.UNPACK_SKIP_ROWS,ht),U.pixelStorei(U.UNPACK_SKIP_IMAGES,wt);let Fs=g.isDataArrayTexture||g.isData3DTexture,xe=M.isDataArrayTexture||M.isData3DTexture;if(g.isRenderTargetTexture||g.isDepthTexture){let yn=Et.get(g),Bs=Et.get(M),sn=Et.get(yn.__renderTarget),Qn=Et.get(Bs.__renderTarget);dt.bindFramebuffer(U.READ_FRAMEBUFFER,sn.__webglFramebuffer),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let ti=0;ti<gt;ti++)Fs&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(g).__webglTexture,P,wt+ti),g.isDepthTexture?(xe&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(M).__webglTexture,P,qt+ti),U.blitFramebuffer(B,ht,Y,et,vt,Yt,Y,et,U.DEPTH_BUFFER_BIT,U.NEAREST)):xe?U.copyTexSubImage3D(Dt,P,vt,Yt,qt+ti,B,ht,Y,et):U.copyTexSubImage2D(Dt,P,vt,Yt,qt+ti,B,ht,Y,et);dt.bindFramebuffer(U.READ_FRAMEBUFFER,null),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else xe?g.isDataTexture||g.isData3DTexture?U.texSubImage3D(Dt,P,vt,Yt,qt,Y,et,gt,ge,ce,de.data):M.isCompressedArrayTexture?U.compressedTexSubImage3D(Dt,P,vt,Yt,qt,Y,et,gt,ge,de.data):U.texSubImage3D(Dt,P,vt,Yt,qt,Y,et,gt,ge,ce,de):g.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,P,vt,Yt,Y,et,ge,ce,de.data):g.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,P,vt,Yt,de.width,de.height,ge,de.data):U.texSubImage2D(U.TEXTURE_2D,P,vt,Yt,Y,et,ge,ce,de);U.pixelStorei(U.UNPACK_ROW_LENGTH,Un),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le),U.pixelStorei(U.UNPACK_SKIP_PIXELS,hn),U.pixelStorei(U.UNPACK_SKIP_ROWS,$i),U.pixelStorei(U.UNPACK_SKIP_IMAGES,$e),P===0&&M.generateMipmaps&&U.generateMipmap(Dt),dt.unbindTexture()},this.copyTextureToTexture3D=function(g,M,E=null,C=null,P=0){return g.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),E=arguments[0]||null,C=arguments[1]||null,g=arguments[2],M=arguments[3],P=arguments[4]||0),Zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(g,M,E,C,P)},this.initRenderTarget=function(g){Et.get(g).__webglFramebuffer===void 0&&A.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?A.setTextureCube(g,0):g.isData3DTexture?A.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?A.setTexture2DArray(g,0):A.setTexture2D(g,0),dt.unbindTexture()},this.resetState=function(){R=0,I=0,D=null,dt.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var fo=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ic=class extends Ye{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Qe,f=Qe,h,u){super(null,o,a,c,l,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var er=class extends Ce{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fs=new te,Pf=new te,Fr=[],Lf=new on,L1=new te,ks=new Me,Xs=new Xn,Di=class extends Me{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,L1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new on),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fs),Lf.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(Lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fs),Xs.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(Xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(i),t.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),Pf.multiplyMatrices(i,fs),ks.matrixWorld=Pf,ks.raycast(t,Fr);for(let o=0,a=Fr.length;o<a;o++){let c=Fr[o];c.instanceId=r,c.object=this,e.push(c)}Fr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ic(new Float32Array(s*this.count),s,this.count,sl,Sn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var nr=class extends Yn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ho=new O,uo=new O,Uf=new te,Ys=new Ms,Br=new Xn,Ma=new O,Df=new O,Pc=class extends Se{constructor(t=new pe,e=new nr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ho.fromBufferAttribute(e,s-1),uo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ho.distanceTo(uo);t.setAttribute("lineDistance",new kt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Br.copy(i.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,t.ray.intersectsSphere(Br)===!1)return;Uf.copy(s).invert(),Ys.copy(t.ray).applyMatrix4(Uf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let d=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let _=d,m=x-1;_<m;_+=l){let p=f.getX(_),b=f.getX(_+1),v=zr(this,t,Ys,c,p,b);v&&e.push(v)}if(this.isLineLoop){let _=f.getX(x-1),m=f.getX(d),p=zr(this,t,Ys,c,_,m);p&&e.push(p)}}else{let d=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let _=d,m=x-1;_<m;_+=l){let p=zr(this,t,Ys,c,_,_+1);p&&e.push(p)}if(this.isLineLoop){let _=zr(this,t,Ys,c,x-1,d);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zr(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(ho.fromBufferAttribute(o,s),uo.fromBufferAttribute(o,r),e.distanceSqToSegment(ho,uo,Ma,Df)>i)return;Ma.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ma);if(!(c<t.near||c>t.far))return{distance:c,point:Df.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Nf=new O,Of=new O,po=class extends Pc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Nf.fromBufferAttribute(e,s),Of.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Nf.distanceTo(Of);t.setAttribute("lineDistance",new kt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ir=class extends Yn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ff=new te,Lc=new Ms,Vr=new Xn,Hr=new O,mo=class extends Se{constructor(t=new pe,e=new ir){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vr.copy(i.boundingSphere),Vr.applyMatrix4(s),Vr.radius+=r,t.ray.intersectsSphere(Vr)===!1)return;Ff.copy(s).invert(),Lc.copy(t.ray).applyMatrix4(Ff);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=u,_=d;x<_;x++){let m=l.getX(x);Hr.fromBufferAttribute(h,m),Bf(Hr,m,c,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=u,_=d;x<_;x++)Hr.fromBufferAttribute(h,x),Bf(Hr,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bf(n,t,e,i,s,r,o){let a=Lc.distanceSqToPoint(n);if(a<e){let c=new O;Lc.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var go=class extends Ye{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},an=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let f=i[s],u=i[s+1]-f,d=(o-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ot:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new O,s=[],r=[],o=[],a=new O,c=new te;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=l&&(l=f,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Le(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Le(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},sr=class extends an{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*f-d*h+this.aX,l=u*h+d*f+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Uc=class extends sr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ll(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,h){let u=(o-r)/l-(a-r)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+h)+(c-a)/h;u*=f,d*=f,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Gr=new O,Sa=new ll,wa=new ll,Ta=new ll,rr=class extends an{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new O){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=s[(a-1)%r]:(Gr.subVectors(s[0],s[1]).add(s[0]),l=Gr);let h=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(Gr.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Gr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d);_<1e-4&&(_=1),x<1e-4&&(x=_),m<1e-4&&(m=_),Sa.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,x,_,m),wa.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,x,_,m),Ta.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,x,_,m)}else this.curveType==="catmullrom"&&(Sa.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),wa.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),Ta.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return i.set(Sa.calc(c),wa.calc(c),Ta.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function U1(n,t){let e=1-n;return e*e*t}function D1(n,t){return 2*(1-n)*n*t}function N1(n,t){return n*n*t}function qs(n,t,e,i){return U1(n,t)+D1(n,e)+N1(n,i)}function O1(n,t){let e=1-n;return e*e*e*t}function F1(n,t){let e=1-n;return 3*e*e*n*t}function B1(n,t){return 3*(1-n)*n*n*t}function z1(n,t){return n*n*n*t}function Ks(n,t,e,i,s){return O1(n,t)+F1(n,e)+B1(n,i)+z1(n,s)}var xo=class extends an{constructor(t=new ot,e=new ot,i=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ks(t,s.x,r.x,o.x,a.x),Ks(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dc=class extends an{constructor(t=new O,e=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ks(t,s.x,r.x,o.x,a.x),Ks(t,s.y,r.y,o.y,a.y),Ks(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_o=class extends an{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nc=class extends an{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bo=class extends an{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(qs(t,s.x,r.x,o.x),qs(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends an{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(qs(t,s.x,r.x,o.x),qs(t,s.y,r.y,o.y),qs(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends an{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],f=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(zf(a,c.x,l.x,f.x,h.x),zf(a,c.y,l.y,f.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},Mo=Object.freeze({__proto__:null,ArcCurve:Uc,CatmullRomCurve3:rr,CubicBezierCurve:xo,CubicBezierCurve3:Dc,EllipseCurve:sr,LineCurve:_o,LineCurve3:Nc,QuadraticBezierCurve:bo,QuadraticBezierCurve3:yo,SplineCurve:vo}),Oc=class extends an{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mo[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Mo[s.type]().fromJSON(s))}return this}},Ts=class extends Oc{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new _o(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new bo(this.currentPoint.clone(),new ot(t,e),new ot(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new xo(this.currentPoint.clone(),new ot(t,e),new ot(i,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new vo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+l,e+f,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new sr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},So=class n extends pe{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Le(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],f=1/e,h=new O,u=new ot,d=new O,x=new O,_=new O,m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(x)}for(let b=0;b<=e;b++){let v=i+b*f*s,y=Math.sin(v),L=Math.cos(v);for(let R=0;R<=t.length-1;R++){h.x=t[R].x*y,h.y=t[R].y,h.z=t[R].x*L,o.push(h.x,h.y,h.z),u.x=b/e,u.y=R/(t.length-1),a.push(u.x,u.y);let I=c[3*R+0]*y,D=c[3*R+1],T=c[3*R+0]*L;l.push(I,D,T)}}for(let b=0;b<e;b++)for(let v=0;v<t.length-1;v++){let y=v+b*t.length,L=y,R=y+t.length,I=y+t.length+1,D=y+1;r.push(L,R,D),r.push(I,D,R)}this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("uv",new kt(a,2)),this.setAttribute("normal",new kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ni=class n extends pe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new O,f=new ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let d=i+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[u]/t+1)/2,f.y=(o[u+1]/t+1)/2,c.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},be=class n extends pe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],x=0,_=[],m=i/2,p=0;b(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(f),this.setAttribute("position",new kt(h,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(d,2));function b(){let y=new O,L=new O,R=0,I=(e-t)/i;for(let D=0;D<=r;D++){let T=[],S=D/r,N=S*(e-t)+t;for(let G=0;G<=s;G++){let V=G/s,W=V*c+a,Q=Math.sin(W),k=Math.cos(W);L.x=N*Q,L.y=-S*i+m,L.z=N*k,h.push(L.x,L.y,L.z),y.set(Q,I,k).normalize(),u.push(y.x,y.y,y.z),d.push(V,1-S),T.push(x++)}_.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){let S=_[T][D],N=_[T+1][D],G=_[T+1][D+1],V=_[T][D+1];(t>0||T!==0)&&(f.push(S,N,V),R+=3),(e>0||T!==r-1)&&(f.push(N,G,V),R+=3)}l.addGroup(p,R,0),p+=R}function v(y){let L=x,R=new ot,I=new O,D=0,T=y===!0?t:e,S=y===!0?1:-1;for(let G=1;G<=s;G++)h.push(0,m*S,0),u.push(0,S,0),d.push(.5,.5),x++;let N=x;for(let G=0;G<=s;G++){let W=G/s*c+a,Q=Math.cos(W),k=Math.sin(W);I.x=T*k,I.y=m*S,I.z=T*Q,h.push(I.x,I.y,I.z),u.push(0,S,0),R.x=Q*.5+.5,R.y=k*.5*S+.5,d.push(R.x,R.y),x++}for(let G=0;G<s;G++){let V=L+G,W=N+G;y===!0?f.push(W,W+1,V):f.push(W+1,W,V),D+=3}l.addGroup(p,D,y===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cn=class n extends be{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fc=class n extends pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),f(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let v=new O,y=new O,L=new O;for(let R=0;R<e.length;R+=3)d(e[R+0],v),d(e[R+1],y),d(e[R+2],L),c(v,y,L,b)}function c(b,v,y,L){let R=L+1,I=[];for(let D=0;D<=R;D++){I[D]=[];let T=b.clone().lerp(y,D/R),S=v.clone().lerp(y,D/R),N=R-D;for(let G=0;G<=N;G++)G===0&&D===R?I[D][G]=T:I[D][G]=T.clone().lerp(S,G/N)}for(let D=0;D<R;D++)for(let T=0;T<2*(R-D)-1;T++){let S=Math.floor(T/2);T%2===0?(u(I[D][S+1]),u(I[D+1][S]),u(I[D][S])):(u(I[D][S+1]),u(I[D+1][S+1]),u(I[D+1][S]))}}function l(b){let v=new O;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(b),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function f(){let b=new O;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let y=m(b)/2/Math.PI+.5,L=p(b)/Math.PI+.5;o.push(y,1-L)}x(),h()}function h(){for(let b=0;b<o.length;b+=6){let v=o[b+0],y=o[b+2],L=o[b+4],R=Math.max(v,y,L),I=Math.min(v,y,L);R>.9&&I<.1&&(v<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),L<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function d(b,v){let y=b*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function x(){let b=new O,v=new O,y=new O,L=new O,R=new ot,I=new ot,D=new ot;for(let T=0,S=0;T<r.length;T+=9,S+=6){b.set(r[T+0],r[T+1],r[T+2]),v.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),R.set(o[S+0],o[S+1]),I.set(o[S+2],o[S+3]),D.set(o[S+4],o[S+5]),L.copy(b).add(v).add(y).divideScalar(3);let N=m(L);_(R,S+0,b,N),_(I,S+2,v,N),_(D,S+4,y,N)}}function _(b,v,y,L){L<0&&b.x===1&&(o[v]=b.x-1),y.x===0&&y.z===0&&(o[v]=L/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Zn=class extends Ts{constructor(t){super(t),this.uuid=Is(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ts().fromJSON(s))}return this}},V1={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=mh(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,f,h,u,d;if(i&&(r=X1(n,t,r,e)),n.length>80*e){a=l=n[0],c=f=n[1];for(let x=e;x<s;x+=e)h=n[x],u=n[x+1],h<a&&(a=h),u<c&&(c=u),h>l&&(l=h),u>f&&(f=u);d=Math.max(l-a,f-c),d=d!==0?32767/d:0}return or(r,o,e,a,c,d,0),o}};function mh(n,t,e,i,s){let r,o;if(s===ng(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Vf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Vf(r,n[r],n[r+1],o);return o&&Do(o,o.next)&&(cr(o),o=o.next),o}function Oi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Do(e,e.next)||ye(e.prev,e,e.next)===0)){if(cr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function or(n,t,e,i,s,r,o){if(!n)return;!o&&r&&q1(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?G1(n,i,s,r):H1(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),cr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=W1(Oi(n),t,e),or(n,t,e,i,s,r,2)):o===2&&k1(n,t,e,i,s,r):or(Oi(n),t,e,i,s,r,1);break}}}function H1(n){let t=n.prev,e=n,i=n.next;if(ye(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,f=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,x=i.next;for(;x!==t;){if(x.x>=f&&x.x<=u&&x.y>=h&&x.y<=d&&us(s,a,r,c,o,l,x.x,x.y)&&ye(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function G1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ye(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,f=s.y,h=r.y,u=o.y,d=a<c?a<l?a:l:c<l?c:l,x=f<h?f<u?f:u:h<u?h:u,_=a>c?a>l?a:l:c>l?c:l,m=f>h?f>u?f:u:h>u?h:u,p=Bc(d,x,t,e,i),b=Bc(_,m,t,e,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=p&&y&&y.z<=b;){if(v.x>=d&&v.x<=_&&v.y>=x&&v.y<=m&&v!==s&&v!==o&&us(a,f,c,h,l,u,v.x,v.y)&&ye(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=_&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&us(a,f,c,h,l,u,y.x,y.y)&&ye(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=_&&v.y>=x&&v.y<=m&&v!==s&&v!==o&&us(a,f,c,h,l,u,v.x,v.y)&&ye(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=_&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&us(a,f,c,h,l,u,y.x,y.y)&&ye(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function W1(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Do(s,r)&&gh(s,i,i.next,r)&&ar(s,r)&&ar(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),cr(i),cr(i.next),i=n=r),i=i.next}while(i!==n);return Oi(i)}function k1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Q1(o,a)){let c=xh(o,a);o=Oi(o,o.next),c=Oi(c,c.next),or(o,t,e,i,s,r,0),or(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function X1(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=mh(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(j1(l));for(s.sort(Y1),r=0;r<s.length;r++)e=Z1(s[r],e);return e}function Y1(n,t){return n.x-t.x}function Z1(n,t){let e=J1(n,t);if(!e)return t;let i=xh(e,n);return Oi(i,i.next),Oi(e,e.next)}function J1(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,f=1/0,h;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&us(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),ar(e,n)&&(h<f||h===f&&(e.x>s.x||e.x===s.x&&$1(s,e)))&&(s=e,f=h)),e=e.next;while(e!==a);return s}function $1(n,t){return ye(n.prev,n,t.prev)<0&&ye(t.next,n,n.next)<0}function q1(n,t,e,i){let s=n;do s.z===0&&(s.z=Bc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,K1(s)}function K1(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Bc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function j1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function us(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Q1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!tg(n,t)&&(ar(n,t)&&ar(t,n)&&eg(n,t)&&(ye(n.prev,n,t.prev)||ye(n,t.prev,t))||Do(n,t)&&ye(n.prev,n,n.next)>0&&ye(t.prev,t,t.next)>0)}function ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Do(n,t){return n.x===t.x&&n.y===t.y}function gh(n,t,e,i){let s=kr(ye(n,t,e)),r=kr(ye(n,t,i)),o=kr(ye(e,i,n)),a=kr(ye(e,i,t));return!!(s!==r&&o!==a||s===0&&Wr(n,e,t)||r===0&&Wr(n,i,t)||o===0&&Wr(e,n,i)||a===0&&Wr(e,t,i))}function Wr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function kr(n){return n>0?1:n<0?-1:0}function tg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&gh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ar(n,t){return ye(n.prev,n,n.next)<0?ye(n,t,n.next)>=0&&ye(n,n.prev,t)>=0:ye(n,t,n.prev)<0||ye(n,n.next,t)<0}function eg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function xh(n,t){let e=new zc(n.i,n.x,n.y),i=new zc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Vf(n,t,e,i){let s=new zc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function cr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ng(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var fi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Hf(t),Gf(i,t);let o=t.length;e.forEach(Hf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Gf(i,e[c]);let a=V1.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Hf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Gf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Es=class n extends pe{constructor(t=new Zn([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new kt(s,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:ig,v,y=!1,L,R,I,D;p&&(v=p.getSpacedPoints(f),y=!0,u=!1,L=p.computeFrenetFrames(f,!1),R=new O,I=new O,D=new O),u||(m=0,d=0,x=0,_=0);let T=a.extractPoints(l),S=T.shape,N=T.holes;if(!fi.isClockWise(S)){S=S.reverse();for(let nt=0,ft=N.length;nt<ft;nt++){let U=N[nt];fi.isClockWise(U)&&(N[nt]=U.reverse())}}let V=fi.triangulateShape(S,N),W=S;for(let nt=0,ft=N.length;nt<ft;nt++){let U=N[nt];S=S.concat(U)}function Q(nt,ft,U){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ft,U)}let k=S.length,st=V.length;function Z(nt,ft,U){let Pt,rt,St,dt=nt.x-ft.x,zt=nt.y-ft.y,Et=U.x-nt.x,A=U.y-nt.y,w=dt*dt+zt*zt,z=dt*A-zt*Et;if(Math.abs(z)>Number.EPSILON){let j=Math.sqrt(w),K=Math.sqrt(Et*Et+A*A),J=ft.x-zt/j,pt=ft.y+dt/j,ut=U.x-A/K,xt=U.y+Et/K,Lt=((ut-J)*A-(xt-pt)*Et)/(dt*A-zt*Et);Pt=J+dt*Lt-nt.x,rt=pt+zt*Lt-nt.y;let it=Pt*Pt+rt*rt;if(it<=2)return new ot(Pt,rt);St=Math.sqrt(it/2)}else{let j=!1;dt>Number.EPSILON?Et>Number.EPSILON&&(j=!0):dt<-Number.EPSILON?Et<-Number.EPSILON&&(j=!0):Math.sign(zt)===Math.sign(A)&&(j=!0),j?(Pt=-zt,rt=dt,St=Math.sqrt(w)):(Pt=dt,rt=zt,St=Math.sqrt(w/2))}return new ot(Pt/St,rt/St)}let mt=[];for(let nt=0,ft=W.length,U=ft-1,Pt=nt+1;nt<ft;nt++,U++,Pt++)U===ft&&(U=0),Pt===ft&&(Pt=0),mt[nt]=Z(W[nt],W[U],W[Pt]);let lt=[],At,Ot=mt.concat();for(let nt=0,ft=N.length;nt<ft;nt++){let U=N[nt];At=[];for(let Pt=0,rt=U.length,St=rt-1,dt=Pt+1;Pt<rt;Pt++,St++,dt++)St===rt&&(St=0),dt===rt&&(dt=0),At[Pt]=Z(U[Pt],U[St],U[dt]);lt.push(At),Ot=Ot.concat(At)}for(let nt=0;nt<m;nt++){let ft=nt/m,U=d*Math.cos(ft*Math.PI/2),Pt=x*Math.sin(ft*Math.PI/2)+_;for(let rt=0,St=W.length;rt<St;rt++){let dt=Q(W[rt],mt[rt],Pt);at(dt.x,dt.y,-U)}for(let rt=0,St=N.length;rt<St;rt++){let dt=N[rt];At=lt[rt];for(let zt=0,Et=dt.length;zt<Et;zt++){let A=Q(dt[zt],At[zt],Pt);at(A.x,A.y,-U)}}}let jt=x+_;for(let nt=0;nt<k;nt++){let ft=u?Q(S[nt],Ot[nt],jt):S[nt];y?(I.copy(L.normals[0]).multiplyScalar(ft.x),R.copy(L.binormals[0]).multiplyScalar(ft.y),D.copy(v[0]).add(I).add(R),at(D.x,D.y,D.z)):at(ft.x,ft.y,0)}for(let nt=1;nt<=f;nt++)for(let ft=0;ft<k;ft++){let U=u?Q(S[ft],Ot[ft],jt):S[ft];y?(I.copy(L.normals[nt]).multiplyScalar(U.x),R.copy(L.binormals[nt]).multiplyScalar(U.y),D.copy(v[nt]).add(I).add(R),at(D.x,D.y,D.z)):at(U.x,U.y,h/f*nt)}for(let nt=m-1;nt>=0;nt--){let ft=nt/m,U=d*Math.cos(ft*Math.PI/2),Pt=x*Math.sin(ft*Math.PI/2)+_;for(let rt=0,St=W.length;rt<St;rt++){let dt=Q(W[rt],mt[rt],Pt);at(dt.x,dt.y,h+U)}for(let rt=0,St=N.length;rt<St;rt++){let dt=N[rt];At=lt[rt];for(let zt=0,Et=dt.length;zt<Et;zt++){let A=Q(dt[zt],At[zt],Pt);y?at(A.x,A.y+v[f-1].y,v[f-1].x+U):at(A.x,A.y,h+U)}}}q(),ct();function q(){let nt=s.length/3;if(u){let ft=0,U=k*ft;for(let Pt=0;Pt<st;Pt++){let rt=V[Pt];It(rt[2]+U,rt[1]+U,rt[0]+U)}ft=f+m*2,U=k*ft;for(let Pt=0;Pt<st;Pt++){let rt=V[Pt];It(rt[0]+U,rt[1]+U,rt[2]+U)}}else{for(let ft=0;ft<st;ft++){let U=V[ft];It(U[2],U[1],U[0])}for(let ft=0;ft<st;ft++){let U=V[ft];It(U[0]+k*f,U[1]+k*f,U[2]+k*f)}}i.addGroup(nt,s.length/3-nt,0)}function ct(){let nt=s.length/3,ft=0;Ct(W,ft),ft+=W.length;for(let U=0,Pt=N.length;U<Pt;U++){let rt=N[U];Ct(rt,ft),ft+=rt.length}i.addGroup(nt,s.length/3-nt,1)}function Ct(nt,ft){let U=nt.length;for(;--U>=0;){let Pt=U,rt=U-1;rt<0&&(rt=nt.length-1);for(let St=0,dt=f+m*2;St<dt;St++){let zt=k*St,Et=k*(St+1),A=ft+Pt+zt,w=ft+rt+zt,z=ft+rt+Et,j=ft+Pt+Et;Ht(A,w,z,j)}}}function at(nt,ft,U){c.push(nt),c.push(ft),c.push(U)}function It(nt,ft,U){Bt(nt),Bt(ft),Bt(U);let Pt=s.length/3,rt=b.generateTopUV(i,s,Pt-3,Pt-2,Pt-1);Qt(rt[0]),Qt(rt[1]),Qt(rt[2])}function Ht(nt,ft,U,Pt){Bt(nt),Bt(ft),Bt(Pt),Bt(ft),Bt(U),Bt(Pt);let rt=s.length/3,St=b.generateSideWallUV(i,s,rt-6,rt-3,rt-2,rt-1);Qt(St[0]),Qt(St[1]),Qt(St[3]),Qt(St[1]),Qt(St[2]),Qt(St[3])}function Bt(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function Qt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return sg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Mo[s.type]().fromJSON(s)),new n(i,t.options)}},ig={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],f=t[s*3+1];return[new ot(r,o),new ot(a,c),new ot(l,f)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],f=t[i*3+1],h=t[i*3+2],u=t[s*3],d=t[s*3+1],x=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-h),new ot(u,1-x),new ot(_,1-p)]:[new ot(a,1-c),new ot(f,1-h),new ot(d,1-x),new ot(m,1-p)]}};function sg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Jn=class n extends Fc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var wo=class n extends pe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],f=[],h=t,u=(e-t)/s,d=new O,x=new ot;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,f.push(x.x,x.y)}h+=u}for(let _=0;_<s;_++){let m=_*(i+1);for(let p=0;p<i;p++){let b=p+m,v=b,y=b+i+1,L=b+i+2,R=b+1;a.push(v,y,R),a.push(y,L,R)}}this.setIndex(a),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},As=class n extends pe{constructor(t=new Zn([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let f=0;f<t.length;f++)l(t[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new kt(s,3)),this.setAttribute("normal",new kt(r,3)),this.setAttribute("uv",new kt(o,2));function l(f){let h=s.length/3,u=f.extractPoints(e),d=u.shape,x=u.holes;fi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=x.length;m<p;m++){let b=x[m];fi.isClockWise(b)===!0&&(x[m]=b.reverse())}let _=fi.triangulateShape(d,x);for(let m=0,p=x.length;m<p;m++){let b=x[m];d=d.concat(b)}for(let m=0,p=d.length;m<p;m++){let b=d[m];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,p=_.length;m<p;m++){let b=_[m],v=b[0]+h,y=b[1]+h,L=b[2]+h;i.push(v,y,L),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return rg(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function rg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Fi=class n extends pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,f=[],h=new O,u=new O,d=[],x=[],_=[],m=[];for(let p=0;p<=i;p++){let b=[],v=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&c===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){let R=L/e;h.x=-t*Math.cos(s+R*r)*Math.sin(o+v*a),h.y=t*Math.cos(o+v*a),h.z=t*Math.sin(s+R*r)*Math.sin(o+v*a),x.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),m.push(R+y,1-v),b.push(l++)}f.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){let v=f[p][b+1],y=f[p][b],L=f[p+1][b],R=f[p+1][b+1];(p!==0||o>0)&&d.push(v,y,R),(p!==i-1||c<Math.PI)&&d.push(y,L,R)}this.setIndex(d),this.setAttribute("position",new kt(x,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ze=class n extends pe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],f=new O,h=new O,u=new O;for(let d=0;d<=i;d++)for(let x=0;x<=s;x++){let _=x/s*r,m=d/i*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),u.subVectors(h,f).normalize(),c.push(u.x,u.y,u.z),l.push(x/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=s;x++){let _=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,b=(s+1)*d+x;o.push(_,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var To=class n extends pe{constructor(t=new yo(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new ot,f=new O,h=[],u=[],d=[],x=[];_(),this.setIndex(x),this.setAttribute("position",new kt(h,3)),this.setAttribute("normal",new kt(u,3)),this.setAttribute("uv",new kt(d,2));function _(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),b(),p()}function m(v){f=t.getPointAt(v/e,f);let y=o.normals[v],L=o.binormals[v];for(let R=0;R<=s;R++){let I=R/s*Math.PI*2,D=Math.sin(I),T=-Math.cos(I);c.x=T*y.x+D*L.x,c.y=T*y.y+D*L.y,c.z=T*y.z+D*L.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=f.x+i*c.x,a.y=f.y+i*c.y,a.z=f.z+i*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let L=(s+1)*(v-1)+(y-1),R=(s+1)*v+(y-1),I=(s+1)*v+y,D=(s+1)*(v-1)+y;x.push(L,R,D),x.push(R,I,D)}}function b(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)l.x=v/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Mo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Je=class extends Yn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Xr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function og(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Cs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vc=class extends Cs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nl:r=t,a=2*e-i;break;case Ol:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Nl:o=t,c=2*i-e;break;case Ol:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(i-e)/(s-e),_=x*x,m=_*x,p=-u*m+2*u*_-u*x,b=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*x+1,v=(-1-d)*m+(1.5+d)*_+.5*x,y=d*m-d*_;for(let L=0;L!==a;++L)r[L]=p*o[f+L]+b*o[l+L]+v*o[c+L]+y*o[h+L];return r}},Hc=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(i-e)/(s-e),h=1-f;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*f;return r}},Gc=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_n=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xr(e,this.TimeBufferType),this.values=Xr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xr(t.times,Array),values:Xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case uc:e=this.InterpolantFactoryMethodLinear;break;case Zo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return uc;case this.InterpolantFactoryMethodSmooth:return Zo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&og(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Zo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,u=h-i,d=h+i;for(let x=0;x!==i;++x){let _=e[h+x];if(_!==e[u+x]||_!==e[d+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=uc;var Bi=class extends _n{constructor(t,e,i){super(t,e,i)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=jr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends _n{};Wc.prototype.ValueTypeName="color";var kc=class extends _n{};kc.prototype.ValueTypeName="number";var Xc=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)di.slerpFlat(r,0,o,l-a,o,l,c);return r}},Eo=class extends _n{InterpolantFactoryMethodLinear(t){return new Xc(this.times,this.values,this.getValueSize(),t)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends _n{constructor(t,e,i){super(t,e,i)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=jr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends _n{};Yc.prototype.ValueTypeName="vector";var Zc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],x=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return x}return null}}},ag=new Zc,Jc=class{constructor(t){this.manager=t!==void 0?t:ag,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ao=class extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Co=class extends Ao{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ea=new te,Wf=new O,kf=new O,$c=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tr,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wf),kf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kf),e.updateMatrixWorld(),Ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ea),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ea)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var qc=class extends $c{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ro=class extends Ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new qc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var fl="\\[\\]\\.:\\/",cg=new RegExp("["+fl+"]","g"),hl="[^"+fl+"]",lg="[^"+fl.replace("\\.","")+"]",fg=/((?:WC+[\/:])*)/.source.replace("WC",hl),hg=/(WCOD+)?/.source.replace("WCOD",lg),ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hl),dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hl),pg=new RegExp("^"+fg+hg+ug+dg+"$"),mg=["material","materials","bones","map"],Kc=class{constructor(t,e,i){let s=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cg,"")}static parseTrackName(t){let e=pg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);mg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Kc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xx=new Float32Array(1);var Xf=new te,Io=class{constructor(t,e,i=0,s=1/0){this.ray=new Ms(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xf),this}intersectObject(t,e=!0,i=[]){return jc(t,this,i,e),i.sort(Yf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)jc(t[s],this,i,e);return i.sort(Yf),i}};function Yf(n,t){return n.distance-t.distance}function jc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)jc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function $n(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new pe,l=0;for(let f=0;f<n.length;++f){let h=n[f],u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,f),l+=d}}if(e){let f=0,h=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let x=0;x<d.count;++x)h.push(d.getX(x)+f);f+=n[u].attributes.position.count}c.setIndex(h)}for(let f in r){let h=bh(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,h)}for(let f in o){let h=o[f][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let u=0;u<h;++u){let d=[];for(let _=0;_<o[f].length;++_)d.push(o[f][_][u]);let x=bh(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(x)}}return c}function bh(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let f=n[l];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let o=new t(r),a=new Ce(o,e,i),c=0;for(let l=0;l<n.length;++l){let f=n[l];if(f.isInterleavedBufferAttribute){let h=c/e;for(let u=0,d=f.count;u<d;u++)for(let x=0;x<e;x++){let _=f.getComponent(u,x);a.setComponent(u+h,x,_)}}else o.set(f.array,c);c+=f.count*e}return s!==void 0&&(a.gpuType=s),a}function yh(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},l={},f=[],h=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let b=0,v=a.length;b<v;b++){let y=a[b],L=n.attributes[y];c[y]=new L.constructor(new L.array.constructor(L.count*L.itemSize),L.itemSize,L.normalized);let R=n.morphAttributes[y];R&&(l[y]||(l[y]=[]),R.forEach((I,D)=>{let T=new I.array.constructor(I.count*I.itemSize);l[y][D]=new I.constructor(T,I.itemSize,I.normalized)}))}let d=t*.5,x=Math.log10(1/t),_=Math.pow(10,x),m=d*_;for(let b=0;b<r;b++){let v=i?i.getX(b):b,y="";for(let L=0,R=a.length;L<R;L++){let I=a[L],D=n.getAttribute(I),T=D.itemSize;for(let S=0;S<T;S++)y+=`${~~(D[h[S]](v)*_+m)},`}if(y in e)f.push(e[y]);else{for(let L=0,R=a.length;L<R;L++){let I=a[L],D=n.getAttribute(I),T=n.morphAttributes[I],S=D.itemSize,N=c[I],G=l[I];for(let V=0;V<S;V++){let W=h[V],Q=u[V];if(N[Q](o,D[W](v)),T)for(let k=0,st=T.length;k<st;k++)G[k][Q](o,T[k][W](v))}}e[y]=o,f.push(o),o++}}let p=n.clone();for(let b in n.attributes){let v=c[b];if(p.setAttribute(b,new v.constructor(v.array.slice(0,o*v.itemSize),v.itemSize,v.normalized)),b in l)for(let y=0;y<l[b].length;y++){let L=l[b][y];p.morphAttributes[b][y]=new L.constructor(L.array.slice(0,o*L.itemSize),L.itemSize,L.normalized)}}return p.setIndex(f),p}var Bo=11,Kt=()=>(Bo=Bo*16807%2147483647)/2147483647,fe=n=>n[Math.floor(Kt()*n.length)],H=Math.PI,En={body:new Je({name:"body",vertexColors:!0,roughness:.82}),glass:new Je({name:"glass",color:"#6fa3b8",roughness:.18,metalness:.15}),lit:new Je({name:"lit",color:"#000",emissive:"#ffc873",emissiveIntensity:1,roughness:1}),lamps:new Je({name:"lamps",color:"#fff3d6",emissive:"#ffd88a",emissiveIntensity:0,roughness:.5})},_l={value:0},Rh={value:0};En.body.onBeforeCompile=n=>{n.uniforms.night=_l,n.uniforms.snow=Rh,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance += vColor.rgb * vec3(1., .8, .55) * (1. - vColor.a) * night;`)};var bl=new Set;var Ih=n=>{Rh.value=n},Ph=n=>{_l.value=n,En.lamps.emissiveIntensity=n*1.2,bl.forEach(t=>t.emissiveIntensity=.3+n*.5)},ml='"Lilita One", Impact, sans-serif',Lh=n=>{ml=n};function gl(n,t,e,i,s,r){if(typeof Path2D>"u")return;n.save(),n.translate(e,i),n.scale(s,s);let o=new Path2D(t.d);t.line?(n.strokeStyle=r,n.lineWidth=1.2,n.lineCap="round",n.stroke(o)):(n.fillStyle=r,n.fill(o)),n.restore()}function Uh(n,t,e){let i=document.createElement("canvas"),s=t>n;i.width=s?Math.max(48,Math.round(512*n/t)):512,i.height=s?512:Math.max(48,Math.round(512*t/n)),e(i.getContext("2d"),i.width,i.height);let r=new go(i);r.colorSpace=ke,r.anisotropy=4;let o=new Je({name:"sign",map:r,emissiveMap:r,emissive:"#ffffff",emissiveIntensity:.3+_l.value*.5,roughness:.6});return bl.add(o),o}var Dh=({text:n,w:t,h:e,bg:i,fg:s,logo:r})=>Uh(t,e,(o,a,c)=>{let l=Math.min(a,c)*.05;if(o.fillStyle=i,o.fillRect(0,0,a,c),o.strokeStyle=s,o.lineWidth=l*.7,o.strokeRect(l,l,a-l*2,c-l*2),o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",e>t*1.6){let x=r?a*1.02:l*3;r&&gl(o,r,a/2,a*.56,a*.062,s);let _=n.length,m=Math.min((c-x-l*3)/_,a*1.1),p=x+(c-x-l*3-m*_)/2;o.font=`800 ${Math.min(m*.98,a*.72)}px ${ml}`,[...n].forEach((b,v)=>o.fillText(b,a/2,p+m*(v+.54)));return}let f=r&&t>e*3?c*.95:0;f&&gl(o,r,c*.58,c/2,c*.062,s);let h=c*.62,u=()=>o.font=`800 ${h}px ${ml}`,d=a-f-l*5;for(u();o.measureText(n).width>d&&h>8;)h*=.94,u();o.fillText(n,f+(a-f)/2,c*.54)}),Ue=class{constructor(){this.m=new te,this.b=[],this.l=[],this.w=[],this.s=[],this.r=[]}at(t,e,i,s,r){let o=this.m;return this.m=o.clone().multiply(new te().makeRotationY(s).setPosition(t,e,i)),r(this),this.m=o,this}raw(t,e,i=1){t.index&&(t=t.toNonIndexed()),t.deleteAttribute("uv"),t.computeBoundingBox();let s=new Xt(e),r=t.attributes.position,o=t.boundingBox.min.y,a=t.boundingBox.max.y-o||1,c=new Uint8Array(r.count*4);for(let l=0;l<r.count;l++){let f=i+(1-i)*(r.getY(l)-o)/a;c.set([s.r*f*255,s.g*f*255,s.b*f*255,255],l*4)}return t.setAttribute("color",new Ce(c,4,!0)),t.applyMatrix4(this.m),this.b.push(t),this}add(t,e,i,s,r,o){return t.translate(e,i,s),this.raw(t,r,o)}box(t,e,i,s,r,o,a){return this.add(new Ve(t,e,i),s,r+e/2,o,a,e>2?.8:1)}cyl(t,e,i,s,r,o,a,c=12){return this.add(new be(t,e,i,c),s,r+i/2,o,a,i>2?.85:1)}ball(t,e,i,s,r,o=1){return this.add(new Jn(t,o),e,i,s,r,.72)}dome(t,e,i,s,r){return this.add(new Fi(t,18,8,0,H*2,0,H/2),e,i,s,r,.85)}taper(t,e,i,s,r,o,a,c,l){let f=new Ve(1,i,1),h=f.attributes.position;for(let u=0;u<h.count;u++){let d=h.getY(u)>0;h.setX(u,h.getX(u)*(d?s:t)),h.setZ(u,h.getZ(u)*(d?r:e))}return f.computeVertexNormals(),this.add(f,o,a+i/2,c,l,.88)}slab(t,e,i,s,r,o,a=0){let c=new Zn(t.map(f=>new ot(...f))),l=new Es(c,{depth:e-a*2,bevelEnabled:!!a,bevelSize:a,bevelThickness:a,bevelSegments:1,curveSegments:10});return this.add(l,i,s,r-e/2+a,o)}gable(t,e,i,s,r,o,a){return this.at(s,r,o,0,c=>c.slab([[-t/2,0],[t/2,0],[0,i]],e,0,0,0,a))}lamp(t,e,i,s){let r=new Jn(t,1);return r.deleteAttribute("uv"),r.translate(e,i,s),r.applyMatrix4(this.m),this.l.push(r),this}pane(t,e,i,s,r){let o=new xn(s,r);return o.deleteAttribute("uv"),o.translate(t,e,i),o.applyMatrix4(this.m),this.w.push(o),this}win(t,e,i,s,r,o={}){let a=o.frame??"#f7f3ea",c=.13;return this.box(s+c*2,c,.16,t,e+r,i,a).box(c,r,.16,t-s/2-c/2,e,i,a).box(c,r,.16,t+s/2+c/2,e,i,a).box(s+c*4,.14,.32,t,e-.14,i+.06,a),o.bar!==0&&this.box(.07,r,.1,t,e,i,a),o.awn&&this.slab([[0,0],[.9,-.55],[.9,-.75],[0,-.2]],s+.5,0,0,0,o.awn,0).fixLast(t,e+r+.45,i),this.pane(t,e+r/2,i+.03,s,r)}lite(t,e,i,s,r,o="#f7f3ea"){return this.box(s+.3,r+.3,.1,t,e-.15,i-.02,o).pane(t,e+r/2,i+.06,s,r).box(.08,r,.08,t,e,i+.04,o)}arch(t,e,i,s,r,o="#f7f3ea"){let a=s/2;this.box(s+.4,r,.16,t,e,i-.02,o).add(new be(a+.2,a+.2,.16,16,1,!1,-H/2,H).rotateX(-H/2),t,e+r,i-.02,o).pane(t,e+r/2,i+.08,s,r);let c=new Ni(a,8,0,H);return c.deleteAttribute("uv"),c.translate(t,e+r,i+.08),c.applyMatrix4(this.m),this.w.push(c),this.box(.1,r+a,.1,t,e,i+.06,o).box(s,.1,.1,t,e+r-.05,i+.06,o)}glow(t,e,i,s,r,o){let a=new Ve(t,e,i).toNonIndexed();return a.deleteAttribute("uv"),a.translate(s,r+e/2,o),a.applyMatrix4(this.m),this.l.push(a),this}cone(t,e,i,s,r,o,a=16){return this.add(new cn(t,e,a),i,s+e/2,r,o,.82)}finial(t,e,i,s=1){return this.cyl(.09*s,.16*s,1.1*s,t,e,i,"#e9b949",8).ball(.3*s,t,e+.8*s,i,"#e9b949",1).cone(.12*s,1*s,t,e+1*s,i,"#e9b949",8)}cypress(t,e,i=1,s=0){this.cyl(.14*i,.18*i,.6*i,t,s,e,"#6b4a30",6);let r=new Jn(1,2);return r.scale(.75*i,2.9*i,.75*i),this.add(r,t,s+3.2*i,e,"#2f6e4a",.7)}topiary(t,e,i=1,s=0){return this.box(1*i,.7*i,1*i,t,s,e,"#efe6d3").cyl(.06,.06,.6*i,t,s+.7*i,e,"#6b4a30",6).ball(.62*i,t,s+1.7*i,e,"#3f8a4d",2).ball(.4*i,t,s+2.6*i,e,"#4f9a4a",2)}hedge(t,e,i,s,r=0){return this.box(t,.8,e,i,r,s,"#3f8a4d").box(t-.12,.08,e-.12,i,r+.8,s,"#5fae52")}hip(t,e,i,s,r,o,a,c){return this.taper(t,e,i,t>e?s:.1,t>e?.1:s,r,o,a,c)}flag(t,e,i,s,r=4){return this.cyl(.06,.08,r,t,e,i,"#ffffff",6).box(1.7,.95,.05,t+.9,e+r-1.05,i,s).ball(.13,t,e+r,i,"#e9b949",1)}fixLast(t,e,i){let s=this.b[this.b.length-1],r=this.m.clone().invert();return s.applyMatrix4(r),s.rotateY(-H/2),s.translate(t,e,i),s.applyMatrix4(this.m),this}sides(t,e,i,s="senw"){return[["s",0,e,t],["e",H/2,t,e],["n",H,e,t],["w",-H/2,t,e]].forEach(([r,o,a,c])=>{s.includes(r)&&this.at(0,0,0,o,l=>i(l,a/2,c,r))}),this}grid(t,e,i,s,r,o={}){let a=o.ww??1.3,c=o.wh??1.6,l=o.gap??2.8;return this.sides(t,e,(f,h,u)=>{let d=Math.max(1,Math.floor((u-.8)/l));for(let x=0;x<s;x++)for(let _=0;_<d;_++)f.win((_-(d-1)/2)*l,i+x*r+(o.sill??.95),h+.02,a,c,o)},o.on)}roof(t,e,i,s,r="#8b8f90"){return this.box(t+.5,.35,e+.5,0,i,0,s).box(t,.1,e,0,i+.35,0,r).box(t+.5,.75,.35,0,i+.35,e/2+.08,s).box(t+.5,.75,.35,0,i+.35,-e/2-.08,s).box(.35,.75,e,t/2+.08,i+.35,0,s).box(.35,.75,e,-t/2-.08,i+.35,0,s)}ac(t,e,i){return this.box(1.9,1.1,1.4,t,e,i,"#c9cfd1").cyl(.5,.5,.1,t-.4,e+1.1,i,"#50585d").box(.5,.5,1.42,t+.6,e+.3,i,"#8b9498")}rail(t,e,i,s,r){this.box(t,.1,.1,e,i+1,s,r).box(t,.06,.06,e,i+.5,s,r);let o=Math.max(1,Math.round(t/1.4));for(let a=0;a<=o;a++)this.box(.08,1,.08,e-t/2+a*t/o,i,s,r);return this}door(t,e,i,s){return this.box(1.2,2.3,.14,t,e,i,"#f7f3ea").box(.95,2.15,.2,t,e,i+.02,s).ball(.07,t+.33,e+1.05,i+.16,"#e9b949",0)}store(t,e,i,s,r,o="#ffffff",a=2.3){this.box(t,.5,.3,e,i,s,"#4c4038").pane(e,i+.5+a/2,s+.06,t-.3,a);let c=Math.round(t/1.5);for(let f=0;f<=c;f++)this.box(.12,a,.2,e-t/2+.1+f*(t-.2)/c,i+.5,s,"#f7f3ea");let l=Math.round(t/.7);for(let f=0;f<l;f++)this.slab([[0,0],[1.5,-.7],[1.5,-.95],[0,-.2]],t/l,0,0,0,f%2?r:o).fixLast(e-t/2+(f+.5)*t/l,i+a+1.2,s);return this}tree(t,e,i=1,s=0,r=2){let o=fe(["#4f9a4a","#5fae52","#3f8a4d","#79b34a"]);return this.cyl(.16*i,.27*i,2.2*i,t,s,e,"#7a5636",7).ball(1.45*i,t,s+3*i,e,o,r).ball(1.05*i,t+.85*i,s+3.7*i,e-.2*i,o,r).ball(1*i,t-.7*i,s+3.9*i,e+.3*i,o,r).ball(.8*i,t+.1*i,s+4.7*i,e,o,r)}palm(t,e,i=1,s=0){for(let r=0;r<6;r++)this.cyl((.2-r*.012)*i,(.25-r*.012)*i,i,t+r*r*.025*i,s+r*i,e,r%2?"#b08a62":"#9d7850",8);for(let r=0;r<9;r++){let o=r*.698,a=new pe,c=[],l=5,f=h=>{let u=h/l;return[u*3.3*i,(.75*Math.sin(u*H*.55)-1.6*u*u)*i,.5*i*Math.sin(H*Math.min(1,u*.9+.1))]};for(let h=0;h<l;h++){let[u,d,x]=f(h),[_,m,p]=f(h+1);for(let b of[1,-1]){let v=[u,d+.12,0],y=[_,m+.12,0],L=[_,m-.1,p*b],R=[u,d-.1,x*b];c.push(...(b>0?[v,R,L,v,L,y]:[v,L,R,v,y,L]).flat(),...(b>0?[v,L,R,v,y,L]:[v,R,L,v,L,y]).flat())}}a.setAttribute("position",new kt(c,3)),a.computeVertexNormals(),a.rotateY(o),this.add(a,t+.7*i,s+6*i,e,r%2?"#3f9a56":"#58b566")}return this.ball(.22*i,t+.9*i,s+5.8*i,e+.2*i,"#6d4a2c",1).ball(.22*i,t+.5*i,s+5.8*i,e+.2*i,"#6d4a2c",1)}pine(t,e,i=1,s=0){this.cyl(.18*i,.26*i,1.2*i,t,s,e,"#6b4a30",7);for(let r=0;r<4;r++)this.add(new cn((2.1-r*.42)*i,2.1*i,9),t,s+(2+r*1.25)*i,e,r%2?"#2f7350":"#286546",.7);return this}bush(t,e,i=.6,s=0,r){if(this.ball(i,t,s+i*.7,e,fe(["#4f9a4a","#5fae52","#3f8a4d"]),1),r)for(let o=0;o<5;o++)this.ball(.13,t+i*.8*Math.cos(o*1.3),s+i*(1+.3*Math.sin(o*2)),e+i*.8*Math.sin(o*1.3),r,0);return this}parasol(t,e,i,s=0){this.cyl(.06,.06,2.4,t,s,e,"#f7f3ea",6);for(let r=0;r<8;r++)this.add(new cn(1.5,.7,3,1,!1,r*H/4,H/4),t,s+2.55,e,r%2?"#ffffff":i);return this}table(t,e,i=0,s="#d63d2a"){this.cyl(.6,.6,.08,t,i+.75,e,"#f7f3ea").cyl(.06,.2,.75,t,i,e,"#55606a",6);for(let r of[0,2.1,4.2])this.box(.45,.45,.45,t+Math.cos(r)*1.05,i,e+Math.sin(r)*1.05,s);return this}lounger(t,e,i=0){return this.box(.75,.3,1.3,t,i,e+.3,"#ffffff").slab([[0,0],[.75,.5],[.75,.35],[0,-.12]],.75,0,0,0,"#ffffff").spin(t,i+.3,e-.35)}spin(t,e,i){let s=this.b[this.b.length-1],r=this.m.clone().invert();return s.applyMatrix4(r),s.rotateY(H/2),s.translate(t,e,i),s.applyMatrix4(this.m),this}water(t,e,i,s,r){return this.box(t+1,.35,e+1,i,s,r,"#f3ead6").box(t,.06,e,i,s+.33,r,"#35bcd8").box(t*.8,.02,.08,i,s+.39,r-e*.18,"#8fe0ee").box(t*.55,.02,.08,i+t*.1,s+.39,r+e*.16,"#8fe0ee")}sign(t,e,i,s,r,o,a,c,l){return this.s.push([t,e,i,s,r,this.m.clone().multiply(new te().makeTranslation(o,a,c)),l]),this}room(t,e,i,s,r,o,a=.8){return this.r.push([new te().copy(this.m).invert(),t-s/2,t+s/2,e,e+r,i-o/2,i+o/2,a]),this}brand(t,...e){return this.sign(t,...e),this.s[this.s.length-1].kind="hotel",this}done(t){let e=new O,i=new O,s=.02;for(let[c,l,f,h,u,d,x,_]of this.r)for(let m of this.b){let p=m.attributes.position,b=m.attributes.normal,v=m.attributes.color;for(let y=0;y<p.count;y++)e.fromBufferAttribute(p,y).applyMatrix4(c),!(e.x<l-s||e.x>f+s||e.y<h-s||e.y>u+s||e.z<d-s||e.z>x+s)&&(i.fromBufferAttribute(b,y).transformDirection(c),!(e.x<l+s&&i.x<-.5||e.x>f-s&&i.x>.5||e.z<d+s&&i.z<-.5||e.z>x-s&&i.z>.5)&&v.setW(y,1-_))}let r=new ze;r.name=t;let o=(c,l,f)=>{let h=new Me(l,f);h.name=c,h.castShadow=c!=="lit"&&c!=="glass",h.receiveShadow=c!=="lit",r.add(h)},a=c=>(c.deleteAttribute("uv"),yh(c,.001));if(o("body",a($n(this.b.map(c=>c.index?c.toNonIndexed():c))),En.body),this.w.length){let c=this.w.map(d=>[Kt(),d]).sort((d,x)=>d[0]-x[0]).map(d=>d[1]),l=$n(c);o("glass",l,En.glass);let f=l.clone(),h=f.attributes.position,u=f.attributes.normal;for(let d=0;d<h.count;d++)h.setXYZ(d,h.getX(d)+u.getX(d)*.03,h.getY(d),h.getZ(d)+u.getZ(d)*.03);o("lit",f,En.lit)}this.l.length&&o("lamps",a($n(this.l)),En.lamps);for(let c of this.s){let[l,f,h,u,d,x,_]=c,m=Dh({text:l,w:f,h,bg:u,fg:d}),p=new xn(f,h);if(_){let b=p.clone();b.rotateY(H),b.translate(0,0,-(_+.02)),p.copy($n([p,b]))}p.applyMatrix4(x),o("sign",p,m),r.children[r.children.length-1].userData.sign={text:l,w:f,h,bg:u,fg:d,kind:c.kind||(l.includes(Cn)?"you":"")}}return r}},Cn="YOUR NAME",X="#d63d2a",Nt="#1d8f94",Gi="#fbf0da",Gt="#e9a820",Oe="#24415c",Rn="#79bd58",In="#d8d0c1",ki="#565b62",me=(n,t=In)=>n.box(42,.15,32,0,0,0,t),gg=(n,t,e,i,s="#fff")=>{for(let r=0;r<=t;r++)n.box(.12,.03,4.6,e+r*2.8,.15,i,s)};function vh(n,t){let e=t?Gi:"#b9a88b",i=t?Nt:"#7d6c58",s=t?X:"#6f5b48",r=t?"#1a7d82":"#6d5f50",o=t?"#ffffff":"#cfc4ae";me(n,ki);let a=(l,f)=>{n.box(l,6.4,7,0,.15,0,e).box(l+.02,.5,7.04,0,.15,0,i).slab([[-4.2,0],[6,0],[6,.45],[-3.9,1.7],[-4.2,1.7]],l+1.4,0,0,0,r).fixLast(0,6.55,0);for(let h=1;h<l/1.6;h++)n.slab([[-4.1,1.7],[-3.9,1.7],[6.02,.45],[6.02,.57],[-3.9,1.84],[-4.1,1.84]],.12,0,0,0,t?"#23959b":"#7b6c5b").fixLast(-l/2-.7+h*1.6,6.55,0);n.box(l+1.4,.5,.15,0,6.5,6.05,i).box(l,.25,2.2,0,3.35,4.6,"#d9d2c5"),n.rail(l,0,3.6,5.55,i);for(let h=0;h<=f;h++)n.box(.22,6.4,.22,-l/2+.2+h*(l-.4)/f,.15,5.6,i);for(let h of[.15,3.6])for(let u=0;u<f;u++){let d=-l/2+(u+.5)*l/f;n.door(d-.95,h,3.55,s).win(d+.75,h+.95,3.52,1.4,1.2,{frame:o}).box(1,.45,.4,d+.75,h+.25,3.65,"#c3c8c8").lamp(.11,d-.1,h+2.3,3.72)}for(let h=0;h<f;h++)n.at(-l/2+(h+.5)*l/f,0,0,H,u=>u.win(0,1.4,3.52,.9,.8,{frame:o,bar:0}).win(0,4.8,3.52,.9,.8,{frame:o,bar:0}))};n.at(2,0,-10.5,0,()=>a(31,9)),n.at(-15.5,0,0,H/2,()=>a(26,7));for(let l=0;l<9;l++)n.box(1.6,.22,.4,17.4-.02*l,.2+l*.39,-4.2+l*0-l*.42,"#cfc8ba");n.box(1.7,1.9,.8,-7.3,.15,5.2,t?"#2c5d8f":"#5b6d7c").box(1.3,1,.06,-7.3,.9,5.63,"#dcebf2"),gg(n,7,-5,-2.4);let c=t?X:"#6f665b";if(n.box(.5,9.6,.5,12.6,.15,12.5,c).box(.5,9.6,.5,18.4,.15,12.5,c).box(9.4,3.8,.5,15.5,7.5,12.5,t?Gt:"#8a7c66").box(7,1.6,.4,15.5,5.6,12.5,t?Nt:"#5c5346"),n.brand("STARLITE",8.6,3,t?X:"#8b7d68",t?"#fff3cf":"#ddd2b8",15.5,9.4,12.77,.54).sign(t?"POOL OPEN":"VACANCY",6.4,1.2,t?Nt:"#5c5346","#fff3cf",15.5,6.4,12.72,.44),n.slab([[-1,0],[0,1.6],[1,0],[.4,0],[.4,-1.4],[-.4,-1.4],[-.4,0]].map(([l,f])=>[l,-f]),.4,15.5,13.2,12.5,t?Gt:"#8a7c66"),t){for(let l=0;l<13;l++)n.lamp(.16,11.1+l*.733,11.3,12.8).lamp(.16,11.1+l*.733,7.5,12.8);n.box(14,.12,9.5,4.5,.15,9,"#eaddc2").water(8.5,4.4,4.5,.25,8.4);for(let l of[.8,2.4,6.6,8.2])n.lounger(l,12.5,.27);n.parasol(-.8,11.6,X,.27).parasol(4.5,12.4,Nt,.27).parasol(10.2,6.2,X,.27),n.at(4.5,0,14,0,l=>l.rail(14,0,.15,0,"#ffffff")),n.palm(-4.5,13,1,.1).palm(12,4.5,.85,.1).palm(19.4,6,.95,.1);for(let l=0;l<6;l++)n.bush(-19.3+l*1.5,14.6,.6,.15,fe(["#e4586a","#f0b429","#ffffff"]))}else{for(let l=0;l<9;l++)n.cyl(.6+Kt(),.6+Kt(),.02,Kt()*24-6,.15,1+Kt()*12,"#474c52",9);n.box(3,1.7,1.8,19,.15,0,"#4d6b52").box(3.1,.2,1.9,19,1.85,0,"#3b5440");for(let l=0;l<5;l++)n.ball(.3+Kt()*.3,-18+l*1.7,.4,14.4,"#a3a05c",0);n.box(2,1.4,.1,6.9,.15,9,"#a98560").box(1.4,.5,.8,8.5,.15,9.6,"#a98560")}}function xg(n){me(n,Rn),n.box(8,.06,14,0,.15,9,In).box(42,.06,3,0,.15,14.3,In),n.box(30,13.4,13,0,.15,-3,"#a9573d").box(30.2,.9,13.2,0,.15,-3,"#d9cfbc");for(let e of[3.7,13.1])n.box(30.5,.4,13.5,0,e,-3,"#f3ead6");n.at(0,0,-3,0,e=>e.grid(30,13,4,3,3.05,{gap:3.6,ww:1.4,wh:1.7,on:"enw"}).grid(30,13,.6,1,3,{gap:3.6,ww:1.5,wh:1.8,on:"enw"}));for(let e of[-11.5,-5.8,5.8,11.5]){n.slab([[1.9,.2],[-1.9,.2],[-1.3,-1.3],[1.3,-1.3]],12.6,0,0,0,"#f3ead6");let i=n.b.pop();i.rotateX(-H/2),i.translate(e,6.8,3.5),n.b.push(i),i.applyMatrix4(n.m);for(let s=0;s<4;s++)n.win(e,.9+s*3.15,4.84,1.9,1.9,{awn:s?0:"#2f5d46"}).box(3.9,.18,1.5,e,.3+s*3.15,4.2,"#c9b897")}for(let e=1;e<4;e++)n.win(-1.7,1+e*3.1,3.52,1.1,1.7).win(1.7,1+e*3.1,3.52,1.1,1.7);n.taper(31,14,3.6,25,8,0,13.5,-3,"#4a5861").box(25.4,.3,8.4,0,17.1,-3,"#f3ead6");for(let e of[-11.5,-5.8,0,5.8,11.5])n.box(2,2.2,3,e,13.9,1.6,"#f3ead6").gable(2.6,3.4,1,e,16.1,1.7,"#4a5861").win(e,14.2,3.12,1.1,1.4);for(let e of[-13,13])n.box(1.5,5,1.5,e,14,-5,"#8f4731").box(1.8,.3,1.8,e,19,-5,"#d9cfbc");n.door(-.55,.75,3.6,"#2f5d46").door(.55,.75,3.6,"#2f5d46").box(5,.3,3.4,0,.15,5,"#cfc6b4").box(6,.3,.8,0,.15,7,"#cfc6b4").box(5,.45,3.6,0,3.7,5.2,"#f3ead6");for(let e of[-2.2,2.2])n.cyl(.17,.2,3.3,e,.45,6.6,"#ffffff").lamp(.2,e,3,6.95).bush(e*1.7,7,.7,.15,"#e4586a");n.brand("THE LINDEN",4.6,.9,"#2f5d46","#fff3cf",0,4.65,7.04,.1),n.tree(-17,9,1.1,.15).tree(17,9,1,.15).tree(18,-6,1.2,.15).tree(-18.5,-4,1,.15);for(let e=0;e<5;e++)n.bush(-14+e*1.7,11.5,.55,.15,"#ffffff").bush(7+e*1.7,11.5,.55,.15,"#ffffff")}function _g(n){me(n);let t=26,e=13,i=15,s=3.1,r=5.4;n.box(35,5,20,0,.15,-4,"#e9e4d8"),n.at(0,0,-4,0,o=>o.roof(35,20,5.1,"#c96a35","#a9c08a")),n.at(0,0,-5,0,o=>{o.box(t,i*s,e,-2,r,0,"#dfe3e0").box(4.5,i*s+9,e+1.4,t/2+.2,r,0,"#c96a35").glow(.2,i*s+7,.2,t/2+2.3,r+1,e/2+.8).box(30,.5,15,-1,r+i*s+6.5,0,"#ffffff").glow(29.6,.12,14.6,-1,r+i*s+6.36,0).box(.5,6.6,.5,-15,r+i*s,6.8,"#ffffff");for(let a=0;a<8;a++)for(let c=0;c<3;c++)o.box(2.7,.16,3.4,-12.6+a*3.1,r+i*s+7,-4.4+c*4.2,"#2a4d78");o.box(.5,6.6,.5,-15,r+i*s,-6.8,"#ffffff").box(27,3.4,13.6,-2,r+7*s-.1,0,"#2d4a5c").glow(27.1,.12,13.7,-2,r+7*s-.1,0),o.at(-2,0,0,0,a=>{for(let c=0;c<=i;c++)a.box(t+.5,.3,e+.5,0,r+c*s-.1,0,"#ffffff");for(let c of[e/2,-e/2])for(let l=0;l<=9;l++)a.box(.3,i*s,.5,-t/2+l*t/9,r,c,"#ffffff");a.grid(t,e,r,i,s,{gap:t/9,ww:2.3,wh:2,sill:.6,frame:"#7f8f96",on:"snw"}),a.at(0,0,0,0,c=>c.roof(t,e,r+i*s,"#ffffff")),a.ac(-8,r+i*s+.45,-2).ac(-4.5,r+i*s+.45,-2).box(6,2.6,5,4,r+i*s+.4,-2,"#cdd3d1")}),o.at(t/2+.2,0,0,H/2,a=>{for(let c=0;c<i;c++)a.win(0,r+c*s+.7,2.27,1.6,1.8,{frame:"#f3d9c4"})})});for(let o=0;o<9;o++)o!==4&&n.pane(-15+o*3.75,2.6,6.06,3.2,3.6).box(.3,4.6,.5,-16.9+o*3.75,.15,6.1,"#c96a35");n.pane(0,1.7,6.08,3,2.9).box(.12,2.9,.2,0,.25,6.1,"#ffffff").box(3.6,.3,.4,0,3.15,6.1,"#c96a35"),n.box(12,.5,7.4,0,4.2,9.6,"#ffffff").box(12.2,.2,7.6,0,4.7,9.6,"#c96a35");for(let o of[-5,5])n.cyl(.25,.25,4,o,.15,12.4,"#f7f3ea");for(let o=0;o<5;o++)n.lamp(.14,-4+o*2,4.12,11.5);n.box(5,.05,7,0,.15,9.5,"#7c3a2a"),n.brand("HARBOR LIGHT",14,2.4,"#c96a35","#ffffff",-2,r+i*s+2.6,1.9,.3),n.box(14,2.4,.2,-2,r+i*s+1.4,1.75,"#8f4a22").box(.2,1.4,.2,-7,r+i*s+.3,1.6,"#555").box(.2,1.4,.2,3,r+i*s+.3,1.6,"#555");for(let o of[-18,-13.5,-9,9,13.5,18])n.box(2.4,.6,2.4,o,.15,12.8,"#c9c1b0").tree(o,12.8,.75,.6)}function bg(n){me(n,"#eadfc6");let t=18,e=3,i=30,s=9,r=.165;for(let o=0;o<s;o++){let a=(o-(s-1)/2)*r;n.at(Math.sin(a)*i,.15,-22+Math.cos(a)*i*.55+0,a*.55,c=>{let l=Math.abs(o-4)===4,f=t*e+4.6-(Math.abs(o-4)>2?(Math.abs(o-4)-2)*3:0),h=Math.round((f-4.6)/e),u=5.05;c.box(u,f,8,0,0,-5,"#ffffff").pane(0,2.3,-.94,u-.5,3.4).box(u+.1,.5,9.6,0,4.1,-4.4,Nt);for(let d=0;d<h;d++){let x=4.6+d*e;c.box(u+.06,.24,2,0,x,-.2,"#f1e6cf").box(.14,e,1.7,-u/2+.1,x,-.2,"#ffffff").box(u-.3,.85,.06,0,x+.24,.72,"#8fd0d6").box(u,.1,.12,0,x+1.08,.72,"#ffffff").pane(.2,x+1.45,-.95,3.4,2.1).box(.08,2.1,.06,.2,x+.4,-.93,"#ffffff"),c.at(0,0,-5,H,_=>_.win(0,x+1,4.02,1.6,1.4)),l&&c.at(0,0,-5,Math.sign(a)*H/2,_=>_.win(0,x+.9,u/2+.02,1.6,1.6))}c.glow(u,.12,.12,0,f-.1,1.12).glow(u,.1,.1,0,4.05,.45).box(u+.1,.7,10.4,0,f,-4.1,Nt).box(u-.4,.1,8,0,f+.7,-4.6,"#d8cfbb")})}n.at(0,t*e+5.4,-11,0,o=>o.box(13,3,6,0,0,0,Gi).box(15,.4,8,0,3,0,X).box(16,3.4,.3,0,3.8,2,"#8f2a1d").brand("STARLITE",15.6,3.1,X,"#fff3cf",0,5.5,2.17).pane(0,1.5,3.05,11,2.2)),n.box(9,.4,6,0,4.2,0,X).box(9.2,.15,6.2,0,4.6,0,Gt);for(let o of[-4,4])n.cyl(.2,.2,4.1,o,.15,2.5,"#ffffff");for(let o of[-7.5,7.5])n.box(.3,3,.3,o,t*e+5.4,-7.5,"#ffffff");n.glow(9.3,.12,6.3,0,4.1,0);for(let o=-4;o<=4;o++)n.at(o*1.05,4.7,2.8,0,a=>a.box(.7,3.4-Math.abs(o)*.5,.3,0,0,0,o%2?Gt:Gi));n.water(13,5.5,-11,.15,7.5).cyl(3.6,3.6,.35,6,.15,8,"#f3ead6",26).cyl(3.1,3.1,.06,6,.49,8,"#35bcd8",26).cyl(1,1.2,.4,6,.4,8,"#f3ead6",14);for(let o=0;o<6;o++)n.lounger(-17+o*2.2,12.7,.15);for(let o of[-15.9,-11.5,-7.1])n.parasol(o,13.6,fe([X,Nt]),.15);n.at(14.5,.15,9,0,o=>{o.cyl(2.6,2.6,1.1,0,0,0,"#a98560",14).cyl(2.8,2.8,.12,0,1.1,0,"#f3ead6",14);for(let a=0;a<5;a++)o.cyl(.09,.09,2.8,2.4*Math.cos(a*1.257),0,2.4*Math.sin(a*1.257),"#7a5636",6);o.add(new cn(3.6,1.9,12),0,3.6,0,"#c9a45c",.7),o.lamp(.2,0,2.6,0)});for(let[o,a,c]of[[-19.5,5,1.05],[-19.5,12,.9],[-2,13,1],[1.5,4.8,.8],[10.5,13.5,.9],[19,13,1.05],[19.5,4,.9]])n.palm(o,a,c,.15);for(let o=0;o<9;o++)n.bush(-18+o*1.6,3.6,.55,.15,fe(["#e4586a","#f0b429"]))}function yg(n){me(n);let t="#ecd9b2",e="#fff7e6",i="#4f9187",s="#e9b949",r=(o,a,c,l,f)=>n.at(o,0,a,0,h=>{let u=f*3.4+1.6;h.box(c,u,l,0,.15,0,t).box(c+.4,1.7,l+.4,0,.15,0,"#cdb88d").box(c+.6,.4,l+.6,0,4.9,0,e).box(c+.5,.3,l+.5,0,u-3.6,0,e).box(c+1.1,.6,l+1.1,0,u,0,e),h.grid(c,l,1.7,f,3.4,{gap:2.7,ww:1.15,wh:2,sill:.8,frame:e}),h.sides(c,l,(d,x,_)=>{let m=Math.round(_*1.2);for(let p=0;p<m;p++)d.box(.32,.35,.35,-_/2+(p+.5)*_/m,u-.35,x+.32,e);for(let p of[-_/2+.3,_/2-.3])for(let b=0;b<f*2;b++)d.box(b%2?.7:1.1,.9,.1,p,1.9+b*1.7,x+.03,e)},"se"),h.taper(c+.8,l+.8,4.2,c-2.8,l-2.8,0,u+.6,0,i).box(c-2.4,.3,l-2.4,0,u+4.8,0,e).glow(c-1.4,.12,.12,0,u+.62,l/2+.5),h.sides(c-2.6,l-2.6,(d,x,_)=>d.rail(_,0,u+5,x,s),"se"),h.sides(c,l,(d,x,_)=>{let m=Math.max(1,Math.floor(_/3.4));for(let p=0;p<m;p++){let b=(p-(m-1)/2)*3.4;d.box(1.6,2.2,1.8,b,u+.7,x-.8,e).arch(b,u+1,x+.12,.9,1.1,e).add(new be(.95,.95,2,12,1,!1,-H/2,H).rotateX(-H/2),b,u+2.75,x-.75,i)}},"se")});r(0,-9,38,11.5,9),r(-14,1,9.5,12,7),r(14,1,9.5,12,7);for(let o of[-18.6,18.6,-9.4,9.4])n.at(o,0,6.8,0,a=>{a.cyl(1.9,1.9,28.5,0,.15,0,t,16).cyl(2.1,2.1,1.7,0,.15,0,"#cdb88d",16).cyl(2.2,2.2,.5,0,28.5,0,e,16).cyl(2.05,2.05,.3,0,4.9,0,e,16).cone(2.45,5.6,0,28.5+.5,0,i).finial(0,28.5+5.9,0,1.1);for(let l=0;l<8;l++)for(let f of[0,H/2])a.at(0,0,0,f,h=>h.win(0,2.5+l*3.3,1.88,.9,1.9,{frame:e,bar:0}))});n.at(0,0,-5.5,0,o=>{o.box(12,37,9,0,.15,0,t).box(13,.7,10,0,37,0,e).box(12.8,.5,9.8,0,31,0,e);for(let c of[-5.6,-2,2,5.6])o.cyl(.38,.42,24,c,6,4.8,e,10).box(1.1,.5,1,c,30,4.8,e);for(let c=1;c<9;c++)for(let l of[-3.8,0,3.8])o.win(l,c*3.3+1.9,4.54,1.4,2,{frame:e});for(let c of[-3.8,0,3.8])o.arch(c,37-4.8,4.56,1.8,2.2,e);o.at(0,0,0,H/2,c=>{for(let l of[-2.2,2.2])c.arch(l,37-4.8,6.06,1.8,2.2,e);c.win(0,34,6.02,.1,.1,{bar:0})});for(let c of[-5.7,5.7])for(let l of[-4.2,4.2])o.finial(c,37+.7,l,1.3);o.cyl(4.6,4.9,3.6,0,37+.7,0,e,20);for(let c=0;c<14;c++){let l=c*H/7;o.cyl(.24,.24,3.2,5*Math.cos(l),37+.7,5*Math.sin(l),t,8),o.at(0,0,0,l,f=>f.pane(0,37+2.4,4.96,.9,2))}o.cyl(5.4,5.4,.4,0,41,0,e,24).glow(.1,.1,.1,0,41,0).dome(5.1,0,37+4.4,0,i);for(let c=0;c<8;c++)o.at(0,37+4.4,0,c*H/4,l=>l.add(new Ze(5.12,.1,5,12,H/2),0,0,0,s));o.cyl(1,1.2,2.2,0,37+9.3,0,e).dome(1.15,0,37+11.5,0,s).cyl(.06,.06,4.5,0,37+12.4,0,"#ffffff",6).box(2.6,1.4,.06,1.35,37+15.3,0,X)}),n.box(18,.5,5.4,0,.15,2.4,e).box(16,.35,6.6,0,.15,2.6,"#e2d6bd");for(let o=0;o<4;o++)n.box(9+o*.9,.28,.7,0,.15,5.4+o*.6,"#efe6d3").box(9+o*.3,.28*(3-o),.7,0,.15,5.4+o*.6,"#e2d6bd");for(let o of[-7,-4.6,-2.3,2.3,4.6,7])n.cyl(.4,.47,5.6,o,.6,4.4,e,14).box(1.1,.35,1.1,o,6.1,4.4,e).box(1.1,.3,1.1,o,.6,4.4,e);n.box(16.6,1.1,6,0,6.4,1.9,e).slab([[-8.6,0],[8.6,0],[0,2.7]],6.2,0,7.5,1.9,"#e2d6bd").ball(.7,0,8.6,5.1,s,1);for(let o of[-4.4,0,4.4])n.arch(o,.7,-.9,2.4,3,s);n.lamp(.4,0,5.4,3.2).lamp(.25,-3.4,5.4,3.2).lamp(.25,3.4,5.4,3.2);for(let o of[-8.6,0,8.6])n.finial(o,o?7.5:10.1,4.6,1);n.brand("PALM COURT",9,.95,"#4a2338","#f3d58c",0,6.95,4.93).box(3.6,.05,8.6,0,.16,11.4,"#8c2f3c");for(let o of[-12,12]){n.box(15,.08,5.6,o,.15,12,Rn).hedge(15,.5,o,9.4,.2).hedge(15,.5,o,14.7,.2).cyl(2.1,2.3,.6,o,.2,12,e,20).cyl(1.8,1.8,.05,o,.76,12,"#4fb9d3",20).cyl(.2,.35,1.3,o,.7,12,e).cyl(.9,.2,.35,o,1.9,12,e,14).finial(o,2.2,12,.7);for(let a of[-5,5])n.topiary(o+a,12,1,.2);for(let a=0;a<4;a++)n.bush(o-3.6+a*.5,10.6+a%2*.7,.35,.2,"#e4586a").bush(o+2.2+a*.5,12.9+a%2*.5,.35,.2,"#ffffff")}for(let o of[9.5,14.5])for(let a of[-2.9,2.9])n.cyl(.1,.18,3,a,.15,o,"#2c363d",8).lamp(.32,a,3.4,o)}function vg(n){me(n,Rn);let t="#a4553f",e="#f7efdd",i="#4d5a66",s="#e6dcc4";n.cyl(9,9,.06,0,.15,9,s,30).box(7,.06,8,0,.15,12,s);let r=(o,a,c,l,f,h)=>n.at(o,0,a,0,u=>{let d=f*3.6+1.2;u.box(c,d,l,0,.15,0,t).box(c+.3,1.2,l+.3,0,.15,0,"#d9cfbc").box(c+.4,.3,l+.4,0,4.7,0,e).box(c+1.2,.6,l+1.2,0,d,0,e),u.grid(c,l,1.3,f,3.6,{gap:3.1,ww:1.4,wh:2.1,sill:.75,frame:e}),u.sides(c,l,(x,_,m)=>{for(let p of[-1,1])for(let b=0;b<f*2;b++)x.box(b%2?.8:1.2,1.1,.12,p*(m/2-.5),1.5+b*1.75,_+.03,e)},"se"),u.hip(c+1.2,l+1.2,5,h,0,d+.6,0,i),u.sides(c,l,(x,_,m)=>{let p=Math.floor(m/5);for(let b=0;b<p;b++){let v=(b-(p-1)/2)*5;x.box(1.7,1.8,2.2,v,d+.8,_-1.5,e).gable(2.3,2.6,1,v,d+2.6,_-1.5,i).win(v,d+1.1,_-.37,1,1.2,{frame:e})}},"se")});r(0,-7,27,11,3,15),r(-14.5,-3.5,9,15,3,6),r(14.5,-3.5,9,15,3,6);for(let[o,a]of[[-11,-9],[-6,-10.5],[6,-10.5],[11,-9],[-14.5,-7],[14.5,-7]])n.box(2.2,6.6,1.3,o,12.6,a,"#8f4633").box(2.5,.35,1.6,o,19.2,a,e).cyl(.25,.3,.8,o-.5,19.5,a,"#c98a5e",8).cyl(.25,.3,.8,o+.5,19.5,a,"#c98a5e",8);n.box(11,1,4,0,.15,.3,e);for(let o=0;o<3;o++)n.box(10,.3*(3-o),.6,0,.15,2.5+o*.55,"#e2d6bd");for(let o of[-4.4,-1.6,1.6,4.4])n.cyl(.42,.5,8.2,o,1.1,1.6,"#ffffff",14).box(1.2,.35,1.2,o,9.3,1.6,"#ffffff");n.box(11,1.1,4,0,9.6,.3,"#ffffff").slab([[-5.9,0],[5.9,0],[0,2.8]],4.4,0,10.7,.3,"#ffffff").cyl(.8,.8,.1,0,11.6,2.5,"#ffffff"),n.arch(0,1.2,-1.42,2,2.6,"#2f5d46").lamp(.35,0,8.4,1),n.brand("FOXGLOVE",7.5,.8,"#2f4a3c","#f3d58c",0,10.15,2.33);for(let o=0;o<26;o++)n.ball(.45+Kt()*.35,-18.6+Kt()*2.4,.8+o*.32,4.05,fe(["#3f7a45","#4f9a4a","#5f8f4a"]),1);n.cyl(3,3.2,.7,0,.2,9.4,e,24).cyl(2.6,2.6,.06,0,.85,9.4,"#4fb9d3",24).cyl(.3,.5,1.6,0,.8,9.4,e).cyl(1.3,.3,.4,0,2.3,9.4,e,16).finial(0,2.7,9.4);for(let o of[-1,1]){n.hedge(9,.8,o*15.5,14.5,.15).hedge(.8,7,o*11,11,.15).hedge(6,.6,o*15.5,9.2,.15);for(let a of[7,12])n.topiary(o*9.5,a,.9,.15);for(let a=0;a<6;a++)n.bush(o*(13+a),11.8,.45,.15,fe(["#e4586a","#ffffff","#f0b429"]));n.tree(o*19.3,7,1,.15)}n.at(-6.4,.2,9.6,-H/2,o=>Fe(o,"#1f3a34"))}function Mg(n){me(n,Rn);let t="#e9e2d2",e="#ffffff",i="#625c66";n.box(18,.06,9,0,.15,11.5,"#e6dcc4");let s=(o,a,c,l,f=7)=>n.at(o,0,a,0,h=>{h.cyl(c,c,l,0,.15,0,t,18).cyl(c+.35,c,.9,0,l-.7,0,e,18).cone(c+.7,f,0,l+.2,0,i,18).finial(0,l+f-.1,0,1.2);for(let u=0;u<Math.floor(l/3.6);u++)for(let d of[0,H/2])h.at(0,0,0,d,x=>x.arch(0,1.4+u*3.6,c+.01,.9,1.4,e))}),r=(o,a,c,l,f,h)=>n.at(o,0,a,0,u=>{let d=f*3.6+.6;u.box(c,d,l,0,.15,0,t).box(c+.3,1,l+.3,0,.15,0,"#c9c0ac").box(c+.9,.5,l+.9,0,d,0,e).hip(c+.9,l+.9,h,c*.5,0,d+.5,0,i),u.sides(c,l,(x,_,m)=>{let p=Math.floor(m/2.9);for(let b=0;b<p;b++)for(let v=0;v<f;v++)x.arch((b-(p-1)/2)*2.9,1.4+v*3.6,_+.02,1.2,1.5,e);for(let b=1;b<p;b+=2)x.box(1.7,2.6,2,(b-(p-1)/2)*2.9,d+.5,_-.9,t).cone(1.5,2.6,(b-(p-1)/2)*2.9,d+3.1,_-.9,i,4).arch((b-(p-1)/2)*2.9,d+.9,_+.12,.8,1,e)},"senw")});r(0,-8,32,11,5,8),r(0,-4.5,11,13,6,9),s(-16.5,-2.5,3,24,9),s(16.5,-2.5,3,24,9),s(-5.7,2.2,1.7,26,7),s(5.7,2.2,1.7,26,7),s(16.5,-13,2.4,28,8),s(-16.5,-13,2.4,28,8),s(0,-11,3,37,11),n.arch(0,.8,2.06,2.6,3,"#7a5230").box(8,.5,3.4,0,.15,3.6,e).box(7,.25,1,0,.15,5.7,"#e2d6bd").brand("SWAN HOUSE",5,.7,"#2a3c58","#f3d58c",0,5.7,2.2);for(let o of[-3.4,3.4])n.lamp(.28,o,3.4,2.7);n.flag(0,48,-11,"#2c5d8f",4);for(let o of[-1,1]){n.box(10,.3,6,o*15,.15,10.8,"#efe6d3").box(9.2,.05,5.2,o*15,.43,10.8,"#4fb9d3"),n.hedge(11,.6,o*15,15,.15).hedge(11,.6,o*15,6.9,.15),n.cypress(o*8.8,7,.9,.15).cypress(o*8.8,14.5,.9,.15).cypress(o*20.2,3,1,.15);for(let a=0;a<5;a++)n.bush(o*(4.5+a*.75),6.8,.4,.15,"#a86bc8")}n.cyl(1.4,1.6,.5,0,.2,11,e,18).ball(1,0,1.6,11,"#e4586a",1)}function Sg(n){me(n,"#e4e6e4");let t=23,e=3,i=t*e+8,s="#f4f7f7";n.box(38,7,18,0,.15,-5,"#2d4a5c");for(let o=0;o<12;o++)n.pane(-17.2+o*3.13,3.6,4.06,2.8,5.8);n.box(40,.7,20,0,7.1,-5,s).box(38.6,.1,18.6,0,7.8,-5,"#8cc66b").glow(40.1,.14,.1,0,7.05,5.02);for(let o of[-1,1])n.at(o*11.5,0,-5,0,a=>{a.box(12,i-7,12,0,7.8,0,"#4b7c98"),a.sides(12,12,(c,l,f)=>{for(let h=0;h<t;h++){let u=7.9+h*e,d=Math.sin(h*.55+(o>0?1.6:0))*.8;c.box(f+1.2,.28,1.5+d,0,u,l+.1,s);for(let x=0;x<5;x++)c.pane((x-2)*f/5,u+1.65,l+.05,f/5-.16,2.5)}});for(let[c,l]of[[-6,6],[6,6],[6,-6]])a.box(.6,i-7,.6,c,7.8,l,s)});n.at(0,i+.8,-5,0,o=>{o.box(41,2.2,13.5,0,0,0,s).box(41.6,.3,14.1,0,2.2,0,"#c89a62").glow(41.2,.16,13.7,0,-.12,0).box(24,.5,4,-3,2.5,3.8,"#f3ead6").box(23,.06,3.2,-3,2.96,4,"#35bcd8").box(8,3.2,6,14,2.5,-2.4,"#2d4a5c").box(10,.4,8,14,5.7,-2,s).pane(14,4.1,.64,7,2.6),o.sides(41,13.5,(a,c,l)=>a.box(l,.9,.06,0,2.5,c-.1,"#a9d9e0"),"se");for(let a=0;a<6;a++)o.palm(-18+a*4.6,-2.8,.6,2.5);for(let a=0;a<7;a++)o.lounger(-13+a*3.2,.6,2.5);for(let a of[-11.4,-5,1.4])o.parasol(a,.2,"#2d4a5c",2.5)});for(let o of[27,47])n.box(12,3,5,0,o,-5,"#9cc7d8").box(12,.3,5.6,0,o-.3,-5,s).box(12,.3,5.6,0,o+3,-5,s).pane(0,o+1.5,-2.46,11.6,2.5);n.at(17.6,0,0,H/2,o=>0),n.brand("QUILL",7,2.4,"#1c3140","#ffffff",11.5,i-2.2,2.5),n.slab([[-9,0],[9,0],[7,.5],[-7,.5]],8,0,4.4,9,s).glow(13,.08,6,0,4.32,9).cyl(.3,.3,4.3,-6,.15,11.5,s).cyl(.3,.3,4.3,6,.15,11.5,s);for(let o of[-1,1]){n.box(10,.3,5,o*14.5,.15,11,"#c5ccca").box(9.6,.05,4.6,o*14.5,.43,11,"#4fb4cc");for(let a=0;a<4;a++)n.cyl(.07,.12,1.4,o*(11.5+a*2),.45,11,"#d6f2f7",6);for(let a of[10.5,14.5,18.5])n.tree(o*a,14.9,.65,.15)}}function wg(n){me(n,"#dfe2df");let t="#ffffff",e="#b27a45";n.box(24,5,15,0,.15,-5,"#33424b");for(let s=0;s<8;s++)n.pane(-10.4+s*2.97,2.7,2.56,2.7,4.2);n.at(0,0,-5,H/2,s=>{for(let r=0;r<5;r++)s.pane(-5.8+r*2.9,2.7,12.05,2.6,4.2)}),[[-2,-5,32,17,2],[3,-6.5,27,15,3],[-4,-5,25,16,2],[2,-6.5,26,14,3],[-2,-6,19,13,2]].reduce((s,[r,o,a,c,l],f)=>{let h=l*3.4+.9;return n.at(r,0,o,0,u=>{u.box(a,.5,c,0,s,0,t).box(a,.5,c,0,s+h-.5,0,t).box(.5,h,c,-a/2+.25,s,0,t).box(.5,h,c,a/2-.25,s,0,t).box(a-1,h-1,c-2.6,0,s+.5,0,f%2?e:"#d9dedd").glow(a-1,.1,.1,0,s+h-.62,c/2-.3);for(let d=0;d<l;d++){let x=Math.floor((a-1.4)/3.3),_=s+.5+d*3.4;d&&u.box(a-1,.25,c-.4,0,_,0,t);for(let[m,p]of[[0,1],[H,1]])u.at(0,0,0,m,b=>{for(let v=0;v<x;v++){let y=(v-(x-1)/2)*3.3;b.pane(y,_+1.6,c/2-1.24,2.7,2.6).box(.12,3,1.1,y+1.65,_,c/2-.7,e)}b.box(a-1,.8,.05,0,_+.25,c/2-.15,"#a9d9e0")});u.sides(a,c,(m,p,b)=>{for(let v of[-b/4,b/4])m.box(3.2,2.2,.1,v,_+.6,p,e).pane(v,_+1.7,p+.07,2.9,1.9)},"ew")}for(let d=0;d<7;d++)u.bush(-a/2+1.4+d*.8,c/2-1.1,.5,s+h,fe(["#ffffff","#f0b429",""])).bush(a/2-1.2,c/2-1.6-d*.9,.5,s+h);f<4&&u.tree(a/2-1.8,c/2-2,.5,s+h)}),s+h},5.1);let i=5.1+12*3.4+4.5;n.box(8,3,7,-2,i,-7.5,"#33424b").box(11,.35,9,-2,i+3,-7,e).water(6,3,0,i,-2.4).brand("JUNIPER",5.4,1.7,"#33424b","#ffffff",-2,i+1.55,-3.95),n.box(9,.4,6,0,4,5.6,e).glow(8,.06,5,0,3.94,5.6).box(.3,3.9,.3,-4,.15,8,t).box(.3,3.9,.3,4,.15,8,t);for(let s=0;s<4;s++)n.box(6,.06,1.2,0,.15,9.5+s*1.6,"#ffffff");n.box(12,.3,4.6,-13,.15,11,"#b9c2c0").box(11.4,.05,4,-13,.43,11,"#4fb4cc").hedge(12,1,13,9,.15).hedge(12,1,13,11.2,.15).hedge(12,1,13,13.4,.15);for(let s of[-19,-7,6.6,19.6])n.tree(s,14.3,.8,.15);n.ball(1.1,-13,1.4,11,"#cfd6d8",2).ball(.7,-12.4,2.8,11,"#cfd6d8",2)}function Tg(n){me(n,"#cfc8bb");let t="#e6d6b4",e="#fff6e0",i="#e0a83a",s="#23414a";n.box(38,1.2,25,0,.15,-3,s).box(37,10.5,24,0,.15,-3,t).box(37.8,.6,24.8,0,10.6,-3,i).box(37,.12,24,0,11.2,-3,"#a89d86");for(let o=0;o<7;o++)for(let a of[-1,1])n.box(1.7,.7,1.2,a*16.2,11.3,-12+o*3.2,"#4f9a4a");for(let o=0;o<9;o++)n.box(2.2,.7,1.1,-13+o*3.25,11.3,7.6,o%2?"#5fae52":"#4f9a4a");n.at(0,0,-3,0,o=>o.sides(37,24,(a,c,l)=>{let f=Math.floor(l/4);for(let h=0;h<f;h++){let u=(h-(f-1)/2)*4;a.pane(u,3.7,c+.07,2.6,4.4).box(2.9,.3,.3,u,6,c+.1,i).box(.16,4.4,.16,u,1.5,c+.05,i).pane(u,8.6,c+.07,2,2.2),a.box(.6,10.6,.5,u+2,.15,c+.1,e)}}));let r=(o,a,c,l)=>n.at(0,0,-4,0,f=>{let h=l*3.2+1.4;return f.box(o,h,a,0,c,0,t),f.sides(o,a,(u,d,x)=>{let _=Math.floor((x-1)/2.7),m=(x-1)/_;for(let p=0;p<=_;p++){let b=-x/2+.5+p*m;if(u.box(.55,h+1+(p%2?0:.7),.55,b,c,d+.15,e),p<_)for(let v=0;v<l;v++)u.box(m-.5,.9,.12,b+m/2,c+.3+v*3.2,d+.03,s).lite(b+m/2,c+1.4+v*3.2,d+.03,1.25,1.75,i)}u.glow(x-1,.14,.14,0,c+.1,d+.6)}),f.box(o+.3,.45,a+.3,0,c+h,0,i).box(o-.3,.1,a-.3,0,c+h+.45,0,"#a89d86"),h});r(28,18,11.2,9),r(21,14,41.4,7),r(14,10.5,65.2,4),n.at(0,79.9,-4,0,o=>{for(let a=0;a<5;a++){let c=11-a*2,l=8.6-a*1.5;(a%2?o.box(c,2.4,l,0,a*2.4,0,s):o.glow(c,2.4,l,0,a*2.4,0)).box(c+.4,.25,l+.4,0,a*2.4+2.2,0,i).glow(c+.5,.16,l+.5,0,a*2.4+2.05,0),o.sides(c,l,(f,h,u)=>{for(let d=0;d<3&&u>2;d++)f.add(new cn(.4,1.7,3),(d-1)*u/3.4,a*2.4+1.2,h+.02,i)})}o.cyl(.5,1.1,5,0,12,0,i,10).cyl(.12,.4,9,0,17,0,"#f3ead6",8).ball(.45,0,17.4,0,i,1).lamp(.35,0,26.2,0)});for(let[o,a,c]of[[42.8,11.6,5.8],[66.6,8.4,3.6]])for(let l of[-1,1])n.at(l*a,o-.6,c-2,0,f=>f.box(1.4,2.6,1.4,0,0,0,e).cone(.95,1.8,0,2.6,0,i,4));n.box(15,1.7,6,0,5.6,11.4,s).box(15.3,.3,6.3,0,5.4,11.4,i).box(15.3,.3,6.3,0,7.2,11.4,i).glow(14,.08,5,0,5.34,11.4);for(let o=0;o<17;o++)n.lamp(.15,-7.2+o*.9,5.8,14.55).lamp(.15,-7.2+o*.9,7.1,14.55);n.brand("THE ELLERY",12,1.1,s,"#ffdf95",0,6.45,14.47);for(let o=-3;o<=3;o++)n.box(.5,4.6-Math.abs(o)*.9,.4,o*.9,7.5,11,i);n.brand("ELLERY",2.3,15,"#8c2f3c","#ffdf95",20.1,20.4,7.2,.5).box(2.7,15.6,.4,20.1,12.6,6.95,i).box(1.6,.4,.4,18.7,14,6.9,s).box(1.6,.4,.4,18.7,26,6.9,s),n.box(4.4,.05,6.6,0,.16,12.6,"#8c2f3c");for(let o of[-17,-12,12,17])n.box(1.5,.8,1.5,o,.15,13,s).ball(.95,o,1.8,13,"#3f8a4d",2);n.at(-9,.15,14.6,0,o=>Fe(o,"#1c2328"));for(let o of[-5.5,5.5])n.flag(o,7.5,13.6,"#8c2f3c",3.4)}function Eg(n){me(n,"#cfc8bb");let t="#9c4a38",e="#f3e6cd",i="#26343c",s=9,r=6+s*3.2,o=(l,f)=>{};n.box(28,r,20,-5,.15,-5,t).box(8,r,13,13,.15,-8.5,t).cyl(7,7,r,9,.15,-2,t,28),n.box(28.4,5.4,20.4,-5,.15,-5,e).box(8.2,5.4,13.2,13.1,.15,-8.5,e).cyl(7.2,7.2,5.4,9,.15,-2,e,28);let a=(l,f,h,u,d)=>n.at(l,0,f,h,x=>{for(let _=0;_<u;_++){let m=(_-(u-1)/2)*d;for(let p=0;p<s;p++)x.win(m,6.9+p*3.2,.03,1.4,1.9,{frame:e}),p%3===1&&x.box(2.3,.16,1.1,m,6.6+p*3.2,.5,"#2c363d").rail(2.2,m,6.7+p*3.2,1,"#2c363d")}});a(-6.5,5,0,7,3.4),a(17,-9.4,H/2,4,3),a(-5,-15,H,7,3.6),a(-19,-5,-H/2,5,3.6),n.at(9,0,-2,0,l=>{for(let f of[.3,.79,1.27])l.at(0,0,0,f,h=>{for(let u=0;u<s;u++)h.win(0,6.9+u*3.2,7,1.7,1.9,{frame:e})})});let c=(l,f,h,u)=>n.box(28+h*2,f,20+h*2,-5,l,-5,u).box(8+h*2,f,13+h*2,13,l,-8.5,u).cyl(7+h,7+h,f,9,l,-2,u,28);c(5.6,.5,.5,e),c(r-3.5,.35,.35,e),c(r,.9,.9,e),c(r+.9,.5,.6,"#7d828a"),n.store(6,-14.5,.15,5.3,"#8c2f3c","#f3d58c",2.6).store(6,-7.4,.15,5.3,"#8c2f3c","#f3d58c",2.6).store(5,-.4,.15,5.3,"#8c2f3c","#f3d58c",2.6),n.at(17.2,0,-9,H/2,l=>l.store(8,0,.15,.1,"#8c2f3c","#f3d58c",2.6)),n.at(9,0,-2,H/4,l=>{l.arch(0,.3,7.24,2.6,2.5,"#d9a441").box(6,.5,4,0,4.6,8.6,i).box(6.2,.15,4.2,0,5.1,8.6,"#d9a441").glow(5,.06,3,0,4.55,8.6);for(let f=0;f<8;f++)l.lamp(.13,-2.6+f*.75,4.8,10.7);l.box(3,.05,5,0,.16,9.4,"#8c2f3c"),l.box(2.8,17.4,.5,0,11,7.9,i).brand("MARLOW",2.4,16.8,i,"#ffcf70",0,19.7,8.18);for(let f=0;f<14;f++)l.lamp(.13,-1.35,11.4+f*1.26,8.2).lamp(.13,1.35,11.4+f*1.26,8.2)}),n.at(-7,r+1.3,1.5,0,l=>{for(let f of[-7,-2.4,2.4,7])l.box(.2,3,.2,f,0,0,i).slab([[0,0],[.15,0],[2,3],[1.85,3]],.12,0,0,0,i).spin(f,0,-1);l.box(16,.2,.2,0,2.8,0,i).brand("THE MARLOW",16,3,"#8c2f3c","#ffdf95",0,4.6,.15,.3)}),n.cyl(2.2,2.2,3.6,-14,r+3.2,-9,"#a98560",16).cone(2.5,1.7,-14,r+6.8,-9,"#6f5a44").ac(0,r+1.4,-9).ac(-4,r+1.4,-10).box(6,3,4,12,r+1.4,-12,"#b7a68a");for(let l of[-1.4,1.4])for(let f of[-1.4,1.4])n.box(.25,2,.25,-14+l,r+1.3,-9+f,"#6f4428");for(let l of[-17,-11,-4])n.box(2,.12,2,l,.15,12.5,"#8a6a48").tree(l,12.5,.9,.2);n.table(-14,9,.15,"#8c2f3c").table(-9,9.2,.15,"#8c2f3c").parasol(-14,9,"#8c2f3c",.15),n.box(2,.12,2,18.5,.15,5,"#8a6a48").tree(18.5,5,.8,.2),n.at(6,.15,13.6,0,l=>{Fe(l,"#f0b51f"),l.box(.35,.25,.9,-.2,1.62,0,"#ffffff")})}function Ag(n){me(n,"#eadcc0");let t="#f2c99a",e="#fff4e0",i="#c05f38",s=(r,o,a,c,l)=>n.at(r,0,o,0,f=>{let h=5+(l-1)*3.5;f.box(a,h,c,0,.15,0,t).box(a+.3,.4,c+.3,0,4.9,0,e).box(a+1.8,.3,c+1.8,0,h,0,e).hip(a+2,c+2,2.6,Math.abs(a-c)*.8+1,0,h+.3,0,i),f.sides(a,c,(u,d,x)=>{let _=Math.max(1,Math.floor(x/3.2));for(let m=0;m<_;m++){let p=(m-(_-1)/2)*3.2;u.arch(p,.5,d+.02,1.9,2.4,e);for(let b=1;b<l;b++)u.arch(p,2.4+b*3.5,d+.02,1.1,1.4,e).box(.45,1.8,.12,p-.95,2.4+b*3.5,d+.05,Nt).box(.45,1.8,.12,p+.95,2.4+b*3.5,d+.05,Nt),b===1&&u.box(2.2,.16,.9,p,5.6,d+.45,e).rail(2.1,p,5.75,d+.85,"#5c4632")}})});s(0,-10,38,9,5),s(-15.5,1.5,8,15,4),s(15.5,1.5,8,15,4),n.at(-9,0,-9,0,r=>{r.box(6,31,6,0,.15,0,t).box(6.8,.5,6.8,0,23,0,e).box(7,.6,7,0,30.6,0,e).hip(7.6,7.61,3.4,.2,0,31.2,0,i).finial(0,34.4,0,1.3),r.sides(6,6,(o,a)=>{for(let c of[-1.4,1.4])o.arch(c,24.4,a+.02,1.5,3,e);o.cyl(.01,.01,.01,0,20,a,e).add(new be(1.3,1.3,.16,20).rotateX(H/2),0,20.2,a+.05,e).box(.12,.9,.1,0,20.2,a+.16,"#3a2a22").box(.7,.12,.1,.3,20.15,a+.16,"#3a2a22")}),r.lamp(.5,0,28,0)}),n.at(6,0,-8,0,r=>{r.box(9,21.6,9,0,.15,0,t).box(9.8,.6,9.8,0,21.4,0,e).cyl(3.9,4.1,2,0,22,0,e,20).dome(4,0,24,0,"#2f8f96").finial(0,27.8,0,1.6);for(let o of[-2.6,0,2.6])r.arch(o,16.6,4.52,1.5,2.6,e)}),n.box(22,.4,3.4,0,5.2,-3.4,e).hip(23,4.4,1.2,18,0,5.6,-3.4,i);for(let r=0;r<7;r++)n.cyl(.28,.34,4.8,-10.5+r*3.5,.15,-1.9,e,10);n.brand("SANDPIPER",8,1,Nt,"#fff3cf",0,5.55,-.95,.1),n.water(10,6.4,0,.15,4.6).cyl(1.3,1.5,.5,0,.5,4.6,e,16).cyl(.2,.3,1.3,0,.9,4.6,e).cyl(.8,.2,.3,0,2.1,4.6,e,14).finial(0,2.4,4.6,.8);for(let r of[-1,1]){for(let o of[2,5,8])n.at(r*7.9,0,o,-r*H/2,a=>a.lounger(0,0,.15));n.cypress(r*9.8,10.8,1.1,.15).cypress(r*19.4,11.8,1.2,.15).cypress(r*14.6,12.4,1,.15).palm(r*6,11.8,.9,.15);for(let o=0;o<5;o++)n.bush(r*(11+o*.9),11.5,.5,.15,fe(["#d6458b","#f0b429"]));n.box(1.4,2.6,1.4,r*3.4,.15,14.6,t).box(1.8,.3,1.8,r*3.4,2.75,14.6,e).lamp(.35,r*3.4,3.4,14.6).box(16.5,1.2,.5,r*12.4,.15,14.9,t).box(16.5,.2,.8,r*12.4,1.35,14.9,e)}}function Cg(n){me(n,"#93b56a");let t="#8a5630",e="#5e3a22",i="#9a968c",s="#3d5a4c";n.box(12,.06,14,0,.15,9,"#c9bda4");let r=(c,l,f,h,u)=>n.at(h,0,u,0,d=>{d.box(c,3.8,l,0,.15,0,i).box(c-.3,f-3.8,l-.3,0,3.95,0,t),d.sides(c,l,(x,_,m)=>{for(let p=4.4;p<f;p+=.8)x.box(m,.16,.14,0,p,_-.06,e);for(let p=0;p<m*1.1;p++)x.ball(.42+Kt()*.25,-m/2+Kt()*m,.4+Kt()*3,_-.12,fe(["#8b877d","#aaa69b","#7f7b72"]),0)},"se")}),o=c=>{let l=c*12.5;r(16,11,13.6,l,-6),n.at(l,0,-6,0,f=>{f.at(0,0,0,H/2,h=>h.slab([[-7.2,0],[7.2,0],[0,6.6]],18.4,0,13.4,0,s)).at(0,0,0,H/2,h=>h.slab([[-5.4,0],[5.4,0],[0,4.9]],16.2,0,13.4,c*.01,t));for(let h=0;h<4;h++)for(let u of[-5.4,-1.8,1.8,5.4])f.win(u,1.2+h*3.3,5.53,1.6,1.8,{frame:a,bar:1});for(let h=1;h<4;h++)f.box(15,.25,1.8,0,.4+h*3.3,6.3,e).rail(15,0,.65+h*3.3,7.1,a);for(let h of[-7.4,-3.6,0,3.6,7.4])f.cyl(.2,.24,13.4,h,.15,7.1,e,8);f.at(0,0,0,c*H/2,h=>{for(let u=0;u<4;u++)for(let d of[-3,0,3])h.win(d,1.2+u*3.3,8.03,1.4,1.7,{frame:a});h.win(0,14.6,8.2,1.8,1.8,{frame:a})});for(let h of[-4.6,0,4.6])f.box(2.2,2.4,3.4,h,14.6,3.6,t).gable(3,4.4,1.5,h,17,3.6,s).win(h,15,5.32,1.3,1.5,{frame:a})})},a="#f0dcb4";o(-1),o(1),r(13,16,14,0,-4.5),n.at(0,0,-4.5,0,c=>{c.slab([[-9.4,0],[9.4,0],[0,13.6]],16.8,0,11.4,-.1,s).slab([[-7.6,0],[7.6,0],[0,11]],16.2,0,11.4,0,t);for(let l of[-4.2,-1.4,1.4,4.2]){c.pane(l,7.6,8.17,2.5,6.6);let f=9.6-Math.abs(l)*1.45;c.pane(l,11.4+f/2-.2,8.17,2.5,f-.6)}for(let l of[-5.6,-2.8,0,2.8,5.6])c.box(.4,7.4+(Math.abs(l)>5?3:11-Math.abs(l)*1.45),.4,l,4,8.25,e);c.box(12,.5,.5,0,11,8.3,e).at(0,0,8.6,0,l=>{l.slab([[-9.7,-.2],[-9.1,-.2],[0,13],[0,13.9]],.5,0,11.4,0,e).slab([[9.7,-.2],[9.1,-.2],[0,13],[0,13.9]].reverse(),.5,0,11.4,0,e).box(9,.5,.4,0,18,0,e).box(.5,6,.4,0,18,0,e)})});for(let[c,l,f]of[[-6.6,-11,27],[6.6,-11,27],[-19,-9,21],[19,-9,21]])n.box(2.8,f,2.2,c,.15,l,i).box(3.2,.5,2.6,c,f,l,"#7f7b72").cyl(.4,.5,.8,c,f+.5,l,e,8);n.slab([[-6,0],[6,0],[0,2.2]],6,0,4.4,7.6,s).slab([[-5,0],[5,0],[0,1.8]],5.8,0,4.4,7.85,t).box(11,.5,6,0,4,7.6,e);for(let c of[-5.2,5.2])n.box(1.3,2,1.3,c,.15,10,i).cyl(.35,.4,2,c,2.1,10,e,8).lamp(.3,c*.72,3.6,10);n.brand("NORTHLIGHT",8.4,1.1,e,"#ffdf95",0,4.35,10.85).door(-.6,.2,3.6,"#2f5d46").door(.6,.2,3.6,"#2f5d46");for(let[c,l,f]of[[-19.4,6,1.4],[-16,12,1.2],[19.2,5,1.5],[17,13,1.2],[-11.8,14,.8],[12,4.4,.8],[-19.6,13.4,.9]])n.pine(c,l,f,.15);n.cyl(1.4,1.6,.7,11,.15,10.5,i,12).lamp(.55,11,1.1,10.5);for(let c=0;c<5;c++){let l=c*1.257;n.at(11+3*Math.cos(l),.15,10.5+3*Math.sin(l),-l-H/2,f=>f.box(1.2,.4,1,0,0,0,t).box(1.2,.9,.25,0,0,.5,t))}n.cyl(2,2.1,.8,-10,.15,8,t,16).cyl(1.7,1.7,.06,-10,.92,8,"#7ddbe8",16)}var jn="#8a5630",we="#5e3a22",Hi="#9a968c",hr="#3d5a4c",Kn="#f0dcb4";function gi(n,t,e,i,s,r,o={}){let a=1+r*3.2,c=o.rh??i*.42,l=o.eave??1.6,f=Math.max(1,Math.floor((i-1)/3.1));return n.at(t,0,e,o.ry??0,h=>{h.box(i+.3,3.9,s+.3,0,.15,0,Hi).box(i,a-3.9,s,0,4.05,0,jn).gable(i,s,c,0,a+.15,0,jn).slab([[-i/2-l,-l*c/i*2+.1],[0,c+.1],[i/2+l,-l*c/i*2+.1],[i/2+l,-l*c/i*2+.9],[0,c+1],[-i/2-l,-l*c/i*2+.9]],s+3.4,0,a+.15,0,hr);for(let u of[s/2+1.75,-s/2-1.75])h.slab([[-i/2-l,-l*c/i*2-.1],[0,c-.1],[i/2+l,-l*c/i*2-.1],[i/2+l,-l*c/i*2+.5],[0,c+.6],[-i/2-l,-l*c/i*2+.5]],.3,0,a+.15,u,we);for(let[u,d,x]of[[0,i,s],[H/2,s,i]])h.at(0,0,0,u,_=>{for(let m=4.6;m<a;m+=1.6)_.box(d,.16,.14,0,m,x/2+.04,we)});for(let u=0;u<r;u++){for(let d=0;d<f;d++)(u||!o.open)&&h.win((d-(f-1)/2)*3.1,1.3+u*3.2,s/2+(u?.03:.18),1.5,1.7,{frame:Kn});if(u&&o.deck!==0){h.box(i-.6,.22,1.7,0,.4+u*3.2,s/2+.85,we).rail(i-.8,0,.62+u*3.2,s/2+1.6,Kn);for(let d=0;d<f;d++)(d+u)%2&&h.box(1.8,.4,.35,(d-(f-1)/2)*3.1,1.2+u*3.2,s/2+1.75,"#c8402c")}h.at(0,0,0,H/2,d=>{let x=Math.max(1,Math.floor((s-1)/3.2));for(let _=0;_<x;_++)d.win((_-(x-1)/2)*3.2,1.3+u*3.2,i/2+(u?.03:.18),1.4,1.6,{frame:Kn})})}c>4&&h.win(0,a+c*.24,s/2+.03,1.7,1.8,{frame:Kn})}),n}var zo=(n,t,e,i)=>n.box(2.2,i,1.8,t,.15,e,Hi).box(2.6,.4,2.2,t,i,e,"#7f7b72").cyl(.32,.4,.7,t,i+.4,e,we,8),yl=(n,t,e,i=6)=>{n.box(i*.55+.6,.12,.12,t,1.05,e,we);for(let s=0;s<i;s++)n.box(.16,2.1,.06,t+(s-(i-1)/2)*.55,.2,e+.1,["#d63d2a","#2c5d8f","#e9a820","#1d8f94"][s%4]);return n};function Rg(n){me(n,"#93b56a"),n.box(41,.06,8.5,0,.15,11.2,ki).box(5,.07,4.6,-10,.15,5,"#c9bda4"),gi(n,9.5,-6.5,12,20,2,{ry:H/2,rh:4.6}),gi(n,-10,-5.5,15,16,3,{rh:7}),zo(n,-15.2,-9,18.4),zo(n,16.4,-9.6,13),n.at(9.5,0,-.5,0,t=>{for(let e=0;e<5;e++){let i=-8+e*4;t.door(i-.9,.3,.2,"#2f5d46").win(i+.9,1.3,.2,1.4,1.6,{frame:Kn}).win(i,4.5,.03,1.6,1.6,{frame:Kn})}t.box(19.4,.22,1.7,0,3.6,.9,we).rail(19,0,3.8,1.65,Kn);for(let e=0;e<6;e++)t.cyl(.14,.16,3.5,-9.4+e*3.76,.15,1.6,we,8)}),n.box(6,.4,3.4,-10,3.3,4.2,we).door(-10.6,.25,2.72,"#2f5d46").door(-9.4,.25,2.72,"#2f5d46");for(let t of[-12.7,-7.3])n.cyl(.2,.22,3.2,t,.15,5.6,we,8).lamp(.22,t,2.9,5.9);n.brand("SNOWDROP",7,1,we,"#ffdf95",-10,4.1,5.95);for(let t=0;t<7;t++)n.box(.12,.03,4,-2+t*3.3,.2,9.4,"#ffffff");n.at(1.4,.2,9.6,H/2,t=>Fe(t,"#2c5d8f")).at(11.2,.2,9.6,H/2,t=>Fe(t,X)),yl(n,-16.6,4.2,5);for(let[t,e,i]of[[-19,8,1.2],[-18.8,13.4,1],[19.6,3.4,1.2],[-13.6,14.4,.7]])n.pine(t,e,i,.15)}function Ig(n){me(n,"#93b56a"),n.box(15,.06,13,0,.15,9.4,"#c9bda4"),gi(n,-13,-7,13,15,8,{rh:8,eave:1.3}),gi(n,13,-7,13,15,8,{rh:8,eave:1.3}),gi(n,0,-9,15,13,11,{rh:12,eave:1.8}),n.at(0,0,0,0,t=>{t.box(14,9.5,9,0,.15,-1.2,Hi).gable(14,9,8.6,0,9.5+.15,-1.2,jn).slab([[-14/2-1.8,-2.2],[0,8.7],[14/2+1.8,-2.2],[14/2+1.8,-1.3],[0,9.7],[-14/2-1.8,-1.3]],12,0,9.5+.15,-.4,hr);for(let r of[-4.8,-1.6,1.6,4.8]){let o=7.4-Math.abs(r)*1.25;t.pane(r,7,3.4,2.8,4.6).pane(r,9.5+.3+o/2,3.4,2.8,o)}for(let r of[-6.6,-3.2,0,3.2,6.6])t.box(.45,9.5+7.6-Math.abs(r)*1.2,.5,r,.15,3.4+.1,we);t.box(14,.5,.6,0,9.5,3.4+.1,we).box(14,.4,.5,0,4.4,3.4+.1,we).slab([[-14/2-1.9,-2.5],[0,8.4],[14/2+1.9,-2.5],[14/2+1.9,-1.7],[0,9.3],[-14/2-1.9,-1.7]],.4,0,9.5+.15,5.6,we)}),n.at(17.4,0,1.6,0,t=>{t.cyl(3.4,3.7,33,0,.15,0,Hi,18).cyl(3.9,3.9,3.4,0,31,0,jn,18).cyl(4.2,4.2,.3,0,31,0,we,18).cone(5.2,8.6,0,34.4,0,hr,18).finial(0,42.8,0,1.4);for(let e of[0,H/4,H/2])t.at(0,0,0,e,i=>{for(let s=0;s<8;s++)i.win(0,2.4+s*3.5,3.62-s*.035,1.2,1.7,{frame:Kn});i.pane(0,32.7,3.96,2.2,2.2)})});for(let[t,e,i]of[[-18.4,-10,33],[-5.6,-13.4,47],[5.6,-13.4,47]])zo(n,t,e,i);n.box(10,.5,5,0,4.5,6.4,we).slab([[-6.4,-.3],[0,2.6],[6.4,-.3],[6.4,.3],[0,3.2],[-6.4,.3]],5.4,0,5.1,6.5,hr);for(let t of[-4.7,4.7])n.box(1.4,2.2,1.4,t,.15,8.4,Hi).cyl(.36,.42,2.3,t,2.3,8.4,we,10).lamp(.32,t*.7,4,8.6);n.brand("NORTHLIGHT",9,1.2,we,"#ffdf95",0,4.7,9.1).door(-.65,.2,3.7,"#2f5d46").door(.65,.2,3.7,"#2f5d46"),n.water(8.5,4.4,-13.4,.15,7.4).cyl(1.7,1.9,.8,-6.4-1.5,.15,12.6,jn,16).cyl(1.4,1.4,.06,-7.9,.92,12.6,"#7ddbe8",16);for(let t=0;t<3;t++)n.lounger(-16+t*2.6,11.6,.15);yl(n,8.6,9.6,8),n.cyl(1.3,1.5,.7,12.6,.15,11.6,Hi,12).lamp(.5,12.6,1.1,11.6);for(let[t,e,i]of[[-19.6,13,1.5],[-19.4,4.4,1.1],[19.4,9.4,1.5],[17.4,14,1.1],[-11.6,14.4,.8]])n.pine(t,e,i,.15)}function Pg(n){ae(n,34,30,"#93b56a"),gi(n,-1,-4,15,14,3,{rh:7.4,eave:2.2}),gi(n,10.4,-5.4,9,10,1,{rh:3.6,deck:0}),zo(n,5.4,-7,18.4),n.box(5,.06,8,-1,.15,9.6,"#c9bda4").door(-1,.25,3.3,"#2f5d46").box(13,.4,7,-1,.15,7,"#b48a5e").cyl(1.6,1.8,.9,-5.4,.5,7.6,jn,16).cyl(1.3,1.3,.06,-5.4,1.36,7.6,"#7ddbe8",16),yl(n,3.6,9,4);for(let[t,e,i]of[[-14,6,1.3],[-13,-9,1.6],[15,7,1.1],[13.6,11.6,.8]])n.pine(t,e,i,.15)}function Lg(n){ae(n,26,26,In),gi(n,0,-4,15,14,2,{rh:6.4,deck:0}),n.at(0,0,4.6,0,t=>{t.box(5.6,19,5.6,0,.15,0,"#efe6d3").box(6,1,6,0,.15,0,Hi).box(6.2,.4,6.2,0,13,0,we).box(6.2,.4,6.2,0,19,0,we).taper(8,8,9.6,.2,.2,0,19.4,0,hr).finial(0,28.6,0,1.5),t.sides(5.6,5.6,(e,i)=>e.add(new be(1.9,1.9,.16,24).rotateX(H/2),0,16.2,i+.06,we).add(new be(1.6,1.6,.16,24).rotateX(H/2),0,16.2,i+.12,"#fffaf0").box(.16,1.2,.1,0,16.2,i+.22,"#2c363d").box(.85,.16,.1,.38,16.12,i+.22,"#2c363d").win(0,8.6,i+.03,1.2,2.4,{frame:Kn}),"se"),t.arch(0,.3,2.83,2,2.4,"#2f5d46")})}function Ug(n){me(n,Rn);let t="#d8cbb0",e="#f7efdd",i="#57616b",s="#e6dcc4";n.box(12,.06,17,3,.15,7.4,s).cyl(6.5,6.5,.06,3,.15,7,s,26);let r=(o,a,c,l,f,h,u=0)=>n.at(o,0,a,u,d=>{d.box(c,f,l,0,.15,0,t).box(c+.2,.9,l+.2,0,.15,0,"#b8ab8e").gable(c+.02,l+.02,h,0,f+.14,0,t),d.slab([[-c/2-.9,-.8],[-c/2-.5,-1],[0,h-.1],[c/2+.5,-1],[c/2+.9,-.8],[0,h+.5]],l+1.2,0,f+.3,0,i),d.sides(c,l,(x,_,m,p)=>{let b=Math.floor(m/3);for(let v=0;v<b;v++)for(let y=0;y<Math.floor(f/3.1);y++)x.win((v-(b-1)/2)*3,1.2+y*3.1,_+.02,1.5,1.4,{frame:e});"sn".includes(p)&&x.arch(0,f+.8,_+.02,1.1,1,e)})});r(-2,-8,11,24,6.4,5,H/2),r(-13,1,9,15,6.4,4.4),r(14.5,-5,8,11,6.4,4),r(3,-1.6,6,4.4,6.4,3.4),n.arch(3,.3,.68,2,2.2,"#2f5d46").lamp(.24,1.2,3,.9).lamp(.24,4.8,3,.9);for(let[o,a]of[[-13,-9],[-4,-10],[6,-10],[16.5,-8]])n.box(1.7,6,1.4,o,8,a,"#b8ab8e").cyl(.25,.3,.8,o,14,a,"#c98a5e",8);for(let o=0;o<34;o++)n.ball(.25+Kt()*.25,.2+Kt()*.9+o%2*4.9,1+Kt()*4.6,.8,o%3?"#4f9a4a":"#e4586a",0);n.box(17,1.3,.7,-12.4,.15,14.6,t).box(9,1.3,.7,16.4,.15,14.6,t).box(17,.2,1,-12.4,1.45,14.6,e).box(9,.2,1,16.4,1.45,14.6,e);for(let o of[-3.4,11.4])n.box(1.4,2.8,1.4,o,.15,14.6,t).box(1.8,.3,1.8,o,2.95,14.6,e).ball(.5,o,3.7,14.6,e,1);n.brand("LANTERN HOUSE",4.4,.9,"#2f4a3c","#f3d58c",-8.4,1,14.98).cyl(1.6,1.8,.6,3,.2,7,e,18).ball(1.1,3,1.5,7,"#e4586a",1);for(let o=0;o<7;o++)n.bush(-18+o*1.6,11.6,.55,.15,fe(["#e4586a","#ffffff","#a86bc8"]));n.tree(18.5,6.5,1.2,.15).tree(-19.2,-11,1.1,.15).topiary(-1,3,.8,.15).topiary(7,3,.8,.15),n.at(9,.2,10,-H/2,o=>Fe(o,"#1f3a34"))}function Dg(n){me(n,"#dfe2df");let t="#33424b",e="#ffffff",i="#b27a45";n.box(42,.05,9,0,.15,3,ki);for(let s=0;s<6;s++)n.at(-16.6+s*6.65,0,-9,0,r=>{let o=s%2;r.box(6.2,.5,11,0,.15,0,t).box(6.2,3.7,9.6,0,.65,-.4,o?i:t).box(6.5,.45,11.4,0,4.3,0,e).pane(-.7,2.4,4.44,3.6,3.1).box(1.1,3,.14,2.1,.75,4.42,X).box(.3,4,11,-3.1,.4,0,e).lamp(.12,1.2,3.6,4.6),r.at(0,0,0,H,a=>a.win(0,2,5.24,3,1.2,{frame:t})),o?r.box(6.4,3.4,8,0,5,-1,e).pane(0,6.7,3.03,5.4,2.6).box(6.8,.3,8.8,0,8.4,-1,t).box(5.8,.7,.06,0,5,4.6,"#a9d9e0").at(0,0,0,H,a=>a.win(0,6,5.04,3,1.4,{frame:t})):r.box(5.4,.15,9,0,4.75,0,"#8cc66b").bush(-1.4,3,.5,4.8,"#ffffff").bush(1.2,1.6,.5,4.8)});for(let s=0;s<7;s++)n.box(.12,.03,4.4,-19.9+s*6.65,.2,.6,e);n.at(-13.6,.2,.4,H/2,s=>Fe(s,"#ffffff")).at(6.4,.2,.4,H/2,s=>Fe(s,"#2c5d8f")),n.water(16,3.6,-9,.15,11.6).box(18,.1,1.6,-9,.15,14.6,i);for(let s=0;s<5;s++)n.lounger(-15+s*2.8,14.4,.2);n.box(9,4.2,7,14,.15,11,t).box(10.4,.5,8.4,14,4.35,11,e).pane(14,2.3,14.53,8,3.6).at(14,0,11,H/2,s=>s.pane(0,2.3,4.53,6,3.6)),n.box(1.2,12,.7,6.4,.15,13,X).brand("BLUEBIRD",1.9,8.6,t,e,6.4,7.2,13.4);for(let s of[2.4,4])n.tree(s,11.8,.6,.15);n.hedge(1,6,20.2,10,.15)}function Ng(n){me(n,"#cfc8bb");let t="#8f4a3a",e="#f3e6cd",i="#26343c";n.at(-6,0,-4,0,s=>{s.box(24,17.6,17,0,.15,0,t).box(24.2,4,17.2,0,.15,0,e).box(24.4,.4,17.4,0,4.2,0,i).roof(24,17,17.6,e),s.grid(24,17,4.6,4,3.2,{gap:3.7,ww:1.6,wh:2,sill:.7,frame:e});for(let r=0;r<12;r++)s.box(.9,.7,.4,-11.5+r*2.09,17.1,8.7,e);s.store(8,-6.4,.15,8.65,i,"#f3d58c").store(6.4,7.4,.15,8.65,i,"#f3d58c").door(-.4,.4,8.66,X).door(.9,.4,8.66,X).box(4.4,.35,2.4,.2,3.5,9.8,X).glow(4,.06,2,.2,3.44,9.8).box(4,.25,1.4,.2,.15,9.4,"#b9b1a3"),s.at(12,0,0,H/2,r=>{for(let o=0;o<4;o++){let a=4.5+o*3.2;r.box(8,.12,1.5,0,a,.9,i).rail(8,0,a+.1,1.6,i),o<3&&r.slab([[o%2?3:-3,0],[o%2?3.5:-2.5,0],[o%2?-2.5:3.5,3.2],[o%2?-3:3,3.2]].sort(()=>0),.6,0,a,.9,i)}}),s.box(.5,9,1.7,-12.3,6.4,9.6,i).sign("ROOMS",1.7,8.4,i,"#ff8a6b",-12.2,10.9,10.5),s.cyl(1.8,1.8,3,7,19.6,-4,"#a98560",14).cone(2.1,1.4,7,22.6,-4,"#6f5a44",14);for(let r of[-1.1,1.1])for(let o of[-1.1,1.1])s.box(.2,1.6,.2,7+r,18.1,-4+o,"#6f4428");s.ac(-6,18.1,-3).ac(-2.5,18.1,-3).brand("THE PORTER",10,1.4,e,i,0,16.4,8.75)}),n.box(12.6,.1,17,14,.15,-4,"#a98560").table(11.5,1,.25,X).table(16,1.6,.25,X).table(12.4,-4,.25,X).table(17,-4.4,.25,X).parasol(11.5,1,X,.25).parasol(17,-4.4,X,.25).box(12.6,2.6,.4,14,.15,-12.4,t).hedge(12.4,.7,14,4.6,.15);for(let s=0;s<3;s++)for(let r=0;r<9;r++)n.lamp(.11,8.4+r*1.42,4-.5*Math.sin(r/8*H),-9+s*5.4);for(let s of[-9,-3.6,1.8])n.cyl(.07,.07,4,19.9,.15,s,i,6);for(let s of[-17,-9.5,9,17])n.box(1.8,.1,1.8,s,.15,12,"#8a6a48").tree(s,12,.8,.2);n.at(0,.15,13.6,0,s=>{Fe(s,"#f0b51f"),s.box(.35,.25,.9,-.2,1.62,0,"#ffffff")})}function Og(n){me(n,"#f0dfb6");let t="#c9a04f",e="#fff6e3",i="#8a5f38";n.box(42,.3,7,0,.15,12.6,"#f6e8c6").box(34,.18,2,-2,.15,-1.4,"#b78a58").box(2,.18,13,-2,.15,5,"#b78a58");let s=(r,o,a,c=0)=>n.at(r,0,o,c,l=>{for(let f of[-2.8,2.8])for(let h of[-2.4,3.6])l.cyl(.16,.16,1,f,.15,h,i,6);l.box(7,.25,8,0,1,.4,"#b78a58").box(5.8,3,5,0,1.25,-.6,e).box(5.85,.5,5.05,0,1.25,-.6,a).win(-1.4,2.2,1.92,1.5,1.4,{frame:a}).door(1.3,1.25,1.95,a).rail(3.6,-1.6,1.25,4.3,"#ffffff").box(1.6,.5,.9,2.2,.15,4.9,"#b78a58").box(1.6,.3,.9,2.2,.65,4.6,"#b78a58");for(let f of[-3.1,3.1])l.cyl(.12,.12,3,f,1.25,4.1,i,6);l.hip(9,10.4,3.4,2,0,4.2,.4,t).box(1.2,.3,2.6,0,7.5,.4,"#a9823a").lamp(.18,0,3.8,3.6),l.at(0,0,-.6,H/2,f=>f.win(0,2.2,2.92,1.6,1.4,{frame:a})).at(0,0,-.6,-H/2,f=>f.win(0,2.2,2.92,1.6,1.4,{frame:a}))});[[-16,Nt],[-6.6,X],[2.8,Gt],[12.2,"#2c5d8f"]].forEach(([r,o])=>s(r,-9,o)),s(-15,5,X,H/2),n.at(14,0,4,0,r=>{r.cyl(3.4,3.4,1.1,0,.15,0,i,16).cyl(3.7,3.7,.14,0,1.25,0,"#f3ead6",16);for(let o=0;o<6;o++)r.cyl(.13,.13,3.6,3.2*Math.cos(o*H/3),.15,3.2*Math.sin(o*H/3),i,6).cyl(.3,.3,.1,4.6*Math.cos(o*H/3),.95,4.6*Math.sin(o*H/3),X).cyl(.05,.14,.8,4.6*Math.cos(o*H/3),.15,4.6*Math.sin(o*H/3),i,6);r.cone(5.2,3,0,3.6,0,t,14).lamp(.24,0,3.4,0)}),n.water(9,5,4.4,.15,5);for(let r of[2,4.4,6.8])n.lounger(r,9.6,.3);n.parasol(3.2,10.4,Nt,.4).parasol(-8,13,X,.4).parasol(9,13.4,Gt,.4);for(let r of[-10,-7,8,11])n.lounger(r,12.8,.45);[[X,-.2],[Nt,0],[Gt,.2]].forEach(([r,o],a)=>{let c=new Jn(1,2);c.scale(.36,1.6,.09),c.rotateZ(o),n.add(c,-3.8+a*.9,1.9,10.4,r)}),n.box(.25,4,.25,-19.6,.15,13.6,i).box(.25,4,.25,-14.6,.15,13.6,i).box(5.6,1.5,.25,-17.1,2.9,13.6,i).brand("GULL HOUSE",5.2,1.2,Nt,"#fff3cf",-17.1,3.65,13.76);for(let[r,o,a]of[[19.4,-3,1.1],[19.4,10.6,.95],[-19.6,-2.6,1],[-7.6,7.6,.85],[17.6,-13.5,.9]])n.palm(r,o,a,.15)}function Fg(n){ae(n),n.box(13,11.4,10,0,.15,-1.6,"#c9805c").box(13.2,.4,10.2,0,4,-1.6,"#f3ead6"),n.at(0,0,-1.6,0,t=>{t.roof(13,10,11.5,"#f3ead6").ac(-3,12,-2).grid(13,10,4.3,2,3.4,{gap:3,ww:1.6,wh:1.9,on:"snew"})}),n.store(8,-2,.15,3.45,"#2f5d46").door(4.6,.15,3.46,X).box(2,.2,1,4.6,2.9,3.9,X).lamp(.14,5.7,2.6,3.7).sign(Cn,2.2,.5,Oe,"#ffffff",4.6,3.5,3.52).sign("TAILOR",3.6,.7,"#2f5d46","#ffffff",-2,4.65,3.6);for(let t=0;t<4;t++)n.bush(-4+t*1,3.75,.28,7.9,"#e4586a");n.box(4.4,.4,.5,-2.5,7.6,3.8,"#6f4428").tree(-7.2,5,.7,.15).tree(7.2,5,.65,.15)}function Bg(n){ae(n,22,18),n.box(18,9*3.3+5,13,0,.15,-1.5,"#cfc3ae").box(18+.3,4.6,13+.3,0,.15,-1.5,"#4c4f55"),n.at(0,0,-1.5,0,s=>{s.sides(18,13,(r,o,a)=>{let c=Math.floor(a/2.9);for(let l=0;l<9;l++){let f=l===5,h=5.2+l*3.3;for(let u=0;u<c;u++)r.lite((u-(c-1)/2)*2.9,h+.8,o+.03,2.1,1.9,f?X:"#f7f3ea");r.box(a+.2,.3,.3,0,h-.1,o,f||l===6?X:"#b5a88f"),f&&r.glow(a,.1,.12,0,h+3.05,o+.14)}for(let l=0;l<c;l++)r.pane((l-(c-1)/2)*2.9,2.5,o+.19,2.4,3.6)}),s.roof(18,13,9*3.3+5.1,"#b5a88f").ac(-4,9*3.3+5.6,-2).ac(-1,9*3.3+5.6,-2).box(4.4,2.6,4,5,9*3.3+5.5,-1.6,"#b5a88f")}),n.box(6,.4,3,0,3.8,6.4,"#4c4f55").glow(5,.06,2,0,3.74,6.4).sign(Cn,2.4,.7,X,"#ffffff",5.4,2,5.38).box(2.7,.95,.1,5.4,1.52,5.27,"#ffffff");for(let s of[-9,9])n.box(1.8,.6,1.8,s,.15,7.2,"#c9c1b0").tree(s,7.2,.7,.6)}function Mh(n,t){me(n,"#d3d6d4");let e=24,i=3.2,s=e*i+8,r="#f1f4f4",o=t?"#315f7d":"#55707f";n.box(36,6.4,20,0,.15,-4,"#dfe3e2");for(let a=0;a<11;a++)n.pane(-15.8+a*3.16,3.3,6.06,2.8,5.4);n.at(18,0,-4,H/2,a=>{for(let c=0;c<6;c++)a.pane(-7.8+c*3.12,3.3,.06,2.8,5.4)}),n.box(37,.6,21,0,6.5,-4,r).box(35.4,.1,19.4,0,7.1,-4,"#8cc66b"),n.at(0,0,-5,0,a=>{let c=(l,f,h,u,d)=>a.at(d,0,0,0,x=>{x.box(l,u*i,f,0,h,0,o),x.sides(l,f,(_,m,p)=>{let b=Math.round(p/2.4);for(let v=0;v<=b;v++)_.box(.22,u*i+.4,.5,-p/2+v*p/b,h,m+.1,r);for(let v=0;v<u;v++){_.box(p,.5,.16,0,h+v*i,m,"#24475f");for(let y=0;y<b;y++)_.pane((y+.5)*p/b-p/2,h+v*i+1.85,m+.05,p/b-.3,2.4)}}),x.box(l+.8,.5,f+.8,0,h+u*i,0,r).box(l,.1,f,0,h+u*i+.5,0,"#8d989b")});c(17,13,7.1,e,4),c(10,11,7.1,e-7,-9.4),a.at(4,s-.3,0,0,l=>{l.box(8,3,6,0,0,-1.5,"#c3ccce").ac(-6,0,-2).ac(-6,0,1),t&&(l.box(18.6,5.4,.5,0,.6,6.4,X).box(18.6,.3,.8,0,6,6.4,r).box(18.6,.3,.8,0,.4,6.4,r).sign(Cn,18,4.8,X,"#ffffff",0,3.3,6.68).at(8.9,0,0,H/2,f=>f.box(13.6,5.4,.5,0,.6,.4,X).box(13.6,.3,.8,0,6,.4,r).box(13.6,.3,.8,0,.4,.4,r).sign(Cn,13,4.6,X,"#ffffff",0,3.3,.68)),l.glow(18.8,.16,.3,0,6.32,6.4).cyl(.12,.3,9,0,3,-1.5,r,8).lamp(.3,0,12.2,-1.5))})}),n.box(10,.5,6,0,4.6,8.4,t?X:"#5d6a70").glow(9,.06,5,0,4.54,8.4);for(let a of[-4.4,4.4])n.cyl(.25,.25,4.5,a,.15,10.8,r);if(t){n.cyl(3.4,3.6,.7,-13,.15,11,"#e9ecea",24).cyl(3,3,.06,-13,.8,11,"#4fb4cc",24).add(new Ze(1.7,.4,8,22),-13,3,11,X);for(let a of[8.5,11,13.5])n.flag(a,.15,12.4,a===11?X:"#ffffff",6.5)}else n.box(4.6,1.5,.5,9.6,.15,9.6,"#ffffff").sign(Cn,3,.6,X,"#ffffff",9.6,.8,9.87);for(let a of[-19,-6.8,6.8,19])n.tree(a,13.6,.75,.15);n.hedge(6,.8,17,8.6,.15).hedge(6,.8,-17.4,7.2,.15)}var vl=(n,t,e,i,s,r,o,a)=>{for(let c=0;c<t;c++){let l=i-e/2+c*e/(t-1);n.cyl(.5,.58,r,l,o,s,a,14).box(1.4,.4,1.4,l,o+r,s,a).box(1.4,.3,1.4,l,o,s,a)}},Ml=(n,t,e,i,s,r)=>{for(let o=0;o<s;o++)n.box(t+o*.5,.3*(s-o),.7,e,.15,i+o*.65,r)};function zg(n){me(n);let t="#e6e0d2",e="#faf6ec",i="#d9a441";n.at(0,0,-4,0,s=>{s.box(30,13,18,0,.15,0,t).box(30.4,2,18.4,0,.15,0,"#bdb5a2").box(31,.8,19,0,13,0,e).box(30,2.4,18,0,13.8,0,t).box(30.6,.4,18.6,0,16.2,0,e).box(29.6,.1,17.6,0,16.55,0,"#9aa09e"),s.sides(30,18,(r,o,a,c)=>{if(c==="s")return;let l=Math.floor(a/4.4);for(let f=0;f<l;f++)r.arch((f-(l-1)/2)*4.4,3,o+.03,2.2,5.4,e)}),s.cyl(5,5.4,2.4,0,16.6,0,e,24).dome(5,0,19,0,"#6d9a92").finial(0,23.8,0,1.4)}),n.box(24,1.5,6,0,.15,6.4,e),Ml(n,20,0,9.7,5,"#d8d1c0"),vl(n,6,20,0,7.8,9.6,1.65,e),n.box(23.4,1.7,6,0,11.7,6.4,e).slab([[-12.4,0],[12.4,0],[0,4.4]],6.4,0,13.4,6.4,e).cyl(.01,.01,.01,0,14,9,e).add(new be(1.3,1.3,.3,22).rotateX(H/2),0,14.9,9.6,i),n.sign("HARBOR BANK",13,1.2,"#e6e0d2","#4a4030",0,12.55,9.43),n.box(4,6,.3,0,1.6,5.1,"#7a5a2a").box(3.4,5.4,.34,0,1.6,5.12,i).box(.12,5.4,.4,0,1.6,5.14,"#7a5a2a");for(let s of[-6,6])n.arch(s,3,5.05,2.4,5,e);for(let s of[-15,15])n.cyl(.12,.2,3.4,s,.15,11,"#2c363d",8).lamp(.36,s,3.9,11).tree(s*1.2,12.6,.9,.15).hedge(5,.8,s*1.05,8.4,.15)}function Vg(n){me(n,Rn);let t="#efe7d6",e="#ffffff",i="#5f8f86",s="#e0a83a";n.box(12,.06,9,0,.15,11.4,In);let r=(o,a,c,l,f)=>n.at(o,0,a,0,h=>{h.box(c,f,l,0,.15,0,t).box(c+.3,1.6,l+.3,0,.15,0,"#cfc5ae").box(c+.9,.6,l+.9,0,f,0,e).grid(c,l,1.4,3,3.7,{gap:3,ww:1.4,wh:2.2,sill:.6,frame:e}).hip(c+.9,l+.9,3.4,c*.55,0,f+.6,0,i)});r(-13,-6,15,12,13),r(13,-6,15,12,13),n.at(0,0,-5,0,o=>{o.box(15,16,15,0,.15,0,t).box(16,.7,16,0,16,0,e).box(9,18,9,0,16.7,-1,t).box(10,.6,10,0,34.7,-1,e).box(9.6,.4,9.6,0,26,-1,e),o.at(0,0,-1,0,a=>a.sides(9,9,(c,l)=>{c.add(new be(2.7,2.7,.3,28).rotateX(H/2),0,30.4,l+.1,s).pane(0,30.4,l+.3,.01,.01);let f=new Ni(2.35,26).toNonIndexed();f.deleteAttribute("uv"),f.translate(0,30.4,l+.28),f.applyMatrix4(c.m),c.l.push(f),c.box(.22,1.9,.1,0,30.4,l+.32,"#2a2422").box(1.4,.22,.1,.6,30.3,l+.32,"#2a2422");for(let h of[-2.4,0,2.4])c.arch(h,18.2,l+.03,1.3,4.4,e)})),o.cyl(3.6,4,3.4,0,35.3,-1,e,16);for(let a=0;a<8;a++)o.at(0,0,-1,a*H/4,c=>c.pane(0,37,4.02,1,2.2));o.dome(4,0,38.7,-1,i).flag(0,42.6,-1,X,5)}),n.box(16,1.6,4,0,.15,4,e),Ml(n,13,0,6.3,5,"#ddd5c4"),vl(n,6,13.6,0,5,9.4,1.75,e),n.box(16,1.5,4.4,0,11.5,3.9,e).slab([[-8.6,0],[8.6,0],[0,3.2]],4.6,0,13,3.9,e),n.sign("CITY HALL",8,1,t,"#4a4030",0,12.25,6.13);for(let o of[-4,0,4])n.arch(o,1.8,2.54,2,4,"#7a5a2a");for(let o of[-1,1]){n.flag(o*8,.15,11,o>0?"#2c5d8f":X,8).hedge(9,.8,o*13.5,4.2,.15).tree(o*18.6,7,1.1,.15).tree(o*13,12,1,.15);for(let a=0;a<6;a++)n.bush(o*(8.6+a*1.1),6.4,.45,.15,fe(["#e4586a","#f0b429","#ffffff"]))}}function Hg(n){me(n);let t="#7f3444",e="#f7ecd6",i="#d9a441";n.at(0,0,-4,0,s=>{s.box(30,12.4,18,0,.15,0,t).box(30.3,1.4,18.3,0,.15,0,e).box(31,.8,19,0,12.4,0,e).box(30.4,.4,18.4,0,7,0,e).box(29,.3,17,0,13.2,0,"#8d8f90"),s.at(0,13.4,0,H/2,r=>{r.slab([[-4,0],[4,0],[4,1.2],[0,3.8],[-4,1.2]],22,0,0,0,"#dfe8ea")});for(let r=0;r<9;r++)for(let o of[-1,1])s.at(-9.8+r*2.45,0,0,0,a=>a.box(.16,1.2,8.2,0,13.5,0,e));s.sides(30,18,(r,o,a,c)=>{let l=Math.floor(a/4.2);for(let f=0;f<l;f++){let h=(f-(l-1)/2)*4.2;(c!=="s"||Math.abs(h)>3)&&r.arch(h,1.8,o+.03,2.3,3,e),r.win(h,8,o+.03,1.9,2.7,{frame:e})}})});for(let s of[-2.9,2.9])n.cyl(.45,.5,6.4,s,.5,6.4,e,14);n.box(8.4,.5,4,0,.15,6.6,e).box(8,1,3.4,0,6.9,6.2,e).slab([[-4.4,0],[4.4,0],[0,2]],3.6,0,7.9,6.2,e).arch(0,.7,5.04,2.6,3.6,i).lamp(.3,0,6,6.4),n.sign("AUCTION HOUSE",13,1.3,"#3c1a24","#f3d58c",0,12,5.16);for(let s of[-9.4,9.4])n.box(1.9,6.4,.12,s,5.4,5.3,i).box(1.6,6,.16,s,5.6,5.32,"#3c1a24").box(.9,.4,.2,s,9,5.36,i).box(.22,1.3,.2,s,7.6,5.36,i);n.box(3.4,.05,7,0,.16,11.6,"#8c2f3c");for(let s of[-2.4,2.4])for(let r of[9.6,12,14.4])n.cyl(.07,.16,1.1,s,.15,r,i,8).ball(.13,s,1.3,r,i,0);n.topiary(-6,7,1.1,.15).topiary(6,7,1.1,.15),n.at(12,.15,12,0,s=>Fe(s,"#1c2328"));for(let s of[-18,18])n.tree(s,11,.9,.15);n.at(-10,.15,11,0,s=>s.box(2.4,.1,1.6,0,.4,0,Nh).box(.1,2.2,1.7,-1,.5,0,i).box(1.7,.1,1.3,.2,.5,0,"#ffffff"))}var Nh="#6f4428";function Gg(n){me(n,Rn);let t="#d9c7a3",e="#fbf5e6",i="#7a4a3a";n.box(8,.06,9,0,.15,11.4,In),n.at(0,0,-5,0,s=>{for(let r of[-1,1])s.at(r*12,0,0,0,o=>{o.box(14,10,14,0,.15,0,t).box(14.3,1.2,14.3,0,.15,0,"#b9a57e").box(14.8,.5,14.8,0,10,0,e).hip(14.8,14.81,3.6,5,0,10.5,0,i),o.sides(14,14,(a,c)=>{for(let l of[-4.4,0,4.4])a.arch(l,2,c+.03,2.6,5.2,e)})});s.box(12,14,16,0,.15,0,t).box(12.8,.7,16.8,0,14,0,e).cyl(5,5.2,3,0,14.7,0,e,24);for(let r=0;r<12;r++)s.at(0,0,0,r*H/6,o=>o.pane(0,16.2,5.28,1.2,2));s.dome(5.1,0,17.7,0,"#6d9a92").finial(0,22.6,0,1.2).arch(0,1.6,8.05,3,4.4,"#7a5a2a").arch(-4,1.6,8.05,1.5,4,e).arch(4,1.6,8.05,1.5,4,e)}),n.box(12,1.2,3,0,.15,4.4,e),Ml(n,10,0,6.1,4,"#e2d6bd"),vl(n,4,9.6,0,5,7.6,1.35,e),n.box(12,1.3,3.4,0,9.3,4.4,e).slab([[-6.4,0],[6.4,0],[0,2.6]],3.6,0,10.6,4.4,e),n.sign(Cn+" LIBRARY",9.6,.95,t,"#4a3426",0,9.95,6.13),[[X,0],["#2c5d8f",.8],[Gt,1.5]].forEach(([s,r],o)=>n.at(-13,.15,11,o*.3,a=>a.box(3.2,.7,2.3,0,.8+r*.95,0,s).box(3,.5,2.2,.14,.9+r*.95,0,"#fffaf0"))),n.box(4,.8,3.4,-13,.15,11,"#c9c1b0").box(2.4,.1,.7,12,.6,11,Nh).box(.2,.5,.6,11.1,.15,11,"#2c363d").box(.2,.5,.6,12.9,.15,11,"#2c363d").tree(17.6,9.6,1.2,.15).tree(-18.4,6.4,1,.15).tree(8.4,13,.8,.15)}function Wg(n){me(n);let t="#f6f7f4",e="#2f7fa6",i=6;n.at(0,0,-6,0,s=>{let r=(o,a,c,l,f=0)=>s.at(o,0,f,0,h=>{h.box(a,l*3.5+1,c,0,.15,0,t);for(let u=0;u<l;u++)h.box(a+.16,.5,c+.16,0,1+u*3.5-.3,0,u%2?"#dbe6ea":e);h.grid(a,c,.9,l,3.5,{gap:2.9,ww:2,wh:1.7,sill:.8,frame:"#c4d3d9"}).roof(a,c,l*3.5+1.1,"#dbe6ea")});r(-7,24,14,i),r(12.6,15,16,4,1),s.box(12,6,.6,-7,23,5,e).cyl(5.6,5.6,.5,12.6,15.8,1,"#5b666c",28).cyl(4.8,4.8,.06,12.6,16.3,1,"#e9b949",28).cyl(4.4,4.4,.06,12.6,16.33,1,"#5b666c",28).box(.8,.06,4,11.2,16.4,1,"#ffffff").box(.8,.06,4,14,16.4,1,"#ffffff").box(2.4,.06,.8,12.6,16.4,1,"#ffffff");for(let o=0;o<8;o++)s.lamp(.16,12.6+5.4*Math.cos(o*.785),16.5,1+5.4*Math.sin(o*.785));s.sign("HOSPITAL",11.4,2.4,e,"#ffffff",-7,27,5.33).sign(Cn+" WING",10,1.2,X,"#ffffff",12.6,13.9,9.2)}),n.box(13,.5,7,-7,4.2,4.6,e).glow(12,.06,6,-7,4.14,4.6);for(let s of[-12.6,-1.4])n.box(.5,4.1,.5,s,.15,7.4,t);n.pane(-7,2.2,1.1,7,3.2).box(.12,3.2,.1,-7,.6,1.14,"#ffffff"),n.box(16,.05,6,-7,.15,10,ki),n.at(-6,.2,9.6,0,s=>{s.box(3.6,2.1,2,-.8,.6,0,"#ffffff").box(3.64,.35,2.04,-.8,1.3,0,X).slab([[1,.45],[2.7,.45],[2.7,1.2],[2.1,2.1],[1,2.1]],1.9,0,0,0,"#ffffff",.06).box(.6,.25,1.4,.6,2.7,0,X).box(.7,.6,.04,1.6,1.3,.98,"#2b3f4c"),Yi(s,1.7,.95)}),n.box(12,.1,6,13,.15,11,Rn).cyl(1.6,1.8,.6,13,.2,11,"#efe6d3",18).ball(1,13,1.5,11,"#e4586a",1).tree(8.6,11,.8,.2).tree(17.6,11,.8,.2).hedge(12,.6,13,14.2,.2)}function kg(n){n.box(98,.15,78,0,0,0,"#cfc8bb");let t=-27,e=-19,i=(c,l,f)=>{let h=new be(c,c,.06,48,1,!1,0,H/2);n.add(h,t,l,e,f)};i(57,.2,"#b9855a"),i(54,.24,"#67b04e");for(let c=0;c<6;c++)n.add(new be(52-c*6.4,52-c*6.4,.05,40,1,!1,0,H/2),t,.27+c*.012,e,c%2?"#67b04e":"#76bd59");i(25,.37,"#c08a5c"),n.at(t+9.2,0,e+9.2,0,c=>c.box(15.4,.05,15.4,0,.39,0,"#76bd59").cyl(1.7,2.2,.35,0,.4,0,"#c08a5c",18).box(.8,.08,.25,0,.75,0,"#ffffff")),n.cyl(3.4,3.4,.05,t+1,.4,e+1,"#c08a5c",20);for(let[c,l]of[[.8,.8],[18.4,.8],[18.4,18.4],[.8,18.4]])n.box(1,.14,1,t+c,.43,e+l,"#ffffff");n.box(54,.03,.25,t+27.4,.44,e+.2,"#ffffff").box(.25,.03,54,t+.2,.44,e+27.4,"#ffffff");for(let c=0;c<26;c++){let l=(c+.5)/26*H/2;n.at(t+56.6*Math.sin(l),0,e+56.6*Math.cos(l),l,f=>{Math.abs(e+56.6*Math.cos(l))<37.5&&t+56.6*Math.sin(l)<47.5&&f.box(3.5,1.9,.3,0,.15,0,Oe).box(3.5,.18,.4,0,2.05,0,Gt)})}let s=["#2c5d8f","#2f6699"],r=[X,"#ffffff",Gt,Nt,"#f4c7a1","#2c3e50"],o=(c,l)=>{for(let f=0;f<9;f++)if(l.box(c,1+f*.95,1.35,0,.15,-f*1.35,f===5?"#c9d2d6":s[f%2]),f!==5)for(let h=0;h<c/1.05;h++)Kt()<.6&&l.box(.55,.85,.5,-c/2+.6+h*1.05,1.15+f*.95,-f*1.35+.1,fe(r));l.box(c,11,1,0,.15,-12.6,"#a5523c").box(c+.4,.5,1.4,0,11,-12.6,"#f3ead6");for(let f=0;f<=c/7;f++)l.box(.4,6,.4,-c/2+.4+f*(c-.8)/Math.floor(c/7),8.4,-10.4,"#ffffff");l.slab([[-4.6,0],[4.4,1.6],[4.4,2],[-4.6,.5]],c+.6,0,0,0,Nt).fixLast(0,13.6,-9.2),l.box(c,1,.2,0,.15,.8,Oe)};n.at(t+31,0,e-4.4,0,c=>o(58,c)),n.at(t-4.4,0,e+26,H/2,c=>o(50,c)),n.box(15,15.6,13,t-11.4,.15,e-11.6,"#a5523c").box(15.6,.6,13.6,t-11.4,15.6,e-11.6,"#f3ead6").at(t-11.4,0,e-11.6,0,c=>{c.sides(15,13,(l,f,h)=>{for(let u=-2;u<3;u++)l.arch(u*2.7,1,f+.03,1.7,3,"#f3ead6").win(u*2.7,10.6,f+.03,2.3,2.8,{frame:"#f3ead6"})})}),n.at(t+38,13.4,e-16.5,0,c=>{for(let l of[-10,10])c.box(.8,8,.8,l,-2,-.6,Oe);c.box(27,10,1,0,4,0,Oe).box(27.6,.4,1.4,0,14,0,Gt).sign("THE GULLS",24,3.6,Oe,"#ffffff",0,11.6,.55).sign("HOME 4  AWAY 2",24,3,"#16283a","#ffd34d",0,7,.55).glow(24,.12,.1,0,9.2,.55)});for(let[c,l]of[[t-17,e+10],[t-17,e+42],[t+12,e-18],[t+62,e-18],[-45,35]]){n.box(.8,26,.8,c,.15,l,"#8b9498");let f=Math.atan2(t+20-c,e+20-l);n.at(c,26,l,f,h=>{h.box(8,4.2,.4,0,0,0,"#5b666c");for(let u=0;u<6;u++)for(let d=0;d<3;d++)h.glow(1,1,.2,-3.3+u*1.32,.3+d*1.3,.3)})}let a=(c,l,f)=>n.at(t+c,.42,e+l,0,h=>h.box(.5,.8,.4,0,0,0,"#ffffff").box(.6,.8,.45,0,.8,0,f).ball(.28,0,1.85,0,"#c68a5e",1).dome(.3,0,1.9,0,f));[[9.2,9.2],[18,3],[16,13],[9,19],[3,18.6],[44,14],[33,33],[13,45],[-.6,-.6]].forEach(([c,l])=>a(c,l,Oe)),a(1.9,0,X);for(let[c,l]of[[-40,35],[40,34],[45,27],[33,36]])n.tree(c,l,1.2,.15);n.table(44,34,.15,Oe).parasol(44,34,X,.15)}var Vo=(n,t,e,i=0)=>{for(let s=0;s<5;s++){let r=s*1.257,o=t+Math.cos(r)*.55,a=i+3.2+s%3*.5,c=e+Math.sin(r)*.55;n.cyl(.015,.015,a-i,(t+o)/2,i,(e+c)/2,"#8b9498",4).ball(.42,o,a+.3,c,[X,Gt,"#ffffff",Nt,X][s],2)}},qn=(n,t,e,i,s,r="#2c4a66",o="#3b2a20",a="#c68a5e",c=0)=>n.at(t,c,e,i,l=>Fo(l,s,r,o,a));function Xg(n){n.box(11,.06,8,0,0,0,"#8c2f3c").box(8,.5,3,0,.06,-1.6,"#efe6d3");for(let t of[-4.4,4.4])n.cyl(.09,.22,1.3,t,.06,1,Gt).ball(.16,t,1.45,1,Gt,1);n.box(8.8,.3,.06,0,.95,1,X).ball(.32,0,1.1,1.05,X,1).slab([[-.1,0],[.5,-.9],[.2,-.95],[-.3,0]],.05,.1,1.05,1.1,X),qn(n,-.9,-.6,0,"#24303a","#24303a","#2c221e","#8d5b3c",.56),qn(n,.9,-.6,0,X,"#24303a","#8b5a2b","#f0c9a4",.56),qn(n,2.4,-1.4,0,Nt,"#2c4a66","#1c1c22","#d79f74",.56),qn(n,-2.6,-1.4,0,Gt,"#2c4a66","#8b8b8b","#c68a5e",.56),n.at(.1,1.3,-.1,.3,t=>t.box(1,.09,.12,.3,0,0,"#dfe5e8").box(1,.09,.12,.3,.16,0,"#dfe5e8").ball(.16,-.3,.02,0,Gt,1).ball(.16,-.3,.22,0,Gt,1)),Vo(n,-4.6,-2.6),Vo(n,4.6,-2.6);for(let t of[-4.4,4.4])n.cyl(.1,.12,5,t,.06,-3.3,"#ffffff",8);n.box(9,1.3,.12,0,3.8,-3.3,X).sign("GRAND OPENING",8.8,1.2,X,"#ffffff",0,4.45,-3.2);for(let t=0;t<7;t++)qn(n,-3.9+t*1.3,3+t%2*.8,H,fe(["#2c5d8f",Gt,Nt,"#c86b8a","#ffffff"]),"#2c4a66",fe(["#2c221e","#a5632f","#8b8b8b"]),fe(["#8d5b3c","#f0c9a4","#d79f74"]));for(let t=0;t<60;t++)n.box(.14,.03,.1,Kt()*10-5,.07+(t%3?0:1+Kt()*4),Kt()*6-2.6,fe([X,Gt,Nt,"#ffffff"]))}function Yg(n){n.box(5.6,.2,2.5,-1,.75,0,"#3a4147").box(5.6,2.9,.12,-1,.95,-1.2,"#ffffff").box(5.6,.12,2.5,-1,3.8,0,"#ffffff").box(.12,2.9,2.5,1.8,.95,0,"#ffffff").box(5.6,.7,.12,-1,.95,1.2,Nt).box(5.6,.5,.12,-1,3.35,1.2,Nt).box(.12,2.9,.12,-1,.95,1.2,"#ffffff").slab([[2,.45],[4,.45],[4,1.4],[3.4,2.7],[2,2.7]],2.3,0,0,0,Nt,.07);for(let e of[1.17,-1.17])n.box(.9,.8,.04,2.8,1.6,e,"#2b3f4c");n.slab([[4.01,1.45],[3.46,2.6],[3.52,2.62],[4.06,1.47]],2,.02,0,0,"#2b3f4c"),Yi(n,2.5,1.15),n.sign("MOVING DAY",3.6,.46,Nt,"#ffffff",-1,1.3,1.28),n.slab([[-6.4,0],[-3.8,.85],[-3.8,.97],[-6.4,.12]],1.6,0,0,0,"#cfd6d8");let t=(e,i,s,r)=>n.box(r,r*.8,r,e,i,s,"#c99a5e").box(r+.01,.02,.14,e,i+r*.8,s,"#e9d8b0");t(-3,.95,-.4,1),t(-3,1.75,-.4,.8),t(-1.8,.95,-.5,1.1),t(-.4,.95,-.5,.9),t(-7.4,0,.9,.9),t(-8.4,0,.4,.8),t(-7.5,.72,.9,.7),n.at(-6.6,0,2.7,.3,e=>e.box(2.2,.45,.9,0,.15,0,X).box(2.2,.7,.25,0,.5,-.4,X).box(.25,.55,.9,-1,.4,0,X).box(.25,.55,.9,1,.4,0,X)),n.cyl(.05,.2,1.6,-4.4,0,2.6,Gt,8).cyl(.22,.42,.5,-4.4,1.5,2.6,"#fff3d6",12),qn(n,-5.2,1.2,H/2,"#2c5d8f","#3a4652"),n.at(-4.75,0,1.2,0,e=>e.box(.6,.5,.6,0,.9,0,"#c99a5e")),qn(n,.4,2.2,0,Gt,"#3a4652","#a5632f","#f0c9a4")}function Zg(n){let t="#f0b51f";n.box(8,.8,2.4,0,.7,0,t).slab([[2.6,.7],[4.6,.7],[4.6,1.5],[4.1,2.9],[2.6,2.9]],2.3,0,0,0,"#ffffff",.07).box(1,.9,.04,3.5,1.7,1.17,"#2b3f4c"),n.slab([[4.61,1.55],[4.16,2.8],[4.22,2.82],[4.66,1.57]],2,.02,0,0,"#2b3f4c"),Yi(n,2.9,1.15),Yi(n,1.6,1.15);for(let e of[-3.4,1.8])for(let i of[-2.4,2.4])n.box(.3,.3,2.4,e,.8,i*.55,"#5b666c").cyl(.14,.14,.9,e,.1,i,"#cfd6d8").cyl(.42,.42,.1,e,0,i,"#5b666c");n.cyl(1,1.1,.5,-1.6,1.5,0,"#5b666c",16).box(2.2,1.5,1.5,-2,2,-.3,t).box(1.1,1.4,.8,-.9,2,.9,"#ffffff").box(.8,.8,.04,-.9,2.5,1.32,"#2b3f4c"),n.slab([[-2.2,0],[-1.4,-.2],[10.4,19.6],[9.8,20]],.7,0,3,0,t).slab([[4,9.6],[4.4,9.3],[13.4,24.4],[13,24.7]],.45,0,3,0,"#ffffff").slab([[-1.2,-.4],[-.9,-.6],[3.4,6],[3.1,6.2]],.3,.9,3,0,"#cfd6d8").box(.08,8.4,.08,13.2,19,0,"#2c363d").box(.5,.6,.4,13.2,18.5,0,X),n.at(13.2,13,0,0,e=>{e.slab([[-4,2.6],[0,5.5],[0,5.35],[-3.8,2.6]],.06,0,0,0,"#2c363d").slab([[4,2.6],[3.8,2.6],[0,5.35],[0,5.5]],.06,0,0,0,"#2c363d").box(9,2.6,.5,0,0,0,X).sign(Cn,8.7,2.3,X,"#ffffff",0,1.3,.27);for(let i=0;i<10;i++)e.lamp(.12,-4.2+i*.93,2.72,0)}),qn(n,6.4,2.4,.8,"#f08a24","#3a4652",Gt),qn(n,8,3,-.6,"#f08a24","#3a4652",Gt);for(let[e,i]of[[6,-2],[9.4,1],[6,4.4],[-5.4,2]])n.cone(.3,.8,e,0,i,"#f08a24",10).box(.7,.05,.7,e,0,i,"#f08a24")}var ae=(n,t=18,e=15,i=In)=>n.box(t,.15,e,0,0,0,i),tn="#b58250",Sh="#fbf3e2",Vi="#2f4a5e";function Xi(n,t,e,i,s,r=0,o=-1,a="#ffffff"){n.box(t,.25,e,r,.15,o,s).box(t,3.6,.3,r,.4,o-e/2+.15,i).box(.3,3.6,e,r-t/2+.15,.4,o,i).box(t,.5,.16,r,.4,o+e/2,a).box(.16,.5,e,r+t/2,.4,o,a);let c=Math.round(t/3),l=Math.round(e/3);for(let f=0;f<=c;f++)n.box(.2,3.6,.2,r-t/2+f*t/c,.4,o+e/2,a);for(let f=0;f<l;f++)n.box(.2,3.6,.2,r+t/2,.4,o-e/2+f*e/l,a);n.box(t+.5,.35,.4,r,4,o+e/2,a).box(t+.5,.35,.4,r,4,o-e/2,a).box(.4,.35,e,r+t/2,4,o,a).box(.4,.35,e,r-t/2,4,o,a);for(let f=1;f<c;f++)n.box(.16,.2,e,r-t/2+f*t/c,4.1,o,a);n.room(r,.39,o,t,3.62,e)}var mi=(n,t,e,i,s,r=.4)=>n.at(t,r,e,i,o=>o.box(.55,.45,.55,0,0,0,s).box(.55,.6,.12,0,.45,-.24,s)),No=(n,t,e,i,s,r,o=.4)=>n.at(e,o,i,s,a=>a.box(t,.45,1,0,0,0,r).box(t,.55,.28,0,.45,-.4,r).box(.25,.3,1,-t/2+.12,.45,0,r).box(.25,.3,1,t/2-.12,.45,0,r)),en=(n,t,e,i=.4,s=1)=>n.cyl(.32*s,.24*s,.55*s,t,i,e,"#c97b4a",10).ball(.5*s,t,i+.95*s,e,"#4f9a4a",1).ball(.34*s,t+.2,i+1.4*s,e,"#5fae52",1),Jg=(n,t,e,i,s=.4)=>{n.cyl(.65,.65,.08,t,s+.72,e,"#ffffff",16).cyl(.06,.22,.72,t,s,e,"#55606a",6).cyl(.09,.07,.14,t+.2,s+.8,e,i,8).cyl(.16,.16,.03,t-.22,s+.8,e+.1,"#dfe8ea",10);for(let r=0;r<4;r++)mi(n,t+Math.sin(r*H/2)*1.05,e+Math.cos(r*H/2)*1.05,r*H/2+H,i,s)},Wi=(n,t,e,i,s=.22)=>n.cyl(.02,.02,4.1-e,t,e,i,"#55606a",4).lamp(s,t,e,i),Ho=(n,t,e,i,s,r,o,a)=>n.box(t,1,e,i,s,r,o).box(t+.2,.1,e+.2,i,s+1,r,a);function $g(n,t){ae(n);let e=t?15:11,i=t?10:8,s="#e2a23a";Xi(n,e,i,"#f7e3b4","#d9b27c");let r=-e/2;Ho(n,t?8:5,1,r+(t?5.2:3.6),.4,-1-i/2+1.2,tn,"#ffffff");for(let o=0;o<(t?9:5);o++)n.cyl(.26,.2,.16,r+1.7+o*.86,1.5,-1-i/2+1.2,"#ffffff",10).ball(.2,r+1.7+o*.86,1.72,-1-i/2+1.2,["#e8b26a",X,"#79b34a","#f08a24","#8a5a34"][o%5],1);for(let[o,a]of t?[[-5,-1],[-1.4,-1],[2.2,-1],[-5,2.3],[-1.4,2.3],[2.2,2.3],[5.6,.6]]:[[-3.4,-.6],[0,.8],[3.4,-.6]])Jg(n,o,a,s),Wi(n,o,3,a,.18);if(t){n.box(3,2.4,.5,5.4,.4,-5.5,"#7a4a32").cyl(.6,.6,1.3,5.4,1.5,-4.6,"#cfd6d8",14).box(3.2,1,.8,5.4,.4,-4.6,"#7a4a32");for(let o of[-6,0,6])n.table(o,5.8,.15,s).parasol(o,5.8,s,.15);for(let o of[-8.2,8.2])en(n,o,6.6,.15,1.2);n.sign("BREAKFAST",6,.9,s,"#ffffff",0,4.75,4.1).box(6.2,1.1,.12,0,4.2,4,s)}else n.table(0,5.2,.15,s).parasol(0,5.2,s,.15),en(n,7,4,.15)}function qg(n,t){if(t){ae(n,18,15,"#eaddc2"),n.water(10,5.5,-1,.15,-1).cyl(1.9,1.9,.3,6.7,.15,-4,"#f3ead6",18).cyl(1.5,1.5,.06,6.7,.44,-4,"#7ddbe8",18);for(let e=0;e<5;e++)n.lounger(-6.5+e*2.6,5,.15);n.parasol(-5.2,6,X,.15).parasol(0,6,Nt,.15).parasol(5.2,6,X,.15),n.box(.1,1.2,.1,4.9,.3,-2,"#cfd6d8").box(.1,1.2,.1,4.9,.3,-1.2,"#cfd6d8"),n.palm(-7.8,-5.5,.8,.15).palm(7.8,1,.75,.15);for(let e=0;e<6;e++)n.bush(-4+e*1.5,-6.6,.5,.15,"#e4586a");n.box(1.3,.12,2,-6.8,1,-1,"#ffffff").box(.7,.9,.5,-7.3,.15,-1,"#cfd6d8"),n.box(4.2,.1,2.6,6,.15,-6,tn);for(let e of[4.2,7.8])n.box(.14,2.4,.14,e,.15,-4.9,"#ffffff").box(.14,2.4,.14,e,.15,-7.1,"#ffffff");n.box(4.2,.12,2.7,6,2.5,-6,X),n.slab([[-1.6,0],[1.8,3],[1.8,3.25],[-1.6,.25]],.9,-4,.5,-4.6,"#f0b51f").box(1.2,.14,1.2,-1.6,3.4,-4.6,"#ffffff");for(let e of[-2.1,-1.1])for(let i of[-5.1,-4.1])n.box(.12,3.3,.12,e,.15,i,"#cfd6d8");return}ae(n,18,15,"#eaddc2"),n.water(8,4.4,-1,.15,-1);for(let e=0;e<3;e++)n.lounger(-4+e*2.8,4,.15);n.parasol(-2.6,4.9,Nt,.15).at(0,0,7,0,e=>e.rail(18,0,.15,0,"#ffffff")).at(8.6,0,0,H/2,e=>e.rail(14,0,.15,0,"#ffffff")),n.palm(-7,-4.6,.7,.15)}function Kg(n,t){if(ae(n),!t){Xi(n,11,8,"#dfe6ea","#7d93a3"),n.box(5.4,.12,1.9,0,1.1,-.6,tn).box(3,.7,.3,0,.4,-.6,"#6f4428");for(let e=0;e<4;e++)mi(n,-2.1+e*1.4,-2.1,0,Vi),mi(n,-2.1+e*1.4,.9,H,Vi);n.box(4,2,.1,0,1.4,-4.6,"#24343f").box(3.6,1.6,.02,0,1.6,-4.54,"#dff0f5"),Wi(n,-1.4,3,-.6),Wi(n,1.4,3,-.6),en(n,4.6,-3.8),en(n,-7,4.4,.15);return}Xi(n,16,11,"#dfe6ea","#7d93a3"),n.box(.2,3.4,11,1.2,.4,-1,"#ffffff").box(5.6,.4,2,-3.4,.4,-5,tn).box(5,2.2,.1,-3.4,1.5,-6.2,"#24343f").box(4.6,1.8,.02,-3.4,1.7,-6.14,"#dff0f5").box(.7,1.1,.5,-5.6,.8,-4.6,"#6f4428");for(let e=0;e<4;e++)for(let i=0;i<6;i++)mi(n,-6.6+i*1.25,-2.4+e*1.55,H,e%2?Vi:"#3d6079");n.box(4.2,.12,1.8,4.7,1.1,-3.6,tn).box(2,.7,.3,4.7,.4,-3.6,"#6f4428");for(let e=0;e<3;e++)mi(n,3.4+e*1.3,-5,0,Nt),mi(n,3.4+e*1.3,-2.2,H,Nt);Ho(n,4,.8,4.8,.4,2.6,Vi,"#ffffff");for(let e=0;e<4;e++)n.cyl(.12,.1,.2,3.4+e*.9,1.5,2.6,"#ffffff",8);for(let e of[-5,-2,3.4,6])Wi(n,e,3.2,-1);n.box(7,1.3,.14,0,4.2,4.6,Vi).sign("MEETINGS",6.6,1.1,Vi,"#ffffff",0,4.85,4.7);for(let e of[-7.6,7.6])en(n,e,6,.15,1.2)}function jg(n,t){if(!t){ae(n),n.box(9,4.1,6.4,-1,.15,-3,"#b85c3c"),n.at(-1,0,-3,0,e=>{e.roof(9,6.4,4.2,"#f3ead6").ac(-2,4.7,-1).at(4.5,0,0,H/2,i=>i.win(0,1,.02,2,1.9))}),n.store(5,-2.4,.15,.25,X).door(1.6,.15,.25,"#2f5d46").sign("BISTRO",3.6,.8,"#3a2a22","#ffd98a",-1,4.75,.62),n.table(-4,4,.15,X).table(1,4.6,.15,X).parasol(-4,4,X,.15),en(n,6,2,.15);return}ae(n),n.box(12,4.3,8,-2,.15,-3,"#b85c3c"),n.at(-2,0,-3,0,e=>e.roof(12,8,4.4,"#f3ead6").ac(-3,4.9,-1).cyl(.4,.4,1.4,3,4.9,-2,"#9aa3a6").cyl(.6,.6,.2,3,6.3,-2,"#7b8589").at(6,0,0,H/2,i=>i.win(-1.8,1,.02,1.7,1.9).win(1.8,1,.02,1.7,1.9))),n.store(4.6,-5.4,.15,1.05,X).store(4.6,1.4,.15,1.05,X).door(-2,.15,1.05,"#2f5d46").sign("BISTRO",4.4,1.1,"#3a2a22","#ffd98a",-2,4.95,1.4,0),n.box(17,.1,5.4,0,.15,4.6,"#a98560");for(let e of[-6,-1.5,3,7])n.table(e,4.8,.25,fe([X,Nt]));n.parasol(-6,4.8,X,.25).parasol(3,4.8,X,.25);for(let e of[-8.3,8.3])n.cyl(.08,.08,3.6,e,.15,7,"#3a2a22",6);for(let e=0;e<15;e++)n.lamp(.12,-8.3+e*1.186,3.7-.7*Math.sin(e/14*H),7);n.box(11,.1,7,-2,5.2,-3,tn);for(let e of[-2,2.2])n.table(e,-2,5.3,Gt);for(let e of[-7,3])for(let i of[-5.6,-.4])n.box(.16,2.8,.16,e,5.3,i,"#ffffff");for(let e=0;e<9;e++)n.box(.14,.16,6.2,-7+e*1.25,8.1,-3,"#ffffff");for(let e=0;e<8;e++)n.lamp(.12,-6.4+e*1.25,7.9,-.4)}function Qg(n,t){if(t){ae(n,14,11,"#a98560");for(let e=0;e<13;e++)n.box(.05,.02,11,-6.5+e*1.08,.15,0,"#8a6a48");n.sides(14,11,(e,i,s)=>{e.box(s,.9,.06,0,.15,i-.1,"#a9d9e0").box(s,.1,.14,0,1.05,i-.1,"#ffffff")}),n.box(5.4,1.1,.8,-3.6,.15,-1.8,"#3a2a22").box(5.7,.12,1.1,-3.6,1.25,-1.7,"#f3ead6").box(5.4,2.4,.5,-3.6,.15,-4.6,"#3a2a22");for(let e=0;e<12;e++)n.cyl(.09,.09,.42,-5.9+e*.42,1.4+e%2*.5,-4.25,fe(["#4f9a4a",Gt,X,"#5fb3c4"]),6);for(let e=0;e<4;e++)n.cyl(.26,.26,.1,-5.6+e*1.35,.85,-.6,X).cyl(.05,.15,.7,-5.6+e*1.35,.15,-.6,"#cfd6d8",6);for(let e of[-6.4,-.8])for(let i of[-5,-.2])n.box(.2,3.2,.2,e,.15,i,"#ffffff");for(let e=0;e<9;e++)n.box(.18,.22,5.6,-6.4+e*.7,3.35,-2.6,"#ffffff");n.table(2.6,-2.6,.15,Nt).table(5,1.4,.15,Nt).table(1.6,3,.15,X).parasol(2.6,-2.6,Nt,.15),n.box(4,.45,1,-4.2,.15,4,"#f3ead6").box(4,.9,.3,-4.2,.15,4.6,"#f3ead6").cyl(.6,.6,.4,-4.2,.15,2.4,"#6d7478").lamp(.32,-4.2,.65,2.4);for(let e=0;e<12;e++)n.lamp(.1,-6.4+e*1.16,3.5-.5*Math.sin(e/11*H),5.2);n.cyl(.07,.07,3.4,6.5,.15,5.2,"#ffffff",6).cyl(.07,.07,3.4,-6.5,.15,5.2,"#ffffff",6).palm(5.8,-4.4,.45,.15),n.box(3.4,.12,2.6,3.4,.15,3.6,"#c9a27a").water(2.6,1.6,4.2,.15,4);return}ae(n,14,11,"#a98560"),n.sides(14,11,(e,i,s)=>e.rail(s,0,.15,i-.1,"#ffffff")),n.box(4,1.1,.8,-3.6,.15,-2.6,"#3a2a22").box(4.3,.12,1.1,-3.6,1.25,-2.5,"#f3ead6").parasol(-3.6,-3.4,X,.15);for(let e=0;e<3;e++)n.cyl(.26,.26,.1,-4.9+e*1.3,.85,-1.4,X).cyl(.05,.15,.7,-4.9+e*1.3,.15,-1.4,"#cfd6d8",6);n.table(2.4,-1.6,.15,Nt).table(3.4,2.4,.15,Nt),en(n,-5.6,3.8,.15),en(n,5.8,-4.2,.15)}function tx(n,t){if(t){ae(n,18,15,"#8fbf6b"),n.box(11,.5,9,-2,.15,-2.5,"#a98560").box(9.4,3,7,-2,.65,-2.8,"#f6efe0");for(let e of[-6.6,-3.5,-.5,2.6])n.box(.3,3,.3,e,.65,.8,"#6f4428");for(let e of[-5,-2,1])n.pane(e,2.1,.74,2.2,2.3).box(2.3,.08,.1,e,2.1,.78,"#6f4428").box(.08,2.3,.1,e,.95,.78,"#6f4428");n.taper(13.4,11,1.7,8,5.5,-2,3.65,-2.6,"#35584e").box(7,1.1,4.4,-2,5.3,-2.6,"#f6efe0").taper(9.6,7,1.7,3.6,1.2,-2,6.3,-2.6,"#35584e").box(4,.3,.5,-2,8,-2.6,"#6f4428"),n.cyl(2.7,2.9,.3,5.6,.15,3.6,"#9aa19c",14).cyl(2.4,2.4,.06,5.6,.42,3.6,"#5cc3c9",14);for(let e=0;e<9;e++)n.ball(.35+Kt()*.2,5.6+2.8*Math.cos(e*.7),.35,3.6+2.8*Math.sin(e*.7),"#8b918d",0);for(let e=0;e<5;e++)n.cyl(.6,.6,.1,-2+e*.4,.15,2.8+e*1,"#d9d4c6",9);for(let e=0;e<12;e++){let i=6+e%6*.45,s=-5+(e>5)*.7;n.cyl(.09,.09,4+Kt()*1.4,i,.15,s,"#7fa84a",6).ball(.45,i,4.4+Kt(),s,"#6cae4d",0)}n.box(.7,.9,.7,1.8,.15,5.4,"#9aa19c").lamp(.3,1.8,1.25,5.4).taper(1.2,1.2,.5,.2,.2,1.8,1.5,5.4,"#7f8783"),n.tree(-7,5,.7,.15);return}ae(n,18,15,"#8fbf6b"),n.box(9,.3,7,-1.6,.15,-2.6,tn).box(6,2.9,4.4,-2.6,.45,-3.4,"#a86f42");for(let e=0;e<7;e++)n.box(6.04,.06,4.44,-2.6,.8+e*.38,-3.4,"#8a5832");n.taper(7.4,5.8,1.5,4,.3,-2.6,3.35,-3.4,"#35584e").door(-3.8,.45,-1.16,"#6f4428").win(-1.4,1.5,-1.18,1.2,1,{frame:"#6f4428"}).cyl(.2,.2,1.4,-4.4,4,-4,"#7f8783",8),n.cyl(1.7,1.8,.9,4.6,.15,-1,tn,16).cyl(1.5,1.5,.06,4.6,1,-1,"#7ddbe8",16);for(let e=0;e<4;e++)n.cyl(.55,.55,.1,-2.6+e*.5,.15,1.8+e*1.2,"#d9d4c6",9);n.lamp(.26,1.2,1.1,2.2).box(.5,.8,.5,1.2,.15,2.2,"#9aa19c").tree(-7,4,.7,.15).bush(6.6,4.6,.6,.15)}var ul=(n,t,e)=>n.at(t,.4,e,0,i=>i.box(.8,.22,2,0,0,0,"#2c363d").box(.62,.03,1.7,0,.22,.05,"#59656c").box(.08,1.2,.08,-.36,.2,-.8,"#cfd6d8").box(.08,1.2,.08,.36,.2,-.8,"#cfd6d8").box(.9,.4,.1,0,1.3,-.8,"#2c363d")),wh=(n,t,e)=>n.at(t,.4,e,0,i=>i.add(new be(.42,.42,.12,16).rotateZ(H/2),0,.45,-.5,X).box(.1,.9,.1,0,.2,.35,"#2c363d").box(.3,.1,.4,0,1.1,.35,"#2c363d").box(.1,1,.1,0,.3,-.4,"#cfd6d8").box(.6,.08,.1,0,1.3,-.4,"#2c363d").box(.7,.08,1.3,0,0,0,"#2c363d")),Th=(n,t,e)=>{n.box(2.6,.1,.5,t,.8,e,"#2c363d").box(2.6,.1,.5,t,1.4,e,"#2c363d").box(.1,1.2,.5,t-1.25,.4,e,"#2c363d").box(.1,1.2,.5,t+1.25,.4,e,"#2c363d");for(let i=0;i<2;i++)for(let s=0;s<4;s++)n.box(.42,.24,.34,t-.95+s*.62,.9+i*.6,e,[X,Gt,Nt,Vi][s])};function ex(n,t){ae(n);let e="#dfe8d8";if(!t){Xi(n,11,8,e,"#6d7a80"),ul(n,-3.6,-3),ul(n,-2.1,-3),wh(n,-.2,-3),Th(n,3.4,-4.2),n.box(1.8,.06,.8,.6,.4,.8,Nt).box(1.8,.06,.8,3,.4,.8,X).ball(.45,-3.8,.85,.8,Gt,2),en(n,7,4.4,.15);return}Xi(n,16,11,e,"#6d7a80");for(let i=0;i<5;i++)ul(n,-6.4+i*1.5,-4.4);for(let i=0;i<3;i++)wh(n,2+i*1.3,-4.4);Th(n,-5.6,-.6),n.box(1,.5,2,-2.6,.4,-.4,X).box(2.2,.08,.08,-2.6,1.7,-1.1,"#cfd6d8").box(.08,1.3,.08,-3.3,.4,-1.1,"#2c363d").box(.08,1.3,.08,-1.9,.4,-1.1,"#2c363d");for(let i of[-3.6,-1.6])n.add(new be(.4,.4,.16,14).rotateZ(H/2),i,1.74,-1.1,"#2c363d");n.box(6,.08,6,4.4,.4,.8,"#2c5d8f");for(let i of[2,6.8])for(let s of[-1.6,3.2])n.box(.2,1.5,.2,i,.4,s,i===s?X:"#ffffff");for(let i of[.8,1.2,1.6])n.box(4.8,.06,.06,4.4,i,-1.6,"#ffffff").box(4.8,.06,.06,4.4,i,3.2,"#ffffff").box(.06,.06,4.8,2,i,.8,"#ffffff").box(.06,.06,4.8,6.8,i,.8,"#ffffff");n.cyl(.36,.36,1.2,-.2,1.9,1,X,12).box(.04,1,.04,-.2,3.1,1,"#2c363d");for(let i=0;i<3;i++)n.box(1.8,.06,.8,-6,.4,1.6+i*1,[Nt,Gt,X][i]);for(let i of[-6,-3,0,3,6])n.glow(.2,.08,9,i,3.95,-1);n.box(6,1.3,.14,0,4.2,4.6,X).sign("FITNESS",5.6,1.1,X,"#ffffff",0,4.85,4.7);for(let i of[-7.6,7.6])en(n,i,6,.15,1.2)}function nx(n,t){if(t){ae(n,18,15,ki);for(let e=1;e<4;e++){let i=e*3;n.box(17.4,.4,14.4,0,i,0,"#c4c6c2"),n.sides(17.4,14.4,(s,r,o)=>s.box(o,.9,.2,0,i+.4,r-.1,e===3?Gt:"#e6e4dc"))}for(let e of[-8.3,-2.8,2.8,8.3])for(let i of[-6.8,0,6.8])n.box(.55,9,.55,e,.15,i,"#aeb1ad");for(let e=0;e<6;e++)n.box(.1,.03,4.4,-7+e*2.8,9.4,-4.6,"#ffffff");[[-5.6,X],[0,"#f4f1ea"],[2.8,"#2c5d8f"]].forEach(([e,i])=>n.at(e,9.4,-4.4,H/2,s=>Fe(s,i))),[[-5.4,0],[.2,0],[5.6,0],[-3,1],[3,1]].forEach(([e,i])=>n.at(e,i?3.4:.15,3.4,H/2,s=>Fe(s,fe(["#5a6670","#1d8f94","#e9a820","#ffffff"])))),n.box(3,3.4,3,7,9.4,5.4,"#e6e4dc").box(3.3,.3,3.3,7,12.8,5.4,Gt).sign("P",1.8,1.8,"#2c5d8f","#ffffff",7,11.2,6.94);return}ae(n,18,15,ki);for(let e=0;e<=5;e++)n.box(.12,.03,5,-7+e*2.8,.15,-3,"#ffffff");[[-5.6,X],[-2.8,"#ffffff"],[2.8,"#2c5d8f"]].forEach(([e,i])=>n.at(e,.15,-3,H/2,s=>Fe(s,i)));for(let e of[-7.4,0,7.4])n.box(.3,3.2,.3,e,.15,-5.8,"#cfd6d8");n.slab([[-3.6,0],[3.2,.9],[3.2,1.2],[-3.6,.3]],16,0,0,0,Nt).fixLast(0,3.3,-3),n.box(.24,3,.24,7.6,.15,5,"#cfd6d8").sign("P",1.5,1.5,"#2c5d8f","#ffffff",7.6,3.4,5.2,.16).hedge(12,.8,-1.6,6.6,.15)}function ix(n,t){ae(n,18,15,"#8fcb6b");let e="#a86bc8";if(n.box(t?7:6,3.2,t?7:5.4,-4.8,.15,-3.2,"#fbe3a0"),n.at(-4.8,0,-3.2,0,s=>{let r=t?7:6,o=t?7:5.4;s.hip(r+1,o+1.01,2,.3,0,3.35,0,X).door(-1.4,.15,o/2+.02,Nt).win(1.2,1,o/2+.02,1.7,1.4,{frame:"#ffffff"}).at(r/2,0,0,H/2,a=>a.win(-1.1,1,.02,1.3,1.4).win(1.1,1,.02,1.3,1.4))}),n.cyl(1.7,1.8,.3,3.2,.15,4.4,tn,6).cyl(1.5,1.5,.06,3.2,.4,4.4,"#f0dca4",6).cone(.3,.4,3.4,.45,4.2,"#e2c27c",8).cyl(.16,.12,.3,2.7,.45,4.8,X,8),(s=>{n.at(s,.15,-4.6,0,r=>{for(let o of[-1.8,1.8])r.slab([[-.9,0],[-.75,0],[.08,2.8],[-.08,2.8]],.12,0,0,0,Nt).fixLast(o,0,0).slab([[.9,0],[.75,0],[-.08,2.8],[.08,2.8]].reverse(),.12,0,0,0,Nt).fixLast(o,0,0);r.box(3.8,.14,.14,0,2.75,0,Nt);for(let o of[-.8,.8])r.box(.7,.08,.3,o,.7,0,X).box(.04,2,.04,o-.3,.75,0,"#55606a").box(.04,2,.04,o+.3,.75,0,"#55606a")})})(4.4),t){n.box(7.4,.06,5,3.6,.15,0,"#e9b36b");for(let[s,r]of[[1.4,X],[5,e]]){for(let o of[-.8,.8])for(let a of[-.8,.8])n.box(.16,3.4,.16,s+o,.15,a,"#ffffff");n.box(1.9,.14,1.9,s,1.7,0,Gt).cone(1.6,1.4,s,3.5,0,r,4)}n.box(1.8,.14,.9,3.2,1.7,0,tn),n.at(5,0,1,-H/2,s=>s.slab([[0,0],[2.6,-1.5],[2.6,-1.3],[0,.2]],.8,0,1.75,0,Nt));for(let s=0;s<5;s++)n.box(.7,.08,.12,.2,.4+s*.32,0,"#ffffff");n.cyl(1.6,1.6,.16,-3.2,.3,4.6,"#ffffff",18).cyl(1.62,1.62,.08,-3.2,.4,4.6,e,18);for(let s=0;s<4;s++)n.box(.08,.7,.08,-3.2+Math.cos(s*1.57)*1.2,.46,4.6+Math.sin(s*1.57)*1.2,X);for(let s of[4.6,8])n.box(.16,2.6,.16,s,.15,6.4,"#ffffff");n.box(4.4,1.2,.16,6.3,1.9,6.4,e).sign("KIDS CLUB",4.2,1,e,"#ffffff",6.3,2.5,6.5),Vo(n,-8,1.6,.15)}for(let s=0;s<15;s++)n.box(.7,.9,.12,-8+s*1.15,.15,7.2,[X,Gt,Nt,e][s%4]);n.tree(-7.8,4.6,.7,.15)}function sx(n,t){ae(n);let e=t?"#22394a":"#3f5a53",i=t?"#a5673f":"#c49a6c";if(!t){Xi(n,11,8,e,"#7a4f35",0,-1,"#d9a441"),No(n,2.8,-2.6,-3.4,0,i),No(n,2.8,-2.6,.4,H,i),n.box(1.6,.4,.9,-2.6,.4,-1.5,"#3a2a22"),Ho(n,3,.8,3.2,.4,-3.6,"#3a2a22",Sh);for(let s=0;s<3;s++)n.cyl(.24,.24,.08,2.2+s,1.1,-2.4,i,10).cyl(.04,.14,.7,2.2+s,.4,-2.4,Gt,6);Wi(n,-2.6,2.9,-1.5),Wi(n,3.2,2.9,-3.2),en(n,4.6,1.6),en(n,-7,4.4,.15);return}Xi(n,16,11,e,"#7a4f35",0,-1,"#d9a441"),n.box(6.4,.03,4.6,-4,.4,-.6,"#8c2f3c"),No(n,3.4,-4,-2.6,0,i),No(n,3.4,-4,1.4,H,i),mi(n,-6.6,-.6,H/2,i),mi(n,-1.4,-.6,-H/2,i),n.box(2,.4,1,-4,.4,-.6,"#3a2a22"),Ho(n,5.6,.9,4,.4,-4,"#3a2a22",Sh),n.box(5.6,2.8,.4,4,.4,-6,"#3a2a22");for(let s=0;s<3;s++){n.glow(5.2,.05,.2,4,1.35+s*.7,-5.72);for(let r=0;r<12;r++)n.cyl(.08,.08,.36,1.6+r*.43,1.4+s*.7,-5.72,fe(["#4f9a4a",Gt,X,"#5fb3c4"]),6)}for(let s=0;s<5;s++)n.cyl(.24,.24,.08,1.9+s*1.05,1.1,-2.8,i,10).cyl(.04,.14,.7,1.9+s*1.05,.4,-2.8,Gt,6);n.at(4.6,.4,1.2,-.4,s=>s.slab([[-1.2,0],[1.1,0],[1.1,.7],[.2,1.6],[-1.2,1.5]].map(([r,o])=>[r,-o]),.35,0,0,0,"#1c2328"));{let s=n.b.pop();s.applyMatrix4(n.m.clone().invert()),s.computeBoundingBox();let r=s.boundingBox.getCenter(new O);s.translate(-r.x,-r.y,-r.z),s.rotateX(-H/2),s.translate(4.6,1.3,1.2),s.applyMatrix4(n.m),n.b.push(s)}n.box(.12,.8,.12,3.8,.4,.7,"#1c2328").box(.12,.8,.12,5.4,.4,.7,"#1c2328").box(.12,.8,.12,4.6,.4,2,"#1c2328").box(1.7,.08,.4,4.6,1.2,2.5,"#ffffff").box(1,.5,.45,4.6,.4,3.2,"#1c2328");for(let[s,r]of[[-4,-.6],[3,-3.4],[5,-3.4],[4.6,1.2]])Wi(n,s,3,r,.28);n.box(7,1.2,.14,0,4.2,4.6,"#22394a").sign("LOUNGE",6.6,1,"#22394a","#f3d58c",0,4.8,4.7);for(let s of[-7.6,7.6])n.topiary(s,6,.9,.15)}function rx(n,t){if(!t){ae(n),n.box(16,4.4,10,0,.15,-2,"#e9e4d8").box(16.3,.4,10.3,0,4.5,-2,Oe),n.at(0,4.9,-2,0,r=>{r.add(new be(4.6,4.6,14.6,20,1,!1,0,H).rotateZ(H/2).scale(1,.62,1),0,0,0,"#5f8fae");for(let o=0;o<7;o++)r.add(new Ze(4.65,.13,5,16,H).scale(1,.62,1).rotateY(H/2),-7.2+o*2.4,0,0,"#ffffff")});for(let r=0;r<7;r++)r!==3&&n.pane(-6.6+r*2.2,2.3,3.06,1.8,3.2).box(.2,4.2,.4,-7.7+r*2.2,.15,3.1,Oe);n.box(4.4,.35,3,0,3.7,4.4,Oe).pane(0,1.7,3.07,2.4,2.8).box(.1,2.8,.1,0,.3,3.12,"#ffffff").sign("BALLROOM",4.2,.8,Oe,"#ffffff",0,4.5,5.6,.1);for(let r of[-7.5,-5,5,7.5])n.box(1.4,.7,1.4,r,.15,5.8,"#c9c1b0").bush(r,5.8,.75,.7,"#ffffff");n.sides(16,10,(r,o,a)=>{for(let c of[-3,0,3])r.win(c,1.3,o+.02,1.6,1.9)},"n");return}ae(n,18,15,"#e7dcc6");let e="#f1e3c6",i="#ffffff",s="#d9a441";n.box(16,7,10,0,.15,-2,e).box(16.3,.9,10.3,0,.15,-2,"#cdb88d").box(17,.5,11,0,7,-2,i).box(16,.8,10,0,7.5,-2,e).box(16.4,.2,10.4,0,8.3,-2,i),n.at(0,0,-2,0,r=>{r.sides(16,10,(o,a,c,l)=>{let f=l==="s"||l==="n"?5:3;for(let h=0;h<f;h++){let u=(h-(f-1)/2)*3;l==="s"&&!u||o.arch(u,1.2,a+.03,1.8,3.4,i).box(.4,6,.25,u+1.5,.9,a+.05,i).box(.4,6,.25,u-1.5,.9,a+.05,i)}}),r.cyl(3.9,4.1,1.6,0,8.4,0,i,24);for(let o=0;o<12;o++)r.at(0,0,0,o*H/6,a=>a.pane(0,9.2,4.12,1.1,1));r.dome(3.9,0,10,0,"#4f9187");for(let o=0;o<8;o++)r.at(0,10,0,o*H/4,a=>a.add(new Ze(3.92,.08,5,12,H/2),0,0,0,s));r.finial(0,13.8,0,1.1).glow(15.8,.1,.1,0,6.88,5.4);for(let o of[-7.6,7.6])for(let a of[-4.6,4.6])r.finial(o,8.5,a,.9)});for(let r of[-2.6,2.6])n.cyl(.3,.35,4.6,r,.5,5,i,12);n.box(7,.35,3,0,.15,4.6,i).box(6.6,.7,3,0,5.1,4.4,i).box(6.8,.2,3.2,0,5.8,4.4,s).arch(0,.5,3.06,2,2.8,s).lamp(.34,0,4.3,4.4).sign("BALLROOM",5,.6,e,"#6b4a1e",0,5.45,5.94).box(2.4,.05,3,0,.16,6,"#8c2f3c");for(let r of[-7.4,-5,5,7.4])n.topiary(r,5.6,.8,.15)}var Oo=["#e4586a","#f0b429","#ffffff","#a86bc8","#f08aa8"],dl=(n,t,e,i,s,r=.15,o=1.7)=>{n.box(t,.4,e,i,r,s,"#a8653f").box(t-.2,.06,e-.2,i,r+.38,s,"#5a3d2a");for(let a=0;a<t*e*o;a++){let c=i+(Kt()-.5)*(t-.4),l=s+(Kt()-.5)*(e-.4),f=.2+Kt()*.35;n.cyl(.03,.03,f,c,r+.42,l,"#3f8a4d",4).ball(.15+Kt()*.07,c,r+.5+f,l,fe(Oo),0)}},ox=(n,t,e,i,s,r,o=9)=>{for(let a=0;a<=o;a++){let c=a/o;n.lamp(.1,t+(i-t)*c,r-.6*Math.sin(c*H),e+(s-e)*c)}};function ax(n,t){let e="#c27a55";if(!t){ae(n,18,15,"#7cbc5b"),n.box(11,.1,8,-1,.15,-1,e);for(let r=0;r<10;r++)n.box(11,.02,.06,-1,.25,-4.6+r*.8,"#a8643f");for(let r=0;r<5;r++)n.cyl(.6,.6,.08,-1+Math.sin(r)*.3,.15,3.8+r*.85,"#d9d4c6",9);for(let r=0;r<10;r++)n.box(.1,2.6,.08,-6+r*1.1,.2,-5.1,"#ffffff");for(let r=0;r<4;r++)n.box(10.1,.1,.08,-1,.7+r*.6,-5.06,"#ffffff");for(let r=0;r<34;r++)n.ball(.24+Kt()*.2,-6+Kt()*10,.5+Kt()*2.3,-4.95,r%3?"#4f9a4a":fe(Oo),0);dl(n,1.3,7,-7.4,-1),dl(n,1.3,7,5.4,-1),n.table(-3.6,-1.8,.25,"#2f5d46").table(1.6,-2,.25,"#2f5d46").table(-1,1.4,.25,"#2f5d46").parasol(-3.6,-1.8,"#2f5d46",.25).tree(7.4,-5,.8,.15);for(let[r,o]of[[-6.2,2.8],[4.2,2.8]])n.cyl(.07,.07,3.5,r,.15,o,"#2c363d",6);ox(n,-6.2,2.8,4.2,2.8,3.6,11),n.cyl(.12,.3,.9,6.4,.15,4.6,"#e9e4da",10).cyl(.65,.3,.22,6.4,1.05,4.6,"#e9e4da",16).cyl(.52,.52,.03,6.4,1.25,4.6,"#5cc3d6",16);for(let r=0;r<5;r++)n.bush(-7.6+r*1.1,6.4,.42,.15,fe(Oo));return}ae(n,18,15,"#7cbc5b");let i="#eadfc6",s="#ffffff";n.hedge(17.4,.7,0,-7,.15).hedge(.7,13.4,-8.5,0,.15).hedge(6,.7,-5.7,7,.15).hedge(6,.7,5.7,7,.15),n.box(2.2,.06,14,0,.15,.2,i).box(16.2,.06,2,0,.15,.6,i).cyl(3.2,3.2,.07,0,.15,.6,i,28),n.at(-4.9,0,-3.7,0,r=>{r.cyl(2.7,2.8,.4,0,.15,0,"#e9e4da",8).box(1.4,.2,.7,1.6,.15,2.2,"#e9e4da");for(let o=0;o<8;o++){let a=(o+.5)*H/4;r.cyl(.11,.11,2.8,2.35*Math.sin(a),.5,2.35*Math.cos(a),s,8),o!==0&&r.at(0,0,0,o*H/4,c=>c.box(1.8,.08,.08,0,1.3,2.2,s).box(1.8,.5,.04,0,.6,2.2,s))}r.cyl(2.8,2.8,.25,0,3.3,0,s,8).cone(3.1,1.9,0,3.55,0,"#4f9187",8).finial(0,5.3,0,.8).lamp(.22,0,3,0),r.cyl(.5,.5,.08,0,1.2,0,s,12).cyl(.06,.16,.7,0,.5,0,"#55606a",6)}),n.at(4.7,0,-3.4,0,r=>{let o=new be(1,1,.1,26);o.scale(3.2,1,2.3),r.add(o,0,.2,0,"#4fb0cf");for(let a=0;a<20;a++){let c=a*H/10;r.ball(.32+Kt()*.16,3.25*Math.cos(c),.4,2.35*Math.sin(c),fe(["#9aa19c","#8b918d","#b0b5ae"]),0)}for(let[a,c]of[[-2,.6],[-1.4,-1],[2,.9],[1.8,-.7]])r.cyl(.4,.4,.03,a,.27,c,"#4f9a4a",10).ball(.14,a,.38,c,"#f08aa8",0);r.slab([[-2.9,0],[-1.4,.75],[0,1],[1.4,.75],[2.9,0],[2.9,-.2],[1.4,.55],[0,.8],[-1.4,.55],[-2.9,-.2]].reverse(),1.3,0,0,0,X);{let a=r.b[r.b.length-1];a.applyMatrix4(r.m.clone().invert()),a.rotateY(H/2),a.translate(0,.3,0),a.applyMatrix4(r.m)}for(let a of[-.6,.6])for(let c of[-2.2,-1.1,0,1.1,2.2])r.box(.1,.8,.1,a,1.2-c*c*.16,c,X)}),n.cyl(1.5,1.6,.5,0,.2,.6,"#e9e4da",20).cyl(1.25,1.25,.05,0,.67,.6,"#4fb0cf",20).cyl(.3,.5,1,0,.6,.6,"#e9e4da").cyl(.75,.2,.3,0,1.6,.6,"#e9e4da",14).finial(0,1.8,.6,.8);for(let[r,o]of[[-5.4,3.9],[5,3.9]])dl(n,4.8,2.6,r,o,.15,2.2),n.topiary(r,o,.7,.5);for(let r=0;r<4;r++){let o=3.6+r*1.1;n.box(.14,2.7,.14,-1.35,.15,o,s).box(.14,2.7,.14,1.35,.15,o,s).at(0,2.8,o,0,a=>a.add(new Ze(1.35,.09,5,12,H),0,0,0,s));for(let a=0;a<11;a++){let c=a*H/10;n.ball(.22+Kt()*.14,1.4*Math.cos(c),2.85+1.4*Math.sin(c),o+(Kt()-.5)*.7,a%2?"#4f9a4a":fe(Oo),0)}}for(let[r,o]of[[-2.7,2.2],[2.7,2.2],[-2.7,-1],[2.7,-1]])n.cyl(.06,.12,1.6,r,.15,o,"#2c363d",6).lamp(.2,r,1.95,o);for(let r of[-1,1])n.at(r*7.3,.2,.6,-r*H/2,o=>{o.box(1.8,.1,.5,0,.4,0,tn).box(1.8,.5,.08,0,.6,-.26,tn).box(.1,.4,.5,-.8,0,0,"#2c363d").box(.1,.4,.5,.8,0,0,"#2c363d")})}var pl=(n,t,e)=>{n.cyl(.05,.3,1.7,t,.15,e,"#55606a",8);for(let i=0;i<3;i++)for(let s=0;s<4;s++)n.at(t,.65+i*.45,e,s*H/2+.4,r=>r.box(.34,.3,.03,0,0,.24,fe([X,Gt,Nt,"#ffffff","#5fb3c4"])))},fr=(n,t,e,i,s,r,o)=>n.box(t,t*.8,t,e,i,s,r).box(t+.03,t*.82,t*.18,e,i,s,o).box(t*.18,t*.82,t+.03,e,i,s,o).ball(t*.14,e-t*.12,i+t*.9,s,o,1).ball(t*.14,e+t*.12,i+t*.9,s,o,1);function cx(n,t){let e="#2f4a5e";if(!t){ae(n),n.box(8.4,3.7,6.4,0,.15,-2,Gi).box(8.6,.8,6.6,0,.15,-2,e),n.at(0,0,-2,H/2,i=>i.slab([[-3.9,0],[3.9,0],[0,2.7]],9.4,0,3.8,0,X));for(let i=0;i<9;i++)n.at(-4.2+i*1.05,0,-2,H/2,s=>s.slab([[-3.98,.05],[0,2.86],[3.98,.05],[3.8,-.03],[0,2.66],[-3.8,-.03]],.1,0,3.8,0,"#b8321f"));n.at(-1.6,0,1.4,0,i=>{i.box(4.2,.9,1.2,0,.15,.3,e).box(4.4,.16,1.4,0,1.05,.3,"#ffffff").pane(0,2.1,.92,3.9,1.9).box(4.4,.2,1.4,0,3.05,.3,"#ffffff");for(let r of[-2,-.7,.7,2])i.box(.12,1.9,.14,r,1.15,.92,"#ffffff");i.at(2.02,0,.3,H/2,r=>r.pane(0,2.1,.02,1.1,1.9));let s=7;for(let r=0;r<s;r++)i.slab([[0,0],[1.3,-.6],[1.3,-.85],[0,-.2]],4.6/s,0,0,0,r%2?X:"#ffffff").fixLast(-2.3+(r+.5)*4.6/s,4,.8)}),n.door(2.6,.15,1.24,X).lamp(.16,3.7,2.8,1.5),n.at(0,0,-2,H/2,i=>i.win(0,1.5,4.22,1.8,1.4)),n.box(3.6,.9,.14,2.2,3.1,1.95,e).sign("GIFTS",3.4,.75,e,"#ffdf95",2.2,3.55,2.04),n.box(1.4,3,1.1,-2.4,4.2,-3.2,"#a8553f").box(1.6,.2,1.3,-2.4,7.2,-3.2,Gi),pl(n,5.4,2.4),fr(n,.8,-5.6,.15,1.6,Nt,Gt),fr(n,.55,-5.4,.15,2.7,Gt,X),n.box(1.5,.05,1.2,2.6,.15,2.4,"#8c2f3c"),en(n,4.2,1.9,.15,.9),n.tree(-7.2,-4,.7,.15);return}ae(n),n.box(15,4.6,9,0,.15,-2.2,Gi).box(15.3,.8,9.3,0,.15,-2.2,e).box(15.6,.4,9.6,0,4.7,-2.2,"#ffffff").box(15,.1,9,0,5.1,-2.2,"#8b8f90").at(0,0,-2.2,0,i=>{i.sides(15.6,9.6,(s,r,o)=>{s.box(o,.7,.2,0,5.05,r-.1,e)}),i.at(7.5,0,0,H/2,s=>{for(let r of[-2.6,0,2.6])s.arch(r,1.2,.03,1.6,1.9,"#ffffff")}).at(0,0,0,H,s=>{for(let r of[-5,-1.7,1.7,5])s.win(r,1.4,4.52,1.8,1.9)})});for(let i of[-5,5])n.store(4.4,i,.75,2.4,X,"#ffffff",2.4);n.box(5.6,7.2,3,0,.15,1.6,"#ffffff").pane(0,2.4,3.13,4.4,3.9).pane(0,5.6,3.13,4.4,1.6);for(let i of[-2.2,-.75,.75,2.2])n.box(.14,6.2,.16,i,.4,3.16,e);n.box(4.6,.3,.2,0,4.4,3.18,e).add(new be(2.8,2.8,3.2,22,1,!1,-H/2,H).rotateX(-H/2),0,7.35,1.6,"#8fc4d4").at(0,7.35,0,0,i=>{for(let s of[.02,1.6,3.2])i.add(new Ze(2.85,.13,5,20,H),0,0,s,"#ffffff");for(let s=1;s<6;s++){let r=-2.8+s*.933;i.box(.07,Math.sqrt(2.8*2.8-r*r),.05,r,0,3.22,e)}}),n.box(6.4,1.3,.3,0,5.1,3.5,e).box(6.6,.12,.4,0,6.4,3.5,Gt).box(6.6,.12,.4,0,5,3.5,Gt).sign("GIFTS",6,1.1,e,"#ffdf95",0,5.75,3.67);for(let i=0;i<9;i++)n.lamp(.12,-2.8+i*.7,6.62,3.6);n.at(4.8,5.2,-3,0,i=>{i.cyl(1.9,2.2,.8,0,0,0,tn,20).cyl(1.95,1.95,.15,0,.8,0,Gt,20).cyl(1.7,1.7,.12,0,.95,0,"#ffffff",20).cyl(.34,.44,1.9,.3,1,0,"#ffffff",12).cyl(.4,.42,.4,.3,1.5,0,X,12).cyl(.36,.38,.4,.3,2.3,0,X,12).cone(.5,.5,.3,3,0,X,12).pine(-.8,.1,.3,1).pine(.2,-1,.24,1),i.lamp(.2,.3,2.95,0);for(let s=0;s<10;s++)i.at(0,2.35,0,s*H/5,r=>r.add(new Ze(1.85,.035,4,20,H*1.32).rotateZ(-H*.16),0,0,0,"#d5eef5"));for(let s=0;s<26;s++){let r=Kt()*6.28,o=Kt()*1.4;i.ball(.07,o*Math.cos(r),1.3+Kt()*2.2,o*Math.sin(r),"#ffffff",0)}}),n.ac(-4.6,5.2,-4),pl(n,-3.3,4.6),pl(n,3.3,4.6),fr(n,1.1,-7,.15,4.4,X,Gt),fr(n,.7,-5.9,.15,5.2,Nt,"#ffffff"),fr(n,.6,-6.9,1.03,4.4,Gt,X),n.box(2.6,.05,3,0,.15,5,"#8c2f3c"),Vo(n,7,4.6,.15);for(let i of[-1.9,1.9])n.topiary(i,6.3,.7,.15)}var lx={bfast:["Breakfast room",$g],pool:["Pool",qg],conf:["Meeting rooms",Kg],dine:["Restaurant",jg],roof:["Rooftop bar",Qg],spa:["Spa",tx],gym:["Gym",ex],park:["Parking garage",nx],kids:["Kids club",ix],lounge:["Executive lounge",sx],ball:["Ballroom",rx],garden:["Garden terrace",ax],shop:["Gift shop",cx]},Sl={motelWorn:["Worn motel","Starter",n=>vh(n,!1)],motelNew:["Refreshed motel","Starter",n=>vh(n,!0)],inn:["Corner inn","Starter",xg],business:["Business hotel","Starter",_g],grand:["Palace hotel","Old money",yg],chateau:["Chateau","Old money",Mg],manor:["Country manor","Old money",vg],gatehouse:["Gatehouse inn","Old money",Ug],skybridge:["Sky pool towers","Modern",Sg],stacked:["Stacked boutique","Modern",wg],designMotel:["Design motel","Modern",Dg],deco:["Art deco tower","City style",Tg],corner:["Corner hotel","City style",Eg],walkUp:["Walk-up hotel","City style",Ng],resort:["Beach tower","Resort",bg],palazzo:["Mediterranean palace","Resort",Ag],lodge:["Mountain lodge","Alpine",Cg],skiInn:["Ski inn","Alpine",Rg],summitLodge:["Summit lodge","Alpine",Ig],bungalows:["Beach bungalows","Resort",Og],officeShop:["Rooms above a shop","Your office",Fg],officeFloor:["A floor downtown","Your office",Bg],towerRent:["Tower, rented","Your office",n=>Mh(n,!1)],towerOwn:["Tower, bought","Your office",n=>Mh(n,!0)],bank:["Bank","Places",zg],chalet:["Ski chalet","Places",Pg],clockHall:["Clock hall","Places",Lg],ballpark:["Ballpark","Places",kg],auction:["Auction house","Places",Hg],cityHall:["City hall","Places",Vg],library:["Library you gave","Places",Gg],hospital:["Hospital wing you gave","Places",Wg],ribbon:["Ribbon cutting","Big moments",Xg],moving:["Moving day","Big moments",Yg],signLift:["Your sign goes up","Big moments",Zg],...Object.fromEntries(Object.entries(lx).flatMap(([n,[t,e]])=>[[n,[t,"Add-ons",i=>e(i,!1)]],[n+"2",[t+", improved","Add-ons",i=>e(i,!0)]]])),cafe:["Coffee house","Buildings",n=>{ae(n,12,14),n.box(10,7.6,9,0,.15,-1.5,"#5b7f86").box(10.2,.4,9.2,0,4,-1.5,"#f3ead6"),n.at(0,0,-1.5,0,t=>t.roof(10,9,7.7,"#f3ead6").grid(10,9,4.2,1,3,{gap:3,ww:1.5,wh:1.8}).ac(-2,8.2,-1)),n.store(4.6,-2.2,.15,3.05,"#8a5a34").store(1.9,3.8,.15,3.05,"#8a5a34").door(1.55,.15,3.05,"#8a5a34").sign("COFFEE",4,.8,"#3a2a22","#fff3cf",-2,4.75,3.2),n.table(-3.6,5,.15,"#8a5a34").table(0,5.2,.15,"#8a5a34").parasol(-3.6,5,"#8a5a34",.15),n.cyl(.6,.45,1.1,3.4,8.8,1.6,"#ffffff",16).cyl(.5,.5,.05,3.4,9.85,1.6,"#6b3f22",16).add(new Ze(.32,.09,6,12),4.1,9.35,1.6,"#ffffff").box(1.6,.15,1.6,3.4,8.65,1.6,"#8a5a34"),n.bush(4.8,4.2,.5,.15,"#f0b429")}],shops:["Row of shops","Buildings",n=>{ae(n,26,15),[[-8.5,8,7.4,"#d98f6c",X,"BOOKS"],[0,9,10.4,"#e8d7b4",Nt,"MARKET"],[8.6,8.2,7.4,"#8fa7b5","#2c5d8f","FLOWERS"]].forEach(([t,e,i,s,r,o],a)=>n.at(t,0,-1.5,0,c=>{c.box(e,i,10,0,.15,0,s).box(e+.1,.4,10.1,0,3.9,0,"#f3ead6").grid(e,10,4.1,i>9?2:1,3,{gap:2.4,ww:1.2,wh:1.7,on:"sn"+(a===2?"e":a?"":"w")}).roof(e,10,i+.1,"#f3ead6"),c.ac(Kt()*3-1.5,i+.55,-2),c.store(e-2.6,-.9,.15,5.05,r).door(e/2-1,.15,5.05,r).sign(o,3.6,.7,r,"#ffffff",-.6,4.65,5.2)}));for(let t=0;t<4;t++)n.box(1,.5,.7,6+t*1.2,.15,5.6,"#8a5a34").bush(6+t*1.2,5.6,.4,.6,["#e4586a","#f0b429","#ffffff","#a86bc8"][t]);for(let t=0;t<3;t++){n.box(1,.7,.8,-2.6+t*1.2,.15,5.6,"#a98560");for(let e=0;e<6;e++)n.ball(.17,-2.9+t*1.2+e%3*.3,.95,5.45+(e>2)*.3,[X,"#f08a24","#79b34a"][t],0)}}],townhouses:["Townhouses","Buildings",n=>{ae(n,26,15),["#b8674a","#d9b778","#8f5a48","#a9b5a0"].forEach((t,e)=>n.at(-9.6+e*6.4,0,-1.5,0,i=>{let s=10.6+e%2*.8;i.box(6.3,s,10,0,.15,0,t).box(6.4,.9,10.1,0,.15,0,"#cfc4b0").box(6.5,.5,10.4,0,s,0,"#f3ead6").box(6,.2,9.6,0,s+.5,0,"#777d80");for(let r=0;r<3;r++)r?i.win(-1.7,1.9+r*3.2,5.02,1.2,1.8).win(1.7,1.9+r*3.2,5.02,1.2,1.8):i.win(1.3,1.9,5.02,1.8,1.9).box(2.2,.4,.4,1.3,1.4,5.3,"#6f4428").bush(.8,5.4,.3,1.7,"#e4586a").bush(1.8,5.4,.3,1.7,"#e4586a"),i.at(0,0,0,H,o=>o.win(-1.5,1.9+r*3.2,5.02,1.2,1.6).win(1.5,1.9+r*3.2,5.02,1.2,1.6));i.door(-1.7,1.2,5.05,fe([X,"#2f5d46",Oe])).box(2.2,.3,1,-1.7,3.8,5.4,"#f3ead6");for(let r=0;r<4;r++)i.box(1.7,.28,.4,-1.7,.15+(3-r)*.26,5.2+r*.4,"#d9d2c5").box(1.7,(3-r)*.26,.4,-1.7,.15,5.2+r*.4,"#c9c1b2");i.box(.9,1.7,.9,2,s+.5,-3,"#8f4731").lamp(.14,-.75,3,5.3),e===3&&i.at(0,0,0,H/2,r=>{for(let o=0;o<3;o++)r.win(-2,1.9+o*3.2,3.17,1.2,1.7).win(2,1.9+o*3.2,3.17,1.2,1.7)})}));for(let t of[-6.4,0,6.4])n.tree(t,6,.7,.15)}],office:["Office tower","Buildings",n=>{ae(n,20,18);let t=14;n.box(15,t*3.1+5,13,0,.15,-1,"#4b7c98").box(16,4.6,14,0,.15,-1,"#dfe8ea"),n.at(0,0,-1,0,e=>{e.sides(15,13,(i,s,r)=>{let o=Math.round(r/1.9);for(let a=0;a<t;a++){i.box(r+.2,.28,.3,0,5+a*3.1,s,"#dfe8ea");for(let c=0;c<o;c++)i.pane((c-(o-1)/2)*r/o,6.8+a*3.1,s+.04,r/o-.25,2.4)}for(let a=0;a<=o;a++)i.box(.14,t*3.1,.26,-r/2+a*r/o,5,s,"#dfe8ea")}),e.roof(15,13,t*3.1+5.1,"#dfe8ea").ac(-3,t*3.1+5.6,-2).ac(0,t*3.1+5.6,-2).box(5,2.4,4,3.6,t*3.1+5.5,-1,"#b7c4c8").cyl(.08,.14,7,4,t*3.1+7.9,-1,X,6).lamp(.2,4,t*3.1+15,-1),e.sides(16,14,(i,s,r)=>{for(let o=0;o<4;o++)i.pane((o-1.5)*r/4,2.4,s+.04,r/4-.5,3.6)})}),n.box(5,.3,2.6,0,3.6,7.2,Oe);for(let e of[-7.5,7.5])n.box(2,.6,2,e,.15,7.7,"#c9c1b0").tree(e,7.7,.65,.6)}],flats:["Apartments","Buildings",n=>{ae(n,22,17,"#8fbf6b"),n.box(22,.06,3,0,.15,6.9,In).box(18,19.4,11,0,.15,-1.5,"#e2c9a6").box(18.2,.8,11.2,0,.15,-1.5,"#b99a70"),n.at(0,0,-1.5,0,t=>{t.grid(18,11,.6,6,3.15,{gap:3,ww:1.4,wh:1.7,on:"enw"}).roof(18,11,19.5,"#a5583c").ac(3,20,-2);for(let e=0;e<6;e++)for(let i=0;i<5;i++){let s=-7.2+i*3.6,r=.5+e*3.15;!e&&i===2||(e&&i%2===0?(t.box(3.1,.2,1.5,s,r,6.2,"#f7f0e2").rail(3,s,r+.2,6.85,"#a5583c").pane(s,r+1.3,5.54,1.9,2.2).box(.08,2.2,.1,s,r+.2,5.56,"#fff"),Kt()>.4&&t.bush(s+1,6.4,.3,r+.2,fe(["#e4586a","#f0b429"]))):t.win(s,r+1,5.52,1.4,1.7))}t.cyl(1.7,1.7,2.6,-5.5,21,-1.5,"#a98560",14).add(new cn(2,1.2,14),-5.5,24.2,-1.5,"#6f5a44");for(let[e,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.box(.2,1.4,.2,-5.5+e,19.8,-1.5+i,"#6f4428");t.door(-.55,.3,5.6,"#2f5d46").door(.55,.3,5.6,"#2f5d46").box(3.6,.3,1.8,0,2.9,6.3,"#a5583c")}),n.tree(-9,6,.8,.15).tree(9,6,.75,.15)}],gas:["Gas station","Buildings",n=>{ae(n,24,17,ki),n.box(9,3.9,6.5,-6,.15,-4.6,"#f3ead6").box(9.4,.8,6.9,-6,4,-4.6,X).ac(-7,4.8,-5).pane(-7.4,2,-1.3,4.4,2.4).box(.1,2.4,.1,-7.4,.8,-1.27,"#fff").door(-3.4,.15,-1.25,Oe).sign("SNACKS",3.6,.6,X,"#fff3cf",-6.6,4.4,-1.13),n.box(14,.9,8,3.6,5,2.4,"#ffffff").box(14.1,.35,8.1,3.6,5.15,2.4,X);for(let t of[-.6,7.8]){n.box(.5,4.9,.5,t,.15,2.4,"#cfd6d8").box(3.4,.2,1.4,t,.15,2.4,"#d9d2c5");for(let e of[-1,1])n.box(.8,1.7,.7,t+e,.35,2.4,X).box(.6,.5,.74,t+e,1.2,2.4,"#24343f");n.lamp(.25,t+1.5,4.95,2.4).lamp(.25,t-1.5,4.95,2.4)}n.at(3.4,.15,4.6,0,t=>Fe(t,"#2c5d8f")),n.box(.3,6,.3,10.8,.15,7,"#cfd6d8").box(2.6,2.6,.3,10.2,5.5,7,"#ffffff").sign("GAS",2.4,1.4,X,"#ffffff",10.2,7.2,7.17,.34)}],sedan:["Car","Vehicles",n=>Fe(n,X)],taxi:["Taxi","Vehicles",n=>{Fe(n,"#f0b51f"),n.box(.35,.25,.9,-.2,1.62,0,"#ffffff");for(let t of[.97,-.97])for(let e=0;e<12;e++)n.box(.18,.14,.02,-1.2+e*.2,.78+e%2*.14,t,"#22272c")}],shuttle:["Hotel shuttle","Vehicles",n=>{n.slab([[-2.9,.4],[2.9,.4],[2.95,1.3],[2.3,2.5],[2.1,2.6],[-2.9,2.6]],2.1,0,0,0,"#ffffff",.08).box(5.7,.35,2.14,0,.85,0,Nt);for(let t of[1.07,-1.07])for(let e=0;e<5;e++)n.box(.85,.8,.04,-2.3+e*.98,1.5,t,"#2b3f4c");n.slab([[2.96,1.35],[2.36,2.42],[2.42,2.44],[3,1.37]],1.8,.02,0,0,"#2b3f4c"),Yi(n,1.9,1.05),n.box(.06,.22,.4,2.97,.8,.7,"#fff7d6").box(.06,.22,.4,2.97,.8,-.7,"#fff7d6").box(2.4,.3,1.5,-.6,2.6,0,"#cfd6d8").brand("STARLITE",2.6,.34,Nt,"#ffffff",0,1.03,1.1)}],truck:["Delivery truck","Vehicles",n=>{n.box(4.4,2.5,2.2,-1.1,.75,0,"#f3ead6").box(4.42,.4,2.22,-1.1,1.6,0,"#e07a2e").slab([[1.2,.45],[3,.45],[3.05,1.3],[2.5,2.3],[1.2,2.3]],2,0,0,0,"#e07a2e",.07);for(let t of[1.02,-1.02])n.box(.8,.7,.04,1.9,1.4,t,"#2b3f4c");n.slab([[3.06,1.35],[2.56,2.2],[2.62,2.22],[3.11,1.37]],1.7,.02,0,0,"#2b3f4c").box(6,.25,1.8,-.2,.5,0,"#3a4147"),Yi(n,2,1.05)}],guest:["Guest with suitcase","People",n=>{Fo(n,"#e9a820","#2c4a66","#6b4026","#c68a5e"),n.box(.42,.6,.24,.55,.1,.1,X).box(.05,.5,.05,.42,.7,.1,"#55606a").box(.05,.5,.05,.68,.7,.1,"#55606a").box(.3,.05,.05,.55,1.18,.1,"#55606a").cyl(.33,.33,.04,0,1.68,0,"#f3e2b8",14).cyl(.2,.22,.16,0,1.7,0,"#f3e2b8",12)}],bellhop:["Bellhop with cart","People",n=>{Fo(n,X,"#24303a","#2c221e","#8d5b3c"),n.cyl(.17,.17,.16,0,1.68,0,X,12).box(.06,.5,.02,0,.92,.19,Gt),n.at(1.4,0,0,0,t=>{t.box(1.5,.1,.8,0,.22,0,"#8c2f3c");for(let e of[-.7,.7]){t.cyl(.035,.035,1.4,e,.3,0,Gt,6);for(let i of[-.3,.3])t.ball(.11,e*.85,.11,i,"#22272c",1)}t.add(new Ze(.7,.035,5,14,H),0,1.7,0,Gt).box(.55,.5,.4,-.3,.32,0,"#2c5d8f").box(.45,.36,.4,.32,.32,0,"#a98560").box(.4,.3,.35,-.25,.82,0,Nt)})}],housekeeper:["Housekeeper with cart","People",n=>{Fo(n,Nt,Nt,"#8b8b8b","#f0c9a4"),n.box(.36,.5,.05,0,.72,.27,"#ffffff").at(1.3,0,0,0,t=>{t.box(1.2,.8,.6,0,.2,0,"#e6e4dc").box(1.24,.06,.64,0,1,0,"#8b9498").box(.45,.28,.45,-.3,1.06,0,"#ffffff").box(.4,.2,.4,.3,1.06,0,"#a9d9e0").cyl(.05,.05,.3,.1,1.06,.2,"#5fae52",6).box(.3,.7,.5,.75,.3,0,"#e9a820");for(let e of[-.45,.45])t.ball(.1,e,.1,.25,"#22272c",1).ball(.1,e,.1,-.25,"#22272c",1)})}],tree:["Street tree","Street",n=>n.box(2.2,.12,2.2,0,0,0,"#8a6a48").tree(0,0,1,.1)],palm:["Palm","Street",n=>n.palm(0,0,1)],pine:["Pine","Street",n=>n.pine(0,0,1)],lamp:["Street lamp","Street",n=>n.cyl(.22,.3,.5,0,0,0,"#2c363d").cyl(.07,.1,4.4,0,.5,0,"#2c363d",8).box(1.8,.08,.08,0,4.7,0,"#2c363d").cyl(.1,.26,.22,-.85,4.45,0,"#2c363d").cyl(.1,.26,.22,.85,4.45,0,"#2c363d").lamp(.22,-.85,4.36,0).lamp(.22,.85,4.36,0).ball(.13,0,5,0,Gt)],bench:["Bench and planter","Street",n=>{for(let t=0;t<4;t++)n.box(2.2,.07,.13,0,.48,-.22+t*.16,"#a8713f");for(let t=0;t<3;t++)n.box(2.2,.13,.06,0,.66+t*.18,-.33,"#a8713f");for(let t of[-.9,.9])n.box(.08,.48,.6,t,0,0,"#2c363d").box(.08,.7,.07,t,.48,-.37,"#2c363d");n.box(1.1,.6,.9,2,0,0,"#c9c1b0").bush(2,0,.55,.55,"#e4586a")}],fountain:["Fountain","Street",n=>{n.cyl(3.8,4,.8,0,0,0,"#efe6d3",28).cyl(3.4,3.4,.06,0,.76,0,"#4fb9d3",28).cyl(.4,.7,1.7,0,.7,0,"#efe6d3",14).cyl(1.8,.5,.5,0,2.3,0,"#efe6d3",20).cyl(1.6,1.6,.04,0,2.79,0,"#7fd3e4",20).cyl(.2,.35,1,0,2.7,0,"#efe6d3").cyl(.8,.25,.35,0,3.6,0,"#efe6d3",16).ball(.26,0,4.15,0,Gt);for(let t=0;t<8;t++){let e=t*H/4;n.at(0,0,0,e,i=>i.slab([[1.7,2.7],[2.2,2.5],[2.5,1.7],[2.6,.8],[2.45,.8],[2.3,1.7],[2.05,2.35],[1.7,2.55]],.16,0,0,0,"#c9eff6"))}}],busstop:["Bus stop","Street",n=>{n.box(5,.12,2,0,0,0,In);for(let t of[-2.2,2.2])n.box(.12,2.6,.12,t,.12,-.8,"#2c363d").box(.12,2.6,.12,t,.12,.5,"#2c363d");n.box(5,.14,1.9,0,2.7,-.1,Nt).box(4.2,1.9,.05,0,.5,-.82,"#a9d9e0").box(2.8,.1,.5,-.5,.55,-.5,"#a8713f").box(.1,.45,.4,-1.6,.12,-.5,"#2c363d").box(.1,.45,.4,.6,.12,-.5,"#2c363d").box(.1,3.2,.1,2.9,0,.7,"#2c363d").sign("BUS",.9,.7,"#2c5d8f","#ffffff",2.9,2.9,.77,.14)}],hydrant:["Hydrant and mailbox","Street",n=>{n.cyl(.2,.22,.7,0,0,0,X).dome(.21,0,.7,0,X).cyl(.28,.28,.07,0,.1,0,X).box(.62,.16,.16,0,.4,0,"#cfd6d8"),n.box(.75,1,.65,1.6,.25,0,"#2c5d8f").add(new be(.325,.325,.75,14,1,!1,0,H).rotateZ(H/2),1.6,1.25,0,"#2c5d8f").box(.5,.07,.05,1.6,1.1,.33,"#16283a");for(let t of[1.3,1.9])for(let e of[-.25,.25])n.box(.07,.25,.07,t,0,e,"#16283a")}],crane:["Tower crane","Building work",n=>{n.box(5,.8,5,0,0,0,"#aeb1ad");let t="#f0b51f",e=(i,s,r)=>{for(let o=0;o<i;o++)r(o,s)};for(let i of[-.7,.7])for(let s of[-.7,.7])n.box(.18,34,.18,i,.8,s,t);for(let i=0;i<17;i++)for(let s=0;s<4;s++)n.at(0,.8+i*2,0,s*H/2,r=>r.box(1.4,.1,.1,0,0,.7,t).slab([[-.7,0],[-.58,0],[.7,2],[.58,2]],.08,0,0,.7,t));n.box(2.4,.5,2.4,0,34.8,0,"#55606a").box(1.6,1.9,1.5,1.3,35.3,1.2,"#ffffff").pane(1.3,36.4,1.98,1.2,1),n.box(26,.16,.16,10,35.4,.6,t).box(26,.16,.16,10,35.4,-.6,t).box(24,.16,.16,9,37,0,t);for(let i=0;i<13;i++)n.slab([[0,0],[.14,0],[1,1.6],[.86,1.6]],.1,-2.8+i*2,35.4,.3,t).slab([[1,1.6],[1.14,1.6],[2,0],[1.86,0]],.1,-2.8+i*2,35.4,.3,t).box(.1,.1,1.2,-2.8+i*2,35.4,0,t);n.box(.3,4.6,.3,0,35.3,0,t).box(7,.3,1.4,-5,35.3,0,t).box(2.4,2.2,1.6,-7.4,33.4,0,"#8b9498").slab([[0,0],[.1,0],[15,-2.8],[14.8,-2.8]],.08,0,39.8,0,"#3a4147").slab([[0,0],[-.1,0],[-7.6,-4.2],[-7.4,-4.2]],.08,0,39.8,0,"#3a4147").box(.07,14,.07,17,21.4,0,"#3a4147").box(1,.5,.5,17,21,0,X).box(3.6,.3,.5,17,19.6,0,"#d8553e").lamp(.22,0,40.1,0)}],site:["Hotel being built","Building work",n=>{me(n,"#b89a72");for(let t=0;t<5;t++)if(n.box(26,.4,14,0,.15+t*3.3,-3,"#c4c6c2"),t<4)for(let e=0;e<6;e++)for(let i of[-9,-3,3])n.box(.6,3,.6,-12+e*4.8,.5+t*3.3,i,"#aeb1ad");for(let t=0;t<6;t++)for(let e of[-9,-3,3])for(let i of[-.15,.15])n.box(.06,1.5,.06,-12+t*4.8+i,13.7,e,"#a5583c");for(let t=0;t<5;t++)n.box(4,2.9,.3,-9.6+t*4.8,.55,-9.7,"#d98f6c").box(4,2.9,.3,-9.6+t*4.8,.55,3.7,t%2?"#d98f6c":"#e8d7b4");for(let t=0;t<3;t++)n.box(4,2.9,.3,-9.6+t*4.8,3.85,3.7,"#d98f6c");for(let t=0;t<=8;t++)for(let e of[5,6.4])n.cyl(.07,.07,15,-13+t*3.25,.15,e,"#e07a2e",6);for(let t=1;t<5;t++)n.box(26.4,.14,1.4,0,t*3,5.7,"#b48a5e").box(26.4,.08,.08,0,t*3+1.1,6.4,"#e07a2e");for(let t=0;t<4;t++)n.slab([[0,0],[.12,0],[3.25,3],[3.13,3]],.08,-13+t*6.5,.15+t*3,6.5,"#e07a2e");n.sides(41,31,(t,e,i)=>{for(let s=0;s<i/4-1;s++)t.box(3.9,1.6,.12,-i/2+2.1+s*4,.15,e,s%2?"#ffffff":Nt)}),n.box(6,2.7,2.6,15.5,.15,6,"#2c5d8f").box(6.1,.2,2.7,15.5,2.85,6,"#ffffff").at(15.5,0,6,0,t=>t.win(-1.5,1.1,1.32,1.3,1).door(1.5,.15,1.32,"#ffffff")),n.add(new cn(2.4,1.7,10),-15,1,10.5,"#d9b778").box(3,.9,1.6,-9,.15,11,"#a5583c").box(2.6,.8,1.4,-9,1.05,11,"#b8674a");for(let t=0;t<6;t++)n.box(5,.2,.3,0,.15+Math.floor(t/3)*.25,10.5+t%3*.5,"#c99a5e")}]};function Yi(n,t,e){for(let i of[-t,t])for(let s of[-e,e])n.add(new be(.4,.4,.24,14).rotateX(H/2),i,.4,s-Math.sign(s)*.08,"#22272c").add(new be(.2,.2,.26,10).rotateX(H/2),i,.4,s-Math.sign(s)*.07,"#cfd6d8")}function Fe(n,t){n.slab([[-2.15,.35],[2.15,.35],[2.2,.75],[1.95,.98],[1.05,1.08],[-1.7,1.12],[-2.15,1]],1.86,0,0,0,t,.08).slab([[-1.65,1.05],[1.15,1.05],[.5,1.62],[-1.15,1.62]],1.62,0,0,0,"#2b3f4c",.05).box(1.55,.07,1.5,-.33,1.63,0,t).box(.09,.55,1.68,-.3,1.07,0,t),Yi(n,1.35,.92);for(let e of[-.62,.62])n.box(.07,.16,.36,2.22,.68,e,"#fff7d6").box(.07,.16,.36,-2.22,.78,e,"#b3261a");n.box(.08,.14,1.7,2.2,.4,0,"#cfd6d8")}function Fo(n,t,e,i,s){for(let r of[-.11,.11])n.box(.17,.68,.2,r,.05,0,e).box(.18,.08,.3,r,0,.04,"#2a2422");n.cyl(.2,.26,.62,0,.7,0,t,10).ball(.2,0,1.52,0,s,2).add(new Fi(.215,12,6,0,H*2,0,H*.5),0,1.54,-.03,i);for(let r of[-.3,.3])n.cyl(.065,.06,.55,r,.72,.03,t,7).ball(.07,r,.7,.03,s,1)}var Oh={motelWorn:1,motelNew:1,inn:2,business:3,gatehouse:1,manor:2,grand:3,chateau:3,designMotel:1,stacked:2,skybridge:3,walkUp:1,corner:2,deco:3,bungalows:1,palazzo:2,lodge:2,resort:3,skiInn:1,summitLodge:3};function Fh(n){n.forEach((t,e)=>{typeof t!="string"&&(Sl[t.id]=[t.name,"City style of its own",t.draw],Oh[t.id]=e+1,zh[t.id]=t.wall,t.roof&&(xl[t.id]=t.roof))})}var Eh={roof:[0,.14,0,14,3.4,11,.5],roof2:[0,.14,0,14,3.6,11,.55],park:[0,.14,-3,17,3.2,7,.4],park2:[0,.14,0,17.3,8.9,14.3,.45]},Ex=Object.entries(Sl).map(([n,[t,e]])=>({id:n,name:t,group:e,size:Oh[n]})).sort((n,t)=>n.group===t.group&&n.size&&t.size?n.size-t.size:0);function Pn(n){Bo=11+n.length*97+n.charCodeAt(0);let t=new Ue;return Sl[n][2](t),Eh[n]&&t.room(...Eh[n]),t.done(n)}var fx={round:null,square:[[-2,0],[2,0],[2,4.4],[-2,4.4]],cut:[[-1.1,0],[1.1,0],[2.1,1],[2.1,3.4],[1.1,4.4],[-1.1,4.4],[-2.1,3.4],[-2.1,1]],lean:[[-2.3,0],[1.5,0],[2.3,4.4],[-1.5,4.4]],peak:[[-2,0],[2,0],[2,3.6],[1.1,4.7],[-1.1,4.7],[-2,3.6]],tilt:[[-2,.15],[2,-.15],[2,4.1],[-2,4.4]]};function Go(n,t=1){let e=fx[n.plate]||Array.from({length:20},(l,f)=>{let h=f*H/10,u=Math.cos(h),d=Math.sin(h);return[2.1*Math.sign(u)*Math.abs(u)**.55,2.2+2.2*Math.sign(d)*Math.abs(d)**.55]}),i=new Ue;i.box(1.5,.3,1.5,0,0,0,"#c9c1b0").box(.45,3.4,.45,0,0,0,"#2c363d").at(0,3.2,0,0,l=>l.slab(e.map(([f,h])=>[f*1.09,2.2+(h-2.2)*1.09]),.5,0,0,0,"#ffffff"));let s=i.done("plate"),r=new As(new Zn(e.map(l=>new ot(...l)))),o=r.attributes.position,a=r.attributes.uv;for(let l=0;l<o.count;l++)a.setXY(l,o.getX(l)/5+.5,(o.getY(l)+.3)/5);r.translate(0,3.2,.27);let c=new Me(r,Uh(1,1,(l,f,h)=>{l.fillStyle=n.color,l.fillRect(0,0,f,h),n.mark&&gl(l,n.mark,f/2,h*.5,f*.054,"#ffffff")}));return c.name="sign",c.receiveShadow=!0,s.add(c),s.rotation.y=H/4,s.scale.setScalar(t),s}function ur(n,t){let e=new Set;if(n.traverse(i=>{let s=i.userData.sign;if(!s||!s.kind)return;let r=s.kind==="hotel",o=String((r?t.name:t.company||t.name)||s.text).toUpperCase();r&&s.h>s.w*1.6&&(o=o.replace(/^THE /,"")),r||(o=s.text.replace(Cn,o));let a=r||s.bg===X||s.bg===Oe;i.material=Dh({...s,text:o,bg:a&&t.color||s.bg,fg:a?"#ffffff":s.fg,logo:a?t.mark:null}),r||e.add(i.parent)}),t.color)for(let i of e)/^(office|tower|signLift)/.test(i.name)&&Bh(i.getObjectByName("body"),X,t.color);return n}function Bh(n,t,e){let i=n.geometry=n.geometry.clone(),s=i.attributes.color,r=new Xt(t),o=new Xt(e);for(let a=0;a<s.count;a++){let c=s.getX(a)/r.r;c>.5&&c<1.02&&Math.abs(s.getY(a)-r.g*c)<.012&&Math.abs(s.getZ(a)-r.b*c)<.012&&s.setXYZ(a,Math.min(1,o.r*c),Math.min(1,o.g*c),Math.min(1,o.b*c))}}var zh={motelWorn:"#b9a88b",motelNew:Gi,inn:"#a9573d",business:"#c96a35",gatehouse:"#d8cbb0",manor:"#a4553f",grand:"#ecd9b2",chateau:"#e9e2d2",designMotel:"#b27a45",stacked:"#b27a45",skybridge:"#2d4a5c",walkUp:"#8f4a3a",corner:"#9c4a38",deco:"#e6d6b4",bungalows:"#fff6e3",palazzo:"#f2c99a",lodge:jn,skiInn:jn,summitLodge:jn,resort:Nt},Vh=(n,t,e)=>{let i=n.getObjectByName("body");return Bh(i,zh[t],e),i.userData.own=1,n};function Hh(n){let t=n.getObjectByName("body"),e=t.geometry=t.geometry.clone(),i=e.attributes.color;t.userData.own=1;for(let s=0;s<i.count;s++){let r=i.getX(s),o=i.getY(s),a=i.getZ(s),c=(r+o+a)/3*.62;i.setXYZ(s,r*.5+c*.5,o*.5+c*.47,a*.5+c*.4)}return n}function Wo(n){n.traverse(t=>{t.name==="sign"&&t.material!==t.userData.shared&&(bl.delete(t.material),t.material.map.dispose(),t.material.dispose())})}var An={w:71.6,d:36.8,x:14.8,z:0};var hx=.78,Gh=n=>[28.7+n%2*14.5,.15,-12+Math.floor(n/2)*12],xl={inn:[0,17.4,-3,.74],business:[-3,59.1,-5,1],corner:[9,36.2,-2.4,.78],stacked:[-2,53.8,-7,.76],skybridge:[14,83.8,-7,.68],grand:[12,37.3,-9,.8]};var Ah={},Ch=n=>{let t=(Ah[n]=Ah[n]||Pn(n)).clone();return t.traverse(e=>{e.name==="sign"&&(e.userData.shared=e.material)}),t};function ux(n){Bo=77;let t=new Ue;t.box(29.4,.15,An.d,35.9,0,0,Rn).box(42.2,.14,(An.d-32)/2,0,0,17.2,In).box(42.2,.14,(An.d-32)/2,0,0,-17.2,Rn).box(.5,.8,An.d-.4,50.4,.1,0,"#3f8a4d");for(let e=0;e<6;e++)if(!n.has(e)){let[i,s,r]=Gh(e);t.tree(i-3+e%3*2,r-1,.85,s,1).bush(i+3.4,r+2,.6,s,fe(["#e4586a","#ffffff","#f0b429"]))}return t.done("strip")}function Wh(n,t=[],e=[],i=null){let s=new ze,r=new Set;s.name="plot-"+n;let o=Ch(n);o.name="hotel",s.add(o);let a=0;for(let c of t){let l=Ch(e.includes(c)?c+"2":c);if(l.name="addon-"+c,c==="roof"&&xl[n]){let[f,h,u,d]=xl[n];l.position.set(f,h,u),l.scale.setScalar(d)}else{if(a>5)continue;let[f,h,u]=Gh(a);if(r.add(a++),l.position.set(f,h,u),l.scale.setScalar(hx),c==="roof"){l.position.y+=4.3,l.scale.setScalar(.86);let d=new Ue;d.box(12.2,4.3,9.6,f,h,u,"#d9cdb6").box(12.6,.3,10,f,h+4.05,u,"#ffffff").door(f-3.6,h,u+4.84,X);for(let x of[-.8,2,4.6])d.win(f+x,h+1.2,u+4.83,1.6,1.7);d.at(f+6.1,0,u,H/2,x=>x.win(-2,h+1.2,.03,1.6,1.7).win(2,h+1.2,.03,1.6,1.7)),s.add(d.done("terrace"))}}s.add(l)}if(s.add(ux(r)),i){ur(o,i);let c=Go(i);if(c.position.set(-19.2,.14,17),s.add(c),i.flag){let l=Go({plate:"square",...i.flag},.72);l.name="flag",l.position.set(-14.6,.14,17),s.add(l)}}return s}var ee={Group:ze,Mesh:Me,InstancedMesh:Di,Points:mo,PointsMaterial:ir,LineSegments:po,LineBasicMaterial:nr,Object3D:Se,Color:Xt,Vector2:ot,Vector3:O,Matrix4:te,BufferGeometry:pe,BufferAttribute:Ce,Float32BufferAttribute:kt,MeshStandardMaterial:Je,MeshBasicMaterial:pi,Shape:Zn,Path:Ts,ShapeGeometry:As,ExtrudeGeometry:Es,BoxGeometry:Ve,CylinderGeometry:be,ConeGeometry:cn,SphereGeometry:Fi,IcosahedronGeometry:Jn,PlaneGeometry:xn,CircleGeometry:Ni,RingGeometry:wo,TorusGeometry:Ze,LatheGeometry:So,TubeGeometry:To,CatmullRomCurve3:rr,DoubleSide:mn,AdditiveBlending:Kr};var xi=[-86,0,86],re=n=>-128+51*n,Ae=-184,wl=[2,0,1],bn=(n,t,e)=>Math.max(t,Math.min(e,n)),Px=(n,t,e)=>n+(t-n)*e,Lx=(n,t,e)=>{let i=bn((e-n)/(t-n),0,1);return i*i*(3-2*i)},dx=(n,t)=>Math.sin(n*.051+t*.023)*Math.cos(t*.047-n*.019)+.5*Math.sin(n*.13+1.7)*Math.cos(t*.117),dr=(n=9)=>()=>(n=n*16807%2147483647)/2147483647,kh=(n,t="x")=>{let e=new Ue;return n(e),e.done(t)},pr=n=>kh(n).getObjectByName("body").geometry;function Ux({x0:n=-588,x1:t=504,z0:e=-602,z1:i=546,step:s=14,parts:r=3,height:o,tint:a,skip:c}){let l=new ee.Group,f=new ee.Color,h=[],u=Math.round((t-n)/s),d=Math.round((i-e)/s),x=(_,m)=>{let p=n+_*s,b=e+m*s;return[p,o(p,b)-.12,b]};for(let _=0;_<r;_++)for(let m=0;m<r;m++){let p=[],b=[[],[],[],[]],v=(I,D,T)=>{let S=(I[0]+D[0]+T[0])/3,N=(I[2]+D[2]+T[2])/3;if(c&&c(S,N))return;let G=(I[1]+D[1]+T[1])/3,V=(Math.max(I[1],D[1],T[1])-Math.min(I[1],D[1],T[1]))/s,W=.95+.05*dx(S*3,N*3);p.push(...I,...D,...T),b.forEach((Q,k)=>{f.set(a(k,S,N,G,V));for(let st=0;st<3;st++)Q.push(f.r*W,f.g*W,f.b*W)})};for(let I=Math.floor(u*_/r);I<Math.floor(u*(_+1)/r);I++)for(let D=Math.floor(d*m/r);D<Math.floor(d*(m+1)/r);D++){let T=x(I,D),S=x(I,D+1),N=x(I+1,D+1),G=x(I+1,D);v(T,S,N),v(T,N,G)}if(!p.length)continue;let y=new ee.BufferGeometry;y.setAttribute("position",new ee.Float32BufferAttribute(p,3)),y.computeVertexNormals();let L=b.map(I=>new ee.Float32BufferAttribute(I,3));y.setAttribute("color",L[0]);let R=new ee.Mesh(y,new ee.MeshStandardMaterial({vertexColors:!0,roughness:.96}));R.receiveShadow=!0,R.userData.dress=L,l.add(R),h.push(R)}return l.look=_=>{for(let m of h)m.geometry.setAttribute("color",m.userData.dress[_])},l}function Xh(n,t=190){let e=new Map,i=new ee.Object3D,s=new ee.Vector3;return{add(r,o=0,a=0,c=0,l=.2,f=1){typeof r=="string"&&(r=Pn(r)),i.position.set(o,l,a),i.rotation.set(0,c,0),i.scale.setScalar(f),i.updateMatrix();for(let h of r.children){if(h.name==="sign"){let x=new ee.Mesh(h.geometry,h.material);x.name="sign",x.applyMatrix4(i.matrix),x.receiveShadow=!0,n.add(x);continue}let u=h.geometry.clone().applyMatrix4(i.matrix);u.computeBoundingSphere(),s.copy(u.boundingSphere.center);let d=[h.name,Math.floor(s.x/t),Math.floor(s.z/t)].join();e.has(d)||e.set(d,[]),e.get(d).push(u)}return this},kit(r,o,a,c,l,f){return this.add(kh(r),o,a,c,l,f)},done(){for(let[r,o]of e){let a=r.split(",")[0],c=o.length>1?$n(o):o[0];if(a==="lit"){let f=c.index.array.slice(),h=f.length/6,u=dr(h+3),d=Array.from({length:h},(x,_)=>_);for(let x=h-1;x>0;x--){let _=Math.floor(u()*(x+1));[d[x],d[_]]=[d[_],d[x]]}d.forEach((x,_)=>c.index.array.set(f.subarray(x*6,x*6+6),_*6))}let l=new ee.Mesh(c,En[a]);if(l.name=a,l.castShadow=a==="body"||a==="lamps",l.receiveShadow=a!=="lit",n.add(l),o.length>1)for(let f of o)f.dispose()}e.clear()}}}function Dx(n,t,e,{cell:i=220,material:s=En.body,shadow:r=!0}={}){let o=Array.isArray(t)?t:[t],a=new Map,c=new ee.Object3D,l=new ee.Color,f=[];for(let h of e){let u=Math.floor(h[0]/i)+","+Math.floor(h[2]/i);a.has(u)||a.set(u,[]),a.get(u).push(h)}for(let h of a.values()){let u=new ee.InstancedMesh(o[0],s,h.length);h.forEach(([d,x,_,m=1,p=0,b],v)=>{c.position.set(d,x,_),c.rotation.set(0,p,0),Array.isArray(m)?c.scale.set(...m):c.scale.setScalar(m),c.updateMatrix(),u.setMatrixAt(v,c.matrix),b&&u.setColorAt(v,l.set(b))}),u.castShadow=r,u.receiveShadow=!0,u.computeBoundingSphere(),n.add(u),f.push(u)}return{meshes:f,look(h){if(o.length>1)for(let u of f)u.geometry=o[h]},show(h){for(let u of f)u.visible=h}}}function Nx(n,t,e,{material:i=En.body,colors:s}={}){let r=new ee.InstancedMesh(t,i,e),o=new ee.Object3D;if(r.frustumCulled=!1,o.rotation.order="YXZ",n.add(r),s){let a=new ee.Color;for(let c=0;c<e;c++)r.setColorAt(c,a.set(s[c%s.length]))}r.set=(a,c,l,f,h=0,u=1,d=0,x=0)=>{o.position.set(c,l,f),o.rotation.set(x,h,d),Array.isArray(u)?o.scale.set(...u):o.scale.setScalar(u),o.updateMatrix(),r.setMatrixAt(a,o.matrix)},r.flush=()=>{r.instanceMatrix.needsUpdate=!0};for(let a=0;a<e;a++)r.set(a,0,-500,0,0,0);return r}function Ox(n,{n:t=220,color:e="#ffffff",size:i=3,speed:s=8,wind:r=0,opacity:o=.9,high:a=130}={}){let c=dr(5),l=new ee.BufferGeometry,f=new Float32Array(t*3);for(let u=0;u<t;u++)f.set([(c()-.5)*300,c()*a,(c()-.5)*300],u*3);l.setAttribute("position",new ee.BufferAttribute(f,3));let h=new ee.Points(l,new ee.PointsMaterial({color:e,size:i,sizeAttenuation:!1,transparent:!0,opacity:o,depthWrite:!1}));return h.frustumCulled=!1,n.add(h),h.fall=(u,d,x)=>{if(!h.visible)return;h.position.set(d,0,x);let _=l.attributes.position;for(let m=0;m<t;m++){let p=_.getY(m)-u*s*(.8+m%5*.1),b=_.getX(m)+u*r;p<0&&(p+=a),b>150&&(b-=300),_.setXYZ(m,b,p,_.getZ(m))}_.needsUpdate=!0},h}var Fx=(n,t="#24303a",e="#f0c9a4",i)=>pr(s=>{s.box(.42,.8,.3,0,0,0,t).cyl(.24,.33,.75,0,.75,0,n,6).ball(.24,0,1.68,0,e,0).ball(.25,0,1.8,-.04,"#4a3427",0),i&&i(s)}),Bx=(n,{trunk:t="#7a5636",bare:e=!1,tall:i=1}={})=>pr(s=>{let r=Array.isArray(n)?n:[n];if(s.cyl(.16,.3,2.4*i,0,0,0,t,5),e){for(let o=0;o<5;o++)s.at(0,2*i,0,o*1.26,a=>a.slab([[0,0],[.16,0],[1.3,2.3],[1.2,2.35]],.12,0,0,0,t));return}s.ball(1.6,0,3.4*i,0,r[0],0).ball(1.2,.8,4.2*i,-.3,r[1]||r[0],0).ball(1.1,-.7,4.3*i,.4,r[2]||r[0],0)}),zx=(n="#2f7350",t="#286546")=>pr(e=>{e.cyl(.2,.26,1.4,0,0,0,"#6b4a30",5);for(let i=0;i<3;i++)e.cone(2.1-i*.55,2.7,0,1+i*1.6,0,i%2?n:t,7)}),Vx=(n="#3f9a56",t="#58b566",e=7)=>pr(i=>{i.cyl(.17,.3,e,0,0,0,"#a98560",5);for(let s=0;s<9;s++){let r=new ee.BufferGeometry,o=s%3*.12,a=[[0,.1,0],[1.6,.75-o,.5],[1.6,.75-o,-.5],[3.5,-.75-o*3,0],[1.6,1-o,0]],c=[0,1,4,0,4,2,1,3,4,4,3,2];r.setAttribute("position",new ee.Float32BufferAttribute(c.flatMap(l=>a[l]),3)),r.computeVertexNormals(),r.rotateY(s*.698+.2),i.add(r,0,e,0,s%2?n:t)}});function Hx(n,t,e=.85){let i=new ee.Mesh(typeof t=="function"?pr(t):t,new ee.MeshBasicMaterial({vertexColors:!0}));return i.power=s=>{i.material.color.setScalar(s),i.visible=s>0},i.power(e),n.add(i),i}function Gx(n,t,e=.5){let i=[],s=[],r=new ee.Color,o=[[0,1],[.3,.62],[.6,.22],[1,0]],a=(f,h,u,d,x,[_,m])=>{i.push(f+Math.cos(x)*d*_,u,h+Math.sin(x)*d*_),m*=e,s.push(r.r*m,r.g*m,r.b*m)};for(let[f,h,u,d,x=.35]of t){r.set(d);for(let _=0;_<18;_++)for(let m=0;m<3;m++){let p=_*Math.PI/9,b=p+Math.PI/9,v=o[m],y=o[m+1];for(let[L,R]of[[b,v],[b,y],[p,y],...m?[[b,v],[p,y],[p,v]]:[]])a(f,h,x,u,L,R)}}let c=new ee.BufferGeometry;c.setAttribute("position",new ee.Float32BufferAttribute(i,3)),c.setAttribute("color",new ee.Float32BufferAttribute(s,3));let l=new ee.Mesh(c,new ee.MeshBasicMaterial({vertexColors:!0,transparent:!0,blending:ee.AdditiveBlending,depthWrite:!1}));return l.visible=!1,n.add(l),l}var Tl={order:[0,1,2],styles:[["starter","modern","city"],["city","modern","old","starter"],["resort","old","resort","modern"]],spots:n=>({bank:[n(1)[0]-14,n(1)[1],27],club:[Ae-11,re(4)+25,22],hall:[Ae-13,re(2),44],exchange:[Ae-20,re(0),53],auction:[Ae+14,re(0),24],deals:[Ae+13,re(1)-8,17],home:[Ae-20,re(1)-8,19]}),gifts:n=>({school:[n(0)[0]+18,n(0)[1]],library:[n(2)[0]-16,n(2)[1]],wing:[n(1)[0]+15,n(1)[1]]}),build:px};function px({town:n,scene:t,slab:e,streets:i,put:s,again:r,seeded:o,block:a}){e(1400,900,0,-284,"#86b566",-.1);let c=i();e(1400,8,0,170,"#d8d0c1",.25,.8),e(1400,34,0,190,"#efdfb4",.05,.8),e(1400,6,0,208,"#dfcf9f",-.3,.8);let l=e(1400,700,0,556,"#2f93b5",-.9,.4),f=e(1400,1.2,0,211.4,"#e8f6f8",-.6,.4);r("office",Ae-20,re(0)),s("auction",Ae+14,re(0)),r("townhouses",Ae-20,re(1)-8),r("shops",Ae+13,re(1)-8),r("townhouses",Ae-20,re(1)+9),r("cafe",Ae+6,re(1)+9),r("bench",Ae+20,re(1)+9),s("cityHall",Ae-13,re(2)),r("fountain",Ae+23,re(2)),s("ballpark",Ae-11,re(4)+25),s("gas",a(0)[0]-21,a(0)[1]+6),r("flats",a(0)[0]-20,a(0)[1]-9),s("bank",a(1)[0]-14,a(1)[1]),r("shops",a(2)[0]+21,a(2)[1]-6);for(let x=0;x<90;x++){let _=o()*560-320,m=-170-o()*90;r(x%4?"tree":"pine",_,m,0,n,0)}for(let x=0;x<46;x++)r(x%5?"tree":"pine",156+o()*110,-150+o()*300,0,n,0);for(let x of[12,21,30])r("tree",a(2)[0]+x,a(2)[1]+12);for(let x=0;x<17;x++)r("palm",-232+x*24,170,x,n,.3);for(let x=0;x<6;x++)for(let _ of xi)r("lamp",_+36,re(x)+18.4);r("busstop",4,re(1)+33,Math.PI),r("busstop",60,re(3)+33,Math.PI);let h=new Ue;{let x=["#d63d2a","#1d8f94","#e9a820","#2c5d8f"];for(let _=0;_<26;_++){let m=-225+_*14+o()*6,p=184+o()*14;Math.abs(m+60)>9&&h.parasol(m,p,x[_%4],.05).lounger(m+1.7,p+.6,.05).lounger(m-1.7,p+.6,.05)}h.box(11,.7,74,-60,.2,212,"#b48a5e");for(let _=0;_<9;_++)h.box(.6,5,.6,-65,-4,182+_*8.4,"#7a5a3a").box(.6,5,.6,-55,-4,182+_*8.4,"#7a5a3a");h.box(9,4,9,-60,.9,242,"#fbf0da").hip(11,11.01,3,.2,-60,4.9,242,"#1d8f94").lamp(.4,-60,4.3,247.6);for(let _=0;_<18;_++)h.ball(2+o()*2.4,112+o()*26,-.4,212+o()*18,_%2?"#8b918d":"#a3a8a2",0);h.cyl(4.4,4.8,1.4,125,.6,220,"#c9c1b0",20).cyl(3.1,3.9,8,125,2,220,"#ffffff",20).cyl(2.7,3.1,5,125,10,220,"#d63d2a",20).cyl(2.3,2.7,5,125,15,220,"#ffffff",20).cyl(3.1,3.1,.5,125,20,220,"#2c363d",20).cyl(1.6,1.6,2.6,125,20.5,220,"#dff0f5",14).lamp(1.1,125,21.8,220).cone(2.2,2,125,23.1,220,"#d63d2a",16)}n.add(h.done("shore"));let u=new ee.Group;t.add(u);let d=[[-150,262,2],[30,246,-1.5],[70,300,1.8]].map(([x,_,m],p)=>{let b=new Ue;b.slab([[-6,1.6],[6.4,1.9],[4.6,0],[-5.4,0]],3.4,0,0,0,p===2?"#24415c":"#ffffff",.1).box(4,1.2,2.2,-2,1.7,0,p===2?"#ffffff":"#c4452f"),p<2?b.cyl(.12,.12,11,.6,1.6,0,"#7a5a3a",6).slab([[1,0],[5.4,0],[1,9]],.1,0,3,0,"#fff8e8").slab([[.2,0],[-4.4,0],[.2,8]].reverse(),.1,0,3,0,"#f3ead6"):b.box(6,1.1,2,-1,2.9,0,"#ffffff").cyl(.6,.7,1.8,-2,4,0,"#d63d2a",10);let v=b.done("boat");return v.position.set(x,-1.6,_),m<0&&(v.rotation.y=Math.PI),v.userData.v=m,u.add(v),v});return{group:u,curb:c,move(x,_){for(let m of d)m.position.x+=m.userData.v*_,m.position.x>260&&(m.position.x=-260),m.position.x<-260&&(m.position.x=260),m.position.y=-1.6+Math.sin(x+m.position.z)*.2},mood({night:x}){l.material.color.set(x?"#1d4a72":"#2f93b5"),f.material.color.set(x?"#6d8fb0":"#e8f6f8")}}}var mx=[,"pine","kings","millbrook","calder","merrin","mesa","halden","frost","vine","brisa","carrow","silver","coral","aurelia"],El=[Tl],ln=0,oe=Tl,Xo=n=>oe.order[n%3],Al=(n,t)=>t<3?[xi[t],re(Xo(n)*2)]:[xi.filter((e,i)=>i!==wl[n%3])[t-3],re(Xo(n)*2+1)],Cl=n=>[xi[wl[n]],re(Xo(n)*2+1)],gx={starter:["motelWorn","inn","business"],old:["gatehouse","manor","grand"],modern:["designMotel","stacked","skybridge"],city:["walkUp","corner","deco"],resort:["bungalows","palazzo","resort"],alpine:["skiInn","lodge","summitLodge"]},Yh=(n,t=oe)=>{let e=t.styles[n.d%3],i=e[(n.id-1)%e.length],s=t.hotels&&t.hotels[i],r=s?s[n.t-1].id||s[n.t-1]:gx[i][n.t-1];return r==="motelWorn"&&n.cond>=50?"motelNew":r==="grand"&&(t.chateau||n.id%2)?"chateau":r},Jh=new O(.575,.581,.575).normalize(),Rl=Jh.y,ko=Math.SQRT1_2,Zh=n=>(n.updateMatrixWorld(!0),n.traverse(t=>{t.matrixAutoUpdate=!1}),n);async function qx({calm:n,onReady:t,onSlow:e}){Lh("Figtree, sans-serif"),await document.fonts.load("800 40px Figtree").catch(()=>{});let i=document.createElement("div");i.className="street3",i.innerHTML='<canvas aria-hidden="true"></canvas><div class="tags"></div><div class="zoom"><button aria-label="Zoom in">+</button><button aria-label="Zoom out">&minus;</button></div>';let[s,r,o]=i.children,a=new lo({canvas:s,antialias:!0,powerPreference:"low-power"});a.toneMapping=tl,a.shadowMap.enabled=!0,a.shadowMap.type=Qc,a.shadowMap.autoUpdate=!1;let c=new fo,l=new ws(-1,1,1,-1,1,1700),f=new Co,h=new Ro;c.background=new Xt,h.castShadow=!0,h.shadow.mapSize.setScalar(Math.min(4096,a.capabilities.maxTextureSize)),h.shadow.bias=-5e-4,h.shadow.normalBias=.3,h.position.set(-160,240,176),h.target.position.set(-40,0,0),Object.assign(h.shadow.camera,{left:-230,right:230,top:230,bottom:-230,near:20,far:620}),c.add(f,h,h.target);let u,d=dr(),x=(g,M,E,C,P,Y=0,et=.4)=>{let gt=new Me(new Ve(g,et,M),new Je({color:P,roughness:.95}));return gt.position.set(E,Y-et/2,C),gt.receiveShadow=!0,u.add(gt),gt},_=(g,M,E,C=0,P=u,Y=.2)=>{let et=Pn(g);return et.position.set(M,Y,E),et.rotation.y=C,P.add(et),et},m={},p=(g,M,E,C=0,P=u,Y=.2)=>{let et=(m[g]=m[g]||Pn(g)).clone();return et.position.set(M,Y,E),et.rotation.y=C,P.add(et),et},b=new Se,v=(g,M)=>{let E=Pn(g).getObjectByName("body"),C=new Di(E.geometry,E.material,M);return C.frustumCulled=!1,c.add(C),C};function y(){let g=[],M=(C,P)=>g.push(new Ve(74,.4,39).translate(C,-.07,P));x(394,326,-52,3,oe.road||"#5a6068");for(let C=0;C<6;C++)for(let P of xi)M(P,re(C));for(let C=0;C<4;C++)M(Ae,re(C));let E=new Me($n(g),new Je({color:"#d8d0c1",roughness:.95}));if(E.receiveShadow=!0,u.add(E),oe.dash!==null){let C=new Di(new xn(3,.25).rotateX(-Math.PI/2).translate(0,.03,0),new Je({color:oe.dash||"#f3e9c8"}),900),P=new Se,Y=0,et=[-135,-43,43],gt=(B,ht,wt,vt=1,Yt=1)=>{P.position.set(B,.04,ht),P.rotation.y=wt,P.scale.set(vt,1,Yt),P.updateMatrix(),C.setMatrixAt(Y++,P.matrix)};for(let B=-1;B<6;B++){let ht=re(B)+25.5;for(let wt=-244;wt<144;wt+=8)et.some(vt=>Math.abs(wt-vt)<10)||gt(wt,ht,0);for(let wt of et)for(let vt=-2;vt<3;vt++)gt(wt-8.5,ht+vt*2,0,.8,4)}for(let B of et)for(let ht=0;ht<6;ht++)for(let wt=-15;wt<16;wt+=7.5)gt(B,re(ht)+wt,Math.PI/2);C.count=Y,C.receiveShadow=!0,u.add(C)}return E}let L=[],R=[],I={},D={},T=[],S=g=>D[g]=D[g]||import(new URL(`./city-${mx[g]}.js`,import.meta.url).href).then(M=>{El[g]=M.city;for(let E in M.city.hotels)Fh(M.city.hotels[E]);t()}).catch(()=>{delete D[g]}),N=g=>{c.remove(g),Wo(g),g.traverse(M=>{M.geometry&&M.geometry.dispose(),M.isInstancedMesh&&M.dispose()})};function G(g){if(L[ln]&&(L[ln].town.visible=L[ln].group.visible=!1),ln=g,oe=El[g],!L[g]){u=new ze,c.add(u);let E=oe.build({town:u,scene:c,slab:x,streets:y,put:_,again:p,bag:C=>Xh(u,C),seeded:g>1?dr(9+g):d,block:Cl,calm:n});L[g]={...E,town:u},Zh(u)}T=[g,...T.filter(E=>E!==g)];for(let E of T.splice(4))if(E){N(L[E].town),N(L[E].group);for(let C of R[E].values())C.G&&N(C.G);delete L[E],delete R[E]}else T.push(E);let M=L[g];u=M.town,u.visible=M.group.visible=!0;for(let E of W)[E.lo,E.hi]=oe.main&&oe.main[E.r]||[E.r===4?-138:-244,142],E.d=oe.order.indexOf(bn(Math.floor(E.r/2),0,2));for(let E of k)E.d=oe.order.indexOf(Math.floor(E.r/2));V.forEach((E,C)=>{E.own=E.own||E.m.geometry,E.m.geometry=M.rides&&M.rides[C]||E.own}),Q.geometry=M.walker||(oe.cold?I.cold:I.warm),mt(0)}let V=["sedan","taxi","sedan","truck","shuttle"].map((g,M)=>({m:v(g,6),k:M})),W=V.flatMap(({m:g,k:M})=>Array.from({length:6},(E,C)=>{let P=(C*3+M)%7-1,Y=(C+M)%2?1:-1;return{m:g,i:C,z:re(P)+25.5+Y*2.6,r:P,way:Y,lo:-244,hi:142,x:-244+d()*386,v:9+d()*5,on:d()}}));{let g=V[2].m,M=g.geometry.attributes.color.clone(),E=g.geometry.clone();for(let C=0;C<M.count;C++){let P=M.getX(C),Y=M.getY(C);P>.4&&Y<.08&&M.setXYZ(C,.05*P,.24*P,.42*P)}E.setAttribute("color",M),g.geometry=E}let Q=v("guest",34),k=Array.from({length:34},(g,M)=>{let E=M%6;return{x:-220+d()*340,z:re(E)+18.2+d()*1.6,r:E,v:(1+d())*(M%2?1:-1),on:d()}});I.warm=Q.geometry;{let g=new Ue;g.box(.44,.8,.3,0,0,0,"#24303a").cyl(.26,.34,.75,0,.7,0,"#c4452f",8).ball(.24,0,1.66,0,"#f0c9a4",1).ball(.27,0,1.8,-.03,"#f3ead6",1).ball(.1,0,2.08,0,"#c4452f",0),I.cold=g.done("x").getObjectByName("body").geometry}let st=[1,1,1],Z=0;function mt(g){Z+=g;for(let M of W){M.x+=M.v*M.way*g;let E=M.hi-M.lo;M.x>M.hi&&(M.x-=E),M.x<M.lo&&(M.x+=E);let C=M.on<.62*st[M.d]*(oe.cars??1)?bn(Math.min(M.hi-M.x,M.x-M.lo)/6,.01,1):0;b.position.set(M.x,.05,M.z),b.rotation.set(0,M.way>0?0:Math.PI,0),b.scale.setScalar(C*1.15),b.updateMatrix(),M.m.setMatrixAt(M.i,b.matrix)}k.forEach((M,E)=>{M.x+=M.v*g;let C=M.r===4?-138:-222,P=122-C;M.x>122&&(M.x-=P),M.x<C&&(M.x+=P),b.position.set(M.x,.15+Math.abs(Math.sin(Z*6+E))*.1,M.z),b.rotation.set(0,M.v>0?Math.PI/2:-Math.PI/2,0),b.scale.setScalar(M.on<.7*st[M.d]*(oe.folk??1)?1.25:0),b.updateMatrix(),Q.setMatrixAt(E,b.matrix)});for(let M of V)M.m.instanceMatrix.needsUpdate=!0;Q.instanceMatrix.needsUpdate=!0,L[ln]&&L[ln].move(Z,g,ut,xt,st)}let lt=new Map,At=0,Ot=[],jt=!1,q=null,ct="",Ct=!0,at=!0,It=!1,Ht=!1,Bt=(()=>{let g=new ze,M=new pi({color:"#ffd34d"});for(let[E,C,P,Y]of[[74,1.4,0,19.2],[74,1.4,0,-19.2],[1.4,39.8,36.6,0],[1.4,39.8,-36.6,0]]){let et=new Me(new Ve(E,.5,C),M);et.position.set(P,.3,Y),g.add(et)}return g.visible=!1,c.add(g),g})(),Qt=g=>g.traverse(M=>{if(M.name!=="lit")return;let E=new pe;E.index=M.geometry.index,E.attributes=M.geometry.attributes,E.boundingSphere=M.geometry.boundingSphere,M.geometry=E}),nt=(g,M)=>g.traverse(E=>{E.name==="lit"&&E.geometry.setDrawRange(0,Math.round(E.geometry.index.count/6*M)*6)});function ft(g="#a3b56f"){let M=new Ue;M.box(71,.12,36,0,0,0,g);for(let E of[-17.6,17.6])for(let C=0;C<18;C++)M.box(3.6,.5,.16,-33.6+C*3.95,1,E,"#ffffff").box(.2,1.7,.2,-35.4+C*3.95,0,E,"#ffffff");for(let E of[-35.4,35.4])for(let C=0;C<9;C++)M.box(.16,.5,3.6,E,1,-15.6+C*3.9,"#ffffff");for(let E=0;E<12;E++)M.bush(-30+d()*60,-13+d()*22,.5+d()*.6,.1);return M.done("lot")}function U(){let g=new Ue,M="#a9573d",E="#f7efdd";g.box(30,.15,26,0,0,0,"#79bd58").box(20,7,10,0,.15,-3,M).box(20.6,.5,10.6,0,7,-3,E).hip(21,11,3.6,12,0,7.5,-3,"#4d5a66").grid(20,10,0,2,3.3,{gap:3.2,on:"enw"}),g.box(5,11,5,0,.15,2.4,M).box(5.6,.4,5.6,0,11,2.4,E).hip(6,6.01,3,.2,0,11.4,2.4,"#4d5a66").finial(0,14.2,2.4).door(0,.3,4.95,"#2f5d46").win(0,7.4,4.93,1.6,2).sign("YOUR NAME SCHOLARS",9,1,"#2f4a3c","#f3d58c",0,4.6,5.02).box(9.2,1.2,.1,0,4,4.9,E);for(let C of[-7.5,-4.2,4.2,7.5])g.win(C,1.2,2.03,1.4,1.7).win(C,4.4,2.03,1.4,1.7);return g.tree(-11,8,1,.15).tree(11,8,1,.15),g.done("school")}let Pt=(g,M,E,C,P=1)=>{let Y=Pn(g.show);ur(Y,g.who),Y.position.set(E,0,C),Y.scale.setScalar(P),M.add(Y)},rt={hotel(g,M){if(g.work==="build"){M.add(p("site",0,0,0,M,0)),p("crane",-14,-11,0,M,0).scale.setScalar(.9);let et=Go(g.who);et.position.set(-19.2,.14,17),M.add(et);return}let E=Yh(g),C=Wh(E,g.am,g.plus,{...g.who,name:g.name,flag:g.flag}),P=C.getObjectByName("hotel");g.paint&&Vh(P,E,g.paint),g.cond<45&&E!=="motelWorn"&&Hh(P),M.add(C),g.work==="shut"?p("crane",24,-13,0,M,0).scale.setScalar(.95):g.work&&p("truck",-12,21.6,0,M,0),g.show&&(g.show==="ribbon"?Pt(g,M,0,17.4,1.2):Pt(g,M,-1,20.6))},lot(g,M){let E=(m["lot"+oe.lot]=m["lot"+oe.lot]||ft(oe.lot)).clone();E.position.x=An.x,M.add(E)},hq(g,M){let E=Pn(["","officeShop","officeFloor",g.own?"towerOwn":"towerRent"][g.lv]);ur(E,g.who),M.add(E),g.show&&Pt(g,M,20,20.6,1.15)},gift(g,M){let E=g.k==="school"?U():Pn(g.k==="wing"?"hospital":"library");ur(E,g.who),M.add(E)},green(g,M){if(oe.green){let C=new Ue;oe.green(C),M.add(C.done("green"));return}let E=new Ue;E.box(34,.1,32,0,0,0,"#79bd58").box(34,.06,2.4,0,.1,4,"#e4d6b5").box(2.4,.06,32,0,.1,0,"#e4d6b5").cyl(4,4,.08,0,.1,4,"#e4d6b5",20),M.add(E.done("green"));for(let[C,P]of[[-12,-9],[-7,-4],[9,-10],[13,-3],[-13,11],[12,11]])p(C===9?"pine":"tree",C,P,0,M,.1);p("bench",-6,7.4,Math.PI,M,.1),p("bench",6,7.4,Math.PI,M,.1)},park(g,M){p("fountain",0,0,0,M,0);for(let[E,C]of[[-14,-8],[14,-8],[-14,9],[14,9],[0,-13]])p("tree",E,C,0,M,0);p("bench",-6,9,0,M,0),p("bench",8,9,0,M,0)}},St=new on,dt={exchange:12,auction:17,deals:15,home:15};function zt(g){let M=new ze;rt[g.kind](g.want,M),M.position.set(g.x,.14,g.z),g.kind==="hotel"&&Qt(M),Zh(M),g.G&&(c.remove(g.G),Wo(g.G),g.G.traverse(C=>{C.userData.own&&C.geometry.dispose()})),g.G=M,g.built=g.look,g.occ=-1,c.add(M);let E=M.getObjectByName("hotel")||M;St.setFromObject(E),g.top=Math.min(St.max.y,110),g.tall=St.clone(),St.setFromObject(M),g.all=St.clone(),g.all.max.y=Math.min(g.all.max.y,7),Et(M),Ct=at=!0}let Et=g=>g.traverse(M=>{M.name==="lit"&&(M.visible=!!q)});function A(g){if(At=g.city,!El[At]){S(At);return}let M=g.city!==ln||!L[ln];if(M){for(let B of lt.values())B.G&&(B.G.visible=!1),B.btn&&(B.btn.remove(),B.btn=null);Ot=[],lt=R[g.city]=R[g.city]||new Map,G(g.city),ct="";for(let B of lt.values())B.G&&(B.G.visible=!0);Lt=null,it=[0,0],at=!0}let E=new Set,C=(B,ht,wt,vt,Yt,qt,de)=>{E.add(B);let ge=lt.get(B);return ge||lt.set(B,ge={key:B,kind:ht}),ge.kind!==ht&&(ge.kind=ht,ge.built=null),Object.assign(ge,{x:wt,z:vt,want:Yt,look:qt,tag:de}),ge.built!==qt&&!Ot.includes(ge)&&Ot.push(ge),ge},P=new Set(g.hide||[]);for(let B of g.hotels){let[ht,wt]=Al(B.d,B.slot),vt=[B.who.color,B.who.mark.d,B.who.plate,B.flag&&B.flag.color+B.flag.mark.d];C(`${B.d},${B.slot}`,"hotel",ht-An.x,wt,B,JSON.stringify([B.id,B.name,B.t,B.am,B.plus,B.work,B.paint,B.work==="build"?0:Yh(B),B.cond<45,vt,B.show]),!B.on&&P.has(B.mine?"you":B.sale?"sale":"foe")?null:{a:"sel",v:""+B.id,name:B.tag||B.name,say:B.say,icon:B.icon,color:B.who.color,cls:B.mine?"mine":B.sale?"sale":"",on:B.on,pop:B.pop,rank:B.on?0:B.mine?1:2})}for(let B of g.lots){let[ht,wt]=Al(...B);C(B.join(),"lot",ht-An.x,wt,B,"lot",P.has("sale")&&g.lotOn!==B.join()?null:{a:"lot",v:B.join(),name:"Lot",say:g.lotSay[B[0]%3],cls:"lot",on:g.lotOn===B.join(),rank:4})}g.hq&&C("hq",g.hq.lv?"hq":"park",Ae+(g.hq.lv?0:2),re(3),g.hq,JSON.stringify([g.hq.lv,g.hq.own,g.hq.who.color,g.hq.who.company,g.hq.who.mark.d,g.hq.show]),g.hq.lv&&!P.has("you")?{a:"go",v:"money",name:g.hq.name,say:g.hq.name+", your office",cls:"place",rank:3}:null);let Y=oe.gifts(Cl);for(let B in Y)g.gifts.some(ht=>ht.k===B)||C("gift"+B,"green",...Y[B],0,"green",null);for(let B of g.gifts)C("gift"+B.k,"gift",...Y[B.k],B,JSON.stringify([B.k,B.who.company]),{name:B.name,cls:"plain",rank:5});let et=oe.spots(Cl);for(let B of g.places){let ht=et[B.k];ht&&(E.add(B.k),lt.has(B.k)||lt.set(B.k,{}),Object.assign(lt.get(B.k),{key:B.k,kind:"place",built:1,look:1,x:ht[0],z:ht[1],top:ht[2],tag:P.has("place")?null:{a:B.a,v:B.v,name:B.name,say:B.say,cls:"place",rank:3},all:new on(new O(ht[0]-(dt[B.k]||20),0,ht[1]-13),new O(ht[0]+(dt[B.k]||20),14,ht[1]+13))}))}for(let[B,ht]of lt)E.has(B)||(ht.G&&(c.remove(ht.G),Wo(ht.G),at=!0),ht.btn&&ht.btn.remove(),lt.delete(B));Ot=Ot.filter(B=>lt.get(B.key)===B);for(let B of lt.values())B.kind==="hotel"&&B.want.on&&Bt.position.set(B.x+An.x,0,B.z);if(Bt.visible=g.hotels.some(B=>B.on)||!!g.lotOn,g.lotOn){let[B,ht]=Al(...g.lotOn.split(",").map(Number));Bt.position.set(B,0,ht)}Ut!==g.pad&&(Ut=g.pad,K&&Zt()),st=g.busy.map(B=>bn(B,.5,1.7));let gt=[ln,g.night,g.season].join();if(ct!==gt){ct=gt,q=g.night;let B=g.season,ht=oe.snow?+oe.snow(B):0,wt=ht>.5,vt=L[ln];Ih(ht),Ph(q?1:0),vt.mood({season:B,snow:wt,night:q,calm:n}),vt.curb.material.color.set(wt?"#d5dde2":oe.curb||"#d8d0c1");let Yt={bg:wt?q?"#5b7fa0":"#dbe6ee":q?"#1f4d4a":"#86b566",hemi:[q?"#6d8fd0":"#d8efff",q?"#4a5378":"#b9a98c",q?wt?1.3:1.9:wt?2:2.3],sun:[q?"#8fb0ff":"#fff1d6",q?.8:wt?2.9:3.2],...oe.sky&&oe.sky(B,q)};c.background.set(Yt.bg),f.color.set(Yt.hemi[0]),f.groundColor.set(Yt.hemi[1]),f.intensity=Yt.hemi[2],h.color.set(Yt.sun[0]),h.intensity=Yt.sun[1],u.traverse(qt=>{qt.name==="lit"&&(qt.visible=!!q,qt.geometry.setDrawRange(0,Math.round(qt.geometry.index.count/6*.55)*6))});for(let qt of lt.values())qt.G&&Et(qt.G);at=!0}if(M&&jt&&It){let B=g.hotels.find(ht=>ht.mine);$(()=>B?_t(B.id):Mt())}w(),Ge()}function w(){for(let g of lt.values()){let M=g.tag;if(!M){g.btn&&(g.btn.remove(),g.btn=null);continue}(!g.btn||g.btn.tagName==="BUTTON"!=!!M.a)&&(g.btn&&g.btn.remove(),g.btn=document.createElement(M.a?"button":"span"),r.append(g.btn),g.sig="");let E=JSON.stringify(M);if(g.sig===E)continue;g.sig=E;let C=g.btn;C.style.background=M.cls==="mine"?M.color:"",C.className="tag "+(M.cls||"")+(M.on?" on":""),M.a&&(C.dataset.a=M.a,C.dataset.v=M.v,C.setAttribute("aria-label",M.say)),C.replaceChildren(),M.icon&&(C.insertAdjacentHTML("beforeend",M.icon),C.firstElementChild.style.background=M.color);let P=document.createElement("b");if(P.textContent=M.name,C.append(P),M.pop&&!n){let Y=document.createElement("i");Y.className="pop3 "+(M.pop[0]==="-"?"dn":"up"),Y.textContent=M.pop,C.append(Y)}C.w=0}Ct=!0}let z=new O;function j(){let g=[...lt.values()].filter(E=>E.btn).sort((E,C)=>E.tag.rank-C.tag.rank||C.x+C.z-E.x-E.z),M=[];for(let E of g)E.btn.w||(E.btn.classList.remove("small"),E.btn.w=E.btn.offsetWidth);for(let E of g){z.set(E.x,(E.top||8)+2,E.z).project(l);let C=(z.x+1)/2*K,P=(1-z.y)/2*J,Y=E.btn.w,et=ht=>M.some(wt=>Math.abs(wt[0]-C)<(wt[2]+ht)/2+3&&Math.abs(wt[1]-P)<27),gt=E.tag.rank&&(pt<1.9&&E.tag.rank>1||et(Y));gt&&(Y=30);let B=!E.tag.a&&gt;E.btn.classList.toggle("small",!!gt),E.btn.style.display=B?"none":"",B||M.push([C,P,Y]),E.btn.style.transform=`translate(${C.toFixed(1)}px,${P.toFixed(1)}px) translate(-50%,-100%)`}}let K=0,J=0,pt=2.4,ut=0,xt=0,Lt=null,it=[0,0],Tt=0,Ut=0,Vt=()=>[Math.max(K/360,J/330,.9),Math.max(K,380)/42],Rt=(g,M)=>{let E=g/pt,C=M/pt/Rl;return[(E+C)*ko,(C-E)*ko]};function Zt(){let[g,M]=Vt(),E={x:[-200,118],z:[-138,190],...oe.lim};pt=bn(pt,g,M),ut=bn(ut,...E.x),xt=bn(xt,...E.z),Object.assign(l,{left:-K/2/pt,right:K/2/pt,top:(J+Ut)/2/pt,bottom:-(J-Ut)/2/pt}),l.position.set(ut,0,xt).addScaledVector(Jh,700),l.lookAt(ut,0,xt),l.updateProjectionMatrix(),l.updateMatrixWorld(),Ct=!0}let Wt=(g,M)=>{let[E,C]=Rt(g,M);ut-=E,xt-=C,Zt()};function ne(g,M=K/2,E=(J+Ut)/2){Lt=null;let[C,P]=Vt(),Y=bn(pt*g,C,P),[et,gt]=Rt(M-K/2,E-(J+Ut)/2),B=1-pt/Y;ut+=et*B,xt+=gt*B,pt=Y,Tt=pt,Zt(),Ge()}function F(g,M,E=pt){let[C,P]=Vt();if(E=bn(E,C,P),n||!It)return ut=g,xt=M,pt=E,Zt(),Ge();Lt={x:g,z:M,n:E,x0:ut,z0:xt,n0:pt,k:0},Ge()}function _t(g,M){let E=[...lt.values()].find(et=>et.kind==="hotel"&&et.want.id===g);if(!E)return;let C=(E.top||14)*.82,P=C/2/Rl*ko,Y=Math.min(K/88,(J-Ut)/(C+52));F(E.x+An.x*.7-P,E.z-P,M?Math.min(Tt||pt,Y):Math.max(Tt||pt,Math.min(Y,3)))}let $=g=>{let M=It;It=!1,g(),It=M},tt=g=>{let M=Math.min(K/270,(J-Ut)/150);F(xi[1],re(Xo(g)*2)+(oe.dist&&oe.dist[g]!==void 0?oe.dist[g]:18),Math.max(M,1.2))},Mt=()=>{let g=oe.open||0;if(!Array.isArray(g))return tt(g);let[M,E]=Vt(),C=bn(Math.min(K/g[2],(J-Ut)/g[2]/1.25),M,E),P=Ut&&K<700?(oe.rise||0)/C/Rl*ko:0;F(g[0]-P,g[1]-P,C)};function yt(){let g=i.parentElement;if(!g)return;let M=g.clientWidth,E=g.clientHeight;if(!M||!E)return;let C=!K;K=M,J=E,a.setPixelRatio(Math.min(devicePixelRatio,2)),a.setSize(K,J,!1),C&&(pt=Tt=Math.max(K/190,2)),Zt(),It&&Ns(0),Ge()}let Ft=new Map,he=0,Te=0,se=0,He=()=>{let g=[...Ft.values()];return[g.reduce((M,E)=>M+E[0],0)/g.length,g.reduce((M,E)=>M+E[1],0)/g.length]},nn=()=>{let[g,M]=[...Ft.values()];return Math.hypot(g[0]-M[0],g[1]-M[1])};i.addEventListener("pointerdown",g=>{Ft.size||(he=0),!(g.target.closest(".zoom")||g.button)&&(Ft.set(g.pointerId,[g.clientX,g.clientY]),Lt=null,it=[0,0],Ft.size===2&&(Te=nn(),he=99))}),i.addEventListener("pointermove",g=>{if(!Ft.get(g.pointerId))return;let E=He();Ft.set(g.pointerId,[g.clientX,g.clientY]);let C=He(),P=C[0]-E[0],Y=C[1]-E[1];if(he+=Math.abs(P)+Math.abs(Y),!(he<8)){if(!i.hasPointerCapture(g.pointerId))try{i.setPointerCapture(g.pointerId)}catch{}if(Ft.size===2){let et=nn(),gt=i.getBoundingClientRect();ne(et/Te,C[0]-gt.left,C[1]-gt.top),Te=et}Wt(P,Y),it=[P,Y],se=g.timeStamp,Ge()}});let Ls=g=>{Ft.delete(g.pointerId)&&(g.type==="pointerup"&&!Ft.size&&he<8&&!g.target.closest(".tag")&&mr(g),(n||g.timeStamp-se>60)&&(it=[0,0]),Ge())};i.addEventListener("pointerup",Ls),i.addEventListener("pointercancel",Ls),i.addEventListener("click",g=>{he>=8&&g.detail&&(g.stopPropagation(),g.preventDefault())},!0),i.addEventListener("wheel",g=>{g.preventDefault();let M=i.getBoundingClientRect();Lt=null,g.ctrlKey||!g.deltaX?ne(Math.exp(-g.deltaY*(g.ctrlKey?.01:.0015)),g.clientX-M.left,g.clientY-M.top):Wt(-g.deltaX,-g.deltaY),Ge()},{passive:!1}),o.children[0].onclick=()=>{ne(1.4)},o.children[1].onclick=()=>{ne(.71)};let Us={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]},Ln=g=>{if(Us[g.key])Wt(...Us[g.key]);else if(g.key==="+"||g.key==="=")ne(1.25);else if(g.key==="-")ne(.8);else return;g.preventDefault(),Ge()},_i=new Io,Ds=new O;function mr(g){let M=i.getBoundingClientRect();_i.setFromCamera(new ot((g.clientX-M.left)/K*2-1,1-(g.clientY-M.top)/J*2),l);let E=null,C=1e9;for(let P of lt.values())if(P.tag&&P.tag.a){for(let Y of[P.all,P.kind==="hotel"&&P.tall])if(Y&&_i.ray.intersectBox(Y,Ds)){let et=Ds.distanceTo(_i.ray.origin);et<C&&(C=et,E=P)}}E&&E.btn.click()}let fn=0,Zi=0,bi=0,yi=!1,Ji=!0;function Ns(g){if(Lt){Lt.k=Math.min(1,Lt.k+g/.6);let M=1-(1-Lt.k)**3;ut=Lt.x0+(Lt.x-Lt.x0)*M,xt=Lt.z0+(Lt.z-Lt.z0)*M,pt=Lt.n0*(Lt.n/Lt.n0)**M,Zt(),Lt.k===1&&(Lt=null)}for(let M of lt.values())M.kind==="hotel"&&M.G&&M.occ!==M.want.occ&&(M.occ=M.want.occ,nt(M.G,M.occ));at&&(a.shadowMap.needsUpdate=!0,at=!1),a.render(c,l),j(),Ct=!1}function Os(g){if(Ht){if(Ot.length)zt(Ot.shift()),jt&&It&&(at=!Ot.length,Ns(Math.min(.1,(g-fn)/1e3)),at=!!Ot.length),!Ot.length&&!jt&&(jt=!0,t()),fn=g;else if(It){let M=Math.min(.1,(g-fn)/1e3),E=!n&&!yi;if(E&&!Lt&&!Ft.size&&g-fn<30)return requestAnimationFrame(Os);E&&(mt(M),Ji&&++bi>20&&(Zi+=g-fn>90?1:0,Zi>40&&Zi>(bi-20)*.6&&(Ji=!1,e()))),!Ft.size&&(Math.abs(it[0])>.3||Math.abs(it[1])>.3)&&(Wt(...it),it=it.map(C=>C*.92)),(E||Ct||Lt)&&Ns(M),fn=g}if(document.hidden||!Ot.length&&(!It||(n||yi)&&!Ct&&!Lt)){Ht=!1;return}requestAnimationFrame(Os)}}function Ge(){Ht||(Ht=!0,requestAnimationFrame(Os))}return document.addEventListener("visibilitychange",Ge),s.addEventListener("webglcontextlost",g=>{g.preventDefault(),e()}),i.info=()=>({...a.info.render,x:ut,z:xt,s:pt,left:Ot.length+(Lt?1:0),at:g=>{let M=[...lt.values()].find(C=>C.kind==="hotel"&&C.want.id===g);z.set(M.x,3,M.z+10).project(l);let E=i.getBoundingClientRect();return[E.left+(z.x+1)/2*K,E.top+(1-z.y)/2*J]}}),{el:i,data:A,look:_t,dist:tt,open:Mt,at:(g,M,E)=>F(g,M,K/E),size:yt,key:Ln,ready:()=>jt&&At===ln&&!!L[ln],mount(g){It=g,g&&(yt(),Ge())},still(g){yi!==g&&(yi=g,g&&(Tt=Tt||pt),Ge())},patient(){Ji=!1}}}export{wl as CITY_COL,xi as COL,mx as FILES,Ue as Kit,re as ROW,ee as T,Ae as WEST,Xh as bag,bn as clamp,qx as create,Nx as crowd,kh as draw,Ox as drift,Lx as ease,Fx as figure,zx as fir,Pn as make,En as mats,$n as mergeGeometries,Px as mix,Yh as modelOf,Hx as neon,Vx as palm,Gx as pools,dr as random,dx as rough,pr as solid,Dx as spread,Ux as terrain,Bx as tree};

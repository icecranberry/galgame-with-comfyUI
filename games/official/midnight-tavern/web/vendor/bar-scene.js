/*! Midnight Tavern • Three.js r176 • see three.LICENSE.txt */
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Wc=0,wl=1,Xc=2;var El=1,qc=2,Fn=3,qn=0,Nt=1,ft=2,jn=0,Ri=1,Cr=2,Al=3,Cl=4,Yc=5,hi=100,Zc=101,Jc=102,Kc=103,$c=104,Qc=200,jc=201,eh=202,th=203,fo=204,po=205,nh=206,ih=207,sh=208,rh=209,oh=210,ah=211,lh=212,ch=213,hh=214,Go=0,Ho=1,Wo=2,Ii=3,Xo=4,qo=5,Yo=6,Zo=7,Rl=0,uh=1,dh=2,ei=0,fh=1,ph=2,mh=3,Jo=4,gh=5,_h=6,xh=7;var Il=300,zi=301,ki=302,Ko=303,$o=304,Rr=306,mo=1e3,ci=1001,go=1002,$t=1003,vh=1004;var Ir=1005;var vn=1006,Qo=1007;var gi=1008;var bn=1009,Pl=1010,Ll=1011,Es=1012,jo=1013,_i=1014,Tn=1015,xi=1016,ea=1017,ta=1018,As=1020,Dl=35902,Ul=1021,Nl=1022,dn=1023,fs=1026,Cs=1027,na=1028,ia=1029,Fl=1030,sa=1031;var ra=1033,Pr=33776,Lr=33777,Dr=33778,Ur=33779,oa=35840,aa=35841,la=35842,ca=35843,ha=36196,ua=37492,da=37496,fa=37808,pa=37809,ma=37810,ga=37811,_a=37812,xa=37813,va=37814,ya=37815,Ma=37816,Sa=37817,ba=37818,Ta=37819,wa=37820,Ea=37821,Nr=36492,Aa=36494,Ca=36495,Ol=36283,Ra=36284,Ia=36285,Pa=36286;var js=2300,_o=2301,uo=2302,ml=2400,gl=2401,_l=2402;var yh=3200,Mh=3201;var Bl=0,Sh=1,ti="",Rt="srgb",Pi="srgb-linear",er="linear",ot="srgb";var Ai=7680;var xl=519,bh=512,Th=513,wh=514,zl=515,Eh=516,Ah=517,Ch=518,Rh=519,xo=35044;var kl="300 es",In=2e3,tr=2001;var Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gc=1234567,Js=Math.PI/180,ps=180/Math.PI;function Pn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Vl(i,e){return(i%e+e)%e}function Iu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Pu(i,e,t){return i!==e?(t-i)/(e-i):0}function Ks(i,e,t){return(1-t)*i+t*e}function Lu(i,e,t,n){return Ks(i,e,1-Math.exp(-t*n))}function Du(i,e=1){return e-Math.abs(Vl(i,e*2)-e)}function Uu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Nu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ou(i,e){return i+Math.random()*(e-i)}function Bu(i){return i*(.5-Math.random())}function zu(i){i!==void 0&&(gc=i);let e=gc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ku(i){return i*Js}function Vu(i){return i*ps}function Gu(i){return(i&i-1)===0&&i!==0}function Hu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xu(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _t={DEG2RAD:Js,RAD2DEG:ps,generateUUID:Pn,clamp:Ze,euclideanModulo:Vl,mapLinear:Iu,inverseLerp:Pu,lerp:Ks,damp:Lu,pingpong:Du,smoothstep:Uu,smootherstep:Nu,randInt:Fu,randFloat:Ou,randFloatSpread:Bu,seededRandom:zu,degToRad:ku,radToDeg:Vu,isPowerOfTwo:Gu,ceilPowerOfTwo:Hu,floorPowerOfTwo:Wu,setQuaternionFromProperEuler:Xu,normalize:rt,denormalize:xn},ie=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],T=s[1],y=s[4],_=s[7],I=s[2],A=s[5],C=s[8];return r[0]=o*x+a*T+l*I,r[3]=o*m+a*y+l*A,r[6]=o*p+a*_+l*C,r[1]=c*x+h*T+u*I,r[4]=c*m+h*y+u*A,r[7]=c*p+h*_+u*C,r[2]=f*x+d*T+g*I,r[5]=f*m+d*y+g*A,r[8]=f*p+d*_+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wa.makeScale(e,t)),this}rotate(e){return this.premultiply(Wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wa=new qe;function Gl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ih(){let i=nr("canvas");return i.style.display="block",i}var _c={};function Fr(i){i in _c||(_c[i]=!0,console.warn(i))}function Ph(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Lh(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Dh(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var xc=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vc=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qu(){let i={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ot&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?er:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pi]:{primaries:e,whitePoint:n,transfer:er,toXYZ:xc,fromXYZ:vc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:xc,fromXYZ:vc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}var Qe=qu();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ji,vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ji===void 0&&(Ji=nr("canvas")),Ji.width=e.width,Ji.height=e.height;let s=Ji.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yu=0,ms=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Pn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xa(s[o].image)):r.push(Xa(s[o]))}else r=Xa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zu=0,Dt=class i extends Yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ci,s=ci,r=vn,o=gi,a=dn,l=bn,c=i.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Pn(),this.name="",this.source=new ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Il)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mo:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mo:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Il;Dt.DEFAULT_ANISOTROPY=1;var mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(d+1)/2,I=(p+1)/2,A=(h+f)/4,C=(u+x)/4,R=(g+m)/4;return y>_&&y>I?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=C/n):_>I?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=R/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=C/r,s=R/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-x)/T,this.z=(f-h)/T,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yo=class extends Yn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth?n.depth:1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let s={width:e,height:t,depth:this.depth};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},n);let r=new Dt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ms(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,T=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let I=Math.sqrt(y),A=Math.atan2(I,p*T);m=Math.sin(m*A)/I,a=Math.sin(a*A)/I}let _=a*T;if(l=l*m+f*_,c=c*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qa.copy(this).projectOnVector(e),this.sub(qa)}reflect(e){return this.sub(qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qa=new D,yc=new Zn,Ln=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mn):mn.fromBufferAttribute(r,o),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),kr.copy(n.boundingBox)),kr.applyMatrix4(e.matrixWorld),this.union(kr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zs),Vr.subVectors(this.max,zs),Ki.subVectors(e.a,zs),$i.subVectors(e.b,zs),Qi.subVectors(e.c,zs),ii.subVectors($i,Ki),si.subVectors(Qi,$i),bi.subVectors(Ki,Qi);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-bi.z,bi.y,ii.z,0,-ii.x,si.z,0,-si.x,bi.z,0,-bi.x,-ii.y,ii.x,0,-si.y,si.x,0,-bi.y,bi.x,0];return!Ya(t,Ki,$i,Qi,Vr)||(t=[1,0,0,0,1,0,0,0,1],!Ya(t,Ki,$i,Qi,Vr))?!1:(Gr.crossVectors(ii,si),t=[Gr.x,Gr.y,Gr.z],Ya(t,Ki,$i,Qi,Vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zn=[new D,new D,new D,new D,new D,new D,new D,new D],mn=new D,kr=new Ln,Ki=new D,$i=new D,Qi=new D,ii=new D,si=new D,bi=new D,zs=new D,Vr=new D,Gr=new D,Ti=new D;function Ya(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ti.fromArray(i,r);let a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=e.dot(Ti),c=t.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ju=new Ln,ks=new D,Za=new D,Dn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ju.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ks.subVectors(e,this.center);let t=ks.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ks.copy(e.center).add(Za)),this.expandByPoint(ks.copy(e.center).sub(Za))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},kn=new D,Ja=new D,Hr=new D,ri=new D,Ka=new D,Wr=new D,$a=new D,So=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ja.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),ri.copy(this.origin).sub(Ja);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Hr),a=ri.dot(this.direction),l=-ri.dot(Hr),c=ri.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ja).addScaledVector(Hr,f),d}intersectSphere(e,t){kn.subVectors(e.center,this.origin);let n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,s,r){Ka.subVectors(t,e),Wr.subVectors(n,e),$a.crossVectors(Ka,Wr);let o=this.direction.dot($a),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ri.subVectors(this.origin,e);let l=a*this.direction.dot(Wr.crossVectors(ri,Wr));if(l<0)return null;let c=a*this.direction.dot(Ka.cross(ri));if(c<0||l+c>o)return null;let h=-a*ri.dot($a);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ji.setFromMatrixColumn(e,0).length(),r=1/ji.setFromMatrixColumn(e,1).length(),o=1/ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ku,e,$u)}lookAt(e,t,n){let s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),oi.crossVectors(n,nn),oi.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),oi.crossVectors(n,nn)),oi.normalize(),Xr.crossVectors(nn,oi),s[0]=oi.x,s[4]=Xr.x,s[8]=nn.x,s[1]=oi.y,s[5]=Xr.y,s[9]=nn.y,s[2]=oi.z,s[6]=Xr.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],T=n[3],y=n[7],_=n[11],I=n[15],A=s[0],C=s[4],R=s[8],b=s[12],M=s[1],L=s[5],G=s[9],V=s[13],W=s[2],$=s[6],H=s[10],se=s[14],X=s[3],le=s[7],ve=s[11],Se=s[15];return r[0]=o*A+a*M+l*W+c*X,r[4]=o*C+a*L+l*$+c*le,r[8]=o*R+a*G+l*H+c*ve,r[12]=o*b+a*V+l*se+c*Se,r[1]=h*A+u*M+f*W+d*X,r[5]=h*C+u*L+f*$+d*le,r[9]=h*R+u*G+f*H+d*ve,r[13]=h*b+u*V+f*se+d*Se,r[2]=g*A+x*M+m*W+p*X,r[6]=g*C+x*L+m*$+p*le,r[10]=g*R+x*G+m*H+p*ve,r[14]=g*b+x*V+m*se+p*Se,r[3]=T*A+y*M+_*W+I*X,r[7]=T*C+y*L+_*$+I*le,r[11]=T*R+y*G+_*H+I*ve,r[15]=T*b+y*V+_*se+I*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],T=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,y=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,_=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,I=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,A=t*T+n*y+s*_+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=T*C,e[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*C,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*C,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*C,e[4]=y*C,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*C,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*C,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*C,e[8]=_*C,e[9]=(g*u*r-h*x*r-g*n*d+t*x*d+h*n*p-t*u*p)*C,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*C,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*C,e[12]=I*C,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*C,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*C,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,T=l*c,y=l*h,_=l*u,I=n.x,A=n.y,C=n.z;return s[0]=(1-(x+p))*I,s[1]=(d+_)*I,s[2]=(g-y)*I,s[3]=0,s[4]=(d-_)*A,s[5]=(1-(f+p))*A,s[6]=(m+T)*A,s[7]=0,s[8]=(g+y)*C,s[9]=(m-T)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ji.set(s[0],s[1],s[2]).length(),o=ji.set(s[4],s[5],s[6]).length(),a=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gn.copy(this);let c=1/r,h=1/o,u=1/a;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,t.setFromRotationMatrix(gn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=In){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===In)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===tr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=In){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*c,d=(n+s)*h,g,x;if(a===In)g=(o+r)*u,x=-2*u;else if(a===tr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ji=new D,gn=new at,Ku=new D(0,0,0),$u=new D(1,1,1),oi=new D,Xr=new D,nn=new D,Mc=new at,Sc=new Zn,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qu=0,bc=new D,es=new Zn,Vn=new at,qr=new D,Vs=new D,ju=new D,ed=new Zn,Tc=new D(1,0,0),wc=new D(0,1,0),Ec=new D(0,0,1),Ac={type:"added"},td={type:"removed"},ts={type:"childadded",child:null},Qa={type:"childremoved",child:null},vt=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new yn,n=new Zn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new qe}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.multiply(es),this}rotateOnWorldAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.premultiply(es),this}rotateX(e){return this.rotateOnAxis(Tc,e)}rotateY(e){return this.rotateOnAxis(wc,e)}rotateZ(e){return this.rotateOnAxis(Ec,e)}translateOnAxis(e,t){return bc.copy(e).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tc,e)}translateY(e){return this.translateOnAxis(wc,e)}translateZ(e){return this.translateOnAxis(Ec,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qr.copy(e):qr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Vs,qr,this.up):Vn.lookAt(qr,Vs,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Vn),this.quaternion.premultiply(es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ac),ts.child=e,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(td),Qa.child=e,this.dispatchEvent(Qa),Qa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ac),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?{min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}:void 0,boundingSphere:a.boundingSphere?{radius:a.boundingSphere.radius,center:a.boundingSphere.center.toArray()}:void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};vt.DEFAULT_UP=new D(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new D,Gn=new D,ja=new D,Hn=new D,ns=new D,is=new D,Cc=new D,el=new D,tl=new D,nl=new D,il=new mt,sl=new mt,rl=new mt,Wn=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),Gn.subVectors(n,t),ja.subVectors(e,t);let o=_n.dot(_n),a=_n.dot(Gn),l=_n.dot(ja),c=Gn.dot(Gn),h=Gn.dot(ja),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(o,Hn.y),l.addScaledVector(a,Hn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return il.setScalar(0),sl.setScalar(0),rl.setScalar(0),il.fromBufferAttribute(e,t),sl.fromBufferAttribute(e,n),rl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(il,r.x),o.addScaledVector(sl,r.y),o.addScaledVector(rl,r.z),o}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),Gn.subVectors(e,t),_n.cross(Gn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),_n.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ns.subVectors(s,n),is.subVectors(r,n),el.subVectors(e,n);let l=ns.dot(el),c=is.dot(el);if(l<=0&&c<=0)return t.copy(n);tl.subVectors(e,s);let h=ns.dot(tl),u=is.dot(tl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(ns,o);nl.subVectors(e,r);let d=ns.dot(nl),g=is.dot(nl);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(is,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Cc.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Cc,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(ns,o).addScaledVector(is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=Vl(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ol(o,r,e+1/3),this.g=ol(o,r,e),this.b=ol(o,r,e-1/3)}return Qe.toWorkingColorSpace(this,s),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=Uh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return Qe.fromWorkingColorSpace(zt.copy(this),e),Math.round(Ze(zt.r*255,0,255))*65536+Math.round(Ze(zt.g*255,0,255))*256+Math.round(Ze(zt.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(zt.copy(this),t);let n=zt.r,s=zt.g,r=zt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Rt){Qe.fromWorkingColorSpace(zt.copy(this),e);let t=zt.r,n=zt.g,s=zt.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Yr);let n=Ks(ai.h,Yr.h,t),s=Ks(ai.s,Yr.s,t),r=Ks(ai.l,Yr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new Le;Le.NAMES=Uh;var nd=0,Jn=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=Ri,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fo,this.blendDst=po,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Ii,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fo&&(n.blendSrc=this.blendSrc),this.blendDst!==po&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ii&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kn=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var St=new D,Zr=new ie,id=0,qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:id++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xo,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zr.fromBufferAttribute(this,t),Zr.applyMatrix3(e),this.setXY(t,Zr.x,Zr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xo&&(e.usage=this.usage),e}};var rr=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var or=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},sd=0,hn=new at,al=new vt,ss=new D,sn=new Ln,Gs=new Ln,Ct=new D,lt=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gl(e)?or:rr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return al.lookAt(e),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(sn.min,Gs.min),sn.expandByPoint(Ct),Ct.addVectors(sn.max,Gs.max),sn.expandByPoint(Ct)):(sn.expandByPoint(Gs.min),sn.expandByPoint(Gs.max))}sn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ct));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ct.fromBufferAttribute(a,c),l&&(ss.fromBufferAttribute(e,c),Ct.add(ss)),s=Math.max(s,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new D,l[R]=new D;let c=new D,h=new D,u=new D,f=new ie,d=new ie,g=new ie,x=new D,m=new D;function p(R,b,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),a[R].add(x),a[b].add(x),a[M].add(x),l[R].add(m),l[b].add(m),l[M].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,b=T.length;R<b;++R){let M=T[R],L=M.start,G=M.count;for(let V=L,W=L+G;V<W;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let y=new D,_=new D,I=new D,A=new D;function C(R){I.fromBufferAttribute(s,R),A.copy(I);let b=a[R];y.copy(b),y.sub(I.multiplyScalar(I.dot(b))).normalize(),_.crossVectors(A,b);let L=_.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,L)}for(let R=0,b=T.length;R<b;++R){let M=T[R],L=M.start,G=M.count;for(let V=L,W=L+G;V<W;V+=3)C(e.getX(V+0)),C(e.getX(V+1)),C(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new qt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rc=new at,wi=new So,Jr=new Dn,Ic=new D,Kr=new D,$r=new D,Qr=new D,ll=new D,jr=new D,Pc=new D,eo=new D,gt=class extends vt{constructor(e=new lt,t=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ll.fromBufferAttribute(u,e),o?jr.addScaledVector(ll,h):jr.addScaledVector(ll.sub(t),h))}t.add(jr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(r),wi.copy(e.ray).recast(e.near),!(Jr.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Jr,Ic)===null||wi.origin.distanceToSquared(Ic)>(e.far-e.near)**2))&&(Rc.copy(r).invert(),wi.copy(e.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],T=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=T,I=y;_<I;_+=3){let A=a.getX(_),C=a.getX(_+1),R=a.getX(_+2);s=to(this,p,e,n,c,h,u,A,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let T=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=to(this,o,e,n,c,h,u,T,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],T=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=T,I=y;_<I;_+=3){let A=_,C=_+1,R=_+2;s=to(this,p,e,n,c,h,u,A,C,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let T=m,y=m+1,_=m+2;s=to(this,o,e,n,c,h,u,T,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function rd(i,e,t,n,s,r,o,a){let l;if(e.side===Nt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===qn,a),l===null)return null;eo.copy(a),eo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(eo);return c<t.near||c>t.far?null:{distance:c,point:eo.clone(),object:i}}function to(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Kr),i.getVertexPosition(l,$r),i.getVertexPosition(c,Qr);let h=rd(i,e,t,n,Kr,$r,Qr,Pc);if(h){let u=new D;Wn.getBarycoord(Pc,Kr,$r,Qr,u),s&&(h.uv=Wn.getInterpolatedAttribute(s,a,l,c,u,new ie)),r&&(h.uv1=Wn.getInterpolatedAttribute(r,a,l,c,u,new ie)),o&&(h.normal=Wn.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};Wn.getNormal(Kr,$r,Qr,f.normal),h.face=f,h.barycoord=u}return h}var ui=class i extends lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function g(x,m,p,T,y,_,I,A,C,R,b){let M=_/C,L=I/R,G=_/2,V=I/2,W=A/2,$=C+1,H=R+1,se=0,X=0,le=new D;for(let ve=0;ve<H;ve++){let Se=ve*L-V;for(let ze=0;ze<$;ze++){let Te=ze*M-G;le[x]=Te*T,le[m]=Se*y,le[p]=W,c.push(le.x,le.y,le.z),le[x]=0,le[m]=0,le[p]=A>0?1:-1,h.push(le.x,le.y,le.z),u.push(ze/C),u.push(1-ve/R),se+=1}}for(let ve=0;ve<R;ve++)for(let Se=0;Se<C;Se++){let ze=f+Se+$*ve,Te=f+Se+$*(ve+1),z=f+(Se+1)+$*(ve+1),ce=f+(Se+1)+$*ve;l.push(ze,Te,ce),l.push(Te,z,ce),X+=6}a.addGroup(d,X,b),d+=X,f+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Gt(i){let e={};for(let t=0;t<i.length;t++){let n=Vi(i[t]);for(let s in n)e[s]=n[s]}return e}function od(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Nh={clone:Vi,merge:Gt},ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ad,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vi(e.uniforms),this.uniformsGroups=od(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ar=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=In}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},li=new D,Lc=new ie,Dc=new ie,kt=class extends ar{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,Lc,Dc),t.subVectors(Dc,Lc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Js*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rs=-90,os=1,bo=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(rs,os,e,t);s.layers=this.layers,this.add(s);let r=new kt(rs,os,e,t);r.layers=this.layers,this.add(r);let o=new kt(rs,os,e,t);o.layers=this.layers,this.add(o);let a=new kt(rs,os,e,t);a.layers=this.layers,this.add(a);let l=new kt(rs,os,e,t);l.layers=this.layers,this.add(l);let c=new kt(rs,os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},lr=class extends Dt{constructor(e=[],t=zi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},To=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new lr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nt,blending:jn});r.uniforms.tEquirect.value=t;let o=new gt(s,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=vn),new bo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},nt=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},cd={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var _s=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},wo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xo,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xt=new D,cr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},xs=class extends Jn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},as,Hs=new D,ls=new D,cs=new D,hs=new ie,Ws=new ie,Fh=new at,no=new D,Xs=new D,io=new D,Uc=new ie,cl=new ie,Nc=new ie,hr=class extends vt{constructor(e=new xs){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wo(t,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new cr(n,3,0,!1)),as.setAttribute("uv",new cr(n,2,3,!1))}this.geometry=as,this.material=e,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ls.setFromMatrixScale(this.matrixWorld),Fh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ls.multiplyScalar(-cs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;so(no.set(-.5,-.5,0),cs,o,ls,s,r),so(Xs.set(.5,-.5,0),cs,o,ls,s,r),so(io.set(.5,.5,0),cs,o,ls,s,r),Uc.set(0,0),cl.set(1,0),Nc.set(1,1);let a=e.ray.intersectTriangle(no,Xs,io,!1,Hs);if(a===null&&(so(Xs.set(-.5,.5,0),cs,o,ls,s,r),cl.set(0,1),a=e.ray.intersectTriangle(no,io,Xs,!1,Hs),a===null))return;let l=e.ray.origin.distanceTo(Hs);l<e.near||l>e.far||t.push({distance:l,point:Hs.clone(),uv:Wn.getInterpolation(Hs,no,Xs,io,Uc,cl,Nc,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function so(i,e,t,n,s,r){hs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ws.x=r*hs.x-s*hs.y,Ws.y=s*hs.x+r*hs.y):Ws.copy(hs),i.copy(e),i.x+=Ws.x,i.y+=Ws.y,i.applyMatrix4(Fh)}var Eo=class extends Dt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=$t,h=$t,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ur=class extends qt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},us=new at,Fc=new at,ro=[],Oc=new Ln,hd=new at,qs=new gt,Ys=new Dn,di=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),Oc.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(Oc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),Ys.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),e.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),Fc.multiplyMatrices(n,us),qs.matrixWorld=Fc,qs.raycast(e,ro);for(let o=0,a=ro.length;o<a;o++){let l=ro[o];l.instanceId=r,l.object=this,t.push(l)}ro.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Eo(new Float32Array(s*this.count),s,this.count,na,Tn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hl=new D,ud=new D,dd=new qe,Rn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hl.subVectors(n,t).cross(ud.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dd.getNormalMatrix(e),s=this.coplanarPoint(hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new Dn,oo=new D,vs=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,o=new Rn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],T=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,m-d,_-p).normalize(),n[1].setComponents(l+r,f+c,m+d,_+p).normalize(),n[2].setComponents(l+o,f+h,m+g,_+T).normalize(),n[3].setComponents(l-o,f-h,m-g,_-T).normalize(),n[4].setComponents(l-a,f-u,m-x,_-y).normalize(),t===In)n[5].setComponents(l+a,f+u,m+x,_+y).normalize();else if(t===tr)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){return Ei.center.set(0,0,0),Ei.radius=.7071067811865476,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oo.x=s.normal.x>0?e.max.x:e.min.x,oo.y=s.normal.y>0?e.max.y:e.min.y,oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Li=class extends Dt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},dr=class extends Dt{constructor(e,t,n=_i,s,r,o,a=$t,l=$t,c,h=fs){if(h!==fs&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Di=class i extends lt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Un=class i extends lt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;T(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function T(){let _=new D,I=new D,A=0,C=(t-e)/n;for(let R=0;R<=r;R++){let b=[],M=R/r,L=M*(t-e)+e;for(let G=0;G<=s;G++){let V=G/s,W=V*l+a,$=Math.sin(W),H=Math.cos(W);I.x=L*$,I.y=-M*n+m,I.z=L*H,u.push(I.x,I.y,I.z),_.set($,C,H).normalize(),f.push(_.x,_.y,_.z),d.push(V,1-M),b.push(g++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let M=x[b][R],L=x[b+1][R],G=x[b+1][R+1],V=x[b][R+1];(e>0||b!==0)&&(h.push(M,L,V),A+=3),(t>0||b!==r-1)&&(h.push(L,G,V),A+=3)}c.addGroup(p,A,0),p+=A}function y(_){let I=g,A=new ie,C=new D,R=0,b=_===!0?e:t,M=_===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let L=g;for(let G=0;G<=s;G++){let W=G/s*l+a,$=Math.cos(W),H=Math.sin(W);C.x=b*H,C.y=m*M,C.z=b*$,u.push(C.x,C.y,C.z),f.push(0,M,0),A.x=$*.5+.5,A.y=H*.5*M+.5,d.push(A.x,A.y),g++}for(let G=0;G<s;G++){let V=I+G,W=L+G;_===!0?h.push(W,W+1,V):h.push(W+1,W,V),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fr=class i extends lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let y=new D,_=new D,I=new D;for(let A=0;A<t.length;A+=3)d(t[A+0],y),d(t[A+1],_),d(t[A+2],I),l(y,_,I,T)}function l(T,y,_,I){let A=I+1,C=[];for(let R=0;R<=A;R++){C[R]=[];let b=T.clone().lerp(_,R/A),M=y.clone().lerp(_,R/A),L=A-R;for(let G=0;G<=L;G++)G===0&&R===A?C[R][G]=b:C[R][G]=b.clone().lerp(M,G/L)}for(let R=0;R<A;R++)for(let b=0;b<2*(A-R)-1;b++){let M=Math.floor(b/2);b%2===0?(f(C[R][M+1]),f(C[R+1][M]),f(C[R][M])):(f(C[R][M+1]),f(C[R+1][M+1]),f(C[R+1][M]))}}function c(T){let y=new D;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(T),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let T=new D;for(let y=0;y<r.length;y+=3){T.x=r[y+0],T.y=r[y+1],T.z=r[y+2];let _=m(T)/2/Math.PI+.5,I=p(T)/Math.PI+.5;o.push(_,1-I)}g(),u()}function u(){for(let T=0;T<o.length;T+=6){let y=o[T+0],_=o[T+2],I=o[T+4],A=Math.max(y,_,I),C=Math.min(y,_,I);A>.9&&C<.1&&(y<.2&&(o[T+0]+=1),_<.2&&(o[T+2]+=1),I<.2&&(o[T+4]+=1))}}function f(T){r.push(T.x,T.y,T.z)}function d(T,y){let _=T*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){let T=new D,y=new D,_=new D,I=new D,A=new ie,C=new ie,R=new ie;for(let b=0,M=0;b<r.length;b+=9,M+=6){T.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),A.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),I.copy(T).add(y).add(_).divideScalar(3);let L=m(I);x(A,M+0,T,L),x(C,M+2,y,L),x(R,M+4,_,L)}}function x(T,y,_,I){I<0&&T.x===1&&(o[y]=T.x-1),_.x===0&&_.z===0&&(o[y]=I/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ie:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new at;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ze(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ze(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ys=class extends rn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ao=class extends ys{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wl(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ao=new D,ul=new Wl,dl=new Wl,fl=new Wl,Nn=class extends rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ao.subVectors(s[0],s[1]).add(s[0]),c=ao);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ao.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ao),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ul.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),dl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),fl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ul.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),dl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),fl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ul.calc(l),dl.calc(l),fl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bc(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function fd(i,e){let t=1-i;return t*t*e}function pd(i,e){return 2*(1-i)*i*e}function md(i,e){return i*i*e}function $s(i,e,t,n){return fd(i,e)+pd(i,t)+md(i,n)}function gd(i,e){let t=1-i;return t*t*t*e}function _d(i,e){let t=1-i;return 3*t*t*i*e}function xd(i,e){return 3*(1-i)*i*i*e}function vd(i,e){return i*i*i*e}function Qs(i,e,t,n,s){return gd(i,e)+_d(i,t)+xd(i,n)+vd(i,s)}var pr=class extends rn{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(e,s.x,r.x,o.x,a.x),Qs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Co=class extends rn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(e,s.x,r.x,o.x,a.x),Qs(e,s.y,r.y,o.y,a.y),Qs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mr=class extends rn{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ms=class extends rn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gr=class extends rn{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set($s(e,s.x,r.x,o.x),$s(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ui=class extends rn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set($s(e,s.x,r.x,o.x),$s(e,s.y,r.y,o.y),$s(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_r=class extends rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Bc(a,l.x,c.x,h.x,u.x),Bc(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},Ro=Object.freeze({__proto__:null,ArcCurve:Ao,CatmullRomCurve3:Nn,CubicBezierCurve:pr,CubicBezierCurve3:Co,EllipseCurve:ys,LineCurve:mr,LineCurve3:Ms,QuadraticBezierCurve:gr,QuadraticBezierCurve3:Ui,SplineCurve:_r}),Ss=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ro[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ro[s.type]().fromJSON(s))}return this}},xr=class extends Ss{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new mr(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new gr(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new pr(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new _r(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ys(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ni=class extends xr{constructor(e){super(e),this.uuid=Pn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new xr().fromJSON(s))}return this}};function yd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Oh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=wd(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return vr(r,o,t,a,l,c,0),o}function Oh(i,e,t,n,s){let r;if(s===Fd(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=zc(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=zc(o/n|0,i[o],i[o+1],r);return r&&bs(r,r.next)&&(Mr(r),r=r.next),r}function Fi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(bs(t,t.next)||pt(t.prev,t,t.next)===0)){if(Mr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function vr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Id(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Sd(i,n,s,r):Md(i)){e.push(l.i,i.i,c.i),Mr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=bd(Fi(i),e),vr(i,e,t,n,s,r,2)):o===2&&Td(i,e,t,n,s,r):vr(Fi(i),e,t,n,s,r,1);break}}}function Md(i){let e=i.prev,t=i,n=i.next;if(pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Zs(s,a,r,l,o,c,g.x,g.y)&&pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Sd(i,e,t,n){let s=i.prev,r=i,o=i.next;if(pt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),p=vl(d,g,e,t,n),T=vl(x,m,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=T;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Zs(a,h,l,u,c,f,y.x,y.y)&&pt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Zs(a,h,l,u,c,f,_.x,_.y)&&pt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Zs(a,h,l,u,c,f,y.x,y.y)&&pt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=T;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Zs(a,h,l,u,c,f,_.x,_.y)&&pt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function bd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!bs(n,s)&&zh(n,t,t.next,s)&&yr(n,s)&&yr(s,n)&&(e.push(n.i,t.i,s.i),Mr(t),Mr(t.next),t=i=s),t=t.next}while(t!==i);return Fi(t)}function Td(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dd(o,a)){let l=kh(o,a);o=Fi(o,o.next),l=Fi(l,l.next),vr(o,e,t,n,s,r,0),vr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function wd(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Oh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ld(c))}s.sort(Ed);for(let r=0;r<s.length;r++)t=Ad(s[r],t);return t}function Ed(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ad(i,e){let t=Cd(i,e);if(!t)return e;let n=kh(t,i);return Fi(n,n.next),Fi(t,t.next)}function Cd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(bs(i,t))return t;do{if(bs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Bh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);yr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Rd(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Rd(i,e){return pt(i.prev,i,e.prev)<0&&pt(e.next,i,i.next)<0}function Id(i,e,t,n){let s=i;do s.z===0&&(s.z=vl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pd(s)}function Pd(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function vl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ld(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Bh(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Zs(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Bh(i,e,t,n,s,r,o,a)}function Dd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ud(i,e)&&(yr(i,e)&&yr(e,i)&&Nd(i,e)&&(pt(i.prev,i,e.prev)||pt(i,e.prev,e))||bs(i,e)&&pt(i.prev,i,i.next)>0&&pt(e.prev,e,e.next)>0)}function pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function bs(i,e){return i.x===e.x&&i.y===e.y}function zh(i,e,t,n){let s=co(pt(i,e,t)),r=co(pt(i,e,n)),o=co(pt(t,n,i)),a=co(pt(t,n,e));return!!(s!==r&&o!==a||s===0&&lo(i,t,e)||r===0&&lo(i,n,e)||o===0&&lo(t,i,n)||a===0&&lo(t,e,n))}function lo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function co(i){return i>0?1:i<0?-1:0}function Ud(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&zh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function yr(i,e){return pt(i.prev,i,i.next)<0?pt(i,e,i.next)>=0&&pt(i,i.prev,e)>=0:pt(i,e,i.prev)<0||pt(i,i.next,e)<0}function Nd(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function kh(i,e){let t=yl(i.i,i.x,i.y),n=yl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function zc(i,e,t,n){let s=yl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fd(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ml=class{static triangulate(e,t,n=2){return yd(e,t,n)}},Ci=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];kc(e),Vc(n,e);let o=e.length;t.forEach(kc);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Vc(n,t[l]);let a=Ml.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function kc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ts=class i extends lt{constructor(e=new Ni([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:Od,y,_=!1,I,A,C,R;p&&(y=p.getSpacedPoints(h),_=!0,f=!1,I=p.computeFrenetFrames(h,!1),A=new D,C=new D,R=new D),f||(m=0,d=0,g=0,x=0);let b=a.extractPoints(c),M=b.shape,L=b.holes;if(!Ci.isClockWise(M)){M=M.reverse();for(let E=0,de=L.length;E<de;E++){let ee=L[E];Ci.isClockWise(ee)&&(L[E]=ee.reverse())}}function V(E){let ee=10000000000000001e-36,ae=E[0];for(let Q=1;Q<=E.length;Q++){let be=Q%E.length,te=E[be],w=te.x-ae.x,v=te.y-ae.y,F=w*w+v*v,Y=Math.max(Math.abs(te.x),Math.abs(te.y),Math.abs(ae.x),Math.abs(ae.y)),j=ee*Y*Y;if(F<=j){E.splice(be,1),Q--;continue}ae=te}}V(M),L.forEach(V);let W=L.length,$=M;for(let E=0;E<W;E++){let de=L[E];M=M.concat(de)}function H(E,de,ee){return de||console.error("THREE.ExtrudeGeometry: vec does not exist"),E.clone().addScaledVector(de,ee)}let se=M.length;function X(E,de,ee){let ae,Q,be,te=E.x-de.x,w=E.y-de.y,v=ee.x-E.x,F=ee.y-E.y,Y=te*te+w*w,j=te*F-w*v;if(Math.abs(j)>Number.EPSILON){let q=Math.sqrt(Y),we=Math.sqrt(v*v+F*F),_e=de.x-w/q,Ie=de.y+te/q,Ue=ee.x-F/we,oe=ee.y+v/we,ye=((Ue-_e)*F-(oe-Ie)*v)/(te*F-w*v);ae=_e+te*ye-E.x,Q=Ie+w*ye-E.y;let Ne=ae*ae+Q*Q;if(Ne<=2)return new ie(ae,Q);be=Math.sqrt(Ne/2)}else{let q=!1;te>Number.EPSILON?v>Number.EPSILON&&(q=!0):te<-Number.EPSILON?v<-Number.EPSILON&&(q=!0):Math.sign(w)===Math.sign(F)&&(q=!0),q?(ae=-w,Q=te,be=Math.sqrt(Y)):(ae=te,Q=w,be=Math.sqrt(Y/2))}return new ie(ae/be,Q/be)}let le=[];for(let E=0,de=$.length,ee=de-1,ae=E+1;E<de;E++,ee++,ae++)ee===de&&(ee=0),ae===de&&(ae=0),le[E]=X($[E],$[ee],$[ae]);let ve=[],Se,ze=le.concat();for(let E=0,de=W;E<de;E++){let ee=L[E];Se=[];for(let ae=0,Q=ee.length,be=Q-1,te=ae+1;ae<Q;ae++,be++,te++)be===Q&&(be=0),te===Q&&(te=0),Se[ae]=X(ee[ae],ee[be],ee[te]);ve.push(Se),ze=ze.concat(Se)}let Te;if(m===0)Te=Ci.triangulateShape($,L);else{let E=[],de=[];for(let ee=0;ee<m;ee++){let ae=ee/m,Q=d*Math.cos(ae*Math.PI/2),be=g*Math.sin(ae*Math.PI/2)+x;for(let te=0,w=$.length;te<w;te++){let v=H($[te],le[te],be);De(v.x,v.y,-Q),ae===0&&E.push(v)}for(let te=0,w=W;te<w;te++){let v=L[te];Se=ve[te];let F=[];for(let Y=0,j=v.length;Y<j;Y++){let q=H(v[Y],Se[Y],be);De(q.x,q.y,-Q),ae===0&&F.push(q)}ae===0&&de.push(F)}}Te=Ci.triangulateShape(E,de)}let z=Te.length,ce=g+x;for(let E=0;E<se;E++){let de=f?H(M[E],ze[E],ce):M[E];_?(C.copy(I.normals[0]).multiplyScalar(de.x),A.copy(I.binormals[0]).multiplyScalar(de.y),R.copy(y[0]).add(C).add(A),De(R.x,R.y,R.z)):De(de.x,de.y,0)}for(let E=1;E<=h;E++)for(let de=0;de<se;de++){let ee=f?H(M[de],ze[de],ce):M[de];_?(C.copy(I.normals[E]).multiplyScalar(ee.x),A.copy(I.binormals[E]).multiplyScalar(ee.y),R.copy(y[E]).add(C).add(A),De(R.x,R.y,R.z)):De(ee.x,ee.y,u/h*E)}for(let E=m-1;E>=0;E--){let de=E/m,ee=d*Math.cos(de*Math.PI/2),ae=g*Math.sin(de*Math.PI/2)+x;for(let Q=0,be=$.length;Q<be;Q++){let te=H($[Q],le[Q],ae);De(te.x,te.y,u+ee)}for(let Q=0,be=L.length;Q<be;Q++){let te=L[Q];Se=ve[Q];for(let w=0,v=te.length;w<v;w++){let F=H(te[w],Se[w],ae);_?De(F.x,F.y+y[h-1].y,y[h-1].x+ee):De(F.x,F.y,u+ee)}}}me(),fe();function me(){let E=s.length/3;if(f){let de=0,ee=se*de;for(let ae=0;ae<z;ae++){let Q=Te[ae];Ce(Q[2]+ee,Q[1]+ee,Q[0]+ee)}de=h+m*2,ee=se*de;for(let ae=0;ae<z;ae++){let Q=Te[ae];Ce(Q[0]+ee,Q[1]+ee,Q[2]+ee)}}else{for(let de=0;de<z;de++){let ee=Te[de];Ce(ee[2],ee[1],ee[0])}for(let de=0;de<z;de++){let ee=Te[de];Ce(ee[0]+se*h,ee[1]+se*h,ee[2]+se*h)}}n.addGroup(E,s.length/3-E,0)}function fe(){let E=s.length/3,de=0;Re($,de),de+=$.length;for(let ee=0,ae=L.length;ee<ae;ee++){let Q=L[ee];Re(Q,de),de+=Q.length}n.addGroup(E,s.length/3-E,1)}function Re(E,de){let ee=E.length;for(;--ee>=0;){let ae=ee,Q=ee-1;Q<0&&(Q=E.length-1);for(let be=0,te=h+m*2;be<te;be++){let w=se*be,v=se*(be+1),F=de+ae+w,Y=de+Q+w,j=de+Q+v,q=de+ae+v;et(F,Y,j,q)}}}function De(E,de,ee){l.push(E),l.push(de),l.push(ee)}function Ce(E,de,ee){ke(E),ke(de),ke(ee);let ae=s.length/3,Q=T.generateTopUV(n,s,ae-3,ae-2,ae-1);Oe(Q[0]),Oe(Q[1]),Oe(Q[2])}function et(E,de,ee,ae){ke(E),ke(de),ke(ae),ke(de),ke(ee),ke(ae);let Q=s.length/3,be=T.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);Oe(be[0]),Oe(be[1]),Oe(be[3]),Oe(be[1]),Oe(be[2]),Oe(be[3])}function ke(E){s.push(l[E*3+0]),s.push(l[E*3+1]),s.push(l[E*3+2])}function Oe(E){r.push(E.x),r.push(E.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Bd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ro[s.type]().fromJSON(s)),new i(n,e.options)}},Od={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ie(r,o),new ie(a,l),new ie(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ie(o,1-l),new ie(c,1-u),new ie(f,1-g),new ie(x,1-p)]:[new ie(a,1-l),new ie(h,1-u),new ie(d,1-g),new ie(m,1-p)]}};function Bd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Sr=class i extends fr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},$n=class i extends lt{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ze(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new D,f=new ie,d=new D,g=new D,x=new D,m=0,p=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:m=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let T=0;T<=t;T++){let y=n+T*h*s,_=Math.sin(y),I=Math.cos(y);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*_,u.y=e[A].y,u.z=e[A].x*I,o.push(u.x,u.y,u.z),f.x=T/t,f.y=A/(e.length-1),a.push(f.x,f.y);let C=l[3*A+0]*_,R=l[3*A+1],b=l[3*A+0]*I;c.push(C,R,b)}}for(let T=0;T<t;T++)for(let y=0;y<e.length-1;y++){let _=y+T*e.length,I=_,A=_+e.length,C=_+e.length+1,R=_+1;r.push(I,A,R),r.push(C,R,A)}this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},fi=class i extends fr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Qn=class i extends lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let T=p*f-o;for(let y=0;y<c;y++){let _=y*u-r;g.push(_,-T,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){let y=T+c*p,_=T+c*(p+1),I=T+1+c*(p+1),A=T+1+c*p;d.push(y,_,A),d.push(_,I,A)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},br=class i extends lt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new D,g=new ie;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let T=p+m,y=T,_=T+n+1,I=T+n+2,A=T+1;a.push(y,_,A),a.push(_,I,A)}}this.setIndex(a),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Vt=class i extends lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let T=[],y=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let I=0;I<=t;I++){let A=I/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+_,1-y),T.push(c++)}h.push(T)}for(let p=0;p<n;p++)for(let T=0;T<t;T++){let y=h[p][T+1],_=h[p][T],I=h[p+1][T],A=h[p+1][T+1];(p!==0||o>0)&&d.push(y,_,A),(p!==n-1||l<Math.PI)&&d.push(_,I,A)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Oi=class i extends lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,T=(s+1)*d+g;o.push(x,m,T),o.push(m,p,T)}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Mn=class i extends lt{constructor(e=new Ui(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new ie,h=new D,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),T(),p()}function m(y){h=e.getPointAt(y/t,h);let _=o.normals[y],I=o.binormals[y];for(let A=0;A<=s;A++){let C=A/s*Math.PI*2,R=Math.sin(C),b=-Math.cos(C);l.x=b*_.x+R*I.x,l.y=b*_.y+R*I.y,l.z=b*_.z+R*I.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let I=(s+1)*(y-1)+(_-1),A=(s+1)*y+(_-1),C=(s+1)*y+_,R=(s+1)*(y-1)+_;g.push(I,A,R),g.push(A,C,R)}}function T(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)c.x=y/t,c.y=_/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ro[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Sn=class extends Jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ut=class extends Sn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Io=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Po=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ho(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gl:r=e,a=2*t-n;break;case _l:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gl:o=e,l=2*n-t;break;case _l:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,T=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let I=0;I!==a;++I)r[I]=p*o[h+I]+T*o[c+I]+y*o[l+I]+_*o[u+I];return r}},Do=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Uo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ho(t,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ho(e.times,Array),values:ho(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case js:t=this.InterpolantFactoryMethodDiscrete;break;case _o:t=this.InterpolantFactoryMethodLinear;break;case uo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return uo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&zd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uo,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=_o;var pi=class extends on{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=js;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};No.prototype.ValueTypeName="color";var Fo=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};Fo.prototype.ValueTypeName="number";var Oo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Zn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Tr=class extends on{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends on{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=js;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};Bo.prototype.ValueTypeName="vector";var zo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Vh=new zo,ko=class{constructor(e){this.manager=e!==void 0?e:Vh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Er=class extends wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pl=new at,Gc=new D,Hc=new D,Sl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Gc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gc),Hc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hc),t.updateMatrixWorld(),pl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ar=class extends ar{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bl=class extends Sl{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new bl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vo=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Xl="\\[\\]\\.:\\/",kd=new RegExp("["+Xl+"]","g"),ql="[^"+Xl+"]",Vd="[^"+Xl.replace("\\.","")+"]",Gd=/((?:WC+[\/:])*)/.source.replace("WC",ql),Hd=/(WCOD+)?/.source.replace("WCOD",Vd),Wd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql),Xd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql),qd=new RegExp("^"+Gd+Hd+Wd+Xd+"$"),Yd=["material","materials","bones","map"],Tl=class{constructor(e,t,n){let s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kd,"")}static parseTrackName(e){let t=qd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Tl;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V0=new Float32Array(1);function Yl(i,e,t,n){let s=Zd(n);switch(t){case Ul:return i*e;case na:return i*e/s.components*s.byteLength;case ia:return i*e/s.components*s.byteLength;case Fl:return i*e*2/s.components*s.byteLength;case sa:return i*e*2/s.components*s.byteLength;case Nl:return i*e*3/s.components*s.byteLength;case dn:return i*e*4/s.components*s.byteLength;case ra:return i*e*4/s.components*s.byteLength;case Pr:case Lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dr:case Ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case aa:case ca:return Math.max(i,16)*Math.max(e,8)/4;case oa:case la:return Math.max(i,8)*Math.max(e,8)/2;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ga:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case va:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ya:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ba:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nr:case Aa:case Ca:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ol:case Ra:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ia:case Pa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zd(i){switch(i){case bn:case Pl:return{byteLength:1,components:1};case Es:case Ll:case xi:return{byteLength:2,components:1};case ea:case ta:return{byteLength:2,components:4};case _i:case jo:case Tn:return{byteLength:4,components:1};case Dl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"176"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="176");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function uu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Kd(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qd=`#ifdef USE_ALPHAHASH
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
#endif`,jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sf=`#ifdef USE_AOMAP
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
#endif`,rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,of=`#ifdef USE_BATCHING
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
#endif`,af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uf=`#ifdef USE_IRIDESCENCE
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
#endif`,df=`#ifdef USE_BUMPMAP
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mf=`#define PI 3.141592653589793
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
} // validated`,Sf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bf=`vec3 transformedNormal = objectNormal;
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
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,If=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uf=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Of=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zf=`#ifdef USE_GRADIENTMAP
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
}`,kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hf=`uniform bool receiveShadow;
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
#endif`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jf=`PhysicalMaterial material;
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
#endif`,Kf=`struct PhysicalMaterial {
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
}`,$f=`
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
#endif`,Qf=`#if defined( RE_IndirectDiffuse )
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
#endif`,jf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ep=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ap=`#if defined( USE_POINTS_UV )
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
#endif`,lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,up=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`#ifdef USE_MORPHTARGETS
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
#endif`,pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yp=`#ifdef USE_NORMALMAP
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
#endif`,Mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ap=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fp=`float getShadowMask() {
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
}`,Op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kp=`#ifdef USE_SKINNING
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
#endif`,Vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qp=`uniform sampler2D t2D;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`#include <common>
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
}`,sm=`#if DEPTH_PACKING == 3200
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
}`,rm=`#define DISTANCE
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
}`,om=`#define DISTANCE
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`uniform float scale;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,dm=`uniform vec3 diffuse;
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
}`,fm=`#define LAMBERT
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define MATCAP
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
}`,gm=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,xm=`#define NORMAL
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
}`,vm=`#define PHONG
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
}`,ym=`#define PHONG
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
}`,Mm=`#define STANDARD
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
}`,Sm=`#define STANDARD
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
}`,bm=`#define TOON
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
}`,Tm=`#define TOON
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
}`,wm=`uniform float size;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Cm=`uniform vec3 color;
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
}`,Rm=`uniform float rotation;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:$d,alphahash_pars_fragment:Qd,alphamap_fragment:jd,alphamap_pars_fragment:ef,alphatest_fragment:tf,alphatest_pars_fragment:nf,aomap_fragment:sf,aomap_pars_fragment:rf,batching_pars_vertex:of,batching_vertex:af,begin_vertex:lf,beginnormal_vertex:cf,bsdfs:hf,iridescence_fragment:uf,bumpmap_pars_fragment:df,clipping_planes_fragment:ff,clipping_planes_pars_fragment:pf,clipping_planes_pars_vertex:mf,clipping_planes_vertex:gf,color_fragment:_f,color_pars_fragment:xf,color_pars_vertex:vf,color_vertex:yf,common:Mf,cube_uv_reflection_fragment:Sf,defaultnormal_vertex:bf,displacementmap_pars_vertex:Tf,displacementmap_vertex:wf,emissivemap_fragment:Ef,emissivemap_pars_fragment:Af,colorspace_fragment:Cf,colorspace_pars_fragment:Rf,envmap_fragment:If,envmap_common_pars_fragment:Pf,envmap_pars_fragment:Lf,envmap_pars_vertex:Df,envmap_physical_pars_fragment:Wf,envmap_vertex:Uf,fog_vertex:Nf,fog_pars_vertex:Ff,fog_fragment:Of,fog_pars_fragment:Bf,gradientmap_pars_fragment:zf,lightmap_pars_fragment:kf,lights_lambert_fragment:Vf,lights_lambert_pars_fragment:Gf,lights_pars_begin:Hf,lights_toon_fragment:Xf,lights_toon_pars_fragment:qf,lights_phong_fragment:Yf,lights_phong_pars_fragment:Zf,lights_physical_fragment:Jf,lights_physical_pars_fragment:Kf,lights_fragment_begin:$f,lights_fragment_maps:Qf,lights_fragment_end:jf,logdepthbuf_fragment:ep,logdepthbuf_pars_fragment:tp,logdepthbuf_pars_vertex:np,logdepthbuf_vertex:ip,map_fragment:sp,map_pars_fragment:rp,map_particle_fragment:op,map_particle_pars_fragment:ap,metalnessmap_fragment:lp,metalnessmap_pars_fragment:cp,morphinstance_vertex:hp,morphcolor_vertex:up,morphnormal_vertex:dp,morphtarget_pars_vertex:fp,morphtarget_vertex:pp,normal_fragment_begin:mp,normal_fragment_maps:gp,normal_pars_fragment:_p,normal_pars_vertex:xp,normal_vertex:vp,normalmap_pars_fragment:yp,clearcoat_normal_fragment_begin:Mp,clearcoat_normal_fragment_maps:Sp,clearcoat_pars_fragment:bp,iridescence_pars_fragment:Tp,opaque_fragment:wp,packing:Ep,premultiplied_alpha_fragment:Ap,project_vertex:Cp,dithering_fragment:Rp,dithering_pars_fragment:Ip,roughnessmap_fragment:Pp,roughnessmap_pars_fragment:Lp,shadowmap_pars_fragment:Dp,shadowmap_pars_vertex:Up,shadowmap_vertex:Np,shadowmask_pars_fragment:Fp,skinbase_vertex:Op,skinning_pars_vertex:Bp,skinning_vertex:zp,skinnormal_vertex:kp,specularmap_fragment:Vp,specularmap_pars_fragment:Gp,tonemapping_fragment:Hp,tonemapping_pars_fragment:Wp,transmission_fragment:Xp,transmission_pars_fragment:qp,uv_pars_fragment:Yp,uv_pars_vertex:Zp,uv_vertex:Jp,worldpos_vertex:Kp,background_vert:$p,background_frag:Qp,backgroundCube_vert:jp,backgroundCube_frag:em,cube_vert:tm,cube_frag:nm,depth_vert:im,depth_frag:sm,distanceRGBA_vert:rm,distanceRGBA_frag:om,equirect_vert:am,equirect_frag:lm,linedashed_vert:cm,linedashed_frag:hm,meshbasic_vert:um,meshbasic_frag:dm,meshlambert_vert:fm,meshlambert_frag:pm,meshmatcap_vert:mm,meshmatcap_frag:gm,meshnormal_vert:_m,meshnormal_frag:xm,meshphong_vert:vm,meshphong_frag:ym,meshphysical_vert:Mm,meshphysical_frag:Sm,meshtoon_vert:bm,meshtoon_frag:Tm,points_vert:wm,points_frag:Em,shadow_vert:Am,shadow_frag:Cm,sprite_vert:Rm,sprite_frag:Im},xe={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},On={basic:{uniforms:Gt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Gt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Gt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Gt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Gt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Gt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Gt([xe.points,xe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Gt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Gt([xe.common,xe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Gt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Gt([xe.sprite,xe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Gt([xe.common,xe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Gt([xe.lights,xe.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};On.physical={uniforms:Gt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var La={r:0,b:0,g:0},Gi=new yn,Pm=new at;function Lm(i,e,t,n,s,r,o){let a=new Le(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,I=g(y);I===null?p(a,l):I&&I.isColor&&(p(I,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let I=g(_);I&&(I.isCubeTexture||I.mapping===Rr)?(h===void 0&&(h=new gt(new ui(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:Vi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gi.copy(_.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pm.makeRotationFromEuler(Gi)),h.material.toneMapped=Qe.getTransfer(I.colorSpace)!==ot,(u!==I||f!==I.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=I,f=I.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new gt(new Qn(2,2),new bt({name:"BackgroundMaterial",uniforms:Vi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(I.colorSpace)!==ot,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||f!==I.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=I,f=I.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(La,Hl(i)),n.buffers.color.setClear(La.r,La.g,La.b,_,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:T}}function Dm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,L,G,V,W){let $=!1,H=u(V,G,L);r!==H&&(r=H,c(r.object)),$=d(M,V,G,W),$&&g(M,V,G,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,_(M,L,G,V),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,G){let V=G.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let $=W[L.id];$===void 0&&($={},W[L.id]=$);let H=$[V];return H===void 0&&(H=f(l()),$[V]=H),H}function f(M){let L=[],G=[],V=[];for(let W=0;W<t;W++)L[W]=0,G[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:V,object:M,attributes:{},index:null}}function d(M,L,G,V){let W=r.attributes,$=L.attributes,H=0,se=G.getAttributes();for(let X in se)if(se[X].location>=0){let ve=W[X],Se=$[X];if(Se===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(Se=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(Se=M.instanceColor)),ve===void 0||ve.attribute!==Se||Se&&ve.data!==Se.data)return!0;H++}return r.attributesNum!==H||r.index!==V}function g(M,L,G,V){let W={},$=L.attributes,H=0,se=G.getAttributes();for(let X in se)if(se[X].location>=0){let ve=$[X];ve===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ve=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ve=M.instanceColor));let Se={};Se.attribute=ve,ve&&ve.data&&(Se.data=ve.data),W[X]=Se,H++}r.attributes=W,r.attributesNum=H,r.index=V}function x(){let M=r.newAttributes;for(let L=0,G=M.length;L<G;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){let G=r.newAttributes,V=r.enabledAttributes,W=r.attributeDivisors;G[M]=1,V[M]===0&&(i.enableVertexAttribArray(M),V[M]=1),W[M]!==L&&(i.vertexAttribDivisor(M,L),W[M]=L)}function T(){let M=r.newAttributes,L=r.enabledAttributes;for(let G=0,V=L.length;G<V;G++)L[G]!==M[G]&&(i.disableVertexAttribArray(G),L[G]=0)}function y(M,L,G,V,W,$,H){H===!0?i.vertexAttribIPointer(M,L,G,W,$):i.vertexAttribPointer(M,L,G,V,W,$)}function _(M,L,G,V){x();let W=V.attributes,$=G.getAttributes(),H=L.defaultAttributeValues;for(let se in $){let X=$[se];if(X.location>=0){let le=W[se];if(le===void 0&&(se==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),se==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),le!==void 0){let ve=le.normalized,Se=le.itemSize,ze=e.get(le);if(ze===void 0)continue;let Te=ze.buffer,z=ze.type,ce=ze.bytesPerElement,me=z===i.INT||z===i.UNSIGNED_INT||le.gpuType===jo;if(le.isInterleavedBufferAttribute){let fe=le.data,Re=fe.stride,De=le.offset;if(fe.isInstancedInterleavedBuffer){for(let Ce=0;Ce<X.locationSize;Ce++)p(X.location+Ce,fe.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ce=0;Ce<X.locationSize;Ce++)m(X.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let Ce=0;Ce<X.locationSize;Ce++)y(X.location+Ce,Se/X.locationSize,z,ve,Re*ce,(De+Se/X.locationSize*Ce)*ce,me)}else{if(le.isInstancedBufferAttribute){for(let fe=0;fe<X.locationSize;fe++)p(X.location+fe,le.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let fe=0;fe<X.locationSize;fe++)m(X.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let fe=0;fe<X.locationSize;fe++)y(X.location+fe,Se/X.locationSize,z,ve,Se*ce,Se/X.locationSize*fe*ce,me)}}else if(H!==void 0){let ve=H[se];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(X.location,ve);break;case 3:i.vertexAttrib3fv(X.location,ve);break;case 4:i.vertexAttrib4fv(X.location,ve);break;default:i.vertexAttrib1fv(X.location,ve)}}}}T()}function I(){R();for(let M in n){let L=n[M];for(let G in L){let V=L[G];for(let W in V)h(V[W].object),delete V[W];delete L[G]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let G in L){let V=L[G];for(let W in V)h(V[W].object),delete V[W];delete L[G]}delete n[M.id]}function C(M){for(let L in n){let G=n[L];if(G[M.id]===void 0)continue;let V=G[M.id];for(let W in V)h(V[W].object),delete V[W];delete G[M.id]}}function R(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function Um(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Nm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==dn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let R=C===xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==bn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Tn&&!R)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:I,maxSamples:A}}function Fm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Rn,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,y=T*4,_=p.clippingState||null;l.value=_,_=h(g,f,y,d);for(let I=0;I!==y;++I)_[I]=t[I];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(T,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Om(i){let e=new WeakMap;function t(o,a){return a===Ko?o.mapping=zi:a===$o&&(o.mapping=ki),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ko||a===$o)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new To(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Is=4,Gh=[.125,.215,.35,.446,.526,.582],Xi=20,Zl=new Ar,Hh=new Le,Jl=null,Kl=0,$l=0,Ql=!1,Wi=(1+Math.sqrt(5))/2,Rs=1/Wi,Wh=[new D(-Wi,Rs,0),new D(Wi,Rs,0),new D(-Rs,0,Wi),new D(Rs,0,Wi),new D(0,Wi,-Rs),new D(0,Wi,Rs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Bm=new D,Ls=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Bm}=r;Jl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jl,Kl,$l),this._renderer.xr.enabled=Ql,e.scissorTest=!1,Da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zi||e.mapping===ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),$l=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:xi,format:dn,colorSpace:Pi,depthBuffer:!1},s=Xh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zm(r)),this._blurMaterial=km(r,e,t)}return s}_compileMaterial(e){let t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,Zl)}_sceneToCubeUV(e,t,n,s,r){let l=new kt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Hh),u.toneMapping=ei,u.autoClear=!1;let g=new Kn({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),x=new gt(new ui,g),m=!1,p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(Hh),m=!0);for(let T=0;T<6;T++){let y=T%3;y===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):y===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let _=this._cubeSize;Da(s,y*_,T>2?_:0,_,_),u.setRenderTarget(s),m&&u.render(x,l),u.render(e,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===zi||e.mapping===ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Da(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Zl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wh[(s-r-1)%Wh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new gt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Xi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Xi;m>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xi}`);let p=[],T=0;for(let C=0;C<Xi;++C){let R=C/x,b=Math.exp(-R*R/2);p.push(b),C===0?T+=b:C<m&&(T+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/T;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[s],I=3*_*(s>y-Is?s-y+Is:0),A=4*(this._cubeSize-_);Da(t,I,A,3*_,2*_),l.setRenderTarget(t),l.render(u,Zl)}};function zm(i){let e=[],t=[],n=[],s=i,r=i-Is+1+Gh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Is?l=Gh[o-i+Is-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,T=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let A=0;A<d;A++){let C=A%3*2/3-1,R=A>2?0:-1,b=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];T.set(b,x*g*A),y.set(f,m*g*A);let M=[A,A,A,A,A,A];_.set(M,p*g*A)}let I=new lt;I.setAttribute("position",new qt(T,x)),I.setAttribute("uv",new qt(y,m)),I.setAttribute("faceIndex",new qt(_,p)),e.push(I),s>Is&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xh(i,e,t){let n=new un(i,e,t);return n.texture.mapping=Rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Da(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function km(i,e,t){let n=new Float32Array(Xi),s=new D(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lc(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function qh(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lc(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Yh(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function lc(){return`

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
	`}function Vm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ko||l===$o,h=l===zi||l===ki;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ls(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ls(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Gm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Fr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Hm(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let T=d.array;x=d.version;for(let y=0,_=T.length;y<_;y+=3){let I=T[y+0],A=T[y+1],C=T[y+2];f.push(I,A,A,C,C,I)}}else if(g!==void 0){let T=g.array;x=g.version;for(let y=0,_=T.length/3-1;y<_;y+=3){let I=y+0,A=y+1,C=y+2;f.push(I,A,A,C,C,I)}}else return;let m=new(Gl(f)?or:rr)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Wm(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let T=0;T<g;T++)p+=d[T]*x[T];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Xm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qm(i,e,t){let n=new WeakMap,s=new mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,I=1;_>e.maxTextureSize&&(I=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*I*4*u),C=new ir(A,_,I,u);C.type=Tn,C.needsUpdate=!0;let R=y*4;for(let M=0;M<u;M++){let L=m[M],G=p[M],V=T[M],W=_*I*4*M;for(let $=0;$<L.count;$++){let H=$*R;d===!0&&(s.fromBufferAttribute(L,$),A[W+H+0]=s.x,A[W+H+1]=s.y,A[W+H+2]=s.z,A[W+H+3]=0),g===!0&&(s.fromBufferAttribute(G,$),A[W+H+4]=s.x,A[W+H+5]=s.y,A[W+H+6]=s.z,A[W+H+7]=0),x===!0&&(s.fromBufferAttribute(V,$),A[W+H+8]=s.x,A[W+H+9]=s.y,A[W+H+10]=s.z,A[W+H+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new ie(_,I)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ym(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var du=new Dt,Zh=new dr(1,1),fu=new ir,pu=new Mo,mu=new lr,Jh=[],Kh=[],$h=new Float32Array(16),Qh=new Float32Array(9),jh=new Float32Array(4);function Ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Jh[s];if(r===void 0&&(r=new Float32Array(s),Jh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Tt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fa(i,e){let t=Kh[e];t===void 0&&(t=new Int32Array(e),Kh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function Qm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;jh.set(n),i.uniformMatrix2fv(this.addr,!1,jh),wt(t,n)}}function jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;Qh.set(n),i.uniformMatrix3fv(this.addr,!1,Qh),wt(t,n)}}function eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;$h.set(n),i.uniformMatrix4fv(this.addr,!1,$h),wt(t,n)}}function tg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function rg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zh.compareFunction=zl,r=Zh):r=du,t.setTexture2D(e||r,s)}function hg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pu,s)}function ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||mu,s)}function dg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fu,s)}function fg(i){switch(i){case 5126:return Zm;case 35664:return Jm;case 35665:return Km;case 35666:return $m;case 35674:return Qm;case 35675:return jm;case 35676:return eg;case 5124:case 35670:return tg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return og;case 36295:return ag;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return dg}}function pg(i,e){i.uniform1fv(this.addr,e)}function mg(i,e){let t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function gg(i,e){let t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function _g(i,e){let t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function xg(i,e){let t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function vg(i,e){let t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yg(i,e){let t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Mg(i,e){i.uniform1iv(this.addr,e)}function Sg(i,e){i.uniform2iv(this.addr,e)}function bg(i,e){i.uniform3iv(this.addr,e)}function Tg(i,e){i.uniform4iv(this.addr,e)}function wg(i,e){i.uniform1uiv(this.addr,e)}function Eg(i,e){i.uniform2uiv(this.addr,e)}function Ag(i,e){i.uniform3uiv(this.addr,e)}function Cg(i,e){i.uniform4uiv(this.addr,e)}function Rg(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||du,r[o])}function Ig(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pu,r[o])}function Pg(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||mu,r[o])}function Lg(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);Tt(n,r)||(i.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||fu,r[o])}function Dg(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return _g;case 35674:return xg;case 35675:return vg;case 35676:return yg;case 5124:case 35670:return Mg;case 35667:case 35671:return Sg;case 35668:case 35672:return bg;case 35669:case 35673:return Tg;case 5125:return wg;case 36294:return Eg;case 36295:return Ag;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Lg}}var ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fg(t.type)}},tc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dg(t.type)}},nc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},jl=/(\w+)(\])?(\[|\.)?/g;function eu(i,e){i.seq.push(e),i.map[e.id]=e}function Ug(i,e,t){let n=i.name,s=n.length;for(jl.lastIndex=0;;){let r=jl.exec(n),o=jl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){eu(t,c===void 0?new ec(a,i,e):new tc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new nc(a),eu(t,u)),t=u}}}var Ps=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ug(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function tu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ng=37297,Fg=0;function Og(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var nu=new qe;function Bg(i){Qe._getMatrix(nu,Qe.workingColorSpace,i);let e=`mat3( ${nu.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case er:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function iu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Og(i.getShaderSource(e),o)}else return s}function zg(i,e){let t=Bg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function kg(i,e){let t;switch(e){case fh:t="Linear";break;case ph:t="Reinhard";break;case mh:t="Cineon";break;case Jo:t="ACESFilmic";break;case _h:t="AgX";break;case xh:t="Neutral";break;case gh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ua=new D;function Vg(){Qe.getLuminanceCoefficients(Ua);let i=Ua.x.toFixed(4),e=Ua.y.toFixed(4),t=Ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Hg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Or(i){return i!==""}function su(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ru(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ic(i){return i.replace(Xg,Yg)}var qg=new Map;function Yg(i,e){let t=Ye[e];if(t===void 0){let n=qg.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ic(t)}var Zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(i){return i.replace(Zg,Jg)}function Jg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function au(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Kg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===El?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===qc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fn&&(e="SHADOWMAP_TYPE_VSM"),e}function $g(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zi:case ki:e="ENVMAP_TYPE_CUBE";break;case Rr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ki:e="ENVMAP_MODE_REFRACTION";break}return e}function jg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Rl:e="ENVMAP_BLENDING_MULTIPLY";break;case uh:e="ENVMAP_BLENDING_MIX";break;case dh:e="ENVMAP_BLENDING_ADD";break}return e}function e0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function t0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Kg(t),c=$g(t),h=Qg(t),u=jg(t),f=e0(t),d=Gg(t),g=Hg(r),x=s.createProgram(),m,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Or).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Or).join(`
`),p.length>0&&(p+=`
`)):(m=[au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),p=[au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?Ye.tonemapping_pars_fragment:"",t.toneMapping!==ei?kg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,zg("linearToOutputTexel",t.outputColorSpace),Vg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Or).join(`
`)),o=ic(o),o=su(o,t),o=ru(o,t),a=ic(a),a=su(a,t),a=ru(a,t),o=ou(o),a=ou(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=T+m+o,_=T+p+a,I=tu(s,s.VERTEX_SHADER,y),A=tu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,I),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(L){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(x).trim(),V=s.getShaderInfoLog(I).trim(),W=s.getShaderInfoLog(A).trim(),$=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,A);else{let se=iu(s,I,"vertex"),X=iu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+se+`
`+X)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(V===""||W==="")&&(H=!1);H&&(L.diagnostics={runnable:$,programLog:G,vertexShader:{log:V,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(I),s.deleteShader(A),R=new Ps(s,x),b=Wg(s,x)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Ng)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=A,this}var n0=0,sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rc(e),t.set(e,n)),n}},rc=class{constructor(e){this.id=n0++,this.code=e,this.usedTimes=0}};function i0(i,e,t,n,s,r,o){let a=new sr,l=new sc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,L,G,V){let W=G.fog,$=V.geometry,H=b.isMeshStandardMaterial?G.environment:null,se=(b.isMeshStandardMaterial?t:e).get(b.envMap||H),X=se&&se.mapping===Rr?se.image.height:null,le=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let ve=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Se=ve!==void 0?ve.length:0,ze=0;$.morphAttributes.position!==void 0&&(ze=1),$.morphAttributes.normal!==void 0&&(ze=2),$.morphAttributes.color!==void 0&&(ze=3);let Te,z,ce,me;if(le){let Je=On[le];Te=Je.vertexShader,z=Je.fragmentShader}else Te=b.vertexShader,z=b.fragmentShader,l.update(b),ce=l.getVertexShaderID(b),me=l.getFragmentShaderID(b);let fe=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),De=V.isInstancedMesh===!0,Ce=V.isBatchedMesh===!0,et=!!b.map,ke=!!b.matcap,Oe=!!se,E=!!b.aoMap,de=!!b.lightMap,ee=!!b.bumpMap,ae=!!b.normalMap,Q=!!b.displacementMap,be=!!b.emissiveMap,te=!!b.metalnessMap,w=!!b.roughnessMap,v=b.anisotropy>0,F=b.clearcoat>0,Y=b.dispersion>0,j=b.iridescence>0,q=b.sheen>0,we=b.transmission>0,_e=v&&!!b.anisotropyMap,Ie=F&&!!b.clearcoatMap,Ue=F&&!!b.clearcoatNormalMap,oe=F&&!!b.clearcoatRoughnessMap,ye=j&&!!b.iridescenceMap,Ne=j&&!!b.iridescenceThicknessMap,Ve=q&&!!b.sheenColorMap,Z=q&&!!b.sheenRoughnessMap,re=!!b.specularMap,he=!!b.specularColorMap,Ae=!!b.specularIntensityMap,P=we&&!!b.transmissionMap,J=we&&!!b.thicknessMap,B=!!b.gradientMap,K=!!b.alphaMap,ue=b.alphaTest>0,pe=!!b.alphaHash,Pe=!!b.extensions,tt=ei;b.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(tt=i.toneMapping);let ht={shaderID:le,shaderType:b.type,shaderName:b.name,vertexShader:Te,fragmentShader:z,defines:b.defines,customVertexShaderID:ce,customFragmentShaderID:me,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ce,batchingColor:Ce&&V._colorsTexture!==null,instancing:De,instancingColor:De&&V.instanceColor!==null,instancingMorph:De&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Pi,alphaToCoverage:!!b.alphaToCoverage,map:et,matcap:ke,envMap:Oe,envMapMode:Oe&&se.mapping,envMapCubeUVHeight:X,aoMap:E,lightMap:de,bumpMap:ee,normalMap:ae,displacementMap:f&&Q,emissiveMap:be,normalMapObjectSpace:ae&&b.normalMapType===Sh,normalMapTangentSpace:ae&&b.normalMapType===Bl,metalnessMap:te,roughnessMap:w,anisotropy:v,anisotropyMap:_e,clearcoat:F,clearcoatMap:Ie,clearcoatNormalMap:Ue,clearcoatRoughnessMap:oe,dispersion:Y,iridescence:j,iridescenceMap:ye,iridescenceThicknessMap:Ne,sheen:q,sheenColorMap:Ve,sheenRoughnessMap:Z,specularMap:re,specularColorMap:he,specularIntensityMap:Ae,transmission:we,transmissionMap:P,thicknessMap:J,gradientMap:B,opaque:b.transparent===!1&&b.blending===Ri&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:ue,alphaHash:pe,combine:b.combine,mapUv:et&&x(b.map.channel),aoMapUv:E&&x(b.aoMap.channel),lightMapUv:de&&x(b.lightMap.channel),bumpMapUv:ee&&x(b.bumpMap.channel),normalMapUv:ae&&x(b.normalMap.channel),displacementMapUv:Q&&x(b.displacementMap.channel),emissiveMapUv:be&&x(b.emissiveMap.channel),metalnessMapUv:te&&x(b.metalnessMap.channel),roughnessMapUv:w&&x(b.roughnessMap.channel),anisotropyMapUv:_e&&x(b.anisotropyMap.channel),clearcoatMapUv:Ie&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Ue&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Z&&x(b.sheenRoughnessMap.channel),specularMapUv:re&&x(b.specularMap.channel),specularColorMapUv:he&&x(b.specularColorMap.channel),specularIntensityMapUv:Ae&&x(b.specularIntensityMap.channel),transmissionMapUv:P&&x(b.transmissionMap.channel),thicknessMapUv:J&&x(b.thicknessMap.channel),alphaMapUv:K&&x(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ae||v),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!$.attributes.uv&&(et||K),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Re,skinning:V.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:ze,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:et&&b.map.isVideoTexture===!0&&Qe.getTransfer(b.map.colorSpace)===ot,decodeVideoTextureEmissive:be&&b.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(b.emissiveMap.colorSpace)===ot,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ft,flipSided:b.side===Nt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&b.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(T(M,b),y(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function T(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let M=g[b.type],L;if(M){let G=On[M];L=Nh.clone(G.uniforms)}else L=b.uniforms;return L}function I(b,M){let L;for(let G=0,V=h.length;G<V;G++){let W=h[G];if(W.cacheKey===M){L=W,++L.usedTimes;break}}return L===void 0&&(L=new t0(i,M,b,r),h.push(L)),L}function A(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:I,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:R}}function s0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function r0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function lu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||r0),n.length>1&&n.sort(f||lu),s.length>1&&s.sort(f||lu)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function o0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new cu,i.set(n,[o])):s>=r.length?(o=new cu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function a0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Le};break;case"SpotLight":t={position:new D,direction:new D,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function l0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var c0=0;function h0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function u0(i){let e=new a0,t=l0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new at,o=new at;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,T=0,y=0,_=0,I=0,A=0,C=0;c.sort(h0);for(let b=0,M=c.length;b<M;b++){let L=c[b],G=L.color,V=L.intensity,W=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=G.r*V,u+=G.g*V,f+=G.b*V;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],V);C++}else if(L.isDirectionalLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let se=L.shadow,X=t.get(L);X.shadowIntensity=se.intensity,X.shadowBias=se.bias,X.shadowNormalBias=se.normalBias,X.shadowRadius=se.radius,X.shadowMapSize=se.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=L.shadow.matrix,T++}n.directional[d]=H,d++}else if(L.isSpotLight){let H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(G).multiplyScalar(V),H.distance=W,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[x]=H;let se=L.shadow;if(L.map&&(n.spotLightMap[I]=L.map,I++,se.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[x]=se.matrix,L.castShadow){let X=t.get(L);X.shadowIntensity=se.intensity,X.shadowBias=se.bias,X.shadowNormalBias=se.normalBias,X.shadowRadius=se.radius,X.shadowMapSize=se.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=$,_++}x++}else if(L.isRectAreaLight){let H=e.get(L);H.color.copy(G).multiplyScalar(V),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=H,m++}else if(L.isPointLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let se=L.shadow,X=t.get(L);X.shadowIntensity=se.intensity,X.shadowBias=se.bias,X.shadowNormalBias=se.normalBias,X.shadowRadius=se.radius,X.shadowMapSize=se.mapSize,X.shadowCameraNear=se.camera.near,X.shadowCameraFar=se.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=H,g++}else if(L.isHemisphereLight){let H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(V),H.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==T||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==I||R.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+I-A,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=T,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=I,R.numLightProbes=C,n.version=c0++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,T=c.length;p<T;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function hu(i){let e=new u0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function d0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new hu(i),e.set(s,[a])):r>=o.length?(a=new hu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var f0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p0=`uniform sampler2D shadow_pass;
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
}`;function m0(i,e,t){let n=new vs,s=new ie,r=new ie,o=new mt,a=new Io({depthPacking:Mh}),l=new Po,c={},h=t.maxTextureSize,u={[qn]:Nt,[Nt]:qn,[ft]:ft},f=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:f0,fragmentShader:p0}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new lt;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new gt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=El;let p=this.type;this.render=function(A,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),G=i.state;G.setBlending(jn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let V=p!==Fn&&this.type===Fn,W=p===Fn&&this.type!==Fn;for(let $=0,H=A.length;$<H;$++){let se=A[$],X=se.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let le=X.getFrameExtents();if(s.multiply(le),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,X.mapSize.y=r.y)),X.map===null||V===!0||W===!0){let Se=this.type!==Fn?{minFilter:$t,magFilter:$t}:{};X.map!==null&&X.map.dispose(),X.map=new un(s.x,s.y,Se),X.map.texture.name=se.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let ve=X.getViewportCount();for(let Se=0;Se<ve;Se++){let ze=X.getViewport(Se);o.set(r.x*ze.x,r.y*ze.y,r.x*ze.z,r.y*ze.w),G.viewport(o),X.updateMatrices(se,Se),n=X.getFrustum(),_(C,R,X.camera,se,this.type)}X.isPointLightShadow!==!0&&this.type===Fn&&T(X,R),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,L)};function T(A,C){let R=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new un(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,R,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,R,d,x,null)}function y(A,C,R,b){let M=null,L=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)M=L;else if(M=R.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let G=M.uuid,V=C.uuid,W=c[G];W===void 0&&(W={},c[G]=W);let $=W[V];$===void 0&&($=M.clone(),W[V]=$,C.addEventListener("dispose",I)),M=$}if(M.visible=C.visible,M.wireframe=C.wireframe,b===Fn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let G=i.properties.get(M);G.light=R}return M}function _(A,C,R,b,M){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Fn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let V=e.update(A),W=A.material;if(Array.isArray(W)){let $=V.groups;for(let H=0,se=$.length;H<se;H++){let X=$[H],le=W[X.materialIndex];if(le&&le.visible){let ve=y(A,le,b,M);A.onBeforeShadow(i,A,C,R,V,ve,X),i.renderBufferDirect(R,null,V,ve,A,X),A.onAfterShadow(i,A,C,R,V,ve,X)}}}else if(W.visible){let $=y(A,W,b,M);A.onBeforeShadow(i,A,C,R,V,$,null),i.renderBufferDirect(R,null,V,$,A,null),A.onAfterShadow(i,A,C,R,V,$,null)}}let G=A.children;for(let V=0,W=G.length;V<W;V++)_(G[V],C,R,b,M)}function I(A){A.target.removeEventListener("dispose",I);for(let R in c){let b=c[R],M=A.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var g0={[Go]:Ho,[Wo]:Yo,[Xo]:Zo,[Ii]:qo,[Ho]:Go,[Yo]:Wo,[Zo]:Xo,[qo]:Ii};function _0(i,e){function t(){let P=!1,J=new mt,B=null,K=new mt(0,0,0,0);return{setMask:function(ue){B!==ue&&!P&&(i.colorMask(ue,ue,ue,ue),B=ue)},setLocked:function(ue){P=ue},setClear:function(ue,pe,Pe,tt,ht){ht===!0&&(ue*=tt,pe*=tt,Pe*=tt),J.set(ue,pe,Pe,tt),K.equals(J)===!1&&(i.clearColor(ue,pe,Pe,tt),K.copy(J))},reset:function(){P=!1,B=null,K.set(-1,0,0,0)}}}function n(){let P=!1,J=!1,B=null,K=null,ue=null;return{setReversed:function(pe){if(J!==pe){let Pe=e.get("EXT_clip_control");pe?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),J=pe;let tt=ue;ue=null,this.setClear(tt)}},getReversed:function(){return J},setTest:function(pe){pe?fe(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(pe){B!==pe&&!P&&(i.depthMask(pe),B=pe)},setFunc:function(pe){if(J&&(pe=g0[pe]),K!==pe){switch(pe){case Go:i.depthFunc(i.NEVER);break;case Ho:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case Ii:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case qo:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case Zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=pe}},setLocked:function(pe){P=pe},setClear:function(pe){ue!==pe&&(J&&(pe=1-pe),i.clearDepth(pe),ue=pe)},reset:function(){P=!1,B=null,K=null,ue=null,J=!1}}}function s(){let P=!1,J=null,B=null,K=null,ue=null,pe=null,Pe=null,tt=null,ht=null;return{setTest:function(Je){P||(Je?fe(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Je){J!==Je&&!P&&(i.stencilMask(Je),J=Je)},setFunc:function(Je,Et,At){(B!==Je||K!==Et||ue!==At)&&(i.stencilFunc(Je,Et,At),B=Je,K=Et,ue=At)},setOp:function(Je,Et,At){(pe!==Je||Pe!==Et||tt!==At)&&(i.stencilOp(Je,Et,At),pe=Je,Pe=Et,tt=At)},setLocked:function(Je){P=Je},setClear:function(Je){ht!==Je&&(i.clearStencil(Je),ht=Je)},reset:function(){P=!1,J=null,B=null,K=null,ue=null,pe=null,Pe=null,tt=null,ht=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,T=null,y=null,_=null,I=null,A=null,C=new Le(0,0,0),R=0,b=!1,M=null,L=null,G=null,V=null,W=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,se=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=se>=1):X.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=se>=2);let le=null,ve={},Se=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),Te=new mt().fromArray(Se),z=new mt().fromArray(ze);function ce(P,J,B,K){let ue=new Uint8Array(4),pe=i.createTexture();i.bindTexture(P,pe),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<B;Pe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(J+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return pe}let me={};me[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(Ii),ee(!1),ae(wl),fe(i.CULL_FACE),E(jn);function fe(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Re(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function De(P,J){return u[P]!==J?(i.bindFramebuffer(P,J),u[P]=J,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=J),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Ce(P,J){let B=d,K=!1;if(P){B=f.get(J),B===void 0&&(B=[],f.set(J,B));let ue=P.textures;if(B.length!==ue.length||B[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Pe=ue.length;pe<Pe;pe++)B[pe]=i.COLOR_ATTACHMENT0+pe;B.length=ue.length,K=!0}}else B[0]!==i.BACK&&(B[0]=i.BACK,K=!0);K&&i.drawBuffers(B)}function et(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let ke={[hi]:i.FUNC_ADD,[Zc]:i.FUNC_SUBTRACT,[Jc]:i.FUNC_REVERSE_SUBTRACT};ke[Kc]=i.MIN,ke[$c]=i.MAX;let Oe={[Qc]:i.ZERO,[jc]:i.ONE,[eh]:i.SRC_COLOR,[fo]:i.SRC_ALPHA,[oh]:i.SRC_ALPHA_SATURATE,[sh]:i.DST_COLOR,[nh]:i.DST_ALPHA,[th]:i.ONE_MINUS_SRC_COLOR,[po]:i.ONE_MINUS_SRC_ALPHA,[rh]:i.ONE_MINUS_DST_COLOR,[ih]:i.ONE_MINUS_DST_ALPHA,[ah]:i.CONSTANT_COLOR,[lh]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[hh]:i.ONE_MINUS_CONSTANT_ALPHA};function E(P,J,B,K,ue,pe,Pe,tt,ht,Je){if(P===jn){x===!0&&(Re(i.BLEND),x=!1);return}if(x===!1&&(fe(i.BLEND),x=!0),P!==Yc){if(P!==m||Je!==b){if((p!==hi||_!==hi)&&(i.blendEquation(i.FUNC_ADD),p=hi,_=hi),Je)switch(P){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cr:i.blendFunc(i.ONE,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}T=null,y=null,I=null,A=null,C.set(0,0,0),R=0,m=P,b=Je}return}ue=ue||J,pe=pe||B,Pe=Pe||K,(J!==p||ue!==_)&&(i.blendEquationSeparate(ke[J],ke[ue]),p=J,_=ue),(B!==T||K!==y||pe!==I||Pe!==A)&&(i.blendFuncSeparate(Oe[B],Oe[K],Oe[pe],Oe[Pe]),T=B,y=K,I=pe,A=Pe),(tt.equals(C)===!1||ht!==R)&&(i.blendColor(tt.r,tt.g,tt.b,ht),C.copy(tt),R=ht),m=P,b=!1}function de(P,J){P.side===ft?Re(i.CULL_FACE):fe(i.CULL_FACE);let B=P.side===Nt;J&&(B=!B),ee(B),P.blending===Ri&&P.transparent===!1?E(jn):E(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let K=P.stencilWrite;a.setTest(K),K&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),be(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(P){M!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),M=P)}function ae(P){P!==Wc?(fe(i.CULL_FACE),P!==L&&(P===wl?i.cullFace(i.BACK):P===Xc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),L=P}function Q(P){P!==G&&(H&&i.lineWidth(P),G=P)}function be(P,J,B){P?(fe(i.POLYGON_OFFSET_FILL),(V!==J||W!==B)&&(i.polygonOffset(J,B),V=J,W=B)):Re(i.POLYGON_OFFSET_FILL)}function te(P){P?fe(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function w(P){P===void 0&&(P=i.TEXTURE0+$-1),le!==P&&(i.activeTexture(P),le=P)}function v(P,J,B){B===void 0&&(le===null?B=i.TEXTURE0+$-1:B=le);let K=ve[B];K===void 0&&(K={type:void 0,texture:void 0},ve[B]=K),(K.type!==P||K.texture!==J)&&(le!==B&&(i.activeTexture(B),le=B),i.bindTexture(P,J||me[P]),K.type=P,K.texture=J)}function F(){let P=ve[le];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Y(){try{i.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function q(){try{i.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function we(){try{i.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function _e(){try{i.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ue(){try{i.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function oe(){try{i.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ye(){try{i.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ne(){try{i.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ve(P){Te.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Te.copy(P))}function Z(P){z.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),z.copy(P))}function re(P,J){let B=c.get(J);B===void 0&&(B=new WeakMap,c.set(J,B));let K=B.get(P);K===void 0&&(K=i.getUniformBlockIndex(J,P.name),B.set(P,K))}function he(P,J){let K=c.get(J).get(P);l.get(J)!==K&&(i.uniformBlockBinding(J,K,P.__bindingPointIndex),l.set(J,K))}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},le=null,ve={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,T=null,y=null,_=null,I=null,A=null,C=new Le(0,0,0),R=0,b=!1,M=null,L=null,G=null,V=null,W=null,Te.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:Re,bindFramebuffer:De,drawBuffers:Ce,useProgram:et,setBlending:E,setMaterial:de,setFlipSided:ee,setCullFace:ae,setLineWidth:Q,setPolygonOffset:be,setScissorTest:te,activeTexture:w,bindTexture:v,unbindTexture:F,compressedTexImage2D:Y,compressedTexImage3D:j,texImage2D:ye,texImage3D:Ne,updateUBOMapping:re,uniformBlockBinding:he,texStorage2D:Ue,texStorage3D:oe,texSubImage2D:q,texSubImage3D:we,compressedTexSubImage2D:_e,compressedTexSubImage3D:Ie,scissor:Ve,viewport:Z,reset:Ae}}function x0(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return d?new OffscreenCanvas(w,v):nr("canvas")}function x(w,v,F){let Y=1,j=te(w);if((j.width>F||j.height>F)&&(Y=F/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let q=Math.floor(Y*j.width),we=Math.floor(Y*j.height);u===void 0&&(u=g(q,we));let _e=v?g(q,we):u;return _e.width=q,_e.height=we,_e.getContext("2d").drawImage(w,0,0,q,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+we+")."),_e}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,v,F,Y,j=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let q=v;if(v===i.RED&&(F===i.FLOAT&&(q=i.R32F),F===i.HALF_FLOAT&&(q=i.R16F),F===i.UNSIGNED_BYTE&&(q=i.R8)),v===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.R8UI),F===i.UNSIGNED_SHORT&&(q=i.R16UI),F===i.UNSIGNED_INT&&(q=i.R32UI),F===i.BYTE&&(q=i.R8I),F===i.SHORT&&(q=i.R16I),F===i.INT&&(q=i.R32I)),v===i.RG&&(F===i.FLOAT&&(q=i.RG32F),F===i.HALF_FLOAT&&(q=i.RG16F),F===i.UNSIGNED_BYTE&&(q=i.RG8)),v===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RG8UI),F===i.UNSIGNED_SHORT&&(q=i.RG16UI),F===i.UNSIGNED_INT&&(q=i.RG32UI),F===i.BYTE&&(q=i.RG8I),F===i.SHORT&&(q=i.RG16I),F===i.INT&&(q=i.RG32I)),v===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(q=i.RGB16UI),F===i.UNSIGNED_INT&&(q=i.RGB32UI),F===i.BYTE&&(q=i.RGB8I),F===i.SHORT&&(q=i.RGB16I),F===i.INT&&(q=i.RGB32I)),v===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),F===i.UNSIGNED_INT&&(q=i.RGBA32UI),F===i.BYTE&&(q=i.RGBA8I),F===i.SHORT&&(q=i.RGBA16I),F===i.INT&&(q=i.RGBA32I)),v===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),v===i.RGBA){let we=j?er:Qe.getTransfer(Y);F===i.FLOAT&&(q=i.RGBA32F),F===i.HALF_FLOAT&&(q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(q=we===ot?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(w,v){let F;return w?v===null||v===_i||v===As?F=i.DEPTH24_STENCIL8:v===Tn?F=i.DEPTH32F_STENCIL8:v===Es&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===_i||v===As?F=i.DEPTH_COMPONENT24:v===Tn?F=i.DEPTH_COMPONENT32F:v===Es&&(F=i.DEPTH_COMPONENT16),F}function I(w,v){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==$t&&w.minFilter!==vn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function A(w){let v=w.target;v.removeEventListener("dispose",A),R(v),v.isVideoTexture&&h.delete(v)}function C(w){let v=w.target;v.removeEventListener("dispose",C),M(v)}function R(w){let v=n.get(w);if(v.__webglInit===void 0)return;let F=w.source,Y=f.get(F);if(Y){let j=Y[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(w),Object.keys(Y).length===0&&f.delete(F)}n.remove(w)}function b(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let F=w.source,Y=f.get(F);delete Y[v.__cacheKey],o.memory.textures--}function M(w){let v=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let j=0;j<v.__webglFramebuffer[Y].length;j++)i.deleteFramebuffer(v.__webglFramebuffer[Y][j]);else i.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[Y]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let F=w.textures;for(let Y=0,j=F.length;Y<j;Y++){let q=n.get(F[Y]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(F[Y])}n.remove(w)}let L=0;function G(){L=0}function V(){let w=L;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),L+=1,w}function W(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function $(w,v){let F=n.get(w);if(w.isVideoTexture&&Q(w),w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){let Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(F,w,v);return}}t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+v)}function H(w,v){let F=n.get(w);if(w.version>0&&F.__version!==w.version){z(F,w,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+v)}function se(w,v){let F=n.get(w);if(w.version>0&&F.__version!==w.version){z(F,w,v);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+v)}function X(w,v){let F=n.get(w);if(w.version>0&&F.__version!==w.version){ce(F,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+v)}let le={[mo]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[go]:i.MIRRORED_REPEAT},ve={[$t]:i.NEAREST,[vh]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Qo]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Se={[bh]:i.NEVER,[Rh]:i.ALWAYS,[Th]:i.LESS,[zl]:i.LEQUAL,[wh]:i.EQUAL,[Ch]:i.GEQUAL,[Eh]:i.GREATER,[Ah]:i.NOTEQUAL};function ze(w,v){if(v.type===Tn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===vn||v.magFilter===Qo||v.magFilter===Ir||v.magFilter===gi||v.minFilter===vn||v.minFilter===Qo||v.minFilter===Ir||v.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,le[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,le[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,le[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ve[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ve[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Se[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===$t||v.minFilter!==Ir&&v.minFilter!==gi||v.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Te(w,v){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",A));let Y=v.source,j=f.get(Y);j===void 0&&(j={},f.set(Y,j));let q=W(v);if(q!==w.__cacheKey){j[q]===void 0&&(j[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),j[q].usedTimes++;let we=j[w.__cacheKey];we!==void 0&&(j[w.__cacheKey].usedTimes--,we.usedTimes===0&&b(v)),w.__cacheKey=q,w.__webglTexture=j[q].texture}return F}function z(w,v,F){let Y=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=i.TEXTURE_3D);let j=Te(w,v),q=v.source;t.bindTexture(Y,w.__webglTexture,i.TEXTURE0+F);let we=n.get(q);if(q.version!==we.__version||j===!0){t.activeTexture(i.TEXTURE0+F);let _e=Qe.getPrimaries(Qe.workingColorSpace),Ie=v.colorSpace===ti?null:Qe.getPrimaries(v.colorSpace),Ue=v.colorSpace===ti||_e===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let oe=x(v.image,!1,s.maxTextureSize);oe=be(v,oe);let ye=r.convert(v.format,v.colorSpace),Ne=r.convert(v.type),Ve=y(v.internalFormat,ye,Ne,v.colorSpace,v.isVideoTexture);ze(Y,v);let Z,re=v.mipmaps,he=v.isVideoTexture!==!0,Ae=we.__version===void 0||j===!0,P=q.dataReady,J=I(v,oe);if(v.isDepthTexture)Ve=_(v.format===Cs,v.type),Ae&&(he?t.texStorage2D(i.TEXTURE_2D,1,Ve,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Ve,oe.width,oe.height,0,ye,Ne,null));else if(v.isDataTexture)if(re.length>0){he&&Ae&&t.texStorage2D(i.TEXTURE_2D,J,Ve,re[0].width,re[0].height);for(let B=0,K=re.length;B<K;B++)Z=re[B],he?P&&t.texSubImage2D(i.TEXTURE_2D,B,0,0,Z.width,Z.height,ye,Ne,Z.data):t.texImage2D(i.TEXTURE_2D,B,Ve,Z.width,Z.height,0,ye,Ne,Z.data);v.generateMipmaps=!1}else he?(Ae&&t.texStorage2D(i.TEXTURE_2D,J,Ve,oe.width,oe.height),P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,ye,Ne,oe.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,oe.width,oe.height,0,ye,Ne,oe.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){he&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,J,Ve,re[0].width,re[0].height,oe.depth);for(let B=0,K=re.length;B<K;B++)if(Z=re[B],v.format!==dn)if(ye!==null)if(he){if(P)if(v.layerUpdates.size>0){let ue=Yl(Z.width,Z.height,v.format,v.type);for(let pe of v.layerUpdates){let Pe=Z.data.subarray(pe*ue/Z.data.BYTES_PER_ELEMENT,(pe+1)*ue/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,pe,Z.width,Z.height,1,ye,Pe)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,Z.width,Z.height,oe.depth,ye,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,B,Ve,Z.width,Z.height,oe.depth,0,Z.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,Z.width,Z.height,oe.depth,ye,Ne,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,B,Ve,Z.width,Z.height,oe.depth,0,ye,Ne,Z.data)}else{he&&Ae&&t.texStorage2D(i.TEXTURE_2D,J,Ve,re[0].width,re[0].height);for(let B=0,K=re.length;B<K;B++)Z=re[B],v.format!==dn?ye!==null?he?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,B,0,0,Z.width,Z.height,ye,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,B,Ve,Z.width,Z.height,0,Z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?P&&t.texSubImage2D(i.TEXTURE_2D,B,0,0,Z.width,Z.height,ye,Ne,Z.data):t.texImage2D(i.TEXTURE_2D,B,Ve,Z.width,Z.height,0,ye,Ne,Z.data)}else if(v.isDataArrayTexture)if(he){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,J,Ve,oe.width,oe.height,oe.depth),P)if(v.layerUpdates.size>0){let B=Yl(oe.width,oe.height,v.format,v.type);for(let K of v.layerUpdates){let ue=oe.data.subarray(K*B/oe.data.BYTES_PER_ELEMENT,(K+1)*B/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,oe.width,oe.height,1,ye,Ne,ue)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ye,Ne,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,oe.width,oe.height,oe.depth,0,ye,Ne,oe.data);else if(v.isData3DTexture)he?(Ae&&t.texStorage3D(i.TEXTURE_3D,J,Ve,oe.width,oe.height,oe.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ye,Ne,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,oe.width,oe.height,oe.depth,0,ye,Ne,oe.data);else if(v.isFramebufferTexture){if(Ae)if(he)t.texStorage2D(i.TEXTURE_2D,J,Ve,oe.width,oe.height);else{let B=oe.width,K=oe.height;for(let ue=0;ue<J;ue++)t.texImage2D(i.TEXTURE_2D,ue,Ve,B,K,0,ye,Ne,null),B>>=1,K>>=1}}else if(re.length>0){if(he&&Ae){let B=te(re[0]);t.texStorage2D(i.TEXTURE_2D,J,Ve,B.width,B.height)}for(let B=0,K=re.length;B<K;B++)Z=re[B],he?P&&t.texSubImage2D(i.TEXTURE_2D,B,0,0,ye,Ne,Z):t.texImage2D(i.TEXTURE_2D,B,Ve,ye,Ne,Z);v.generateMipmaps=!1}else if(he){if(Ae){let B=te(oe);t.texStorage2D(i.TEXTURE_2D,J,Ve,B.width,B.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Ne,oe)}else t.texImage2D(i.TEXTURE_2D,0,Ve,ye,Ne,oe);m(v)&&p(Y),we.__version=q.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ce(w,v,F){if(v.image.length!==6)return;let Y=Te(w,v),j=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+F);let q=n.get(j);if(j.version!==q.__version||Y===!0){t.activeTexture(i.TEXTURE0+F);let we=Qe.getPrimaries(Qe.workingColorSpace),_e=v.colorSpace===ti?null:Qe.getPrimaries(v.colorSpace),Ie=v.colorSpace===ti||we===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Ue=v.isCompressedTexture||v.image[0].isCompressedTexture,oe=v.image[0]&&v.image[0].isDataTexture,ye=[];for(let K=0;K<6;K++)!Ue&&!oe?ye[K]=x(v.image[K],!0,s.maxCubemapSize):ye[K]=oe?v.image[K].image:v.image[K],ye[K]=be(v,ye[K]);let Ne=ye[0],Ve=r.convert(v.format,v.colorSpace),Z=r.convert(v.type),re=y(v.internalFormat,Ve,Z,v.colorSpace),he=v.isVideoTexture!==!0,Ae=q.__version===void 0||Y===!0,P=j.dataReady,J=I(v,Ne);ze(i.TEXTURE_CUBE_MAP,v);let B;if(Ue){he&&Ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,J,re,Ne.width,Ne.height);for(let K=0;K<6;K++){B=ye[K].mipmaps;for(let ue=0;ue<B.length;ue++){let pe=B[ue];v.format!==dn?Ve!==null?he?P&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,0,0,pe.width,pe.height,Ve,pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,re,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,0,0,pe.width,pe.height,Ve,Z,pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue,re,pe.width,pe.height,0,Ve,Z,pe.data)}}}else{if(B=v.mipmaps,he&&Ae){B.length>0&&J++;let K=te(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,J,re,K.width,K.height)}for(let K=0;K<6;K++)if(oe){he?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ye[K].width,ye[K].height,Ve,Z,ye[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,re,ye[K].width,ye[K].height,0,Ve,Z,ye[K].data);for(let ue=0;ue<B.length;ue++){let Pe=B[ue].image[K].image;he?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,0,0,Pe.width,Pe.height,Ve,Z,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,re,Pe.width,Pe.height,0,Ve,Z,Pe.data)}}else{he?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ve,Z,ye[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,re,Ve,Z,ye[K]);for(let ue=0;ue<B.length;ue++){let pe=B[ue];he?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,0,0,Ve,Z,pe.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ue+1,re,Ve,Z,pe.image[K])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),q.__version=j.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function me(w,v,F,Y,j,q){let we=r.convert(F.format,F.colorSpace),_e=r.convert(F.type),Ie=y(F.internalFormat,we,_e,F.colorSpace),Ue=n.get(v),oe=n.get(F);if(oe.__renderTarget=v,!Ue.__hasExternalTextures){let ye=Math.max(1,v.width>>q),Ne=Math.max(1,v.height>>q);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,q,Ie,ye,Ne,v.depth,0,we,_e,null):t.texImage2D(j,q,Ie,ye,Ne,0,we,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,j,oe.__webglTexture,0,ee(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,j,oe.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(w,v,F){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let Y=v.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,q=_(v.stencilBuffer,j),we=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=ee(v);ae(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,q,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,q,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,q,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,w)}else{let Y=v.textures;for(let j=0;j<Y.length;j++){let q=Y[j],we=r.convert(q.format,q.colorSpace),_e=r.convert(q.type),Ie=y(q.internalFormat,we,_e,q.colorSpace),Ue=ee(v);F&&ae(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,Ie,v.width,v.height):ae(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue,Ie,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(v.depthTexture);Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),$(v.depthTexture,0);let j=Y.__webglTexture,q=ee(v);if(v.depthTexture.format===fs)ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(v.depthTexture.format===Cs)ae(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function De(w){let v=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let Y=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=Y}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let Y=w.texture.mipmaps;Y&&Y.length>0?Re(v.__webglFramebuffer[0],w):Re(v.__webglFramebuffer,w)}else if(F){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=i.createRenderbuffer(),fe(v.__webglDepthbuffer[Y],w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,q)}}else{let Y=w.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),fe(v.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(w,v,F){let Y=n.get(w);v!==void 0&&me(Y.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&De(w)}function et(w){let v=w.texture,F=n.get(w),Y=n.get(v);w.addEventListener("dispose",C);let j=w.textures,q=w.isWebGLCubeRenderTarget===!0,we=j.length>1;if(we||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=v.version,o.memory.textures++),q){F.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[_e]=[];for(let Ie=0;Ie<v.mipmaps.length;Ie++)F.__webglFramebuffer[_e][Ie]=i.createFramebuffer()}else F.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let _e=0;_e<v.mipmaps.length;_e++)F.__webglFramebuffer[_e]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(we)for(let _e=0,Ie=j.length;_e<Ie;_e++){let Ue=n.get(j[_e]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&ae(w)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let _e=0;_e<j.length;_e++){let Ie=j[_e];F.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[_e]);let Ue=r.convert(Ie.format,Ie.colorSpace),oe=r.convert(Ie.type),ye=y(Ie.internalFormat,Ue,oe,Ie.colorSpace,w.isXRRenderTarget===!0),Ne=ee(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,ye,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,F.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ze(i.TEXTURE_CUBE_MAP,v);for(let _e=0;_e<6;_e++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ie=0;Ie<v.mipmaps.length;Ie++)me(F.__webglFramebuffer[_e][Ie],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ie);else me(F.__webglFramebuffer[_e],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(v)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let _e=0,Ie=j.length;_e<Ie;_e++){let Ue=j[_e],oe=n.get(Ue);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),ze(i.TEXTURE_2D,Ue),me(F.__webglFramebuffer,w,Ue,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,0),m(Ue)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(_e=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,Y.__webglTexture),ze(_e,v),v.mipmaps&&v.mipmaps.length>0)for(let Ie=0;Ie<v.mipmaps.length;Ie++)me(F.__webglFramebuffer[Ie],w,v,i.COLOR_ATTACHMENT0,_e,Ie);else me(F.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,_e,0);m(v)&&p(_e),t.unbindTexture()}w.depthBuffer&&De(w)}function ke(w){let v=w.textures;for(let F=0,Y=v.length;F<Y;F++){let j=v[F];if(m(j)){let q=T(w),we=n.get(j).__webglTexture;t.bindTexture(q,we),p(q),t.unbindTexture()}}}let Oe=[],E=[];function de(w){if(w.samples>0){if(ae(w)===!1){let v=w.textures,F=w.width,Y=w.height,j=i.COLOR_BUFFER_BIT,q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(w),_e=v.length>1;if(_e)for(let Ue=0;Ue<v.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let Ie=w.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ue=0;Ue<v.length;Ue++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ue]);let oe=n.get(v[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,F,Y,0,0,F,Y,j,i.NEAREST),l===!0&&(Oe.length=0,E.length=0,Oe.push(i.COLOR_ATTACHMENT0+Ue),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Oe.push(q),E.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let Ue=0;Ue<v.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ue]);let oe=n.get(v[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ee(w){return Math.min(s.maxSamples,w.samples)}function ae(w){let v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Q(w){let v=o.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function be(w,v){let F=w.colorSpace,Y=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==Pi&&F!==ti&&(Qe.getTransfer(F)===ot?(Y!==dn||j!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),v}function te(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=G,this.setTexture2D=$,this.setTexture2DArray=H,this.setTexture3D=se,this.setTextureCube=X,this.rebindTextures=Ce,this.setupRenderTarget=et,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ae}function v0(i,e){function t(n,s=ti){let r,o=Qe.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===ea)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ta)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pl)return i.BYTE;if(n===Ll)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===jo)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===Ul)return i.ALPHA;if(n===Nl)return i.RGB;if(n===dn)return i.RGBA;if(n===fs)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===na)return i.RED;if(n===ia)return i.RED_INTEGER;if(n===Fl)return i.RG;if(n===sa)return i.RG_INTEGER;if(n===ra)return i.RGBA_INTEGER;if(n===Pr||n===Lr||n===Dr||n===Ur)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oa||n===aa||n===la||n===ca)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ha||n===ua||n===da)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ha||n===ua)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===da)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fa||n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Ma||n===Sa||n===ba||n===Ta||n===wa||n===Ea)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ma)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ga)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_a)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===va)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ya)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ma)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ba)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ta)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wa)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ea)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nr||n===Aa||n===Ca)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nr)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ol||n===Ra||n===Ia||n===Pa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var y0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M0=`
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

}`,oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Dt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:y0,fragmentShader:M0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ac=class extends Yn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new oc,m=t.getContextAttributes(),p=null,T=null,y=[],_=[],I=new ie,A=null,C=new kt;C.viewport=new mt;let R=new kt;R.viewport=new mt;let b=[C,R],M=new Vo,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let ce=y[z];return ce===void 0&&(ce=new gs,y[z]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(z){let ce=y[z];return ce===void 0&&(ce=new gs,y[z]=ce),ce.getGripSpace()},this.getHand=function(z){let ce=y[z];return ce===void 0&&(ce=new gs,y[z]=ce),ce.getHandSpace()};function V(z){let ce=_.indexOf(z.inputSource);if(ce===-1)return;let me=y[ce];me!==void 0&&(me.update(z.inputSource,z.frame,c||o),me.dispatchEvent({type:z.type,data:z.inputSource}))}function W(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",$);for(let z=0;z<y.length;z++){let ce=_[z];ce!==null&&(_[z]=null,y[z].disconnect(ce))}L=null,G=null,x.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,T=null,Te.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",W),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(I),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,fe=null,Re=null;m.depth&&(Re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=m.stencil?Cs:fs,fe=m.stencil?As:_i);let De={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(De),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new un(f.textureWidth,f.textureHeight,{format:dn,type:bn,depthTexture:new dr(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new un(d.framebufferWidth,d.framebufferHeight,{format:dn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Te.setContext(s),Te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(z){for(let ce=0;ce<z.removed.length;ce++){let me=z.removed[ce],fe=_.indexOf(me);fe>=0&&(_[fe]=null,y[fe].disconnect(me))}for(let ce=0;ce<z.added.length;ce++){let me=z.added[ce],fe=_.indexOf(me);if(fe===-1){for(let De=0;De<y.length;De++)if(De>=_.length){_.push(me),fe=De;break}else if(_[De]===null){_[De]=me,fe=De;break}if(fe===-1)break}let Re=y[fe];Re&&Re.connect(me)}}let H=new D,se=new D;function X(z,ce,me){H.setFromMatrixPosition(ce.matrixWorld),se.setFromMatrixPosition(me.matrixWorld);let fe=H.distanceTo(se),Re=ce.projectionMatrix.elements,De=me.projectionMatrix.elements,Ce=Re[14]/(Re[10]-1),et=Re[14]/(Re[10]+1),ke=(Re[9]+1)/Re[5],Oe=(Re[9]-1)/Re[5],E=(Re[8]-1)/Re[0],de=(De[8]+1)/De[0],ee=Ce*E,ae=Ce*de,Q=fe/(-E+de),be=Q*-E;if(ce.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(be),z.translateZ(Q),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),Re[10]===-1)z.projectionMatrix.copy(ce.projectionMatrix),z.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let te=Ce+Q,w=et+Q,v=ee-be,F=ae+(fe-be),Y=ke*et/w*te,j=Oe*et/w*te;z.projectionMatrix.makePerspective(v,F,Y,j,te,w),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function le(z,ce){ce===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(ce.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let ce=z.near,me=z.far;x.texture!==null&&(x.depthNear>0&&(ce=x.depthNear),x.depthFar>0&&(me=x.depthFar)),M.near=R.near=C.near=ce,M.far=R.far=C.far=me,(L!==M.near||G!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,G=M.far),C.layers.mask=z.layers.mask|2,R.layers.mask=z.layers.mask|4,M.layers.mask=C.layers.mask|R.layers.mask;let fe=z.parent,Re=M.cameras;le(M,fe);for(let De=0;De<Re.length;De++)le(Re[De],fe);Re.length===2?X(M,C,R):M.projectionMatrix.copy(C.projectionMatrix),ve(z,M,fe)};function ve(z,ce,me){me===null?z.matrix.copy(ce.matrixWorld):(z.matrix.copy(me.matrixWorld),z.matrix.invert(),z.matrix.multiply(ce.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(ce.projectionMatrix),z.projectionMatrixInverse.copy(ce.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=ps*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Se=null;function ze(z,ce){if(h=ce.getViewerPose(c||o),g=ce,h!==null){let me=h.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let fe=!1;me.length!==M.cameras.length&&(M.cameras.length=0,fe=!0);for(let Ce=0;Ce<me.length;Ce++){let et=me[Ce],ke=null;if(d!==null)ke=d.getViewport(et);else{let E=u.getViewSubImage(f,et);ke=E.viewport,Ce===0&&(e.setRenderTargetTextures(T,E.colorTexture,E.depthStencilTexture),e.setRenderTarget(T))}let Oe=b[Ce];Oe===void 0&&(Oe=new kt,Oe.layers.enable(Ce),Oe.viewport=new mt,b[Ce]=Oe),Oe.matrix.fromArray(et.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(et.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(ke.x,ke.y,ke.width,ke.height),Ce===0&&(M.matrix.copy(Oe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),fe===!0&&M.cameras.push(Oe)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let Ce=u.getDepthInformation(me[0]);Ce&&Ce.isValid&&Ce.texture&&x.init(e,Ce,s.renderState)}}for(let me=0;me<y.length;me++){let fe=_[me],Re=y[me];fe!==null&&Re!==void 0&&Re.update(fe,ce,c||o)}Se&&Se(z,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let Te=new uu;Te.setAnimationLoop(ze),this.setAnimationLoop=function(z){Se=z},this.dispose=function(){}}},Hi=new yn,S0=new at;function b0(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,T,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,T,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Nt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Nt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let T=e.get(p),y=T.envMap,_=T.envMapRotation;y&&(m.envMap.value=y,Hi.copy(_),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(S0.makeRotationFromEuler(Hi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,T,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let T=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function T0(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,y){let _=y.program;n.uniformBlockBinding(T,_)}function c(T,y){let _=s[T.id];_===void 0&&(g(T),_=h(T),s[T.id]=_,T.addEventListener("dispose",m));let I=y.program;n.updateUBOMapping(T,I);let A=e.render.frame;r[T.id]!==A&&(f(T),r[T.id]=A)}function h(T){let y=u();T.__bindingPointIndex=y;let _=i.createBuffer(),I=T.__size,A=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,I,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let y=s[T.id],_=T.uniforms,I=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,C=_.length;A<C;A++){let R=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,M=R.length;b<M;b++){let L=R[b];if(d(L,A,b,I)===!0){let G=L.__offset,V=Array.isArray(L.value)?L.value:[L.value],W=0;for(let $=0;$<V.length;$++){let H=V[$],se=x(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,G+W,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,W),W+=se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,y,_,I){let A=T.value,C=y+"_"+_;if(I[C]===void 0)return typeof A=="number"||typeof A=="boolean"?I[C]=A:I[C]=A.clone(),!0;{let R=I[C];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return I[C]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(T){let y=T.uniforms,_=0,I=16;for(let C=0,R=y.length;C<R;C++){let b=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,L=b.length;M<L;M++){let G=b[M],V=Array.isArray(G.value)?G.value:[G.value];for(let W=0,$=V.length;W<$;W++){let H=V[W],se=x(H),X=_%I,le=X%se.boundary,ve=X+le;_+=le,ve!==0&&I-ve<se.storage&&(_+=I-ve),G.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=se.storage}}}let A=_%I;return A>0&&(_+=I-A),T.__size=_,T.__cache={},this}function x(T){let y={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(y.boundary=4,y.storage=4):T.isVector2?(y.boundary=8,y.storage=8):T.isVector3||T.isColor?(y.boundary=16,y.storage=12):T.isVector4?(y.boundary=16,y.storage=16):T.isMatrix3?(y.boundary=48,y.storage=48):T.isMatrix4?(y.boundary=64,y.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),y}function m(T){let y=T.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Na=class{constructor(e={}){let{canvas:t=Ih(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,T=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,I=!1;this._outputColorSpace=Rt;let A=0,C=0,R=null,b=-1,M=null,L=new mt,G=new mt,V=null,W=new Le(0),$=0,H=t.width,se=t.height,X=1,le=null,ve=null,Se=new mt(0,0,H,se),ze=new mt(0,0,H,se),Te=!1,z=new vs,ce=!1,me=!1,fe=new at,Re=new at,De=new D,Ce=new mt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Oe(){return R===null?X:1}let E=n;function de(S,U){return t.getContext(S,U)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"176"}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",pe,!1),E===null){let U="webgl2";if(E=de(U,S),E===null)throw de(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ee,ae,Q,be,te,w,v,F,Y,j,q,we,_e,Ie,Ue,oe,ye,Ne,Ve,Z,re,he,Ae,P;function J(){ee=new Gm(E),ee.init(),he=new v0(E,ee),ae=new Nm(E,ee,e,he),Q=new _0(E,ee),ae.reverseDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),be=new Xm(E),te=new s0,w=new x0(E,ee,Q,te,ae,he,be),v=new Om(_),F=new Vm(_),Y=new Kd(E),Ae=new Dm(E,Y),j=new Hm(E,Y,be,Ae),q=new Ym(E,j,Y,be),Ve=new qm(E,ae,w),oe=new Fm(te),we=new i0(_,v,F,ee,ae,Ae,oe),_e=new b0(_,te),Ie=new o0,Ue=new d0(ee),Ne=new Lm(_,v,F,Q,q,d,l),ye=new m0(_,q,ae),P=new T0(E,be,ae,Q),Z=new Um(E,ee,be),re=new Wm(E,ee,be),be.programs=we.programs,_.capabilities=ae,_.extensions=ee,_.properties=te,_.renderLists=Ie,_.shadowMap=ye,_.state=Q,_.info=be}J();let B=new ac(_,E);this.xr=B,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let S=ee.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ee.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(S){S!==void 0&&(X=S,this.setSize(H,se,!1))},this.getSize=function(S){return S.set(H,se)},this.setSize=function(S,U,O=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,se=U,t.width=Math.floor(S*X),t.height=Math.floor(U*X),O===!0&&(t.style.width=S+"px",t.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(H*X,se*X).floor()},this.setDrawingBufferSize=function(S,U,O){H=S,se=U,X=O,t.width=Math.floor(S*O),t.height=Math.floor(U*O),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(Se)},this.setViewport=function(S,U,O,k){S.isVector4?Se.set(S.x,S.y,S.z,S.w):Se.set(S,U,O,k),Q.viewport(L.copy(Se).multiplyScalar(X).round())},this.getScissor=function(S){return S.copy(ze)},this.setScissor=function(S,U,O,k){S.isVector4?ze.set(S.x,S.y,S.z,S.w):ze.set(S,U,O,k),Q.scissor(G.copy(ze).multiplyScalar(X).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(S){Q.setScissorTest(Te=S)},this.setOpaqueSort=function(S){le=S},this.setTransparentSort=function(S){ve=S},this.getClearColor=function(S){return S.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,O=!0){let k=0;if(S){let N=!1;if(R!==null){let ne=R.texture.format;N=ne===ra||ne===sa||ne===ia}if(N){let ne=R.texture.type,ge=ne===bn||ne===_i||ne===Es||ne===As||ne===ea||ne===ta,Me=Ne.getClearColor(),Ee=Ne.getClearAlpha(),We=Me.r,He=Me.g,Fe=Me.b;ge?(g[0]=We,g[1]=He,g[2]=Fe,g[3]=Ee,E.clearBufferuiv(E.COLOR,0,g)):(x[0]=We,x[1]=He,x[2]=Fe,x[3]=Ee,E.clearBufferiv(E.COLOR,0,x))}else k|=E.COLOR_BUFFER_BIT}U&&(k|=E.DEPTH_BUFFER_BIT),O&&(k|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ne.dispose(),Ie.dispose(),Ue.dispose(),te.dispose(),v.dispose(),F.dispose(),q.dispose(),Ae.dispose(),P.dispose(),we.dispose(),B.dispose(),B.removeEventListener("sessionstart",an),B.removeEventListener("sessionend",Ht),en.stop()};function K(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let S=be.autoReset,U=ye.enabled,O=ye.autoUpdate,k=ye.needsUpdate,N=ye.type;J(),be.autoReset=S,ye.enabled=U,ye.autoUpdate=O,ye.needsUpdate=k,ye.type=N}function pe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Pe(S){let U=S.target;U.removeEventListener("dispose",Pe),tt(U)}function tt(S){ht(S),te.remove(S)}function ht(S){let U=te.get(S).programs;U!==void 0&&(U.forEach(function(O){we.releaseProgram(O)}),S.isShaderMaterial&&we.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,O,k,N,ne){U===null&&(U=et);let ge=N.isMesh&&N.matrixWorld.determinant()<0,Me=An(S,U,O,k,N);Q.setMaterial(k,ge);let Ee=O.index,We=1;if(k.wireframe===!0){if(Ee=j.getWireframeAttribute(O),Ee===void 0)return;We=2}let He=O.drawRange,Fe=O.attributes.position,$e=He.start*We,it=(He.start+He.count)*We;ne!==null&&($e=Math.max($e,ne.start*We),it=Math.min(it,(ne.start+ne.count)*We)),Ee!==null?($e=Math.max($e,0),it=Math.min(it,Ee.count)):Fe!=null&&($e=Math.max($e,0),it=Math.min(it,Fe.count));let Mt=it-$e;if(Mt<0||Mt===1/0)return;Ae.setup(N,k,Me,O,Ee);let xt,je=Z;if(Ee!==null&&(xt=Y.get(Ee),je=re,je.setIndex(xt)),N.isMesh)k.wireframe===!0?(Q.setLineWidth(k.wireframeLinewidth*Oe()),je.setMode(E.LINES)):je.setMode(E.TRIANGLES);else if(N.isLine){let Be=k.linewidth;Be===void 0&&(Be=1),Q.setLineWidth(Be*Oe()),N.isLineSegments?je.setMode(E.LINES):N.isLineLoop?je.setMode(E.LINE_LOOP):je.setMode(E.LINE_STRIP)}else N.isPoints?je.setMode(E.POINTS):N.isSprite&&je.setMode(E.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),je.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))je.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Be=N._multiDrawStarts,Lt=N._multiDrawCounts,st=N._multiDrawCount,pn=Ee?Y.get(Ee).bytesPerElement:1,Zi=te.get(k).currentProgram.getUniforms();for(let tn=0;tn<st;tn++)Zi.setValue(E,"_gl_DrawID",tn),je.render(Be[tn]/pn,Lt[tn])}else if(N.isInstancedMesh)je.renderInstances($e,Mt,N.count);else if(O.isInstancedBufferGeometry){let Be=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Lt=Math.min(O.instanceCount,Be);je.renderInstances($e,Mt,Lt)}else je.render($e,Mt)};function Je(S,U,O){S.transparent===!0&&S.side===ft&&S.forceSinglePass===!1?(S.side=Nt,S.needsUpdate=!0,Jt(S,U,O),S.side=qn,S.needsUpdate=!0,Jt(S,U,O),S.side=ft):Jt(S,U,O)}this.compile=function(S,U,O=null){O===null&&(O=S),p=Ue.get(O),p.init(U),y.push(p),O.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),S!==O&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let k=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ne=N.material;if(ne)if(Array.isArray(ne))for(let ge=0;ge<ne.length;ge++){let Me=ne[ge];Je(Me,O,N),k.add(Me)}else Je(ne,O,N),k.add(ne)}),p=y.pop(),k},this.compileAsync=function(S,U,O=null){let k=this.compile(S,U,O);return new Promise(N=>{function ne(){if(k.forEach(function(ge){te.get(ge).currentProgram.isReady()&&k.delete(ge)}),k.size===0){N(S);return}setTimeout(ne,10)}ee.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Et=null;function At(S){Et&&Et(S)}function an(){en.stop()}function Ht(){en.start()}let en=new uu;en.setAnimationLoop(At),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(S){Et=S,B.setAnimationLoop(S),S===null?en.stop():en.start()},B.addEventListener("sessionstart",an),B.addEventListener("sessionend",Ht),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(U),U=B.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,U,R),p=Ue.get(S,y.length),p.init(U),y.push(p),Re.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),z.setFromProjectionMatrix(Re),me=this.localClippingEnabled,ce=oe.init(this.clippingPlanes,me),m=Ie.get(S,T.length),m.init(),T.push(m),B.enabled===!0&&B.isPresenting===!0){let ne=_.xr.getDepthSensingMesh();ne!==null&&Pt(ne,U,-1/0,_.sortObjects)}Pt(S,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(le,ve),ke=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,ke&&Ne.addToRenderList(m,S),this.info.render.frame++,ce===!0&&oe.beginShadows();let O=p.state.shadowsArray;ye.render(O,S,U),ce===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let ne=U.cameras;if(N.length>0)for(let ge=0,Me=ne.length;ge<Me;ge++){let Ee=ne[ge];En(k,N,S,Ee)}ke&&Ne.render(S);for(let ge=0,Me=ne.length;ge<Me;ge++){let Ee=ne[ge];wn(m,S,Ee,Ee.viewport)}}else N.length>0&&En(k,N,S,U),ke&&Ne.render(S),wn(m,S,U);R!==null&&C===0&&(w.updateMultisampleRenderTarget(R),w.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(_,S,U),Ae.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],ce===!0&&oe.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Pt(S,U,O,k){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)O=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||z.intersectsSprite(S)){k&&Ce.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Re);let ge=q.update(S),Me=S.material;Me.visible&&m.push(S,ge,Me,O,Ce.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||z.intersectsObject(S))){let ge=q.update(S),Me=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ce.copy(S.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Ce.copy(ge.boundingSphere.center)),Ce.applyMatrix4(S.matrixWorld).applyMatrix4(Re)),Array.isArray(Me)){let Ee=ge.groups;for(let We=0,He=Ee.length;We<He;We++){let Fe=Ee[We],$e=Me[Fe.materialIndex];$e&&$e.visible&&m.push(S,ge,$e,O,Ce.z,Fe)}}else Me.visible&&m.push(S,ge,Me,O,Ce.z,null)}}let ne=S.children;for(let ge=0,Me=ne.length;ge<Me;ge++)Pt(ne[ge],U,O,k)}function wn(S,U,O,k){let N=S.opaque,ne=S.transmissive,ge=S.transparent;p.setupLightsView(O),ce===!0&&oe.setGlobalState(_.clippingPlanes,O),k&&Q.viewport(L.copy(k)),N.length>0&&yt(N,U,O),ne.length>0&&yt(ne,U,O),ge.length>0&&yt(ge,U,O),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function En(S,U,O,k){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new un(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?xi:bn,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let ne=p.state.transmissionRenderTarget[k.id],ge=k.viewport||L;ne.setSize(ge.z*_.transmissionResolutionScale,ge.w*_.transmissionResolutionScale);let Me=_.getRenderTarget();_.setRenderTarget(ne),_.getClearColor(W),$=_.getClearAlpha(),$<1&&_.setClearColor(16777215,.5),_.clear(),ke&&Ne.render(O);let Ee=_.toneMapping;_.toneMapping=ei;let We=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),ce===!0&&oe.setGlobalState(_.clippingPlanes,k),yt(S,O,k),w.updateMultisampleRenderTarget(ne),w.updateRenderTargetMipmap(ne),ee.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Fe=0,$e=U.length;Fe<$e;Fe++){let it=U[Fe],Mt=it.object,xt=it.geometry,je=it.material,Be=it.group;if(je.side===ft&&Mt.layers.test(k.layers)){let Lt=je.side;je.side=Nt,je.needsUpdate=!0,Ot(Mt,O,k,xt,je,Be),je.side=Lt,je.needsUpdate=!0,He=!0}}He===!0&&(w.updateMultisampleRenderTarget(ne),w.updateRenderTargetMipmap(ne))}_.setRenderTarget(Me),_.setClearColor(W,$),We!==void 0&&(k.viewport=We),_.toneMapping=Ee}function yt(S,U,O){let k=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ne=S.length;N<ne;N++){let ge=S[N],Me=ge.object,Ee=ge.geometry,We=ge.group,He=ge.material;He.allowOverride===!0&&k!==null&&(He=k),Me.layers.test(O.layers)&&Ot(Me,U,O,Ee,He,We)}}function Ot(S,U,O,k,N,ne){S.onBeforeRender(_,U,O,k,N,ne),S.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(_,U,O,k,S,ne),N.transparent===!0&&N.side===ft&&N.forceSinglePass===!1?(N.side=Nt,N.needsUpdate=!0,_.renderBufferDirect(O,U,k,N,S,ne),N.side=qn,N.needsUpdate=!0,_.renderBufferDirect(O,U,k,N,S,ne),N.side=ft):_.renderBufferDirect(O,U,k,N,S,ne),S.onAfterRender(_,U,O,k,N,ne)}function Jt(S,U,O){U.isScene!==!0&&(U=et);let k=te.get(S),N=p.state.lights,ne=p.state.shadowsArray,ge=N.state.version,Me=we.getParameters(S,N.state,ne,U,O),Ee=we.getProgramCacheKey(Me),We=k.programs;k.environment=S.isMeshStandardMaterial?U.environment:null,k.fog=U.fog,k.envMap=(S.isMeshStandardMaterial?F:v).get(S.envMap||k.environment),k.envMapRotation=k.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,We===void 0&&(S.addEventListener("dispose",Pe),We=new Map,k.programs=We);let He=We.get(Ee);if(He!==void 0){if(k.currentProgram===He&&k.lightsStateVersion===ge)return ni(S,Me),He}else Me.uniforms=we.getUniforms(S),S.onBeforeCompile(Me,_),He=we.acquireProgram(Me,Ee),We.set(Ee,He),k.uniforms=Me.uniforms;let Fe=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Fe.clippingPlanes=oe.uniform),ni(S,Me),k.needsLights=Os(S),k.lightsStateVersion=ge,k.needsLights&&(Fe.ambientLightColor.value=N.state.ambient,Fe.lightProbe.value=N.state.probe,Fe.directionalLights.value=N.state.directional,Fe.directionalLightShadows.value=N.state.directionalShadow,Fe.spotLights.value=N.state.spot,Fe.spotLightShadows.value=N.state.spotShadow,Fe.rectAreaLights.value=N.state.rectArea,Fe.ltc_1.value=N.state.rectAreaLTC1,Fe.ltc_2.value=N.state.rectAreaLTC2,Fe.pointLights.value=N.state.point,Fe.pointLightShadows.value=N.state.pointShadow,Fe.hemisphereLights.value=N.state.hemi,Fe.directionalShadowMap.value=N.state.directionalShadowMap,Fe.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Fe.spotShadowMap.value=N.state.spotShadowMap,Fe.spotLightMatrix.value=N.state.spotLightMatrix,Fe.spotLightMap.value=N.state.spotLightMap,Fe.pointShadowMap.value=N.state.pointShadowMap,Fe.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=He,k.uniformsList=null,He}function Mi(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Ps.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function ni(S,U){let O=te.get(S);O.outputColorSpace=U.outputColorSpace,O.batching=U.batching,O.batchingColor=U.batchingColor,O.instancing=U.instancing,O.instancingColor=U.instancingColor,O.instancingMorph=U.instancingMorph,O.skinning=U.skinning,O.morphTargets=U.morphTargets,O.morphNormals=U.morphNormals,O.morphColors=U.morphColors,O.morphTargetsCount=U.morphTargetsCount,O.numClippingPlanes=U.numClippingPlanes,O.numIntersection=U.numClipIntersection,O.vertexAlphas=U.vertexAlphas,O.vertexTangents=U.vertexTangents,O.toneMapping=U.toneMapping}function An(S,U,O,k,N){U.isScene!==!0&&(U=et),w.resetTextureUnits();let ne=U.fog,ge=k.isMeshStandardMaterial?U.environment:null,Me=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Pi,Ee=(k.isMeshStandardMaterial?F:v).get(k.envMap||ge),We=k.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,He=!!O.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Fe=!!O.morphAttributes.position,$e=!!O.morphAttributes.normal,it=!!O.morphAttributes.color,Mt=ei;k.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Mt=_.toneMapping);let xt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,je=xt!==void 0?xt.length:0,Be=te.get(k),Lt=p.state.lights;if(ce===!0&&(me===!0||S!==M)){let Wt=S===M&&k.id===b;oe.setState(k,S,Wt)}let st=!1;k.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Lt.state.version||Be.outputColorSpace!==Me||N.isBatchedMesh&&Be.batching===!1||!N.isBatchedMesh&&Be.batching===!0||N.isBatchedMesh&&Be.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Be.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Be.instancing===!1||!N.isInstancedMesh&&Be.instancing===!0||N.isSkinnedMesh&&Be.skinning===!1||!N.isSkinnedMesh&&Be.skinning===!0||N.isInstancedMesh&&Be.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Be.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Be.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Be.instancingMorph===!1&&N.morphTexture!==null||Be.envMap!==Ee||k.fog===!0&&Be.fog!==ne||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==oe.numPlanes||Be.numIntersection!==oe.numIntersection)||Be.vertexAlphas!==We||Be.vertexTangents!==He||Be.morphTargets!==Fe||Be.morphNormals!==$e||Be.morphColors!==it||Be.toneMapping!==Mt||Be.morphTargetsCount!==je)&&(st=!0):(st=!0,Be.__version=k.version);let pn=Be.currentProgram;st===!0&&(pn=Jt(k,U,N));let Zi=!1,tn=!1,Bs=!1,dt=pn.getUniforms(),ln=Be.uniforms;if(Q.useProgram(pn.program)&&(Zi=!0,tn=!0,Bs=!0),k.id!==b&&(b=k.id,tn=!0),Zi||M!==S){Q.buffers.depth.getReversed()?(fe.copy(S.projectionMatrix),Lh(fe),Dh(fe),dt.setValue(E,"projectionMatrix",fe)):dt.setValue(E,"projectionMatrix",S.projectionMatrix),dt.setValue(E,"viewMatrix",S.matrixWorldInverse);let Kt=dt.map.cameraPosition;Kt!==void 0&&Kt.setValue(E,De.setFromMatrixPosition(S.matrixWorld)),ae.logarithmicDepthBuffer&&dt.setValue(E,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&dt.setValue(E,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,tn=!0,Bs=!0)}if(N.isSkinnedMesh){dt.setOptional(E,N,"bindMatrix"),dt.setOptional(E,N,"bindMatrixInverse");let Wt=N.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),dt.setValue(E,"boneTexture",Wt.boneTexture,w))}N.isBatchedMesh&&(dt.setOptional(E,N,"batchingTexture"),dt.setValue(E,"batchingTexture",N._matricesTexture,w),dt.setOptional(E,N,"batchingIdTexture"),dt.setValue(E,"batchingIdTexture",N._indirectTexture,w),dt.setOptional(E,N,"batchingColorTexture"),N._colorsTexture!==null&&dt.setValue(E,"batchingColorTexture",N._colorsTexture,w));let cn=O.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&Ve.update(N,O,pn),(tn||Be.receiveShadow!==N.receiveShadow)&&(Be.receiveShadow=N.receiveShadow,dt.setValue(E,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(ln.envMap.value=Ee,ln.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&U.environment!==null&&(ln.envMapIntensity.value=U.environmentIntensity),tn&&(dt.setValue(E,"toneMappingExposure",_.toneMappingExposure),Be.needsLights&&Cn(ln,Bs),ne&&k.fog===!0&&_e.refreshFogUniforms(ln,ne),_e.refreshMaterialUniforms(ln,k,X,se,p.state.transmissionRenderTarget[S.id]),Ps.upload(E,Mi(Be),ln,w)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ps.upload(E,Mi(Be),ln,w),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&dt.setValue(E,"center",N.center),dt.setValue(E,"modelViewMatrix",N.modelViewMatrix),dt.setValue(E,"normalMatrix",N.normalMatrix),dt.setValue(E,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let Wt=k.uniformsGroups;for(let Kt=0,Ha=Wt.length;Kt<Ha;Kt++){let Si=Wt[Kt];P.update(Si,pn),P.bind(Si,pn)}}return pn}function Cn(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Os(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,U,O){let k=te.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),te.get(S.texture).__webglTexture=U,te.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:O,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let O=te.get(S);O.__webglFramebuffer=U,O.__useDefaultFramebuffer=U===void 0};let Ga=E.createFramebuffer();this.setRenderTarget=function(S,U=0,O=0){R=S,A=U,C=O;let k=!0,N=null,ne=!1,ge=!1;if(S){let Ee=te.get(S);if(Ee.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(E.FRAMEBUFFER,null),k=!1;else if(Ee.__webglFramebuffer===void 0)w.setupRenderTarget(S);else if(Ee.__hasExternalTextures)w.rebindTextures(S,te.get(S.texture).__webglTexture,te.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Fe=S.depthTexture;if(Ee.__boundDepthTexture!==Fe){if(Fe!==null&&te.has(Fe)&&(S.width!==Fe.image.width||S.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(S)}}let We=S.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ge=!0);let He=te.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(He[U])?N=He[U][O]:N=He[U],ne=!0):S.samples>0&&w.useMultisampledRTT(S)===!1?N=te.get(S).__webglMultisampledFramebuffer:Array.isArray(He)?N=He[O]:N=He,L.copy(S.viewport),G.copy(S.scissor),V=S.scissorTest}else L.copy(Se).multiplyScalar(X).floor(),G.copy(ze).multiplyScalar(X).floor(),V=Te;if(O!==0&&(N=Ga),Q.bindFramebuffer(E.FRAMEBUFFER,N)&&k&&Q.drawBuffers(S,N),Q.viewport(L),Q.scissor(G),Q.setScissorTest(V),ne){let Ee=te.get(S.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ee.__webglTexture,O)}else if(ge){let Ee=te.get(S.texture),We=U;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ee.__webglTexture,O,We)}else if(S!==null&&O!==0){let Ee=te.get(S.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ee.__webglTexture,O)}b=-1},this.readRenderTargetPixels=function(S,U,O,k,N,ne,ge){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me){Q.bindFramebuffer(E.FRAMEBUFFER,Me);try{let Ee=S.texture,We=Ee.format,He=Ee.type;if(!ae.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-k&&O>=0&&O<=S.height-N&&E.readPixels(U,O,k,N,he.convert(We),he.convert(He),ne)}finally{let Ee=R!==null?te.get(R).__webglFramebuffer:null;Q.bindFramebuffer(E.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(S,U,O,k,N,ne,ge){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me)if(U>=0&&U<=S.width-k&&O>=0&&O<=S.height-N){Q.bindFramebuffer(E.FRAMEBUFFER,Me);let Ee=S.texture,We=Ee.format,He=Ee.type;if(!ae.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Fe),E.bufferData(E.PIXEL_PACK_BUFFER,ne.byteLength,E.STREAM_READ),E.readPixels(U,O,k,N,he.convert(We),he.convert(He),0);let $e=R!==null?te.get(R).__webglFramebuffer:null;Q.bindFramebuffer(E.FRAMEBUFFER,$e);let it=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Ph(E,it,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Fe),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ne),E.deleteBuffer(Fe),E.deleteSync(it),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,O=0){let k=Math.pow(2,-O),N=Math.floor(S.image.width*k),ne=Math.floor(S.image.height*k),ge=U!==null?U.x:0,Me=U!==null?U.y:0;w.setTexture2D(S,0),E.copyTexSubImage2D(E.TEXTURE_2D,O,0,0,ge,Me,N,ne),Q.unbindTexture()};let Ge=E.createFramebuffer(),Ke=E.createFramebuffer();this.copyTextureToTexture=function(S,U,O=null,k=null,N=0,ne=null){ne===null&&(N!==0?(Fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=N,N=0):ne=0);let ge,Me,Ee,We,He,Fe,$e,it,Mt,xt=S.isCompressedTexture?S.mipmaps[ne]:S.image;if(O!==null)ge=O.max.x-O.min.x,Me=O.max.y-O.min.y,Ee=O.isBox3?O.max.z-O.min.z:1,We=O.min.x,He=O.min.y,Fe=O.isBox3?O.min.z:0;else{let cn=Math.pow(2,-N);ge=Math.floor(xt.width*cn),Me=Math.floor(xt.height*cn),S.isDataArrayTexture?Ee=xt.depth:S.isData3DTexture?Ee=Math.floor(xt.depth*cn):Ee=1,We=0,He=0,Fe=0}k!==null?($e=k.x,it=k.y,Mt=k.z):($e=0,it=0,Mt=0);let je=he.convert(U.format),Be=he.convert(U.type),Lt;U.isData3DTexture?(w.setTexture3D(U,0),Lt=E.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),Lt=E.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),Lt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,U.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,U.unpackAlignment);let st=E.getParameter(E.UNPACK_ROW_LENGTH),pn=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Zi=E.getParameter(E.UNPACK_SKIP_PIXELS),tn=E.getParameter(E.UNPACK_SKIP_ROWS),Bs=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,xt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,xt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,We),E.pixelStorei(E.UNPACK_SKIP_ROWS,He),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Fe);let dt=S.isDataArrayTexture||S.isData3DTexture,ln=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let cn=te.get(S),Wt=te.get(U),Kt=te.get(cn.__renderTarget),Ha=te.get(Wt.__renderTarget);Q.bindFramebuffer(E.READ_FRAMEBUFFER,Kt.__webglFramebuffer),Q.bindFramebuffer(E.DRAW_FRAMEBUFFER,Ha.__webglFramebuffer);for(let Si=0;Si<Ee;Si++)dt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,te.get(S).__webglTexture,N,Fe+Si),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,te.get(U).__webglTexture,ne,Mt+Si)),E.blitFramebuffer(We,He,ge,Me,$e,it,ge,Me,E.DEPTH_BUFFER_BIT,E.NEAREST);Q.bindFramebuffer(E.READ_FRAMEBUFFER,null),Q.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(N!==0||S.isRenderTargetTexture||te.has(S)){let cn=te.get(S),Wt=te.get(U);Q.bindFramebuffer(E.READ_FRAMEBUFFER,Ge),Q.bindFramebuffer(E.DRAW_FRAMEBUFFER,Ke);for(let Kt=0;Kt<Ee;Kt++)dt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,cn.__webglTexture,N,Fe+Kt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,cn.__webglTexture,N),ln?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Wt.__webglTexture,ne,Mt+Kt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Wt.__webglTexture,ne),N!==0?E.blitFramebuffer(We,He,ge,Me,$e,it,ge,Me,E.COLOR_BUFFER_BIT,E.NEAREST):ln?E.copyTexSubImage3D(Lt,ne,$e,it,Mt+Kt,We,He,ge,Me):E.copyTexSubImage2D(Lt,ne,$e,it,We,He,ge,Me);Q.bindFramebuffer(E.READ_FRAMEBUFFER,null),Q.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else ln?S.isDataTexture||S.isData3DTexture?E.texSubImage3D(Lt,ne,$e,it,Mt,ge,Me,Ee,je,Be,xt.data):U.isCompressedArrayTexture?E.compressedTexSubImage3D(Lt,ne,$e,it,Mt,ge,Me,Ee,je,xt.data):E.texSubImage3D(Lt,ne,$e,it,Mt,ge,Me,Ee,je,Be,xt):S.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,ne,$e,it,ge,Me,je,Be,xt.data):S.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,ne,$e,it,xt.width,xt.height,je,xt.data):E.texSubImage2D(E.TEXTURE_2D,ne,$e,it,ge,Me,je,Be,xt);E.pixelStorei(E.UNPACK_ROW_LENGTH,st),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,pn),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Zi),E.pixelStorei(E.UNPACK_SKIP_ROWS,tn),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Bs),ne===0&&U.generateMipmaps&&E.generateMipmap(Lt),Q.unbindTexture()},this.copyTextureToTexture3D=function(S,U,O=null,k=null,N=0){return Fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,O,k,N)},this.initRenderTarget=function(S){te.get(S).__webglFramebuffer===void 0&&w.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?w.setTextureCube(S,0):S.isData3DTexture?w.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?w.setTexture2DArray(S,0):w.setTexture2D(S,0),Q.unbindTexture()},this.resetState=function(){A=0,C=0,R=null,Q.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var Ba=Math.PI*2,It=(i,e,t)=>new D(i,e,t);function Qt(i,e,t,n=0,s=0,r=0){let o=new gt(e,t);return o.position.set(n,s,r),i.add(o),o}function Us(i,e,t,n){return Qt(i,new Mn(new Nn(e),24,t,7,!1),n)}var ct=i=>new Ut({color:i,roughness:.36,clearcoat:.32,side:ft});function w0(i){let e=[[-1.16,.78],[-.61,1.05],[0,1.18],[.63,.99],[1.25,.73]],t=new Ut({vertexColors:!0,side:ft,roughness:.58,sheen:1,sheenColor:11576802});for(let[s,r]of e){let o=[],a=[],l=[];for(let u=0;u<=18;u++)for(let f=0;f<=20;f++){let d=u/18,g=f/10-1,x=Math.abs(g),m=.117*Math.sin(Math.PI*d*.93)**.67,p=g*m,T=d*.29*(1-.085*x*x),y=.03*Math.sin(d*Math.PI)-.074*d*d+.045*g*g*d+.009*Math.cos(g*11)*d*d;o.push(p,T,y);let _=new Le("#f4dda9").lerp(new Le("#636ac0"),Math.min(1,d*2.9)).lerp(new Le("#36278a"),d*.88);if(_.multiplyScalar(1+.18*Math.cos(g*20)*d+.23*x*d),a.push(_.r,_.g,_.b),f&&u){let I=u*21+f;l.push(I-22,I-21,I,I-22,I,I-1)}}let c=new lt;c.setAttribute("position",new Xe(o,3)),c.setAttribute("color",new Xe(a,3)),c.setIndex(l),c.computeVertexNormals();let h=Qt(i,c,t);h.rotation.set(-.32,s*.32,s),h.scale.setScalar(r)}Qt(i,new Vt(.034,18,12),ct(15320941),0,.018,.024).scale.set(.85,1.36,.46),Us(i,[It(0,-.12,0),It(0,-.04,0),It(0,.02,0)],.009,ct(4351306))}function E0(i){let e=new nt;i.add(e),e.position.y=.14,e.rotation.set(-.14,.38,.1);let t=Qt(e,new Un(.19,.19,.042,56),ct(6787892));t.rotation.x=Math.PI/2;let n=ct(15133099),s=[ct(12113749),ct(11258187)];for(let r of[-1,1]){Qt(e,new Di(.182,56),n,0,0,r*.022);for(let o=0;o<9;o++){let a=new br(.013,.17,9,1,o*Ba/9+.021,Ba/9-.042);Qt(e,a,s[o%2],0,0,r*.023)}}}function A0(i){let e=[[0,-.104],[.068,-.095],[.106,-.052],[.119,.012],[.107,.067],[.073,.094],[.038,.09],[0,.068]],t=ct(10425654);t.roughness=.2,t.clearcoat=1,Qt(i,new $n(e.map(([n,s])=>new ie(n,s)),48),t,0,.12,0),Us(i,[It(0,.19,0),It(.014,.29,0),It(.092,.37,-.012)],.006,ct(6705711)),Us(i,[It(-.15,-.04,-.04),It(0,.12,0),It(.17,.31,.04)],.007,ct(13276754))}function C0(i){let e=ct(7506761),t=ct(4428638),n=ct(10402164);Us(i,[It(0,-.09,0),It(.012,.15,0),It(0,.37,0)],.008,e);for(let s=0;s<6;s++){let r=new nt,o=Math.floor(s/2);i.add(r),r.position.y=.11+o*.1,r.rotation.set(-.3,.22+o*.73,(s%2?1:-1)*(.98-o*.19)),r.scale.setScalar(1-o*.18);let a=[],l=[];for(let h=0;h<=16;h++){let u=h/16,f=Math.sin(Math.PI*u)**.77*(h%2?.069:.059),d=.225*u,g=.036*Math.sin(Math.PI*u);if(a.push(-f,d,g*.24,0,d,g,f,d,g*.24),h){let x=3*h;l.push(x-3,x-2,x,x,x-2,x+1,x-2,x-1,x+1,x+1,x-1,x+2)}}let c=new lt;c.setAttribute("position",new Xe(a,3)),c.setIndex(l),c.computeVertexNormals(),Qt(r,c,t),Us(r,[It(0,0,.002),It(0,.11,.038),It(0,.213,.007)],.0026,n)}}function R0(i){let e=new Ni,t=64;for(let r=0;r<=t*2+1;r++){let o=r>t,a=(o?t*2+1-r:r)/t,l=Ba*1.65*a,c=.018+.041*a-(o?.009:0),h=Math.cos(l)*c,u=Math.sin(l)*c;r?e.lineTo(h,u):e.moveTo(h,u)}e.closePath();let n=ct(10376752);n.roughness=.88,n.clearcoat=0,Qt(i,new Ts(e,{depth:.54,bevelEnabled:!1}),[ct(12748625),n],0,-.12,0).rotation.set(-1.22,-.15,.14)}function I0(i){let e=new Ni;for(let r=0;r<10;r++){let o=Math.PI/2+r*Math.PI/5,a=r%2?.092:.194,l=a*Math.cos(o),c=a*Math.sin(o);r?e.lineTo(l,c):e.moveTo(l,c)}e.closePath();let t=Qt(i,new Ts(e,{depth:.031,bevelEnabled:!0,bevelThickness:.006,bevelSize:.008,bevelSegments:3}),[ct(15715931),ct(11773257)],0,.15,0);t.rotation.y=.3;let n=ct(11368770),s=new Vt(1,12,8);for(let r=0;r<3;r++){let o=Ba*r/3,a=Qt(t,s,n,.039*Math.cos(o),.039*Math.sin(o),.038);a.scale.set(.009,.019,.003),a.rotation.z=o}}var gu={lime_wheel:E0,cocktail_cherry:A0,mint_sprig:C0,cinnamon_stick:R0,starfruit:I0};function _u(i,e){if(Object.hasOwn(gu,e))return gu[e](i);if(e==="butterfly_pea"){w0(i);return}if(e==="rosemary"){let s=ct(7431761),r=[ct(5401688),ct(6915431)],o=new Vt(1,9,6),a=new vt;for(let l=0;l<3;l++){let c=new nt;i.add(c),c.position.y=l*.045,c.rotation.z=(l-1)*.34;let h=l===1?.49:.34;Us(c,[It(0,-.1,0),It(.012,h*.45,0),It(-.016,h,0)],.007,s);let u=r.map(f=>new di(o,f,14));c.add(...u);for(let f=0;f<28;f++){let d=f*2.399,g=f/28,x=.039*(1-.55*g);a.position.set(x*Math.cos(d),h*g,x*Math.sin(d)),a.scale.set(.009,.063*(1-.43*g),.012),a.rotation.set(.67*Math.sin(d),0,-.67*Math.cos(d)),a.updateMatrix(),u[f%2].setMatrixAt(Math.floor(f/2),a.matrix)}}return}if(e==="chili"){let s=new nt;i.add(s),s.rotation.set(.47,.34,-.48),s.position.y=.054;let r=(a,l,c,h)=>{let u=Qt(s,new Oi(a,l,16,64),c,0,0,h);u.scale.y=.79};r(.128,.039,ct(10429461),0),r(.118,.025,ct(15557440),.024);let o=ct(15845002);for(let a=0;a<4;a++){let l=a*1.72,c=Qt(s,new Vt(.02,12,8),o,.086*Math.cos(l),.067*Math.sin(l),.031);c.scale.set(.6,1,.4),c.rotation.z=l}return}let t=e==="gold_leaf",n=t?[new Sn({color:15711568,roughness:.22,metalness:.87,side:ft})]:[ct(13070986),ct(14001327),ct(7191737),ct(15711846)];for(let s=0;s<(t?12:22);s++){let r=s*2.399,o=.035+.013*(s%8),a=Qt(i,new Sr(.024+.015*(s%4),0),n[s%n.length],o*Math.cos(r),.05+Math.sin(r)*o,s%4*.013);a.scale.set(t?1.3:.8,t?.78:.65,t?.075:.65),a.rotation.set(.13*s,.23*s,r)}}function cc(i,e,t,n){let s=n.baseLiquor==="liqueur_sparkling",r=new di(new Vt(1,10,8),new Ut({color:12116168,metalness:.36,roughness:.11,clearcoat:1,transparent:!0,opacity:.68,depthWrite:!1}),s?64:38);r.frustumCulled=!1,i.add(r);let o=new vt;return(a,l,c,h,u)=>{let f=s?64:u>1?38:11;r.count=f;for(let d=0;d<f;d++){let g=(d*.618034+a*(.14+d%6*.035))%1,x=_t.lerp(e.floor+.014,Math.max(e.floor+.015,l-.015),g),m=d%11*2.399+c*g*1.7+.032*Math.sin(a*3+d),p=t(e,x)*(.29+d%11*.173%.6);o.position.set(Math.cos(m)*p,x+(h.x*Math.cos(m)+h.y*Math.sin(m))*p*g,Math.sin(m)*p),o.scale.setScalar((.003+d%5*.0016)*Math.sin(Math.PI*g)**.45),o.updateMatrix(),r.setMatrixAt(d,o.matrix)}r.instanceMatrix.needsUpdate=!0}}function P0(){let i=[],e=[];function r(l,c,h){let u=i.length/3;for(let f=0;f<=120;f++){let d=f/120*Math.PI*2;i.push(l*Math.sin(d),c,l*Math.cos(d)),f&&h>=0&&e.push(h+f-1,h+f,u+f-1,h+f,u+f,u+f-1)}return u}let o=r(.001,0,-1);o=r(1,0,o);for(let l=1;l<=42;l++)o=r(1,l/42,o);for(let l=1;l<=30;l++)o=r(Math.max(1e-4,1-l/30),1,o);let a=new lt;return a.setAttribute("position",new Xe(i,3)),a.setIndex(e),a.boundingSphere=new Dn(new D(0,1,0),2),a}var xu=`
uniform float bottom, rim, level, radii[32], square, time, stir, mixed, impact;
uniform vec2 slope;
float profile(float y){
  float f=clamp((y-bottom)/(rim-bottom),0.,1.)*31.;
  int i=int(f);return mix(radii[i],radii[min(31,i+1)],fract(f));
}
`,L0=xu+`
varying vec3 localPos, worldPos, surfaceNormal; varying float cap;
float surfaceOffset(vec2 p, float radius){
 vec2 u=abs(p)/radius;
 float r=mix(length(u),pow(pow(u.x,8.)+pow(u.y,8.),.125),square);
 float d=length(p-vec2(-.105,.035));
 float wave=impact*.017*sin(32.*d-time*12.)*exp(-1.6*d);
 wave+=(.0042*sin(dot(p,vec2(8.,5.))-time*1.12)+.0026*cos(dot(p,vec2(-5.,10.))+time*.81))*(1.-.55*r);
 // A pair of shallow spiral crests travels around the spoon's depression.
 float spiral=.012*smoothstep(.025,.22,r)*sin(13.*length(p)-2.*atan(p.y,p.x+.00001)+time*5.);
 float vortex=stir*(.045*r*r-.09*exp(-8.*r*r)+spiral);
 return (.011*pow(r,12.)+wave+vortex+dot(slope,p))*smoothstep(.002,.12,level-bottom);
}
void main(){
 float h=mix(bottom,level,position.y), radius=profile(h);
 vec2 axis=normalize(position.xz);
 float corner=mix(1.,pow(pow(abs(axis.x),8.)+pow(abs(axis.y),8.),-.125),square);
 vec2 p=position.xz*radius*corner;
 float offset=surfaceOffset(p,radius);
 h+=offset*pow(position.y,4.);
 surfaceNormal=vec3(0.,1.,0.);
 if(position.y==1.){
   // Interpolate smooth normals from the same height field that moves the mesh.
   const float e=.002;
   float dx=surfaceOffset(p+vec2(e,0.),radius)-surfaceOffset(p-vec2(e,0.),radius);
   float dz=surfaceOffset(p+vec2(0.,e),radius)-surfaceOffset(p-vec2(0.,e),radius);
   surfaceNormal=mat3(modelMatrix)*normalize(vec3(-dx,2.*e,-dz));
 }
 localPos=vec3(p.x,h,p.y); cap=position.y;
 vec4 w=modelMatrix*vec4(localPos,1.);worldPos=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;
}`,D0=xu+`
uniform sampler2D behind; uniform vec2 viewport;
uniform vec3 dyes[4]; uniform float stops[4], count;
varying vec3 localPos,worldPos,surfaceNormal; varying float cap;
void main(){
 vec3 N=normalize(cross(dFdx(worldPos),dFdy(worldPos))),V=normalize(cameraPosition-worldPos);
 if(cap>.999) N=normalize(surfaceNormal);
 if(dot(V,N)<0.)N=-N;
 float ndv=clamp(dot(N,V),.01,1.);
 vec2 uv=gl_FragCoord.xy/viewport;
 float radius=max(.02,profile(localPos.y));
 float across=clamp(localPos.x/radius,-1.,1.);
 float chord=sqrt(max(.015,1.-across*across*.96));
 vec3 background=texture2D(behind,uv).rgb;
 float y=(localPos.y-bottom)/(rim-bottom), angle=atan(localPos.z,localPos.x);
 float fold=sin(angle*2.+y*12.-time*2.)*.028+sin(angle*3.-y*18.+time)*.014;
 float tendril=sin(angle*4.+24.*y+2.5*sin(6.*y-time*2.))*sin(12.*y+angle-time*2.);
 float dyeY=y+fold*(.45+stir*2.8)+tendril*(.007+.046*stir)+.010*sin(angle*3.+time*1.4)*impact;
 vec3 dye=dyes[0], mean=dyes[0]*.46; float weight=.46;
 for(int i=1;i<4;i++)if(float(i)<count){
   dye=mix(dye,dyes[i],smoothstep(stops[i-1]-.031-.037*stir,stops[i-1]+.024+.034*stir,dyeY));
   mean+=dyes[i]*.142;weight+=.142;
 }
 dye=mix(dye,mean/weight,mixed);
 float depth=radius*2.*chord*(.42+.56*ndv);
 // Optical density follows path length. Bright, thin edges show the backbar and ice.
 vec3 transmittance=exp(-(.16+1.85*(1.-sqrt(max(dye,vec3(.001)))))*depth);
 vec3 lamp=vec3(1.,.67,.30);
 float vertical=clamp((localPos.y-bottom)/max(.012,level-bottom),0.,1.);
 float caustic=pow(.5+.5*cos(13.*angle+vertical*8.+sin(4.*angle)*2.),12.)*exp(-vertical*4.);
 float edge=pow(1.-chord,2.);
 vec3 c=background*transmittance*(1.07+.36*edge)+dye*(.032+.155*pow(1.-ndv,2.)+.13*vertical*vertical);
 c+=lamp*(dye+.07)*(.085*chord+.36*caustic+.18*edge);
 vec3 R=reflect(-V,N),L=normalize(vec3(-.65,1.,-.25));
 float strip=exp(-pow((R.x+.65)*13.,2.))*smoothstep(-.4,.55,R.y);
 float gleam=pow(max(dot(normalize(L+V),N),0.),85.);
 c+=vec3(1.,.83,.55)*(gleam*1.8+strip*(.04+.42*pow(1.-ndv,3.)));
 if(cap>.999){
   float ring=length(localPos.xz)/radius;
   c=mix(c,background*(.74+.19*ndv)+vec3(.22,.15,.085),.13+.30*pow(1.-ndv,2.));
   // Reflected bar lights lie behind the counter. A crest sweeps the ray
   // across the lamps while the transmitted drink stays at its original UV.
   vec2 lightPos=worldPos.xy+R.xy*(worldPos.z+2.2)/max(.15,-R.z);
   vec2 key=(lightPos-vec2(-.58,1.72))/vec2(.14,.63);
   vec2 fill=(lightPos-vec2(.48,1.86))/vec2(.075,.49);
   vec3 reflected=vec3(2.2,1.58,.86)*exp(-dot(key,key))+
                  vec3(.85,1.05,1.2)*exp(-dot(fill,fill));
   c+=reflected*(.085+.62*pow(1.-ndv,3.))*smoothstep(.02,.16,level-bottom);
   c+=lamp*.17*pow(clamp(ring,0.,1.),16.);
 }
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function hc(i,e,t,n,s,r){let o=e.floor,a=e.rim-.025,l=Array.from({length:32},(m,p)=>Math.max(.018,t(e,o+(a-o)*p/31)-.025)),c=[0];for(let m=1;m<32;m++)c.push(c[m-1]+(l[m]**2+l[m-1]**2)*.5);function h(m){let p=_t.clamp(m,0,.996)*c[31],T=Math.max(1,c.findIndex(y=>y>=p));return o+(a-o)*(T-1+(p-c[T-1])/(c[T]-c[T-1]))/31}let{BASE_VOLUME:u,DROP_VOLUME:f}=window.TavernAppearance,d={};for(let[m,p]of Object.entries({bottom:o,rim:a,radii:l,level:h(u),square:+!!e.square,time:0,impact:0,stir:0,mixed:0,slope:new ie,dyes:Array.from({length:4},()=>new Le),stops:Array.from({length:4},(T,y)=>(h(u+y*f)-o)/(a-o)),count:1,behind:s,viewport:r}))d[m]={value:p};let g=new gt(P0(),new bt({uniforms:d,vertexShader:L0,fragmentShader:D0,side:ft}));i.add(g);function x(m){let{dyes:p}=window.TavernAppearance.cocktailLook(m);d.dyes.value.forEach((T,y)=>T.set(p[y]||p[0])),d.count.value=p.length,d.level.value=h(u+(p.length-1)*f)}return x(n),{mesh:g,uniforms:d,setRecipe:x,get amount(){return u+(d.count.value-1)*f},dose:f,height:h,setFill(m){d.level.value=h(m)},get level(){return d.level.value}}}var Br=new D;function fn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Br.copy(e),Br[n]=0,Br.normalize();let c=.5*o/(o+a),h=1-Br.angleTo(i)/l;return Math.sign(Br[t])===1?h*c:a/(o+a)+c+c*(1-h)}var za=class extends ui{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new D,l=new D,c=new D(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new D,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=fn(g,l,"z","y",r,n),f[p+1]=1-fn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),f[p+0]=1-fn(g,l,"z","y",r,n),f[p+1]=1-fn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),f[p+0]=1-fn(g,l,"x","z",r,e),f[p+1]=fn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[p+0]=1-fn(g,l,"x","z",r,e),f[p+1]=1-fn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[p+0]=1-fn(g,l,"x","y",r,e),f[p+1]=1-fn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),f[p+0]=fn(g,l,"x","y",r,e),f[p+1]=1-fn(g,l,"y","x",r,t);break}}};var vi=Math.PI*2,jt=(i,e,t)=>new D(i,e,t);function Yt(i,e,t,n=0,s=0,r=0){let o=new gt(e,t);return o.position.set(n,s,r),i.add(o),o}function zr(i,e,t,n){return Yt(i,new Mn(new Nn(e),Math.max(12,e.length*2),t,6,!1),n)}var vu=(i,e=.22)=>new Sn({color:i,metalness:.89,roughness:e}),ka=()=>vu(13079891);function Ns(i,e,t,n,s){let r=Yt(i,new Oi(e,t,8,112),s,0,n);return r.rotation.x=Math.PI/2,r}function yu(i,e,t){let n=ka(),s=(c,h,u=0)=>{let f=e.square?(Math.abs(Math.cos(c))**8+Math.abs(Math.sin(c))**8)**-.125:1,d=(t(e,h)+u)*f;return jt(d*Math.cos(c),h,d*Math.sin(c))},r=(c,h,u)=>zr(i,Array.from({length:97},(f,d)=>s(d*vi/96,c,.002)),h,u);if(r(e.rim-.035,.004,n),r(e.rim-.057,.0025,n),e.stem){Ns(i,.392,.008,.066,n),Ns(i,.31,.004,.082,n);for(let h of[.16,e.stem*.58,e.stem-.085])Ns(i,.052,.012,h,n);let c=Yt(i,new fi(.105),new Ut({color:10112062,metalness:.32,roughness:.1,clearcoat:1}),0,e.stem*.57);c.scale.y=1.55}if(e.square){r(.103,.003,n);let c=(h,u)=>s(Math.PI*.5+h,.68+u,.0035);for(let h of[1,.79]){let u=[[0,.084],[.072,0],[0,-.084],[-.072,0],[0,.084]].map(([d,g])=>c(d*h,g*h)),f=new Ss;for(let d=1;d<u.length;d++)f.add(new Ms(u[d-1],u[d]));Yt(i,new Mn(f,32,.0029,6,!1),n)}return}let o=vu(9798505,.21),a=24,l=e.rim-e.floor;for(let c=0;c<a;c++){let h=vi*c/a,u=e.floor+l*.27,f=Array.from({length:13},(d,g)=>{let x=g/12;return s(h+(x-.5)*vi/a,e.floor+.015+(u-e.floor)*Math.sin(x*Math.PI),.003)});zr(i,f,.0026,o)}}function Mu(i){let e=new nt;i.add(e);let t=document.createElement("canvas");t.width=t.height=1024;let n=t.getContext("2d");n.translate(512,512);let s=n.createRadialGradient(-120,-160,22,0,0,500);s.addColorStop(0,"#794c42"),s.addColorStop(.73,"#56312c"),s.addColorStop(1,"#382220"),n.fillStyle=s,n.fillRect(-512,-512,1024,1024),n.strokeStyle="#ba975e";function r(l,c){n.lineWidth=c,n.beginPath(),n.arc(0,0,l,0,vi),n.stroke()}for(let l of[485,475,440,426,350,113,99])r(l,l===475?4:1.6);for(let l=0;l<64;l++)n.save(),n.rotate(vi*l/64),n.beginPath(),n.moveTo(0,455),n.lineTo(0,l%4?465:473),n.stroke(),n.restore();for(let l=0;l<16;l++)n.save(),n.rotate(vi*l/16),n.beginPath(),n.moveTo(0,354),n.bezierCurveTo(9,387,19,394,0,422),n.bezierCurveTo(-19,394,-9,387,0,354),n.stroke(),n.restore();for(let l=0;l<8;l++)n.save(),n.rotate(vi*l/8),n.beginPath(),n.moveTo(0,310),n.lineTo(24,86),n.lineTo(0,128),n.lineTo(-24,86),n.closePath(),n.stroke(),n.restore();let o=new Li(t);o.colorSpace=Rt,o.anisotropy=4,Yt(e,new Un(.946,.925,.03,128),ka(),0,.018);let a=Yt(e,new Di(.928,128),new Ut({map:o,roughness:.34,metalness:.19,clearcoat:.6}),0,.036);return a.rotation.x=-Math.PI/2,a.receiveShadow=!0,Ns(e,.936,.007,.035,ka()),o}function Va(i,e,t,n){let s=new nt;i.add(s);let r=n==="whiskey_rum"&&!t,o=n==="liqueur_sparkling"||t,a=o?[[.035,-1.29],[.19,-1.27],[.31,-1.16],[.38,-.96],[.38,-.79],[.32,-.64],[.16,-.48],[.09,-.37],[.08,-.1],[.102,-.07],[.102,0],[.077,0]]:[[.02,-1.42],[.25,-1.42],[.3,-1.37],[.315,-1.27],[.315,-.58],[.3,-.52],[.16,-.41],[.101,-.32],[.1,-.1],[.129,-.08],[.129,0],[.095,0]],l=C=>new $n(C.map(([R,b])=>new ie(R,b)),r?12:96),c=new Ut({color:new Le(16775401).lerp(e,.12),roughness:.048,metalness:0,transmission:.985,thickness:.095,clearcoat:1,ior:1.5,side:ft});Yt(s,l([...a,[a.at(-1)[0],-.1]]),c);let h=a[0][1],u=C=>{for(let R=1;R<a.length;R++)if(a[R][1]>=C){let[b,M]=a[R-1],[L,G]=a[R];return _t.lerp(b,L,(C-M)/Math.max(1e-4,G-M))}return a.at(-1)[0]},f=Array.from({length:48},(C,R)=>Math.max(.01,u(h+(0-h)*R/47)-.016)),d={dye:{value:e},heights:{value:f},bottom:{value:h},up:{value:jt(0,1,0)},level:{value:-.75}},g=new bt({uniforms:d,vertexShader:`varying vec3 pos,eye;void main(){pos=position;eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform vec3 up,dye;uniform float level,bottom,heights[48];varying vec3 pos,eye;
    void main(){vec3 ray=normalize(pos-eye),p=pos;float dist=dot(p,up)-level;
    bool top=dist>0.;if(top){float dy=dot(ray,up);if(dy>=-.0001)discard;p-=ray*dist/dy;}
    if(p.y<bottom||p.y>0.)discard;float i=clamp((p.y-bottom)/(-bottom)*47.,0.,46.999);
    float r=mix(heights[int(i)],heights[int(i)+1],fract(i));if(top&&length(p.xz)>r)discard;
    float edge=clamp(length(p.xz)/max(.02,r),0.,1.);
    vec3 c=mix(dye*.25,dye*.82+vec3(.13,.07,.025),top?.75:pow(abs(p.x)/max(.02,r),2.));
    if(top)c+=vec3(1.,.71,.32)*(.12+.27*pow(edge,12.));gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),x=a.map(([C,R])=>[Math.max(.006,C-.017),R+.003]);Yt(s,l(x),g);let m=[];for(let C=0;C<24;C++){let R=h+(C+.5)/24*-h,b=u(R),M=Math.ceil(b*b*140);for(let L=0;L<M;L++){let G=L*2.399+C;m.push([b*Math.sqrt((L+.5)/M)*Math.cos(G),R])}}s.userData.adjustFill=C=>{let R=d.up.value.set(Math.sin(s.rotation.z),Math.cos(s.rotation.z),0),b=m.map(([M,L])=>M*R.x+L*R.y).sort((M,L)=>M-L);d.level.value=b[Math.floor((.6-.19*C)*(b.length-1))]};let p=ka();Ns(s,o?.096:.117,.013,-.083,p),Ns(s,o?.09:.11,.009,-.13,p);let T=o?.383:.317,y=Array.from({length:16},(C,R)=>{let b=R/15,M=.17*b,L=o?.19+.19*Math.sin(Math.PI*b):T*.96;return jt(L*Math.cos(M),-1.26+b*(o?.68:.65),L*Math.sin(M))}),_=zr(s,y,.004,p);for(let C=1;C<14;C++)Yt(s,_.geometry,p).rotation.y=-C*vi/14;let I=Yt(s,new Un(.105,.105,.018,32),p,0,-.87,T);I.rotation.x=Math.PI/2,I.scale.z=1.25;let A=Yt(s,new fi(.062,1),new Ut({color:e,metalness:.28,roughness:.08,clearcoat:1}),0,-.87,T+.015);return A.scale.set(.82,1.2,.35),t&&(s.scale.setScalar(.64),s.userData.setColor=C=>{c.color.setHex(16775401).lerp(C,.12),d.dye.value.copy(C),A.material.color.copy(C)}),s}function dc(i,e,t){let s=new Vt(1,12,8),r=new Ut({color:14805210,roughness:.06,metalness:.12,clearcoat:1,transparent:!0,opacity:.32,depthWrite:!1}),o=new di(s,r,55),a=new vt;for(let l=0;l<55;l++){let c=l*2.399+.24*Math.sin(l*1.7),h=.15+.74*(l*.75488%1),u=e.floor+(e.rim-e.floor)*h,f=e.square?(Math.abs(Math.cos(c))**8+Math.abs(Math.sin(c))**8)**-.125:1,d=(t(e,u)+.001)*f,g=.003+.009*(l*.473%1)**2;a.position.set(d*Math.cos(c),u,d*Math.sin(c)),a.lookAt(0,u,0),a.scale.set(g,g*(1.13+1.1*(l*.321%1)),g*.59),a.updateMatrix(),o.setMatrixAt(l,a.matrix)}i.add(o)}function Su(i,e,t){let n=new nt;i.add(n);let s=[.285,.315,.26,.28,.25][e],r=new za(s,s*.91,s*1.06,6,s*.15),o=r.attributes.position,a=new D;for(let y=0;y<o.count;y++){a.fromBufferAttribute(o,y);let _=1+.025*Math.sin(a.x*29+e)*Math.cos(a.z*24-a.y*19);o.setXYZ(y,a.x*_+.032*a.y,a.y*_,a.z*_)}let l=new Ut({color:0,roughness:.04,ior:1.31,transparent:!0,depthWrite:!1});l.onBeforeCompile=y=>{let _=`varying vec3 icePoint, iceNormal, iceIncident; varying mat3 iceToView;
`;y.uniforms.iceSize={value:s},y.vertexShader=_+`uniform float iceSize;
`+y.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      icePoint = position / iceSize;
      iceNormal = normal;
      iceIncident = position - (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
      iceToView = mat3(modelViewMatrix);`),y.fragmentShader=_+`
      // A cool mullioned window, opposite the amber bar lamps. Project both
      // reflection rays onto the same pane in world space as the cube rotates.
      vec3 windowLight(vec3 direction) {
        vec3 axis = normalize(vec3(-0.55, 0.72, 0.54));
        vec3 right = normalize(cross(vec3(0., 1., 0.), axis));
        vec3 up = cross(axis, right);
        float facing = dot(direction, axis);
        vec2 uv = vec2(dot(direction, right), dot(direction, up)) / max(facing, 0.001);
        vec2 border = vec2(0.78, 0.60) - abs(uv);
        float pane = smoothstep(-0.035, 0.035, min(border.x, border.y)) * step(0.0, facing);
        float frame = smoothstep(0.010, 0.036, abs(uv.x + 0.20))
                    * smoothstep(0.012, 0.033, abs(uv.y - 0.16));
        float sky = smoothstep(-0.5, 1.0, direction.y);
        return vec3(0.14, 0.27, 0.40) * sky
             + vec3(1.40, 2.30, 3.15) * pane * frame * (0.76 + 0.20 * clamp(uv.y, -1.0, 1.0));
      }
      // Intersect the far box face and round its normal across the melted bevel.
      vec3 nextFacet(inout vec3 point, vec3 ray) {
        vec3 halfSize = vec3(0.5, 0.455, 0.53);
        vec3 wall = mix(-halfSize, halfSize, step(vec3(0.0), ray));
        vec3 dist = abs(wall - point) / max(abs(ray), vec3(0.0001));
        point += ray * min(dist.x, min(dist.y, dist.z));
        return normalize(sign(point) * max(abs(point) - (halfSize - 0.15), vec3(0.0)) + 0.05 * point);
      }
`+y.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 V = normalize(vViewPosition);
      // The slight bow in a hand-cut face sweeps reflected light across its width.
      vec3 N = normalize(iceNormal + 0.22 * icePoint);
      vec3 face = normalize(iceToView * N);
      float nv = clamp(dot(face, V), 0.0, 1.0);
      float frontWeight = 0.055 + 0.84 * pow(1.0 - nv, 4.0);

      // Trace to the opposite bevel inside the cube. At a grazing internal
      // angle it mirrors the room; looking through a face still reveals the drink.
      vec3 ray = refract(normalize(iceIncident), N, 1.0 / 1.31);
      vec3 hit = icePoint;
      vec3 rear = nextFacet(hit, ray);
      float internal = 1.0 - smoothstep(0.61, 0.69, abs(dot(ray, rear)));
      float rearWeight = mix(0.065, 0.62, internal) * (1.0 - frontWeight);
      vec3 frontRay = inverseTransformDirection(reflect(-V, face), viewMatrix);
      vec3 bounce = reflect(ray, rear);
      vec3 reflectedRay = inverseTransformDirection(normalize(iceToView * bounce), viewMatrix);
      vec3 reflection = (getIBLRadiance(V, face, 0.035) + windowLight(frontRay)) * frontWeight;
      reflection += windowLight(reflectedRay) * rearWeight;
      #ifdef ENVMAP_TYPE_CUBE_UV
        reflection += textureCubeUV(envMap, envMapRotation * reflectedRay, 0.055).rgb * rearWeight;
        // A second facet can catch a strip light even when the first faces the dark bar.
        vec3 next = nextFacet(hit, bounce);
        vec3 secondRay = inverseTransformDirection(normalize(iceToView * reflect(bounce, next)), viewMatrix);
        float secondWeight = (0.12 + 0.42 * internal) * (1.0 - frontWeight);
        reflection += (textureCubeUV(envMap, envMapRotation * secondRay, 0.065).rgb + windowLight(secondRay)) * secondWeight;
      #endif
      // Alpha attenuates the background once. The HDR lamp reflection contributes
      // its full radiance even on a nearly transparent face.
      diffuseColor.a = clamp(0.018 + frontWeight + rearWeight, 0.0, 1.0);
      outgoingLight = (reflection + reflectedLight.directSpecular) / diffuseColor.a;
      #include <opaque_fragment>`)};let c=Yt(n,r,l),h=Yt(n,r,new bt({uniforms:{image:{value:t}},vertexShader:`varying vec4 clip;
      void main(){ clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = clip; }`,fragmentShader:`uniform sampler2D image; varying vec4 clip;
      void main(){
        gl_FragColor = vec4(texture2D(image, clip.xy / clip.w * 0.5 + 0.5).rgb, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));h.visible=!1;let u=new Kn({color:14152698,transparent:!0,opacity:.2,depthWrite:!1}),f=new nt;c.add(f),f.rotation.set(.25,e*1.73,.3-e*.18);let d=[jt(-.085,-.073,.022),jt(-.033,-.024,.015),jt(.006,.005,.009),jt(.034,.046,.003),jt(.074,.084,-.015)];zr(f,d,.0018,u);let g=[];for(let y=1;y<d.length;y++){let _=d[y],I=jt(_.x+.035,_.y-.017,_.z+.016);g.push(...d[y-1].toArray(),..._.toArray(),...I.toArray()),zr(f,[_,I,jt(I.x+.015,I.y+.006,I.z)],.0011,u)}let x=new lt;x.setAttribute("position",new Xe(g,3)),x.computeVertexNormals(),Yt(f,x,new Sn({color:10928584,metalness:.78,roughness:.12,transparent:!0,opacity:.25,side:ft,depthWrite:!1}));let m=new Ut({color:15202559,roughness:.24,metalness:.25,transparent:!0,opacity:.67,depthWrite:!1}),p=new Vt(1,10,8);for(let y=0;y<5;y++){let _=y/4,I=y*2.399+e,A=.0025+.0045*(y*7%11)/10;Yt(c,p,m,-.042+.035*Math.cos(I)+.045*_,(_-.5)*s*.65,.035*Math.sin(I)).scale.set(A,A*(1.3+_),A)}n.rotation.set(.37*e,.46+e,.32*e),r.computeBoundingSphere();let T=r.boundingSphere;return{node:n,crystal:c,resolved:h,size:s,hull:T.radius+T.center.length(),bound:0,r:0,velocity:jt(0,0,0),spin:jt(0,0,0),previous:jt(0,0,0),waiting:0,entered:!1,wet:!1,still:0,restLevel:NaN}}function uc(i,e){let t=1/0;for(let n of i.walls){let s=Math.max(n.low,e-i.bound),r=Math.min(n.high,e+i.bound);if(s>r)continue;let o=_t.clamp(e-i.bound*n.normalY,s,r),a=Math.sqrt(Math.max(0,i.bound*i.bound-(o-e)**2));t=Math.min(t,n.radius+n.slope*(o-n.low)-a)}return t-.004}function bu(i,e,t,n){let s=e.floor+(e.rim-e.floor)*.58,r=Math.min(1,(n(e,s)-.045)/.6);if(i.node.scale.setScalar(r),i.bound=i.hull*r,i.r=i.size*.54*r,i.walls=t.slice(1).map(([o,a],l)=>{let[c,h]=t[l],u=(o-c)/(a-h);return{low:h,high:a,radius:c,slope:u,normalY:u/Math.hypot(1,u)}}),i.walls.push({low:e.rim,high:1/0,radius:t.at(-1)[0],slope:0,normalY:0}),i.ceiling=e.rim-i.bound-.004,i.bottom=e.floor+i.bound+.004,uc(i,i.bottom)<0){let o=i.bottom,a=i.ceiling;for(let l=0;l<16;l++){let c=(o+a)/2;uc(i,c)<0?o=c:a=c}i.bottom=a}}function U0(i,e){let t=i.node.position,n=i.velocity;t.y<i.bottom&&(t.y=i.bottom,n.y=Math.max(0,n.y)),(t.y<=i.ceiling||i.wet)&&(i.entered=!0),i.entered&&t.y>i.ceiling&&(t.y=i.ceiling,n.y=Math.min(0,n.y));let s=Math.max(0,uc(i,t.y)),r=e.square?(Math.abs(t.x)**8+Math.abs(t.z)**8)**.125:Math.hypot(t.x,t.z);if(r<=s)return;let o=e.square?(t.x/r)**7:t.x/r,a=e.square?(t.z/r)**7:t.z/r;t.x*=s/r,t.z*=s/r;let l=o*o+a*a;if(l>1e-12){let c=Math.max(0,n.x*o+n.z*a)/l;n.x-=c*o,n.z-=c*a}}var Bn=jt(0,0,0);function Tu(i,e){for(let t=0;t<4;t++){for(let n=0;n<i.length;n++)for(let s=n+1;s<i.length;s++){let r=i[n],o=i[s];if(r.waiting>0||o.waiting>0)continue;Bn.subVectors(o.node.position,r.node.position);let a=Bn.length(),l=r.bound+o.bound-a;if(l<=0)continue;a>1e-8?Bn.multiplyScalar(1/a):Bn.set(1,0,0),r.node.position.addScaledVector(Bn,-l*.5),o.node.position.addScaledVector(Bn,l*.5);let c=o.velocity.dot(Bn)-r.velocity.dot(Bn);c<0&&(r.velocity.addScaledVector(Bn,.5*c),o.velocity.addScaledVector(Bn,-.5*c))}for(let n of i)U0(n,e)}}function fc(i,e,t){for(let n of i)n.node.position.y=e-.39*n.r,n.entered=!0,n.wet=!0,n.waiting=0,n.velocity.set(0,0,0),n.spin.set(0,0,0),n.restLevel=e,n.still=0;Tu(i,t)}function wu(i,e,t,n,s,r,o){if(!e||!i.length)return;let a=s<.003&&r.lengthSq()<16e-6;if(!(a&&i.every(l=>Math.abs(l.restLevel-t)<.002))){for(let l of i){let c=l.node.position,h=l.velocity;if(l.restLevel=NaN,l.previous.copy(c),l.waiting>0){l.waiting-=e;continue}let u=_t.clamp((t+c.x*r.x+c.z*r.y-c.y+l.r)/(2*l.r),0,1);!l.wet&&u>.05&&(l.wet=!0,o(Math.min(1,Math.abs(h.y)*.28))),h.y+=(15.5*u-10.8)*e,h.multiplyScalar(Math.exp(-e*(.16+6.7*u))),h.x+=(-s*c.z*25+r.x*2.6)*u*e,h.z+=(s*c.x*25+r.y*2.6)*u*e,c.addScaledVector(h,e),l.spin.multiplyScalar(Math.exp(-e*(l.entered?6.8:.8))),l.spin.lengthSq()<.025**2&&l.spin.set(0,0,0),l.node.rotation.x+=e*l.spin.x,l.node.rotation.y+=e*(l.spin.y+s*2),l.node.rotation.z+=e*l.spin.z}Tu(i,n);for(let l of i){let c=a&&l.entered&&l.spin.lengthSq()===0&&l.node.position.distanceToSquared(l.previous)<(.012*e)**2;l.still=c?l.still+e:0}if(i.every(l=>l.still>=.18))for(let l of i)l.restLevel=t,l.velocity.set(0,0,0)}}var Eu="data:image/webp;base64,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";var Fs={gin_vodka:{stem:.96,wall:[[.025,.96],[.24,1.08],[.81,1.65],[.84,1.69]],floor:1.02,rim:1.69},whiskey_rum:{square:!0,wall:[[.55,.03],[.59,.09],[.65,1.15],[.65,1.2]],floor:.17,rim:1.2},liqueur_sparkling:{stem:.65,wall:[[.05,.65],[.29,.72],[.47,.91],[.54,1.13],[.51,1.36],[.4,1.62],[.39,1.78]],floor:.74,rim:1.78},coffee_tea:{wall:[[.43,.026],[.475,.068],[.49,.2],[.51,1.42],[.515,1.55]],floor:.17,rim:1.55}},qi=(i,e,t)=>new D(i,e,t),yi=i=>i*i*(3-2*i);function Ft(i,e){let t=i.wall;for(let n=1;n<t.length;n++){let[s,r]=t[n-1],[o,a]=t[n];if(e<=a)return _t.lerp(s,o,_t.clamp((e-r)/(a-r),0,1))}return t.at(-1)[0]}function pc(i,e=!1,t=!1){let n=new $n(i.map(([s,r])=>new ie(s,r)),t?192:96);if(e){let s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getZ(r),l=Math.hypot(o,a);if(!l)continue;let c=1/(Math.abs(o/l)**8+Math.abs(a/l)**8)**.125,h=s.getY(r),u=Math.atan2(o,a),f=t&&l>Ft(Fs.whiskey_rum,h)-.006?.042*Math.max(0,1-Math.abs(h-.22)/.24)*(.5+.5*Math.cos(24*u))**2:0;s.setXYZ(r,o*(1-f/l)*c,h,a*(1-f/l)*c)}n.computeVertexNormals()}return n}function Zt(i,e,t,n=0,s=0,r=0){let o=new gt(e,t);return o.position.set(n,s,r),i.add(o),o}function Au(i,e,t=28){return new Mn(new Nn(i),t,e,8,!1)}function Yi(i){let e=new Set,t=new Set;i.traverse(n=>{n.isInstancedMesh&&n.dispose(),n.geometry&&e.add(n.geometry),Array.isArray(n.material)?n.material.forEach(s=>t.add(s)):n.material&&t.add(n.material)});for(let n of e)n.dispose();for(let n of t)n.dispose();i.clear()}var Cu=(i,e={})=>new Sn({color:i,...e}),F0=i=>new Ut(i),O0=()=>F0({color:16776439,roughness:.036,metalness:0,transmission:.99,ior:1.48,thickness:.075,clearcoat:1,envMapIntensity:.92,side:ft});function Ru(i){return[[Math.max(.015,Ft(i,i.floor)-.045),i.floor],...i.wall.filter(([,e])=>e>i.floor).map(([e,t])=>[e-.035,t])]}function B0(i,e){let t=O0(),n=Ru(e).reverse(),s=[[0,e.wall[0][1]],...e.square?[...e.wall.slice(0,2),...Array.from({length:14},(a,l)=>{let c=.105+l*.027;return[Ft(e,c),c]}),...e.wall.slice(2)]:e.wall,...n,[0,e.floor]],r=t.clone();r.onBeforeCompile=a=>{let l=Ye.transmission_pars_fragment.replace("return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );","return textureLod(transmissionSamplerMap, fragCoord.xy, 0.0);");a.fragmentShader=a.fragmentShader.replace("#include <transmission_pars_fragment>",l)},Zt(i,pc(s,e.square,!!e.square),r),e.stem&&Zt(i,pc([[0,.02],[.4,.02],[.43,.045],[.4,.065],[.13,.1],[.043,.17],[.034,e.stem],[.06,e.stem+.03]]),t);let o=pc([[Ft(e,e.rim)-.026,e.rim-.004],[Ft(e,e.rim),e.rim-.006],[Ft(e,e.rim),e.rim+.007],[Ft(e,e.rim)-.026,e.rim+.009]],e.square);Zt(i,o,t),yu(i,e,Ft)}var mc;function z0(){return mc||(mc=(async()=>{let i=new Image;return i.src=Eu,await i.decode(),i})().catch(()=>null)),mc}function k0(i,e,t,n,s){let r=!0,o=matchMedia("(prefers-reduced-motion: reduce)").matches,a=document.createElement("canvas"),l=a.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"high-performance"});if(!l)return null;let c=new Na({canvas:a,context:l,antialias:!0,alpha:!0}),h=!1,u=0,f,d=null,g,x,m,p,T=null,y=new ie(1,1),_=new ie,I=new un(1,1,{type:xi}),A=new _s,C=new kt(34,1,.1,60),R=new nt,b=new nt,M=new nt,L=new nt,G=new nt,V=new nt,W=new nt,$=new nt,H=new Map,se=new Map,X=null,le=null,ve=[],Se=!1,ze=null;A.add(R,$),R.add(b,M,L,G,V,W),W.rotation.z=.36;let Te=Fs.gin_vodka,z=null,ce=null,me=[],fe=0,Re=0,De=0,Ce=0,et=0,ke=0,Oe=0,E=0,de=0,ee,ae,Q,be,te,w=new ws(16763528,1.95),v=Z=>{Z.preventDefault(),F(),e?.()};function F(){h||(h=!0,cancelAnimationFrame(u),g?.disconnect(),c.domElement.removeEventListener("webglcontextlost",v),d?.finish(),d=null,le?.finish(),le=null,Yi(A),H.clear(),se.clear(),ve.length=0,te?.dispose(),m?.dispose(),p?.dispose(),I.dispose(),x?.dispose(),c.dispose(),c.forceContextLoss(),c.domElement.remove())}function Y(Z,re,he=!1){return h?Promise.resolve():(f(),d&&(d.tick(1),d.finish(),d=null),o&&!he?(re(1),Promise.resolve()):new Promise(Ae=>{d={start:he?null:performance.now(),ms:Z,tick:re,finish:Ae,paced:he}}))}function j(Z){X&&(X.visible=!1),X=Z,Z&&(Z.visible=!0),le?.finish(),le=null}function q(Z){if(!Z)return j(null);let re=se.get(Z);if(re||(re=new nt,re.visible=!1,_u(re,Z),W.add(re),se.set(Z,re)),le?.model===re)return;if(r||re.userData.ready)return re.userData.ready=!0,j(re);le?.finish();let he,Ae=new Promise(P=>{he=P});le={model:re,ready:Ae,finish:he,pass:0},f()}function we(Z){Yi(V),te?.dispose(),te=null,be=null;let re=Ft(Te,Te.rim),he=Te.rim;if(W.position.set(-re*.75,he-.07,re*.5),q(Z.garnish),Z.customIngredient){let Ae=document.createElement("canvas");Ae.width=512,Ae.height=108;let P=Ae.getContext("2d"),J=494;P.beginPath(),P.moveTo(6,53),P.lineTo(54,9),P.lineTo(J,9),P.quadraticCurveTo(507,9,507,22),P.lineTo(507,87),P.quadraticCurveTo(507,100,J,100),P.lineTo(54,100),P.closePath(),P.fillStyle="#583a32",P.fill(),P.strokeStyle="#e3bb73",P.lineWidth=4,P.stroke(),P.beginPath(),P.arc(46,54,9,0,Math.PI*2),P.stroke(),P.textAlign="center",P.textBaseline="middle",P.fillStyle="#ffe9bd",P.font='500 48px "Microsoft YaHei",serif',P.fillText(Z.customIngredient,275,56,405),te=new Li(Ae),te.colorSpace=Rt,be=new hr(new xs({map:te,depthTest:!1,toneMapped:!1})),be.scale.set(.7,.15,1),be.material.rotation=-.12,be.position.set(re+.28,he-.1,.27),V.add(be),Zt(V,Au([qi(re*.91,he,.14),qi(re+.06,he+.07,.19),qi(re+.1,he-.04,.25)],.012),Cu(13013843))}}function _e(Z,re){f();let he=Fs[Z.baseLiquor]||Fs.gin_vodka,Ae=Te!==he;if((Ae||!Z.baseLiquor)&&(Yi(M),z=null,ce=null),Ae||!b.children.length){let P=H.get(Te);P&&(P.visible=!1),Yi(G),Te=he;let J=H.get(Te);J||(J=new nt,B0(J,Te),b.add(J),H.set(Te,J)),J.visible=!0,me.length&&dc(G,Te,Ft)}E=0,fe=0,Re=0,De=0,Z.baseLiquor?(z?z.setRecipe(Z):(z=hc(M,Te,Ft,Z,I.texture,y),ce=cc(M,Te,Ft,Z)),ke=re==="base"?0:re==="potion"?z.amount-z.dose:z.amount,z.setFill(ke)):ke=0,Ae&&me.length&&Ie(me.length,!0),we(Z)}function Ie(Z,re=!1){if(ze=Z&&!Se?{count:Z,instant:re}:null,ze)return;for(;me.length>Z;)me.pop().node.visible=!1;if(!Z){Yi(G);return}G.children.length||dc(G,Te,Ft);let he=me.length,Ae=Ru(Te);o&&!re&&Z>he&&s?.("ice");let P=z?.level??Te.floor;for(let J=re?0:he;J<Z;J++){let B=ve[J];me[J]||(B.node.rotation.copy(B.initialRotation),B.node.visible=!0,me.push(B)),bu(B,Te,Ae,Ft);let K=re||o,ue=J*Math.PI*2/5+J%2*.08;B.waiting=K?0:(J-he)*.115,B.entered=K,B.wet=K,B.restLevel=NaN,B.still=0;let pe=K?P:Te.rim+.68+(J-he)*.09,Pe=Math.max(0,Ft(Te,Math.min(pe,Te.rim))-.05-B.bound)*.78;B.node.position.set(Pe*Math.cos(ue),pe,Pe*Math.sin(ue)),B.velocity.set(0,0,0),B.spin.set(.54*Math.cos(ue),.36*Math.sin(ue),.62*Math.sin(ue+.5))}(re||o)&&fc(me,P,Te)}function Ue(Z,re){return new bt({uniforms:{plate:{value:I.texture},tint:{value:Z},glow:{value:re?.17:.02}},vertexShader:`varying vec3 n,w;varying vec4 screen;void main(){vec4 p=modelMatrix*vec4(position,1.);
        n=normalize(mat3(modelMatrix)*normal);w=p.xyz;screen=projectionMatrix*viewMatrix*p;gl_Position=screen;}`,fragmentShader:`uniform sampler2D plate;uniform vec3 tint;uniform float glow;varying vec3 n,w;varying vec4 screen;
        void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);float f=pow(1.-abs(dot(N,V)),2.);
        vec2 uv=screen.xy/screen.w*.5+.5;vec2 bend=(mat3(viewMatrix)*N).xy*.035;
        vec3 sceneLight=texture2D(plate,clamp(uv+bend,.001,.999)).rgb;
        float glint=pow(max(dot(N,normalize(V+vec3(-.68,.7,.45))),0.),46.);
        vec3 c=sceneLight*(.61+.36*tint)+tint*(glow+.09)+vec3(1.,.84,.62)*(glint*2.+f*.42);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`})}function oe(Z){let re=new nt;$.add(re);let he=Ue(new Le,!1),Ae=Zt(re,new Mn(Z,36,.034,9,!1),he);Ae.frustumCulled=!1;let P=Zt(re,new Vt(.048,20,16),he),J=Array.from({length:9},(B,K)=>Zt(re,new Vt(.013+K%3*.005,10,8),he));return{group:re,stream:Ae,drop:P,spray:J}}async function ye(Z,re){re==="base"&&(Ce=et=Oe=0),_e(Z,re);let he=re==="potion",Ae=ke;if(o)return s?.(he?"drop":"pour"),Y(320,an=>{ke=_t.lerp(Ae,z.amount,yi(an))},!0);let P=new Le((he?window.TavernMix.dose(Z.potions.at(-1)):window.TavernMix.base(Z)).color),J=he?ae??=Va($,P,!0,Z.baseLiquor):Va($,P,!1,Z.baseLiquor);he&&J.userData.setColor(P);let B=qi(-.39,Te.rim+.48,.04),K=qi(-.105,.01,.035),ue=new Ui(B.clone(),B.clone(),K.clone());ee??=oe(ue);let{group:pe,stream:Pe,drop:tt,spray:ht}=ee;pe.visible=!0,Pe.material.uniforms.tint.value.copy(P),Pe.material.uniforms.glow.value=he?.17:.02;let Je=Pe.geometry.attributes.position,Et=!1,At=!1;return Y(he?690:1250,an=>{let Ht=yi(Math.min(an/.23,1)),en=yi(_t.clamp((an-.78)/.22,0,1));J.rotation.z=-.32-Ht*1.88+en*1.48,J.position.copy(B),J.position.x-=(1-Ht+en)*1.65,J.position.y+=(1-Ht)*.28+en*.56,J.visible=an<1;let Pt=_t.clamp((an-.24)/.48,0,1);!Et&&Pt>0&&(Et=!0,s?.(he?"drop":"pour")),ke=_t.lerp(Ae,z.amount,yi(Pt)),z.setFill(ke+Oe);let wn=Math.sin(Math.PI*Pt)**.44;if(De=Math.max(De,wn*.85),Pe.visible=Pt>0&&Pt<1,Pe.visible){ue.v0.copy(J.position),ue.v1.set(-.12,J.position.y-.028,.04),ue.v2.set(K.x,z.level+.041,K.z);for(let yt=0;yt<=36;yt++){let Ot=yt/36,Jt=ue.getPoint(Ot),Mi=ue.getTangent(Ot),ni=(he?.026:.049)*wn*(1-.36*Ot)*(1+.075*Math.sin(36*Ot-21*Pt));for(let An=0;An<=9;An++){let Cn=An*Math.PI*2/9,Os=yt*10+An;Je.setXYZ(Os,Jt.x-Mi.y*Math.cos(Cn)*ni,Jt.y+Mi.x*Math.cos(Cn)*ni,Jt.z+Math.sin(Cn)*ni)}}Je.needsUpdate=!0,Pe.geometry.computeVertexNormals()}let En=_t.clamp((an-.72)/.13,0,1);tt.visible=En>0&&En<1,!At&&En===1&&(At=!0,De=Math.max(De,he?.38:.56)),tt.position.copy(B).lerp(qi(-.1,z.level,.035),En*En),tt.scale.set(.65,1.3,.65);for(let yt=0;yt<ht.length;yt++){let Ot=(Pt*2.4+yt*.31)%1,Jt=yt*2.4;ht[yt].visible=Pe.visible,ht[yt].position.set(-.105+Math.cos(Jt)*Ot*.18,z.level+.02+Math.sin(Ot*Math.PI)*(.06+yt*.009),.035+Math.sin(Jt)*Ot*.18),ht[yt].scale.setScalar(wn*(1-Ot*.7))}J.userData.adjustFill(Pt)},!0).finally(()=>{h||(ke=z.amount,pe.visible=!1,J.visible=!1,he||(J.removeFromParent(),Yi(J)))})}function Ne(){let Z=new nt;$.add(Z);let re=Cu(14732717,{metalness:.98,roughness:.14});Zt(Z,new Un(.013,.015,1.3,16),re,0,.65);let he=Array.from({length:100},(Ae,P)=>{let J=P/99;return qi(.015*Math.cos(J*68),.37+J*.87,.015*Math.sin(J*68))});return Zt(Z,Au(he,.006,120),re),Zt(Z,new fi(.044),re,0,1.33),Zt(Z,new Vt(.11,32,16),re).scale.set(.64,1.28,.22),Z}function Ve(){let Z=Q??=Ne();Z.visible=!0;let re=E,he=z?.level||Te.rim*.6,Ae=!1;return Y(1060,P=>{let J=yi(Math.min(P/.19,1))*yi(Math.min((1-P)/.24,1)),B=P*Math.PI*5.2,K=Math.min(.24,(Te.rim-he)*.45+.11);Z.position.set(Math.cos(B)*K,Te.rim+.48-J*(Te.rim-he+.72),Math.sin(B)*K),Z.rotation.set(Math.sin(B)*.16,-B,.26-Math.cos(B)*.15),fe=J,!Ae&&P>=.14&&(Ae=!0,s?.("stir")),De=Math.max(De,.42*J),E=_t.lerp(re,1,yi(_t.clamp((P-.17)/.72,0,1)))}).finally(()=>{h||(fe=0,Z.visible=!1)})}try{let Et=function(){let{width:Ge,height:Ke}=i.getBoundingClientRect();if(!Ge||!Ke)return;let S=Math.min(window.devicePixelRatio||1,2.25),U=Math.sqrt((pe?4e5:2560*1440)/(Ge*Ke)),O=Math.min(pe?1:S*2,U),k=Math.min(O*Pe,K/Math.max(Ge,Ke)),N=Math.max(1,Math.floor(Ge*k)),ne=Math.max(1,Math.floor(Ke*k));if(y.x===N&&y.y===ne)return;y.set(N,ne),c.setDrawingBufferSize(N,ne,1),I.setSize(y.x,y.y),C.aspect=Ge/Ke;let ge=Math.max(1,.83/C.aspect);if(C.position.set(.23,2.46*ge,5.32*ge),C.lookAt(0,1.04,0),C.fov=34,C.updateProjectionMatrix(),m?.image){let Me=m.image.width/m.image.height;m.repeat.set(Math.min(1,C.aspect/Me),Math.min(1,Me/C.aspect)),m.offset.set((1-m.repeat.x)/2,(1-m.repeat.y)/2)}Je=!0,f()},At=function(Ge){c.setRenderTarget(I);try{c.compile(Ge,C,A)}finally{c.setRenderTarget(null)}},an=function(){let Ge=new Set;l.getExtension("WEBGL_multisampled_render_to_texture")||b.traverse(({material:Ke})=>{Ke?.transmission&&Ke.side===ft&&Ge.add(Ke)});for(let Ke of Ge)Ke.side=Nt;try{At(A)}finally{for(let Ke of Ge)Ke.side=ft,Ke.needsUpdate=!0}},en=function(){let Ge={baseLiquor:"gin_vodka",potions:[]},Ke=new Le;o||(Va(Ht,Ke,!1,Ge.baseLiquor),Zt(Ht,new lt,Ue(Ke,!1))),hc(Ht,Fs.gin_vodka,Ft,Ge,I.texture,y),cc(Ht,Fs.gin_vodka,Ft,Ge),c.compile(Ht,C,A)},Jt=function(){Se=yt.next().done,Se&&ze&&Ie(ze.count,ze.instant)},Mi=function(){let Ge=le;Ge.pass===0?(At(Ge.model),Ge.pass++):Ge.pass===1?(c.compile(Ge.model,C,A),Ge.pass++,Ge.deadline=performance.now()+1e3):(performance.now()>=Ge.deadline||!wn())&&(Ge.model.userData.ready=!0,j(Ge.model))},Os=function(Ge){if(u=0,!h)try{if((r||!Je)&&Cn&&performance.now()<Cn&&wn()){f();return}Cn=0;let Ke=r?ni:An;Ke.length&&(r||!Je)?(Ke.shift()(),Pt&&!Ke.length&&(Cn=performance.now()+1e3),T=null):r&&ze?Jt():Ga(Ge),r||An.length||z||d||le?f():T=null}catch{F(),e?.()}},Ga=function(Ge){if(!Je&&T!==null&&Ge<ht-1)return;Je=!1;let Ke=1e3/60;ht=(Ge-ht>Ke?Ge:ht)+Ke;let S=Ge-(T??Ge),U=Math.min(.08,Math.max(0,S/1e3));if(T=Ge,tt=S>38&&!document.hidden?tt+1:0,tt>=6&&Pe>.58&&(Pe=Math.max(.58,Pe*.78),tt=0,Et()),de+=U,d){let O=d,k=O.paced?de*1e3:Ge;O.start??=k;let N=_t.clamp((k-O.start)/O.ms,0,1);O.tick(N),N===1&&(d=null,O.finish())}if(De*=Math.exp(-U*1.85),Re=Math.max(fe,Re*Math.exp(-U*1.45)),z){let O=me.reduce((N,ne)=>N+_t.clamp((z.level-ne.node.position.y+ne.r)/(2*ne.r),0,1)*.012,0);Oe=_t.damp(Oe,O,10,U),z.setFill(ke+Oe),o&&me.some(N=>Math.abs(N.restLevel-z.level)>1e-4)&&fc(me,z.level,Te);let k=Math.max(1,Math.ceil(U*120));for(let N=0;N<k;N++){et+=(-95*Ce-5*et)*U/k,Ce+=et*U/k;let ne=z.uniforms.slope.value.set(-.92*Ce,.39*Ce).rotateAround(_,R.rotation.y);o||wu(me,U/k,z.level,Te,fe,ne,ge=>{s?.("ice"),De=Math.max(ge,De),et+=ge*1.45})}J.uniforms.tone.value.copy(z.uniforms.dyes.value[0]).lerp(z.uniforms.dyes.value[z.uniforms.count.value-1],.48),J.uniforms.strength.value=.36*ke,J.uniforms.level.value=z.level+Ce+fe,B.position.z=R.position.z-.2,ce?.(o?0:de,z.level,fe,z.uniforms.slope.value,z.uniforms.count.value),z.uniforms.time.value=o?0:de,z.uniforms.impact.value=o?0:De,z.uniforms.stir.value=o?0:Re,z.uniforms.mixed.value=E}if(B.position.x=R.position.x+.33,Ae.position.x=R.position.x,Ae.position.z=R.position.z,Ae.scale.setScalar(Te.stem?.42:.63),M.visible=ke>0,B.visible=!!z&&ke>0,z&&(ke>0||me.length)){for(let O of me)O.crystal.visible=!0,O.resolved.visible=!1;b.visible=!1,z.mesh.visible=!1,ee?.group.visible&&($.visible=!1),c.setRenderTarget(I),c.render(A,C);for(let O of me)O.crystal.visible=!1,O.resolved.visible=!0;b.visible=!0,z.mesh.visible=!0,$.visible=!0,c.setRenderTarget(null)}c.render(A,C),r?(r=!1,z&&(An.length=0),n?.()):le?Mi():!Se&&z&&ke>0&&(Ot??=Ge+120,(ze||Ge>=Ot&&(Pt||!d))&&(Jt(),Ot=Ge+45))};c.toneMapping=Jo,c.toneMappingExposure=1.03,c.domElement.setAttribute("aria-hidden","true"),i.append(c.domElement),c.domElement.addEventListener("webglcontextlost",v);let Z=new Ls(c),re=new _s;re.background=new Le(4801344);try{for(let[Ge,Ke,S,U,O,k,N]of[[-3,2,1,.42,5,12903919,5],[3,2,-1,.32,4,16765844,7],[0,4,-2,2,.35,16772822,4],[-2,1,-3,2.1,2.6,15110212,1.2],[1,1,3,1.3,2.8,8689068,.85],[.5,-1,2,4,3,9660998,.53]])Zt(re,new Qn(U,O),new Kn({color:new Le(k).multiplyScalar(N),side:ft}),Ge,Ke,S).lookAt(0,1,0);x=Z.fromScene(re,.016),A.environment=x.texture}finally{Yi(re),Z.dispose()}A.environmentIntensity=.78,A.background=new Le(3877670),t&&(m=new Dt(t),m.needsUpdate=!0,m.colorSpace=Rt,A.background=m);let he=Zt(A,new Qn(2.5,2.5),new bt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){float r=length(v-.5)*2.;gl_FragColor=vec4(.04,.018,.012,.55*(1.-smoothstep(.65,.98,r)));}"}),0,.001);he.rotation.x=-Math.PI/2;let Ae=he.clone();A.add(Ae),Ae.position.y=.039,A.add(new Er(16769738,5521465,.9)),w.position.set(-3,6,3),A.add(w);let P=new ws(16767651,2.4);P.position.set(3,2,-4),A.add(P);let J=new bt({transparent:!0,depthWrite:!1,blending:Cr,uniforms:{tone:{value:new Le("#d39953")},strength:{value:0},level:{value:0}},vertexShader:"varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform vec3 tone;uniform float strength,level;
        void main(){float a=atan(q.y,q.x),r=length(q);float arc=exp(-abs(r-.58-.075*sin(5.*a+level))*(24.+sin(a)*5.));
        float filaments=pow(.5+.5*cos(a*19.+sin(a*6.+level)),4.);
        float light=(arc*(.3+.7*filaments)+.12*exp(-r*r*5.))*(1.-smoothstep(.79,1.,r));
        gl_FragColor=vec4(tone,strength*light);}`}),B=Zt(A,new Qn(2.05,1.38),J,.33,.038,-.2);B.rotation.x=-Math.PI/2,p=Mu(A),R.position.y=.041,R.rotation.y=-.25;let K=Math.min(c.capabilities.maxTextureSize,l.getParameter(l.MAX_RENDERBUFFER_SIZE)),ue=l.getExtension("WEBGL_debug_renderer_info"),pe=ue&&/swiftshader|llvmpipe|software/i.test(l.getParameter(ue.UNMASKED_RENDERER_WEBGL)),Pe=1,tt=0,ht=0,Je=!1,Ht=new nt;Ht.visible=!1,A.add(Ht);let Pt=l.getExtension("KHR_parallel_shader_compile"),wn=()=>Pt&&c.info.programs.some(Ge=>!Ge.isReady());function*En(){for(let Ke=0;Ke<5;Ke++){let S=Su(L,Ke,I.texture);if(S.node.visible=!1,S.initialRotation=S.node.rotation.clone(),ve.push(S),yield,Ke!==0)continue;let U=new Map;S.crystal.traverse(O=>{O.isMesh&&U.set(O.material,O.geometry)});for(let[O,k]of U)At(new gt(k,O)),yield;At(S.resolved),yield,c.compile(S.resolved,C,A),yield}let Ge=performance.now()+1e3;for(;performance.now()<Ge&&wn();)yield}let yt=En(),Ot=null,ni=Pt?[an,()=>c.compile(A,C)]:[],An=[en,()=>At(Ht)],Cn=0;f=()=>{!h&&!u&&(u=requestAnimationFrame(Os))},g=new ResizeObserver(Et),g.observe(i),Et(),f()}catch(Z){throw F(),Z}return{restore(Z){R.position.y=.041,R.position.x=0,R.position.z=0,R.rotation.y=-.2,Ce=0,et=0,Oe=0,_e(Z),Ie(Z.iceCount||0,!0)},pour:ye,setIce:Ie,stir:Ve,setGarnish:we,async serve(){for(;le;)await le.ready;if(h)return;let Z=0;return Y(720,re=>{let Ae=2.3529411764705883,P=(1-re)/(1-.25),J=re<.25?Ae*re*re/(2*.25):1-(1-.25)*Ae/2.5*P**2.5,B=re<.25?Ae*re/.25:Ae*P**1.5;et+=(B-Z)*.82,Z=B,R.position.x=3.3*J,R.position.y=.041*(1-yi(_t.clamp((J-.13)/.18,0,1))),R.position.z=-1.7*J,R.rotation.y=-.2+J*.48})},dispose:F}}window.TavernBar3D={create:k0,prepare:z0};})();

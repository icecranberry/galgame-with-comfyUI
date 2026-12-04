/*! 嘶啦！闪卡对决 | Three.js r176 | see scene-LICENSE.txt | rebuild with npm ci && npm run build in scene/ */
var HoloStage=(()=>{var Ih=Object.defineProperty;var K0=Object.getOwnPropertyDescriptor;var J0=Object.getOwnPropertyNames;var j0=Object.prototype.hasOwnProperty;var Q0=(n,e)=>{for(var t in e)Ih(n,t,{get:e[t],enumerable:!0})},eg=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of J0(e))!j0.call(n,s)&&s!==t&&Ih(n,s,{get:()=>e[s],enumerable:!(i=K0(e,s))||i.enumerable});return n};var tg=n=>eg(Ih({},"__esModule",{value:!0}),n);var dM={};Q0(dM,{PackRevealChoreographer:()=>Sh,arenaSlots:()=>mo,createRevealOverlay:()=>Z0,createStage:()=>fM,isDoubleReveal:()=>Vr,isNewReveal:()=>wh,matchup:()=>Or,rollFoilStat:()=>Us});var Ed=0,gu=1,Cd=2;var vu=1,Tl=2,li=3,bi=0,on=1,Gt=2,Xn=0,ps=1,ci=2,xu=3,yu=4,Al=5,Gn=100,Rd=101,Pd=102,Id=103,Ld=104,El=200,Mr=201,Dd=202,Ud=203,Ko=204,Jo=205,Fd=206,Nd=207,Bd=208,kd=209,Od=210,zd=211,Vd=212,Hd=213,Gd=214,Cl=0,Rl=1,Pl=2,ms=3,Il=4,Ll=5,Dl=6,Ul=7,_u=0,Wd=1,Xd=2,qn=0,Fl=1,Nl=2,Bl=3,kl=4,Ol=5,zl=6,Vl=7;var Mu=300,Ts=301,As=302,Hl=303,Gl=304,Oa=306,cr=1e3,qi=1001,jo=1002,pn=1003,qd=1004;var za=1005;var sn=1006,Wl=1007;var Pn=1008;var Yn=1009,bu=1010,Su=1011,br=1012,Xl=1013,Ji=1014,$n=1015,mn=1016,ql=1017,Yl=1018,Sr=1020,wu=35902,Tu=1021,Au=1022,gn=1023,hr=1026,wr=1027,$l=1028,Zl=1029,Eu=1030,Kl=1031;var Jl=1033,Va=33776,Ha=33777,Ga=33778,Wa=33779,jl=35840,Ql=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37808,ac=37809,oc=37810,lc=37811,cc=37812,hc=37813,uc=37814,fc=37815,dc=37816,pc=37817,mc=37818,gc=37819,vc=37820,xc=37821,Xa=36492,yc=36494,_c=36495,Cu=36283,Mc=36284,bc=36285,Sc=36286;var ia=2300,Qo=2301,Zo=2302,iu=2400,su=2401,ru=2402;var Yd=3200,$d=3201;var Ru=0,Zd=1,Zn="",qt="srgb",gs="srgb-linear",sa="linear",dt="srgb";var ds=7680;var au=519,Kd=512,Jd=513,jd=514,Pu=515,Qd=516,ep=517,tp=518,np=519,ou=35044,Iu=35048;var Lu="300 es",ni=2e3,ra=2001;var Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qf=1234567,Qr=Math.PI/180,ur=180/Math.PI;function Es(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function Du(n,e){return(n%e+e)%e}function ng(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function ig(n,e,t){return n!==e?(t-n)/(e-n):0}function ea(n,e,t){return(1-t)*n+t*e}function sg(n,e,t,i){return ea(n,e,1-Math.exp(-t*i))}function rg(n,e=1){return e-Math.abs(Du(n,e*2)-e)}function ag(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function og(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function lg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function cg(n,e){return n+Math.random()*(e-n)}function hg(n){return n*(.5-Math.random())}function ug(n){n!==void 0&&(qf=n);let e=qf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fg(n){return n*Qr}function dg(n){return n*ur}function pg(n){return(n&n-1)===0&&n!==0}function mg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function gg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function vg(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function or(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function nn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var wc={DEG2RAD:Qr,RAD2DEG:ur,generateUUID:Es,clamp:at,euclideanModulo:Du,mapLinear:ng,inverseLerp:ig,lerp:ea,damp:sg,pingpong:rg,smoothstep:ag,smootherstep:og,randInt:lg,randFloat:cg,randFloatSpread:hg,seededRandom:ug,degToRad:fg,radToDeg:dg,isPowerOfTwo:pg,ceilPowerOfTwo:mg,floorPowerOfTwo:gg,setQuaternionFromProperEuler:vg,normalize:nn,denormalize:or},we=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=s[0],m=s[3],p=s[6],b=s[1],M=s[4],x=s[7],T=s[2],P=s[5],A=s[8];return r[0]=a*v+o*b+l*T,r[3]=a*m+o*M+l*P,r[6]=a*p+o*x+l*A,r[1]=c*v+h*b+u*T,r[4]=c*m+h*M+u*P,r[7]=c*p+h*x+u*A,r[2]=f*v+d*b+g*T,r[5]=f*m+d*M+g*P,r[8]=f*p+d*x+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Lh.makeScale(e,t)),this}rotate(e){return this.premultiply(Lh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lh=new st;function Uu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ip(){let n=aa("canvas");return n.style.display="block",n}var Yf={};function qa(n){n in Yf||(Yf[n]=!0,console.warn(n))}function sp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function rp(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ap(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var $f=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zf=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xg(){let n={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?sa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gs]:{primaries:e,whitePoint:i,transfer:sa,toXYZ:$f,fromXYZ:Zf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:$f,fromXYZ:Zf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),n}var lt=xg();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $s,el=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$s===void 0&&($s=aa("canvas")),$s.width=e.width,$s.height=e.height;let s=$s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=$s}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=aa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yg=0,fr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Es(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dh(s[a].image)):r.push(Dh(s[a]))}else r=Dh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Dh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?el.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _g=0,rn=class n extends Si{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qi,s=qi,r=sn,a=Pn,o=gn,l=Yn,c=n.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Es(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cr:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cr:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Mu;rn.DEFAULT_ANISOTROPY=1;var St=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,x=(d+1)/2,T=(p+1)/2,P=(h+f)/4,A=(u+v)/4,E=(g+m)/4;return M>x&&M>T?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=P/i,r=A/i):x>T?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=P/s,r=E/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=A/r,s=E/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends Si{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth?i.depth:1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let s={width:e,height:t,depth:this.depth};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},i);let r=new rn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends tl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oa=class extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*v,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let T=Math.sqrt(M),P=Math.atan2(T,p*b);m=Math.sin(m*P)/T,o=Math.sin(o*P)/T}let x=o*b;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+v*x,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Uh.copy(this).projectOnVector(e),this.sub(Uh)}reflect(e){return this.sub(Uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uh=new k,Kf=new wi,si=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),So.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),So.copy(i.boundingBox)),So.applyMatrix4(e.matrixWorld),this.union(So)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),wo.subVectors(this.max,Xr),Zs.subVectors(e.a,Xr),Ks.subVectors(e.b,Xr),Js.subVectors(e.c,Xr),Oi.subVectors(Ks,Zs),zi.subVectors(Js,Ks),cs.subVectors(Zs,Js);let t=[0,-Oi.z,Oi.y,0,-zi.z,zi.y,0,-cs.z,cs.y,Oi.z,0,-Oi.x,zi.z,0,-zi.x,cs.z,0,-cs.x,-Oi.y,Oi.x,0,-zi.y,zi.x,0,-cs.y,cs.x,0];return!Fh(t,Zs,Ks,Js,wo)||(t=[1,0,0,0,1,0,0,0,1],!Fh(t,Zs,Ks,Js,wo))?!1:(To.crossVectors(Oi,zi),t=[To.x,To.y,To.z],Fh(t,Zs,Ks,Js,wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gi=[new k,new k,new k,new k,new k,new k,new k,new k],zn=new k,So=new si,Zs=new k,Ks=new k,Js=new k,Oi=new k,zi=new k,cs=new k,Xr=new k,wo=new k,To=new k,hs=new k;function Fh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){hs.fromArray(n,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=e.dot(hs),c=t.dot(hs),h=i.dot(hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Mg=new si,qr=new k,Nh=new k,ri=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Mg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);let t=qr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(qr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(Nh)),this.expandByPoint(qr.copy(e.center).sub(Nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new k,Bh=new k,Ao=new k,Vi=new k,kh=new k,Eo=new k,Oh=new k,vs=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Bh.copy(e).add(t).multiplyScalar(.5),Ao.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(Bh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ao),o=Vi.dot(this.direction),l=-Vi.dot(Ao),c=Vi.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bh).addScaledVector(Ao,f),d}intersectSphere(e,t){vi.subVectors(e.center,this.origin);let i=vi.dot(this.direction),s=vi.dot(vi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,i,s,r){kh.subVectors(t,e),Eo.subVectors(i,e),Oh.crossVectors(kh,Eo);let a=this.direction.dot(Oh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vi.subVectors(this.origin,e);let l=o*this.direction.dot(Eo.crossVectors(Vi,Eo));if(l<0)return null;let c=o*this.direction.dot(kh.cross(Vi));if(c<0||l+c>a)return null;let h=-o*Vi.dot(Oh);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vt=class n{constructor(e,t,i,s,r,a,o,l,c,h,u,f,d,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,f,d,g,v,m)}set(e,t,i,s,r,a,o,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),a=1/js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f+v*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bg,e,Sg)}lookAt(e,t,i){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Hi.crossVectors(i,_n),Hi.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Hi.crossVectors(i,_n)),Hi.normalize(),Co.crossVectors(_n,Hi),s[0]=Hi.x,s[4]=Co.x,s[8]=_n.x,s[1]=Hi.y,s[5]=Co.y,s[9]=_n.y,s[2]=Hi.z,s[6]=Co.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],b=i[3],M=i[7],x=i[11],T=i[15],P=s[0],A=s[4],E=s[8],y=s[12],S=s[1],R=s[5],U=s[9],O=s[13],H=s[2],G=s[6],V=s[10],ne=s[14],Z=s[3],oe=s[7],xe=s[11],q=s[15];return r[0]=a*P+o*S+l*H+c*Z,r[4]=a*A+o*R+l*G+c*oe,r[8]=a*E+o*U+l*V+c*xe,r[12]=a*y+o*O+l*ne+c*q,r[1]=h*P+u*S+f*H+d*Z,r[5]=h*A+u*R+f*G+d*oe,r[9]=h*E+u*U+f*V+d*xe,r[13]=h*y+u*O+f*ne+d*q,r[2]=g*P+v*S+m*H+p*Z,r[6]=g*A+v*R+m*G+p*oe,r[10]=g*E+v*U+m*V+p*xe,r[14]=g*y+v*O+m*ne+p*q,r[3]=b*P+M*S+x*H+T*Z,r[7]=b*A+M*R+x*G+T*oe,r[11]=b*E+M*U+x*V+T*xe,r[15]=b*y+M*O+x*ne+T*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*d-i*l*d)+v*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+t*c*u-t*o*d-r*a*u+i*a*d+r*o*h-i*c*h)+p*(-s*o*h-t*l*u+t*o*f+s*a*u-i*a*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],b=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,M=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,x=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,T=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,P=t*b+i*M+s*x+r*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/P;return e[0]=b*A,e[1]=(v*f*r-u*m*r-v*s*d+i*m*d+u*s*p-i*f*p)*A,e[2]=(o*m*r-v*l*r+v*s*c-i*m*c-o*s*p+i*l*p)*A,e[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*d-i*l*d)*A,e[4]=M*A,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*A,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*A,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*d+t*l*d)*A,e[8]=x*A,e[9]=(g*u*r-h*v*r-g*i*d+t*v*d+h*i*p-t*u*p)*A,e[10]=(a*v*r-g*o*r+g*i*c-t*v*c-a*i*p+t*o*p)*A,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*d-t*o*d)*A,e[12]=T*A,e[13]=(h*v*s-g*u*s+g*i*f-t*v*f-h*i*m+t*u*m)*A,e[14]=(g*o*s-a*v*s-g*i*l+t*v*l+a*i*m-t*o*m)*A,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*f+t*o*f)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,b=l*c,M=l*h,x=l*u,T=i.x,P=i.y,A=i.z;return s[0]=(1-(v+p))*T,s[1]=(d+x)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(d-x)*P,s[5]=(1-(f+p))*P,s[6]=(m+b)*P,s[7]=0,s[8]=(g+M)*A,s[9]=(m-b)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=js.set(s[0],s[1],s[2]).length(),a=js.set(s[4],s[5],s[6]).length(),o=js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Vn.copy(this);let c=1/r,h=1/a,u=1/o;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,t.setFromRotationMatrix(Vn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ni){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),d,g;if(o===ni)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ra)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ni){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(a-r),f=(t+e)*c,d=(i+s)*h,g,v;if(o===ni)g=(a+r)*u,v=-2*u;else if(o===ra)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},js=new k,Vn=new vt,bg=new k(0,0,0),Sg=new k(1,1,1),Hi=new k,Co=new k,_n=new k,Jf=new vt,jf=new wi,Wn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Jf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jf.setFromEuler(this),this.setFromQuaternion(jf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wg=0,Qf=new k,Qs=new wi,xi=new vt,Ro=new k,Yr=new k,Tg=new k,Ag=new wi,ed=new k(1,0,0),td=new k(0,1,0),nd=new k(0,0,1),id={type:"added"},Eg={type:"removed"},er={type:"childadded",child:null},zh={type:"childremoved",child:null},It=class n extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new Wn,i=new wi,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new st}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return Qf.copy(e).applyQuaternion(this.quaternion),this.position.add(Qf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ro.copy(e):Ro.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Yr,Ro,this.up):xi.lookAt(Ro,Yr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(xi),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),er.child=e,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Eg),zh.child=e,this.dispatchEvent(zh),zh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,Tg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Ag,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?{min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}:void 0,boundingSphere:o.boundingSphere?{radius:o.boundingSphere.radius,center:o.boundingSphere.center.toArray()}:void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};It.DEFAULT_UP=new k(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new k,yi=new k,Vh=new k,_i=new k,tr=new k,nr=new k,sd=new k,Hh=new k,Gh=new k,Wh=new k,Xh=new St,qh=new St,Yh=new St,Xi=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Hn.subVectors(s,t),yi.subVectors(i,t),Vh.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(yi),l=Hn.dot(Vh),c=yi.dot(yi),h=yi.dot(Vh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(a,_i.y),l.addScaledVector(o,_i.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Xh.setScalar(0),qh.setScalar(0),Yh.setScalar(0),Xh.fromBufferAttribute(e,t),qh.fromBufferAttribute(e,i),Yh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xh,r.x),a.addScaledVector(qh,r.y),a.addScaledVector(Yh,r.z),a}static isFrontFacing(e,t,i,s){return Hn.subVectors(i,t),yi.subVectors(e,t),Hn.cross(yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Hn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;tr.subVectors(s,i),nr.subVectors(r,i),Hh.subVectors(e,i);let l=tr.dot(Hh),c=nr.dot(Hh);if(l<=0&&c<=0)return t.copy(i);Gh.subVectors(e,s);let h=tr.dot(Gh),u=nr.dot(Gh);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(tr,a);Wh.subVectors(e,r);let d=tr.dot(Wh),g=nr.dot(Wh);if(g>=0&&d<=g)return t.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(nr,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return sd.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(sd,o);let p=1/(m+v+f);return a=v*p,o=f*p,t.copy(i).addScaledVector(tr,a).addScaledVector(nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Po={h:0,s:0,l:0};function $h(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=Du(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=$h(a,r,e+1/3),this.g=$h(a,r,e),this.b=$h(a,r,e-1/3)}return lt.toWorkingColorSpace(this,s),this}setStyle(e,t=qt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=op[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return lt.fromWorkingColorSpace(Zt.copy(this),e),Math.round(at(Zt.r*255,0,255))*65536+Math.round(at(Zt.g*255,0,255))*256+Math.round(at(Zt.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(Zt.copy(this),t);let i=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=qt){lt.fromWorkingColorSpace(Zt.copy(this),e);let t=Zt.r,i=Zt.g,s=Zt.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(Po);let i=ea(Gi.h,Po.h,t),s=ea(Gi.s,Po.s,t),r=ea(Gi.l,Po.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Ze;Ze.NAMES=op;var Cg=0,ai=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=ps,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=Jo,this.blendEquation=Gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(i.blending=this.blending),this.side!==bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ko&&(i.blendSrc=this.blendSrc),this.blendDst!==Jo&&(i.blendDst=this.blendDst),this.blendEquation!==Gn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==au&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},At=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=_u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new k,Io=new we,Rg=0,Jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ou,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=or(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=nn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=or(t,this.array)),t}setX(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=or(t,this.array)),t}setY(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=or(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=or(t,this.array)),t}setW(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array),s=nn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),i=nn(i,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ou&&(e.usage=this.usage),e}};var la=class extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ca=class extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Qe=class extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Pg=0,Rn=new vt,Zh=new It,ir=new k,Mn=new si,$r=new si,Vt=new k,mt=class n extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uu(e)?ca:la)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,i){return Rn.makeTranslation(e,t,i),this.applyMatrix4(Rn),this}scale(e,t,i){return Rn.makeScale(e,t,i),this.applyMatrix4(Rn),this}lookAt(e){return Zh.lookAt(e),Zh.updateMatrix(),this.applyMatrix4(Zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];$r.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(Mn.min,$r.min),Mn.expandByPoint(Vt),Vt.addVectors(Mn.max,$r.max),Mn.expandByPoint(Vt)):(Mn.expandByPoint($r.min),Mn.expandByPoint($r.max))}Mn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Vt.fromBufferAttribute(o,c),l&&(ir.fromBufferAttribute(e,c),Vt.add(ir)),s=Math.max(s,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new k,l[E]=new k;let c=new k,h=new k,u=new k,f=new we,d=new we,g=new we,v=new k,m=new k;function p(E,y,S){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),o[E].add(v),o[y].add(v),o[S].add(v),l[E].add(m),l[y].add(m),l[S].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let E=0,y=b.length;E<y;++E){let S=b[E],R=S.start,U=S.count;for(let O=R,H=R+U;O<H;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new k,x=new k,T=new k,P=new k;function A(E){T.fromBufferAttribute(s,E),P.copy(T);let y=o[E];M.copy(y),M.sub(T.multiplyScalar(T.dot(y))).normalize(),x.crossVectors(P,y);let R=x.dot(l[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,R)}for(let E=0,y=b.length;E<y;++E){let S=b[E],R=S.start,U=S.count;for(let O=R,H=R+U;O<H;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Jt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rd=new vt,us=new vs,Lo=new ri,ad=new k,Do=new k,Uo=new k,Fo=new k,Kh=new k,No=new k,od=new k,Bo=new k,Et=class extends It{constructor(e=new mt,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){No.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Kh.fromBufferAttribute(u,e),a?No.addScaledVector(Kh,h):No.addScaledVector(Kh.sub(t),h))}t.add(No)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(r),us.copy(e.ray).recast(e.near),!(Lo.containsPoint(us.origin)===!1&&(us.intersectSphere(Lo,ad)===null||us.origin.distanceToSquared(ad)>(e.far-e.near)**2))&&(rd.copy(r).invert(),us.copy(e.ray).applyMatrix4(rd),!(i.boundingBox!==null&&us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,T=M;x<T;x+=3){let P=o.getX(x),A=o.getX(x+1),E=o.getX(x+2);s=ko(this,p,e,i,c,h,u,P,A,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let b=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);s=ko(this,a,e,i,c,h,u,b,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,T=M;x<T;x+=3){let P=x,A=x+1,E=x+2;s=ko(this,p,e,i,c,h,u,P,A,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let b=m,M=m+1,x=m+2;s=ko(this,a,e,i,c,h,u,b,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ig(n,e,t,i,s,r,a,o){let l;if(e.side===on?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===bi,o),l===null)return null;Bo.copy(o),Bo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Bo);return c<t.near||c>t.far?null:{distance:c,point:Bo.clone(),object:n}}function ko(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Do),n.getVertexPosition(l,Uo),n.getVertexPosition(c,Fo);let h=Ig(n,e,t,i,Do,Uo,Fo,od);if(h){let u=new k;Xi.getBarycoord(od,Do,Uo,Fo,u),s&&(h.uv=Xi.getInterpolatedAttribute(s,o,l,c,u,new we)),r&&(h.uv1=Xi.getInterpolatedAttribute(r,o,l,c,u,new we)),a&&(h.normal=Xi.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new k,materialIndex:0};Xi.getNormal(Do,Uo,Fo,f.normal),h.face=f,h.barycoord=u}return h}var oi=class n extends mt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2));function g(v,m,p,b,M,x,T,P,A,E,y){let S=x/A,R=T/E,U=x/2,O=T/2,H=P/2,G=A+1,V=E+1,ne=0,Z=0,oe=new k;for(let xe=0;xe<V;xe++){let q=xe*R-O;for(let te=0;te<G;te++){let ge=te*S-U;oe[v]=ge*b,oe[m]=q*M,oe[p]=H,c.push(oe.x,oe.y,oe.z),oe[v]=0,oe[m]=0,oe[p]=P>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(te/A),u.push(1-xe/E),ne+=1}}for(let xe=0;xe<E;xe++)for(let q=0;q<A;q++){let te=f+q+G*xe,ge=f+q+G*(xe+1),W=f+(q+1)+G*(xe+1),ie=f+(q+1)+G*xe;l.push(te,ge,ie),l.push(ge,W,ie),Z+=6}o.addGroup(d,Z,y),d+=Z,f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Cs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function jt(n){let e={};for(let t=0;t<n.length;t++){let i=Cs(n[t]);for(let s in i)e[s]=i[s]}return e}function Lg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Fu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Ci={clone:Cs,merge:jt},Dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ht=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dg,this.fragmentShader=Ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=Lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ha=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new k,ld=new we,cd=new we,Kt=class extends ha{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,ld,cd),t.subVectors(cd,ld)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sr=-90,rr=1,il=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(sr,rr,e,t);s.layers=this.layers,this.add(s);let r=new Kt(sr,rr,e,t);r.layers=this.layers,this.add(r);let a=new Kt(sr,rr,e,t);a.layers=this.layers,this.add(a);let o=new Kt(sr,rr,e,t);o.layers=this.layers,this.add(o);let l=new Kt(sr,rr,e,t);l.layers=this.layers,this.add(l);let c=new Kt(sr,rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ua=class extends rn{constructor(e=[],t=Ts,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sl=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ua(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new ht({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:Xn});r.uniforms.tEquirect.value=t;let a=new Et(s,r),o=t.minFilter;return t.minFilter===Pn&&(t.minFilter=sn),new il(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},_t=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fg={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new _t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var xs=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var mr=class extends rn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=pn,h=pn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fa=class extends Jt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ar=new vt,hd=new vt,Oo=[],ud=new si,Ng=new vt,Zr=new Et,Kr=new ri,ys=class extends Et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ng)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ar),ud.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union(ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ar),Kr.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(i),e.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),hd.multiplyMatrices(i,ar),Zr.matrixWorld=hd,Zr.raycast(e,Oo);for(let a=0,o=Oo.length;a<o;a++){let l=Oo[a];l.instanceId=r,l.object=this,t.push(l)}Oo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new mr(new Float32Array(s*this.count),s,this.count,$l,$n));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Jh=new k,Bg=new k,kg=new st,ti=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Jh.subVectors(i,t).cross(Bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Jh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||kg.getNormalMatrix(e),s=this.coplanarPoint(Jh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new ri,zo=new k,gr=class{constructor(e=new ti,t=new ti,i=new ti,s=new ti,r=new ti,a=new ti){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ni){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],b=s[13],M=s[14],x=s[15];if(i[0].setComponents(l-r,f-c,m-d,x-p).normalize(),i[1].setComponents(l+r,f+c,m+d,x+p).normalize(),i[2].setComponents(l+a,f+h,m+g,x+b).normalize(),i[3].setComponents(l-a,f-h,m-g,x-b).normalize(),i[4].setComponents(l-o,f-u,m-v,x-M).normalize(),t===ni)i[5].setComponents(l+o,f+u,m+v,x+M).normalize();else if(t===ra)i[5].setComponents(o,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(zo.x=s.normal.x>0?e.max.x:e.min.x,zo.y=s.normal.y>0?e.max.y:e.min.y,zo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Yi=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rl=new k,al=new k,fd=new vt,Jr=new vs,Vo=new ri,jh=new k,dd=new k,vr=class extends It{constructor(e=new mt,t=new Yi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)rl.fromBufferAttribute(t,s-1),al.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=rl.distanceTo(al);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,e.ray.intersectsSphere(Vo)===!1)return;fd.copy(s).invert(),Jr.copy(e.ray).applyMatrix4(fd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let p=h.getX(v),b=h.getX(v+1),M=Ho(this,e,Jr,l,p,b,v);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(d),p=Ho(this,e,Jr,l,v,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){let p=Ho(this,e,Jr,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Ho(this,e,Jr,l,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ho(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(rl.fromBufferAttribute(o,s),al.fromBufferAttribute(o,r),t.distanceSqToSegment(rl,al,jh,dd)>i)return;jh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(jh);if(!(c<e.near||c>e.far))return{distance:c,point:dd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var pd=new k,md=new k,da=class extends vr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)pd.fromBufferAttribute(t,s),md.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+pd.distanceTo(md);e.setAttribute("lineDistance",new Qe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ol=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gd=new vt,lu=new vs,Go=new ri,Wo=new k,pa=class extends It{constructor(e=new mt,t=new ol){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(s),Go.radius+=r,e.ray.intersectsSphere(Go)===!1)return;gd.copy(s).invert(),lu.copy(e.ray).applyMatrix4(gd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){let m=c.getX(g);Wo.fromBufferAttribute(u,m),vd(Wo,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)Wo.fromBufferAttribute(u,g),vd(Wo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vd(n,e,t,i,s,r,a){let o=lu.distanceSqToPoint(n);if(o<t){let l=new k;lu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ti=class extends rn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ma=class extends rn{constructor(e,t,i=Ji,s,r,a,o=pn,l=pn,c,h=hr){if(h!==hr&&h!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Ai=class n extends mt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=i/2,p=0;b(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(d,2));function b(){let x=new k,T=new k,P=0,A=(t-e)/i;for(let E=0;E<=r;E++){let y=[],S=E/r,R=S*(t-e)+e;for(let U=0;U<=s;U++){let O=U/s,H=O*l+o,G=Math.sin(H),V=Math.cos(H);T.x=R*G,T.y=-S*i+m,T.z=R*V,u.push(T.x,T.y,T.z),x.set(G,A,V).normalize(),f.push(x.x,x.y,x.z),d.push(O,1-S),y.push(g++)}v.push(y)}for(let E=0;E<s;E++)for(let y=0;y<r;y++){let S=v[y][E],R=v[y+1][E],U=v[y+1][E+1],O=v[y][E+1];(e>0||y!==0)&&(h.push(S,R,O),P+=3),(t>0||y!==r-1)&&(h.push(R,U,O),P+=3)}c.addGroup(p,P,0),p+=P}function M(x){let T=g,P=new we,A=new k,E=0,y=x===!0?e:t,S=x===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let R=g;for(let U=0;U<=s;U++){let H=U/s*l+o,G=Math.cos(H),V=Math.sin(H);A.x=y*V,A.y=m*S,A.z=y*G,u.push(A.x,A.y,A.z),f.push(0,S,0),P.x=G*.5+.5,P.y=V*.5*S+.5,d.push(P.x,P.y),g++}for(let U=0;U<s;U++){let O=T+U,H=R+U;x===!0?h.push(H,H+1,O):h.push(H+1,H,O),E+=3}c.addGroup(p,E,x===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ga=class n extends Ai{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},va=class n extends mt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new k,x=new k,T=new k;for(let P=0;P<t.length;P+=3)d(t[P+0],M),d(t[P+1],x),d(t[P+2],T),l(M,x,T,b)}function l(b,M,x,T){let P=T+1,A=[];for(let E=0;E<=P;E++){A[E]=[];let y=b.clone().lerp(x,E/P),S=M.clone().lerp(x,E/P),R=P-E;for(let U=0;U<=R;U++)U===0&&E===P?A[E][U]=y:A[E][U]=y.clone().lerp(S,U/R)}for(let E=0;E<P;E++)for(let y=0;y<2*(P-E)-1;y++){let S=Math.floor(y/2);y%2===0?(f(A[E][S+1]),f(A[E+1][S]),f(A[E][S])):(f(A[E][S+1]),f(A[E+1][S+1]),f(A[E+1][S]))}}function c(b){let M=new k;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(b),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function h(){let b=new k;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let x=m(b)/2/Math.PI+.5,T=p(b)/Math.PI+.5;a.push(x,1-T)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){let M=a[b+0],x=a[b+2],T=a[b+4],P=Math.max(M,x,T),A=Math.min(M,x,T);P>.9&&A<.1&&(M<.2&&(a[b+0]+=1),x<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,M){let x=b*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function g(){let b=new k,M=new k,x=new k,T=new k,P=new we,A=new we,E=new we;for(let y=0,S=0;y<r.length;y+=9,S+=6){b.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),P.set(a[S+0],a[S+1]),A.set(a[S+2],a[S+3]),E.set(a[S+4],a[S+5]),T.copy(b).add(M).add(x).divideScalar(3);let R=m(T);v(P,S+0,b,R),v(A,S+2,M,R),v(E,S+4,x,R)}}function v(b,M,x,T){T<0&&b.x===1&&(a[M]=b.x-1),x.x===0&&x.z===0&&(a[M]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new we:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new k,s=[],r=[],a=[],o=new k,l=new vt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(at(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(at(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xr=class extends bn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new we){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ll=class extends xr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Xo=new k,Qh=new Nu,eu=new Nu,tu=new Nu,yr=class extends bn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new k){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Xo.subVectors(s[0],s[1]).add(s[0]),c=Xo);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Qh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),eu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),tu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Qh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),eu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),tu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Qh.calc(l),eu.calc(l),tu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Og(n,e){let t=1-n;return t*t*e}function zg(n,e){return 2*(1-n)*n*e}function Vg(n,e){return n*n*e}function ta(n,e,t,i){return Og(n,e)+zg(n,t)+Vg(n,i)}function Hg(n,e){let t=1-n;return t*t*t*e}function Gg(n,e){let t=1-n;return 3*t*t*n*e}function Wg(n,e){return 3*(1-n)*n*n*e}function Xg(n,e){return n*n*n*e}function na(n,e,t,i,s){return Hg(n,e)+Gg(n,t)+Wg(n,i)+Xg(n,s)}var xa=class extends bn{constructor(e=new we,t=new we,i=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new we){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(na(e,s.x,r.x,a.x,o.x),na(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends bn{constructor(e=new k,t=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(na(e,s.x,r.x,a.x,o.x),na(e,s.y,r.y,a.y,o.y),na(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends bn{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends bn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends bn{constructor(e=new we,t=new we,i=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new we){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ta(e,s.x,r.x,a.x),ta(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends bn{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ta(e,s.x,r.x,a.x),ta(e,s.y,r.y,a.y),ta(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(xd(o,l.x,c.x,h.x,u.x),xd(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},ul=Object.freeze({__proto__:null,ArcCurve:ll,CatmullRomCurve3:yr,CubicBezierCurve:xa,CubicBezierCurve3:cl,EllipseCurve:xr,LineCurve:ya,LineCurve3:hl,QuadraticBezierCurve:_a,QuadraticBezierCurve3:Ma,SplineCurve:ba}),fl=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ul[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ul[s.type]().fromJSON(s))}return this}},Sa=class extends fl{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ya(this.currentPoint.clone(),new we(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new _a(this.currentPoint.clone(),new we(e,t),new we(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new xa(this.currentPoint.clone(),new we(e,t),new we(i,s),new we(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ba(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new xr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ei=class extends Sa{constructor(e){super(e),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Sa().fromJSON(s))}return this}};function qg(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=lp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Jg(n,e,r,t)),n.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=n[f],g=n[f+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return wa(r,a,t,o,l,c,0),a}function lp(n,e,t,i,s){let r;if(s===lv(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=yd(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=yd(a/i|0,n[a],n[a+1],r);return r&&_r(r,r.next)&&(Aa(r),r=r.next),r}function _s(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(_r(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Aa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function wa(n,e,t,i,s,r,a){if(!n)return;!a&&r&&nv(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?$g(n,i,s,r):Yg(n)){e.push(l.i,n.i,c.i),Aa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Zg(_s(n),e),wa(n,e,t,i,s,r,2)):a===2&&Kg(n,e,t,i,s,r):wa(_s(n),e,t,i,s,r,1);break}}}function Yg(n){let e=n.prev,t=n,i=n.next;if(Tt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&jr(s,o,r,l,a,c,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $g(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Tt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(h,u,f),v=Math.max(o,l,c),m=Math.max(h,u,f),p=cu(d,g,e,t,i),b=cu(v,m,e,t,i),M=n.prevZ,x=n.nextZ;for(;M&&M.z>=p&&x&&x.z<=b;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&jr(o,h,l,u,c,f,M.x,M.y)&&Tt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&jr(o,h,l,u,c,f,x.x,x.y)&&Tt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&jr(o,h,l,u,c,f,M.x,M.y)&&Tt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=b;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&jr(o,h,l,u,c,f,x.x,x.y)&&Tt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Zg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!_r(i,s)&&hp(i,t,t.next,s)&&Ta(i,s)&&Ta(s,i)&&(e.push(i.i,t.i,s.i),Aa(t),Aa(t.next),t=n=s),t=t.next}while(t!==n);return _s(t)}function Kg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&rv(a,o)){let l=up(a,o);a=_s(a,a.next),l=_s(l,l.next),wa(a,e,t,i,s,r,0),wa(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Jg(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=lp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(sv(c))}s.sort(jg);for(let r=0;r<s.length;r++)t=Qg(s[r],t);return t}function jg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Qg(n,e){let t=ev(n,e);if(!t)return e;let i=up(t,n);return _s(i,i.next),_s(t,t.next)}function ev(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(_r(n,t))return t;do{if(_r(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&cp(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Ta(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&tv(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function tv(n,e){return Tt(n.prev,n,e.prev)<0&&Tt(e.next,n,n.next)<0}function nv(n,e,t,i){let s=n;do s.z===0&&(s.z=cu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,iv(s)}function iv(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function cu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function sv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function cp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function jr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&cp(n,e,t,i,s,r,a,o)}function rv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!av(n,e)&&(Ta(n,e)&&Ta(e,n)&&ov(n,e)&&(Tt(n.prev,n,e.prev)||Tt(n,e.prev,e))||_r(n,e)&&Tt(n.prev,n,n.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function _r(n,e){return n.x===e.x&&n.y===e.y}function hp(n,e,t,i){let s=Yo(Tt(n,e,t)),r=Yo(Tt(n,e,i)),a=Yo(Tt(t,i,n)),o=Yo(Tt(t,i,e));return!!(s!==r&&a!==o||s===0&&qo(n,t,e)||r===0&&qo(n,i,e)||a===0&&qo(t,n,i)||o===0&&qo(t,e,i))}function qo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Yo(n){return n>0?1:n<0?-1:0}function av(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&hp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ta(n,e){return Tt(n.prev,n,n.next)<0?Tt(n,e,n.next)>=0&&Tt(n,n.prev,e)>=0:Tt(n,e,n.prev)<0||Tt(n,n.next,e)<0}function ov(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function up(n,e){let t=hu(n.i,n.x,n.y),i=hu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function yd(n,e,t,i){let s=hu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Aa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function hu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lv(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var uu=class{static triangulate(e,t,i=2){return qg(e,t,i)}},ii=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];_d(e),Md(i,e);let a=e.length;t.forEach(_d);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Md(i,t[l]);let o=uu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _d(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Md(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ms=class n extends mt{constructor(e=new Ei([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:cv,M,x=!1,T,P,A,E;p&&(M=p.getSpacedPoints(h),x=!0,f=!1,T=p.computeFrenetFrames(h,!1),P=new k,A=new k,E=new k),f||(m=0,d=0,g=0,v=0);let y=o.extractPoints(c),S=y.shape,R=y.holes;if(!ii.isClockWise(S)){S=S.reverse();for(let I=0,Le=R.length;I<Le;I++){let _e=R[I];ii.isClockWise(_e)&&(R[I]=_e.reverse())}}function O(I){let _e=10000000000000001e-36,Te=I[0];for(let le=1;le<=I.length;le++){let Ge=le%I.length,Me=I[Ge],w=Me.x-Te.x,_=Me.y-Te.y,D=w*w+_*_,L=Math.max(Math.abs(Me.x),Math.abs(Me.y),Math.abs(Te.x),Math.abs(Te.y)),B=_e*L*L;if(D<=B){I.splice(Ge,1),le--;continue}Te=Me}}O(S),R.forEach(O);let H=R.length,G=S;for(let I=0;I<H;I++){let Le=R[I];S=S.concat(Le)}function V(I,Le,_e){return Le||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(Le,_e)}let ne=S.length;function Z(I,Le,_e){let Te,le,Ge,Me=I.x-Le.x,w=I.y-Le.y,_=_e.x-I.x,D=_e.y-I.y,L=Me*Me+w*w,B=Me*D-w*_;if(Math.abs(B)>Number.EPSILON){let N=Math.sqrt(L),ee=Math.sqrt(_*_+D*D),ae=Le.x-w/N,ce=Le.y+Me/N,ue=_e.x-D/ee,J=_e.y+_/ee,Ce=((ue-ae)*D-(J-ce)*_)/(Me*D-w*_);Te=ae+Me*Ce-I.x,le=ce+w*Ce-I.y;let me=Te*Te+le*le;if(me<=2)return new we(Te,le);Ge=Math.sqrt(me/2)}else{let N=!1;Me>Number.EPSILON?_>Number.EPSILON&&(N=!0):Me<-Number.EPSILON?_<-Number.EPSILON&&(N=!0):Math.sign(w)===Math.sign(D)&&(N=!0),N?(Te=-w,le=Me,Ge=Math.sqrt(L)):(Te=Me,le=w,Ge=Math.sqrt(L/2))}return new we(Te/Ge,le/Ge)}let oe=[];for(let I=0,Le=G.length,_e=Le-1,Te=I+1;I<Le;I++,_e++,Te++)_e===Le&&(_e=0),Te===Le&&(Te=0),oe[I]=Z(G[I],G[_e],G[Te]);let xe=[],q,te=oe.concat();for(let I=0,Le=H;I<Le;I++){let _e=R[I];q=[];for(let Te=0,le=_e.length,Ge=le-1,Me=Te+1;Te<le;Te++,Ge++,Me++)Ge===le&&(Ge=0),Me===le&&(Me=0),q[Te]=Z(_e[Te],_e[Ge],_e[Me]);xe.push(q),te=te.concat(q)}let ge;if(m===0)ge=ii.triangulateShape(G,R);else{let I=[],Le=[];for(let _e=0;_e<m;_e++){let Te=_e/m,le=d*Math.cos(Te*Math.PI/2),Ge=g*Math.sin(Te*Math.PI/2)+v;for(let Me=0,w=G.length;Me<w;Me++){let _=V(G[Me],oe[Me],Ge);Xe(_.x,_.y,-le),Te===0&&I.push(_)}for(let Me=0,w=H;Me<w;Me++){let _=R[Me];q=xe[Me];let D=[];for(let L=0,B=_.length;L<B;L++){let N=V(_[L],q[L],Ge);Xe(N.x,N.y,-le),Te===0&&D.push(N)}Te===0&&Le.push(D)}}ge=ii.triangulateShape(I,Le)}let W=ge.length,ie=g+v;for(let I=0;I<ne;I++){let Le=f?V(S[I],te[I],ie):S[I];x?(A.copy(T.normals[0]).multiplyScalar(Le.x),P.copy(T.binormals[0]).multiplyScalar(Le.y),E.copy(M[0]).add(A).add(P),Xe(E.x,E.y,E.z)):Xe(Le.x,Le.y,0)}for(let I=1;I<=h;I++)for(let Le=0;Le<ne;Le++){let _e=f?V(S[Le],te[Le],ie):S[Le];x?(A.copy(T.normals[I]).multiplyScalar(_e.x),P.copy(T.binormals[I]).multiplyScalar(_e.y),E.copy(M[I]).add(A).add(P),Xe(E.x,E.y,E.z)):Xe(_e.x,_e.y,u/h*I)}for(let I=m-1;I>=0;I--){let Le=I/m,_e=d*Math.cos(Le*Math.PI/2),Te=g*Math.sin(Le*Math.PI/2)+v;for(let le=0,Ge=G.length;le<Ge;le++){let Me=V(G[le],oe[le],Te);Xe(Me.x,Me.y,u+_e)}for(let le=0,Ge=R.length;le<Ge;le++){let Me=R[le];q=xe[le];for(let w=0,_=Me.length;w<_;w++){let D=V(Me[w],q[w],Te);x?Xe(D.x,D.y+M[h-1].y,M[h-1].x+_e):Xe(D.x,D.y,u+_e)}}}pe(),he();function pe(){let I=s.length/3;if(f){let Le=0,_e=ne*Le;for(let Te=0;Te<W;Te++){let le=ge[Te];He(le[2]+_e,le[1]+_e,le[0]+_e)}Le=h+m*2,_e=ne*Le;for(let Te=0;Te<W;Te++){let le=ge[Te];He(le[0]+_e,le[1]+_e,le[2]+_e)}}else{for(let Le=0;Le<W;Le++){let _e=ge[Le];He(_e[2],_e[1],_e[0])}for(let Le=0;Le<W;Le++){let _e=ge[Le];He(_e[0]+ne*h,_e[1]+ne*h,_e[2]+ne*h)}}i.addGroup(I,s.length/3-I,0)}function he(){let I=s.length/3,Le=0;Ne(G,Le),Le+=G.length;for(let _e=0,Te=R.length;_e<Te;_e++){let le=R[_e];Ne(le,Le),Le+=le.length}i.addGroup(I,s.length/3-I,1)}function Ne(I,Le){let _e=I.length;for(;--_e>=0;){let Te=_e,le=_e-1;le<0&&(le=I.length-1);for(let Ge=0,Me=h+m*2;Ge<Me;Ge++){let w=ne*Ge,_=ne*(Ge+1),D=Le+Te+w,L=Le+le+w,B=Le+le+_,N=Le+Te+_;tt(D,L,B,N)}}}function Xe(I,Le,_e){l.push(I),l.push(Le),l.push(_e)}function He(I,Le,_e){je(I),je(Le),je(_e);let Te=s.length/3,le=b.generateTopUV(i,s,Te-3,Te-2,Te-1);qe(le[0]),qe(le[1]),qe(le[2])}function tt(I,Le,_e,Te){je(I),je(Le),je(Te),je(Le),je(_e),je(Te);let le=s.length/3,Ge=b.generateSideWallUV(i,s,le-6,le-3,le-2,le-1);qe(Ge[0]),qe(Ge[1]),qe(Ge[3]),qe(Ge[1]),qe(Ge[2]),qe(Ge[3])}function je(I){s.push(l[I*3+0]),s.push(l[I*3+1]),s.push(l[I*3+2])}function qe(I){r.push(I.x),r.push(I.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return hv(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ul[s.type]().fromJSON(s)),new n(i,e.options)}},cv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new we(r,a),new we(o,l),new we(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new we(a,1-l),new we(c,1-u),new we(f,1-g),new we(v,1-p)]:[new we(o,1-l),new we(h,1-u),new we(d,1-g),new we(m,1-p)]}};function hv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ea=class n extends va{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ut=class n extends mt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let b=p*f-a;for(let M=0;M<c;M++){let x=M*u-r;g.push(x,-b,0),v.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let M=b+c*p,x=b+c*(p+1),T=b+1+c*(p+1),P=b+1+c*p;d.push(M,x,P),d.push(x,T,P)}this.setIndex(d),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ca=class n extends mt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new k,g=new we;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let p=r+m/i*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){let m=v*(i+1);for(let p=0;p<i;p++){let b=p+m,M=b,x=b+i+1,T=b+i+2,P=b+1;o.push(M,x,P),o.push(x,T,P)}}this.setIndex(o),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ra=class n extends mt{constructor(e=new Ei([new we(0,.5),new we(-.5,-.5),new we(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(r,3)),this.setAttribute("uv",new Qe(a,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;ii.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];ii.isClockWise(b)===!0&&(g[m]=b.reverse())}let v=ii.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];d=d.concat(b)}for(let m=0,p=d.length;m<p;m++){let b=d[m];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,p=v.length;m<p;m++){let b=v[m],M=b[0]+u,x=b[1]+u,T=b[2]+u;i.push(M,x,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return uv(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function uv(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Pa=class n extends va{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ia=class n extends mt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new k,u=new k,f=new k;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let v=g/s*r,m=d/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;a.push(v,m,b),a.push(m,p,b)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var La=class n extends mt{constructor(e=new Ma(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new we,h=new k,u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(d,2));function v(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),b(),p()}function m(M){h=e.getPointAt(M/t,h);let x=a.normals[M],T=a.binormals[M];for(let P=0;P<=s;P++){let A=P/s*Math.PI*2,E=Math.sin(A),y=-Math.cos(A);l.x=y*x.x+E*T.x,l.y=y*x.y+E*T.y,l.z=y*x.z+E*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=t;M++)for(let x=1;x<=s;x++){let T=(s+1)*(M-1)+(x-1),P=(s+1)*M+(x-1),A=(s+1)*M+x,E=(s+1)*(M-1)+x;g.push(T,P,E),g.push(P,A,E)}}function b(){for(let M=0;M<=t;M++)for(let x=0;x<=s;x++)c.x=M/t,c.y=x/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new ul[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Da=class extends ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},an=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ru,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$i=class extends an{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var dl=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pl=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $o(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function fv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var bs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ml=class extends bs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:iu,endingEnd:iu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case su:r=e,o=2*t-i;break;case ru:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case su:a=e,l=2*i-t;break;case ru:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,b=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*v+.5*g,x=d*m-d*v;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+b*a[c+T]+M*a[l+T]+x*a[u+T];return r}},gl=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},vl=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$o(t,this.TimeBufferType),this.values=$o(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:$o(e.times,Array),values:$o(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ml(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ia:t=this.InterpolantFactoryMethodDiscrete;break;case Qo:t=this.InterpolantFactoryMethodLinear;break;case Zo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Zo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&fv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Zo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Qo;var Zi=class extends Sn{constructor(e,t,i){super(e,t,i)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=ia;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};xl.prototype.ValueTypeName="color";var yl=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};yl.prototype.ValueTypeName="number";var _l=class extends bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)wi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ua=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Sn{constructor(e,t,i){super(e,t,i)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=ia;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};Ml.prototype.ValueTypeName="vector";var bl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},fp=new bl,Sl=class{constructor(e){this.manager=e!==void 0?e:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Na=class extends Fa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},nu=new vt,bd=new k,Sd=new k,fu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(bd),Sd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sd),t.updateMatrixWorld(),nu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ss=class extends ha{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},du=class extends fu{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends Fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new du}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var wl=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ba=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=wd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=wd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function wd(){return performance.now()}var Bu="\\[\\]\\.:\\/",dv=new RegExp("["+Bu+"]","g"),ku="[^"+Bu+"]",pv="[^"+Bu.replace("\\.","")+"]",mv=/((?:WC+[\/:])*)/.source.replace("WC",ku),gv=/(WCOD+)?/.source.replace("WCOD",pv),vv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),xv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),yv=new RegExp("^"+mv+gv+vv+xv+"$"),_v=["material","materials","bones","map"],pu=class{constructor(e,t,i){let s=i||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dv,"")}static parseTrackName(e){let t=yv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_v.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=pu;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mM=new Float32Array(1);var Td=new vt,ka=class{constructor(e,t,i=0,s=1/0){this.ray=new vs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Td.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Td),this}intersectObject(e,t=!0,i=[]){return mu(e,this,i,t),i.sort(Ad),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)mu(e[s],this,i,t);return i.sort(Ad),i}};function Ad(n,e){return n.distance-e.distance}function mu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)mu(r[a],e,t,!0)}}function Ou(n,e,t,i){let s=Mv(i);switch(t){case Tu:return n*e;case $l:return n*e/s.components*s.byteLength;case Zl:return n*e/s.components*s.byteLength;case Eu:return n*e*2/s.components*s.byteLength;case Kl:return n*e*2/s.components*s.byteLength;case Au:return n*e*3/s.components*s.byteLength;case gn:return n*e*4/s.components*s.byteLength;case Jl:return n*e*4/s.components*s.byteLength;case Va:case Ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ql:case tc:return Math.max(n,16)*Math.max(e,8)/4;case jl:case ec:return Math.max(n,8)*Math.max(e,8)/2;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case uc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case fc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case mc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xa:case yc:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Cu:case Mc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case bc:case Sc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mv(n){switch(n){case Yn:case bu:return{byteLength:1,components:1};case br:case Su:case mn:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case Ji:case Xl:case $n:return{byteLength:4,components:1};case wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"176"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="176");function Np(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Sv(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var wv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tv=`#ifdef USE_ALPHAHASH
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
#endif`,Av=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pv=`#ifdef USE_AOMAP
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
#endif`,Iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lv=`#ifdef USE_BATCHING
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
#endif`,Dv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bv=`#ifdef USE_IRIDESCENCE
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
#endif`,kv=`#ifdef USE_BUMPMAP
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
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yv=`#define PI 3.141592653589793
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
} // validated`,$v=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zv=`vec3 transformedNormal = objectNormal;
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
#endif`,Kv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e1="gl_FragColor = linearToOutputTexel( gl_FragColor );",t1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,o1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u1=`#ifdef USE_GRADIENTMAP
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
}`,f1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m1=`uniform bool receiveShadow;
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
#endif`,g1=`#ifdef USE_ENVMAP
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
#endif`,v1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M1=`PhysicalMaterial material;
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
#endif`,b1=`struct PhysicalMaterial {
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
}`,S1=`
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
#endif`,w1=`#if defined( RE_IndirectDiffuse )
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
#endif`,T1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D1=`#if defined( USE_POINTS_UV )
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
#endif`,U1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,k1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`#ifdef USE_MORPHTARGETS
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
#endif`,z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q1=`#ifdef USE_NORMALMAP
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
#endif`,Y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lx=`float getShadowMask() {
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
}`,cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wx=`uniform sampler2D t2D;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Px=`#if DEPTH_PACKING == 3200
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
}`,Ix=`#define DISTANCE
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
}`,Lx=`#define DISTANCE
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ux=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`uniform float scale;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,kx=`uniform vec3 diffuse;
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
}`,Ox=`#define LAMBERT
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
}`,zx=`#define LAMBERT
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
}`,Vx=`#define MATCAP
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
}`,Hx=`#define MATCAP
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
}`,Gx=`#define NORMAL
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
}`,Wx=`#define NORMAL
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
}`,Xx=`#define PHONG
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
}`,qx=`#define PHONG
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
}`,Yx=`#define STANDARD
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
}`,$x=`#define STANDARD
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
}`,Zx=`#define TOON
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
}`,Kx=`#define TOON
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
}`,Jx=`uniform float size;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,ey=`uniform vec3 color;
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
}`,ty=`uniform float rotation;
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
}`,ny=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:wv,alphahash_pars_fragment:Tv,alphamap_fragment:Av,alphamap_pars_fragment:Ev,alphatest_fragment:Cv,alphatest_pars_fragment:Rv,aomap_fragment:Pv,aomap_pars_fragment:Iv,batching_pars_vertex:Lv,batching_vertex:Dv,begin_vertex:Uv,beginnormal_vertex:Fv,bsdfs:Nv,iridescence_fragment:Bv,bumpmap_pars_fragment:kv,clipping_planes_fragment:Ov,clipping_planes_pars_fragment:zv,clipping_planes_pars_vertex:Vv,clipping_planes_vertex:Hv,color_fragment:Gv,color_pars_fragment:Wv,color_pars_vertex:Xv,color_vertex:qv,common:Yv,cube_uv_reflection_fragment:$v,defaultnormal_vertex:Zv,displacementmap_pars_vertex:Kv,displacementmap_vertex:Jv,emissivemap_fragment:jv,emissivemap_pars_fragment:Qv,colorspace_fragment:e1,colorspace_pars_fragment:t1,envmap_fragment:n1,envmap_common_pars_fragment:i1,envmap_pars_fragment:s1,envmap_pars_vertex:r1,envmap_physical_pars_fragment:g1,envmap_vertex:a1,fog_vertex:o1,fog_pars_vertex:l1,fog_fragment:c1,fog_pars_fragment:h1,gradientmap_pars_fragment:u1,lightmap_pars_fragment:f1,lights_lambert_fragment:d1,lights_lambert_pars_fragment:p1,lights_pars_begin:m1,lights_toon_fragment:v1,lights_toon_pars_fragment:x1,lights_phong_fragment:y1,lights_phong_pars_fragment:_1,lights_physical_fragment:M1,lights_physical_pars_fragment:b1,lights_fragment_begin:S1,lights_fragment_maps:w1,lights_fragment_end:T1,logdepthbuf_fragment:A1,logdepthbuf_pars_fragment:E1,logdepthbuf_pars_vertex:C1,logdepthbuf_vertex:R1,map_fragment:P1,map_pars_fragment:I1,map_particle_fragment:L1,map_particle_pars_fragment:D1,metalnessmap_fragment:U1,metalnessmap_pars_fragment:F1,morphinstance_vertex:N1,morphcolor_vertex:B1,morphnormal_vertex:k1,morphtarget_pars_vertex:O1,morphtarget_vertex:z1,normal_fragment_begin:V1,normal_fragment_maps:H1,normal_pars_fragment:G1,normal_pars_vertex:W1,normal_vertex:X1,normalmap_pars_fragment:q1,clearcoat_normal_fragment_begin:Y1,clearcoat_normal_fragment_maps:$1,clearcoat_pars_fragment:Z1,iridescence_pars_fragment:K1,opaque_fragment:J1,packing:j1,premultiplied_alpha_fragment:Q1,project_vertex:ex,dithering_fragment:tx,dithering_pars_fragment:nx,roughnessmap_fragment:ix,roughnessmap_pars_fragment:sx,shadowmap_pars_fragment:rx,shadowmap_pars_vertex:ax,shadowmap_vertex:ox,shadowmask_pars_fragment:lx,skinbase_vertex:cx,skinning_pars_vertex:hx,skinning_vertex:ux,skinnormal_vertex:fx,specularmap_fragment:dx,specularmap_pars_fragment:px,tonemapping_fragment:mx,tonemapping_pars_fragment:gx,transmission_fragment:vx,transmission_pars_fragment:xx,uv_pars_fragment:yx,uv_pars_vertex:_x,uv_vertex:Mx,worldpos_vertex:bx,background_vert:Sx,background_frag:wx,backgroundCube_vert:Tx,backgroundCube_frag:Ax,cube_vert:Ex,cube_frag:Cx,depth_vert:Rx,depth_frag:Px,distanceRGBA_vert:Ix,distanceRGBA_frag:Lx,equirect_vert:Dx,equirect_frag:Ux,linedashed_vert:Fx,linedashed_frag:Nx,meshbasic_vert:Bx,meshbasic_frag:kx,meshlambert_vert:Ox,meshlambert_frag:zx,meshmatcap_vert:Vx,meshmatcap_frag:Hx,meshnormal_vert:Gx,meshnormal_frag:Wx,meshphong_vert:Xx,meshphong_frag:qx,meshphysical_vert:Yx,meshphysical_frag:$x,meshtoon_vert:Zx,meshtoon_frag:Kx,points_vert:Jx,points_frag:jx,shadow_vert:Qx,shadow_frag:ey,sprite_vert:ty,sprite_frag:ny},Oe={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},hi={basic:{uniforms:jt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:jt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:jt([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:jt([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:jt([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ze(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:jt([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:jt([Oe.points,Oe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:jt([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:jt([Oe.common,Oe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:jt([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:jt([Oe.sprite,Oe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:jt([Oe.common,Oe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:jt([Oe.lights,Oe.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};hi.physical={uniforms:jt([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Tc={r:0,b:0,g:0},Rs=new Wn,iy=new vt;function sy(n,e,t,i,s,r,a){let o=new Ze(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function v(M){let x=!1,T=g(M);T===null?p(o,l):T&&T.isColor&&(p(T,1),x=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,x){let T=g(x);T&&(T.isCubeTexture||T.mapping===Oa)?(h===void 0&&(h=new Et(new oi(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:Cs(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Rs.copy(x.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(iy.makeRotationFromEuler(Rs)),h.material.toneMapped=lt.getTransfer(T.colorSpace)!==dt,(u!==T||f!==T.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Et(new Ut(2,2),new ht({name:"BackgroundMaterial",uniforms:Cs(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=lt.getTransfer(T.colorSpace)!==dt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(Tc,Fu(n)),i.buffers.color.setClear(Tc.r,Tc.g,Tc.b,x,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:v,addToRenderList:m,dispose:b}}function ry(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(S,R,U,O,H){let G=!1,V=u(O,U,R);r!==V&&(r=V,c(r.object)),G=d(S,O,U,H),G&&g(S,O,U,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,x(S,R,U,O),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,R,U){let O=U.wireframe===!0,H=i[S.id];H===void 0&&(H={},i[S.id]=H);let G=H[R.id];G===void 0&&(G={},H[R.id]=G);let V=G[O];return V===void 0&&(V=f(l()),G[O]=V),V}function f(S){let R=[],U=[],O=[];for(let H=0;H<t;H++)R[H]=0,U[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:O,object:S,attributes:{},index:null}}function d(S,R,U,O){let H=r.attributes,G=R.attributes,V=0,ne=U.getAttributes();for(let Z in ne)if(ne[Z].location>=0){let xe=H[Z],q=G[Z];if(q===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(q=S.instanceColor)),xe===void 0||xe.attribute!==q||q&&xe.data!==q.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function g(S,R,U,O){let H={},G=R.attributes,V=0,ne=U.getAttributes();for(let Z in ne)if(ne[Z].location>=0){let xe=G[Z];xe===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(xe=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(xe=S.instanceColor));let q={};q.attribute=xe,xe&&xe.data&&(q.data=xe.data),H[Z]=q,V++}r.attributes=H,r.attributesNum=V,r.index=O}function v(){let S=r.newAttributes;for(let R=0,U=S.length;R<U;R++)S[R]=0}function m(S){p(S,0)}function p(S,R){let U=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;U[S]=1,O[S]===0&&(n.enableVertexAttribArray(S),O[S]=1),H[S]!==R&&(n.vertexAttribDivisor(S,R),H[S]=R)}function b(){let S=r.newAttributes,R=r.enabledAttributes;for(let U=0,O=R.length;U<O;U++)R[U]!==S[U]&&(n.disableVertexAttribArray(U),R[U]=0)}function M(S,R,U,O,H,G,V){V===!0?n.vertexAttribIPointer(S,R,U,H,G):n.vertexAttribPointer(S,R,U,O,H,G)}function x(S,R,U,O){v();let H=O.attributes,G=U.getAttributes(),V=R.defaultAttributeValues;for(let ne in G){let Z=G[ne];if(Z.location>=0){let oe=H[ne];if(oe===void 0&&(ne==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),ne==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor)),oe!==void 0){let xe=oe.normalized,q=oe.itemSize,te=e.get(oe);if(te===void 0)continue;let ge=te.buffer,W=te.type,ie=te.bytesPerElement,pe=W===n.INT||W===n.UNSIGNED_INT||oe.gpuType===Xl;if(oe.isInterleavedBufferAttribute){let he=oe.data,Ne=he.stride,Xe=oe.offset;if(he.isInstancedInterleavedBuffer){for(let He=0;He<Z.locationSize;He++)p(Z.location+He,he.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let He=0;He<Z.locationSize;He++)m(Z.location+He);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let He=0;He<Z.locationSize;He++)M(Z.location+He,q/Z.locationSize,W,xe,Ne*ie,(Xe+q/Z.locationSize*He)*ie,pe)}else{if(oe.isInstancedBufferAttribute){for(let he=0;he<Z.locationSize;he++)p(Z.location+he,oe.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let he=0;he<Z.locationSize;he++)m(Z.location+he);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let he=0;he<Z.locationSize;he++)M(Z.location+he,q/Z.locationSize,W,xe,q*ie,q/Z.locationSize*he*ie,pe)}}else if(V!==void 0){let xe=V[ne];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(Z.location,xe);break;case 3:n.vertexAttrib3fv(Z.location,xe);break;case 4:n.vertexAttrib4fv(Z.location,xe);break;default:n.vertexAttrib1fv(Z.location,xe)}}}}b()}function T(){E();for(let S in i){let R=i[S];for(let U in R){let O=R[U];for(let H in O)h(O[H].object),delete O[H];delete R[U]}delete i[S]}}function P(S){if(i[S.id]===void 0)return;let R=i[S.id];for(let U in R){let O=R[U];for(let H in O)h(O[H].object),delete O[H];delete R[U]}delete i[S.id]}function A(S){for(let R in i){let U=i[R];if(U[S.id]===void 0)continue;let O=U[S.id];for(let H in O)h(O[H].object),delete O[H];delete U[S.id]}}function E(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:P,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function ay(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function oy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==gn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let E=A===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Yn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==$n&&!E)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:T,maxSamples:P}}function ly(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ti,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,M=b*4,x=p.clippingState||null;l.value=x,x=h(g,f,M,d);for(let T=0;T!==M;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=d;M!==v;++M,x+=4)a.copy(u[M]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function cy(n){let e=new WeakMap;function t(a,o){return o===Hl?a.mapping=Ts:o===Gl&&(a.mapping=As),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Hl||o===Gl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new sl(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ar=4,dp=[.125,.215,.35,.446,.526,.582],Ls=20,zu=new Ss,pp=new Ze,Vu=null,Hu=0,Gu=0,Wu=!1,Is=(1+Math.sqrt(5))/2,Tr=1/Is,mp=[new k(-Is,Tr,0),new k(Is,Tr,0),new k(-Tr,0,Is),new k(Tr,0,Is),new k(0,Is,-Tr),new k(0,Is,Tr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],hy=new k,Cr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=hy}=r;Vu=this._renderer.getRenderTarget(),Hu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vu,Hu,Gu),this._renderer.xr.enabled=Wu,e.scissorTest=!1,Ac(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vu=this._renderer.getRenderTarget(),Hu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Wu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:mn,format:gn,colorSpace:gs,depthBuffer:!1},s=gp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uy(r)),this._blurMaterial=fy(r,e,t)}return s}_compileMaterial(e){let t=new Et(this._lodPlanes[0],e);this._renderer.compile(t,zu)}_sceneToCubeUV(e,t,i,s,r){let l=new Kt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(pp),u.toneMapping=qn,u.autoClear=!1;let g=new At({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),v=new Et(new oi,g),m=!1,p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(pp),m=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let x=this._cubeSize;Ac(s,M*x,b>2?x:0,x,x),u.setRenderTarget(s),m&&u.render(v,l),u.render(e,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ts||e.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ac(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,zu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=mp[(s-r-1)%mp.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Et(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ls-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ls;m>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ls}`);let p=[],b=0;for(let A=0;A<Ls;++A){let E=A/v,y=Math.exp(-E*E/2);p.push(y),A===0?b+=y:A<m&&(b+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;let x=this._sizeLods[s],T=3*x*(s>M-Ar?s-M+Ar:0),P=4*(this._cubeSize-x);Ac(t,T,P,3*x,2*x),l.setRenderTarget(t),l.render(u,zu)}};function uy(n){let e=[],t=[],i=[],s=n,r=n-Ar+1+dp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Ar?l=dp[a-n+Ar-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*d),M=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let P=0;P<d;P++){let A=P%3*2/3-1,E=P>2?0:-1,y=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];b.set(y,v*g*P),M.set(f,m*g*P);let S=[P,P,P,P,P,P];x.set(S,p*g*P)}let T=new mt;T.setAttribute("position",new Jt(b,v)),T.setAttribute("uv",new Jt(M,m)),T.setAttribute("faceIndex",new Jt(x,p)),e.push(T),s>Ar&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function gp(n,e,t){let i=new Ht(n,e,t);return i.texture.mapping=Oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ac(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function fy(n,e,t){let i=new Float32Array(Ls),s=new k(0,1,0);return new ht({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ef(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function vp(){return new ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ef(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function xp(){return new ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function ef(){return`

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
	`}function dy(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Hl||l===Gl,h=l===Ts||l===As;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Cr(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Cr(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function py(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&qa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function my(n,e,t,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let M=0,x=b.length;M<x;M+=3){let T=b[M+0],P=b[M+1],A=b[M+2];f.push(T,P,P,A,A,T)}}else if(g!==void 0){let b=g.array;v=g.version;for(let M=0,x=b.length/3-1;M<x;M+=3){let T=M+0,P=M+1,A=M+2;f.push(T,P,P,A,A,T)}}else return;let m=new(Uu(f)?ca:la)(f,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function gy(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function u(f,d,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*v[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function xy(n,e,t){let i=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let y=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let x=o.attributes.position.count*M,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let P=new Float32Array(x*T*4*u),A=new oa(P,x,T,u);A.type=$n,A.needsUpdate=!0;let E=M*4;for(let S=0;S<u;S++){let R=m[S],U=p[S],O=b[S],H=x*T*4*S;for(let G=0;G<R.count;G++){let V=G*E;d===!0&&(s.fromBufferAttribute(R,G),P[H+V+0]=s.x,P[H+V+1]=s.y,P[H+V+2]=s.z,P[H+V+3]=0),g===!0&&(s.fromBufferAttribute(U,G),P[H+V+4]=s.x,P[H+V+5]=s.y,P[H+V+6]=s.z,P[H+V+7]=0),v===!0&&(s.fromBufferAttribute(O,G),P[H+V+8]=s.x,P[H+V+9]=s.y,P[H+V+10]=s.z,P[H+V+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new we(x,T)},i.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function yy(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Bp=new rn,yp=new ma(1,1),kp=new oa,Op=new nl,zp=new ua,_p=[],Mp=[],bp=new Float32Array(16),Sp=new Float32Array(9),wp=new Float32Array(4);function Rr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=_p[s];if(r===void 0&&(r=new Float32Array(s),_p[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Rc(n,e){let t=Mp[e];t===void 0&&(t=new Int32Array(e),Mp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _y(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function My(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function by(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function Sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function wy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;wp.set(i),n.uniformMatrix2fv(this.addr,!1,wp),kt(t,i)}}function Ty(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;Sp.set(i),n.uniformMatrix3fv(this.addr,!1,Sp),kt(t,i)}}function Ay(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,i))return;bp.set(i),n.uniformMatrix4fv(this.addr,!1,bp),kt(t,i)}}function Ey(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function Ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function Py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function Iy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function Dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function Uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function Fy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(yp.compareFunction=Pu,r=yp):r=Bp,t.setTexture2D(e||r,s)}function Ny(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Op,s)}function By(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||zp,s)}function ky(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||kp,s)}function Oy(n){switch(n){case 5126:return _y;case 35664:return My;case 35665:return by;case 35666:return Sy;case 35674:return wy;case 35675:return Ty;case 35676:return Ay;case 5124:case 35670:return Ey;case 35667:case 35671:return Cy;case 35668:case 35672:return Ry;case 35669:case 35673:return Py;case 5125:return Iy;case 36294:return Ly;case 36295:return Dy;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return ky}}function zy(n,e){n.uniform1fv(this.addr,e)}function Vy(n,e){let t=Rr(e,this.size,2);n.uniform2fv(this.addr,t)}function Hy(n,e){let t=Rr(e,this.size,3);n.uniform3fv(this.addr,t)}function Gy(n,e){let t=Rr(e,this.size,4);n.uniform4fv(this.addr,t)}function Wy(n,e){let t=Rr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Xy(n,e){let t=Rr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qy(n,e){let t=Rr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Yy(n,e){n.uniform1iv(this.addr,e)}function $y(n,e){n.uniform2iv(this.addr,e)}function Zy(n,e){n.uniform3iv(this.addr,e)}function Ky(n,e){n.uniform4iv(this.addr,e)}function Jy(n,e){n.uniform1uiv(this.addr,e)}function jy(n,e){n.uniform2uiv(this.addr,e)}function Qy(n,e){n.uniform3uiv(this.addr,e)}function e_(n,e){n.uniform4uiv(this.addr,e)}function t_(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Bp,r[a])}function n_(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Op,r[a])}function i_(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||zp,r[a])}function s_(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||kp,r[a])}function r_(n){switch(n){case 5126:return zy;case 35664:return Vy;case 35665:return Hy;case 35666:return Gy;case 35674:return Wy;case 35675:return Xy;case 35676:return qy;case 5124:case 35670:return Yy;case 35667:case 35671:return $y;case 35668:case 35672:return Zy;case 35669:case 35673:return Ky;case 5125:return Jy;case 36294:return jy;case 36295:return Qy;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}var qu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Oy(t.type)}},Yu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r_(t.type)}},$u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Xu=/(\w+)(\])?(\[|\.)?/g;function Tp(n,e){n.seq.push(e),n.map[e.id]=e}function a_(n,e,t){let i=n.name,s=i.length;for(Xu.lastIndex=0;;){let r=Xu.exec(i),a=Xu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tp(t,c===void 0?new qu(o,n,e):new Yu(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new $u(o),Tp(t,u)),t=u}}}var Er=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);a_(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Ap(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var o_=37297,l_=0;function c_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Ep=new st;function h_(n){lt._getMatrix(Ep,lt.workingColorSpace,n);let e=`mat3( ${Ep.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case sa:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Cp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+c_(n.getShaderSource(e),a)}else return s}function u_(n,e){let t=h_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function f_(n,e){let t;switch(e){case Fl:t="Linear";break;case Nl:t="Reinhard";break;case Bl:t="Cineon";break;case kl:t="ACESFilmic";break;case zl:t="AgX";break;case Vl:t="Neutral";break;case Ol:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ec=new k;function d_(){lt.getLuminanceCoefficients(Ec);let n=Ec.x.toFixed(4),e=Ec.y.toFixed(4),t=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function m_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function g_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ya(n){return n!==""}function Rp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(n){return n.replace(v_,y_)}var x_=new Map;function y_(n,e){let t=rt[e];if(t===void 0){let i=x_.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Zu(t)}var __=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(n){return n.replace(__,M_)}function M_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lp(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function b_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===vu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Tl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===li&&(e="SHADOWMAP_TYPE_VSM"),e}function S_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ts:case As:e="ENVMAP_TYPE_CUBE";break;case Oa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function w_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case As:e="ENVMAP_MODE_REFRACTION";break}return e}function T_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _u:e="ENVMAP_BLENDING_MULTIPLY";break;case Wd:e="ENVMAP_BLENDING_MIX";break;case Xd:e="ENVMAP_BLENDING_ADD";break}return e}function A_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function E_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=b_(t),c=S_(t),h=w_(t),u=T_(t),f=A_(t),d=p_(t),g=m_(r),v=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ya).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ya).join(`
`),p.length>0&&(p+=`
`)):(m=[Lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),p=[Lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?rt.tonemapping_pars_fragment:"",t.toneMapping!==qn?f_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,u_("linearToOutputTexel",t.outputColorSpace),d_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),a=Zu(a),a=Rp(a,t),a=Pp(a,t),o=Zu(o),o=Rp(o,t),o=Pp(o,t),a=Ip(a),o=Ip(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+m+a,x=b+p+o,T=Ap(s,s.VERTEX_SHADER,M),P=Ap(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,P),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(T).trim(),H=s.getShaderInfoLog(P).trim(),G=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,T,P);else{let ne=Cp(s,T,"vertex"),Z=Cp(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+ne+`
`+Z)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(O===""||H==="")&&(V=!1);V&&(R.diagnostics={runnable:G,programLog:U,vertexShader:{log:O,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(T),s.deleteShader(P),E=new Er(s,v),y=g_(s,v)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,o_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=P,this}var C_=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ju(e),t.set(e,i)),i}},Ju=class{constructor(e){this.id=C_++,this.code=e,this.usedTimes=0}};function R_(n,e,t,i,s,r,a){let o=new dr,l=new Ku,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,S,R,U,O){let H=U.fog,G=O.geometry,V=y.isMeshStandardMaterial?U.environment:null,ne=(y.isMeshStandardMaterial?t:e).get(y.envMap||V),Z=ne&&ne.mapping===Oa?ne.image.height:null,oe=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let xe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,q=xe!==void 0?xe.length:0,te=0;G.morphAttributes.position!==void 0&&(te=1),G.morphAttributes.normal!==void 0&&(te=2),G.morphAttributes.color!==void 0&&(te=3);let ge,W,ie,pe;if(oe){let nt=hi[oe];ge=nt.vertexShader,W=nt.fragmentShader}else ge=y.vertexShader,W=y.fragmentShader,l.update(y),ie=l.getVertexShaderID(y),pe=l.getFragmentShaderID(y);let he=n.getRenderTarget(),Ne=n.state.buffers.depth.getReversed(),Xe=O.isInstancedMesh===!0,He=O.isBatchedMesh===!0,tt=!!y.map,je=!!y.matcap,qe=!!ne,I=!!y.aoMap,Le=!!y.lightMap,_e=!!y.bumpMap,Te=!!y.normalMap,le=!!y.displacementMap,Ge=!!y.emissiveMap,Me=!!y.metalnessMap,w=!!y.roughnessMap,_=y.anisotropy>0,D=y.clearcoat>0,L=y.dispersion>0,B=y.iridescence>0,N=y.sheen>0,ee=y.transmission>0,ae=_&&!!y.anisotropyMap,ce=D&&!!y.clearcoatMap,ue=D&&!!y.clearcoatNormalMap,J=D&&!!y.clearcoatRoughnessMap,Ce=B&&!!y.iridescenceMap,me=B&&!!y.iridescenceThicknessMap,Ae=N&&!!y.sheenColorMap,ye=N&&!!y.sheenRoughnessMap,Ie=!!y.specularMap,De=!!y.specularColorMap,Je=!!y.specularIntensityMap,F=ee&&!!y.transmissionMap,fe=ee&&!!y.thicknessMap,j=!!y.gradientMap,de=!!y.alphaMap,Re=y.alphaTest>0,Se=!!y.alphaHash,$e=!!y.extensions,it=qn;y.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(it=n.toneMapping);let pt={shaderID:oe,shaderType:y.type,shaderName:y.name,vertexShader:ge,fragmentShader:W,defines:y.defines,customVertexShaderID:ie,customFragmentShaderID:pe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:He,batchingColor:He&&O._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&O.instanceColor!==null,instancingMorph:Xe&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:gs,alphaToCoverage:!!y.alphaToCoverage,map:tt,matcap:je,envMap:qe,envMapMode:qe&&ne.mapping,envMapCubeUVHeight:Z,aoMap:I,lightMap:Le,bumpMap:_e,normalMap:Te,displacementMap:f&&le,emissiveMap:Ge,normalMapObjectSpace:Te&&y.normalMapType===Zd,normalMapTangentSpace:Te&&y.normalMapType===Ru,metalnessMap:Me,roughnessMap:w,anisotropy:_,anisotropyMap:ae,clearcoat:D,clearcoatMap:ce,clearcoatNormalMap:ue,clearcoatRoughnessMap:J,dispersion:L,iridescence:B,iridescenceMap:Ce,iridescenceThicknessMap:me,sheen:N,sheenColorMap:Ae,sheenRoughnessMap:ye,specularMap:Ie,specularColorMap:De,specularIntensityMap:Je,transmission:ee,transmissionMap:F,thicknessMap:fe,gradientMap:j,opaque:y.transparent===!1&&y.blending===ps&&y.alphaToCoverage===!1,alphaMap:de,alphaTest:Re,alphaHash:Se,combine:y.combine,mapUv:tt&&v(y.map.channel),aoMapUv:I&&v(y.aoMap.channel),lightMapUv:Le&&v(y.lightMap.channel),bumpMapUv:_e&&v(y.bumpMap.channel),normalMapUv:Te&&v(y.normalMap.channel),displacementMapUv:le&&v(y.displacementMap.channel),emissiveMapUv:Ge&&v(y.emissiveMap.channel),metalnessMapUv:Me&&v(y.metalnessMap.channel),roughnessMapUv:w&&v(y.roughnessMap.channel),anisotropyMapUv:ae&&v(y.anisotropyMap.channel),clearcoatMapUv:ce&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:me&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:ye&&v(y.sheenRoughnessMap.channel),specularMapUv:Ie&&v(y.specularMap.channel),specularColorMapUv:De&&v(y.specularColorMap.channel),specularIntensityMapUv:Je&&v(y.specularIntensityMap.channel),transmissionMapUv:F&&v(y.transmissionMap.channel),thicknessMapUv:fe&&v(y.thicknessMap.channel),alphaMapUv:de&&v(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Te||_),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(tt||de),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ne,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:te,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:tt&&y.map.isVideoTexture===!0&&lt.getTransfer(y.map.colorSpace)===dt,decodeVideoTextureEmissive:Ge&&y.emissiveMap.isVideoTexture===!0&&lt.getTransfer(y.emissiveMap.colorSpace)===dt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Gt,flipSided:y.side===on,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$e&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&y.extensions.multiDraw===!0||He)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt}function p(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)S.push(R),S.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(b(S,y),M(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function b(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){let S=g[y.type],R;if(S){let U=hi[S];R=Ci.clone(U.uniforms)}else R=y.uniforms;return R}function T(y,S){let R;for(let U=0,O=h.length;U<O;U++){let H=h[U];if(H.cacheKey===S){R=H,++R.usedTimes;break}}return R===void 0&&(R=new E_(n,S,y,r),h.push(R)),R}function P(y){if(--y.usedTimes===0){let S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function A(y){l.remove(y)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:P,releaseShaderCache:A,programs:h,dispose:E}}function P_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function I_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Dp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Up(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,f,d,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||I_),i.length>1&&i.sort(f||Dp),s.length>1&&s.sort(f||Dp)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function L_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Up,n.set(i,[a])):s>=r.length?(a=new Up,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function D_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ze};break;case"SpotLight":t={position:new k,direction:new k,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function U_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var F_=0;function N_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function B_(n){let e=new D_,t=U_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new vt,a=new vt;function o(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,b=0,M=0,x=0,T=0,P=0,A=0;c.sort(N_);for(let y=0,S=c.length;y<S;y++){let R=c[y],U=R.color,O=R.intensity,H=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*O,u+=U.g*O,f+=U.b*O;else if(R.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(R.sh.coefficients[V],O);A++}else if(R.isDirectionalLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ne=R.shadow,Z=t.get(R);Z.shadowIntensity=ne.intensity,Z.shadowBias=ne.bias,Z.shadowNormalBias=ne.normalBias,Z.shadowRadius=ne.radius,Z.shadowMapSize=ne.mapSize,i.directionalShadow[d]=Z,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=R.shadow.matrix,b++}i.directional[d]=V,d++}else if(R.isSpotLight){let V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(U).multiplyScalar(O),V.distance=H,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,i.spot[v]=V;let ne=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,ne.updateMatrices(R),R.castShadow&&P++),i.spotLightMatrix[v]=ne.matrix,R.castShadow){let Z=t.get(R);Z.shadowIntensity=ne.intensity,Z.shadowBias=ne.bias,Z.shadowNormalBias=ne.normalBias,Z.shadowRadius=ne.radius,Z.shadowMapSize=ne.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=G,x++}v++}else if(R.isRectAreaLight){let V=e.get(R);V.color.copy(U).multiplyScalar(O),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=V,m++}else if(R.isPointLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let ne=R.shadow,Z=t.get(R);Z.shadowIntensity=ne.intensity,Z.shadowBias=ne.bias,Z.shadowNormalBias=ne.normalBias,Z.shadowRadius=ne.radius,Z.shadowMapSize=ne.mapSize,Z.shadowCameraNear=ne.camera.near,Z.shadowCameraFar=ne.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=R.shadow.matrix,M++}i.point[g]=V,g++}else if(R.isHemisphereLight){let V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(O),V.groundColor.copy(R.groundColor).multiplyScalar(O),i.hemi[p]=V,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==b||E.numPointShadows!==M||E.numSpotShadows!==x||E.numSpotMaps!==T||E.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+T-P,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=A,E.directionalLength=d,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=b,E.numPointShadows=M,E.numSpotShadows=x,E.numSpotMaps=T,E.numLightProbes=A,i.version=F_++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let M=c[p];if(M.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(M.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Fp(n){let e=new B_(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function k_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Fp(n),e.set(s,[o])):r>=a.length?(o=new Fp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var O_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z_=`uniform sampler2D shadow_pass;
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
}`;function V_(n,e,t){let i=new gr,s=new we,r=new we,a=new St,o=new dl({depthPacking:$d}),l=new pl,c={},h=t.maxTextureSize,u={[bi]:on,[on]:bi,[Gt]:Gt},f=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:O_,fragmentShader:z_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new mt;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Et(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vu;let p=this.type;this.render=function(P,A,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let y=n.getRenderTarget(),S=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Xn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=p!==li&&this.type===li,H=p===li&&this.type!==li;for(let G=0,V=P.length;G<V;G++){let ne=P[G],Z=ne.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let oe=Z.getFrameExtents();if(s.multiply(oe),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,Z.mapSize.y=r.y)),Z.map===null||O===!0||H===!0){let q=this.type!==li?{minFilter:pn,magFilter:pn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Ht(s.x,s.y,q),Z.map.texture.name=ne.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let xe=Z.getViewportCount();for(let q=0;q<xe;q++){let te=Z.getViewport(q);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),U.viewport(a),Z.updateMatrices(ne,q),i=Z.getFrustum(),x(A,E,Z.camera,ne,this.type)}Z.isPointLightShadow!==!0&&this.type===li&&b(Z,E),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,S,R)};function b(P,A){let E=e.update(v);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Ht(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(A,null,E,f,v,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(A,null,E,d,v,null)}function M(P,A,E,y){let S=null,R=E.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(R!==void 0)S=R;else if(S=E.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let U=S.uuid,O=A.uuid,H=c[U];H===void 0&&(H={},c[U]=H);let G=H[O];G===void 0&&(G=S.clone(),H[O]=G,A.addEventListener("dispose",T)),S=G}if(S.visible=A.visible,S.wireframe=A.wireframe,y===li?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=n.properties.get(S);U.light=E}return S}function x(P,A,E,y,S){if(P.visible===!1)return;if(P.layers.test(A.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&S===li)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,P.matrixWorld);let O=e.update(P),H=P.material;if(Array.isArray(H)){let G=O.groups;for(let V=0,ne=G.length;V<ne;V++){let Z=G[V],oe=H[Z.materialIndex];if(oe&&oe.visible){let xe=M(P,oe,y,S);P.onBeforeShadow(n,P,A,E,O,xe,Z),n.renderBufferDirect(E,null,O,xe,P,Z),P.onAfterShadow(n,P,A,E,O,xe,Z)}}}else if(H.visible){let G=M(P,H,y,S);P.onBeforeShadow(n,P,A,E,O,G,null),n.renderBufferDirect(E,null,O,G,P,null),P.onAfterShadow(n,P,A,E,O,G,null)}}let U=P.children;for(let O=0,H=U.length;O<H;O++)x(U[O],A,E,y,S)}function T(P){P.target.removeEventListener("dispose",T);for(let E in c){let y=c[E],S=P.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}var H_={[Cl]:Rl,[Pl]:Dl,[Il]:Ul,[ms]:Ll,[Rl]:Cl,[Dl]:Pl,[Ul]:Il,[Ll]:ms};function G_(n,e){function t(){let F=!1,fe=new St,j=null,de=new St(0,0,0,0);return{setMask:function(Re){j!==Re&&!F&&(n.colorMask(Re,Re,Re,Re),j=Re)},setLocked:function(Re){F=Re},setClear:function(Re,Se,$e,it,pt){pt===!0&&(Re*=it,Se*=it,$e*=it),fe.set(Re,Se,$e,it),de.equals(fe)===!1&&(n.clearColor(Re,Se,$e,it),de.copy(fe))},reset:function(){F=!1,j=null,de.set(-1,0,0,0)}}}function i(){let F=!1,fe=!1,j=null,de=null,Re=null;return{setReversed:function(Se){if(fe!==Se){let $e=e.get("EXT_clip_control");Se?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),fe=Se;let it=Re;Re=null,this.setClear(it)}},getReversed:function(){return fe},setTest:function(Se){Se?he(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(Se){j!==Se&&!F&&(n.depthMask(Se),j=Se)},setFunc:function(Se){if(fe&&(Se=H_[Se]),de!==Se){switch(Se){case Cl:n.depthFunc(n.NEVER);break;case Rl:n.depthFunc(n.ALWAYS);break;case Pl:n.depthFunc(n.LESS);break;case ms:n.depthFunc(n.LEQUAL);break;case Il:n.depthFunc(n.EQUAL);break;case Ll:n.depthFunc(n.GEQUAL);break;case Dl:n.depthFunc(n.GREATER);break;case Ul:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=Se}},setLocked:function(Se){F=Se},setClear:function(Se){Re!==Se&&(fe&&(Se=1-Se),n.clearDepth(Se),Re=Se)},reset:function(){F=!1,j=null,de=null,Re=null,fe=!1}}}function s(){let F=!1,fe=null,j=null,de=null,Re=null,Se=null,$e=null,it=null,pt=null;return{setTest:function(nt){F||(nt?he(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(nt){fe!==nt&&!F&&(n.stencilMask(nt),fe=nt)},setFunc:function(nt,Pt,un){(j!==nt||de!==Pt||Re!==un)&&(n.stencilFunc(nt,Pt,un),j=nt,de=Pt,Re=un)},setOp:function(nt,Pt,un){(Se!==nt||$e!==Pt||it!==un)&&(n.stencilOp(nt,Pt,un),Se=nt,$e=Pt,it=un)},setLocked:function(nt){F=nt},setClear:function(nt){pt!==nt&&(n.clearStencil(nt),pt=nt)},reset:function(){F=!1,fe=null,j=null,de=null,Re=null,Se=null,$e=null,it=null,pt=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,M=null,x=null,T=null,P=null,A=new Ze(0,0,0),E=0,y=!1,S=null,R=null,U=null,O=null,H=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ne=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Z)[1]),V=ne>=1):Z.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),V=ne>=2);let oe=null,xe={},q=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),ge=new St().fromArray(q),W=new St().fromArray(te);function ie(F,fe,j,de){let Re=new Uint8Array(4),Se=n.createTexture();n.bindTexture(F,Se),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<j;$e++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(fe+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return Se}let pe={};pe[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(n.DEPTH_TEST),a.setFunc(ms),_e(!1),Te(gu),he(n.CULL_FACE),I(Xn);function he(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Ne(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function Xe(F,fe){return u[F]!==fe?(n.bindFramebuffer(F,fe),u[F]=fe,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=fe),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function He(F,fe){let j=d,de=!1;if(F){j=f.get(fe),j===void 0&&(j=[],f.set(fe,j));let Re=F.textures;if(j.length!==Re.length||j[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,$e=Re.length;Se<$e;Se++)j[Se]=n.COLOR_ATTACHMENT0+Se;j.length=Re.length,de=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,de=!0);de&&n.drawBuffers(j)}function tt(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let je={[Gn]:n.FUNC_ADD,[Rd]:n.FUNC_SUBTRACT,[Pd]:n.FUNC_REVERSE_SUBTRACT};je[Id]=n.MIN,je[Ld]=n.MAX;let qe={[El]:n.ZERO,[Mr]:n.ONE,[Dd]:n.SRC_COLOR,[Ko]:n.SRC_ALPHA,[Od]:n.SRC_ALPHA_SATURATE,[Bd]:n.DST_COLOR,[Fd]:n.DST_ALPHA,[Ud]:n.ONE_MINUS_SRC_COLOR,[Jo]:n.ONE_MINUS_SRC_ALPHA,[kd]:n.ONE_MINUS_DST_COLOR,[Nd]:n.ONE_MINUS_DST_ALPHA,[zd]:n.CONSTANT_COLOR,[Vd]:n.ONE_MINUS_CONSTANT_COLOR,[Hd]:n.CONSTANT_ALPHA,[Gd]:n.ONE_MINUS_CONSTANT_ALPHA};function I(F,fe,j,de,Re,Se,$e,it,pt,nt){if(F===Xn){v===!0&&(Ne(n.BLEND),v=!1);return}if(v===!1&&(he(n.BLEND),v=!0),F!==Al){if(F!==m||nt!==y){if((p!==Gn||x!==Gn)&&(n.blendEquation(n.FUNC_ADD),p=Gn,x=Gn),nt)switch(F){case ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ci:n.blendFunc(n.ONE,n.ONE);break;case xu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ci:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case xu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,M=null,T=null,P=null,A.set(0,0,0),E=0,m=F,y=nt}return}Re=Re||fe,Se=Se||j,$e=$e||de,(fe!==p||Re!==x)&&(n.blendEquationSeparate(je[fe],je[Re]),p=fe,x=Re),(j!==b||de!==M||Se!==T||$e!==P)&&(n.blendFuncSeparate(qe[j],qe[de],qe[Se],qe[$e]),b=j,M=de,T=Se,P=$e),(it.equals(A)===!1||pt!==E)&&(n.blendColor(it.r,it.g,it.b,pt),A.copy(it),E=pt),m=F,y=!1}function Le(F,fe){F.side===Gt?Ne(n.CULL_FACE):he(n.CULL_FACE);let j=F.side===on;fe&&(j=!j),_e(j),F.blending===ps&&F.transparent===!1?I(Xn):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let de=F.stencilWrite;o.setTest(de),de&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ge(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(F){S!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),S=F)}function Te(F){F!==Ed?(he(n.CULL_FACE),F!==R&&(F===gu?n.cullFace(n.BACK):F===Cd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),R=F}function le(F){F!==U&&(V&&n.lineWidth(F),U=F)}function Ge(F,fe,j){F?(he(n.POLYGON_OFFSET_FILL),(O!==fe||H!==j)&&(n.polygonOffset(fe,j),O=fe,H=j)):Ne(n.POLYGON_OFFSET_FILL)}function Me(F){F?he(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function w(F){F===void 0&&(F=n.TEXTURE0+G-1),oe!==F&&(n.activeTexture(F),oe=F)}function _(F,fe,j){j===void 0&&(oe===null?j=n.TEXTURE0+G-1:j=oe);let de=xe[j];de===void 0&&(de={type:void 0,texture:void 0},xe[j]=de),(de.type!==F||de.texture!==fe)&&(oe!==j&&(n.activeTexture(j),oe=j),n.bindTexture(F,fe||pe[F]),de.type=F,de.texture=fe)}function D(){let F=xe[oe];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function L(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function N(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function me(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(F){ge.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),ge.copy(F))}function ye(F){W.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),W.copy(F))}function Ie(F,fe){let j=c.get(fe);j===void 0&&(j=new WeakMap,c.set(fe,j));let de=j.get(F);de===void 0&&(de=n.getUniformBlockIndex(fe,F.name),j.set(F,de))}function De(F,fe){let de=c.get(fe).get(F);l.get(fe)!==de&&(n.uniformBlockBinding(fe,de,F.__bindingPointIndex),l.set(fe,de))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},oe=null,xe={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,b=null,M=null,x=null,T=null,P=null,A=new Ze(0,0,0),E=0,y=!1,S=null,R=null,U=null,O=null,H=null,ge.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Ne,bindFramebuffer:Xe,drawBuffers:He,useProgram:tt,setBlending:I,setMaterial:Le,setFlipSided:_e,setCullFace:Te,setLineWidth:le,setPolygonOffset:Ge,setScissorTest:Me,activeTexture:w,bindTexture:_,unbindTexture:D,compressedTexImage2D:L,compressedTexImage3D:B,texImage2D:Ce,texImage3D:me,updateUBOMapping:Ie,uniformBlockBinding:De,texStorage2D:ue,texStorage3D:J,texSubImage2D:N,texSubImage3D:ee,compressedTexSubImage2D:ae,compressedTexSubImage3D:ce,scissor:Ae,viewport:ye,reset:Je}}function W_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return d?new OffscreenCanvas(w,_):aa("canvas")}function v(w,_,D){let L=1,B=Me(w);if((B.width>D||B.height>D)&&(L=D/Math.max(B.width,B.height)),L<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let N=Math.floor(L*B.width),ee=Math.floor(L*B.height);u===void 0&&(u=g(N,ee));let ae=_?g(N,ee):u;return ae.width=N,ae.height=ee,ae.getContext("2d").drawImage(w,0,0,N,ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+N+"x"+ee+")."),ae}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(w,_,D,L,B=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let N=_;if(_===n.RED&&(D===n.FLOAT&&(N=n.R32F),D===n.HALF_FLOAT&&(N=n.R16F),D===n.UNSIGNED_BYTE&&(N=n.R8)),_===n.RED_INTEGER&&(D===n.UNSIGNED_BYTE&&(N=n.R8UI),D===n.UNSIGNED_SHORT&&(N=n.R16UI),D===n.UNSIGNED_INT&&(N=n.R32UI),D===n.BYTE&&(N=n.R8I),D===n.SHORT&&(N=n.R16I),D===n.INT&&(N=n.R32I)),_===n.RG&&(D===n.FLOAT&&(N=n.RG32F),D===n.HALF_FLOAT&&(N=n.RG16F),D===n.UNSIGNED_BYTE&&(N=n.RG8)),_===n.RG_INTEGER&&(D===n.UNSIGNED_BYTE&&(N=n.RG8UI),D===n.UNSIGNED_SHORT&&(N=n.RG16UI),D===n.UNSIGNED_INT&&(N=n.RG32UI),D===n.BYTE&&(N=n.RG8I),D===n.SHORT&&(N=n.RG16I),D===n.INT&&(N=n.RG32I)),_===n.RGB_INTEGER&&(D===n.UNSIGNED_BYTE&&(N=n.RGB8UI),D===n.UNSIGNED_SHORT&&(N=n.RGB16UI),D===n.UNSIGNED_INT&&(N=n.RGB32UI),D===n.BYTE&&(N=n.RGB8I),D===n.SHORT&&(N=n.RGB16I),D===n.INT&&(N=n.RGB32I)),_===n.RGBA_INTEGER&&(D===n.UNSIGNED_BYTE&&(N=n.RGBA8UI),D===n.UNSIGNED_SHORT&&(N=n.RGBA16UI),D===n.UNSIGNED_INT&&(N=n.RGBA32UI),D===n.BYTE&&(N=n.RGBA8I),D===n.SHORT&&(N=n.RGBA16I),D===n.INT&&(N=n.RGBA32I)),_===n.RGB&&D===n.UNSIGNED_INT_5_9_9_9_REV&&(N=n.RGB9_E5),_===n.RGBA){let ee=B?sa:lt.getTransfer(L);D===n.FLOAT&&(N=n.RGBA32F),D===n.HALF_FLOAT&&(N=n.RGBA16F),D===n.UNSIGNED_BYTE&&(N=ee===dt?n.SRGB8_ALPHA8:n.RGBA8),D===n.UNSIGNED_SHORT_4_4_4_4&&(N=n.RGBA4),D===n.UNSIGNED_SHORT_5_5_5_1&&(N=n.RGB5_A1)}return(N===n.R16F||N===n.R32F||N===n.RG16F||N===n.RG32F||N===n.RGBA16F||N===n.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function x(w,_){let D;return w?_===null||_===Ji||_===Sr?D=n.DEPTH24_STENCIL8:_===$n?D=n.DEPTH32F_STENCIL8:_===br&&(D=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ji||_===Sr?D=n.DEPTH_COMPONENT24:_===$n?D=n.DEPTH_COMPONENT32F:_===br&&(D=n.DEPTH_COMPONENT16),D}function T(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==pn&&w.minFilter!==sn?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function P(w){let _=w.target;_.removeEventListener("dispose",P),E(_),_.isVideoTexture&&h.delete(_)}function A(w){let _=w.target;_.removeEventListener("dispose",A),S(_)}function E(w){let _=i.get(w);if(_.__webglInit===void 0)return;let D=w.source,L=f.get(D);if(L){let B=L[_.__cacheKey];B.usedTimes--,B.usedTimes===0&&y(w),Object.keys(L).length===0&&f.delete(D)}i.remove(w)}function y(w){let _=i.get(w);n.deleteTexture(_.__webglTexture);let D=w.source,L=f.get(D);delete L[_.__cacheKey],a.memory.textures--}function S(w){let _=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(_.__webglFramebuffer[L]))for(let B=0;B<_.__webglFramebuffer[L].length;B++)n.deleteFramebuffer(_.__webglFramebuffer[L][B]);else n.deleteFramebuffer(_.__webglFramebuffer[L]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[L])}else{if(Array.isArray(_.__webglFramebuffer))for(let L=0;L<_.__webglFramebuffer.length;L++)n.deleteFramebuffer(_.__webglFramebuffer[L]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let L=0;L<_.__webglColorRenderbuffer.length;L++)_.__webglColorRenderbuffer[L]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[L]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let D=w.textures;for(let L=0,B=D.length;L<B;L++){let N=i.get(D[L]);N.__webglTexture&&(n.deleteTexture(N.__webglTexture),a.memory.textures--),i.remove(D[L])}i.remove(w)}let R=0;function U(){R=0}function O(){let w=R;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function H(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function G(w,_){let D=i.get(w);if(w.isVideoTexture&&le(w),w.isRenderTargetTexture===!1&&w.version>0&&D.__version!==w.version){let L=w.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(D,w,_);return}}t.bindTexture(n.TEXTURE_2D,D.__webglTexture,n.TEXTURE0+_)}function V(w,_){let D=i.get(w);if(w.version>0&&D.__version!==w.version){W(D,w,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,D.__webglTexture,n.TEXTURE0+_)}function ne(w,_){let D=i.get(w);if(w.version>0&&D.__version!==w.version){W(D,w,_);return}t.bindTexture(n.TEXTURE_3D,D.__webglTexture,n.TEXTURE0+_)}function Z(w,_){let D=i.get(w);if(w.version>0&&D.__version!==w.version){ie(D,w,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+_)}let oe={[cr]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[jo]:n.MIRRORED_REPEAT},xe={[pn]:n.NEAREST,[qd]:n.NEAREST_MIPMAP_NEAREST,[za]:n.NEAREST_MIPMAP_LINEAR,[sn]:n.LINEAR,[Wl]:n.LINEAR_MIPMAP_NEAREST,[Pn]:n.LINEAR_MIPMAP_LINEAR},q={[Kd]:n.NEVER,[np]:n.ALWAYS,[Jd]:n.LESS,[Pu]:n.LEQUAL,[jd]:n.EQUAL,[tp]:n.GEQUAL,[Qd]:n.GREATER,[ep]:n.NOTEQUAL};function te(w,_){if(_.type===$n&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===sn||_.magFilter===Wl||_.magFilter===za||_.magFilter===Pn||_.minFilter===sn||_.minFilter===Wl||_.minFilter===za||_.minFilter===Pn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,oe[_.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,oe[_.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,oe[_.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,xe[_.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,xe[_.minFilter]),_.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,q[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===pn||_.minFilter!==za&&_.minFilter!==Pn||_.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ge(w,_){let D=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",P));let L=_.source,B=f.get(L);B===void 0&&(B={},f.set(L,B));let N=H(_);if(N!==w.__cacheKey){B[N]===void 0&&(B[N]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,D=!0),B[N].usedTimes++;let ee=B[w.__cacheKey];ee!==void 0&&(B[w.__cacheKey].usedTimes--,ee.usedTimes===0&&y(_)),w.__cacheKey=N,w.__webglTexture=B[N].texture}return D}function W(w,_,D){let L=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(L=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(L=n.TEXTURE_3D);let B=ge(w,_),N=_.source;t.bindTexture(L,w.__webglTexture,n.TEXTURE0+D);let ee=i.get(N);if(N.version!==ee.__version||B===!0){t.activeTexture(n.TEXTURE0+D);let ae=lt.getPrimaries(lt.workingColorSpace),ce=_.colorSpace===Zn?null:lt.getPrimaries(_.colorSpace),ue=_.colorSpace===Zn||ae===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let J=v(_.image,!1,s.maxTextureSize);J=Ge(_,J);let Ce=r.convert(_.format,_.colorSpace),me=r.convert(_.type),Ae=M(_.internalFormat,Ce,me,_.colorSpace,_.isVideoTexture);te(L,_);let ye,Ie=_.mipmaps,De=_.isVideoTexture!==!0,Je=ee.__version===void 0||B===!0,F=N.dataReady,fe=T(_,J);if(_.isDepthTexture)Ae=x(_.format===wr,_.type),Je&&(De?t.texStorage2D(n.TEXTURE_2D,1,Ae,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,Ae,J.width,J.height,0,Ce,me,null));else if(_.isDataTexture)if(Ie.length>0){De&&Je&&t.texStorage2D(n.TEXTURE_2D,fe,Ae,Ie[0].width,Ie[0].height);for(let j=0,de=Ie.length;j<de;j++)ye=Ie[j],De?F&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,ye.width,ye.height,Ce,me,ye.data):t.texImage2D(n.TEXTURE_2D,j,Ae,ye.width,ye.height,0,Ce,me,ye.data);_.generateMipmaps=!1}else De?(Je&&t.texStorage2D(n.TEXTURE_2D,fe,Ae,J.width,J.height),F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,J.width,J.height,Ce,me,J.data)):t.texImage2D(n.TEXTURE_2D,0,Ae,J.width,J.height,0,Ce,me,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){De&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,Ae,Ie[0].width,Ie[0].height,J.depth);for(let j=0,de=Ie.length;j<de;j++)if(ye=Ie[j],_.format!==gn)if(Ce!==null)if(De){if(F)if(_.layerUpdates.size>0){let Re=Ou(ye.width,ye.height,_.format,_.type);for(let Se of _.layerUpdates){let $e=ye.data.subarray(Se*Re/ye.data.BYTES_PER_ELEMENT,(Se+1)*Re/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,Se,ye.width,ye.height,1,Ce,$e)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,ye.width,ye.height,J.depth,Ce,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,Ae,ye.width,ye.height,J.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?F&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,ye.width,ye.height,J.depth,Ce,me,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,j,Ae,ye.width,ye.height,J.depth,0,Ce,me,ye.data)}else{De&&Je&&t.texStorage2D(n.TEXTURE_2D,fe,Ae,Ie[0].width,Ie[0].height);for(let j=0,de=Ie.length;j<de;j++)ye=Ie[j],_.format!==gn?Ce!==null?De?F&&t.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,ye.width,ye.height,Ce,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,j,Ae,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?F&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,ye.width,ye.height,Ce,me,ye.data):t.texImage2D(n.TEXTURE_2D,j,Ae,ye.width,ye.height,0,Ce,me,ye.data)}else if(_.isDataArrayTexture)if(De){if(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,Ae,J.width,J.height,J.depth),F)if(_.layerUpdates.size>0){let j=Ou(J.width,J.height,_.format,_.type);for(let de of _.layerUpdates){let Re=J.data.subarray(de*j/J.data.BYTES_PER_ELEMENT,(de+1)*j/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,J.width,J.height,1,Ce,me,Re)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,Ce,me,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,J.width,J.height,J.depth,0,Ce,me,J.data);else if(_.isData3DTexture)De?(Je&&t.texStorage3D(n.TEXTURE_3D,fe,Ae,J.width,J.height,J.depth),F&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,Ce,me,J.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,J.width,J.height,J.depth,0,Ce,me,J.data);else if(_.isFramebufferTexture){if(Je)if(De)t.texStorage2D(n.TEXTURE_2D,fe,Ae,J.width,J.height);else{let j=J.width,de=J.height;for(let Re=0;Re<fe;Re++)t.texImage2D(n.TEXTURE_2D,Re,Ae,j,de,0,Ce,me,null),j>>=1,de>>=1}}else if(Ie.length>0){if(De&&Je){let j=Me(Ie[0]);t.texStorage2D(n.TEXTURE_2D,fe,Ae,j.width,j.height)}for(let j=0,de=Ie.length;j<de;j++)ye=Ie[j],De?F&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Ce,me,ye):t.texImage2D(n.TEXTURE_2D,j,Ae,Ce,me,ye);_.generateMipmaps=!1}else if(De){if(Je){let j=Me(J);t.texStorage2D(n.TEXTURE_2D,fe,Ae,j.width,j.height)}F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,me,J)}else t.texImage2D(n.TEXTURE_2D,0,Ae,Ce,me,J);m(_)&&p(L),ee.__version=N.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function ie(w,_,D){if(_.image.length!==6)return;let L=ge(w,_),B=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+D);let N=i.get(B);if(B.version!==N.__version||L===!0){t.activeTexture(n.TEXTURE0+D);let ee=lt.getPrimaries(lt.workingColorSpace),ae=_.colorSpace===Zn?null:lt.getPrimaries(_.colorSpace),ce=_.colorSpace===Zn||ee===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let ue=_.isCompressedTexture||_.image[0].isCompressedTexture,J=_.image[0]&&_.image[0].isDataTexture,Ce=[];for(let de=0;de<6;de++)!ue&&!J?Ce[de]=v(_.image[de],!0,s.maxCubemapSize):Ce[de]=J?_.image[de].image:_.image[de],Ce[de]=Ge(_,Ce[de]);let me=Ce[0],Ae=r.convert(_.format,_.colorSpace),ye=r.convert(_.type),Ie=M(_.internalFormat,Ae,ye,_.colorSpace),De=_.isVideoTexture!==!0,Je=N.__version===void 0||L===!0,F=B.dataReady,fe=T(_,me);te(n.TEXTURE_CUBE_MAP,_);let j;if(ue){De&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Ie,me.width,me.height);for(let de=0;de<6;de++){j=Ce[de].mipmaps;for(let Re=0;Re<j.length;Re++){let Se=j[Re];_.format!==gn?Ae!==null?De?F&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re,0,0,Se.width,Se.height,Ae,Se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re,Ie,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re,0,0,Se.width,Se.height,Ae,ye,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re,Ie,Se.width,Se.height,0,Ae,ye,Se.data)}}}else{if(j=_.mipmaps,De&&Je){j.length>0&&fe++;let de=Me(Ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Ie,de.width,de.height)}for(let de=0;de<6;de++)if(J){De?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ce[de].width,Ce[de].height,Ae,ye,Ce[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ie,Ce[de].width,Ce[de].height,0,Ae,ye,Ce[de].data);for(let Re=0;Re<j.length;Re++){let $e=j[Re].image[de].image;De?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re+1,0,0,$e.width,$e.height,Ae,ye,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re+1,Ie,$e.width,$e.height,0,Ae,ye,$e.data)}}else{De?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ae,ye,Ce[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Ie,Ae,ye,Ce[de]);for(let Re=0;Re<j.length;Re++){let Se=j[Re];De?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re+1,0,0,Ae,ye,Se.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Re+1,Ie,Ae,ye,Se.image[de])}}}m(_)&&p(n.TEXTURE_CUBE_MAP),N.__version=B.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function pe(w,_,D,L,B,N){let ee=r.convert(D.format,D.colorSpace),ae=r.convert(D.type),ce=M(D.internalFormat,ee,ae,D.colorSpace),ue=i.get(_),J=i.get(D);if(J.__renderTarget=_,!ue.__hasExternalTextures){let Ce=Math.max(1,_.width>>N),me=Math.max(1,_.height>>N);B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?t.texImage3D(B,N,ce,Ce,me,_.depth,0,ee,ae,null):t.texImage2D(B,N,ce,Ce,me,0,ee,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),Te(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,L,B,J.__webglTexture,0,_e(_)):(B===n.TEXTURE_2D||B>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,L,B,J.__webglTexture,N),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(w,_,D){if(n.bindRenderbuffer(n.RENDERBUFFER,w),_.depthBuffer){let L=_.depthTexture,B=L&&L.isDepthTexture?L.type:null,N=x(_.stencilBuffer,B),ee=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=_e(_);Te(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,N,_.width,_.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,N,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,N,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,w)}else{let L=_.textures;for(let B=0;B<L.length;B++){let N=L[B],ee=r.convert(N.format,N.colorSpace),ae=r.convert(N.type),ce=M(N.internalFormat,ee,ae,N.colorSpace),ue=_e(_);D&&Te(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,ce,_.width,_.height):Te(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,ce,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ce,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let L=i.get(_.depthTexture);L.__renderTarget=_,(!L.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),G(_.depthTexture,0);let B=L.__webglTexture,N=_e(_);if(_.depthTexture.format===hr)Te(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,B,0,N):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,B,0);else if(_.depthTexture.format===wr)Te(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,B,0,N):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,B,0);else throw new Error("Unknown depthTexture format")}function Xe(w){let _=i.get(w),D=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let L=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),L){let B=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,L.removeEventListener("dispose",B)};L.addEventListener("dispose",B),_.__depthDisposeCallback=B}_.__boundDepthTexture=L}if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");let L=w.texture.mipmaps;L&&L.length>0?Ne(_.__webglFramebuffer[0],w):Ne(_.__webglFramebuffer,w)}else if(D){_.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[L]),_.__webglDepthbuffer[L]===void 0)_.__webglDepthbuffer[L]=n.createRenderbuffer(),he(_.__webglDepthbuffer[L],w,!1);else{let B=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,N=_.__webglDepthbuffer[L];n.bindRenderbuffer(n.RENDERBUFFER,N),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,N)}}else{let L=w.texture.mipmaps;if(L&&L.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),he(_.__webglDepthbuffer,w,!1);else{let B=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,N=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,N),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,N)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(w,_,D){let L=i.get(w);_!==void 0&&pe(L.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),D!==void 0&&Xe(w)}function tt(w){let _=w.texture,D=i.get(w),L=i.get(_);w.addEventListener("dispose",A);let B=w.textures,N=w.isWebGLCubeRenderTarget===!0,ee=B.length>1;if(ee||(L.__webglTexture===void 0&&(L.__webglTexture=n.createTexture()),L.__version=_.version,a.memory.textures++),N){D.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer[ae]=[];for(let ce=0;ce<_.mipmaps.length;ce++)D.__webglFramebuffer[ae][ce]=n.createFramebuffer()}else D.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){D.__webglFramebuffer=[];for(let ae=0;ae<_.mipmaps.length;ae++)D.__webglFramebuffer[ae]=n.createFramebuffer()}else D.__webglFramebuffer=n.createFramebuffer();if(ee)for(let ae=0,ce=B.length;ae<ce;ae++){let ue=i.get(B[ae]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&Te(w)===!1){D.__webglMultisampledFramebuffer=n.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let ae=0;ae<B.length;ae++){let ce=B[ae];D.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,D.__webglColorRenderbuffer[ae]);let ue=r.convert(ce.format,ce.colorSpace),J=r.convert(ce.type),Ce=M(ce.internalFormat,ue,J,ce.colorSpace,w.isXRRenderTarget===!0),me=_e(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,me,Ce,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,D.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(D.__webglDepthRenderbuffer=n.createRenderbuffer(),he(D.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(N){t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture),te(n.TEXTURE_CUBE_MAP,_);for(let ae=0;ae<6;ae++)if(_.mipmaps&&_.mipmaps.length>0)for(let ce=0;ce<_.mipmaps.length;ce++)pe(D.__webglFramebuffer[ae][ce],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ce);else pe(D.__webglFramebuffer[ae],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(_)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ee){for(let ae=0,ce=B.length;ae<ce;ae++){let ue=B[ae],J=i.get(ue);t.bindTexture(n.TEXTURE_2D,J.__webglTexture),te(n.TEXTURE_2D,ue),pe(D.__webglFramebuffer,w,ue,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,0),m(ue)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ae=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,L.__webglTexture),te(ae,_),_.mipmaps&&_.mipmaps.length>0)for(let ce=0;ce<_.mipmaps.length;ce++)pe(D.__webglFramebuffer[ce],w,_,n.COLOR_ATTACHMENT0,ae,ce);else pe(D.__webglFramebuffer,w,_,n.COLOR_ATTACHMENT0,ae,0);m(_)&&p(ae),t.unbindTexture()}w.depthBuffer&&Xe(w)}function je(w){let _=w.textures;for(let D=0,L=_.length;D<L;D++){let B=_[D];if(m(B)){let N=b(w),ee=i.get(B).__webglTexture;t.bindTexture(N,ee),p(N),t.unbindTexture()}}}let qe=[],I=[];function Le(w){if(w.samples>0){if(Te(w)===!1){let _=w.textures,D=w.width,L=w.height,B=n.COLOR_BUFFER_BIT,N=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=i.get(w),ae=_.length>1;if(ae)for(let ue=0;ue<_.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer);let ce=w.texture.mipmaps;ce&&ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let ue=0;ue<_.length;ue++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(B|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(B|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ee.__webglColorRenderbuffer[ue]);let J=i.get(_[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,J,0)}n.blitFramebuffer(0,0,D,L,0,0,D,L,B,n.NEAREST),l===!0&&(qe.length=0,I.length=0,qe.push(n.COLOR_ATTACHMENT0+ue),w.depthBuffer&&w.resolveDepthBuffer===!1&&(qe.push(N),I.push(N),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let ue=0;ue<_.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,ee.__webglColorRenderbuffer[ue]);let J=i.get(_[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,J,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let _=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function _e(w){return Math.min(s.maxSamples,w.samples)}function Te(w){let _=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function le(w){let _=a.render.frame;h.get(w)!==_&&(h.set(w,_),w.update())}function Ge(w,_){let D=w.colorSpace,L=w.format,B=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||D!==gs&&D!==Zn&&(lt.getTransfer(D)===dt?(L!==gn||B!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),_}function Me(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=ne,this.setTextureCube=Z,this.rebindTextures=He,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Te}function X_(n,e){function t(i,s=Zn){let r,a=lt.getTransfer(s);if(i===Yn)return n.UNSIGNED_BYTE;if(i===ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bu)return n.BYTE;if(i===Su)return n.SHORT;if(i===br)return n.UNSIGNED_SHORT;if(i===Xl)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===$n)return n.FLOAT;if(i===mn)return n.HALF_FLOAT;if(i===Tu)return n.ALPHA;if(i===Au)return n.RGB;if(i===gn)return n.RGBA;if(i===hr)return n.DEPTH_COMPONENT;if(i===wr)return n.DEPTH_STENCIL;if(i===$l)return n.RED;if(i===Zl)return n.RED_INTEGER;if(i===Eu)return n.RG;if(i===Kl)return n.RG_INTEGER;if(i===Jl)return n.RGBA_INTEGER;if(i===Va||i===Ha||i===Ga||i===Wa)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jl||i===Ql||i===ec||i===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nc||i===ic||i===sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nc||i===ic)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===vc||i===xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xa||i===yc||i===_c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Xa)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cu||i===Mc||i===bc||i===Sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y_=`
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

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ht({vertexShader:q_,fragmentShader:Y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Ut(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends Si{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=new ju,m=t.getContextAttributes(),p=null,b=null,M=[],x=[],T=new we,P=null,A=new Kt;A.viewport=new St;let E=new Kt;E.viewport=new St;let y=[A,E],S=new wl,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ie=M[W];return ie===void 0&&(ie=new pr,M[W]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(W){let ie=M[W];return ie===void 0&&(ie=new pr,M[W]=ie),ie.getGripSpace()},this.getHand=function(W){let ie=M[W];return ie===void 0&&(ie=new pr,M[W]=ie),ie.getHandSpace()};function O(W){let ie=x.indexOf(W.inputSource);if(ie===-1)return;let pe=M[ie];pe!==void 0&&(pe.update(W.inputSource,W.frame,c||a),pe.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",G);for(let W=0;W<M.length;W++){let ie=x[W];ie!==null&&(x[W]=null,M[W].disconnect(ie))}R=null,U=null,v.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,b=null,ge.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",H),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,he=null,Ne=null;m.depth&&(Ne=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=m.stencil?wr:hr,he=m.stencil?Sr:Ji);let Xe={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Xe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Ht(f.textureWidth,f.textureHeight,{format:gn,type:Yn,depthTexture:new ma(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Ht(d.framebufferWidth,d.framebufferHeight,{format:gn,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ge.setContext(s),ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(W){for(let ie=0;ie<W.removed.length;ie++){let pe=W.removed[ie],he=x.indexOf(pe);he>=0&&(x[he]=null,M[he].disconnect(pe))}for(let ie=0;ie<W.added.length;ie++){let pe=W.added[ie],he=x.indexOf(pe);if(he===-1){for(let Xe=0;Xe<M.length;Xe++)if(Xe>=x.length){x.push(pe),he=Xe;break}else if(x[Xe]===null){x[Xe]=pe,he=Xe;break}if(he===-1)break}let Ne=M[he];Ne&&Ne.connect(pe)}}let V=new k,ne=new k;function Z(W,ie,pe){V.setFromMatrixPosition(ie.matrixWorld),ne.setFromMatrixPosition(pe.matrixWorld);let he=V.distanceTo(ne),Ne=ie.projectionMatrix.elements,Xe=pe.projectionMatrix.elements,He=Ne[14]/(Ne[10]-1),tt=Ne[14]/(Ne[10]+1),je=(Ne[9]+1)/Ne[5],qe=(Ne[9]-1)/Ne[5],I=(Ne[8]-1)/Ne[0],Le=(Xe[8]+1)/Xe[0],_e=He*I,Te=He*Le,le=he/(-I+Le),Ge=le*-I;if(ie.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ge),W.translateZ(le),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Ne[10]===-1)W.projectionMatrix.copy(ie.projectionMatrix),W.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Me=He+le,w=tt+le,_=_e-Ge,D=Te+(he-Ge),L=je*tt/w*Me,B=qe*tt/w*Me;W.projectionMatrix.makePerspective(_,D,L,B,Me,w),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function oe(W,ie){ie===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ie.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ie=W.near,pe=W.far;v.texture!==null&&(v.depthNear>0&&(ie=v.depthNear),v.depthFar>0&&(pe=v.depthFar)),S.near=E.near=A.near=ie,S.far=E.far=A.far=pe,(R!==S.near||U!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,U=S.far),A.layers.mask=W.layers.mask|2,E.layers.mask=W.layers.mask|4,S.layers.mask=A.layers.mask|E.layers.mask;let he=W.parent,Ne=S.cameras;oe(S,he);for(let Xe=0;Xe<Ne.length;Xe++)oe(Ne[Xe],he);Ne.length===2?Z(S,A,E):S.projectionMatrix.copy(A.projectionMatrix),xe(W,S,he)};function xe(W,ie,pe){pe===null?W.matrix.copy(ie.matrixWorld):(W.matrix.copy(pe.matrixWorld),W.matrix.invert(),W.matrix.multiply(ie.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ie.projectionMatrix),W.projectionMatrixInverse.copy(ie.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ur*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let q=null;function te(W,ie){if(h=ie.getViewerPose(c||a),g=ie,h!==null){let pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let he=!1;pe.length!==S.cameras.length&&(S.cameras.length=0,he=!0);for(let He=0;He<pe.length;He++){let tt=pe[He],je=null;if(d!==null)je=d.getViewport(tt);else{let I=u.getViewSubImage(f,tt);je=I.viewport,He===0&&(e.setRenderTargetTextures(b,I.colorTexture,I.depthStencilTexture),e.setRenderTarget(b))}let qe=y[He];qe===void 0&&(qe=new Kt,qe.layers.enable(He),qe.viewport=new St,y[He]=qe),qe.matrix.fromArray(tt.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(tt.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(je.x,je.y,je.width,je.height),He===0&&(S.matrix.copy(qe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),he===!0&&S.cameras.push(qe)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){let He=u.getDepthInformation(pe[0]);He&&He.isValid&&He.texture&&v.init(e,He,s.renderState)}}for(let pe=0;pe<M.length;pe++){let he=x[pe],Ne=M[pe];he!==null&&Ne!==void 0&&Ne.update(he,ie,c||a)}q&&q(W,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}let ge=new Np;ge.setAnimationLoop(te),this.setAnimationLoop=function(W){q=W},this.dispose=function(){}}},Ps=new Wn,$_=new vt;function Z_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Fu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===on&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===on&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),M=b.envMap,x=b.envMapRotation;M&&(m.envMap.value=M,Ps.copy(x),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),m.envMapRotation.value.setFromMatrix4($_.makeRotationFromEuler(Ps)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function K_(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let x=M.program;i.uniformBlockBinding(b,x)}function c(b,M){let x=s[b.id];x===void 0&&(g(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",m));let T=M.program;i.updateUBOMapping(b,T);let P=e.render.frame;r[b.id]!==P&&(f(b),r[b.id]=P)}function h(b){let M=u();b.__bindingPointIndex=M;let x=n.createBuffer(),T=b.__size,P=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let M=s[b.id],x=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let P=0,A=x.length;P<A;P++){let E=Array.isArray(x[P])?x[P]:[x[P]];for(let y=0,S=E.length;y<S;y++){let R=E[y];if(d(R,P,y,T)===!0){let U=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],H=0;for(let G=0;G<O.length;G++){let V=O[G],ne=v(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,U+H,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,H),H+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,M,x,T){let P=b.value,A=M+"_"+x;if(T[A]===void 0)return typeof P=="number"||typeof P=="boolean"?T[A]=P:T[A]=P.clone(),!0;{let E=T[A];if(typeof P=="number"||typeof P=="boolean"){if(E!==P)return T[A]=P,!0}else if(E.equals(P)===!1)return E.copy(P),!0}return!1}function g(b){let M=b.uniforms,x=0,T=16;for(let A=0,E=M.length;A<E;A++){let y=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,R=y.length;S<R;S++){let U=y[S],O=Array.isArray(U.value)?U.value:[U.value];for(let H=0,G=O.length;H<G;H++){let V=O[H],ne=v(V),Z=x%T,oe=Z%ne.boundary,xe=Z+oe;x+=oe,xe!==0&&T-xe<ne.storage&&(x+=T-xe),U.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=ne.storage}}}let P=x%T;return P>0&&(x+=T-P),b.__size=x,b.__cache={},this}function v(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){let M=b.target;M.removeEventListener("dispose",m);let x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Cc=class{constructor(e={}){let{canvas:t=ip(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=qt;let P=0,A=0,E=null,y=-1,S=null,R=new St,U=new St,O=null,H=new Ze(0),G=0,V=t.width,ne=t.height,Z=1,oe=null,xe=null,q=new St(0,0,V,ne),te=new St(0,0,V,ne),ge=!1,W=new gr,ie=!1,pe=!1,he=new vt,Ne=new vt,Xe=new k,He=new St,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function qe(){return E===null?Z:1}let I=i;function Le(C,X){return t.getContext(C,X)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"176"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Se,!1),I===null){let X="webgl2";if(I=Le(X,C),I===null)throw Le(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let _e,Te,le,Ge,Me,w,_,D,L,B,N,ee,ae,ce,ue,J,Ce,me,Ae,ye,Ie,De,Je,F;function fe(){_e=new py(I),_e.init(),De=new X_(I,_e),Te=new oy(I,_e,e,De),le=new G_(I,_e),Te.reverseDepthBuffer&&f&&le.buffers.depth.setReversed(!0),Ge=new vy(I),Me=new P_,w=new W_(I,_e,le,Me,Te,De,Ge),_=new cy(x),D=new dy(x),L=new Sv(I),Je=new ry(I,L),B=new my(I,L,Ge,Je),N=new yy(I,B,L,Ge),Ae=new xy(I,Te,w),J=new ly(Me),ee=new R_(x,_,D,_e,Te,Je,J),ae=new Z_(x,Me),ce=new L_,ue=new k_(_e),me=new sy(x,_,D,le,N,d,l),Ce=new V_(x,N,Te),F=new K_(I,Ge,Te,le),ye=new ay(I,_e,Ge),Ie=new gy(I,_e,Ge),Ge.programs=ee.programs,x.capabilities=Te,x.extensions=_e,x.properties=Me,x.renderLists=ce,x.shadowMap=Ce,x.state=le,x.info=Ge}fe();let j=new Qu(x,I);this.xr=j,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=_e.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=_e.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(C){C!==void 0&&(Z=C,this.setSize(V,ne,!1))},this.getSize=function(C){return C.set(V,ne)},this.setSize=function(C,X,se=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=C,ne=X,t.width=Math.floor(C*Z),t.height=Math.floor(X*Z),se===!0&&(t.style.width=C+"px",t.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(V*Z,ne*Z).floor()},this.setDrawingBufferSize=function(C,X,se){V=C,ne=X,Z=se,t.width=Math.floor(C*se),t.height=Math.floor(X*se),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(q)},this.setViewport=function(C,X,se,re){C.isVector4?q.set(C.x,C.y,C.z,C.w):q.set(C,X,se,re),le.viewport(R.copy(q).multiplyScalar(Z).round())},this.getScissor=function(C){return C.copy(te)},this.setScissor=function(C,X,se,re){C.isVector4?te.set(C.x,C.y,C.z,C.w):te.set(C,X,se,re),le.scissor(U.copy(te).multiplyScalar(Z).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(C){le.setScissorTest(ge=C)},this.setOpaqueSort=function(C){oe=C},this.setTransparentSort=function(C){xe=C},this.getClearColor=function(C){return C.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,se=!0){let re=0;if(C){let K=!1;if(E!==null){let Pe=E.texture.format;K=Pe===Jl||Pe===Kl||Pe===Zl}if(K){let Pe=E.texture.type,ze=Pe===Yn||Pe===Ji||Pe===br||Pe===Sr||Pe===ql||Pe===Yl,Ve=me.getClearColor(),z=me.getClearAlpha(),$=Ve.r,Q=Ve.g,Y=Ve.b;ze?(g[0]=$,g[1]=Q,g[2]=Y,g[3]=z,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=$,v[1]=Q,v[2]=Y,v[3]=z,I.clearBufferiv(I.COLOR,0,v))}else re|=I.COLOR_BUFFER_BIT}X&&(re|=I.DEPTH_BUFFER_BIT),se&&(re|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),me.dispose(),ce.dispose(),ue.dispose(),Me.dispose(),_.dispose(),D.dispose(),N.dispose(),Je.dispose(),F.dispose(),ee.dispose(),j.dispose(),j.removeEventListener("sessionstart",as),j.removeEventListener("sessionend",ki),kn.stop()};function de(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=Ge.autoReset,X=Ce.enabled,se=Ce.autoUpdate,re=Ce.needsUpdate,K=Ce.type;fe(),Ge.autoReset=C,Ce.enabled=X,Ce.autoUpdate=se,Ce.needsUpdate=re,Ce.type=K}function Se(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $e(C){let X=C.target;X.removeEventListener("dispose",$e),it(X)}function it(C){pt(C),Me.remove(C)}function pt(C){let X=Me.get(C).programs;X!==void 0&&(X.forEach(function(se){ee.releaseProgram(se)}),C.isShaderMaterial&&ee.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,se,re,K,Pe){X===null&&(X=tt);let ze=K.isMesh&&K.matrixWorld.determinant()<0,Ve=Ch(C,X,se,re,K);le.setMaterial(re,ze);let z=se.index,$=1;if(re.wireframe===!0){if(z=B.getWireframeAttribute(se),z===void 0)return;$=2}let Q=se.drawRange,Y=se.attributes.position,ve=Q.start*$,Ee=(Q.start+Q.count)*$;Pe!==null&&(ve=Math.max(ve,Pe.start*$),Ee=Math.min(Ee,(Pe.start+Pe.count)*$)),z!==null?(ve=Math.max(ve,0),Ee=Math.min(Ee,z.count)):Y!=null&&(ve=Math.max(ve,0),Ee=Math.min(Ee,Y.count));let ke=Ee-ve;if(ke<0||ke===1/0)return;Je.setup(K,re,Ve,se,z);let We,Ue=ye;if(z!==null&&(We=L.get(z),Ue=Ie,Ue.setIndex(We)),K.isMesh)re.wireframe===!0?(le.setLineWidth(re.wireframeLinewidth*qe()),Ue.setMode(I.LINES)):Ue.setMode(I.TRIANGLES);else if(K.isLine){let be=re.linewidth;be===void 0&&(be=1),le.setLineWidth(be*qe()),K.isLineSegments?Ue.setMode(I.LINES):K.isLineLoop?Ue.setMode(I.LINE_LOOP):Ue.setMode(I.LINE_STRIP)}else K.isPoints?Ue.setMode(I.POINTS):K.isSprite&&Ue.setMode(I.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)qa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ue.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))Ue.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let be=K._multiDrawStarts,Ye=K._multiDrawCounts,Be=K._multiDrawCount,ct=z?L.get(z).bytesPerElement:1,ut=Me.get(re).currentProgram.getUniforms();for(let ft=0;ft<Be;ft++)ut.setValue(I,"_gl_DrawID",ft),Ue.render(be[ft]/ct,Ye[ft])}else if(K.isInstancedMesh)Ue.renderInstances(ve,ke,K.count);else if(se.isInstancedBufferGeometry){let be=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ye=Math.min(se.instanceCount,be);Ue.renderInstances(ve,ke,Ye)}else Ue.render(ve,ke)};function nt(C,X,se){C.transparent===!0&&C.side===Gt&&C.forceSinglePass===!1?(C.side=on,C.needsUpdate=!0,Ys(C,X,se),C.side=bi,C.needsUpdate=!0,Ys(C,X,se),C.side=Gt):Ys(C,X,se)}this.compile=function(C,X,se=null){se===null&&(se=C),p=ue.get(se),p.init(X),M.push(p),se.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),C!==se&&C.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let re=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Pe=K.material;if(Pe)if(Array.isArray(Pe))for(let ze=0;ze<Pe.length;ze++){let Ve=Pe[ze];nt(Ve,se,K),re.add(Ve)}else nt(Pe,se,K),re.add(Pe)}),p=M.pop(),re},this.compileAsync=function(C,X,se=null){let re=this.compile(C,X,se);return new Promise(K=>{function Pe(){if(re.forEach(function(ze){Me.get(ze).currentProgram.isReady()&&re.delete(ze)}),re.size===0){K(C);return}setTimeout(Pe,10)}_e.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Pt=null;function un(C){Pt&&Pt(C)}function as(){kn.stop()}function ki(){kn.start()}let kn=new Np;kn.setAnimationLoop(un),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(C){Pt=C,j.setAnimationLoop(C),C===null?kn.stop():kn.start()},j.addEventListener("sessionstart",as),j.addEventListener("sessionend",ki),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(X),X=j.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,X,E),p=ue.get(C,M.length),p.init(X),M.push(p),Ne.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),W.setFromProjectionMatrix(Ne),pe=this.localClippingEnabled,ie=J.init(this.clippingPlanes,pe),m=ce.get(C,b.length),m.init(),b.push(m),j.enabled===!0&&j.isPresenting===!0){let Pe=x.xr.getDepthSensingMesh();Pe!==null&&On(Pe,X,-1/0,x.sortObjects)}On(C,X,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(oe,xe),je=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,je&&me.addToRenderList(m,C),this.info.render.frame++,ie===!0&&J.beginShadows();let se=p.state.shadowsArray;Ce.render(se,C,X),ie===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=m.opaque,K=m.transmissive;if(p.setupLights(),X.isArrayCamera){let Pe=X.cameras;if(K.length>0)for(let ze=0,Ve=Pe.length;ze<Ve;ze++){let z=Pe[ze];yn(re,K,C,z)}je&&me.render(C);for(let ze=0,Ve=Pe.length;ze<Ve;ze++){let z=Pe[ze];os(m,C,z,z.viewport)}}else K.length>0&&yn(re,K,C,X),je&&me.render(C),os(m,C,X);E!==null&&A===0&&(w.updateMultisampleRenderTarget(E),w.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(x,C,X),Je.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],ie===!0&&J.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function On(C,X,se,re){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||W.intersectsSprite(C)){re&&He.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ne);let ze=N.update(C),Ve=C.material;Ve.visible&&m.push(C,ze,Ve,se,He.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||W.intersectsObject(C))){let ze=N.update(C),Ve=C.material;if(re&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),He.copy(C.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),He.copy(ze.boundingSphere.center)),He.applyMatrix4(C.matrixWorld).applyMatrix4(Ne)),Array.isArray(Ve)){let z=ze.groups;for(let $=0,Q=z.length;$<Q;$++){let Y=z[$],ve=Ve[Y.materialIndex];ve&&ve.visible&&m.push(C,ze,ve,se,He.z,Y)}}else Ve.visible&&m.push(C,ze,Ve,se,He.z,null)}}let Pe=C.children;for(let ze=0,Ve=Pe.length;ze<Ve;ze++)On(Pe[ze],X,se,re)}function os(C,X,se,re){let K=C.opaque,Pe=C.transmissive,ze=C.transparent;p.setupLightsView(se),ie===!0&&J.setGlobalState(x.clippingPlanes,se),re&&le.viewport(R.copy(re)),K.length>0&&mi(K,X,se),Pe.length>0&&mi(Pe,X,se),ze.length>0&&mi(ze,X,se),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function yn(C,X,se,re){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[re.id]===void 0&&(p.state.transmissionRenderTarget[re.id]=new Ht(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?mn:Yn,minFilter:Pn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let Pe=p.state.transmissionRenderTarget[re.id],ze=re.viewport||R;Pe.setSize(ze.z*x.transmissionResolutionScale,ze.w*x.transmissionResolutionScale);let Ve=x.getRenderTarget();x.setRenderTarget(Pe),x.getClearColor(H),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),je&&me.render(se);let z=x.toneMapping;x.toneMapping=qn;let $=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),p.setupLightsView(re),ie===!0&&J.setGlobalState(x.clippingPlanes,re),mi(C,se,re),w.updateMultisampleRenderTarget(Pe),w.updateRenderTargetMipmap(Pe),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Q=!1;for(let Y=0,ve=X.length;Y<ve;Y++){let Ee=X[Y],ke=Ee.object,We=Ee.geometry,Ue=Ee.material,be=Ee.group;if(Ue.side===Gt&&ke.layers.test(re.layers)){let Ye=Ue.side;Ue.side=on,Ue.needsUpdate=!0,qs(ke,se,re,We,Ue,be),Ue.side=Ye,Ue.needsUpdate=!0,Q=!0}}Q===!0&&(w.updateMultisampleRenderTarget(Pe),w.updateRenderTargetMipmap(Pe))}x.setRenderTarget(Ve),x.setClearColor(H,G),$!==void 0&&(re.viewport=$),x.toneMapping=z}function mi(C,X,se){let re=X.isScene===!0?X.overrideMaterial:null;for(let K=0,Pe=C.length;K<Pe;K++){let ze=C[K],Ve=ze.object,z=ze.geometry,$=ze.group,Q=ze.material;Q.allowOverride===!0&&re!==null&&(Q=re),Ve.layers.test(se.layers)&&qs(Ve,X,se,z,Q,$)}}function qs(C,X,se,re,K,Pe){C.onBeforeRender(x,X,se,re,K,Pe),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(x,X,se,re,C,Pe),K.transparent===!0&&K.side===Gt&&K.forceSinglePass===!1?(K.side=on,K.needsUpdate=!0,x.renderBufferDirect(se,X,re,K,C,Pe),K.side=bi,K.needsUpdate=!0,x.renderBufferDirect(se,X,re,K,C,Pe),K.side=Gt):x.renderBufferDirect(se,X,re,K,C,Pe),C.onAfterRender(x,X,se,re,K,Pe)}function Ys(C,X,se){X.isScene!==!0&&(X=tt);let re=Me.get(C),K=p.state.lights,Pe=p.state.shadowsArray,ze=K.state.version,Ve=ee.getParameters(C,K.state,Pe,X,se),z=ee.getProgramCacheKey(Ve),$=re.programs;re.environment=C.isMeshStandardMaterial?X.environment:null,re.fog=X.fog,re.envMap=(C.isMeshStandardMaterial?D:_).get(C.envMap||re.environment),re.envMapRotation=re.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,$===void 0&&(C.addEventListener("dispose",$e),$=new Map,re.programs=$);let Q=$.get(z);if(Q!==void 0){if(re.currentProgram===Q&&re.lightsStateVersion===ze)return Mo(C,Ve),Q}else Ve.uniforms=ee.getUniforms(C),C.onBeforeCompile(Ve,x),Q=ee.acquireProgram(Ve,z),$.set(z,Q),re.uniforms=Ve.uniforms;let Y=re.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Y.clippingPlanes=J.uniform),Mo(C,Ve),re.needsLights=Hr(C),re.lightsStateVersion=ze,re.needsLights&&(Y.ambientLightColor.value=K.state.ambient,Y.lightProbe.value=K.state.probe,Y.directionalLights.value=K.state.directional,Y.directionalLightShadows.value=K.state.directionalShadow,Y.spotLights.value=K.state.spot,Y.spotLightShadows.value=K.state.spotShadow,Y.rectAreaLights.value=K.state.rectArea,Y.ltc_1.value=K.state.rectAreaLTC1,Y.ltc_2.value=K.state.rectAreaLTC2,Y.pointLights.value=K.state.point,Y.pointLightShadows.value=K.state.pointShadow,Y.hemisphereLights.value=K.state.hemi,Y.directionalShadowMap.value=K.state.directionalShadowMap,Y.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Y.spotShadowMap.value=K.state.spotShadowMap,Y.spotLightMatrix.value=K.state.spotLightMatrix,Y.spotLightMap.value=K.state.spotLightMap,Y.pointShadowMap.value=K.state.pointShadowMap,Y.pointShadowMatrix.value=K.state.pointShadowMatrix),re.currentProgram=Q,re.uniformsList=null,Q}function _o(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=Er.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Mo(C,X){let se=Me.get(C);se.outputColorSpace=X.outputColorSpace,se.batching=X.batching,se.batchingColor=X.batchingColor,se.instancing=X.instancing,se.instancingColor=X.instancingColor,se.instancingMorph=X.instancingMorph,se.skinning=X.skinning,se.morphTargets=X.morphTargets,se.morphNormals=X.morphNormals,se.morphColors=X.morphColors,se.morphTargetsCount=X.morphTargetsCount,se.numClippingPlanes=X.numClippingPlanes,se.numIntersection=X.numClipIntersection,se.vertexAlphas=X.vertexAlphas,se.vertexTangents=X.vertexTangents,se.toneMapping=X.toneMapping}function Ch(C,X,se,re,K){X.isScene!==!0&&(X=tt),w.resetTextureUnits();let Pe=X.fog,ze=re.isMeshStandardMaterial?X.environment:null,Ve=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:gs,z=(re.isMeshStandardMaterial?D:_).get(re.envMap||ze),$=re.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Q=!!se.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Y=!!se.morphAttributes.position,ve=!!se.morphAttributes.normal,Ee=!!se.morphAttributes.color,ke=qn;re.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ke=x.toneMapping);let We=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Ue=We!==void 0?We.length:0,be=Me.get(re),Ye=p.state.lights;if(ie===!0&&(pe===!0||C!==S)){let Wt=C===S&&re.id===y;J.setState(re,C,Wt)}let Be=!1;re.version===be.__version?(be.needsLights&&be.lightsStateVersion!==Ye.state.version||be.outputColorSpace!==Ve||K.isBatchedMesh&&be.batching===!1||!K.isBatchedMesh&&be.batching===!0||K.isBatchedMesh&&be.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&be.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&be.instancing===!1||!K.isInstancedMesh&&be.instancing===!0||K.isSkinnedMesh&&be.skinning===!1||!K.isSkinnedMesh&&be.skinning===!0||K.isInstancedMesh&&be.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&be.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&be.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&be.instancingMorph===!1&&K.morphTexture!==null||be.envMap!==z||re.fog===!0&&be.fog!==Pe||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==J.numPlanes||be.numIntersection!==J.numIntersection)||be.vertexAlphas!==$||be.vertexTangents!==Q||be.morphTargets!==Y||be.morphNormals!==ve||be.morphColors!==Ee||be.toneMapping!==ke||be.morphTargetsCount!==Ue)&&(Be=!0):(Be=!0,be.__version=re.version);let ct=be.currentProgram;Be===!0&&(ct=Ys(re,X,K));let ut=!1,ft=!1,Cn=!1,gt=ct.getUniforms(),fn=be.uniforms;if(le.useProgram(ct.program)&&(ut=!0,ft=!0,Cn=!0),re.id!==y&&(y=re.id,ft=!0),ut||S!==C){le.buffers.depth.getReversed()?(he.copy(C.projectionMatrix),rp(he),ap(he),gt.setValue(I,"projectionMatrix",he)):gt.setValue(I,"projectionMatrix",C.projectionMatrix),gt.setValue(I,"viewMatrix",C.matrixWorldInverse);let Xt=gt.map.cameraPosition;Xt!==void 0&&Xt.setValue(I,Xe.setFromMatrixPosition(C.matrixWorld)),Te.logarithmicDepthBuffer&&gt.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&gt.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,ft=!0,Cn=!0)}if(K.isSkinnedMesh){gt.setOptional(I,K,"bindMatrix"),gt.setOptional(I,K,"bindMatrixInverse");let Wt=K.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),gt.setValue(I,"boneTexture",Wt.boneTexture,w))}K.isBatchedMesh&&(gt.setOptional(I,K,"batchingTexture"),gt.setValue(I,"batchingTexture",K._matricesTexture,w),gt.setOptional(I,K,"batchingIdTexture"),gt.setValue(I,"batchingIdTexture",K._indirectTexture,w),gt.setOptional(I,K,"batchingColorTexture"),K._colorsTexture!==null&&gt.setValue(I,"batchingColorTexture",K._colorsTexture,w));let dn=se.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&Ae.update(K,se,ct),(ft||be.receiveShadow!==K.receiveShadow)&&(be.receiveShadow=K.receiveShadow,gt.setValue(I,"receiveShadow",K.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(fn.envMap.value=z,fn.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&X.environment!==null&&(fn.envMapIntensity.value=X.environmentIntensity),ft&&(gt.setValue(I,"toneMappingExposure",x.toneMappingExposure),be.needsLights&&Rh(fn,Cn),Pe&&re.fog===!0&&ae.refreshFogUniforms(fn,Pe),ae.refreshMaterialUniforms(fn,re,Z,ne,p.state.transmissionRenderTarget[C.id]),Er.upload(I,_o(be),fn,w)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Er.upload(I,_o(be),fn,w),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&gt.setValue(I,"center",K.center),gt.setValue(I,"modelViewMatrix",K.modelViewMatrix),gt.setValue(I,"normalMatrix",K.normalMatrix),gt.setValue(I,"modelMatrix",K.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let Wt=re.uniformsGroups;for(let Xt=0,Wr=Wt.length;Xt<Wr;Xt++){let ls=Wt[Xt];F.update(ls,ct),F.bind(ls,ct)}}return ct}function Rh(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function Hr(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,X,se){let re=Me.get(C);re.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Me.get(C.texture).__webglTexture=X,Me.get(C.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:se,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let se=Me.get(C);se.__webglFramebuffer=X,se.__useDefaultFramebuffer=X===void 0};let Gr=I.createFramebuffer();this.setRenderTarget=function(C,X=0,se=0){E=C,P=X,A=se;let re=!0,K=null,Pe=!1,ze=!1;if(C){let z=Me.get(C);if(z.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(I.FRAMEBUFFER,null),re=!1;else if(z.__webglFramebuffer===void 0)w.setupRenderTarget(C);else if(z.__hasExternalTextures)w.rebindTextures(C,Me.get(C.texture).__webglTexture,Me.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Y=C.depthTexture;if(z.__boundDepthTexture!==Y){if(Y!==null&&Me.has(Y)&&(C.width!==Y.image.width||C.height!==Y.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(C)}}let $=C.texture;($.isData3DTexture||$.isDataArrayTexture||$.isCompressedArrayTexture)&&(ze=!0);let Q=Me.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Q[X])?K=Q[X][se]:K=Q[X],Pe=!0):C.samples>0&&w.useMultisampledRTT(C)===!1?K=Me.get(C).__webglMultisampledFramebuffer:Array.isArray(Q)?K=Q[se]:K=Q,R.copy(C.viewport),U.copy(C.scissor),O=C.scissorTest}else R.copy(q).multiplyScalar(Z).floor(),U.copy(te).multiplyScalar(Z).floor(),O=ge;if(se!==0&&(K=Gr),le.bindFramebuffer(I.FRAMEBUFFER,K)&&re&&le.drawBuffers(C,K),le.viewport(R),le.scissor(U),le.setScissorTest(O),Pe){let z=Me.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+X,z.__webglTexture,se)}else if(ze){let z=Me.get(C.texture),$=X;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,z.__webglTexture,se,$)}else if(C!==null&&se!==0){let z=Me.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,z.__webglTexture,se)}y=-1},this.readRenderTargetPixels=function(C,X,se,re,K,Pe,ze){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(Ve=Ve[ze]),Ve){le.bindFramebuffer(I.FRAMEBUFFER,Ve);try{let z=C.texture,$=z.format,Q=z.type;if(!Te.textureFormatReadable($)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Q)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-re&&se>=0&&se<=C.height-K&&I.readPixels(X,se,re,K,De.convert($),De.convert(Q),Pe)}finally{let z=E!==null?Me.get(E).__webglFramebuffer:null;le.bindFramebuffer(I.FRAMEBUFFER,z)}}},this.readRenderTargetPixelsAsync=async function(C,X,se,re,K,Pe,ze){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ze!==void 0&&(Ve=Ve[ze]),Ve)if(X>=0&&X<=C.width-re&&se>=0&&se<=C.height-K){le.bindFramebuffer(I.FRAMEBUFFER,Ve);let z=C.texture,$=z.format,Q=z.type;if(!Te.textureFormatReadable($))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Q))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Y=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Y),I.bufferData(I.PIXEL_PACK_BUFFER,Pe.byteLength,I.STREAM_READ),I.readPixels(X,se,re,K,De.convert($),De.convert(Q),0);let ve=E!==null?Me.get(E).__webglFramebuffer:null;le.bindFramebuffer(I.FRAMEBUFFER,ve);let Ee=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await sp(I,Ee,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Y),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Pe),I.deleteBuffer(Y),I.deleteSync(Ee),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,se=0){let re=Math.pow(2,-se),K=Math.floor(C.image.width*re),Pe=Math.floor(C.image.height*re),ze=X!==null?X.x:0,Ve=X!==null?X.y:0;w.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,se,0,0,ze,Ve,K,Pe),le.unbindTexture()};let bo=I.createFramebuffer(),Ph=I.createFramebuffer();this.copyTextureToTexture=function(C,X,se=null,re=null,K=0,Pe=null){Pe===null&&(K!==0?(qa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Pe=K,K=0):Pe=0);let ze,Ve,z,$,Q,Y,ve,Ee,ke,We=C.isCompressedTexture?C.mipmaps[Pe]:C.image;if(se!==null)ze=se.max.x-se.min.x,Ve=se.max.y-se.min.y,z=se.isBox3?se.max.z-se.min.z:1,$=se.min.x,Q=se.min.y,Y=se.isBox3?se.min.z:0;else{let dn=Math.pow(2,-K);ze=Math.floor(We.width*dn),Ve=Math.floor(We.height*dn),C.isDataArrayTexture?z=We.depth:C.isData3DTexture?z=Math.floor(We.depth*dn):z=1,$=0,Q=0,Y=0}re!==null?(ve=re.x,Ee=re.y,ke=re.z):(ve=0,Ee=0,ke=0);let Ue=De.convert(X.format),be=De.convert(X.type),Ye;X.isData3DTexture?(w.setTexture3D(X,0),Ye=I.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(w.setTexture2DArray(X,0),Ye=I.TEXTURE_2D_ARRAY):(w.setTexture2D(X,0),Ye=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,X.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,X.unpackAlignment);let Be=I.getParameter(I.UNPACK_ROW_LENGTH),ct=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ut=I.getParameter(I.UNPACK_SKIP_PIXELS),ft=I.getParameter(I.UNPACK_SKIP_ROWS),Cn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,We.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,We.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,$),I.pixelStorei(I.UNPACK_SKIP_ROWS,Q),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Y);let gt=C.isDataArrayTexture||C.isData3DTexture,fn=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let dn=Me.get(C),Wt=Me.get(X),Xt=Me.get(dn.__renderTarget),Wr=Me.get(Wt.__renderTarget);le.bindFramebuffer(I.READ_FRAMEBUFFER,Xt.__webglFramebuffer),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,Wr.__webglFramebuffer);for(let ls=0;ls<z;ls++)gt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Me.get(C).__webglTexture,K,Y+ls),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Me.get(X).__webglTexture,Pe,ke+ls)),I.blitFramebuffer($,Q,ze,Ve,ve,Ee,ze,Ve,I.DEPTH_BUFFER_BIT,I.NEAREST);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||Me.has(C)){let dn=Me.get(C),Wt=Me.get(X);le.bindFramebuffer(I.READ_FRAMEBUFFER,bo),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ph);for(let Xt=0;Xt<z;Xt++)gt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dn.__webglTexture,K,Y+Xt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,dn.__webglTexture,K),fn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Wt.__webglTexture,Pe,ke+Xt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Wt.__webglTexture,Pe),K!==0?I.blitFramebuffer($,Q,ze,Ve,ve,Ee,ze,Ve,I.COLOR_BUFFER_BIT,I.NEAREST):fn?I.copyTexSubImage3D(Ye,Pe,ve,Ee,ke+Xt,$,Q,ze,Ve):I.copyTexSubImage2D(Ye,Pe,ve,Ee,$,Q,ze,Ve);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else fn?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(Ye,Pe,ve,Ee,ke,ze,Ve,z,Ue,be,We.data):X.isCompressedArrayTexture?I.compressedTexSubImage3D(Ye,Pe,ve,Ee,ke,ze,Ve,z,Ue,We.data):I.texSubImage3D(Ye,Pe,ve,Ee,ke,ze,Ve,z,Ue,be,We):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Pe,ve,Ee,ze,Ve,Ue,be,We.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Pe,ve,Ee,We.width,We.height,Ue,We.data):I.texSubImage2D(I.TEXTURE_2D,Pe,ve,Ee,ze,Ve,Ue,be,We);I.pixelStorei(I.UNPACK_ROW_LENGTH,Be),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ct),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ut),I.pixelStorei(I.UNPACK_SKIP_ROWS,ft),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Cn),Pe===0&&X.generateMipmaps&&I.generateMipmap(Ye),le.unbindTexture()},this.copyTextureToTexture3D=function(C,X,se=null,re=null,K=0){return qa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,X,se,re,K)},this.initRenderTarget=function(C){Me.get(C).__webglFramebuffer===void 0&&w.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?w.setTextureCube(C,0):C.isData3DTexture?w.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?w.setTexture2DArray(C,0):w.setTexture2D(C,0),le.unbindTexture()},this.resetState=function(){P=0,A=0,E=null,le.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Pr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var wn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},J_=new Ss(-1,1,1,-1,0,1),tf=class extends mt{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}},j_=new tf,ji=class{constructor(e){this._mesh=new Et(j_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,J_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Pc=class extends wn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ht?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ci.clone(e.uniforms),this.material=new ht({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ji(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var $a=class extends wn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ic=class extends wn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Lc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new we);this._width=i.width,this._height=i.height,t=new Ht(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Pc(Pr),this.copyPass.material.blending=Xn,this.clock=new Ba}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}$a!==void 0&&(a instanceof $a?i=!0:a instanceof Ic&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new we);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Dc=class extends wn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ze}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Vp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ir=class n extends wn{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new we(e.x,e.y):new we(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ht(r,a,{type:mn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ht(r,a,{type:mn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Ht(r,a,{type:mn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Vp;this.highPassUniforms=Ci.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ht({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new we(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ci.clone(Pr.uniforms),this.blendMaterial=new ht({uniforms:this.copyUniforms,vertexShader:Pr.vertexShader,fragmentShader:Pr.fragmentShader,blending:ci,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new At,this._fsQuad=new ji(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new we(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new ht({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new we(.5,.5)},direction:{value:new we(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(e){return new ht({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Ir.BlurDirectionX=new we(1,0);Ir.BlurDirectionY=new we(0,1);var Za={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Uc=class extends wn{constructor(){super(),this.uniforms=Ci.clone(Za.uniforms),this.material=new Da({name:Za.name,uniforms:this.uniforms,vertexShader:Za.vertexShader,fragmentShader:Za.fragmentShader}),this._fsQuad=new ji(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lt.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Nl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Bl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===kl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ol&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ka=[[255,111,216],[56,242,255],[255,225,90],[185,124,255]],es=1.5;function Hp(n,e,t){let i=(e+t)*.5*1.5,s=(t-e)*.5*1.3;return{center:n,inner:i-s,outer:i+s}}var nf=[Hp(-.041,.035,.145),Hp(.229,.019,.093)],Q_=nf.map(({center:n,inner:e,outer:t})=>`vec3(${n.toFixed(5)}, ${e.toFixed(5)}, ${t.toFixed(5)})`);function Tn(n,e=1){let t=(n-Math.floor(n))*Ka.length,i=Math.floor(t),s=t-i,r=s*s*(3-2*s);return`rgba(${Ka[i].map((o,l)=>Math.round(o+r*(Ka[(i+1)%Ka.length][l]-o))).join(",")},${e})`}var Qi=Ka.map(n=>"vec3("+n.map(e=>(e/255).toFixed(5)).join(",")+")"),Fc=`
vec3 opalSpectrum(float phase) {
  float x = fract(phase) * 4.;
  float f = smoothstep(0.,1.,fract(x));
  vec3 stone = x < 1. ? mix(${Qi[0]},${Qi[1]},f)
             : x < 2. ? mix(${Qi[1]},${Qi[2]},f)
             : x < 3. ? mix(${Qi[2]},${Qi[3]},f)
                      : mix(${Qi[3]},${Qi[0]},f);
  return sRGBTransferEOTF(vec4(stone,1.)).rgb;
}
float opalDistance(vec2 uv, vec2 tilt, float time) {
  return .71 * (uv.x + uv.y - 1.) - .76 * tilt.x - .43 * tilt.y - .085 * sin(time*.57);
}
float opalBands(vec2 uv, vec2 tilt, float time, vec3 first, vec3 second) {
  float d = opalDistance(uv,tilt,time);
  float primary = 1. - smoothstep(first.y,first.z,abs(d-first.x));
  float companion = 1. - smoothstep(second.y,second.z,abs(d-second.x));
  float viewZ = sqrt(max(.001,1.-dot(tilt,tilt)));
  vec2 towardsEdge = normalize((uv-.5)*vec2(1.,1.4)+vec2(.0001));
  float incidence = clamp(dot(normalize(vec3(towardsEdge*.74,1.)),normalize(vec3(tilt,viewZ))),0.,1.);
  float fresnel = pow(1.-incidence,3.);
  return max(primary, companion * (.79 + .21*fresnel));
}
float opalGate(vec2 uv, vec2 tilt, float time) {
  return opalBands(uv,tilt,time,vec3(-.037,.035,.145),vec3(.208,.019,.093));
}
float frontOpalGate(vec2 uv, vec2 tilt, float frameTime) {
  return opalBands(uv,tilt,frameTime,${Q_.join(", ")});
}
`;var sf=[[320,95,16],[320,785,15],[92,417,12],[548,417,13],[132,268,8],[508,268,8],[340.3,384.5,6.5],[396.4,427,8]],e2=sf.map(([n,e,t])=>`jewelPin(pixel, vec2(${n.toFixed(2)},${e.toFixed(2)}), ${t.toFixed(1)}, aa)`).join(" + "),Gp=`
float gaussian(float x) { return exp(-x*x); }
float satinWave(float phase) {
  return sin(phase)*(1.-smoothstep(.75,3.1,fwidth(phase)));
}
vec3 ceramicFinish(vec3 ink,vec2 uv,float t) {
  float warp=.017*sin(uv.y*6.2+uv.x*2.8)+.011*cos(uv.x*8.4-uv.y*3.1);
  float d=dot(uv-.5,vec2(.72,.68))+warp-dot(uTilt,vec2(.85,.38))-.10*sin(t*.65);
  float wide=gaussian(d/.22), core=gaussian((d+.027)/.085);
  vec2 pixel=uv*vec2(640.,896.);
  float thread=satinWave(dot(pixel,vec2(.96,-1.38))+warp*64.);
  float silk=satinWave(dot(pixel,vec2(.52,-.72))+1.7*sin(uv.y*8.));
  float sand=satinWave(pixel.x*2.18+sin(pixel.y*1.41))*satinWave(pixel.y*1.89);
  vec2 slope=vec2(.09*thread+.046*silk,.042*sand-.062*thread);
  vec3 lamp=normalize(vec3(-.31+uTilt.x,.38+uTilt.y,1.));
  float grain=dot(normalize(vec3(slope,1.)),lamp)-lamp.z;
  vec3 satin=ink*(.985+grain*(.12+.49*wide));
  vec3 nacre=mix(vec3(.74,.90,1.),vec3(1.,.81,.90),smoothstep(-.11,.10,d));
  satin=screenLight(satin,(vec3(.17)*wide+nacre*.16*core)*(.87+.08*thread+.05*silk));

  // Fixed silver grains resolve to about one print pixel, fading at binder size.
  vec2 g=pixel/4.8, id=floor(g);
  vec2 off=(fract(g)-(.20+.60*vec2(hash(id),hash(id+31.))))*4.8;
  vec2 footprint=fwidth(pixel);
  float aa=clamp(max(footprint.x,footprint.y)*.5,.16,1.);
  float dust=(1.-smoothstep(max(0.,.46-aa),.46+aa,length(off)))*step(.45,hash(id+61.));
  return satin+vec3(.16,.164,.168)*dust*wide*core*(1.-smoothstep(.8,2.4,aa*2.));
}
float traceLight(vec2 uv,float time) {
  // Both coordinates increase monotonically along the single engraved signal run.
  float path=(uv.x*640.-58.+308.-(1.-uv.y)*896.)/482.;
  float head=mod(time,4.)/1.35*1.24-.12;
  return gaussian((path-head)/.059);
}
vec4 jewelPin(vec2 pixel,vec2 site,float radius,float aa) {
  vec2 d=pixel-site;
  if(dot(d,d)>radius*radius*6.25) return vec4(0.);
  vec2 uv=vec2(site.x/640.,1.-site.y/896.);
  float cut=.71*(uv.x+uv.y-1.)-dot(uTilt,vec2(.86,.46))-.065*sin(uTime*.51);
  float incidence=max(opalGate(uv,uTilt,uTime),gaussian(cut/.088));
  float flicker=.86+.14*cos(uTime*1.35+dot(site,vec2(.043,.018))+dot(uTilt,vec2(8.,-5.)));
  float gain=pow(incidence*flicker,3.)*(.39+1.25*smoothstep(.03,.31,length(uTilt)));
  vec2 diag=rot2D(.785398)*d;
  float needle=max(.48,aa*.75);
  float rays=gaussian(d.y/needle)*exp(-abs(d.x)/(radius*.68))
            +gaussian(d.x/needle)*exp(-abs(d.y)/(radius*.83));
  rays+=.34*(gaussian(diag.x/needle)*exp(-abs(diag.y)/(radius*.30))
            +gaussian(diag.y/needle)*exp(-abs(diag.x)/(radius*.30)));
  float center=gaussian(length(d)/max(.85,aa));
  vec3 tint=mix(vec3(.94,.98,1.),opalSpectrum(site.x/650.+uTilt.x*.6),.20);
  // A narrow refracted shoulder gives even white-on-porcelain needles a visible edge.
  float shoulder=gaussian((d.y-.90)/needle)*exp(-abs(d.x)/(radius*.60))
                +gaussian((d.x+.90)/needle)*exp(-abs(d.y)/(radius*.75));
  return gain*vec4(center*vec3(.98)+tint*rays*.82,shoulder*.20);
}
vec4 settingFlares(vec2 uv) {
  vec2 pixel=vec2(uv.x,1.-uv.y)*vec2(640.,896.);
  vec2 footprint=fwidth(pixel);
  float aa=clamp(max(footprint.x,footprint.y)*.55,.28,1.3);
  return ${e2};
}
`,Wp=`
uniform sampler2D machiningMap;

float stripDistance(float phase) { return fract(phase+.5)-.5; }
float pinCross(vec2 offset, float aa) {
  vec2 d=abs(offset);
  float needle=max(.55,aa*.67);
  return gaussian(d.x/needle)*exp(-d.y/4.2)+gaussian(d.y/needle)*exp(-d.x/4.2);
}
vec3 machinedPerimeter(vec3 original, vec3 ink, vec3 ceramic, vec2 uv, float time) {
  vec4 tool=texture2D(machiningMap,uv);
  vec2 pixel=vec2(uv.x,1.-uv.y)*vec2(640.,896.);
  vec2 corner=min(pixel,vec2(640.,896.)-pixel);
  vec2 grainUV=(uv-.5)*vec2(1.,1.4);
  float angle=tool.g*3.14159265;
  vec2 axis=vec2(cos(angle),sin(angle));
  // The continuous bezel follows its cut, including the 45-degree mitres.
  if(tool.g>.995) {
    axis=corner.x<corner.y ? vec2(0.,1.) : vec2(1.,0.);
    if(max(corner.x,corner.y)-1.8*min(corner.x,corner.y)<16.)
      axis=normalize(vec2(sign(grainUV.x*grainUV.y),-1.));
  }
  vec2 across=vec2(-axis.y,axis.x);
#if BACK_DETAIL == 1
  vec2 printStep=1./vec2(640.,896.);
  // One die pixel on each side: the same line has opposite signed slopes on
  // its two shoulders, independent of the card's projected size or rotation.
  vec2 slope=vec2(texture2D(machiningMap,uv+vec2(printStep.x,0.)).r-texture2D(machiningMap,uv-vec2(printStep.x,0.)).r,
                  texture2D(machiningMap,uv+vec2(0.,printStep.y)).r-texture2D(machiningMap,uv-vec2(0.,printStep.y)).r);
#else
  // The smaller binder print recovers the slope of the filtered height sample.
  vec2 dx=dFdx(uv)*vec2(640.,896.), dy=dFdy(uv)*vec2(640.,896.);
  float det=dx.x*dy.y-dx.y*dy.x;
  vec2 slope=abs(det)>.00001 ? 2.*(dFdx(tool.r)*vec2(dy.y,-dy.x)+dFdy(tool.r)*vec2(-dx.y,dx.x))/det : vec2(0.);
#endif
  vec3 normal=normalize(vec3(-3.3*slope,1.));
  vec3 view=normalize(vec3(uTilt,sqrt(max(.001,1.-dot(uTilt,uTilt)))));
  vec2 ray=reflect(-view,normal).xy;
  float along=dot(grainUV,axis), lateral=dot(grainUV,across);
  float phase=along*1.48+lateral*.53+dot(ray,axis)*.72+dot(ray,across)*.43+.085*sin(time*.62);
  float rough=tool.b;
  float valley=gaussian(stripDistance(phase+.035)/(.112+.135*rough));
  float peak=gaussian(stripDistance(phase-.102)/(.024+.082*rough));
  float hair=gaussian(stripDistance(phase*2.14+.24)/(.012+.033*rough));
  float grain=satinWave(lateral*1270.+.8*sin(along*26.))+.38*satinWave(lateral*2530.+along*20.);
  // Linear-light silver valley (#6B778D) next to the narrow white stripbox.
  vec3 metal=mix(vec3(.68,.73,.81),vec3(.147,.184,.266),valley);
  metal*=1.+.031*grain+dot(normal.xy,vec2(-.40,.52))*.55;
  metal+=vec3(.50,.49,.47)*peak+vec3(.24)*hair;
  float recessed=max(1.-smoothstep(.20,.46,tool.r),1.-smoothstep(.13,.45,dot(ink,vec3(.213,.715,.072))));
  metal=mix(metal,ink*(.80+.20*peak)+.035*metal,recessed);
  float bevel=smoothstep(.045,.44,length(slope));
  float shoulder=gaussian((abs(stripDistance(phase-.102))-(.030+.064*rough))/.019);
  float fire=(.30+.82*bevel)*(shoulder+.33*hair)*(.72+.28*(1.-rough))*(1.-recessed);
  vec3 prism=opalSpectrum(along*.87+lateral*.51+dot(ray,vec2(.72,-.40))+.10*time);
  metal=mix(metal,prism*(.68+.36*peak)+vec3(.13),clamp(fire,0.,.79));

  // Only the crowns of the conductors use the polished trace finish. Along
  // each folded bus x+y increases continuously from clasp to crystal.
  float conductor=1.-smoothstep(.066,.145,rough);
  float rail=smoothstep(.91,.99,tool.g);
  float run=(corner.x+corner.y-125.)/393.;
  float head=fract(time*.25+.06*sign(grainUV.x*grainUV.y))*1.46-.19;
  float railPhase=stripDistance(atan(grainUV.y,grainUV.x+.000001)/TAU-time*.129)*2.;
  float distanceToHead=mix(run-head,railPhase,rail);
  float flash=gaussian(distanceToHead/mix(.058,.036,rail));
  float tail=gaussian((distanceToHead+.076)/.065);
  vec3 trail=mix(vec3(.10,.81,1.),vec3(1.,.27,.64),step(0.,grainUV.x*grainUV.y));
  vec3 chrome=metal*(.48+.36*peak)+.06*hair;
  chrome=mix(chrome,trail*.74+vec3(.08),tail*.84);
  metal=mix(metal,chrome+flash*vec3(1.14,1.16,1.20),conductor);
  float pearl=smoothstep(.72,.88,rough);
  vec3 result=mix(metal,ceramic,pearl);
#if BACK_DETAIL == 1
  float aa=clamp(max(fwidth(pixel.x),fwidth(pixel.y)),.36,1.8);
  float pins=pinCross(corner-vec2(31.,113.),aa)+pinCross(corner-vec2(113.,31.),aa)
            +pinCross(corner-vec2(23.,5.),aa);
  result+=vec3(1.04,1.01,.98)*pins*peak*peak;
#endif
  return mix(original,result,tool.a);
}
`;var t2={mirror:[.18,"#d5dbe4"],groove:[.38,"#4e586b"],rail:[.34,"#bec8d6"],satin:[.48,"#cdd5df"],pearl:[.92,"#edf0f6"],facet:[.24,"#f4f6fa"],trace:[.055,"#f6f9ff"],recess:[.52,"#79869a"],etch:[.64,"#66758b"]};function rf(n,e){let t=n,i=n+e;return new Path2D(`M${i} ${t}H${640-i}L${640-t} ${i}V${896-i}L${640-i} ${896-t}H${i}L${t} ${896-i}V${i}Z`)}var n2="M19 37L37 19H104L116 31L99 48H81L48 81V99L31 116L19 104Z",i2="M23 38L38 23H102L109 30L95 44H79L44 79V96L30 109L23 102Z",s2="M38 129L129 38H202L169 71H143L71 143V228L38 261Z",r2="M174 75L207 42H307V68L278 97H202Z",a2="M38 278L75 241V163L108 130H141L96 175V268L58 306V365L38 385Z";function o2(){return[0,1,2].map(n=>{let e=n*8;return new Path2D(`M${50+e} ${75-e}L${104+e} ${129-e}V${167-e}L${154+e} ${217-e}H${185+e}L${218+e} ${250-e}V${300-e}`)})}function af(n,e,t){n.translate(e<0?640:0,t<0?896:0),n.scale(e,t)}function Ds(n,e,t){let i=new Path2D;return i.arc(n,e,t,0,Math.PI*2),i}var Nc;function Xp(){if(Nc)return Nc;let n=new Path2D(n2),e=new Path2D("M0 0H640V896H0Z M320 95L548 417L320 785L92 417Z");for(let t of[1,-1])for(let i of[1,-1])e.addPath(n,new DOMMatrix([t,0,0,i,t<0?640:0,i<0?896:0]));return Nc={clasps:n,cap:new Path2D(i2),exposed:e,lip:rf(8,14),rail:rf(29,31),traces:o2(),plates:[[new Path2D(s2),45],[new Path2D(r2),0],[new Path2D(a2),-45]]},Nc}function of(n,e=!1){n.save(),n.lineJoin="round";let t=(l,c,h=0)=>{let[u,f]=t2[l],d=h==="contour"?255:Math.round((h+180)%180*254/180);return e?`rgb(${Math.round(c*255)},${d},${Math.round(u*255)})`:f};function i(l,c,h,u){n.fillStyle=t(c,h,u),n.fill(l)}function s(l,c,h,u,f){n.strokeStyle=t(h,u,f),n.lineWidth=c,n.stroke(l)}let r=Xp(),a=new Path2D;a.rect(0,0,640,896),i(a,"mirror",.37,"contour");for(let[l,c,h,u]of[[2,14,"facet",.52],[4,14,"mirror",.68],[7,14,"mirror",.78],[12,14,"facet",.73],[14,15,"recess",.43],[15.5,16,"groove",.17],[20.5,18,"recess",.31],[22.5,22,"facet",.58],[25,27,"rail",.65],[33,35,"mirror",.59],[35,36,"groove",.25],[37,37,"pearl",.42]])i(rf(l,c),h,u,"contour");s(r.rail,4.2,"recess",.32,"contour"),s(r.rail,2.3,"trace",.61,"contour");for(let l of[1,-1])for(let c of[1,-1]){n.save(),af(n,l,c);let h=l*c*45;for(let[v,m]of r.plates){let p=m*l*c;s(v,3.4,"recess",.28,p),s(v,1.9,"facet",.52,p),i(v,"satin",.47,p)}let u=new Path2D("M39 388L62 365V326L109 279V192L145 156H185L239 102H282L303 81");s(u,1.8,"recess",.3,h),s(u,.65,"facet",.41,h);for(let[v,m]of r.traces.entries()){let p=v===0?6.1:4.5;s(m,p,"recess",.24,h),s(m,p-1.65,"mirror",.53,h),s(m,p-2.65,"trace",.68,h);let b=v*8,M=Ds(218+b,300-b,3.5-v*.45);i(M,"recess",.3),s(M,1.6,"trace",.62,h)}let f=new Path2D;for(let v=0;v<23;v++){let m=138+v*9,p=v%5===0?6:3;f.moveTo(25,m),f.lineTo(25+p,m)}for(let v=0;v<17;v++){let m=140+v*8;f.moveTo(m,25),f.lineTo(m,v%4===0?31:28)}s(f,1.2,"etch",.39),s(r.clasps,4.8,"groove",.19,h),i(r.clasps,"mirror",.58,h),s(r.cap,3.4,"facet",.76,h),i(r.cap,"satin",.82,-h);let d=Ds(44,44,13.5);i(d,"groove",.16),s(d,1.8,"facet",.78),i(Ds(44,44,10.5),"rail",.56,h),s(Ds(44,44,7),1.4,"recess",.25);let g=new Path2D("M32 44H40 M48 44H56 M44 32V40 M44 48V56");s(g,1.55,"etch",.19),i(Ds(44,44,1.85),"facet",.8);for(let[v,m]of[[86,32],[32,86]])i(Ds(v,m,5.2),"groove",.18),i(Ds(v-.3,m-.5,3.4),"mirror",.62,h),s(new Path2D(`M${v-1.8} ${m+1.8}l3.6 -3.6`),1.45,"groove",.19);n.restore()}let o=new Path2D("M187 836L194 829H446L453 836L446 843H194Z");s(o,2.8,"recess",.28),i(o,"satin",.49),n.font='600 8px Consolas, "Liberation Mono", monospace',n.textAlign="center",n.textBaseline="middle",n.letterSpacing=".60px",n.fillStyle=t("etch",.24),n.fillText("UR // OPAL PRISM FOIL \xB7 LIMITED ARCHIVE",320,836.5),n.restore()}function qp(n,e,t,i){let s=Xp();n.save();let r=n.createConicGradient(i*.24+e*2.4+t,320,448);for(let[a,o]of[[0,"#cbd4e0"],[.12,"#73839b"],[.15,"#fefeff"],[.18,"#b5e3ef"],[.34,"#dae0e8"],[.65,"#78869b"],[.69,"#fffaff"],[.72,"#ead1df"],[1,"#cbd4e0"]])r.addColorStop(a,o);n.lineWidth=6,n.strokeStyle=r,n.stroke(s.lip),n.globalCompositeOperation="soft-light";for(let a of[1,-1])for(let o of[1,-1]){n.save(),af(n,a,o);for(let[l,c]of[...s.plates,[s.cap,-45]]){let h=c/45,u=60+a*e*190+o*t*60,f=n.createLinearGradient(u-54,78-h*54,u+54,78+h*54);for(let[d,g]of[[0,"#f7faff00"],[.33,"#64738a95"],[.48,"#d0dbe5a8"],[.54,"#ffffffed"],[1,"#fafcff18"]])f.addColorStop(d,g);n.fillStyle=f,n.fill(l)}n.restore()}n.globalCompositeOperation="source-over",n.clip(s.exposed,"evenodd"),n.strokeStyle="#fff6f4",n.lineWidth=2,n.setLineDash([36,560]),n.lineDashOffset=-i*115,n.stroke(s.rail);for(let a of[1,-1])for(let o of[1,-1]){n.save(),af(n,a,o),n.strokeStyle=a===o?"#c0efff":"#ffdae7",n.lineWidth=2.6,n.setLineDash([33,410]),n.lineDashOffset=28-i*100;for(let l of s.traces)n.stroke(l);n.restore()}n.restore()}var lf=new Map,ns={start:48,span:480,stagger:.21,silverRate:.26,goldRate:.2},l2={pit:[.92,"#101010","#170b26"],etch:[.86,"#292929","#543a21"],plate:[.76,"#363636","#37203e"],wing:[.64,"#484848","#71502e"],satin:[.43,"#888888","#ac844a"],lip:[.25,"#dddddd","#e8c67d"],edge:[.18,"#eeeeee","#fff0c7"],trace:[.06,"#c3c3c3","#e5bc72"],gem:[.32,"#777777","#813fa8"]};function Ja(n,e,t,i,s){return new Path2D(`M${n+s} ${e}h${t-2*s}l${s} ${s}v${i-2*s}l-${s} ${s}h-${t-2*s}l-${s} -${s}v-${i-2*s}Z`)}function ts(n,e,t){let i=new Path2D;return i.arc(n,e,t,0,Math.PI*2),i}function c2(n){if(lf.has(n))return lf.get(n);let e=n===3,t=[],i=new DOMMatrix,s=1;function r(f,d,g,v=0,m=0){let p=new Path2D;p.addPath(typeof f=="string"?new Path2D(f):f,i);let b=v==="rim"?255:Math.round((v*s+180)%180*254/180),[M,x,T]=l2[d],P=+(i.a<0)+2*+(i.d<0);t.push({path:p,width:m,finish:d,ink:e?T:x,axis:b,corner:P,data:`rgb(${Math.round(g*255)},${b},${Math.round(M*255)})`})}function a(f,d,g,v,m){r(Ja(f,f,640-f*2,896-f*2,d),v,m,"rim",g)}a(11,15,23,"pit",.16),a(8,15,14,"satin",.52),a(8,15,9,"lip",.75),a(4.5,15,1.8,"edge",.65),a(16,16,3.2,"etch",.27),a(e?27:23,24,e?15:10,"pit",.14),a(e?27:23,24,e?10:6.8,"satin",.48),a(e?27:23,24,e?6.8:4.2,e?"lip":"wing",.62),e&&(a(39,28,7.2,"pit",.2),a(39,28,4.3,"satin",.51),a(38,28,1.35,"edge",.66));function o(f,d,g,v){r(f,"pit",.17,v,5.4),r(f,"satin",g-.12,v,2.5),r(f,d,g,v)}function l(f,d,g){r(ts(f,d,g+1.6),"pit",.14),r(ts(f,d,g),"lip",.63),r(ts(f,d,g*.75),"satin",.55,45),r(`M${f-g*.39} ${d}l${g*.2} -${g*.33}h${g*.38}l${g*.2} ${g*.33}l-${g*.2} ${g*.33}h-${g*.38}Z`,"pit",.19)}function c(){r(ts(53,53,15.5),"pit",.2),r(ts(53,53,13.7),"lip",.72);let g=Array.from({length:8},(v,m)=>{let p=(m+.5)*Math.PI/4;return[53+Math.cos(p)*11.7,53+Math.sin(p)*11.7]});for(let v=0;v<8;v++){let[m,p]=g[v],[b,M]=g[(v+1)%8];r(`M${m} ${p}L${b} ${M}L51 50Z`,"gem",.43+.051*v,v*22.5)}r("M49 47L54 46L58 50L56 55L51 57L47 53Z","gem",.84,-38),r("M47 51L49 47L54 46","edge",.76,-38,1)}for(let f of[1,-1])for(let d of[1,-1]){if(s=f*d,i=new DOMMatrix([f,0,0,d,f<0?640:0,d<0?896:0]),e)o("M47 186V140L139 47H291L257 77H164L116 123H109Z","wing",.45,38),o("M47 267L76 228V168L106 140L91 207V276L71 299V356L47 382Z","plate",.42,-58),o("M45 389L72 361V292L90 273V342L80 378V411L64 431H45Z","wing",.46,67),r("M46 391L70 367V386L53 409H46Z","satin",.57,-54),r("M49 418L65 400V379","etch",.29,62,1.8),o("M177 99L203 82H256L287 51H316V80L279 118H199Z","satin",.57,14),r("M201 107H273L302 78","etch",.3,14,1.6),r("M56 161L148 69H190","lip",.6,45,1.4);else{o("M32 153V112L112 32H268L238 61H159L83 138V183L54 212V151Z","plate",.47,43),o("M33 231L89 175V146L143 92H207L183 117H156L114 159V206L70 250V320L33 358Z","wing",.44,-53),r("M34 233L88 179V186L40 236V347L34 354Z","satin",.51,-53),o("M33 371L72 331V282L89 265V325L72 349V404L55 424H33Z","plate",.45,70),r("M35 374L69 339V350L42 380V415H35Z","wing",.54,-70),r("M43 402L62 383 M43 393L62 374 M43 384L62 365","etch",.32,-45,2.4),o("M153 80L190 44H254L266 32H316V67L274 107H180Z","plate",.43,0),r("M157 80L191 46H250L244 52H194L165 82Z","wing",.5,-44);for(let v=0;v<5;v++){let m=212+v*11;r(`M${m} 87l9 -9`,"etch",.32,45,2.2)}r("M35 367L78 324V255L118 215","etch",.23,-53,2)}for(let v=0;v<2;v++){let m=v*11,p=e?`M${66+m} ${60-m}L${122+m} ${116-m}V${151-m}L${162+m} ${191-m}H${190+m}L${212+m} ${213-m}`:`M${55+m} 82V${120-m}L${101+m} ${166-m}V${195-m}L${144+m} ${238-m}H${177+m}L${194+m} ${255-m}`;r(p,"pit",.17,45,8),r(p,"satin",.43,45,5.7),r(p,"trace",.7,45,3.1);let b=(e?212:194)+m,M=(e?213:255)-m;r(ts(b,M,4.8),"pit",.19),r(ts(b,M,3.25),"trace",.62),r(ts(b,M,1.35),"etch",.26)}let g=new Path2D;for(let v=0;v<(e?18:5);v++){let m=(e?144:147)+v*(e?6:12);g.moveTo(m,e?25:20),g.lineTo(m+(e?2:4),e?29:26)}r(g,"pit",.23,45,e?1.2:2.5),e?(o("M15 45L45 15H113L126 29L106 49L85 53L53 85L49 106L29 126L15 113Z","satin",.71,38),r("M18 46L46 18H111L101 28H51L28 51V101L18 111Z","lip",.82,-45),r("M34 96L46 80L81 45L98 33L108 33L90 47L49 89L39 107Z","wing",.51,65),r("M72 35L90 31 M35 72L31 90","edge",.81,45,1.6),c(),l(103,29,4.5),l(29,103,4.5)):(o("M15 37L37 15H95L108 27L86 49H67L49 67V86L27 108L15 95Z","satin",.69,45),r("M19 39L39 19H91L85 25H43L25 43V83L19 90Z","lip",.79,-45),r("M59 33H83 M33 59V83","etch",.29,0,3.3),l(40,40,10.2))}i=new DOMMatrix,s=1;let h=Ja(157,817,326,38,8);o(h,"satin",.56,0),r(Ja(161,820,318,32,6),"lip",.65),r("M178 845H280 M360 845H462","etch",.33,0,1.05),l(168,836,3.5),l(472,836,3.5);let u={cuts:t,title:e?"SSR // IMPERIAL RELIEF FOIL":"SR // OPTICAL DISC EDITION"};return lf.set(n,u),u}function Bc(n,e,t,i){t?(n.strokeStyle=i,n.lineWidth=t,n.stroke(e)):(n.fillStyle=i,n.fill(e))}function kc(n,e,t=!1,i=null){let{cuts:s,title:r}=c2(e);n.save(),n.lineJoin="round";for(let a of s)Bc(n,a.path,a.width,t?a.data:a.ink),i&&i(a);n.font='600 12px Consolas, "Liberation Mono", monospace',n.textAlign="center",n.textBaseline="middle",n.letterSpacing="1.0px",n.fillStyle=t?"rgb(160,0,230)":e===2?"#292929":"#4a2e1a",n.fillText(r,320,832),n.restore()}function Yp(n,e,t,i,s){let r=e===2,a=t*2.2-i*1.3+.08*Math.sin(s*.65),o=n.createConicGradient(a,320,448);for(let[m,p,b]of[[0,"#484848","#7a5a2b"],[.13,"#dddddd","#e8c67d"],[.18,"#ffffff","#fff6dc"],[.27,"#535353","#79603e"],[.54,"#acacac","#cea566"],[.66,"#ffffff","#fff6dc"],[.82,"#454545","#7a5a2b"],[1,"#484848","#7a5a2b"]])o.addColorStop(m,r?p:b);let{start:l,span:c,stagger:h,silverRate:u,goldRate:f}=ns,d=Array.from({length:4},(m,p)=>{let b=(s*(r?u:f)+p*h)%1,M=l+c*(r?b:1-b),x=r?1:-1,T=(M-62*x)/2,P=(M+34*x)/2,A=p%2===1,E=p>=2,y=n.createLinearGradient(A?640-T:T,E?896-T:T,A?640-P:P,E?896-P:P);return y.addColorStop(0,"transparent"),y.addColorStop(.39,r?"#d8d8d84d":"#edc57469"),y.addColorStop(.65,r?"#ffffff":"#fff6dc"),y.addColorStop(1,"transparent"),y}),g=new Map,v=n.globalAlpha;kc(n,e,!1,m=>{if(m.finish==="lip"||m.finish==="trace"||m.finish==="edge")n.globalAlpha=.56*v,Bc(n,m.path,m.width,o),m.finish==="trace"&&(n.globalAlpha=.91*v,Bc(n,m.path,m.width,d[m.corner]));else if(["plate","wing","satin","gem"].includes(m.finish)){if(!g.has(m.axis)){let p=m.axis*Math.PI/254,b=Math.cos(p)*208,M=Math.sin(p)*208,x=n.createLinearGradient(320+(a-1)*b,448+(a-1)*M,320+(a+1)*b,448+(a+1)*M);for(let[T,P]of[[0,"#00000028"],[.29,"#00000052"],[.48,"#ffffff4d"],[.57,"#ffffff12"],[1,"#00000026"]])x.addColorStop(T,P);g.set(m.axis,x)}Bc(n,m.path,m.width,g.get(m.axis))}n.globalAlpha=v})}function $p(n,e,t){n.strokeStyle=t,n.lineWidth=1.8,n.stroke(Ja(8,8,624,880,15)),e===2&&n.stroke(Ja(158,818,324,36,8))}var Lr=`
#ifndef KIRA_CLOCK
#define KIRA_CLOCK uTime
#endif
uniform float uIsFoil, uFoilSweep;

float kiraSweepMask(vec2 uv, out float slash) {
  float ripple=.025*sin(uv.y*16.-KIRA_CLOCK*14.)+.018*cos(uv.x*12.+KIRA_CLOCK*10.);
  float d=dot(uv,vec2(.62,.38))+ripple-mix(-.22,1.28,uFoilSweep);
  float sweepEnvelope=smoothstep(0.,.06,uFoilSweep)*(1.-smoothstep(.90,1.,uFoilSweep));
  slash=uIsFoil*exp(-d*d/.011)*sweepEnvelope;
  return uIsFoil*(1.-smoothstep(-.045,.045,d));
}
vec3 kiraSpectrum(float phase) {
  vec3 tones=.5+.5*cos(6.2831853*(phase+vec3(.01,.34,.68)));
  return mix(vec3(.78,.82,.91),tones,.37);
}
vec3 kiraSlash(vec2 uv, float line) {
  float phase=uv.y*.95-uv.x*.42+sin(uv.y*17.+KIRA_CLOCK*8.)*.09+KIRA_CLOCK*.35;
  vec3 dye=.50+.50*cos(6.28318*(phase+vec3(.0,.67,.33)));
  return dye*dye*line*1.42+vec3(1.65,1.50,1.30)*pow(line,19.);
}
vec3 kiraScreen(vec3 ink, vec3 light) {
  return ink+(1.-min(ink,vec3(1.)))*clamp(light,0.,1.);
}
float kiraHash(vec2 p) {
  vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
  q+=dot(q,q.yzx+19.19);
  return fract((q.x+q.y)*q.z);
}
float kiraStar(vec2 d, float radius, float aa) {
  vec2 q=abs(d)/radius;
  float shape=pow(q.x,.57)+pow(q.y,.57);
  return 1.-smoothstep(1.-aa,1.+aa,shape);
}
vec3 kiraDust(vec2 uv, vec2 grid, vec2 tilt, float time, float density, float fall) {
  vec2 p=uv*grid+vec2(0.,time*fall);
  vec2 cell=floor(p);
  float seed=kiraHash(cell);
  vec2 d=fract(p)-vec2(kiraHash(cell+15.),kiraHash(cell+31.))*.62-.19;
  float radius=.038+.060*seed;
  float aa=clamp(max(fwidth(p.x),fwidth(p.y))/radius,.02,.60);
  float wink=.36+.64*pow(.5+.5*cos(seed*47.+dot(tilt,vec2(7.,-6.))+time*.95),3.);
  return step(density,seed)*kiraStar(d,radius,aa)*wink*kiraSpectrum(seed+dot(tilt,vec2(.64,-.44)));
}
`;function Kn(n){let e=n<2?[[68,112],[607,648],[776,896]]:[[68,112],[747,896]],t=0,i=e.map(([o,l])=>{let c=o-t;return t+=l-o,{start:o,end:l,offset:c}}),s=n<2?596:730,r=n<2?686:813,a={start:s,end:r,offset:s-t-4};return{height:t+4+r-s,hudHeight:t,strips:i,nameStrip:a}}var Kp=4.8,Jp=1.15;function Oc(n,e){if(n<=0)return-1;let t=(n+e%113*.031)%Kp/Jp;return t<=1?t:-1}function Zp(n){let{height:e,strips:t}=Kn(n);return t.map(({start:i,end:s,offset:r})=>`if(row>=${i}. && row<${s}.) ink=texture2D(kiraPrint,vec2(p.x,1.-(row-${r}.)/${e}.));`).join(`
  `)}var jp=(n=!1)=>`
// The atlas packs the small, interchangeable registration and stat strips.
uniform sampler2D kiraPrint;
uniform vec2 uNameSpan;
uniform float uKiraArrival, uAscendProgress, uMaxArrival, uRevealInk, uStatPulse, uFusionFlash;
vec3 ascensionLight(vec2 uv) {
  float p=uAscendProgress;
  float statBand=1.-smoothstep(.08,.16,uv.y);
  vec3 hot=mix(vec3(1.,.73,.21),vec3(.96,.85,1.),step(uStatPulse,0.));
  vec3 hit=hot*abs(uStatPulse)*statBand*.52+vec3(.91,.83,.63)*uFusionFlash;
  if(p<=0. || p>=1.) return hit;
  float live=smoothstep(0.,.10,p)*(1.-smoothstep(.78,1.,p));
  float d=uv.y-mix(-.18,1.2,p);
  float band=exp(-d*d/.016);
  float rim=smoothstep(.82,.97,2.*max(abs(uv.x-.5),abs(uv.y-.5)));
  float streak=pow(.5+.5*cos(uv.x*106.),7.)*exp(-abs(d+.15)*6.);
  return hit+live*(vec3(1.,.77,.20)*(band*.74+streak*.31)+vec3(.98)*band*band*.48+
    mix(vec3(1.,.84,.29),vec3(.68,1.,0.),uMaxArrival)*rim*.65);
}
vec4 kiraOver(vec4 base, vec4 ink) {
  float coverage=ink.a+base.a*(1.-ink.a);
  return vec4((ink.rgb*ink.a+base.rgb*base.a*(1.-ink.a))/max(coverage,.00001),coverage);
}
vec4 kiraFrontInk(vec2 p) {
  if(uIsFoil<.5 && uRevealInk<.5) return vec4(0.);
  float row=(1.-p.y)*896.;
  vec4 ink=vec4(0.);
#if CARD_RANK < 2
  ${Zp(0)}
#else
  ${Zp(2)}
#endif
  ink.rgb=clamp(ink.rgb/max(ink.a,1./255.),0.,1.);
  ink=sRGBTransferEOTF(ink);
  float pulse=pow(.5+.5*cos(6.2831853*(p.x*.74+p.y*.39+dot(uTilt,vec2(.87,-.48))-uTime*.17)),8.);
  float faint=step(.89,uFoilSweep)*pulse${n?"*step(.5,uIsFoil)":""};
  // The printed lettering and counters keep their contrast under the prism.
  ink.rgb=kiraScreen(ink.rgb,ink.rgb*kiraSpectrum(p.x*1.4+uTilt.x)*faint*.45);
  if(uIsFoil>.5 && uFoilSweep>=.96 && uTime>0.) {
    float pass=mod(uTime+seed*.031,${Kp})/${Jp};
#if CARD_RANK < 2
    const float top=${Kn(0).nameStrip.start}., bottom=${Kn(0).nameStrip.end}.;
    const float offset=${Kn(0).nameStrip.offset}., height=${Kn(0).height}.;
#else
    const float top=${Kn(2).nameStrip.start}., bottom=${Kn(2).nameStrip.end}.;
    const float offset=${Kn(2).nameStrip.offset}., height=${Kn(2).height}.;
#endif
    if(pass<=1. && row>=top && row<bottom) {
      float x=(p.x*640.-uNameSpan.x+(row-(top+bottom)*.5)*.24)/max(1.,uNameSpan.y);
      float d=x-mix(-.42,1.42,pass);
      float band=1.-smoothstep(.11,.34,abs(d));
      if(band>0.) {
        float glyph=texture2D(kiraPrint,vec2(p.x,1.-(row-offset)/height)).a;
        vec3 dye=mix(vec3(.40,.94,1.),vec3(.76,.50,1.),smoothstep(-.20,.0,d));
        dye=mix(dye,vec3(1.,.53,.78),smoothstep(.0,.15,d));
        dye=mix(dye,vec3(1.,.96,.77),1.-smoothstep(.0,.07,abs(d+.08)));
        ink=kiraOver(ink,vec4(sRGBTransferEOTF(vec4(dye,1.)).rgb,glyph*band));
      }
    }
  }
  return ink;
}
float kiraRake(vec2 uv) {
  return dot(uv-.5,vec2(.86,.58))-dot(uTilt,vec2(.80,-.62))+.10*sin(uTime*.65);
}
float kiraArrival(vec2 uv) {
  float front=mix(-.04,1.04,uKiraArrival);
  float d=(dot(uv,vec2(.65,.35))-front)/.052;
  float edge=1.-smoothstep(.012,.18,borderDistance(uv));
  return exp(-d*d)*sin(3.14159265*uKiraArrival)*(.12+.33*edge);
}
`,Qp=jp(),em=jp(!0);function Us(n,e,t){let i=n[e]??0,s=n[e==="atk"?"normalAtk":"normalHp"]??i,r=Math.max(0,Math.min(1,(t-.35)/.65));return Math.round(s+(i-s)*r*r*(3-2*r))}function ui(n,e,t,i){let s=-.1+1.2*i,r=a=>(s-(1-a)*.35)/.65*e;n.beginPath(),n.moveTo(0,0),n.lineTo(r(0),0),n.lineTo(r(1),t),n.lineTo(0,t),n.closePath(),n.clip()}function ja(n,e,t,i){if(i<=0||i>=1)return;let s=-.1+1.2*i,r=o=>(s-(1-o)*.35)/.65*e,a=n.createLinearGradient(r(0),0,r(1),t);for(let[o,l]of[[0,"#f9d6ff"],[.24,"#e5ffff"],[.53,"#fff8d9"],[.78,"#d0e4ff"],[1,"#f9deff"]])a.addColorStop(o,l);n.save(),n.shadowColor="#e3d4ff",n.shadowBlur=12,n.globalAlpha*=Math.min(1,i*12,(1-i)*12),n.strokeStyle=a,n.lineWidth=e*.15,n.beginPath(),n.moveTo(r(0),0),n.lineTo(r(1),t),n.stroke(),n.lineWidth=e*.017,n.strokeStyle="#fffafa",n.stroke(),n.restore()}function Pi(n,e,t,i,s){n.beginPath(),n.moveTo(e,t-i),n.quadraticCurveTo(e+i*.16,t-i*.16,e+i*.75,t),n.quadraticCurveTo(e+i*.16,t+i*.16,e,t+i),n.quadraticCurveTo(e-i*.16,t+i*.16,e-i*.75,t),n.quadraticCurveTo(e-i*.16,t-i*.16,e,t-i),n.fillStyle=s,n.fill()}var Jn=320,In=434,Fs=44,fi=199,tm=4.25,zc=2*Math.PI,Qa;function cf(){if(!Qa){Qa=new Path2D;for(let n=Fs;n<=fi;n+=tm)Qa.moveTo(Jn+n,In),Qa.arc(Jn,In,n,0,zc)}return Qa}function nm(n){let e=n.createRadialGradient(Jn,In,Fs,Jn,In,fi);e.addColorStop(0,"#15181e"),e.addColorStop(.86,"#21262e"),e.addColorStop(1,"#12151a"),n.beginPath(),n.arc(Jn,In,fi,0,zc),n.fillStyle=e,n.fill(),n.strokeStyle="#69707c",n.lineWidth=1,n.stroke(),n.strokeStyle="#424853",n.lineWidth=.8,n.stroke(cf())}function im(n,e,t,i,s){let r=.37+e*2.4-t*1.65+.17*i;n.save(),n.beginPath(),n.arc(Jn,In,fi,0,zc),n.moveTo(Jn+Fs,In),n.arc(Jn,In,Fs,0,zc),n.clip("evenodd");let a=n.createConicGradient(-r,Jn,In);for(let o of[0,.5])for(let[l,c]of[[0,"#e4e8ef86"],[.022,"#d3d7dd48"],[.09,"#ffffff00"],[.41,"#ffffff00"],[.478,"#d3d7dd48"],[.5,"#e4e8ef86"]])a.addColorStop(o+l,c);if(n.fillStyle=a,n.fillRect(Jn-fi,In-fi,fi*2,fi*2),n.strokeStyle=a,n.lineWidth=1.3,n.stroke(cf()),s>0){ui(n,640,896,s);let o=n.createConicGradient(-r,Jn,In);for(let l of[0,.5])for(let[c,h]of[[0,"#ffffff00"],[.018,"#ffcbe6"],[.04,"#9de5eb"],[.055,"#f7deb1"],[.076,"#c6b3ee"],[.1,"#ffffff00"],[.4,"#ffffff00"],[.424,"#c6b3ee"],[.445,"#f7deb1"],[.46,"#9de5eb"],[.482,"#ffcbe6"],[.5,"#ffffff00"]])o.addColorStop(l+c,h);n.strokeStyle=o,n.globalAlpha=.56,n.stroke(cf())}n.restore()}var sm=`
// q is in card widths, centered on the rotor. m.r registers the raised metal
// and m.b the six innermost bevels.
vec3 srBackFinish(vec3 ink, vec4 m, vec2 uv, float rake, float brush, float relief) {
  vec2 q=(uv-vec2(.5,${1-In/896}))*vec2(1.,1.4);
  float r=length(q), px=r*640.;
  vec2 radial=q/max(r,.00001);
  float axis=.37+dot(uTilt,vec2(2.4,-1.65))+.17*uTime;
  float incidence=abs(dot(radial,vec2(cos(axis),sin(axis))));
  float fan=pow(incidence,10.), peak=pow(incidence,66.);
  float trackPhase=(px-${Fs}.)*TAU/${tm};
  float groove=.5+.5*cos(trackPhase)*(1.-smoothstep(1.,3.14,fwidth(trackPhase)));
  float disc=smoothstep(${Fs-1}.,${Fs+2}.,px)*(1.-smoothstep(${fi-2}.,${fi}.,px))
             *(1.-smoothstep(.02,.22,m.r));
  vec3 white=vec3(.95,.965,.99);
  float polish=exp(-abs(rake+.075*sin(uTime*.56))*11.);
  vec3 color=ink*(1.-.24*m.r*(1.-polish));
  color+=white*(fan*(.052+.10*groove)+peak*(.08+.17*groove))*disc;
  color+=white*((.03+.42*polish)*m.r*(.72+.28*brush)+(.055+.20*polish)*relief);
#if BACK_DETAIL == 1
  float sector=floor(atan(q.x,q.y+.000001)*6./TAU+.5);
  float ignition=pow(.5+.5*cos(TAU*(sector/6.-uTime*.32)),4.);
  color+=white*m.b*(.06+.68*ignition);
  float hex=max(abs(q.x),dot(abs(q),vec2(.5,.866)));
  color+=white*(.26*lineAt(hex-.163,.0018)+.085*lineAt(hex-.178,.001));
#endif
  if(uIsFoil>.01) {
    float slash;
    float coat=kiraSweepMask(uv,slash);
    float spread=abs(dot(radial,vec2(-sin(axis),cos(axis))));
    float phase=spread*2.20+r*1.95+uTilt.x*.53;
    vec3 spectral=.5+.5*cos(TAU*(phase+vec3(.0,.68,.36)));
    vec3 prism=mix(vec3(.58,.60,.68),spectral,.76);
    // Dispersion turns with the shoulders of the silver reflection.
    float shoulders=fan*(1.-peak);
    color+=prism*coat*disc*(.30+.70*groove)*.74*shoulders;
  }
  return color;
}
`;var hf=new WeakMap;function uf(n,e){let t=e*4,i=Math.min(n[t],n[t+1],n[t+2]),s=Math.max(n[t],n[t+1],n[t+2]);return i>=228&&s-i<=14}function h2(n,e,t){let i=0,s=0;for(let r=0;r<t;r+=Math.max(1,Math.floor(t/32)))for(let a of[0,e-1])i++,uf(n,r*e+a)&&s++;for(let r=0;r<e;r+=Math.max(1,Math.floor(e/32)))for(let a of[0,t-1])i++,uf(n,a*e+r)&&s++;return s>=i*.74}function rm(n,e,t,i){let s=new Uint32Array(e*t),r=0,a=0;function o(c){n[c*4+3]&&uf(n,c)&&(n[c*4+3]=0,s[a++]=c)}function l(c,h){(!i||i(c,h))&&o(h*e+c)}for(let c=0;c<e;c++)l(c,0),l(c,t-1);for(let c=0;c<t;c++)l(0,c),l(e-1,c);for(;r<a;){let c=s[r++],h=c%e;h&&o(c-1),h+1<e&&o(c+1),c>=e&&o(c-e),c+e<e*t&&o(c+e)}return a>e*t*.035}function Ns(n){if(!n?.width)return null;if(hf.has(n))return hf.get(n);let e=Math.min(1,320/Math.max(n.width,n.height)),t=document.createElement("canvas"),i=t.width=Math.max(1,Math.round(n.width*e)),s=t.height=Math.max(1,Math.round(n.height*e)),r=t.getContext("2d",{willReadFrequently:!0});r.drawImage(n,0,0,i,s);let o=r.getImageData(0,0,i,s).data,l=0;for(let T=3;T<o.length;T+=52)o[T]<48&&l++;let c=l>i*s/13*.015,h=null;if(!c&&h2(o,i,s)&&rm(o,i,s)){h={w:i,h:s,alpha:new Uint8Array(i*s)};for(let T=0;T<i*s;T++)h.alpha[T]=o[T*4+3];c=!0}let u=i,f=-1,d=s,g=-1,v=new Map;for(let T=0;T<s;T++)for(let P=0;P<i;P++){let A=(T*i+P)*4;if(o[A+3]<110)continue;u=Math.min(u,P),f=Math.max(f,P),d=Math.min(d,T),g=Math.max(g,T);let E=o[A],y=o[A+1],S=o[A+2],R=Math.max(E,y,S)-Math.min(E,y,S);if(R<28||Math.max(E,y,S)<55)continue;let U=(E>>5)*64+(y>>5)*8+(S>>5),O=v.get(U)||[0,0,0,0,0];O[0]+=R*R,O[1]+=E,O[2]+=y,O[3]+=S,O[4]++,v.set(U,O)}let m=[...v.values()].sort((T,P)=>P[0]-T[0])[0],p=m?"#"+m.slice(1,4).map(T=>Math.round(T/m[4]).toString(16).padStart(2,"0")).join(""):"",b=Math.floor(Math.max(0,u-1)*n.width/i),M=Math.floor(Math.max(0,d-1)*n.height/s),x=f<0?null:{image:n,transparent:c,accent:p,studioMask:h,crops:new Map,x:b,y:M,w:Math.ceil(Math.min(i,f+2)*n.width/i)-b,h:Math.ceil(Math.min(s,g+2)*n.height/s)-M};return hf.set(n,x),x}function ff(n,e,t,i,s,r,a,o,l,c){if(n.imageSmoothingQuality="high",!e.studioMask){n.drawImage(e.image,t,i,s,r,a,o,l,c);return}let h=n.getTransform(),u=Math.min(1,Math.max(l*Math.hypot(h.a,h.b)/s,c*Math.hypot(h.c,h.d)/r)),f=Math.max(1,Math.ceil(s*u)),d=Math.max(1,Math.ceil(r*u)),g=[t,i,s,r].join("/"),v=e.crops.get(g);if(!v||v.width<f||v.height<d){v=document.createElement("canvas"),v.width=f,v.height=d;let m=v.getContext("2d",{willReadFrequently:!0});m.imageSmoothingQuality="high",m.drawImage(e.image,t,i,s,r,0,0,f,d);let p=m.getImageData(0,0,f,d),b=e.studioMask;rm(p.data,f,d,(M,x)=>{let T=Math.min(b.w-1,Math.floor((t+(M+.5)*s/f)*b.w/e.image.width)),P=Math.min(b.h-1,Math.floor((i+(x+.5)*r/d)*b.h/e.image.height));return b.alpha[P*b.w+T]<48}),m.putImageData(p,0,0),e.crops.set(g,v)}n.drawImage(v,a,o,l,c)}function df(n,e,t,i,s,r){let a=e.image,o=Math.max(s/a.width,r/a.height),l=s/o,c=r/o;ff(n,e,Math.max(0,(a.width-l)/2),Math.max(0,(a.height-c)*.035),l,c,t,i,s,r)}function am(n,e,t,i,s,r){let a=Math.min(Math.max(s/e.w,r/e.h),s*1.17/e.w),o=e.w*a;ff(n,e,e.x,e.y,e.w,e.h,t+(s-o)/2,i,o,e.h*a)}function pf(n,e,t,i,s,r){if(!e)return;let a=e.transparent?Math.min(e.h,e.w*1.86):e.h,o=Math.min(s/e.w,r/a),l=e.w*o,c=a*o;ff(n,e,e.x,e.y,e.w,a,t+(s-l)/2,i+Math.min(r*.11,(r-c)/2),l,c)}var om={saber:"M-112 85L71 -100L112 -118L96 -74L-85 110ZM-90 50L-49 91",caster:"M0 -120L69 -24L0 33L-69 -24ZM0 33V116M-97 11L-72 60L-27 78M97 11L72 60L27 78",shielder:"M0 -116L102 -76L84 27L48 83L0 119L-48 83L-84 27L-102 -76ZM0 -84V81",ranger:"M-104 -76Q72 -85 89 101L8 5ZM-75 89L90 -77M42 -73L96 -84L85 -32",ex:"M0 -118L112 -13L0 119L-112 -13ZM-112 -13H112M0 -118L-38 -13L0 119L38 -13Z"};function di(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.stroke(new Path2D(e))}function Vc(n){let e=document.createElement("canvas");e.width=e.height=96;let t=e.getContext("2d"),i=t.createImageData(96,96),s=314159;for(let r=0;r<96;r++)for(let a=0;a<96;a++){s=Math.imul(s,1664525)+1013904223>>>0;let o=(r*96+a)*4,l=s>>>31?255:0;i.data[o]=i.data[o+1]=i.data[o+2]=l,i.data[o+3]=2+(s>>>26)*.19+((a+r)%8<2?3:0)}return t.putImageData(i,0,0),n.createPattern(e,"repeat")}function Hc(n,e,t,i,s){n.fillStyle=s,n.beginPath();for(let r=0;r<i;r+=7)for(let a=r%14?3.5:0;a<=640;a+=7){let o=1-Math.abs(r+.71*a-e)/t;if(o<=.04)continue;let l=2.1*Math.sqrt(o);n.moveTo(a+l,r),n.arc(a,r,l,0,Math.PI*2)}n.fill()}function u2(n,e,t){n.fillStyle="#2f333d",n.fill(new Path2D("M0 380L190 245H230L0 408Z M640 106L548 170H495L640 69Z")),Hc(n,518,95,608,"#626872"),di(n,"M32 134V463L51 482 M607 128V189 M607 405V485L587 505 M40 477L120 420 M533 177L601 129","#636a76",1),n.beginPath();for(let i=0;i<34;i++){let s=151+i*9;n.moveTo(32,s),n.lineTo(32+(i%5===0?12:4),s)}n.stroke(),n.save(),n.translate(607,204),n.rotate(Math.PI/2),n.font="600 13px Consolas, monospace",n.textAlign="left",n.fillStyle="#a2a8b1",n.fillText("ARCHIVE // UNIT-"+String(e.seriesId||1).padStart(2,"0"),0,0),n.restore();for(let[i,s]of[[32,120],[603,505],[100,500]])di(n,`M${i-7} ${s}h14 M${i} ${s-7}v14`,"#9298a3",1);n.globalAlpha=.58,n.fillStyle=t,n.fillRect(0,0,640,612)}function lm(n){n.save(),n.strokeStyle="#424751",n.lineWidth=1,n.strokeRect(3.5,3.5,633,889),n.strokeRect(6.5,6.5,627,883),di(n,"M259 39l9 -13 M267 39l9 -13 M275 39l9 -13","#454953",2.3),n.setLineDash([2,5]),di(n,"M18 606H165L210 576H533L565 552H622","#a2a6ad",1.2),n.restore()}function cm(n,e,t,i){let s=n.createLinearGradient(42,0,555,612);if(s.addColorStop(0,t?"#1e2632":"#23262d"),s.addColorStop(1,t?"#12171f":"#16181e"),n.fillStyle=s,n.fillRect(0,0,640,896),n.save(),n.beginPath(),n.rect(0,0,640,601),n.clip(),t===0)u2(n,e,i);else{n.strokeStyle="#a9bfd214",n.lineWidth=.85,n.beginPath();for(let r=-624;r<1264;r+=16)n.moveTo(r,0),n.lineTo(r+444,612),n.moveTo(r,0),n.lineTo(r-444,612);n.stroke(),n.translate(247,284),n.scale(2.06,2.06),n.globalAlpha=.12,n.lineJoin="bevel",di(n,om[e.classId]||om.ex,"#c6d7ed",10)}n.restore()}var f2="M0 601H167L210 572H535L565 547H640V805H0Z",d2="M510 12H624L607 72H493Z";function hm(n,e){let t=new Path2D(f2);if(n.fillStyle=e?"#151a22":"#0b0b0c",n.fill(t),!!e){n.save(),n.clip(t),n.beginPath();for(let i=-190;i<850;i+=5)n.moveTo(i,543),n.lineTo(i-165,805);n.lineWidth=.8,n.strokeStyle="#bfcfe00c",n.stroke(),n.restore()}}function Gc(n,e){n.save(),n.lineJoin="bevel",di(n,"M10 113V79L18 71H276 M319 10H460L476 25 M630 112V523L617 536 M10 545V574L21 585H156 M12 691V773L22 783 M627 684V779L600 806H550",e,1.7),di(n,d2,e,2.1),n.fillStyle=e,n.font="900 46px Bahnschrift, Arial, sans-serif",n.textAlign="center",n.textBaseline="alphabetic",n.fillText("R",559,59),di(n,"M36 608H110L100 671H25Z",e,1.6),di(n,"M0 597H167L210 568H536L565 543H640 M34 684H88 M320 811V823 M320 854V869",e,2.3);for(let t=0;t<8;t++){let i=537+t*8;di(n,`M${i} 678l-3 ${t%3?5:9}`,e,1.4)}n.restore()}function Wc(n,e){e.transparent?df(n,e,0,19,640,597):df(n,e,58,92,524,490)}function um(n,e,t){let i=n.getContext("2d");i.save(),i.scale(n.width/640,n.height/896),i.clearRect(0,0,640,896),i.fillStyle="#fff",t||(i.fill(new Path2D("M0 66H286L311 0H493L461 99H640V539H564L537 563H209L166 592H0Z")),i.globalCompositeOperation="destination-out",e?Wc(i,e):i.fillRect(166,230,304,177),i.globalCompositeOperation="source-over"),i.strokeStyle="#fff",i.lineWidth=7,i.strokeRect(3.5,3.5,633,889),i.restore()}function mf(n,e,t,i){let s=n.getContext("2d");s.save(),s.scale(n.width/640,n.height/896),s.clearRect(0,0,640,896),e?.transparent&&!t&&(s.save(),s.clip(new Path2D("M0 66H286L311 0H493L461 99H640V539H564L537 563H209L166 592H0Z")),Wc(s,e),s.globalCompositeOperation="source-in",s.fillStyle="#000",s.fillRect(0,0,640,896),s.restore()),i&&Gc(s,"#00ff00"),s.restore()}function fm(n,e,t){let i=580+t,s=e.getContext("2d");s.setTransform(e.width/640,0,0,e.height/896,0,0),s.clearRect(0,0,640,896),s.drawImage(n,0,0,640,896),s.globalCompositeOperation="source-in";let r=s.createLinearGradient(i-92,315,i+90,223);for(let[o,l]of[[0,"#eaf5ff00"],[.35,"#eaf5ff0c"],[.5,"#eff8ff4c"],[.57,"#eaf5ff21"],[1,"#eaf5ff00"]])r.addColorStop(o,l);s.fillStyle=r,s.fillRect(0,0,640,896),s.globalCompositeOperation="source-over";let a=s.createLinearGradient(i-380,310,i+20,108);for(let[o,l]of[[0,"#657487"],[.31,"#99a8bb"],[.48,"#f4f8ff"],[.54,"#ccd6e1"],[.78,"#586476"],[1,"#95a3b7"]])a.addColorStop(o,l);Gc(s,a)}var p2=25.6.toFixed(1),Xc=`
vec3 archiveFoil(vec3 ink, vec2 uv, vec2 tilt, float coverage, float strength) {
  vec2 paper = uv * vec2(1.,1.4);
  vec2 grid = vec2(paper.x + paper.y, paper.x - paper.y) * ${p2};
  vec2 aa = max(fwidth(grid)*.5, vec2(.012));
  vec2 dist = abs(fract(grid + .5) - .5);
  vec2 lines = 1. - smoothstep(vec2(.040)-aa, vec2(.040)+aa, dist);
  lines = mix(lines, vec2(.08), smoothstep(vec2(.26),vec2(.52),aa));
  float thread = max(lines.x,lines.y);
  float phase = dot(uv-.5,vec2(.81,.62)) - dot(tilt,vec2(.93,-.46));
  float beam = exp(-phase*phase/.042);
  vec3 pearl = mix(vec3(.83,.89,.98),kiraSpectrum(phase+.58*uv.x+.17*uv.y),.38);
  vec3 fleck = kiraDust(uv,vec2(24.,33.),tilt,0.,.91,0.);
  float white = smoothstep(.62,.94,dot(ink,vec3(.213,.715,.072)));
  float coat = coverage*strength;
  ink = mix(ink,vec3(.50,.61,.79),white*thread*(.27+.58*beam)*coat);
  return kiraScreen(ink,coat*(pearl*(thread*(.036+.21*beam)+.007*beam)+fleck*(.14+.60*beam)));
}
`;function qc(n,e,t,i=!1){n.save();let s=320+(e*.93-t*.46)*640/.81,r=n.createLinearGradient(s-156,522,s+156,354);for(let[a,o]of[[0,"#bfcedc30"],[.24,"#c8cedb48"],[.48,"#e5dcee91"],[.59,"#deedf58a"],[.78,"#d1dfeb48"],[1,"#c7cfdd30"]])r.addColorStop(a,o);n.globalAlpha*=i?.52:.85,n.strokeStyle=r,n.lineWidth=1.65,n.beginPath();for(let a=-900;a<1550;a+=25)n.moveTo(a,0),n.lineTo(a+896,896),n.moveTo(a,0),n.lineTo(a-896,896);n.stroke();for(let a=0;a<70;a++){let o=(a*281+37)%640,l=(a*157+a*a*3+19)%896,c=(o/640-.5)*.81+(.5-l/896)*.62-e*.93+t*.46,h=Math.exp(-c*c/.042);if(h<.08)continue;n.fillStyle=`rgba(231,237,249,${.2+.59*h})`;let u=1.4+a%5*.43;n.beginPath(),n.moveTo(o,l-u*1.6),n.lineTo(o+u*.3,l-u*.3),n.lineTo(o+u,l),n.lineTo(o+u*.3,l+u*.3),n.lineTo(o,l+u*1.6),n.lineTo(o-u*.3,l+u*.3),n.lineTo(o-u,l),n.lineTo(o-u*.3,l-u*.3),n.closePath(),n.fill()}n.restore()}var wt=640,Lt=896,is=[[126,446,234,307,372,307,344,342,253,342,180,436,232,436,300,350,350,350,264,460,140,460],[285,516,375,400,501,400,516,416,407,557,269,557,296,522,387,522,463,424,409,424,336,516],[198,490,212,472,427,374,414,392]],Zc=[38,94,94,38,525,38,602,115,602,790,535,858,116,858,38,780];function ot(n,e,t,i,s=1){n.beginPath(),n.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)n.lineTo(e[r],e[r+1]);n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.strokeStyle=i,n.lineWidth=s,n.stroke())}function Ot(n,e,t,i=1){if(t){n.beginPath(),n.moveTo(e[0],e[1]);for(let s=2;s<e.length;s+=2)n.lineTo(e[s],e[s+1]);n.lineWidth=i,n.strokeStyle=t,n.stroke()}}function pm(n,e){n.save();for(let[t,i]of[[44,45],[596,45],[44,851],[596,851]])n.strokeStyle=e,n.lineWidth=1.5,n.beginPath(),n.arc(t,i,7,0,2*Math.PI),n.stroke(),Ot(n,[t-13,i,t+13,i],e),Ot(n,[t,i-13,t,i+13],e);n.restore()}function m2(n){return[58+n,308,58+n,202+n,135+n,125+n,301+n,125+n,329+n,97+n]}var Qt=[["#20262b","#2c343b","#424a50","#586269"],["#29323b","#43515b","#667480","#96a7b1"],["#5b6575","#9da5b2","#dce3ee","#ffffff"],["#3a2033","#715030","#bc9868","#ffe6a8"],["#6d7892","#adb7c9","#e2e6ed","#fffdf6"]],g2=[["#30363d","#151a20","#222930","#101419"],["#202020","#1b1b1b","#161616","#101010"],["#291337","#100d21","#291538","#100d24"],["#f2f5fc","#eff2fa","#e1e6ef","#d1d9e8"]],dm=[.8,.84,.6,.49,.39];function ss(n,e){n.translate(320,434),n.scale(dm[e],dm[e]),n.translate(-320,-434)}function Ii(n,e,t,i=0,s=0){let[r,a,o,l]=t;if(e===2){n.save(),n.translate(320,434);for(let c=0;c<6;c++){n.save();let h=c*Math.PI/3;n.rotate(h);let u=a;if(t===Qt[2]){let f=76*(i*Math.cos(h)+s*Math.sin(h));u=n.createLinearGradient(-68+f,-217,57+f,-158);for(let[d,g]of[[0,r],[.29,a],[.43,o],[.49,l],[.55,a],[.78,r],[1,o]])u.addColorStop(d,g)}ot(n,[-58,-212,58,-212,99,-184,69,-167,-45,-167,-79,-188],u,o,2),Ot(n,[-55,-207,53,-207,74,-194],l,3),Ot(n,[-47,-174,35,-174],r,4);for(let f=-3;f<=3;f++)n.save(),n.rotate(f*.12),Ot(n,[0,-226,0,f===0?-242:-233],f===0?l:o,2),n.restore();n.restore()}n.restore();return}if(e===3){for(let c of[-1,1]){n.save(),n.translate(320,0),n.scale(c,1),ot(n,[10,178,174,231,238,303,204,408,181,355,207,308,152,255,10,208],a,o,2),ot(n,[15,180,175,232,235,302,218,305,164,249,15,198],o),ot(n,[175,240,222,294,203,295,164,250],l),ot(n,[220,438,195,560,135,618,8,707,36,649,149,557,181,494],a,o,2),ot(n,[195,554,188,573,12,707,73,638],o),Ot(n,[228,434,206,560,135,631,13,716],l,2.5);for(let h=0;h<4;h++){let u=125+10*h,f=270+h*4;Ot(n,[u,f,u+7,f+11],l,2)}n.restore()}return}for(let c of[-1,1]){n.save(),n.translate(320,0),n.scale(c,1),ot(n,[0,95,107,263,62,333,0,257],c>0?o:a,o,2),ot(n,[0,95,63,333,0,257],c>0?a:r),ot(n,[117,258,228,417,146,502,97,414,65,338],c>0?r:a,o,2),ot(n,[117,258,227,417,188,430,158,361],o),ot(n,[193,445,232,425,104,633,67,599],a,o,2),ot(n,[98,639,0,785,0,598,56,560],c>0?a:o,o,2),ot(n,[65,607,0,785,6,660],c>0?r:a),ot(n,[188,268,273,379,247,396,218,329],a,o,2),ot(n,[231,525,253,495,210,595,175,627],a,o,1.5),Ot(n,[0,95,106,263,164,340],l,3),Ot(n,[228,431,103,636,0,785],l,2);for(let h=1;h<8;h++){let u=10*h;Ot(n,[1,111+u*1.5,u*.65,212+u],o,1.1)}n.restore()}}function mm(n,e=0,t=0){let i=n.createRadialGradient(320-e*48,434-t*48,12,320,434,300);i.addColorStop(0,"#b2bdd4"),i.addColorStop(1,"#cbd4e4"),Kc(n,4,i),n.save(),n.clip();for(let[s,r]of[[21,"#4351720b"],[12,"#43517213"],[5,"#43517220"]])n.strokeStyle=r,n.lineWidth=s,n.stroke();n.restore()}function vf(n,e,t=0,i=0){ot(n,Zc,null,e||"#606875",2.4),n.save(),n.translate(320,448),n.scale(.974,.981),n.translate(-320,-448),ot(n,Zc,null,e||"#424955",1.4),n.restore(),pm(n,e||"#8a929d"),n.save(),ss(n,0);for(let[s,r]of is.entries())e||(n.save(),n.translate(-1.1+t*1.6,-1.8-i*1.6),ot(n,r,"#0d1015","#14171c",2),n.restore()),ot(n,r,e||["#838d9c","#78828f","#8a93a2"][s]);n.restore(),n.textAlign="center",n.textBaseline="alphabetic",n.font="600 17px Consolas, monospace",n.fillStyle=e||"#a1a8b3",n.fillText("N // STANDARD ARCHIVE",320,788);for(let s=0;s<29;s++)n.fillRect(265+s*3.8,801,s%3===0?2.2:1.1,s%5===0?12:8)}function eo(n,e,t){if(!e)return vf(n,t);ot(n,Zc,null,t,e?2.5:2),pm(n,t),n.save(),ss(n,e);for(let i of is)ot(n,i,t);n.restore(),n.textAlign="center",n.textBaseline="alphabetic",n.font="600 15px Consolas, monospace",n.fillStyle=t,n.fillText("R // TITANIUM EDITION",320,806)}function v2(n,e){if(!e){n.fillStyle="#1b1e24",n.fillRect(0,0,wt,Lt),ot(n,[0,0,478,0,0,335],"#262a33"),ot(n,[640,466,640,896,68,896],"#262a33"),Hc(n,321,42,338,"#464d58"),Hc(n,924,46,896,"#383e49");for(let s=0;s<5;s++){let r=109+s*11;Ot(n,[r,78,r+10,63],"#737c89",3),Ot(n,[665-r,764,655-r,779],"#737c89",3)}n.save(),n.globalAlpha=.58,n.fillStyle=Vc(n),n.fillRect(0,0,wt,Lt),n.restore(),vf(n);return}let t=n.createLinearGradient(32,32,586,850);if(t.addColorStop(0,"#232a35"),t.addColorStop(1,"#151a22"),n.fillStyle=t,n.fillRect(0,0,wt,Lt),e){n.save(),n.transform(1,-.09,0,1,0,0);let s=71243;for(let r=0;r<960;r+=1.7){s=Math.imul(s,1664525)+1013904223>>>0;let a=(s>>>18)%930-270;n.fillStyle=s&256?"#d0e0f415":"#03060b4d",n.fillRect(a,r,65+(s>>>6)%520,.78)}n.restore()}n.save(),n.translate(.8,1.1),eo(n,e,"#090e14"),n.translate(-1.6,-2.2),eo(n,e,"#4f5d6e"),n.restore();let i=n.createLinearGradient(142,190,498,640);for(let[s,r]of[[0,"#596679"],[.37,"#8e9eaf"],[.5,"#c1ccd8"],[.64,"#728194"],[1,"#536073"]])i.addColorStop(s,r);eo(n,e,i)}function gm(n,e){if(n.save(),e<2){v2(n,e),n.restore();return}let t=e===2||e===4?n.createRadialGradient(320,420,16,320,448,547):n.createLinearGradient(30,0,585,Lt),i=g2[Math.max(0,e-1)];t.addColorStop(0,i[0]),t.addColorStop(.28,i[1]),t.addColorStop(.65,i[2]),t.addColorStop(1,i[3]),n.fillStyle=t,n.fillRect(0,0,wt,Lt),n.save(),e===4?of(n):(kc(n,e),e===2&&nm(n)),n.restore(),Ii(n,e,Qt[e]),e===4&&mm(n),gf(n,e),n.restore()}function gf(n,e){let t=e>=2;n.save(),ss(n,e);let i=n.createLinearGradient(110,270,477,578);i.addColorStop(0,t?Qt[e][2]:"#56606a"),i.addColorStop(.35,t?Qt[e][0]:"#323b44"),i.addColorStop(.52,t?Qt[e][3]:Qt[e][2]),i.addColorStop(.7,t?Qt[e][1]:"#38414b"),i.addColorStop(1,t?Qt[e][0]:"#252d35");for(let r of is)n.save(),n.translate(1.5,4),ot(n,r,t?Qt[e][0]:"#090c10",t?Qt[e][0]:"#0e1318",2),n.restore(),ot(n,r,i,Qt[e][2],1.7);let s=t?Qt[e][3]:e===1?"#798590":"#565f69";Ot(n,[126,446,234,307,370,307],s,2.5),Ot(n,[516,416,407,557,271,557],s,2),e>=2&&(Ot(n,[218,326,234,307,279,307],e===2?Qt[2][3]:e===4?"#efdfc9":"#b8d968",2),Ot(n,[449,502,407,557,375,557],e===2?Qt[2][2]:e===4?"#c8d8e8":"#79c8c1",1.5)),n.restore()}function Kc(n,e,t){e===3?ot(n,[320,207,466,259,522,315,492,493,463,555,320,662,177,555,148,493,118,315,174,259],t):e===4&&ot(n,[320,137,523,434,320,731,117,434],t)}function vm(n){let e=n===3?1536:768,t=Math.round(e*Lt/wt),i=document.createElement("canvas");i.width=e,i.height=t;let s=i.getContext("2d",{willReadFrequently:!0,alpha:!1});s.scale(e/wt,t/Lt);let r=new Uint8Array(e*t*4);function a(o,l){s.fillStyle="#000",s.fillRect(0,0,wt,Lt),l();let c=s.getImageData(0,0,e,t).data;for(let h=0;h<c.length;h+=4)r[h+o]=c[h]}return a(0,()=>{if(n<2)return eo(s,n,"#fff");n!==2&&n!==3&&ot(s,Zc,null,"#767676",3),Ii(s,n,["#383838","#666666","#979797","#b4b4b4"]),s.save(),ss(s,n);for(let o of is)ot(s,o,"#fff","#eee",1.7);s.restore()}),n===4&&(a(1,()=>Ot(s,m2(0),"#fff",1.3)),a(2,()=>{s.save(),ss(s,4);for(let o of is)ot(s,o,"#fff");s.restore()})),n===2&&a(2,()=>Ii(s,n,["#fff",null,null,null])),n===3&&a(2,()=>{let o=s.createLinearGradient(30,200,610,695);for(let[l,c]of[[0,"#acacac"],[.42,"#565656"],[.67,"#484848"],[1,"#a0a0a0"]])o.addColorStop(l,c);s.fillStyle=o,s.fillRect(0,0,wt,Lt),Ii(s,n,["#666","#888","#bdbdbd","#aaa"])}),n>=3&&a(3,()=>Kc(s,n,"#fff")),{data:r,width:e,height:t}}function xm(n){let e=document.createElement("canvas");e.width=n===3?1280:960,e.height=e.width*Lt/wt;let t=e.getContext("2d",{willReadFrequently:!0});t.scale(e.width/wt,e.height/Lt),kc(t,n,!0),t.globalCompositeOperation="destination-out",Ii(t,n,["#fff","#fff","#fff","#fff"]),n===3?Kc(t,n,"#fff"):(t.beginPath(),t.arc(320,434,199,0,2*Math.PI),t.fillStyle="#fff",t.fill());let{data:i,width:s,height:r}=t.getImageData(0,0,e.width,e.height);return{data:new Uint8Array(i.buffer),width:s,height:r}}function ym(){let n=document.createElement("canvas");n.width=960,n.height=1344;let e=n.getContext("2d",{willReadFrequently:!0});e.scale(n.width/wt,n.height/Lt),of(e,!0),e.globalCompositeOperation="destination-out",Ii(e,4,["#fff","#fff","#fff","#fff"]),ot(e,[320,124,533,434,320,744,107,434],"#fff");let{data:t,width:i,height:s}=e.getImageData(0,0,n.width,n.height);return{data:new Uint8Array(t.buffer),width:i,height:s}}var Yc,$c;function x2(n,e,t,i){if(!Yc){Yc=new Path2D,$c=new Path2D;let c=293,h=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;for(let u=0;u<Lt;u+=6)for(let f=0;f<wt;f+=6){if(h()<.4)continue;let d=f+h()*5,g=u+h()*5;Yc.rect(d,g,.48+h()*.42,.65)}for(let u=-wt;u<Lt+wt;u+=3.4)$c.moveTo(0,u),$c.lineTo(wt,u+wt*.66)}n.save(),n.beginPath(),n.rect(0,0,wt,Lt),n.moveTo(320,95),n.lineTo(548,417),n.lineTo(320,785),n.lineTo(92,417),n.closePath(),n.clip("evenodd");let s=.72/wt,r=-.68/Lt,a=s*s+r*r,o=.02+.85*e-.38*t+.1*Math.sin(i*.65),l=n.createLinearGradient((o-.54)*s/a,(o-.54)*r/a,(o+.54)*s/a,(o+.54)*r/a);for(let c=0;c<=24;c++){let h=(c/24-.5)*1.08,u=.13*Math.exp(-((h/.22)**2))+.1*Math.exp(-(((h+.027)/.085)**2));l.addColorStop(c/24,"rgba("+(h<0?"213,234,255":"255,231,239")+","+u+")")}n.fillStyle=l,n.fillRect(0,0,wt,Lt),n.strokeStyle=l,n.lineWidth=.5,n.stroke($c),n.fill(Yc),n.restore()}function y2(n,e,t,i){n.save();for(let[s,r,a]of sf){let o=.71*(s/wt-r/Lt),l=o-.76*e+.43*t-.085*Math.sin(i*.57),c=o-.86*e+.46*t-.065*Math.sin(i*.51),u=Math.max(Math.exp(-((c/.088)**2)),Math.exp(-(((l+.037)/.095)**2)),.79*Math.exp(-(((l-.208)/.059)**2)))**3*(.44+.56*Math.min(1,Math.hypot(e,t)*3));if(!(u<.02)){n.save(),n.translate(s,r);for(let[f,d,g]of[[0,a,u],[Math.PI/4,a*.42,u*.45]])n.save(),n.rotate(f),n.globalAlpha=g,ot(n,[0,-d,.65,-.65,d,0,.65,.65,0,d,-.65,.65,-d,0,-.65,-.65],"#fffffc"),n.restore();n.restore()}}n.restore()}function xf(n,e,t,i,s,r,a=0,o=0){n.save(),n.translate(-e/2,-t/2),n.scale(e/wt,t/Lt);let l=s*.9+r*.45,c=2*Math.PI;if(i<2){if(i===0)o>0&&(n.save(),ui(n,wt,Lt,o),qc(n,-s,r,!0),n.restore()),vf(n,null,s,r);else{let h=395+l*640,u=n.createLinearGradient(300,h-202,328,h+198);for(let[d,g]of[[0,"#afc6e000"],[.5,"#afc6e020"],[1,"#afc6e000"]])u.addColorStop(d,g);n.fillStyle=u,n.fillRect(0,0,wt,Lt);let f=n.createLinearGradient(94+l*490,364,542+l*490,203);for(let[d,g]of[[0,"#607186"],[.27,"#8f9fb0"],[.48,"#f4f8ff"],[.57,"#cbd7e3"],[.81,"#66778b"],[1,"#8594a4"]])f.addColorStop(d,g);eo(n,i,f)}n.restore();return}if(i===4)x2(n,s,r,a),qp(n,s,r,a);else if(i>=2){if(i===3){let h=s*300+r*115+42*Math.sin(a*.59),u=n.createLinearGradient(79+h,235,430+h,535);for(let[f,d]of[[0,"#e4c8e900"],[.24,"#d4b3d509"],[.52,"#e3c7df22"],[.78,"#d4b3d509"],[1,"#e4c8e900"]])u.addColorStop(f,d);n.save(),n.clip(new Path2D("M0 0H640V896H0Z M320 175L497 226L560 300L545 445L520 566L455 637L320 723L185 637L120 566L95 445L80 300L143 226Z"),"evenodd"),n.fillStyle=u,n.fillRect(0,0,wt,Lt),n.restore()}if(Yp(n,i,s,r,a),i===3&&Ii(n,i,Qt[i]),i===2){im(n,s,r,a,o),Ii(n,i,Qt[i],s,r),gf(n,i);let h=320+s*440-r*210,u=n.createLinearGradient(h-85,445,h+85,484);u.addColorStop(0,"transparent"),u.addColorStop(.48,"#f5f7fb9c"),u.addColorStop(1,"transparent"),n.save(),ss(n,i);for(let f of is)ot(n,f,u);n.restore()}}if(i===2){n.save(),n.translate(320,434);for(let h=0;h<6;h++)n.globalAlpha=.18+.82*((1+Math.cos(c*(h/6-a*.32)))/2)**4,Ot(n,[-47,-174,35,-174],"#f5f7fa",4),n.rotate(c/6);n.restore()}if(i>=3){if(i===4){let h=s*105+r*70+38*Math.sin(a*.39),u=n.createLinearGradient(248+h,486,391+h,385);u.addColorStop(0,Tn(0,0)),u.addColorStop(.4,Tn(.14+s*.9,.87)),u.addColorStop(.62,Tn(.47+s*.9,.7)),u.addColorStop(1,Tn(0,0)),Ii(n,i,[null,u,u,u])}if(n.save(),i===4?mm(n,s,r):Kc(n,i,"#21122f"),n.clip(),n.translate(320,434),i===4)for(let h=0;h<4;h++){let u=(h/4+a*.2)%1,f=28+u*257;n.save(),n.translate(-s*(1-u)*54,-r*(1-u)*54),n.globalAlpha=.84*Math.sin(Math.PI*u),ot(n,[0,-f,f*.69,0,0,f,-f*.69,0],null,u>.55?"#ffffff":"#ebd8ff",1.8),n.restore()}for(let[h,u,f]of[[134,.29,i===3?"#edbd7c":"#f8fbff"],[103,-.37,i===3?"#ab6cef":"#fffaf3"]]){n.save(),n.translate(-s*h*.13,-r*h*.13),n.rotate(a*u),i===4&&(n.globalAlpha=.88),n.strokeStyle=f,n.lineWidth=i===4?1.35:2.5,n.setLineDash([9,6]),n.beginPath(),n.arc(0,0,h,0,c),n.stroke(),n.setLineDash([]);for(let d=0;d<48;d++)Ot(n,[0,h+6,0,h+(d%4===0?15:10)],f,1.9),n.rotate(c/48);i===4&&(n.strokeStyle=h>110?"#b4f4ff":"#e1ccff",n.lineWidth=2.3,n.beginPath(),n.arc(0,0,h,a*.55+h,a*.55+h+.45),n.stroke()),n.restore()}if(i===4){n.save(),n.filter="blur("+Math.max(.7,e/wt*3.6)+"px)",n.translate(-320+2.5-s*42,-421+r*42),ss(n,4);for(let h of is)ot(n,h,"#44547155");n.restore()}if(n.restore(),gf(n,i),i===4){let h=s*115+36*Math.sin(a*.57),u=n.createLinearGradient(230+h,474,394+h,389);u.addColorStop(0,Tn(0,0)),u.addColorStop(.45,Tn(a*.1+s,.76)),u.addColorStop(1,Tn(0,0)),n.save(),ss(n,i);for(let f of is)ot(n,f,u);n.restore(),y2(n,s,r,a)}}n.restore()}var Mm=`
float grooveLine(float phase, float width) {
  float footprint = max(fwidth(phase), 0.014);
  float line = 1.0 - smoothstep(width, width + footprint, abs(fract(phase + 0.5) - 0.5));
  return line * (1.0 - smoothstep(0.26, 0.82, footprint));
}
float engravedLine(float value, float width) {
  return 1.0 - smoothstep(width, width + max(fwidth(value), 0.0007), abs(value));
}
vec3 screenprint(vec2 p) {
  vec2 uv = p - uTilt * 0.026;
  vec3 dye = accent / max(0.27, max(accent.r, max(accent.g, accent.b)));
  vec3 silver = mix(vec3(0.74, 0.85, 0.90), dye, 0.36);
  vec2 hub = vec2(mod(seed, 2.0) < 1.0 ? ${.215} : ${.785}, 0.57 + mod(seed, 5.0) * 0.018);
  vec2 q = (uv - hub) * vec2(1.0, 1.4);
  q.x -= q.y * ${.17};
  float r = max(length(q), 0.0001);
  vec2 radial = q / r;
  float a = atan(q.y, q.x);
  float registerPhase = mod(seed, 11.0) * 0.27;
  float angle = 0.67 + registerPhase * 0.19 + dot(uTilt, vec2(1.48, -0.97)) + sin(uTime * 0.23) * 0.052;
  float anisotropy = abs(dot(radial, vec2(cos(angle), sin(angle))));
  float fan = pow(anisotropy, 8.0);
  float caustic = pow(anisotropy, 72.0);

  // A cut diagonal swath of pigmented foil lies beneath the circular engraving.
  float stripCoord = uv.x - uv.y * 0.69;
  float swath = smoothstep(-0.18, -0.17, stripCoord) * (1.0 - smoothstep(0.08, 0.09, stripCoord));
  float hatch = grooveLine((uv.x * 0.92 + uv.y * 1.4) * 30.0, 0.095);
  vec3 ground = mix(vec3(0.012, 0.017, 0.022), dye * 0.15 + 0.020, swath);
  ground += silver * hatch * (0.015 + 0.087 * swath);
  float swathEdge = engravedLine(stripCoord + 0.182, 0.0017) + engravedLine(stripCoord - 0.097, 0.0010);
  ground += silver * swathEdge * 0.30;

  // Two reflected fans run across the radial grooves of the nickel master.
  float die = 1.0 - smoothstep(${.564}, ${.568}, r);
  float cutTrack = smoothstep(${.126}, ${.13}, r) * die;
  float groove = grooveLine(r * 86.0 + 0.10 * sin(a * 4.0 + registerPhase), 0.12);
  float oblique = dot(uv - 0.5, vec2(1.18, 0.63)) - dot(uTilt, vec2(0.60, 0.28));
  float rakeOffset = (oblique + 0.15) * 5.4;
  float rake = exp(-rakeOffset * rakeOffset);
  vec3 nacre = mix(silver, dye, 0.18 * (0.5 + 0.5 * cos(r * 17.0 - a - angle * 2.6)));
  vec3 record = vec3(0.025, 0.030, 0.033) + dye * (0.044 + fan * 0.17);
  record += cutTrack * (silver * (0.037 + fan * 0.13) + nacre * groove * (0.09 + fan * 0.46 + rake * 0.18)
            + nacre * caustic * (0.15 + 0.31 * groove));
  float labelEdge = engravedLine(r - ${.126}, 0.0017) + engravedLine(r - 0.113, 0.0009);
  float boss = smoothstep(0.043, 0.058, r) * (1.0 - smoothstep(0.085, 0.090, r));
  record += silver * (labelEdge * 0.42 + boss * (0.07 + 0.25 * fan));

  // Counter-running engine-turned waves form the security rosette on the outer track.
  float ribbon = 0.477 + 0.008 * sin(a * 5.0 + registerPhase);
  float etchA = engravedLine(r - ribbon - 0.021 * sin(a * 16.0 + registerPhase), 0.0011);
  float etchB = engravedLine(r - ribbon + 0.021 * sin(a * 16.0 + registerPhase + 0.34), 0.0011);
  float rim = engravedLine(r - 0.539, 0.0014) + engravedLine(r - 0.552, 0.0011);
  record += nacre * (etchA + etchB) * (0.23 + fan * 0.36 + rake * 0.11);
  record += silver * rim * (0.37 + 0.42 * fan);
  if(uIsFoil>.5) {
    float slash;
    float coat=kiraSweepMask(p,slash);
    // Both lobes share the original nickel master axis and the concentric tracks.
    float diffraction=pow(anisotropy,6.0);
    float wavelength=abs(sin(a-angle))*2.30+r*.78+.063*sin(r*190.)+uTilt.x*.58;
    vec3 dyeBand=.5+.5*cos(6.2831853*(wavelength+vec3(.0,.70,.38)));
    vec3 spectrum=mix(vec3(.20,.25,.37),dyeBand,.74);
    float foundation=cutTrack*diffraction*(.26+.43*groove)*(1.-smoothstep(.52,${.568},r));
    record=kiraScreen(record,spectrum*foundation*coat);
  }
  vec3 color = mix(ground, record, die);

  // Broken revolution markers leave quiet sectors between the indexed ticks.
  float revolution = (a + 3.14159265) / 6.28318531;
  float sector = fract(revolution * 3.0 + registerPhase * 0.17);
  float ticks = grooveLine(revolution * 96.0, 0.095);
  float majors = grooveLine(revolution * 12.0, 0.035);
  float indexBand = step(0.577, r) * (1.0 - step(0.596, r));
  float tickBand = step(0.577, r) * (1.0 - step(0.587, r));
  color += silver * step(0.33, sector) * (ticks * tickBand * 0.30 + majors * indexBand * 0.47);
  return color;
}
`;function bm(n,e,t,i){let s=i%2<1?.215:.785;n.translate(e*s,t*(1-.57-i%5*.018)),n.transform(1,0,-.17,1,0,0),n.scale(e,-e)}function _m(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.beginPath(),n.arc(0,0,e,0,Math.PI*2),n.stroke()}function Sm(n,e,t,i,s){let r=s%113,a=r%11*.27;n.save(),n.fillStyle="#171c22",n.fillRect(0,0,e,t);let o=l=>(l+.69)*e;n.beginPath(),n.moveTo(o(-.18),0),n.lineTo(o(.09),0),n.lineTo(e*.09,t),n.lineTo(e*-.18,t),n.closePath(),n.fillStyle=i+"65",n.fill(),n.strokeStyle="#cadbd866",n.lineWidth=2,n.stroke(),n.save(),n.clip(),n.lineWidth=1.5,n.beginPath();for(let l=-e;l<t;l+=22)n.moveTo(0,l),n.lineTo(e,l+e*.92);n.stroke(),n.restore(),bm(n,e,t,r),n.fillStyle="#23272d",n.beginPath(),n.arc(0,0,.568,0,Math.PI*2),n.fill(),n.fillStyle=i+"34",n.fill();for(let l=Math.ceil(.126*86);l<.568*86;l++)_m(n,l/86,l%5===0?"#d5e5ed41":"#c6d7e126",.0018);for(let[l,c]of[[.05,.015],[.113,.0017],[.126,.0028],[.539,.0025],[.552,.002]])_m(n,l,"#e1eeed75",c);for(let l of[-1,1]){n.beginPath();for(let c=0;c<=360;c++){let h=Math.PI*c/180,u=.477+.008*Math.sin(h*5+a)+l*.021*Math.sin(h*16+a+(l>0?0:.34)),f=u*Math.cos(h),d=u*Math.sin(h);c===0?n.moveTo(f,d):n.lineTo(f,d)}n.strokeStyle=l>0?"#cfebf5a2":i+"b8",n.lineWidth=.002,n.stroke()}n.beginPath();for(let l=0;l<96;l++){if((l/32+a*.17)%1<.33)continue;let c=Math.PI*2*l/96-Math.PI,h=l%8===0?.596:.587;n.moveTo(Math.cos(c)*.577,Math.sin(c)*.577),n.lineTo(Math.cos(c)*h,Math.sin(c)*h)}n.strokeStyle="#dae4e5a6",n.lineWidth=.0025,n.stroke(),n.restore()}function yf(n,e,t,i,s,r,a,o=!1){let l=s%113;n.save(),bm(n,e,t,l);let c=.67+l%11*.27*.19+r*1.48-a*.97;if(n.beginPath(),n.arc(0,0,.568,0,Math.PI*2),n.arc(0,0,.126,0,Math.PI*2,!0),o){let h=n.createConicGradient(c-.42,0,0),u=[[0,"#cb84ff00"],[.022,"#d592fda9"],[.041,"#84eafb91"],[.063,"#bcfbb288"],[.083,"#ffe388a0"],[.106,"#fd9ad389"],[.134,"#fd9ad300"]];for(let f of[0,.5])for(let[d,g]of u)h.addColorStop(f+d,g);h.addColorStop(1,"#cb84ff00"),n.fillStyle=h}else{let h=n.createConicGradient(c,0,0);for(let[u,f]of[[0,"#e2f4fa93"],[.022,i+"87"],[.095,"#cbdcef15"],[.25,"#02060410"],[.405,"#cbdcef15"],[.478,i+"87"],[.5,"#e2f4fa93"],[.522,i+"87"],[.595,"#cbdcef15"],[.75,"#02060410"],[.905,"#cbdcef15"],[.978,i+"87"],[1,"#e2f4fa93"]])h.addColorStop(u,f);n.fillStyle=h}n.fill("evenodd"),n.restore()}var Li=n=>Math.min(1,Math.max(0,n));function wm(){let n=document.createElement("canvas");return n.width=160,n.height=224,n}function Tm(n,e,t){let i=n.width,s=n.height,r=n.getContext("2d",{willReadFrequently:!0});r.clearRect(0,0,i,s),r.drawImage(e,0,0,i,s);let a=r.getImageData(0,0,i,s),o=a.data,l=i*s,c=new Float32Array(l),h=new Float32Array((i+1)*(s+1));for(let A=0;A<s;A++){let E=0;for(let y=0;y<i;y++){let S=A*i+y,R=S*4,U=o[R],O=o[R+1],H=o[R+2];c[S]=Li((U-O-2)/16)*Li((U-H+1)/16)*Li((O-H+29)/26)*Li((U-65)/70)*Li((115-U+O)/45)*o[R+3]/255,E+=c[S],h[(A+1)*(i+1)+y+1]=h[A*(i+1)+y+1]+E}}let u=.5,f=.245,d=.13,g=8,v=7,m=i+1;for(let A=15;A<s*.59;A+=2)for(let E=18;E<i-18;E+=2){let y=(A-v)*m,S=(A+v)*m,U=(h[S+E+g]-h[y+E+g]-h[S+E-g]+h[y+E-g])/(4*g*v)*(.44+.56*Math.exp(-((E/i-.5)**2/.1+(A/s-.23)**2/.065)));U>d&&(d=U,u=E/i,f=A/s)}let p=new Float32Array(l),b=new Float32Array(l),M=new Float32Array(l),x=new Float32Array(l),T=new Float32Array(l);function P(A,E){return 1+31*(Math.max(Math.abs(o[A]-o[E]),Math.abs(o[A+1]-o[E+1]),Math.abs(o[A+2]-o[E+2]))/255)}for(let A=0;A<s;A++)for(let E=0;E<i;E++){let y=A*i+E,S=E/i-u,R=A/s-f,U=Math.hypot(S/.146,(R+.012)/.108);if(T[y]=Li((1.37-U)*3.4),t)continue;let O=R<-.06?.15:.22+.07*Math.sin(Math.PI*Li(R/.72)),H=Math.hypot(S/O,(R-.15)/.57);p[y]=U<.63||R>0&&R<.62&&Math.abs(S)<.046?0:1e4,b[y]=H>1.7||E<3||E>=i-3||A>=s-2?0:1e4,E&&(M[y]=P(y*4,(y-1)*4)),A&&(x[y]=P(y*4,(y-i)*4))}if(!t)for(let A of[p,b])for(let E=0;E<3;E++){for(let y=0;y<l;y++)y%i&&(A[y]=Math.min(A[y],A[y-1]+M[y])),y>=i&&(A[y]=Math.min(A[y],A[y-i]+x[y]));for(let y=l-1;y>=0;y--)y%i<i-1&&(A[y]=Math.min(A[y],A[y+1]+M[y+1])),y<l-i&&(A[y]=Math.min(A[y],A[y+i]+x[y+i]))}for(let A=0;A<l;A++){let E=A*4;o[E]=t?o[E+3]:255*Li(.5+(b[A]-p[A])/37),o[E+1]=255*Math.max(T[A],Li(c[A]*1.65)),o[E+2]=0,o[E+3]=255}return r.putImageData(a,0,0),{x:u,y:f}}function Jc(n,e,t,i,s){let r=new Path2D;return r.moveTo(n+s,e),r.lineTo(n+t-s,e),r.lineTo(n+t,e+s),r.lineTo(n+t,e+i-s),r.lineTo(n+t-s,e+i),r.lineTo(n+s,e+i),r.lineTo(n,e+i-s),r.lineTo(n,e+s),r.closePath(),r}var jc,to;function Am(){to||(jc=Jc(24,24,592,848,23),to=Jc(0,0,640,896,11),to.addPath(jc))}function Em(n,e,t,i){Am(),n.save();let s=54*Math.sin(i*.37)+e*102+t*63,r=n.createLinearGradient(0,s-60,570,870+s);for(let[a,o]of[[0,"#673792"],[.15,"#edc879"],[.26,"#705380"],[.45,"#442263"],[.58,"#ffdf91"],[.74,"#9862b7"],[.9,"#d5ae68"],[1,"#44234f"]])r.addColorStop(a,o);n.fillStyle=r,n.fill(to,"evenodd"),n.save(),n.clip(to,"evenodd"),n.strokeStyle="#ffdf9f77",n.lineWidth=1;for(let a=-896;a<640;a+=13)n.beginPath(),n.moveTo(a,0),n.lineTo(a+896,896),n.stroke();n.restore(),n.strokeStyle="#f8d484",n.lineWidth=2.2,n.stroke(jc),n.strokeStyle="#351b47",n.lineWidth=2.6,n.stroke(Jc(19,19,602,858,25)),n.strokeStyle="#ffdf9c",n.lineWidth=1.3,n.stroke(Jc(4,4,632,888,16)),n.restore()}function Cm(n,e,t){let l=n.createLinearGradient(510,27,618,63),c=.5+.2*Math.sin(e*.55+t*4);l.addColorStop(0,"#9366b4"),l.addColorStop(c,"#ffdf92"),l.addColorStop(1,"#bf8f58"),n.save(),n.fillStyle=l,n.beginPath(),n.moveTo(537,27),n.lineTo(612,27),n.lineTo(599,73),n.lineTo(524,73),n.closePath(),n.fill(),n.fillStyle=l,n.fillRect(34,724,182,1.5),n.restore()}function Rm(n,e,t,i,s){if(Am(),n.save(),n.clip(jc),s){let r=new Path2D;r.rect(0,0,640,896),r.moveTo(s.x*640+99,s.y*896),r.ellipse(s.x*640,s.y*896,99,112,0,0,2*Math.PI),n.clip(r,"evenodd")}n.globalCompositeOperation="screen";for(let r=0;r<3;r++){let a=90+r*207+32*Math.sin(e*.38+r)+t*16,o=n.createLinearGradient(a,0,a+114,65);o.addColorStop(0,"#ffe08a00"),o.addColorStop(.49,r===1?"#bf86ff26":"#ffe08a2c"),o.addColorStop(1,"#ffe08a00"),n.fillStyle=o,n.beginPath(),n.moveTo(a,0),n.lineTo(a+104,0),n.lineTo(a-125,685),n.lineTo(a-325,685),n.fill()}for(let r=0;r<22;r++){let a=(r*97+55*Math.sin(r))%600+12+t*(r%3?18:38),o=856-(r*193+e*(8+r%9)+i*18)%844;n.fillStyle=r%3?"#ffe39dad":"#b967ff48",n.beginPath(),n.ellipse(a,o,r%3?2.8:6,r%3?1.3:6,e*.35+r,0,2*Math.PI),n.fill()}n.restore()}var Bs=Math.PI*2,ks=640,Di=896,io=.71/ks,so=-.71/Di;function Pm(n,e,t){return-.76*n+.43*e+.085*Math.sin(t*.57)}function Qc(n,e,t,i,s,r=-.037,a=.95,o=s*.24){let l=Pm(e,t,i)+r,c=io*io+so*so,h=(l-s)/c,u=(l+s)/c,f=n.createLinearGradient(h*io,h*so,u*io,u*so);for(let d=0;d<=16;d++){let g=d/16,v=Math.abs(2*g-1)*s,m=Math.min(1,Math.max(0,(v-o)/(s-o)));f.addColorStop(g,Tn(g*.66-e*1.21+t*.78+.12*Math.sin(i*.57)+r,a*(1-m*m*(3-2*m))))}return f}var no,Dr;function eh(n,e="rgba(72,75,89,.045)"){if(!no){no=new Path2D;for(let t=-Di;t<ks;t+=3.6)no.moveTo(t,0),no.lineTo(t+Di,Di)}n.strokeStyle=e,n.lineWidth=.65,n.stroke(no)}function Im(n,e){if(!Dr){Dr=document.createElement("canvas"),Dr.width=Dr.height=96;let t=Dr.getContext("2d");for(let i=0;i<105;i++)t.fillStyle=i%3?"#ffffffb0":"#f7e8c6a8",t.beginPath(),t.arc(Ft(i,7)*96,Ft(i,12)*96,.38+.65*Ft(i,22),0,Bs),t.fill()}n.save(),n.globalAlpha*=.64+.16*Math.sin(e*.67),n.fillStyle=n.createPattern(Dr,"repeat"),n.fillRect(0,0,ks,Di),n.restore()}function Ft(n,e){let t=Math.sin(n*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)}var Lm=[];for(let[n,e,t]of[[14,20,3],[24,33,17]])for(let i=0;i<e;i++)for(let s=-1;s<n;s++)Ft(s+t,i+2)<.48||Lm.push({x:(s+i%2*.43+.19)*ks/n,y:(i+.16)*Di/e,w:(.28+.22*Ft(s+t,i+21))*ks/n,h:(.28+.21*Ft(s,i+t))*Di/e,phase:Ft(s+t,i),threshold:.61+.2*Ft(i+t,s),strength:n===14?.45:.32});var Dm=[];for(let n=0;n<13;n++)for(let e=0;e<9;e++)Ft(e+5,n)<.42||Dm.push({x:(e+.18+.59*Ft(e,n+2))*ks/9,y:(n+.22+.55*Ft(e,n+3))*Di/13,nx:(Ft(e+3,n)-.5)*1.1,ny:(Ft(e+9,n)-.5)*1.1,size:4.5+5*Ft(e+1,n+1)});function Um(n,e,t,i,s){for(let r of Dm){let a=r.nx+e*.57+.09-.06*Math.sin(i*.53),o=r.ny-t*.57-.15,l=(.29+.71*Math.exp(-11*(a*a+o*o)))*s*(.57+.43*Math.sin(i*.94+r.nx*16));if(l<.14)continue;let c=r.size*Math.sqrt(l);n.fillStyle="rgba(255,250,255,"+Math.min(1,l)+")",n.beginPath(),n.moveTo(r.x,r.y-c),n.quadraticCurveTo(r.x,r.y,r.x+c*.76,r.y),n.quadraticCurveTo(r.x,r.y,r.x,r.y+c),n.quadraticCurveTo(r.x,r.y,r.x-c*.76,r.y),n.quadraticCurveTo(r.x,r.y,r.x,r.y-c),n.fill()}}function Fm(n,e,t,i){let s=-1.18*e-.84*t+.1*Math.sin(i*.5);for(let r of Lm){let a=.5+.5*Math.cos(Bs*(r.phase-s));if(a<=r.threshold)continue;let o=Math.abs(io*r.x+so*r.y-Pm(e,t,i));if(o>=.31)continue;let l=Math.max(0,1-o/.31),c=Math.min(1,(a-r.threshold)/(.96-r.threshold))*r.strength*l;n.fillStyle=Tn(r.phase-e*1.2+t*.6,c),n.fillRect(r.x,r.y,r.w,r.h)}}function Nm(n,e,t){for(let i=0;i<225;i++){let s=Ft(i,71),r=Ft(i,12)*ks+3*Math.sin(e*.37+s*Bs)+t*9,a=Di*(1-(Ft(i,61)+e*(.002+.004*s))%1),o=.2+.48*(.5+.5*Math.cos(e*.87+s*Bs))**2;n.fillStyle="rgba(223,235,249,"+o+")",n.beginPath(),n.arc(r,a,.7+1.1*s,0,Bs),n.fill()}}var Bm=[];for(let n=0;n<58;n++)for(let e=0;e<42;e++){if(Ft(e+7,n)<.78)continue;let t=Ft(e,n+33);Bm.push({x:(e+.23+.54*Ft(e+51,n))/42,y:(n+.23+.54*Ft(e,n+82))/58,pick:t,color:["#88edff","#ff95ce","#ffdc96","#f5faff"][Math.floor(t*4)]})}function _f(n,e,t,i,s,r,a){for(let o of Bm){let l=Math.hypot((o.x-i.x)/i.rx,(o.y-i.y)/i.ry),c=.15+.85*Math.min(1,Math.max(0,(l-.62)/.52)),h=.5+.5*Math.cos(o.pick*Bs-s*14+r*10+a*2.2);n.globalAlpha=c*(.14+.86*h**3);let u=e*(.074+.052*o.pick)/42;n.fillStyle=o.color,n.beginPath(),n.arc(o.x*e,o.y*t,u,0,Bs),n.fill()}}var ro=.11520000000000001,Ui=.085,Os=1/1.18;var th=n=>Math.min(1,Math.max(0,n)),km=(n,e,t)=>.213*n+.715*e+.072*t;function Mf(n){let e=document.createElement("canvas"),t=160,i=224;e.width=t,e.height=i;let s=e.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0,t,i);let r=s.getImageData(0,0,t,i).data,a=new Uint8Array(t*i),o=new Int32Array(t*i),l=null;for(let c of[184,102]){for(let h=0;h<a.length;h++){let u=h*4,f=r[u],d=r[u+1],g=r[u+2],v=f-d,m=d-g;a[h]=r[u+3]>180&&f>c&&v>9&&v<90&&f-g>16&&m<.7*v+1&&m>-5}for(let h=0;h<a.length;h++){if(!a[h])continue;let u=t,f=0,d=i,g=0,v=1,m=0,p=0;o[0]=h,a[h]=0;let b=E=>{a[E]&&(a[E]=0,o[v++]=E)};for(let E=0;E<v;E++){let y=o[E],S=y%t,R=Math.floor(y/t);m+=S,p+=R,u=Math.min(u,S),f=Math.max(f,S),d=Math.min(d,R),g=Math.max(g,R),S>0&&b(y-1),S+1<t&&b(y+1),R>0&&b(y-t),R+1<i&&b(y+t)}let M=m/v/t,x=p/v/i;if(v<60||M<.15||M>.85||x<.1||x>.57||g-d>i*.4)continue;let T=Math.sqrt(v)*Math.exp(-((M-.48)**2/.13+(x-.32)**2/.12));if(l&&T<=l.score)continue;let P=Math.max(.057,Math.min(.205,(f-u+10)/(2*t))),A=Math.max(.044,Math.min(.12,(g-d+10)/(2*i)));l={x:(u+f)*.5/t,y:(d+.4*(g-d))/i,rx:P,ry:A,score:T}}if(l)break}return l||{x:.5,y:.31,rx:.082,ry:.057}}function Om(n,e){let t=n.width,i=n.height,s=n.getContext("2d",{willReadFrequently:!0});s.clearRect(0,0,t,i),s.drawImage(e,0,0,t,i);let r=s.getImageData(0,0,t,i),a=r.data,o=Mf(e),l=document.createElement("canvas");l.width=Math.min(32,t),l.height=Math.round(l.width*i/t),l.getContext("2d").drawImage(n,0,0,l.width,l.height),s.clearRect(0,0,t,i),s.drawImage(l,0,0,t,i);let c=s.getImageData(0,0,t,i).data,h=new Float32Array(t*i);for(let f=0;f<i;f++)for(let d=0;d<t;d++){let g=f*t+d,v=4*g,m=d/t,p=f/i,b=km(c[v],c[v+1],c[v+2])/255;h[g]=1.3*Math.sin(5.7*m+1.35*Math.sin(4.6*p))+.97*Math.cos(5.2*p-2*m)+.49*b}let u=.064;for(let f=0;f<i;f++)for(let d=0;d<t;d++){let g=f*t+d,v=g*4,m=a[v+3];if(m===0)continue;let p=a[v],b=a[v+1],M=a[v+2],x=km(p,b,M),T=d/t,P=f/i,A=h[g],E=A-Math.floor(A)-.5,y=Math.round(E/u+1.5);if(a[v+3]=0,y<0||y>3)continue;let S=h[f*t+Math.min(t-1,d+1)]-h[f*t+Math.max(0,d-1)],R=h[Math.min(i-1,f+1)*t+d]-h[Math.max(0,f-1)*t+d],U=Math.max(.0034,.5*Math.hypot(S,R*i/t)),O=(E-(y-1.5)*u)/U,H=t/640,G=th(1.08-Math.abs(O-.52*H)/(1.05*H+.42)),V=th(1.04-Math.abs(O+.89*H)/(.87*H+.42)),ne=Math.max(G,V);if(!ne)continue;let Z=th((.4+.48*Math.sin(12.1*T-8.4*P+.8*Math.sin(6.2*P)+Math.floor(A)*1.27)-.08*Math.abs(y-1.5))*2.1),oe=Math.hypot((T-o.x)/o.rx,(P-o.y)/o.ry),xe=Z*(.15+.85*th((oe-.62)/.52));if(xe<.018)continue;let q=(G*(15+.17*Math.min(x,255-x))-V*(13+.2*x))/ne,te=.5+.5*Math.sin(5.4*T+3.5*P+.48*y),ge=-40+80*te,W=48-18*te,ie=-(.213*ge+.072*W)/.715,pe=.38+.53*G/ne;a[v]=p+q+pe*ge,a[v+1]=b+q+pe*ie,a[v+2]=M+q+pe*W,a[v+3]=m*xe*ne}return s.putImageData(r,0,0),o}var ln=640,cn=896;function Vm(n,e,t,i,s,r){let a=1/Os;if(n.save(),n.translate(ln*((1-a)/2-e*Ui*a),cn*((1-a)/2-t*Ui*a)),n.scale(a,a),!s&&r){n.save(),n.beginPath(),n.ellipse(r.x*ln,(r.y+.18)*cn,ln*.24,cn*.46,0,0,Math.PI*2),n.clip(),_f(n,ln,cn,r,e,t,i),n.restore();let l=new Path2D;l.rect(0,0,ln,cn),l.moveTo((r.x+r.rx)*ln,r.y*cn),l.ellipse(r.x*ln,r.y*cn,r.rx*ln,r.ry*cn,0,0,Math.PI*2),n.clip(l,"evenodd")}n.globalCompositeOperation="screen";let o=n.createLinearGradient(0,0,ln,cn*.73);for(let l=0;l<=8;l++)o.addColorStop(l/8,Tn(l/8-e*1.6+t*.78+.09*Math.sin(i*.56),.18+.09*Math.sin(l*.73)**2));n.fillStyle=o,n.fillRect(0,0,ln,cn),Fm(n,e,t,i),n.globalAlpha*=.18,eh(n,Qc(n,e,t,i,.24)),n.restore()}function Hm(n,e,t){let i=Om(e,n);if(!t)return{face:i};let s=document.createElement("canvas");s.width=e.width,s.height=e.height,s.getContext("2d").drawImage(n,0,0,e.width,e.height);let r=document.createElement("canvas");r.width=e.width,r.height=e.height;let a=document.createElement("canvas");a.width=160,a.height=224;let o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0,160,224);let l=o.getImageData(0,0,160,224),c=l.data,h=new Uint8ClampedArray(35840);for(let f=0;f<h.length;f++)h[f]=c[f*4+3];let u=(f,d)=>h[Math.min(223,Math.max(0,d))*160+Math.min(159,Math.max(0,f))];for(let f=0;f<224;f++)for(let d=0;d<160;d++){let g=(f*160+d)*4,v=u(d,f),m=Math.max(u(d-6,f-6),u(d+6,f-6),u(d-6,f+6),u(d+6,f+6)),p=Math.min(u(d-3,f),u(d+3,f),u(d,f-3),u(d,f+3)),b=Math.hypot((d/160-i.x)/i.rx,(f/224-i.y)/i.ry),M=.15+.85*Math.min(1,Math.max(0,(b-.62)/.52));c[g+3]=Math.max(m*(1-v/255),Math.max(0,v-p))*M}return o.putImageData(l,0,0),{face:i,mask:e,silhouette:s,reflection:r,starMask:a,ctx:r.getContext("2d")}}function zm(n,e,t,i,s){let{silhouette:r,reflection:a,ctx:o}=e,l=r.width,c=r.height;o.globalCompositeOperation="copy",o.drawImage(r,t*.35,i*.35),o.globalCompositeOperation="destination-out",o.drawImage(r,-t*.65,-i*.65),o.globalCompositeOperation="source-in",o.fillStyle=s,o.fillRect(0,0,l,c),n.drawImage(a,0,0,ln,cn)}function Gm(n,e,t,i,s){let{mask:r,reflection:a,ctx:o}=e,l=r.width,c=r.height,h=.84+.64*t+.34*i+.23*Math.sin(s*.45),u=1.1/l,f=.62/c,d=u*u+f*f,g=(h-.49)/d,v=(h+.49)/d,m=o.createLinearGradient(g*u,g*f,v*u,v*f);m.addColorStop(0,"rgba(0,0,0,.15)"),m.addColorStop(.36/.98,"#000"),m.addColorStop(.62/.98,"#000"),m.addColorStop(1,"rgba(0,0,0,.15)"),o.globalCompositeOperation="copy",o.drawImage(r,0,0),o.globalCompositeOperation="destination-in",o.fillStyle=m,o.fillRect(0,0,l,c),n.save(),n.globalAlpha*=.36,n.drawImage(a,0,0,ln,cn),n.restore();let p=-1.97-s*.33+t*2.6+i*1.7,b=Math.max(1,l*.0033),M=Math.cos(p)*b,x=Math.sin(p)*b;zm(n,e,M,x,"#e5edf67a"),zm(n,e,-M,-x,"#eadcdb4f"),o.clearRect(0,0,l,c),o.save(),o.globalCompositeOperation="source-over",_f(o,l,c,e.face,t,i,s),o.restore(),o.globalCompositeOperation="destination-in",o.drawImage(e.silhouette,0,0),n.drawImage(a,0,0,ln,cn),o.clearRect(0,0,l,c),o.save(),o.globalCompositeOperation="source-over",o.scale(l/ln,c/cn),Nm(o,s,t),Um(o,t,i,s,1.05),o.restore(),o.globalCompositeOperation="destination-in",o.drawImage(e.starMask,0,0,l,c),n.drawImage(a,0,0,ln,cn)}var jn=640,Qn=896,Wm="M51 71H147Q153 71 158 67L182 48Q186 45 192 45H509L528 61H585Q608 61 608 84V780Q608 795 596 804L568 825H488L468 846H66Q32 846 32 811V104Q32 89 42 79Z",Xm=["#708aa7","#69b6c4","#fbfdff"],rs,zs,Ur,qm;function bf(n,e,t,i,s,r){let a=n.createLinearGradient(e,t,i,s);for(let[o,l]of r)a.addColorStop(o,l);return a}function nh(n,e,t,i){n.strokeStyle=t,n.lineWidth=i,n.stroke(e)}function _2(){let n=Xm.map(()=>new Path2D),e=new Path2D("M-1.2 0Q-1.2 -4.3 1.4 -7.5Q3.6 -10.5 5.1 -11Q3.5 -7.5 2.5 -3.8L0.8 4.8Q0.1 7.1 -1.6 8.2Z");for(let[t,i,s,r,a]of[[101,18,0,16,5.1],[332,24,0,25,5],[625,168,90,22,5.4],[621,451,90,32,5.6],[534,871,180,21,5.3],[239,868,180,22,5.1],[15,632,-90,24,5.6],[17,283,-90,25,5.2]]){let o=new DOMMatrix().translate(t,i).rotate(s);for(let l=0;l<r;l++){let c=l/(r-1),h=Math.sin(Math.PI*c),u=(l-(r-1)*.5)*a,d=o.translate(u,2.5*Math.sin(c*Math.PI*2)).rotate(25*(c-.5)).scale(.9,.35+.76*h);n[l%7<3?1:0].addPath(e,d),n[2].addPath(e,d.translate(1.9,-.3).scale(.5,.93))}}return n}function ih(){if(rs)return rs;rs=document.createElement("canvas"),rs.width=jn*2,rs.height=Qn*2;let n=rs.getContext("2d");n.scale(2,2);let e=new Path2D(Wm);Ur=new Path2D(e),Ur.rect(0,0,jn,Qn),n.save(),n.clip(Ur,"evenodd"),n.fillStyle=bf(n,0,0,jn*.94,Qn*.67,[[0,"#d2e8ed"],[.21,"#f2f6f6"],[.44,"#d7e2ed"],[.64,"#edf3f6"],[.81,"#ccdee4"],[1,"#f0f5f4"]]),n.fillRect(0,0,jn,Qn),n.fillStyle=bf(n,0,0,jn,Qn,[[0,"#ffffffd9"],[.5,"#9db7c461"],[1,"#e6f6f9aa"]]),n.fill(new Path2D("M0 0H198L174 10H37L9 36V323L0 339Z M640 896H440L461 886H600L630 859V609L640 588Z"));let t=bf(n,0,0,jn,Qn*.74,[[0,"#8299a7"],[.28,"#b7cbd2"],[.48,"#f5faf9"],[.69,"#91a6b8"],[1,"#b6cbd1"]]);return nh(n,e,t,9),nh(n,e,"#f4fafb",4),nh(n,e,"#5b7384",1.6),n.restore(),qm=_2(),rs}function Sf(){if(zs)return zs;ih(),zs=document.createElement("canvas"),zs.width=jn,zs.height=Qn;let n=zs.getContext("2d");return n.clip(Ur,"evenodd"),qm.forEach((e,t)=>{n.fillStyle=Xm[t],n.fill(e)}),zs}function Ym(n,e,t,i){ih(),n.save(),n.clip(Ur,"evenodd"),n.drawImage(rs,0,0,jn,Qn);let s=i*es;for(let[r,a]of nf.entries()){let o=r===0?.95:.79+.16*Math.abs(e);n.fillStyle=Qc(n,e,t,s,a.outer,a.center,o,a.inner),n.fillRect(0,0,jn,Qn)}eh(n),n.globalCompositeOperation="screen",n.globalAlpha*=.1,n.drawImage(Sf(),0,0,jn,Qn),n.restore(),n.save(),n.clip(Ur,"evenodd"),nh(n,new Path2D(Wm),"#f4f6ffb0",3),n.strokeStyle="#fff9",n.lineWidth=1.8,n.strokeRect(.9,.9,jn-1.8,Qn-1.8),Im(n,i),n.restore()}function sh(n,e){let t=Math.floor(n),i=Math.floor(t/e),s=(t+1)%e===0?n-t:0;return{current:i||e===1?String(i%10):"",next:String((i+1)%10),offset:s}}var Jm=["N","R","SR","SSR","UR"],pi=["#cbd1dc","#b7d4e7","#38eadc","#cf9bff","#e1fa51"],M2=["\u65E5\u5E38\u4E0E\u5FAE\u5149","\u534E\u5F69\u793C\u88C5","\u5F02\u754C\u6B66\u88C5","\u4E56\u79BB\u4E0E\u79D8\u85CF"],Nr={saber:"\u5251\u5203",caster:"\u9B54\u5BFC",shielder:"\u91CD\u88C5",ranger:"\u6E38\u4FA0",ex:"\u4E56\u79BB"},jm=["#caff18","#ff6f8c","#35efff","#c39aff"],Fe=640,Ke=896,zt="#0a0c10",Pf="#191d24",wf="#cfd6e2",En="#f4f6fa",ah="#ccff00",b2="#00f0ff",Qm='"Deck Display","Bahnschrift","Arial","Microsoft YaHei","PingFang SC",system-ui,sans-serif',lh='"Cascadia Mono","Consolas","SFMono-Regular",monospace';function oo(n){let e=String(n.name||"\u95EA\u5361"),t=n.formPrefix||e.match(/^([^·]+型)·/)?.[1]||"",i=t&&e.startsWith(t)?e.slice(t.length).replace(/^·/,""):"";return{prefix:t,name:n.characterName||i||e}}function xt(n){return Math.max(0,Jm.indexOf(n?.rarity))}function Fi(n){let e=2166136261;for(let t of String(n))e=Math.imul(e^t.charCodeAt(0),16777619);return e>>>0}function Vs(n=871){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function Yt(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function Ct(n,e,t,i,s,r){n.fillStyle=e,n.fillRect(t,i,s,r)}function hn(n,e,t){n.fillStyle=t,n.beginPath(),n.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)n.lineTo(e[i],e[i+1]);n.closePath(),n.fill()}function Ln(n,e,t,i,s,r,a=12){hn(n,[e+a,t,e+i,t,e+i-a,t+s,e,t+s],r)}function Hs(n,e,t=700,i=Qm){n.font=t+" "+e+"px "+i}function Mt(n,e,t,i,s,r=En,a={}){Hs(n,s,a.weight??800,a.mono?lh:Qm),n.fillStyle=r,n.textAlign=a.align??"left",n.textBaseline="alphabetic",a.width?n.fillText(String(e??""),t,i,a.width):n.fillText(String(e??""),t,i)}function Zm(n,e,t){let i=[],s="";for(let r of String(e??""))(r===`
`||s&&n.measureText(s+r).width>t&&!/[，。！？、；：”’）]/u.test(r))&&(i.push(s),s="",r===`
`)||(s+=r);return s&&i.push(s),i}function e0(n,e,t,i,s,r){let a,o;do{if(Hs(n,s,r),a=Zm(n,e,t),o=s*1.27,a.length*o<=i||s<=12)break;s--}while(s>0);if(a.length===2&&!String(e).includes(`
`)&&n.measureText(a[1]).width<t*.32){let l=n.measureText(String(e)).width,c=Zm(n,e,Math.min(t,l*.59));c.length===2&&(a=c)}return{lines:a,step:Math.min(o,i/Math.max(1,a.length))}}function t0(n,{lines:e,step:t},i,s,r,a){n.fillStyle=a,n.textAlign="left",n.textBaseline="top",e.forEach((o,l)=>n.fillText(o,i,s+l*t,r)),n.textBaseline="alphabetic"}function n0(n,e,t,i,s,r,a,o,l=500){t0(n,e0(n,e,s,r,a,l),t,i,s,o)}function ao(n,e,t,i,s,r,a){let o=Vs(r),l=[],c=0;for(let h=0;h<32;h++){let u=1+Math.floor(o()*4),f=1+Math.floor(o()*2);l.push([c,u]),c+=u+f}n.fillStyle=a;for(let[h,u]of l)n.fillRect(e+h*i/c,t,u*i/c,s)}function S2(n,e,t,i,s,r,a=17){n.save(),n.beginPath(),n.rect(e,t,i,s),n.clip();for(let o=-s;o<i+s;o+=a)Ln(n,e+o,t,a*.52+s*.36,s,r,s*.36);n.restore()}function i0(n,e,t,i,s,r,a=13){n.fillStyle=r;for(let o=0;o*a<s;o++)for(let l=0;l*a<i;l++){let c=l*a+o%2*a*.5,h=.8+2.3*(1-c/i);n.beginPath(),n.arc(e+c,t+o*a,Math.max(.6,h),0,Math.PI*2),n.fill()}}function Tf(n,e,t,i,s){let r=n.createLinearGradient(e,t,e+i,t+s);for(let[a,o]of[[0,"#666e7a"],[.21,"#f0f4fb"],[.34,"#a3acb9"],[.48,"#737b87"],[.51,"#d9dfe7"],[.73,"#f4f6fa"],[1,"#79828f"]])r.addColorStop(a,o);return r}function w2(n,e,t){Ct(n,Pf,0,0,Fe,Ke),hn(n,[0,40,368,0,150,678,0,724],"#292f38"),hn(n,[640,190,640,850,251,896],"#101317");let i=Vs(e);for(let s=0;s<64;s++){let r=i()*Fe;Ct(n,"rgba(226,233,246,.055)",r,0,.7,Ke)}i0(n,13,89,208,459,"#e1e8f51a",16),Ln(n,35,462,111,9,t,4)}function s0(n,e,t,i,s,r=!0){n.save(),n.translate(e,t),n.scale(i,i);let a=[0,62,51,0,226,0,175,62,113,62,148,20,118,20,84,62],o=[41,152,92,89,151,89,117,132,147,132,181,89,267,89,215,152];r&&(n.translate(5,7),hn(n,a,zt),hn(n,o,zt),n.translate(-5,-7)),hn(n,a,s),hn(n,o,s),hn(n,[23,89,40,69,236,69,219,89],ah),n.restore()}function Af(n,e,t,i,s,r,a=.24){if(!e?.width||!e.height)return;let o=Math.max(s/e.width,r/e.height),l=s/o,c=r/o;n.drawImage(e,(e.width-l)*.5,(e.height-c)*a,l,c,t,i,s,r)}function T2(n,e,t,i,s,r){let a=Math.min(s/e.width,r/e.height),o=e.width*a,l=e.height*a;n.drawImage(e,t+(s-o)/2,i+(r-l)/2,o,l)}function r0(n,e,t,i,s,r,a,o,l="left"){if(t==null||Number.isInteger(t)){Mt(n,e,i,s,r,a,{mono:!0,width:o,align:l});return}let c=String(Math.ceil(t)).length;Hs(n,r,800,lh);let h=Math.min(n.measureText("0").width,o/c),u=l==="right"?i-c*h:i;n.save(),n.beginPath(),n.rect(u,s-r*.82,c*h,r),n.clip(),n.fillStyle=a,n.textAlign="center",n.textBaseline="alphabetic";for(let f=0;f<c;f++){let{current:d,next:g,offset:v}=sh(t,10**(c-f-1)),m=u+(f+.5)*h,p=s-v*r;n.fillText(d,m,p,h),v&&n.fillText(g,m,p+r,h)}n.restore()}function oh(n,e,t,i,s,r=!1,a){let o=String(a==null?t??0:Math.ceil(a));Hs(n,48,800,lh);let l=Math.min(132,n.measureText(o).width),c=49,h=r?24:11,u=i-(c+h+l)/2;Ln(n,u,s-28,c,29,Pf,5),Mt(n,e,u+c/2,s-7,16,En,{mono:!0,align:"center"}),r&&Pi(n,u+c+12,s-15,9,"#f7e4ff"),r0(n,t??0,a,u+c+h,s+2,48,r?lo(n,u,s):En,l)}function A2(n,e,t){Ct(n,"#5c636d",0,797,Fe,99),Ct(n,xt(e)===1?"#141921":"#0b0b0c",0,800,Fe,85),Ct(n,"#929ba7",319,812,2,56),Ct(n,"#171a1f",309,823,22,33),ao(n,303,831,34,15,878,"#747b87"),t||(oh(n,"ATK",e.atk,161,853),oh(n,"HP",e.hp,479,853)),Ct(n,zt,0,885,Fe,11)}function lo(n,e,t){let i=n.createLinearGradient(e,t-28,e+85,t+6);for(let[s,r]of[[0,"#ffffff"],[.29,"#c8e5ff"],[.5,"#fffdf6"],[.66,"#f4d8fa"],[.79,"#f8f9ff"],[1,"#ffe6be"]])i.addColorStop(s,r);return i}function ch(n,e,t,i=!1){let s=Math.min(5,Math.max(0,Number(e.breaks)||0)),r=t<2?617:Fe-(t===4?45:31),a=t<2?85:86,o=t<2?31:16,l=t<2?8:5.8,c=t<2?7:5.8;n.save();for(let h=0;h<5;h++){let u=r-(4-h)*o;n.beginPath(),n.moveTo(u,a-c),n.lineTo(u+l,a),n.lineTo(u,a+c),n.lineTo(u-l,a),n.closePath(),h<s?(n.fillStyle=i?lo(n,u-28,a):t>=3?"#ffe1a8":"#e2edf9",s===5&&(n.shadowColor=i?"#daa6ff":t>=3?"#ffe1a8":"#b8d4ef",n.shadowBlur=Math.max(2,3*Math.abs(n.getTransform().a))),n.fill(),n.strokeStyle=i?"#fcf5ff":"#ffffffaa",n.lineWidth=.8):(n.strokeStyle="#abbacd99",n.lineWidth=1.45),n.stroke()}n.restore()}var Ef=14,a0=5;function If(n,e,t,i){let s=t<2,r=t===4?45:32,a=s?123:r,o=s?666:798,l=s?53:44,h=(s?479:Fe-r*2-180)-(i?Ef*2+a0:0);Hs(n,l,900);let u=n.measureText(e).width,d=s&&(u>580||i&&e.includes(`
`))?e0(n,e,h,65,40,850):null,g=d?n.measureText(d.lines[0]||"").width:u,v=d?Math.max(...d.lines.map(m=>n.measureText(m).width)):u;return{x:a,y:o,size:l,width:h,wrapped:d,inkWidth:Math.min(v,h),end:a+Math.min(g,h)}}function hh(n,e,t,i,s=En,r=If(n,e,t,i)){let{x:a,y:o,size:l,width:c,wrapped:h}=r;return h?t0(n,h,a,613,c,s):Mt(n,e,a,o,l,s,{weight:900,width:c}),r}function Lf(n,e,t,i,s){if(t===0||!e.isFoil||s<.96)return;let r=Oc(i,Fi(e.id));if(r<0)return;let a=oo(e).name,o=If(n,a,t,!0);if(!o.inkWidth)return;let l=o.x+(1.84*r-.42)*o.inkWidth,c=o.inkWidth*.34,h=t<2?641:771.5,u=n.createLinearGradient(l-c,h-c*.24,l+c,h+c*.24);for(let[f,d]of[[0,"#66efff00"],[.22,"#66efff"],[.38,"#fff5c4"],[.52,"#c280ff"],[.76,"#ff87c7"],[1,"#ff87c700"]])u.addColorStop(f,d);hh(n,a,t,!0,u,o)}function o0(n,e,t){return(i,s,r,a,o=1)=>{i.drawImage(n,0,0,Fe,Ke),Lf(i,e,t,a,o)}}function E2(n,e,t,i){let s=Math.max(0,Math.min(1,(i-.86)/.11));if(!s)return;let{end:r}=If(n,oo(e).name,t,!0),a=r+a0+Ef*.75,o=t<2?628:767,l=Ef*(1+Math.sin(Math.PI*s)*.13),c=n.createLinearGradient(a-l*.72,o-l,a+l*.72,o+l);for(let[h,u]of[[0,"#96f7ff"],[.27,"#c2eeff"],[.5,"#fffaf3"],[.71,"#ffd8fb"],[.86,"#d5a2f8"],[1,"#ffe3a3"]])c.addColorStop(h,u);n.save(),n.globalAlpha*=s,Pi(n,a,o,l,c),n.restore()}function Cf(n,e,t,i,s=!1,r){if(s){Hs(n,29,800,lh);let a=Math.min(93,n.measureText(String(e)).width);Pi(n,t-a-11,i-10,6,"#f3dfff")}r0(n,e??0,r,t,i+2,29,s?lo(n,t-76,i):En,s?93:100,"right")}function C2(n,e,t,i,s,r){let[a,o]=s,l=i>=.48;if(i>=.96&&e.isFoil){let c=t===4?Fe-45:Fe-24;Ln(n,c-91,95,91,16,lo(n,c-88,104),4),Mt(n,"\u2726 \u95EA / KIRA",c-45,107,12,zt,{mono:!0,align:"center",width:80})}if(E2(n,e,t,i),i>=.96&&e.breaks>=5&&ch(n,e,t,!0),t<2)oh(n,"ATK",a,161,853,l,r?.atk),oh(n,"HP",o,479,853,l,r?.hp);else{let c=Fe-(t===4?45:32);Cf(n,a,c,803,l,r?.atk),Cf(n,o,c,840,l,r?.hp)}}function Df(n,e,t,i,s){let r=s?.level??e.breaks,a=s?[s.atk,s.hp]:[Us(e,"atk",i),Us(e,"hp",i)],o={...e,breaks:r};C2(n,o,t,e.isFoil?i:0,a,s?.statRoll),e.revealInk&&!(e.isFoil&&i>=.96&&r===5)&&ch(n,o,t)}function l0(n,e,t,i,s){if(!(i<=0)){if(n.save(),ui(n,Fe,Ke,i),t===1){let r=n.createLinearGradient(0,0,Fe,Ke*.76);r.addColorStop(0,"#a7c9ed99"),r.addColorStop(.32+.19*Math.sin(s*.63),"#f2ddffb0"),r.addColorStop(1,"#d4f4ff62"),n.strokeStyle=r,n.lineWidth=5,n.strokeRect(3,3,Fe-6,Ke-6)}if(t!==2&&t!==0){let r=Vs(Fi(e.id)%541+62);for(let a=0;a<(t===4?9:14);a++){let o=Fe*(.04+.92*r()),l=r(),c=1.2+2.2*r(),h=114+(l+s*(t===4?.033:.016))%1*570;t>=3&&o>182&&o<452&&h<435||(n.globalAlpha=.27+.52*(.5+.5*Math.sin(a*3.4+s)),Pi(n,o,h,c,["#f9e1ff","#c6efff","#fff6ca"][a%3]))}}n.restore(),ja(n,Fe,Ke,i)}}function c0(n,e,t,i){let s=Math.min(1.6,t/Fe),{height:r,hudHeight:a,strips:o,nameStrip:l}=Kn(e),c=Yt(Math.round(Fe*s),Math.round(r*s)),h=c.getContext("2d"),u=[0,1],f=Math.round(a*c.height/r);if(n.isFoil){h.save(),h.scale(c.width/Fe,c.height/r),h.translate(0,-l.offset);let{x:v,inkWidth:m}=hh(h,oo(n).name,e,!0);u=[v,m],h.restore()}let d;function g(v,m){let p=m?[m.atk,m.hp]:[Us(n,"atk",v),Us(n,"hp",v)],b=m?.level??n.breaks,M=m?.statRoll,x=[b,...p,M&&Math.round(M.atk*16),M&&Math.round(M.hp*16),v>=.48,v>=.96,Math.round(Math.max(0,Math.min(1,(v-.86)/.11))*20)].join(":");if(d===x)return!1;d=x,h.resetTransform(),h.clearRect(0,0,c.width,f);for(let{start:T,end:P,offset:A}of o)h.save(),h.setTransform(c.width/Fe,0,0,c.height/r,0,0),h.beginPath(),h.rect(0,T-A,Fe,P-T),h.clip(),h.translate(0,-A),Df(h,n,e,v,m),h.restore();return!0}return g(i),{canvas:c,paint:g,nameSpan:u}}function uh(n,e=!1,t=e?"#667184":lo(n,8,18)){Pi(n,7,11,5.5,t),Mt(n,"KIRA EDITION",17,15,12,t,{mono:!0,width:99})}function R2(n,e,t){let i=t===1?"#758293":"#fafafa",s=t===1?2:9;n.strokeStyle=i,n.lineWidth=s,n.strokeRect(s/2,s/2,Fe-s,Ke-s),t===0&&lm(n),e.revealInk||ch(n,e,t)}function P2(n,e,t,i,s,r){let a=xt(e),o=Fi(e.id||e.name),l=pi[a],c=Number(e.seriesId)||1;if(cm(n,e,a,r),t?Wc(n,t):s0(n,172,234,1.1,"#667079"),e.artStatus==="pending"){Ct(n,e.previewUrl?"#08323d40":"#071b28bb",0,0,Fe,608);for(let g=110;g<572;g+=11)Ct(n,"rgba(19,236,246,.15)",0,g,Fe,1);let f=Math.round(Math.max(0,Math.min(1,Number(e.artProgress)||0))*100),d=442-f*2.8;Ct(n,"#11e8ff65",0,d-10,Fe,10),Ct(n,"#b5ffff",0,d,Fe,2),Ln(n,30,454,250,59,zt),ao(n,56,466,96,22,o,ah),Mt(n,f+"%",253,489,27,b2,{mono:!0,align:"right"}),Mt(n,"\u663E\u5F71\u4E2D",59,506,12,En)}hn(n,[0,0,311,0,286,66,0,66],En),ao(n,20,14,75,33,o,zt),Mt(n,"SERIES 0"+c,106,27,13,Pf,{mono:!0}),Mt(n,e.number||"\u2014",105,52,24,zt,{mono:!0,width:154}),hn(n,[493,0,640,0,640,99,461,99],zt),a===0&&(Ln(n,493,11,132,62,"#e7e7e7",17),Mt(n,"N",558,59,46,zt,{align:"center",weight:900})),hm(n,a),a===0&&hn(n,[0,592,166,592,209,563,537,563,564,539,640,539,640,545,568,545,540,569,212,569,169,598,0,598],l);let{prefix:h,name:u}=oo(e);if(Ln(n,24,607,88,65,"#2a303a",11),i?T2(n,i,27,594,82,82):Mt(n,Nr[e.classId]||"\u7279\u6B8A",69,646,25,En,{align:"center"}),h){Hs(n,17,800);let f=Math.min(190,Math.max(69,n.measureText(h).width+22));Ln(n,126,587,f,25,l,6),Mt(n,h,137,605,16,zt,{width:f-21})}hh(n,u,a,e.isFoil),Ct(n,"#424a56",31,683,577,2),Ct(n,ah,31,683,43,3),Mt(n,"SKILL",33,716,15,wf,{mono:!0}),Mt(n,e.skillName||"\u2014",106,719,29,En,{width:489,weight:850}),n0(n,e.skillEffect,32,735,576,55,22,"#e0e5ec"),A2(n,e,s||e.revealInk),a===1&&Gc(n,Tf(n,0,Ke,Fe,-Ke)),R2(n,e,a)}function I2(n,e,t){let i=jm[e-1];w2(n,93+e,i),Ct(n,Tf(n,-94,-70,940,990),0,0,Fe,Ke),hn(n,[0,47,543,47,380,739,0,837],zt),t?Af(n,t,9,89,622,720,0):s0(n,94,281,1.68,Tf(n,0,0,311,182)),hn(n,[0,681,179,681,211,652,640,652,640,864,0,864],zt),Ln(n,24,687,132,25,i,7),Mt(n,"SERIES 0"+e,39,706,18,zt,{mono:!0}),Mt(n,M2[e-1],26,771,59,En,{width:529,weight:900}),Mt(n,"05 CARDS",33,810,21,wf,{mono:!0}),ao(n,425,786,179,28,e*79,wf),Ct(n,ah,0,0,Fe,91),Ct(n,zt,0,86,Fe,5),S2(n,14,18,83,36,zt,15),Mt(n,"\u6495\u5F00",117,53,30,zt),Mt(n,"TEAR   >>>",602,52,24,zt,{mono:!0,align:"right"});for(let s=7;s<Fe;s+=19)Ct(n,zt,s,72,9,4);Ct(n,"#acb4bf",0,827,Fe,69);for(let s=2;s<Fe;s+=7)Ct(n,s%2?"#7d8794":"#d4dce5",s,832,2,61)}var Rf=class{constructor(){this.images=new Map}get(e){if(!e)return Promise.resolve(null);if(this.images.has(e))return this.images.get(e);let t=new Image;t.crossOrigin="anonymous",t.decoding="async";let i=new Promise(s=>{t.onload=()=>s(t),t.onerror=()=>{this.images.get(e)===i&&this.images.delete(e),s(null)}});return t.src=e,this.images.set(e,i),this.images.size>48&&this.images.delete(this.images.keys().next().value),i}dispose(){this.images.clear()}};function h0(n,e,t){n.owned&&n.id&&n.cutoutUrl&&e===n.cutoutUrl&&xt(n)<=2&&!Ns(t)?.transparent&&window.dispatchEvent(new CustomEvent("holo-cutout-needed",{detail:{cardId:n.id}}))}function L2(n,e){let t=1.2432432432432432;n.save(),n.translate(e-45*t,27),n.scale(t,t),n.transform(1,0,-Math.tan(Math.PI/18),1,0,0);let i=n.createLinearGradient(-3.1,6.6,48.1,30.4);i.addColorStop(0,"#8cf2e7"),i.addColorStop(.5,"#e7b7ff"),i.addColorStop(1,"#f0ff79"),Ct(n,i,0,0,45,37);let s=new Path2D("M11.1 11.5H13.6V21.2Q13.6 24.1 16.1 24.1Q18.6 24.1 18.6 21.2V11.5H21.1V21.4Q21.1 26.7 16.1 26.7Q11.1 26.7 11.1 21.4Z M24.1 11.5H29.5Q34.6 11.5 34.6 16.1Q34.6 19 31.7 20.2L34.8 26.4H32.0L29 20.8H26.6V26.4H24.1Z M26.6 13.8V18.3H29.4Q32 18.3 32 16.1Q32 13.8 29.4 13.8Z");for(let[r,a]of[[-.68,"#397bd2"],[.68,"#c96643"],[0,"#161a1e"]])n.save(),n.translate(r,0),n.fillStyle=a,n.fill(s,"evenodd"),n.restore();n.restore()}var Fr;function D2(){if(Fr)return Fr;Fr=Yt(Fe,Math.ceil(Ke*.22));let n=Fr.getContext("2d"),e=Fr.height,t=n.createLinearGradient(0,0,0,e);for(let[s,r]of[[0,0],[.32,.48],[.86,.88],[.91,.84],[.99,0]])t.addColorStop(s,`rgba(10,12,15,${r})`);n.fillStyle=t,n.fillRect(0,0,Fe,e);let i=n.createLinearGradient(0,0,Fe,0);for(let[s,r]of[[.018,0],[.061,1],[.939,1],[.982,0]])i.addColorStop(s,`rgba(0,0,0,${r})`);return n.globalCompositeOperation="destination-in",n.fillStyle=i,n.fillRect(0,0,Fe,e),Fr}function Km(n,e,t){let i=t===4?45:32,s=Fe-i,r="#e5ff00",a=Fi(e.id||e.name);if(t===4)n.drawImage(D2(),0,Ke*.78,Fe,Ke*.22);else{let c=n.createLinearGradient(0,Ke*.78,0,Ke);c.addColorStop(0,"rgba(10,12,15,0)"),c.addColorStop(.32,"rgba(10,12,15,.48)"),c.addColorStop(1,"rgba(10,12,15,.88)"),Ct(n,c,0,Ke*.78,Fe,Ke*.22)}if(Ln(n,i-5,29,154,37,"#0a0c10b8",8),ao(n,i+8,41,36,12,a,"#e9edf2"),Mt(n,e.number||"\u2014",i+53,55,17,En,{mono:!0,width:85}),t===4)L2(n,s+4);else if(t===3)Mt(n,"SSR",s-38,60,30,"#23152b",{align:"center",weight:900,mono:!0});else{let c=n.createLinearGradient(0,24,22,83);for(let[h,u]of[[0,"#ffffff"],[.38,pi[t]],[.48,"#858996"],[.56,"#f7f4ed"],[1,pi[t]]])c.addColorStop(h,u);Ln(n,s-84,27,88,46,t===2?"#102026d9":c,13),Mt(n,Jm[t],s-38,60,30,t===2?"#d7fff5":zt,{align:"center",weight:900,mono:!0})}e.revealInk||ch(n,e,t),t===3&&Ln(n,i-11,724,s-i+22,140,"#bcd7d916",12),n.save(),n.shadowColor="#040509",n.shadowBlur=5;let{prefix:o,name:l}=oo(e);Mt(n,[o,Nr[e.classId]].filter(Boolean).join("  /  "),i,751,16,r,{width:295}),hh(n,l,t,e.isFoil),Mt(n,e.skillName||"",i,831,23,En,{width:s-i-176}),n0(n,e.skillEffect||"",i,843,s-i-174,31,16,"#ebeff4",600);for(let[c,[h,u]]of[["ATK",e.atk],["HP",e.hp]].entries()){let f=803+c*37;Mt(n,h,s-145,f,15,r,{mono:!0}),!e.isFoil&&!e.revealInk&&Cf(n,u,s,f)}e.artStatus==="pending"&&Mt(n,"\u663E\u5F71 "+Math.round(100*(e.artProgress||0))+"%",i,93,17,En,{mono:!0}),n.restore(),t===2&&(n.strokeStyle="#a8dbd666",n.lineWidth=1.3,n.strokeRect(2,2,Fe-4,Ke-4))}function U2(n,e){Ct(n,"#0e141c",0,0,Fe,Ke);let t=n.createRadialGradient(402,302,9,402,302,640);t.addColorStop(0,e+"a3"),t.addColorStop(1,e+"03"),Ct(n,t,0,0,Fe,Ke),n.lineWidth=1,n.strokeStyle="#dff4fc2e",n.beginPath();for(let i=-680;i<=Fe;i+=49)n.moveTo(i,0),n.lineTo(i+670,Ke);for(let i=55;i<Ke;i+=55)n.moveTo(0,i),n.lineTo(Fe,i);n.stroke(),hn(n,[0,107,130,0,308,0,0,374],e+"42"),hn(n,[0,513,483,0,506,0,0,560],"#caf9fa26"),i0(n,6,248,145,410,"#e5f6ff51",11)}function rh(n){let e=n.getContext("2d");return e.imageSmoothingQuality="high",e.setTransform(n.width/Fe,0,0,n.height/Ke,0,0),e}function F2(n,e,t,i,s){let r=xt(e),a=Math.max(1,Math.min(4,Number(e.seriesId)||1)),o=(q=t)=>Yt(q,Math.ceil(q*Ke/Fe)),l=i==="layers",c=i==="inspect-front",h="./assets/series-"+a+".webp",u=e.artUrl||"",f=!e.artLayout&&(e.artStatus==="ready"||u.includes("/game-media/")),d=e.artLayout==="scene"||f||r===3&&e.previewUrl&&e.artLayout!=="layered",g=r===2||!d,v=u===h?"":u,m=g?e.sceneSubjectUrl||e.cutoutUrl||(!e.artLayout||r===2?v:""):"",p=r===2?"":e.previewUrl||(e.artLayout||d?u:h),b=jm[a-1],M=Math.min(t,2048),x=r===4?Math.min(Math.max(2048,t),Math.ceil(M*(1+2*.216)/(1+2*.06))):M,T=l||c||r>=3?{hud:o(),subject:m?o(x):Yt(1,1),subjectFoil:r===4?m?o(Math.min(640,M)):Yt(1,1):null,ssrGuide:r===3?wm():null,scene:r>2||c?o(M):null,accentColor:b}:null,P=l?T.hud:o();T&&Km(rh(T.hud),e,r);let A=!0,E=null,y=null,S=null,R=null,U=null,O=null,H={x:.5,y:.25},G=Fi(e.id);function V(q){r===4&&y&&!y.transparent?Af(q,y.image,0,0,Fe,Ke,.12):r===2?Sm(q,Fe,Ke,b,G):E?Af(q,E,0,0,Fe,Ke,.12):U2(q,b),r===3&&y&&!y.transparent&&pf(q,y,35,30,Fe-70,Ke*1.02)}function ne(q){if(!y||r===3&&!y.transparent)return;if(r===4){if(y.transparent){let ge=.06,W=Ke*.03;am(q,y,-Fe*ge,W,Fe*(1+2*ge),Ke*(1+ge)-W)}return}let te=y.transparent?0:35;pf(q,y,te,30,Fe-2*te,Ke*1.02)}function Z(q,te=0,ge=0,W=0,ie=1,pe){if(r===4){let he=(1-Os)/(2*Ui);te=Math.max(-he,Math.min(he,te)),ge=Math.max(-he,Math.min(he,ge))}if(q.save(),q.beginPath(),q.rect(0,0,Fe,Ke),q.clip(),T?.scene)if(r===4){let he=1/Os;q.drawImage(T.scene,Fe*((1-he)/2-te*Ui*he),Ke*((1-he)/2-ge*Ui*he),Fe*he,Ke*he)}else if(r===3&&y?.transparent){let he=Math.min(.04,Math.max(-.04,te*.04)),Ne=Math.min(.04,Math.max(-.04,ge*.04));q.drawImage(T.scene,Fe*he,Ke*Ne,Fe,Ke)}else{let he=r===2?7:0;q.drawImage(T.scene,-he*(1+te),-he*(1+ge),Fe+2*he,Ke+2*he)}else V(q);r===2?(yf(q,Fe,Ke,b,G,te,ge),e.isFoil&&ie>0&&(q.save(),ui(q,Fe,Ke,ie),yf(q,Fe,Ke,b,G,te,ge,!0),q.restore())):r===4?(Vm(q,te,ge,W,y?.transparent,T.featureCenter),Ym(q,te,ge,W)):(Rm(q,W,te,ge,H),Em(q,te,ge,W)),q.save(),r===2&&y?.transparent&&(q.shadowColor=b,q.shadowOffsetX=2+3*te,q.shadowOffsetY=-2-3*ge,q.shadowBlur=3),y&&(r===4?(q.translate(Fe*(ro*te-.216),Ke*(ro*ge-.216)),q.scale(1+2*.216,1+2*.216),q.save(),q.shadowColor="rgba(41,43,66,.24)",q.shadowBlur=T.subject.width*.009,q.shadowOffsetX=(.007-te*.024)*q.canvas.width,q.shadowOffsetY=(.009-ge*.024)*q.canvas.height,q.drawImage(T.subject,0,0,Fe,Ke),q.restore(),S&&Gm(q,S,te,ge,W)):r===3&&y.transparent?(q.shadowColor="#ddbb7f",q.shadowBlur=2,q.drawImage(T.subject,-Fe*te*.02,-Ke*ge*.02,Fe,Ke)):T?q.drawImage(T.subject,0,0,Fe,Ke):ne(q)),q.restore(),r===3&&Cm(q,W,te),T?q.drawImage(T.hud,0,0,Fe,Ke):Km(q,e,r),e.isFoil&&l0(q,e,r,ie,W),(e.isFoil||e.revealInk)&&Df(q,e,r,ie,pe),Lf(q,e,r,W,ie),q.restore()}function oe(){if(T){if(T.accentColor=b,T.hasSubject=!!y?.transparent,T.scene&&V(rh(T.scene)),y){let q=rh(T.subject);if(q.clearRect(0,0,Fe,Ke),q.save(),r===4){let te=1/(1+2*.216);q.scale(te,te),q.translate(Fe*.216,Ke*.216)}ne(q),r===4&&y.transparent&&R!==y&&(S=Hm(T.subject,T.subjectFoil,!l),T.featureCenter=S.face,R=y),q.restore()}if(r===4&&!T.hasSubject&&(!m||y)&&(y||E)&&U!==(y||E)&&(T.featureCenter=Mf(T.scene),U=y||E),r===3){let q=y||E,te=y?.transparent?null:E;q&&(q!==U||te!==O)&&(H=Tm(T.ssrGuide,y?.transparent?T.subject:T.scene,!!y?.transparent),U=q,O=te)}}l||Z(rh(P))}oe(),m&&n.get(m).then(async q=>{if(!A)return;h0(e,m,q);let te=Ns(q);if(!te&&r===2&&v&&v!==m&&(te=Ns(await n.get(v))),r>=3&&!te?.transparent&&e.cutoutUrl&&e.cutoutUrl!==m){let ge=Ns(await n.get(e.cutoutUrl));ge?.transparent&&(te=ge)}!A||!te||(y=te,b=y?.accent||b,oe(),s())}),r>2&&n.get(p||h).then(async q=>{!q&&A&&e.previewUrl&&u&&(q=await n.get(u)),!q&&A&&p!==h&&(q=await n.get(h)),!(!A||!q)&&(E=q,oe(),s())});let xe=c||r>=3&&!l?Z:i==="front"&&e.isFoil?o0(P,e,r):null;return{canvas:P,layers:T,drawPaper:xe,dispose(){A=!1}}}function u0(){let n=new Rf,e,t=new Map,i=new Map;return{anisotropy:1,detailWidth:1024,tableWidth:512,backMask(s){return t.has(s)||t.set(s,vm(s)),t.get(s)},sheet(s,r={},a=1024,o=()=>{}){let l=["front","layers","inspect-front","webgl-front"].includes(s),c=Math.max(128,Math.round(a));if(l&&!r.mystery&&xt(r)>=2)return F2(n,r,c,s,o);let h=xt(r),u=!!(l&&!r.mystery&&r.isFoil),f=s==="inspect-front",d=h===0&&u,g=s==="webgl-front"&&(h===1||d)&&!r.mystery,v=u&&(f||s==="webgl-front");if(l&&(s=r.mystery?"hidden":"front"),s==="back"||s==="hidden"){let H=s==="hidden"||r.mystery?0:xt(r),G=i.get(H);if(!G||G.width<c){G=Yt(c,Math.ceil(c*Ke/Fe));let V=G.getContext("2d",{alpha:!1});V.scale(G.width/Fe,G.height/Ke),gm(V,H),i.set(H,G)}return{canvas:G,dispose(){}}}let m=Yt(c,Math.ceil(c*Ke/Fe)),p=m.getContext("2d",{alpha:!1}),b=Math.min(c,1024),M=()=>Yt(b,Math.round(b*Ke/Fe)),x=g||d?M():null,T=null,P=null,A=!0,E=null,y=null,S=Math.max(1,Math.min(4,Number(r.seriesId)||1));function R(H,G,V,ne,Z=0,oe=0){if(d&&V>0){let xe=Math.round((Z*.93-oe*.46)*640);if(P!==xe){T??=M();let q=T.getContext("2d");q.setTransform(T.width/Fe,0,0,T.height/Ke,0,0),q.clearRect(0,0,Fe,Ke),qc(q,Z,oe),q.globalCompositeOperation="destination-in",q.drawImage(x,0,0,Fe,Ke),q.globalCompositeOperation="source-over",P=xe}H.save(),ui(H,Fe,Ke,V),H.drawImage(T,0,0,Fe,Ke),H.restore()}u&&l0(H,r,h,V,G),Df(H,r,h,V,ne)}let U=()=>{if(A)if(p.setTransform(m.width/Fe,0,0,m.height/Ke,0,0),s==="pack")I2(p,S,E);else{let H=Ns(E);h===0&&(e??=Vc(p)),P2(p,r,H,y,u,e),x&&(d?um(x,H,r.artStatus==="pending"):mf(x,H,r.artStatus==="pending",g),P=null),u&&!v&&R(p,0,1)}};if(U(),s==="pack"||s==="front"){let H="./assets/series-"+S+".webp",G=r.artUrl!==H?r.artUrl:"",V=s==="pack"?"./assets/street/series-"+S+".png":r.cutoutUrl||G,ne=()=>{A&&(U(),o())};n.get(V).then(async Z=>{A&&s==="front"&&h0(r,V,Z),!Z&&A&&s==="front"&&G&&G!==V&&(Z=await n.get(G)),A&&Z&&(E=Z,ne())}),s==="front"&&Nr[r.classId]&&n.get("./assets/street/"+r.classId+".png").then(Z=>{A&&Z&&(y=Z,ne())})}let O=f&&(h===1||u||r.revealInk)?(H,G,V,ne,Z=1,oe)=>{if(H.drawImage(m,0,0,Fe,Ke),h===1){x||(x=M(),T=M(),mf(x,Ns(E),r.artStatus==="pending",!1));let xe=Math.round(-G*474+V*245);xe!==P&&(fm(x,T,xe),P=xe),H.drawImage(T,0,0,Fe,Ke)}(u||r.revealInk)&&R(H,ne,Z,oe,G,V),Lf(H,r,h,ne,Z)}:u&&!v?o0(m,r,h):null;return{canvas:m,spotPlate:g?x:null,drawPaper:O,dispose(){A=!1,x=T=null}}},dispose(){i.clear(),t.clear(),n.dispose(),e=null}}}var N2=12963029,en=(n=0,e=0,t=0)=>new k(n,e,t),et=wc.clamp,tn=wc.lerp,Rt=n=>n*n*(3-2*n),Dn=Math.PI*2;function co(n,e,t){let i=new Ei,s=-n/2,r=-e/2;return i.moveTo(s+t,r),i.lineTo(s+n-t,r),i.quadraticCurveTo(s+n,r,s+n,r+t),i.lineTo(s+n,r+e-t),i.quadraticCurveTo(s+n,r+e,s+n-t,r+e),i.lineTo(s+t,r+e),i.quadraticCurveTo(s,r+e,s,r+e-t),i.lineTo(s,r+t),i.quadraticCurveTo(s,r,s+t,r),i}function f0(){let n=Yt(256,256),e=n.getContext("2d"),t=Vs(1654);e.fillStyle="#929292",e.fillRect(0,0,256,256);for(let s=0;s<256;s++){let r=Math.floor(95+t()*90);e.fillStyle="rgb("+[r,r,r].join(",")+")",e.fillRect(0,s,256,1);for(let a=0;a<4;a++)e.fillStyle="rgba(255,255,255,.13)",e.fillRect(t()*256,s,4+t()*28,1)}let i=new Ti(n);return i.wrapS=i.wrapT=cr,i.repeat.set(2,2),i}function d0(n,e){n.traverse(t=>{for(let i of[].concat(t.material||[]))for(let s of[...Object.values(i),...Object.values(i.uniforms||{}).map(r=>r.value)])s?.userData?.sharedCardBack||s?.isTexture&&!s.isRenderTargetTexture&&s.anisotropy!==e&&(s.anisotropy=e,s.needsUpdate=!0)})}function ho(n=N2,e=.28){return new an({color:n,metalness:.78,roughness:e})}function Dt(n,e,t,i=0,s=0,r=0){let a=new Et(e,t);return a.position.set(i,s,r),n.add(a),a}function Uf(n,e,t,i,s,r,a=0,o=0,l=0,c=.025,{curveSegments:h=7,bevelSegments:u=3}={}){let f=new Ms(co(e,t,s),{depth:i,bevelEnabled:c>0,bevelSegments:u,steps:1,bevelSize:c,bevelThickness:c,curveSegments:h});f.translate(0,0,-i*.5);let d=Dt(n,f,r,a,o,l);return d.castShadow=!0,d.receiveShadow=!0,d}function Gs(n,e,t,i=1){let s=[];for(let l of e)for(let c=1;c<l.length;c++)s.push(...l[c-1],...l[c]);let r=new mt;r.setAttribute("position",new Qe(s,3));let a=new Yi({color:t,transparent:i<1,opacity:i,depthWrite:!1}),o=new da(r,a);return n.add(o),o}function Ff(n,e,t,i,s=0,r=0){return co(n,e,t).getPoints(10).map(a=>[a.x+s,a.y+r,i])}function Br(n){let e=new Set,t=new Set,i=new Set;n.traverse(s=>{if(s.geometry&&e.add(s.geometry),s.material)for(let r of[].concat(s.material))t.add(r);s.userData.cancelPrint?.(),s.userData.disposeTarget?.(),s.isInstancedMesh&&s.dispose()});for(let s of t)if(!s.userData.sharedCardBack){for(let r of Object.values(s))r?.isTexture&&i.add(r);for(let r of Object.values(s.uniforms||{}))r?.value?.isTexture&&i.add(r.value);s.dispose()}for(let s of e)s.dispose();for(let s of i)s.userData.sharedCardBack||s.dispose();n.clear()}function p0(n){let e=new xs;e.background=new Ze(5923436);let t=[[-5,2,4,5,8,1,16777215,3.8],[4,2,3,1.4,7,1,14086143,3.7],[2,-4,4,7,.7,.7,13953018,1.7],[-2,6,-2,6,2,3,15069183,1.9],[0,0,-5,8,8,1,4607576,.8]];for(let[r,a,o,l,c,h,u,f]of t)Dt(e,new oi(l,c,h),new At({color:new Ze(u).multiplyScalar(f)}),r,a,o);let i=new Cr(n),s=i.fromScene(e,.025,.1,35);return i.dispose(),Br(e),s}function m0(n,e,t){let o=t-.012,l=[[n/2-t,e/2-t],[-n/2+t,e/2-t],[-n/2+t,-e/2+t],[n/2-t,-e/2+t]],c=[];l.forEach(([M,x],T)=>{for(let P=0;P<=24;P++){let A=(T+P/24)*Math.PI/2;c.push([M,x,Math.cos(A),Math.sin(A)])}});let h=[0,0,.02],u=[.5,.5],f=[];for(let[M,[x,T,P,A]]of c.entries()){let E=x+o*P,y=T+o*A;h.push(E,y,.02),u.push(.5+E/(n-2*.012),.5+y/(e-2*.012)),f.push(0,M+1,(M+1)%c.length+1)}let d=new mt;d.setAttribute("position",new Qe(h,3)),d.setAttribute("uv",new Qe(u,2)),d.setIndex(f),d.computeVertexNormals();let g=[],v=[],m=[];function p(M,x){let T=x/8*Math.PI/2,P=x===8?0:Math.cos(T),A=Math.sin(T),E=o+.012*P,y=M*(.02-.012*(1-A)),S=g.length/3;for(let[R,[U,O,H,G]]of c.entries()){if(g.push(U+E*H,O+E*G,y),v.push(P*H,P*G,A*M),S===0)continue;let V=S-c.length+R,ne=S-c.length+(R+1)%c.length;m.push(V,ne,V+c.length,ne,ne+c.length,V+c.length)}}for(let M=8;M>=0;M--)p(-1,M);for(let M=0;M<=8;M++)p(1,M);let b=new mt;return b.setAttribute("position",new Qe(g,3)),b.setAttribute("normal",new Qe(v,3)),b.setIndex(m),{face:d,rim:b}}var g0=`
${Fc}
float foilHash(vec2 p) {
  vec3 h = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  h += dot(h, h.yzx + 33.33);
  return fract((h.x + h.y) * h.z);
}
vec3 screenFoil(vec3 ink, vec3 light) {
  return ink + (1.0 - min(ink, vec3(1.0))) * clamp(light, 0.0, 1.0);
}
float filteredSine(float phase) {
  return sin(phase) * (1.0 - smoothstep(0.8, 3.1, fwidth(phase)));
}
float track(float x) {
  float d = abs(fract(x + 0.5) - 0.5);
  return (1.0 - smoothstep(0.015, 0.032 + fwidth(x) * 0.5, d)) *
         (1.0 - smoothstep(0.20, 0.55, fwidth(x)));
}
// x is the local groove normal, y the engraved diamond/star-orbit coverage.
vec2 grating(vec2 p) {
  vec2 q = p * vec2(1.0, 1.4);
  float warp = 0.25 * sin(9.0 * q.y - 3.0 * q.x);
  float rulings = filteredSine((q.x + q.y) * 425.0 + 2.8 * warp + 12.0 * uTilt.x);
  vec2 diamond = vec2(q.x + q.y, q.x - q.y) * 7.5;
  float etch = max(track(diamond.x), track(diamond.y));
  float orbit = track(length((q - vec2(0.14, 0.76)) * vec2(1.0, 0.78)) * 6.5);
  return vec2(rulings, max(etch, orbit * 0.76));
}
float spectralPhase(vec2 p, vec2 cuts) {
  return dot(p, vec2(0.91, -0.57)) + dot(uTilt, vec2(1.80, -1.13))
       + 0.065 * sin(uTime * 0.49) + cuts.x * 0.24 + cuts.y * 0.085;
}
float diagonalGlare(vec2 p) {
  return 1.-smoothstep(.012,.104,abs(opalDistance(p,uTilt,uTime)));
}
// Coordinates are registered against the painted face on this particular plate.
float featureReserve(vec2 p) {
  return 1. - smoothstep(.62,1.14,length((p-uFeatureCenter.xy)/uFeatureCenter.zw));
}
// Two separately registered grids: each cell has a different spectral angle,
// activation threshold and stamp size. No time-dependent hash or popping at cell seams.
vec4 mosaic(vec2 p, vec2 grid, float salt, float viewPhase) {
  vec2 g = p * grid;
  g.x += 0.43 * mod(floor(g.y), 2.0);
  vec2 id = floor(g) + vec2(seed + salt, 2.0 * salt);
  float cellPhase = foilHash(id);
  float threshold = foilHash(id + 71.2);
  float alignment = 0.5 + 0.5 * cos(6.28318 * (cellPhase - viewPhase));
  vec2 center = 0.48 + 0.12 * vec2(foilHash(id+4.6), foilHash(id+9.3));
  vec2 halfSize = vec2(0.16, 0.16) + 0.12 * vec2(foilHash(id+12.0), foilHash(id+17.0));
  vec2 dist = abs(fract(g) - center) - halfSize;
  vec2 aa = max(fwidth(p * grid), vec2(0.045));
  vec2 box = 1.0 - smoothstep(-aa, aa, dist);
  float window = smoothstep(0.56 + threshold * 0.26, 0.95, alignment);
  float cover = box.x * box.y * window * step(0.48, foilHash(id + 63.0));
  return vec4(opalSpectrum(cellPhase + uTilt.x * 2.0 + uTilt.y * 0.63 + salt * 0.13), cover);
}
vec3 sceneFoil(vec3 ink, vec2 p, float permission) {
  float distance = opalDistance(p,uTilt,uTime);
  float window = 1.-smoothstep(.06,.31,abs(distance));
  vec2 cuts = grating(p);
  float phase = spectralPhase(p,vec2(cuts.x*.07,cuts.y*.35));
  vec3 hue = opalSpectrum(phase);
  float view = dot(uTilt,vec2(1.18,-.84))+.16*sin(uTime*.56);
  vec4 coarse = mosaic(p,vec2(14.,20.),2.1,view);
  vec4 fine = mosaic(p+vec2(.023,.017),vec2(24.,33.),9.1,view*1.18);
  float veil = .18+.12*(.5+.5*cos(6.283*(phase+.16)));
  vec3 color = screenFoil(ink,hue*veil*permission);
  float ruling = (.037*(.5+.5*cuts.x)+.083*cuts.y)*window;
  return screenFoil(color,permission*(hue*ruling+window*(coarse.rgb*coarse.a*.45+fine.rgb*fine.a*.32)));
}
float diamondDust(vec2 p) {
  vec2 grid=vec2(88.,123.), g=p*grid, id=floor(g);
  vec2 center=.20+.60*vec2(foilHash(id+19.),foilHash(id+29.));
  vec2 d=fract(g)-center;
  float size=.064+.05*foilHash(id+17.);
  float aa=max(.035,max(fwidth(p.x)*grid.x,fwidth(p.y)*grid.y)*.55);
  float point=1.-smoothstep(max(0.,size-aa),size+aa,length(d));
  float twinkle=.40+.60*pow(.5+.5*cos(uTime*.76+6.283*foilHash(id+7.)+uTilt.x*3.),3.);
  return point*twinkle;
}
vec3 frameFoil(vec2 p, float engraving, float plateValue) {
  float frameTime=uTime*${es};
  float refGate=frontOpalGate(p,uTilt,frameTime);
  float grain=filteredSine(dot(p,vec2(1580.,790.))+2.*sin(p.y*11.));
  vec3 pearl=sRGBTransferEOTF(vec4(.93,.94,.97,1.)).rgb;
  float warmth=.5+.5*sin(dot(p,vec2(3.,-4.))+.7);
  pearl+=mix(vec3(-.012,.001,.010),vec3(.029,.012,-.030),warmth);
  pearl*=.84+.16*plateValue+.012*grain+.025*engraving;
  vec3 fire=opalSpectrum(dot(p,vec2(1.79,1.16))+dot(uTilt,vec2(1.21,-.78))+.12*sin(frameTime*.57)+engraving*.035);
  vec3 metal=mix(pearl,fire*(.97+.025*grain),refGate*.95);
  float edge=lineFalloff(.0007,.0027,borderDistance(p));
  return metal + (.045+.10*refGate)*edge + diamondDust(p)*mix(vec3(.38,.34,.30),fire*.50,.32);
}
vec3 characterSpeckles(vec2 p) {
  vec2 count=vec2(42.,58.), grid=p*count, id=floor(grid)+seed;
  float site=foilHash(id+7.), pick=foilHash(id+33.);
  vec2 d=fract(grid)-(.23+.54*vec2(foilHash(id+51.),foilHash(id+82.)));
  float aa=clamp(max(fwidth(p.x)*count.x,fwidth(p.y)*count.y)*.55,.018,.36);
  float size=.074+.052*pick;
  float core=1.-smoothstep(max(0.,size-aa),size+aa,length(d));
  float blink=.14+.86*pow(.5+.5*cos(pick*6.283+dot(uTilt,vec2(14.,10.))+uTime*2.2),3.);
  vec3 color=pick<.25?vec3(.26,.90,1.):pick<.5?vec3(1.,.30,.70):pick<.75?vec3(1.,.74,.31):vec3(.92,.96,1.);
  return step(.78,site)*blink*core*color;
}
float softDust(vec2 p,vec2 grid,float salt,float speed) {
  vec2 g=p*grid;
  g.y-=uTime*speed;
  g.x+=.14*sin(p.y*8.+uTime*.32+salt);
  vec2 id=floor(g)+salt+seed;
  vec2 d=fract(g)-(.19+.62*vec2(foilHash(id),foilHash(id+6.3)));
  float r=.033+.036*foilHash(id+13.);
  float breathe=.23+.77*pow(.5+.5*sin(uTime*.94+6.283*foilHash(id+25.)+uTilt.y*2.),2.);
  return exp(-dot(d,d)/(r*r))*breathe;
}
float platinumStars(vec2 p) {
  vec2 g=p*vec2(11.,16.);
  g+=vec2(.04*sin(uTime*.36),-.037*uTime);
  vec2 id=floor(g)+seed;
  vec2 d=(fract(g)-(.22+.56*vec2(foilHash(id+17.),foilHash(id+39.))))/vec2(.094,.132);
  float sdf=pow(abs(d.x),.58)+pow(abs(d.y),.58);
  float aa=clamp(fwidth(p.y)*16./.132,.04,.60);
  float breathe=.5+.5*cos(6.283*foilHash(id+12.)+uTime*1.05+dot(uTilt,vec2(3.8,-2.2)));
  return step(.49,foilHash(id+78.))*(.16+.84*breathe*breathe)*
         (1.-smoothstep(1.-aa,1.+aa,sdf)+.075*exp(-dot(d,d)));
}
`;var v0=`
uniform sampler2D ssrRegistration;
const float SSR_TAU = 6.2831853;
const vec3 champagne = vec3(1.0, .7454, .2542); // sRGB #FFE08A
const vec3 royal = vec3(.4851, .1356, 1.0);     // sRGB #B967FF
const vec3 pearl = vec3(1., .911, .735);

float ssrHash(vec2 id) {
  vec3 p=fract(id.xyx*vec3(.1031,.1127,.1379));
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
vec3 screenSsr(vec3 ink, vec3 light) {
  return ink + (1.-min(ink,vec3(1.)))*clamp(light,0.,1.);
}
vec3 alloy(float phase) {
  return mix(royal,champagne,smoothstep(.13,.84,.5+.5*sin(SSR_TAU*phase)));
}
float skinReserve(vec3 linearInk) {
  vec3 s=sRGBTransferOETF(vec4(linearInk,1.)).rgb;
  return smoothstep(-.01,.035,s.r-s.g)*smoothstep(-.012,.042,s.r-s.b)
       * smoothstep(-.16,-.065,s.g-s.b)*smoothstep(.15,.34,s.r)*(1.-smoothstep(.35,.51,s.r-s.g));
}
float reliefLine(float distance, float width) {
  float aa=max(fwidth(distance)*.65,.00035);
  return 1.-smoothstep(max(0.,width-aa),width+aa,abs(distance));
}
// Height and its analytical UV gradient. Filter the grooves that fall below one pixel.
vec3 engravedHeight(vec2 p) {
  vec2 q=p*vec2(1.,1.4);
  float a=q.x*8.8+1.48*sin(q.y*4.9);
  float b=q.y*8.4-1.26*cos(q.x*5.3);
  float phase=dot(q,vec2(167.,132.))+38.*sin(a)+31.*cos(b);
  vec2 grad=vec2(167.,132.) + 38.*cos(a)*vec2(8.8,7.252*cos(q.y*4.9))
                           -31.*sin(b)*vec2(6.678*sin(q.x*5.3),8.4);
  float filtered=1.-smoothstep(.95,3.14,fwidth(phase));
  return vec3(.5+.5*sin(phase)*filtered, .5*cos(phase)*filtered*grad*.0045);
}
vec3 emboss(vec3 ink,vec2 uv,vec3 halfEye,float amount) {
  vec3 h=engravedHeight(uv);
  vec3 n=normalize(vec3(-h.yz,1.));
  float spec=pow(max(0.,dot(n,halfEye)),19.);
  float rake=dot(uv,vec2(.86,.49))-dot(uTilt,vec2(.88,-.52))+.085*sin(uTime*.53);
  float swath=.19+.81*pow(.5+.5*cos(SSR_TAU*(rake*1.29-.64)),2.);
  vec3 dye=alloy(rake*.95+.19*h.x+.18*n.x);
  float ridge=h.x*h.x;
  vec3 base=ink*(1.-amount*swath*(.09+.15*ridge));
  vec3 light=amount*(dye*(.11*ridge+spec*.68)*swath+pearl*spec*spec*.085);
  if(uIsFoil>.5) {
    float slash;
    float coat=kiraSweepMask(uv,slash);
    vec3 flashes=kiraDust(uv,vec2(37.,51.),uTilt,uTime,.92,0.);
    float peak=pow(spec,3.)*ridge*swath*amount;
    light+=coat*peak*(kiraSpectrum(rake*2.4+h.x+n.x)*.28+flashes*1.9);
  }
  return screenSsr(base,light);
}
float softBeam(float perpendicular,float width) {
  float d=perpendicular/width;
  return exp(-d*d*2.);
}
vec3 stageRays(vec2 p) {
  float t=uTime, diffusion=.84+.16*sin(p.y*12.+sin(p.x*9.+t*.3));
  float top=smoothstep(.04,.88,p.y);
  float x=p.x-(p.y-.61)*(.40+.033*sin(t*.31));
  float a=softBeam(x-.19-.083*sin(t*.42),.090);
  float b=softBeam(x-.53-.067*sin(t*.35+.7),.065);
  float c=softBeam(x-.80-.087*cos(t*.39),.120);
  return top*diffusion*(champagne*(a*.25+c*.17)+royal*b*.20);
}
// Stable cells drift vertically. An analytical footprint keeps tiny distant leaves from flickering.
vec3 stageMotes(vec2 uv,vec2 grid,float speed,float salt,float nearLayer) {
  vec2 g=uv*grid;
  g.x+=.18*sin(uv.y*6.1+uTime*.31+salt);
  g.y-=uTime*speed;
  g.x+=.46*mod(floor(g.y),2.);
  vec2 id=floor(g)+vec2(salt,seed);
  vec2 site=.23+.54*vec2(ssrHash(id),ssrHash(id+17.1));
  vec2 d=fract(g)-site;
  float rand=ssrHash(id+37.2);
  float angle=rand*SSR_TAU+uTime*(.26+.20*rand);
  vec2 leaf=vec2(dot(d,vec2(cos(angle),sin(angle))),dot(d,vec2(-sin(angle),cos(angle))));
  float aa=clamp(max(fwidth(uv.x)*grid.x,fwidth(uv.y)*grid.y),.004,.09);
  float shape=abs(leaf.x)*.72+abs(leaf.y)*1.80;
  float glint=.24+.76*pow(.5+.5*cos(uTime*1.34+rand*19.+dot(uTilt,vec2(6.,-3.))),2.);
  float flakes=(1.-smoothstep(.040-aa,.040+aa,shape))*glint;
  float radius=length(d);
  float bokeh=exp(-radius*radius/(.004+.003*rand))*.30 + exp(-abs(radius-.079)*88.)*.095;
  vec2 star=abs(d)/vec2(.108,.153);
  float sdf=pow(star.x,.57)+pow(star.y,.57);
  float flare=(1.-smoothstep(.85-aa,1.05+aa,sdf))*glint*glint;
  if(rand>.82) return pearl*flare*1.48;
  if(rand>.63) return mix(champagne,royal,rand-.49)*bokeh*(.44+.56*nearLayer)*glint;
  return champagne*flakes*(.68+.52*nearLayer);
}
float apertureDistance(vec2 p) {
  vec2 e=min(p,1.-p)*vec2(1.,1.4);
  return min(min(e.x,e.y),(e.x+e.y-.073)*.707107);
}
float gildedSweep(vec2 p) {
  float angle=atan(p.y-.5,p.x-.5+.000001);
  return pow(.5+.5*cos(angle-SSR_TAU*uTime*.105+uTilt.x*2.2),7.);
}
vec3 crystalFrame(vec2 p,float edge,vec3 halfEye) {
  vec2 q=p*vec2(1.,1.4);
  vec2 g=q*43., cell=floor(g), f=fract(g), winner=vec2(0.), local=vec2(0.);
  float first=9.,second=9.;
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) {
    vec2 o=vec2(float(x),float(y)),id=cell+o;
    vec2 v=o+.16+.67*vec2(ssrHash(id),ssrHash(id+9.3))-f;
    float dist=dot(v,v);
    if(dist<first){second=first;first=dist;winner=id;local=-v;}
    else second=min(second,dist);
  }
  vec2 facets=vec2(ssrHash(winner+14.3),ssrHash(winner+68.7))-.5;
  float cut=1.-smoothstep(.012,.085,sqrt(second)-sqrt(first));
  // Each crystal has a second cleavage plane, polished across the grain of its neighbour.
  float cleavage=dot(local,normalize(facets+vec2(.027,-.011)))+.07;
  float plane=smoothstep(-.025,.025,cleavage);
  vec2 normal=facets*1.48+(plane-.5)*vec2(.42,-.31);
  float shine=pow(max(0.,dot(normalize(vec3(normal,1.)),halfEye)),27.);
  float orbit=atan(p.y-.5,p.x-.5+.000001)/SSR_TAU;
  float sweep=gildedSweep(p);
  vec3 hue=alloy(orbit*1.85+.52*facets.x+dot(uTilt,vec2(1.12,-.73))+.12*sin(uTime*.41));
  float trench=reliefLine(edge-.012,.0021)+reliefLine(edge-.031,.0014);
  vec3 metal=hue*(.16+.16*facets.y+.10*plane+.79*shine)+vec3(.032,.014,.029);
  metal*=1.-.78*min(1.,trench);
  metal=screenSsr(metal,(champagne*.19+hue*.11)*(cut+.45*exp(-abs(cleavage)*56.))*(.40+shine));
  float gild=reliefLine(edge-.005,.0015)+reliefLine(edge-.036,.0017);
  return metal+champagne*gild*(.50+1.23*sweep)+pearl*shine*shine*.27;
}
vec3 fittings(vec3 base,vec2 p) {
  vec2 px=vec2(p.x,1.-p.y)*vec2(640.,896.);
  float h=(px.y-27.)/46.;
  float x=px.x-524.-13.*(1.-h);
  float badge=min(min(x,75.-x),min(h,1.-h)*46.);
  float coverage=smoothstep(-fwidth(badge),max(.02,fwidth(badge)),badge);
  float border=reliefLine(badge-2.1,.75);
  float sweep=gildedSweep(p);
  vec3 metal=mix(royal*.49,champagne*.87,.40+.60*(.5+.5*sin(h*4.1+x*.018+uTilt.x*2.9)));
  base=mix(base,screenSsr(metal,pearl*(.31*sweep+.38*border)),coverage);
  float dash=reliefLine(px.y-724.75,.77)*smoothstep(33.,35.,px.x)*(1.-smoothstep(215.,217.,px.x));
  return mix(base,champagne*(.62+.88*sweep),dash);
}
vec3 ssrFace(vec2 p) {
  vec3 halfEye=normalize(normalize(vec3(uTilt,1.))+normalize(vec3(-.40,.38,.89)));
  vec2 bg=p-uTilt*.040*uSeparateSubject;
  vec2 fg=p+uTilt*.020*uSeparateSubject;
  vec3 ink=texture2D(scenePrint,clamp(bg,0.,1.)).rgb;
  vec4 actor=decodeInk(texture2D(subject,clamp(fg,0.,1.)));
  vec2 guide=texture2D(ssrRegistration,uSeparateSubject>.5?fg:p).rg;
  float fgInk=guide.r;
  float paper=1.-uSeparateSubject;
  float bgProtect=paper*max(guide.g,skinReserve(ink));
  float actorProtect=max(guide.g,skinReserve(actor.rgb));
  float allowBg=1.-smoothstep(.04,.48,bgProtect);
  float allowActor=1.-smoothstep(.04,.48,actorProtect);
  float edge=apertureDistance(p);
  float frame=1.-smoothstep(.039-fwidth(edge),.039+fwidth(edge),edge);
  float innerShade=.38*exp(-max(0.,edge-.041)*95.);
  float silhouette=texture2D(subject,clamp(fg+vec2(-.010,.012)-uTilt*.007,0.,1.)).a;
  float penumbra=texture2D(subject,clamp(fg+vec2(-.017,.020)-uTilt*.006,0.,1.)).a;
  float shadow=.23*silhouette+.11*penumbra;
  float vignette=.075*pow(clamp(length((p-.5)*1.52),0.,1.),2.);
  float permission=allowBg*(1.-paper*fgInk*.58);
  vec3 stage=emboss(ink*(1.-allowBg*(innerShade+vignette+shadow*uSeparateSubject)),bg,halfEye,.69*permission);
  stage=screenSsr(stage,permission*(stageRays(bg)+stageMotes(p-uTilt*.018,vec2(13.,19.),.27,26.1,0.)));
  if(frame>0.) stage=mix(stage,crystalFrame(p,edge,halfEye),frame*(1.-paper*fgInk));
  // The intact subject (or its registered ink edges on a legacy painting) sits ahead of the die.
  vec2 dx=vec2(.0045,0.),dy=vec2(0.,.0032);
  vec2 slope;
  if(uSeparateSubject>.5) {
    slope=vec2(texture2D(subject,fg-dx).a-texture2D(subject,fg+dx).a,
               texture2D(subject,fg-dy).a-texture2D(subject,fg+dy).a);
  } else {
    slope=vec2(texture2D(ssrRegistration,p-dx).r-texture2D(ssrRegistration,p+dx).r,
               texture2D(ssrRegistration,p-dy).r-texture2D(ssrRegistration,p+dy).r);
  }
  vec3 centerInk=paper>.5 ? ink : actor.rgb;
  float allow=paper>.5 ? allowBg : allowActor;
  vec3 person=emboss(centerInk,fg,halfEye,.54*allow);
  float rim=clamp(length(slope)*1.70,0.,1.);
  float facing=dot(slope/max(length(slope),.001),normalize(vec2(-.50,.73)+uTilt*.55));
  vec3 rimInk=alloy(facing*.40+dot(uTilt,vec2(.93,-.58))+.06*sin(uTime*.57));
  person=screenSsr(person,rimInk*allow*rim*(.68+.30*abs(facing)));
  vec3 color=mix(stage,person,paper>.5?fgInk:actor.a);
  float protectedFace=paper>.5?bgProtect:max(actorProtect*actor.a,guide.g);
  color+=stageMotes(p+uTilt*.055,vec2(8.,11.),.21,8.2,1.)*(1.-smoothstep(.035,.44,protectedFace))*(1.-frame)*(.95-.46*fgInk);
  if(uIsFoil>.5) {
    float slash;
    float mask=kiraSweepMask(p,slash);
    vec3 refraction=kiraDust(p+uTilt*.061,vec2(10.,15.),uTilt,uTime,.936,.24);
    color+=refraction*mask*(1.-smoothstep(.035,.44,protectedFace))*(1.-frame)*.73;
  }
  return fittings(color,p);
}
`;var x0=`
varying vec2 printUV;
varying vec2 uTilt;
#if CARD_RANK == 4
varying vec2 trimUV;
varying vec2 subjectProjection;
#endif
uniform float uTime;
void main() {
  printUV = uv;
#if CARD_RANK == 4
  trimUV=uv;
  vec3 axisX=modelViewMatrix[0].xyz, axisY=modelViewMatrix[1].xyz;
  vec3 anchor=modelViewMatrix[3].xyz-modelViewMatrix[2].xyz*UR_DEPTH;
  vec3 eye=normalize(-anchor);
#else
  vec3 eye = normalize(-modelViewMatrix[3].xyz);
#endif
  uTilt = vec2(dot(eye, normalize(modelViewMatrix[0].xyz)),
              dot(eye, normalize(modelViewMatrix[1].xyz)));
#if CARD_RANK >= 3
  // Even a stationary card in the binder sees a slowly moving studio reflection.
  float breathTime=uTime;
#if CARD_RANK == 4
#if UR_LAYER == 1
  breathTime *= ${es};
#endif
#endif
  uTilt += vec2(0.026 * sin(breathTime * 0.56), 0.018 * sin(breathTime * 0.41));
#endif
#if CARD_RANK == 4
  // Intersect the ray through each trim vertex with this physical print plane.
  // All four silhouettes meet the rolled lip, also when two cards overlap.
  vec3 plate=(modelViewMatrix*vec4(position,1.)).xyz;
  vec3 trim=plate-modelViewMatrix[2].xyz*UR_DEPTH;
  vec3 normal=normalize(cross(axisX,axisY));
  float denom=dot(trim,normal);
  float angle=abs(dot(eye,normal));
  float rayScale=dot(modelViewMatrix[2].xyz,normal)*smoothstep(.17,.60,angle) / (abs(denom)>.001?denom:.001);
  vec3 hit=trim*(1.+rayScale*UR_DEPTH);
  vec3 deltaPerDepth=trim*rayScale-modelViewMatrix[2].xyz;
  vec2 uvPerDepth=vec2(dot(deltaPerDepth,axisX)/dot(axisX,axisX)/1.526,
                       dot(deltaPerDepth,axisY)/dot(axisY,axisY)/2.146);
  printUV+=uvPerDepth*UR_DEPTH;
  subjectProjection=uvPerDepth*${.028};
  gl_Position=projectionMatrix*vec4(hit,1.);
#else
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
#endif
}
`,y0=`
varying vec2 printUV;
varying vec2 uTilt;
uniform float uRarityLevel;
uniform float uTime;
uniform float flash;
uniform float seed;
uniform float coating;
float stripe(float x, float width) {
  return 1.0 - smoothstep(0.0, width, abs(fract(x) - 0.5));
}
float borderDistance(vec2 p) {
  return min(min(p.x, 1.0 - p.x), min(p.y, 1.0 - p.y));
}
// Keep narrow metallic lines covered as their projected width drops below a pixel.
float lineFalloff(float start, float end, float edgeDistance) {
  float footprint = 0.5 * fwidth(edgeDistance);
  return 1.0 - smoothstep(start - footprint, end + footprint, edgeDistance);
}
float lipFlash(vec2 p) {
  return flash * lineFalloff(0.001, 0.0062, borderDistance(p));
}
vec2 lightDirection() {
  vec2 light = uTilt + vec2(0.05, 0.075);
  return light / max(length(light), 0.001);
}
`,_0=y0+Lr+em+`
uniform sampler2D face;
uniform sampler2D spotPlate;
#if CARD_RANK == 0
${Xc}
#endif
void main() {
  vec2 uv = printUV;
  vec3 color = texture2D(face, uv).rgb;
#if CARD_RANK == 1
  // Linear premultiplied plate: green is stamped silver, remaining alpha is clear varnish.
  vec4 plate = texture2D(spotPlate, uv);
  float silverStampMask = plate.g;
  float charMask = max(0., plate.a - silverStampMask);
  float rake = dot(uv - .5, vec2(.82, .57)) - dot(uTilt, vec2(.92, -.48));
  float softbox = rake - .32;
  float lip = softbox - .027;
  float clearcoat = exp(-softbox*softbox/(.12*.12)) * .050 + exp(-lip*lip/(.031*.031)) * .096;
  color += (1. - color) * charMask * vec3(.88, .94, 1.) * clearcoat;
  float shoulder = .5 + .5 * cos((rake + .19) * 8.8);
  float polish = pow(shoulder, 12.);
  vec3 valley = sRGBTransferEOTF(vec4(.345,.392,.463,1.)).rgb;
  vec3 peak = sRGBTransferEOTF(vec4(.957,.973,1.,1.)).rgb;
  color = mix(color, mix(valley, peak, .14 + .28*shoulder + .58*polish), silverStampMask);
#else
  vec2 grainUV = uv * vec2(540.,756.);
  vec3 cell = fract(floor(grainUV).xyx * vec3(.1031,.1030,.0973));
  cell += dot(cell, cell.yzx + 33.33);
  float grain = fract((cell.x + cell.y) * cell.z) - .5;
  float resolution = 1. - smoothstep(.45, 1.5, max(fwidth(grainUV.x), fwidth(grainUV.y)));
  float diffuse = dot(normalize(vec3(uTilt,1.)), normalize(vec3(-.46,.53,1.)));
  color *= .955 + .055 * diffuse + .082 * grain * resolution;
#endif
  color += lipFlash(uv) * 0.16 * vec3(0.7, 0.8, 1.0);
  if(uIsFoil>.5) {
    float slash;
    float coat=kiraSweepMask(uv,slash), rake=kiraRake(uv);
    float border=1.-smoothstep(.002,.009,borderDistance(uv));
    vec3 silver=kiraSpectrum(rake*.9+uv.x*.8);
    vec3 particles=kiraDust(uv,vec2(16.,22.),uTilt,uTime,.982,0.);
    float guard=1.-smoothstep(.20,.86,dot(color,vec3(.213,.715,.072)));
  #if CARD_RANK == 0
    color=archiveFoil(color,uv,uTilt,coat*texture2D(spotPlate,uv).a,1.);
  #else
    float pearl=exp(-abs(rake+.032)*23.);
    float corner=smoothstep(.31,.49,abs(uv.x-.5))*smoothstep(.24,.48,abs(uv.y-.5));
    float relief=clamp(length(vec2(dFdx(color.r),dFdy(color.r)))/max(fwidth(uv.y)*120.,.028),0.,1.);
    color=kiraScreen(color,coat*(silver*pearl*(.12*relief+.34*corner+.19*border)+particles*(.13+.35*corner)));
  #endif
    color=color*(1.-.76*slash)+kiraSlash(uv,slash);
    if(uKiraArrival>0. && uKiraArrival<1.) color=kiraScreen(color,kiraSlash(uv,kiraArrival(uv)));
  }
  vec4 stamp=kiraFrontInk(uv);
  color=mix(color,stamp.rgb,stamp.a)+ascensionLight(uv);
  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  #include <colorspace_fragment>
}
`,M0=y0+Lr+Qp+`
uniform sampler2D subject;
uniform sampler2D hud;
uniform vec3 accent;
#if CARD_RANK >= 3
uniform sampler2D scenePrint;
uniform float uSeparateSubject;
#endif
#if CARD_RANK == 4
varying vec2 trimUV;
varying vec2 subjectProjection;
uniform vec4 uFeatureCenter;
uniform sampler2D bezelPrint;
uniform sampler2D subjectFoil;
uniform sampler2D bezelEtching;
#endif
vec4 decodeInk(vec4 ink) {
  // The canvas uploads premultiplied sRGB ink so mipmaps can filter by coverage.
  // Recover the ink color before converting it to linear light for compositing.
  ink.rgb = clamp(ink.rgb / max(ink.a, 1.0 / 255.0), 0.0, 1.0);
  return sRGBTransferEOTF(ink);
}

#if CARD_RANK == 2
${Mm}
vec3 srInk(vec2 p) {
  vec3 background = screenprint(p);
  vec4 actor = decodeInk(texture2D(subject, p));
  vec2 light = lightDirection();
  float nearAlpha = texture2D(subject, clamp(p + light * vec2(0.005, 0.0036), 0.0, 1.0)).a;
  float softAlpha = texture2D(subject, clamp(p + light * vec2(0.014, 0.010), 0.0, 1.0)).a;
  float rim = actor.a * (1.0 - mix(nearAlpha, softAlpha, 0.32));
  vec3 rimTint = mix(vec3(1.0), accent, 0.55);
  if(uIsFoil>.5) {
    float slash;
    float mask=kiraSweepMask(p,slash);
    rimTint=mix(rimTint,kiraSpectrum(dot(p,vec2(2.0,1.2))+dot(uTilt,vec2(.9,-.7))),.38*mask);
  }
  actor.rgb += (1.0 - actor.rgb) * rimTint * rim
             * (0.36 + 0.63 * length(uTilt)) * (1.0 + coating * 0.08);
  float edge = lineFalloff(0.001, 0.006, borderDistance(p));
  float sweep = stripe(dot(p, vec2(0.91,0.63)) - dot(uTilt,vec2(0.59,0.31)),0.16);
  vec3 metal = background + vec3(0.51,0.67,0.70) * edge * sweep * step(2.0, uRarityLevel);
  return mix(metal, actor.rgb, actor.a);
}
#endif

#if CARD_RANK == 3
${v0}
#elif CARD_RANK == 4
${g0}
#endif

#if CARD_RANK == 4
vec2 subjectUV() {
  // Every pass samples the same moving silhouette, including shadow and outer glints.
  vec2 shift=clamp(subjectProjection*${3.6.toFixed(1)}+uTilt*${ro},-${.216},${.216});
  return (trimUV+shift+${.216})/(1.+2.*${.216});
}
vec4 urLayer(vec2 p) {
#if UR_LAYER == 0
  // Limit travel, not the sampled UV: an edge-on view never repeats the outer texel row.
  const float crop=${Os}, bleed=(1.-crop)*.5;
  vec2 travel=clamp((p-trimUV)*crop-uTilt*${Ui},-bleed,bleed);
  vec2 sceneUV=.5+(trimUV-.5)*crop+travel;
  vec3 ink=texture2D(scenePrint,sceneUV).rgb;
  float permission=1.-(1.-uSeparateSubject)*featureReserve(sceneUV);
  vec3 ground=sceneFoil(ink,sceneUV,permission);
  if(uSeparateSubject<.5) {
    // A legacy composite has no separate silhouette. Register its surface glints
    // to the source painting so a turn cannot pull them away from the face.
    vec2 relative=sceneUV-uFeatureCenter.xy;
    float figure=1.-smoothstep(.70,1.24,length((relative+vec2(0.,.20))/vec2(.24,.47)));
    ground+=characterSpeckles(sceneUV)*figure*(1.-.85*featureReserve(sceneUV))*.77;
  }
  vec2 shadowUV=subjectUV()+vec2(.008,.012)+uTilt*.032;
  vec2 blur=vec2(.007,.005);
  float shadow=.25*(texture2D(subject,shadowUV+blur,2.).a+texture2D(subject,shadowUV-blur,2.).a
                   +texture2D(subject,shadowUV+vec2(blur.x,-blur.y),2.).a+texture2D(subject,shadowUV+vec2(-blur.x,blur.y),2.).a);
  float lip=texture2D(bezelPrint,p+vec2(-.005,.007)+uTilt*.014,2.).a;
  return vec4(ground*(1.-.19*shadow)*(1.-.19*lip),1.);
#elif UR_LAYER == 1
  vec4 die=decodeInk(texture2D(bezelPrint,p));
  vec3 metal=frameFoil(p,texture2D(bezelEtching,p).a,dot(die.rgb,vec3(.213,.715,.072)));
  return vec4(metal+lipFlash(p)*.38,die.a);
#elif UR_LAYER == 2
  vec2 uv=subjectUV();
  vec4 actor=decodeInk(texture2D(subject,uv));
  vec2 dx=vec2(.0024,0.),dy=vec2(0.,.0017);
  vec2 slope=vec2(texture2D(subject,uv-dx).a-texture2D(subject,uv+dx).a,
                  texture2D(subject,uv-dy).a-texture2D(subject,uv+dy).a);
  float rim=clamp(length(slope),0.,1.);
  float facing=dot(slope/max(.001,length(slope)),normalize(vec2(-.5,.65)+uTilt*.7+vec2(.05,.04)));
  float features=featureReserve(uv), guard=1.-.85*features;
  float band=1.-smoothstep(.02,.16,abs(opalDistance(p,uTilt,uTime)));
  vec3 fire=opalSpectrum(dot(p,vec2(.89,-.62))+dot(uTilt,vec2(1.17,-.51))+.095*sin(uTime*.67));
  float etch=texture2D(subjectFoil,uv).a;
  vec3 satin=mix(vec3(.86,.93,1.),fire,.60)*(.014+.105*etch)*band;
  vec3 rimInk=mix(vec3(.91,.96,1.),fire,.48)*rim*(.31+.32*max(0.,facing));
  vec3 sparkle=characterSpeckles(uv)*(.72+.28*band);
  // Bound additive energy on dark lashes and pupils, where a small linear
  // increment otherwise appears much brighter than the same glint on fabric.
  float inkValue=dot(actor.rgb,vec3(.213,.715,.072));
  sparkle*=mix(1.,.10+.32*inkValue,features);
  actor.rgb=screenFoil(actor.rgb,guard*(satin+rimInk)) + guard*sparkle*.95;
  if(uIsFoil>.5) {
    float slash;
    float coat=kiraSweepMask(trimUV,slash);
    float glint=smoothstep(.17,.60,length(uTilt))*rim*rim*band*max(0.,facing)*guard;
    vec3 split=kiraSpectrum(dot(slope,vec2(2.9,-3.2))+dot(uTilt,vec2(2.4,-1.8)));
    actor.rgb=kiraScreen(actor.rgb,split*glint*coat*.79);
  }
  return actor;
#else
  vec2 uv=subjectUV();
  float alpha=texture2D(subject,uv).a;
  vec2 h=vec2(.035,.025);
  float outer=max(max(texture2D(subject,uv+h,2.).a,texture2D(subject,uv-h,2.).a),
                  max(texture2D(subject,uv+vec2(h.x,-h.y),2.).a,texture2D(subject,uv+vec2(-h.x,h.y),2.).a));
  float inner=min(min(texture2D(subject,uv+h*.45,2.).a,texture2D(subject,uv-h*.45,2.).a),
                  min(texture2D(subject,uv+vec2(h.x,-h.y)*.45,2.).a,texture2D(subject,uv+vec2(-h.x,h.y)*.45,2.).a));
  float edge=max(outer*(1.-alpha),alpha*(1.-inner));
  edge=max(edge,(1.-uSeparateSubject)*smoothstep(.17,.36,abs(p.x-.5))*.72);
  vec2 near=p+uTilt*.047;
  float stars=platinumStars(near)+.47*softDust(near,vec2(24.,33.),8.4,.16);
  float glow=clamp(edge*stars*1.65,0.,1.)*(1.-featureReserve(uv));
  vec3 starlight=mix(vec3(.84,.95,1.),vec3(1.,.84,.68),.5+.5*sin(p.y*9.));
  vec4 labels=decodeInk(texture2D(hud,p));
  float behind=glow*(1.-labels.a);
  float coverage=labels.a+behind;
  return vec4((labels.rgb*labels.a+starlight*behind)/max(coverage,.00001),coverage);
#endif
}
#endif

void main() {
  vec2 p = printUV;
#if CARD_RANK == 4
  gl_FragColor = urLayer(p);
  #if UR_LAYER == 3
  if(uIsFoil>.5) {
    float slash;
    float mask=kiraSweepMask(trimUV,slash);
    float guard=1.-.85*featureReserve(subjectUV());
    vec3 sparkle=kiraDust(trimUV+uTilt*.062,vec2(9.,13.),uTilt,uTime,.953,.30)*guard*mask;
    gl_FragColor=kiraOver(gl_FragColor,vec4(mix(vec3(.96,.97,1.),sparkle/max(length(sparkle),.001),.42),clamp(length(sparkle)*1.25,0.,.91)));
    if(slash>.002) gl_FragColor=kiraOver(gl_FragColor,vec4(kiraSlash(trimUV,slash)/slash,slash*.94));
    if(uKiraArrival>0. && uKiraArrival<1.) gl_FragColor=kiraOver(gl_FragColor,vec4(kiraSlash(trimUV,1.),kiraArrival(trimUV)));
  }
  gl_FragColor=kiraOver(gl_FragColor,kiraFrontInk(p));
  vec3 rise=ascensionLight(trimUV);
  float intensity=max(rise.r,max(rise.g,rise.b));
  if(intensity>.001) gl_FragColor=kiraOver(gl_FragColor,vec4(rise/intensity,min(intensity,.88)));
  #endif
#else
#if CARD_RANK == 2
  vec3 color = srInk(p);
#else
  vec3 color = ssrFace(p);
#endif
  color += lipFlash(p) * 0.38;
  vec4 labels = decodeInk(texture2D(hud, p));
  color = mix(color, labels.rgb, labels.a);
  if(uIsFoil>.5) {
    float slash;
    kiraSweepMask(p,slash);
    color=color*(1.-.76*slash)+kiraSlash(p,slash);
    if(uKiraArrival>0. && uKiraArrival<1.) color=kiraScreen(color,kiraSlash(p,kiraArrival(p)));
  }
  vec4 stamp=kiraFrontInk(p);
  color=mix(color,stamp.rgb,stamp.a)+ascensionLight(p);
  gl_FragColor = vec4(max(color, vec3(0.0)), 1.0);
#endif
  #include <colorspace_fragment>
}
`;var b0=`
uniform sampler2D machiningMap;
float studioStrip(float phase,float width) {
  float x=(fract(phase+.5)-.5)/width;
  return exp(-x*x);
}
float toolGrain(float phase) {
  return sin(phase)*(1.-smoothstep(.8,3.14,fwidth(phase)));
}
vec3 editionPerimeter(vec3 original,vec3 ink,vec2 uv) {
  const vec2 size=vec2(640.,896.);
  vec4 tool=texture2D(machiningMap,uv);
  vec2 pixel=uv*size, corner=min(pixel,size-pixel);
  vec2 axis=vec2(cos(tool.g*3.14159),-sin(tool.g*3.14159));
  if(tool.g>.995) {
    axis=corner.x<corner.y?vec2(0.,1.):vec2(1.,0.);
    if(max(corner.x,corner.y)-1.7*min(corner.x,corner.y)<17.) axis=normalize(vec2(sign((uv.x-.5)*(uv.y-.5)),-1.));
  }
  vec2 across=vec2(-axis.y,axis.x);
#if BACK_DETAIL == 1
  vec2 stepUV=1./size;
  vec2 slope=vec2(texture2D(machiningMap,uv+vec2(stepUV.x,0.)).r-texture2D(machiningMap,uv-vec2(stepUV.x,0.)).r,
                  texture2D(machiningMap,uv+vec2(0.,stepUV.y)).r-texture2D(machiningMap,uv-vec2(0.,stepUV.y)).r);
#else
  vec2 dx=dFdx(pixel),dy=dFdy(pixel);
  float det=dx.x*dy.y-dx.y*dy.x;
  vec2 slope=abs(det)>.00001?2.*(dFdx(tool.r)*vec2(dy.y,-dy.x)+dFdy(tool.r)*vec2(-dx.y,dx.x))/det:vec2(0.);
#endif
  vec3 n=normalize(vec3(-3.2*slope,1.));
  vec2 ray=reflect(-normalize(vec3(uTilt,sqrt(max(.001,1.-dot(uTilt,uTilt))))),n).xy;
  vec2 pos=(pixel-size*.5)/640.;
  float along=dot(pos,axis), lateral=dot(pos,across);
  float phase=along*1.33+lateral*.68+dot(ray,.71*axis+.39*across)+.074*sin(uTime*.62);
  float rough=tool.b;
  float valley=studioStrip(phase+.027,.11+.14*rough);
  float peak=studioStrip(phase-.132,.032+.070*rough);
  float hair=studioStrip(phase*1.83+.25,.012+.034*rough);
  float grain=toolGrain(lateral*1470.+sin(along*32.))+.4*toolGrain(lateral*2920.+along*36.);
  float directional=clamp(1.+dot(n.xy,vec2(-.44,.52)),.36,1.58);
#if BACK_LEVEL == 2
  // Neutral luminances of the titanium swatches in linear light.
  const vec3 dark=vec3(.060), face=vec3(.739), flash=vec3(1.);
#else
  // Linear-light equivalents of #7A5A2B, #E8C67D and #FFF6DC.
  const vec3 dark=vec3(.195,.102,.024),face=vec3(.807,.565,.205),flash=vec3(1.,.922,.716);
#endif
  vec3 env=mix(face*.82,dark,valley);
  env=mix(env,flash,clamp(peak+.34*hair,0.,1.));
  float polish=(1.-smoothstep(.22,.86,rough))*smoothstep(.12,.62,tool.r);
  vec3 metal=mix(ink*(.79+.34*peak),env,polish*(.56+.42*tool.r));
  metal*=directional*(1.+grain*(.019+.033*rough));
  // Darker armour and the faceted amethysts keep their own pigment.
  float darkPlate=smoothstep(.55,.70,rough)*(1.-smoothstep(.79,.87,rough));
  float satin=studioStrip(phase-.11,.15);
  metal=mix(metal,ink*directional*(.66+.58*satin+.90*peak+.35*hair+.10*grain),darkPlate);
#if BACK_LEVEL == 3
  float gem=smoothstep(.018,.076,ink.b-ink.r)*smoothstep(.07,.22,ink.r-ink.g);
  float gemFace=.5+.5*dot(axis,normalize(vec2(-.47,.78)+.48*ray));
  vec3 amethyst=mix(vec3(.041,.008,.062),ink*(1.10+.54*tool.r),gemFace);
  metal=mix(metal,amethyst+vec3(.42,.17,.57)*(peak+.20*hair)*gemFace,gem);
#endif
  float rail=(1.-smoothstep(.075,.16,rough))*smoothstep(.30,.62,tool.r);
  float quadrant=step(.5,uv.x)+2.*(1.-step(.5,uv.y));
  float run=(corner.x+corner.y-${ns.start.toFixed(1)})/${ns.span.toFixed(1)};
#if BACK_LEVEL == 2
  float flowPhase=run-uTime*${ns.silverRate}-quadrant*${ns.stagger};
#else
  float flowPhase=1.-run-uTime*${ns.goldRate}-quadrant*${ns.stagger};
#endif
  float head=studioStrip(flowPhase,.036), tail=studioStrip(flowPhase+.044,.062);
  metal+=rail*(flash*.82*head+face*.28*tail)*(.55+.45*float(BACK_DETAIL));
  return mix(original,metal,tool.a);
}
`;var S0=`
${Fc}
float perimeterGlint(vec2 centered, float t) {
  float turns = atan(centered.y,centered.x+.000001)/6.2831853;
  return pow(abs(cos(6.2831853*(turns-t*.135))),19.);
}
`,k2=`
varying vec2 printUV;
varying vec2 uTilt;
uniform float uTime;
void main() {
  printUV = uv;
  vec3 eye = normalize(-modelViewMatrix[3].xyz);
  uTilt = vec2(dot(eye, normalize(modelViewMatrix[0].xyz)), dot(eye, normalize(modelViewMatrix[1].xyz)));
#if BACK_LEVEL >= 2
  uTilt += .025 * vec2(sin(uTime*.58),sin(uTime*.43));
#endif
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
}
`,O2=`
uniform sampler2D baseMap, backMaskMap;
uniform sampler2D kiraBackPrint;
uniform float uFoilCue;
uniform float uTime, uRarityLevel;
varying vec2 printUV, uTilt;
${Lr}
#if BACK_LEVEL == 0
${Xc}
#endif
const float TAU = 6.28318530718;
#if BACK_LEVEL == 4
${S0}
#endif
const vec3 silver = vec3(.66,.80,.92);
const vec3 gold = vec3(1.,.57,.17);
const vec3 violet = vec3(.56,.035,1.);
mat2 rot2D(float a) {
  float s = sin(a), c = cos(a);
  return mat2(c,-s,s,c);
}
float hash(vec2 p) {
  vec3 q = fract(p.xyx*vec3(.1031,.11369,.13787));
  q += dot(q,q.yzx+19.19);
  return fract((q.x+q.y)*q.z);
}
float lineAt(float d, float width) {
  float aa = max(fwidth(d)*.65,.00045);
  return 1.-smoothstep(max(0.,width-aa),width+aa,abs(d));
}
float band(float a, float width) {
  return 1.-smoothstep(0.,width,abs(fract(a+.5)-.5));
}
vec3 screenLight(vec3 ink, vec3 light) {
  return ink + (1.-min(ink,vec3(1.)))*clamp(light,0.,1.);
}
float rulings(vec2 p) {
  float phase=(p.x+p.y*.73)*1240. + uTilt.x*11.;
  return .5+.5*cos(phase)*(1.-smoothstep(1.1,3.14,fwidth(phase)));
}
float lipDistance(vec2 p) {
  vec2 e = min(p,1.-p)*vec2(1.,1.4);
  return min(min(e.x,e.y),(e.x+e.y-.035)*.7071);
}
#if BACK_LEVEL == 2
${sm}
#endif
#if BACK_LEVEL == 2 || BACK_LEVEL == 3
${b0}
#endif
#if BACK_LEVEL == 4
${Gp}
${Wp}
#endif
#if BACK_LEVEL >= 3 && BACK_DETAIL == 1
float orbit(vec2 p, float radius, float ticks, float turn) {
  vec2 v = rot2D(turn)*p;
  float r = length(v), a = atan(v.y,v.x)/TAU;
  #if BACK_LEVEL == 4
  float teeth = band(a*ticks,.115);
#else
  // Filter angular coverage in turns. Differentiating fract/atan across the
  // wrap would blur one spoke and alias the rest as the dial rotates.
  float da=length(fwidth(p))/max(r*TAU,.001);
  float w=max(.012,da*ticks*.48);
  float teeth=1.-smoothstep(.108-w,.108+w,abs(fract(a*ticks+.5)-.5));
  teeth=mix(teeth,.216,smoothstep(.30,.70,w));
#endif
  float longTicks = band(a*ticks*.25,.073);
  float tick = teeth*lineAt(r-radius,.007 + .006*longTicks);
#if BACK_LEVEL == 3
  float dashPhase=cos(a*TAU*12.);
  float dashAA=max(.05,fwidth(dashPhase)*.55);
  float dashed=smoothstep(.27-dashAA,.27+dashAA,dashPhase)*lineAt(r-radius+.022,.0018);
#else
  float dashed = smoothstep(.22,.32,cos(a*TAU*12.))*lineAt(r-radius+.022,.0018);
#endif
  return .72*tick + dashed + .43*lineAt(r-radius-.011,.0011);
}
// Staggered sites each have their own micro-normal; the astroid distance gives each glint four points.
float stars(vec2 p, float scale, float salt, vec3 halfEye) {
  vec2 g = p*scale;
  g.x += .5*mod(floor(g.y),2.);
  vec2 id=floor(g)+salt, center=.20+.60*vec2(hash(id),hash(id+7.4));
  vec2 d=(fract(g)-center)/vec2(.82,1.12);
  vec2 n=(vec2(hash(id+17.),hash(id+43.))-.5)*1.33;
  float spec=pow(max(0.,dot(normalize(vec3(n,1.)),halfEye)),34.);
  float radius=.105+.105*hash(id+81.);
  vec2 f=abs(d)/radius;
  float sdf=pow(f.x,.59)+pow(f.y,.59)-1.;
  float aa=clamp(fwidth(p.y)*scale/radius,.04,.72);
  return smoothstep(.14,.85,spec)*(.11*exp(-dot(d,d)/(radius*radius)) + 1.-smoothstep(-aa,aa,sdf));
}
#endif
#if BACK_LEVEL == 3 && BACK_DETAIL == 1
// Return the winning crystal's tangent normal and the separation from its boundary.
vec3 iceCell(vec2 q, float salt) {
  vec2 cell=floor(q), f=fract(q), normal=vec2(0.);
  float near=9., next=9.;
  for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++) {
    vec2 o=vec2(float(x),float(y)), id=cell+o+salt;
    vec2 delta=o+.17+.66*vec2(hash(id),hash(id+11.9))-f;
    float d=dot(delta,delta);
    if(d<near) { next=near; near=d; normal=vec2(hash(id+4.7),hash(id+53.2))-.5; }
    else next=min(next,d);
  }
  return vec3(normal,sqrt(next)-sqrt(near));
}
vec3 facets(vec2 p,float scale, float salt,vec3 halfEye) {
  vec3 cell=iceCell(p*scale,salt);
  float shine=pow(max(0.,dot(normalize(vec3(cell.xy*1.5,1.)),halfEye)),37.);
  vec3 dye=mix(violet,gold,smoothstep(-.18,.12,cell.x));
  float cut=(1.-smoothstep(.009,.055,cell.z));
  return dye*(.025+.53*shine+.21*cut*shine);
}
#endif
#if BACK_LEVEL == 4 && BACK_DETAIL == 1
vec3 infinityDiamondTunnel(vec3 well,vec2 p,vec2 tilt,float time) {
  for(int i=0;i<4;i++) {
    float z=fract(float(i)/4.+time*.20);
    vec2 v=p-tilt*mix(.110,.009,z);
    float d=abs(v.x)*1.46+abs(v.y);
    float r=mix(.028,.465,z*z*.46+z*.54);
    float fade=smoothstep(0.,.09,z)*(1.-smoothstep(.91,1.,z));
    float line=lineAt(d-r,.0013+z*.0012);
    float lip=gaussian((d-r+.0045)/.0034);
    vec3 dye=mix(vec3(.73,.88,1.),vec3(1.,.94,1.),.5+.5*sin(z*4.+dot(v,vec2(8.,6.))+tilt.x*3.));
    well*=1.-.12*fade*lip;
    well=mix(well,dye,fade*line*(.58+.40*z));
  }
  return well;
}
float floatingLogoShadow(vec2 uv) {
  // B holds only the solid logo blades. Filter coverage before projecting it on the dial.
  vec2 sampleUV=uv+uTilt*vec2(.065,.047)-vec2(.004,-.015);
  vec2 delta=vec2(3.8/640.,3.8/896.);
  float alpha=texture2D(backMaskMap,sampleUV,2.3).b*.28;
  alpha+=.12*(texture2D(backMaskMap,sampleUV+vec2(delta.x,0.),2.3).b
             +texture2D(backMaskMap,sampleUV-vec2(delta.x,0.),2.3).b
             +texture2D(backMaskMap,sampleUV+vec2(0.,delta.y),2.3).b
             +texture2D(backMaskMap,sampleUV-vec2(0.,delta.y),2.3).b);
  alpha+=.06*(texture2D(backMaskMap,sampleUV+delta,2.3).b+texture2D(backMaskMap,sampleUV-delta,2.3).b
             +texture2D(backMaskMap,sampleUV+vec2(delta.x,-delta.y),2.3).b
             +texture2D(backMaskMap,sampleUV+vec2(-delta.x,delta.y),2.3).b);
  return alpha;
}
float orbitChips(vec2 p,float t) {
  vec2 q=rot2D(t*.28)*p;
  float a=atan(q.y,q.x)/TAU;
  float sector=floor(a*12.+.5);
  vec2 c=rot2D(sector*TAU/12.)*q;
  c-=vec2(.355+.026*sin(sector*31.+t*.68),0.);
  c=rot2D(t*.48+sector)*c;
  return lineAt(max(abs(c.x)*.75+abs(c.y)*1.5-.009,0.),.001);
}
#endif
void main() {
  vec2 uv=printUV, q=(uv-vec2(.50,.516))*vec2(1.,1.4);
  vec4 m=texture2D(backMaskMap,uv);
  vec3 ink=texture2D(baseMap,uv).rgb;
  float r=length(q), edge=lipDistance(uv);
  float metal=m.r, logo=smoothstep(.73,.94,metal);
  float rake=dot(q,vec2(.8,.56))-dot(uTilt,vec2(.72,-.34));
  float brush=rulings(q);
  float relief=clamp(length(vec2(dFdx(metal),dFdy(metal)))/max(fwidth(uv.y)*160.,.034),0.,1.);
#if BACK_LEVEL == 3
  // Take the bevel across a die pixel, widening to a screen pixel at binder
  // size. The two faces then stay continuous along the slanted shield cuts.
  vec2 footprint=max(1./vec2(640.,896.),fwidth(uv));
  vec2 dieSlope=vec2(texture2D(backMaskMap,uv+vec2(footprint.x,0.)).r-texture2D(backMaskMap,uv-vec2(footprint.x,0.)).r,
                     texture2D(backMaskMap,uv+vec2(0.,footprint.y)).r-texture2D(backMaskMap,uv-vec2(0.,footprint.y)).r);
  relief=smoothstep(.015,.40,length(dieSlope));
#endif
  vec3 halfEye=normalize(normalize(vec3(uTilt,1.))+normalize(vec3(-.28,.38,1.)));
  vec3 color=ink;
#if BACK_LEVEL == 4
  vec3 ceramic=ceramicFinish(ink,uv,uTime);
#endif
#if BACK_LEVEL == 0
  // Positive mask depth cuts into the stock. Sample in die coordinates so the
  // direction of the inner wall survives a flip, a resize or a binder rotation.
  vec2 tap=max(vec2(1.5/640.,1.5/896.),fwidth(uv));
  vec2 wall=vec2(texture2D(backMaskMap,uv+vec2(tap.x,0.)).r-texture2D(backMaskMap,uv-vec2(tap.x,0.)).r,
                 texture2D(backMaskMap,uv+vec2(0.,tap.y)).r-texture2D(backMaskMap,uv-vec2(0.,tap.y)).r);
  vec2 light=normalize(vec3(vec2(-.51,.67)+1.45*uTilt,.38)).xy;
  float slope=dot(wall,light);
  color=ink*(1.-.42*max(-slope,0.)) + vec3(.017)*max(slope,0.);
#elif BACK_LEVEL == 1
  float drift=uv.y-.08*uv.x-.51-dot(uTilt,vec2(.75,.44));
  float satin=exp(-drift*drift/(.22*.22));
  float groove=(uv.y-.063*uv.x)*2690.;
  float grain=cos(groove)*(1.-smoothstep(1.,3.14,fwidth(groove)));
  color=ink*(1.+.57*satin+.105*grain)+vec3(.008,.011,.016)*satin;
  float angle=.5+.5*cos((rake-.10)*9.5);
  float gleam=.10+.23*angle+.67*pow(angle,13.);
  vec3 alloy=mix(vec3(.095,.127,.171),vec3(.91,.945,.99),gleam)*(.969+.031*grain);
  color=mix(color,alloy,metal);
#elif BACK_LEVEL == 2
  color=srBackFinish(ink,m,uv,rake,brush,relief);
#elif BACK_DETAIL == 0
#if BACK_LEVEL == 4
  float refGate=opalGate(uv,uTilt,uTime);
  vec3 dye=mix(silver,opalSpectrum(rake+.06*uTime),refGate);
  vec3 surface=mix(ceramic,ink,max(m.a,smoothstep(.05,.24,metal)));
  color=mix(surface,dye*(.48+.52*ink),refGate*smoothstep(.14,.70,metal)*.88);
  color+=silver*m.g*traceLight(uv,uTime)*.22;
#else
  vec3 dye=gold;
  color=screenLight(ink,dye*(.03+.22*metal)*(.45+.55*cos(rake*12.+uTime*.5)));
#endif
#else
  float coreKeep=1.-logo;
#if BACK_LEVEL == 3
  vec2 space=q-uTilt*.045*vec2(1.,1.4);
  float lattice=max(lineAt(fract((space.x+space.y)*14.+.5)-.5,.024),lineAt(fract((space.x-space.y)*14.+.5)-.5,.024));
  float t=uTime;
  vec3 inset=vec3(.018,.006,.041)+violet*(.046*lattice+.26*exp(-length(space)*9.));
  inset+=vec3(.75,.61,1.)*stars(space,24.,37.,halfEye)*.86;
  vec2 dial=q-uTilt*.014;
  inset+=gold*orbit(dial,.213,64.,t*.24)+violet*.50*orbit(dial,.263,36.,-t*.10);
  color=mix(ink,inset,m.a*coreKeep*(1.-smoothstep(.10,.60,metal)));
  vec3 ice=facets(q,9.,5.,halfEye)+.47*facets(q,21.,46.,halfEye);
  color=screenLight(color,ice*m.b*coreKeep*(1.-.88*m.a));
  color+=gold*(.64*relief+.18*metal*exp(-abs(rake)*11.));
  color+=coreKeep*gold*stars(q,12.,9.,halfEye)*m.b*1.7;
#elif BACK_LEVEL == 4
  float t=uTime;
  vec2 deep=q-uTilt*.085;
  float refGate=opalGate(uv,uTilt,t);
  float phase=.76*q.x-.58*q.y+dot(uTilt,vec2(.92,-.61))+.09*sin(t*.37);
  vec3 opal=opalSpectrum(phase);
  vec3 platinum=mix(vec3(.79,.81,.85),vec3(.91,.85,.74),.5+.5*sin(q.x*7.+q.y*4.));
  // Brushed planes retain the printed die's facet values; interference is confined to their cut faces.
  vec3 alloy=mix(platinum,opal,refGate);
  float facetValue=dot(ink,vec3(.2126,.7152,.0722));
  float cutGate=refGate*smoothstep(.13,.57,metal);
  vec3 surface=mix(ceramic,ink*(.99+.015*brush),smoothstep(.05,.24,metal));
  color=mix(surface,opal*(.46+.57*facetValue),cutGate*.93);
  float d=abs(q.x)*1.46+abs(q.y);
  float depth=abs(deep.x)*1.46+abs(deep.y);
  vec3 floorTint=sRGBTransferEOTF(vec4(178./255.,189./255.,212./255.,1.)).rgb;
  vec3 wallTint=sRGBTransferEOTF(vec4(203./255.,212./255.,228./255.,1.)).rgb;
  vec3 well=mix(floorTint,wallTint,smoothstep(.035,.465,depth));
  float wallDistance=max(0.,.464-d);
  float wallNormal=dot(normalize(sign(q+vec2(.00001))*vec2(1.46,1.)),normalize(vec2(-.67,.74)+uTilt*.48));
  float occlusion=exp(-wallDistance/.020)*(.15+.12*(1.-wallNormal)*.5);
  well*=1.-occlusion;
  well=infinityDiamondTunnel(well,q,uTilt,t);
  float bearing=atan(q.y,q.x);
  float outerTick=orbit(q-uTilt*.025,.226,48.,-t*.26);
  float innerTick=orbit(q-uTilt*.052,.163,28.,t*.38);
  float outerFlare=pow(.5+.5*cos(bearing-t*.85-uTilt.x*2.),14.);
  float innerFlare=pow(.5+.5*cos(bearing+t*1.06+1.4+uTilt.y*2.),12.);
  well=mix(well,mix(vec3(.94,.97,1.),vec3(.53,.91,1.),outerFlare),clamp(outerTick,0.,1.));
  well=mix(well,mix(vec3(1.,.97,.91),vec3(.81,.67,1.),innerFlare),clamp(innerTick,0.,1.));
  well*=1.-vec3(.29,.27,.22)*floatingLogoShadow(uv);
  color=mix(color,well,m.a*coreKeep);
  float facetLip=.95*lineAt(d-.467,.0021)+.42*lineAt(d-.482,.0009);
  color=mix(color,alloy,clamp(facetLip*coreKeep,0.,1.));
  color=mix(color,alloy,orbitChips(q-uTilt*.012,t)*max(m.a,smoothstep(.16,.45,metal))*.81);
  color+=vec3(.97,.96,1.)*m.g*traceLight(uv,t)*.30;
  color+=platinum*.048*relief;
#endif
  // The raised die catches studio light after the recessed optics; additive highlights stay HDR.
  float spec=exp(-abs(rake+sin(uTime*.56)*.07)*15.);
  // A separate die normal follows the registered metal edges in card coordinates.
  vec2 texel=vec2(.0017,.0012);
  vec2 bevelSlope=vec2(texture2D(backMaskMap,uv+vec2(texel.x,0.)).r-texture2D(backMaskMap,uv-vec2(texel.x,0.)).r,
                       texture2D(backMaskMap,uv+vec2(0.,texel.y)).r-texture2D(backMaskMap,uv-vec2(0.,texel.y)).r);
  vec3 dieNormal=normalize(vec3(-1.85*bevelSlope+vec2(.08,-.13)*sign(q.x+q.y),1.));
  float dieSpec=pow(max(0.,dot(dieNormal,halfEye)),48.);
#if BACK_LEVEL == 4
  color=mix(color,opal*(.51+.55*facetValue),logo*spec*.68);
  color+=logo*.055*spec*platinum + relief*platinum*.070 + alloy*metal*dieSpec*.047;
  vec4 jewels=settingFlares(uv);
  color=color*(1.-min(jewels.a,.48)*vec3(.91,.78,.56))+jewels.rgb;
#else
  color+=logo*(.055+(.32+.10*uRarityLevel)*spec)*silver
         + (.14+.32*spec)*relief*silver + silver*metal*dieSpec*.27;
#endif
#endif
#if BACK_LEVEL == 4
  color=machinedPerimeter(color,ink,ceramic,uv,uTime);
#elif BACK_LEVEL == 2
  float exterior=smoothstep(244./640.,252./640.,r);
  color=mix(color,vec3(dot(color,vec3(.213,.715,.072))),exterior);
  color=editionPerimeter(color,ink,uv);
#elif BACK_LEVEL == 3
  float silkDistance=dot(q,vec2(.73,.55))+.032*sin(q.y*5.)-dot(uTilt,vec2(.76,.39))-.09*sin(uTime*.59);
  float silk=exp(-silkDistance*silkDistance/(.19*.19));
  color+=color*vec3(.18,.10,.21)*silk*(1.-m.a)*(1.-metal);
  color=editionPerimeter(color,ink,uv);
#endif
  if(uIsFoil > (BACK_LEVEL == 2 ? .01 : .5)) {
    float slash;
    float mask=kiraSweepMask(uv,slash);
#if BACK_LEVEL == 0
    vec3 prism=kiraSpectrum(rake*.9+edge*6.);
#else
    vec3 prism=kiraSpectrum(rake*.9+edge*6.+.08*sin(uTime*.71));
#endif
#if BACK_LEVEL == 0
    color=archiveFoil(color,uv,uTilt,mask*(1.-metal),.52);
#elif BACK_LEVEL == 1
    float foilRake=(rake-.08)/.09;
    float silverGlint=exp(-foilRake*foilRake)*smoothstep(.04,.28,length(uTilt));
    color=kiraScreen(color,mask*prism*metal*silverGlint*.10);
#endif
#if BACK_LEVEL == 3
    prism=mix(vec3(.48,.20,.69),vec3(1.,.79,.40),.5+.5*cos(rake*9.+uTime*.57));
  #if BACK_DETAIL == 1
    color+=mask*prism*stars(q,39.,71.,halfEye)*(.18+.44*m.b);
  #endif
#endif
    float rail=lineAt(edge-.015,.0022);
  #if BACK_LEVEL == 4
    // Reserve the diamond tips and inset CNC corners for the foil's sharp fire.
    float tip=lineAt(abs(q.x)*1.46+abs(q.y)-.467,.0039)*pow(abs(cos(atan(q.y,q.x+.0001)*2.)),20.);
    float corners=pow(abs(cos(atan(q.y,q.x+.0001)*2.+1.57)),28.)*rail;
    float flare=pow(.5+.5*cos(uTime*1.21-rake*8.+uv.x*15.),11.);
    color+=(tip+corners)*flare*mask*mix(prism,vec3(.99,.98,1.),.70)*.86;
  #else
    color=kiraScreen(color,prism*rail*mask*(.07+.20*exp(-abs(rake)*15.)));
  #if BACK_LEVEL == 2
    vec2 plate=abs(vec2(uv.x,1.-uv.y)*vec2(640.,896.)-vec2(320.,836.))-vec2(163.,19.);
    float plateEdge=max(max(plate.x,plate.y),(plate.x+plate.y+8.)*.7071);
    color=kiraScreen(color,prism*lineAt(plateEdge+1.,1.05)*mask*(.22+.24*cos(rake*9.)*cos(rake*9.)));
  #endif
  #endif
    vec2 px=vec2(uv.x,1.-uv.y)*vec2(640.,896.);
#if BACK_LEVEL == 2 || BACK_LEVEL == 3
    // The edition name is engraved permanently. The star and first word
    // of the existing foil stamp register in the second line of the plaque.
    vec2 stamp=(px-vec2(301.,837.))/vec2(116.,22.)/.80;
    if(all(greaterThanEqual(stamp,vec2(0.))) && all(lessThanEqual(stamp,vec2(.407,1.)))) {
      float mark=texture2D(kiraBackPrint,vec2(stamp.x,1.-stamp.y)).a;
      vec3 etched=mix(vec3(.058,.049,.060),prism*.27,.28+.23*cos(rake*13.+uTime));
      color=mix(color,etched,mark*mask);
    }
#else
    vec2 stamp=(px-(BACK_LEVEL == 0 ? vec2(438.,823.) : vec2(465.,838.)))/vec2(116.,22.);
    if(all(greaterThanEqual(stamp,vec2(0.))) && all(lessThanEqual(stamp,vec2(1.)))) {
      float mark=texture2D(kiraBackPrint,vec2(stamp.x,1.-stamp.y)).a;
    #if BACK_LEVEL == 4
      vec3 etched=mix(vec3(.22,.27,.35),prism*.72,pow(.5+.5*cos(rake*17.+uTime),4.));
    #elif BACK_LEVEL == 0
      vec3 etched=mix(vec3(.80,.84,.91),prism,.24);
    #else
      vec3 etched=mix(vec3(.62,.66,.76),prism,pow(.5+.5*cos(rake*17.+uTime),4.));
    #endif
      color=mix(color,etched,mark*.94*mask);
    }
#endif
    if(uFoilCue>.5) {
      float breath=.44+.56*pow(.5+.5*cos(uTime*3.1+uv.y*7.-uv.x*4.1),2.);
      vec2 corner=(abs(uv-.5)-vec2(.456,.460))*vec2(1.,1.4);
      float star=kiraStar(corner,.031,clamp(fwidth(uv.y)*45.,.025,.44));
      float halo=exp(-dot(corner,corner)*910.);
      color+=mask*breath*(prism*(halo*.24+rail*.39)+vec3(.90,.94,1.)*star*.88);
    }
#if BACK_LEVEL != 2 && BACK_LEVEL != 3
    color+=kiraSlash(uv,slash);
#endif
  }
  gl_FragColor=vec4(max(color,vec3(0.)),1.);
  #include <colorspace_fragment>
}
`;function Bf(n,e){let t=new mr(n.data,n.width,n.height,gn);return t.flipY=!0,t.minFilter=Pn,t.magFilter=sn,t.generateMipmaps=!0,t.anisotropy=e,t.needsUpdate=!0,t}function w0(n,e,t,i,s,r,a){return new ht({name:"CardBackHoloShader",defines:{BACK_LEVEL:i,BACK_DETAIL:Number(r)},uniforms:{baseMap:n,backMaskMap:{value:e},kiraBackPrint:{value:t},...a&&{machiningMap:{value:a}},uRarityLevel:{value:i},uTime:s,uIsFoil:{value:0},uFoilSweep:{value:1},uFoilCue:{value:0}},vertexShader:k2,fragmentShader:O2,toneMapped:!1})}function T0(n,e,t,i,s){n.onBeforeCompile=r=>{r.uniforms.uBackTime=e.uTime,r.uniforms.uIsFoil=e.uIsFoil,r.uniforms.uFoilSweep=e.uFoilSweep,r.uniforms.uBackSize={value:new we(i,s)},r.vertexShader=`varying vec2 vBackCoord; varying vec3 vBackView; uniform vec2 uBackSize;
`+r.vertexShader,r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBackCoord=vec2(-position.x,position.y)/uBackSize;
      vec3 e=normalize(-modelViewMatrix[3].xyz);
      vBackView=vec3(-dot(e,normalize(modelViewMatrix[0].xyz)),dot(e,normalize(modelViewMatrix[1].xyz)),-dot(e,normalize(modelViewMatrix[2].xyz)));`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vBackCoord; varying vec3 vBackView; uniform float uBackTime;
      #define KIRA_CLOCK uBackTime
      #define KIRA_UR ${+(t===4)}
      ${Lr}
      ${t===4?S0:""}`),r.fragmentShader=r.fragmentShader.replace("#include <metalnessmap_fragment>",`
      #include <metalnessmap_fragment>
      float rimSlash;
      float rimCoat=kiraSweepMask(vec2(-vBackCoord.x,vBackCoord.y)+.5,rimSlash);
      roughnessFactor=mix(roughnessFactor,.18,rimCoat);
      metalnessFactor=mix(metalnessFactor,.94,rimCoat);
    `),r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
      float back=smoothstep(-.04,.30,vBackView.z);
      float studio=dot(outgoingLight,vec3(.2126,.7152,.0722));
      #if KIRA_UR == 1
      float edgeTime=uBackTime*mix(${es},1.,back);
      vec2 breath=mix(vec2(.026*sin(edgeTime*.56),.018*sin(edgeTime*.41)),.025*vec2(sin(edgeTime*.58),sin(edgeTime*.43)),back);
      vec2 panel=mix(vBackCoord*vec2(-1.,1.),vBackCoord,back);
      vec2 tilt=mix(vBackView.xy*vec2(-1.,1.),vBackView.xy,back)+breath;
      float gate=mix(frontOpalGate(panel+.5,tilt,edgeTime),opalGate(panel+.5,tilt,edgeTime),back);
      vec3 hue=opalSpectrum(dot(panel+.5,vec2(1.79,1.16))+dot(tilt,vec2(1.21,-.78))+.12*sin(edgeTime*.57));
      vec3 silver=mix(vec3(.86,.88,.92),hue,gate*.94);
      outgoingLight=silver*(.72+.33*studio/(.84+studio))+
                    vec3(.12)*back*perimeterGlint(vBackCoord,uBackTime);
      #endif
      ${t===2?`
      vec2 rimUV=vBackCoord*vec2(1.,1.4);
      float cut=dot(rimUV,vec2(.83,.54))-dot(vBackView.xy,vec2(.72,-.34));
      float stripe=exp(-abs(cut)*14.);
      float tooling=cut*1450.;
      float brush=.5+.5*cos(tooling)*(1.-smoothstep(1.,3.14,fwidth(tooling)));
      outgoingLight=vec3(.93,.95,.98)*(.048+.26*studio/(.68+studio)+stripe*(.40+.14*brush));`:""}
      vec2 panelUV=vec2(vBackCoord.x*mix(-1.,1.,back),vBackCoord.y)+.5;
      float phase=dot(panelUV,vec2(1.25,.78))+dot(vBackView.xy,vec2(1.2,-.74))+.08*sin(uBackTime*.83);
      float beam=pow(.5+.5*cos(phase*6.2831853),9.);
      vec3 mirror=mix(vec3(.77,.81,.90),kiraSpectrum(phase+.4),beam*.87)*(.56+.66*studio/(.39+studio));
      ${t===2||t===3?"rimSlash*=1.-back;":""}
      outgoingLight=mix(outgoingLight,mirror,rimCoat*.89)+kiraSlash(panelUV,rimSlash);
      ${t===2||t===3?`
      float backLip=smoothstep(0.,.40,vBackView.z);
      float value=dot(outgoingLight,vec3(.2126,.7152,.0722));
      ${t===2?"outgoingLight=mix(outgoingLight,vec3(value),backLip*(1.-rimCoat));":`vec3 gilt=mix(vec3(.195,.102,.024),vec3(.807,.565,.205),value/(.38+value));
           gilt=mix(gilt,vec3(1.,.922,.716),smoothstep(.65,2.,value)*.87);
           outgoingLight=mix(outgoingLight,gilt*(.49+.51*value),backLip);`}`:""}
      #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"card-kira-bevel-"+t}function Ni(n,e,t=!1){let i=new Ti(n);return i.colorSpace=t?Zn:qt,i.premultiplyAlpha=t,i.anisotropy=e.anisotropy||1,i.minFilter=Pn,i.magFilter=sn,i}function Of(n,e){let t=n.userData.cancelPrint;n.userData.cancelPrint=()=>{t?.(),e.dispose()}}function z2(n,e,t,i,s=1024){let r,a=e.sheet(t,i,s,()=>{r&&(r.needsUpdate=!0)});return Of(n,a),r=Ni(a.canvas,e),r}function P0(n,e){let t=new Map,i={value:0},s=Yt(232,44),r=s.getContext("2d");r.scale(2,2),uh(r);let a=Ni(s,n,!0);return{time:i,material(o,l,c){let h=o.mystery?0:xt(o),{canvas:u}=n.sheet("back",o,h>=3?l:Math.min(l,2048)),f=t.get(h);if(f?.baseMap.value.image!==u){let v=Ni(u,n);if(h>=3&&(v.anisotropy=e),v.userData.sharedCardBack=!0,f)f.baseMap.value.dispose(),f.baseMap.value=v;else{let m=h===4?ym():h>=2?xm(h):null;f={baseMap:{value:v},mask:Bf(n.backMask(h),v.anisotropy),machining:m?Bf(m,v.anisotropy):null,materials:[]},h===3&&(f.mask.userData.sharedCardBack=!0,f.machining.userData.sharedCardBack=!0),t.set(h,f)}}let d=Number(h>=2&&c),g=f.materials[d];return g||(g=w0(f.baseMap,f.mask,a,h,i,d,f.machining),g.userData.sharedCardBack=!0,f.materials[d]=g),g},dispose(){for(let{baseMap:o,mask:l,machining:c,materials:h}of t.values()){for(let u of h)u?.dispose();o.value.dispose(),l.dispose(),c?.dispose()}t.clear(),a.dispose()}}}var A0,E0;function V2(n,e,t,i,s,r){let a={uTime:{value:0},uRarityLevel:{value:i},flash:{value:0},seed:{value:Fi(t.id)%113},coating:{value:t.coating||0},uIsFoil:{value:+(!t.mystery&&!!t.isFoil)},uFoilSweep:{value:r},uStatPulse:{value:0},uFusionFlash:{value:0},uAscendProgress:{value:0},uMaxArrival:{value:+!!t.isMaxBreakNow},uRevealInk:{value:+!!t.revealInk},uNameSpan:{value:new we(0,1)},uKiraArrival:{value:0},kiraPrint:{value:null}};if(a.uIsFoil.value||t.revealInk){let o=c0(t,i,s,r);a.uNameSpan.value.fromArray(o.nameSpan);let l=Ni(o.canvas,e,!0);a.kiraPrint.value=l,n.userData.paintFoil=(c,h)=>{o.paint(c,h)&&(l.needsUpdate=!0)}}if(i<2)if(t.mystery)a.face=e.cardBacks.material(t,s,!1).uniforms.baseMap;else{let o=e.sheet("webgl-front",t,s,()=>{a.face.value.needsUpdate=!0,a.spotPlate&&(a.spotPlate.value.needsUpdate=!0)});Of(n,o),a.face={value:Ni(o.canvas,e)},o.spotPlate&&(a.spotPlate={value:Ni(o.spotPlate,e,!0)})}else{let o=[],l=new Ze,c=e.sheet("layers",t,s,()=>{for(let u of o)u.needsUpdate=!0;if(l.set(c.layers.accentColor),i===4&&c.layers.featureCenter){let{x:u,y:f,rx:d,ry:g}=c.layers.featureCenter;a.uFeatureCenter.value.set(u,1-f,d,g)}i>=3&&(a.uSeparateSubject.value=Number(c.layers.hasSubject))});Of(n,c);let h=(u,f,d)=>{let g=Ni(f,e,d);o.push(g),a[u]={value:g}};if(l.set(c.layers.accentColor),a.accent={value:l},h("hud",c.layers.hud,!0),h("subject",c.layers.subject,!0),i>=3&&(h("scenePrint",c.layers.scene),a.uSeparateSubject={value:Number(c.layers.hasSubject)}),i===3&&h("ssrRegistration",c.layers.ssrGuide,!0),i===4){let u=c.layers.featureCenter||{x:.5,y:.3,rx:.082,ry:.057};a.uFeatureCenter={value:new St(u.x,1-u.y,u.rx,u.ry)},h("subjectFoil",c.layers.subjectFoil,!0),A0??=Ni(ih(),e,!0),a.bezelPrint={value:A0.clone()},E0??=Ni(Sf(),e,!0),a.bezelEtching={value:E0.clone()}}}return new ht({name:["Printed Card","Printed Card","Printed Card","Champagne Violet Relief","Holographic Diffraction Foil"][i],defines:{CARD_RANK:i},uniforms:a,vertexShader:x0,fragmentShader:i<2?_0:M0})}function Xs(n,e={},{printWidth:t=n.detailWidth,backFacing:i=!1,fullBack:s=!0,sweep:r=1,foilCue:a=!1}={}){let o=new _t,l=1.55,c=2.17,h=.065,u=e.mystery?0:xt(e),f=u===0?{color:2434860,metalness:0,roughness:.93}:u===1?{color:6911365,metalness:.76,roughness:.46}:{color:14278375,metalness:.83,roughness:.37},d=new $i({...f,clearcoat:u===0?0:.33,clearcoatRoughness:.32,iridescence:u===3?.56:0,iridescenceIOR:1.42,iridescenceThicknessRange:[150,465]}),{face:g,rim:v}=m0(l,c,h);Dt(o,v,d).castShadow=!0;let m=V2(o,n,e,u,t,r),{uIsFoil:p,uFoilSweep:b}=m.uniforms;if((u>=2||p.value)&&T0(d,m.uniforms,u,l,c),u===4){let T=[-.045,0,.028,.042],P=["Scene","Bezel","Character Glints","Foreground and HUD"];T.forEach((A,E)=>{let y=E===0?m:new ht({vertexShader:m.vertexShader,fragmentShader:m.fragmentShader,uniforms:m.uniforms,transparent:!0,depthWrite:!1});y.name="UR "+P[E],y.defines={CARD_RANK:4,UR_LAYER:E,UR_DEPTH:A.toFixed(3)},Dt(o,g,y,0,0,A).castShadow=E===1})}else Dt(o,g,m).castShadow=!0;let M=Dt(o,g,d);M.quaternion.set(0,1,0,0),M.castShadow=!0;function x(){M.material=n.cardBacks.material(e,t,s),M.onBeforeRender=()=>{let T=M.material;T.uniforms.uIsFoil.value=p.value,T.uniforms.uFoilSweep.value=b.value,T.uniforms.uFoilCue.value=Number(a),T.uniformsNeedUpdate=!0}}return!s&&!i&&!e.mystery?o.userData.mountBack=x:x(),o.userData.surface=m.uniforms,o.userData.card=e,o}function I0(n,e){let t=n?.userData.surface.uFoilSweep;!t||t.value===e||(t.value=e,n.userData.paintFoil?.(e))}var C0=new k,H2=new k;function L0(n,e,t){t.getWorldPosition(C0),n.traverseVisible(i=>{let s=i.userData;if(s.surface){let r=s.surface,a=r.uRarityLevel.value===0&&r.uFoilSweep.value>=1&&!(r.uKiraArrival.value>0&&r.uKiraArrival.value<1);r.uTime.value=a?0:e}s.mountBack&&i.worldToLocal(H2.copy(C0)).z<0&&(s.mountBack(),delete s.mountBack)})}var G2=2.18,W2=3.31,Ws=.894;function kf(n,e){return 1-Math.abs(n*e%1*2-1)}function kr(n,e,t){let i=n*2-1,s=e*2-1,r=Math.max(0,1-Math.abs(e-Ws)/.014),a=i*(G2*.5-.021*(1-s*s)-r*.048),o=Math.min(e,1-e),l=e===1?kf(n,43)*.045:e===0?-kf(n,43)*.032:0,c=Math.max(0,1-Math.abs(e-Ws)/.012)*(kf(n,28)*.023+Math.sin(n*14)*.01),h=s*W2*.5+l+c,u=Math.pow(Math.max(0,Math.sin(Math.PI*n)*Math.sin(Math.PI*e)),.57),f=1-Math.min(1,Math.exp(-o*27)),d=Math.exp(-Math.pow((Math.abs(i)-.76-.092*Math.sin(9*e+t))*14,2))*.044,g=Math.exp(-Math.pow((Math.abs(i)-.48-.38*Math.cos(5*e))*19,2))*.028,v=Math.sin(e*58+Math.cos(i*19))*Math.pow(Math.abs(i),2.7)*.018,m=Math.max(0,1-o/.084),p=.008*Math.cos(n*Math.PI*108),b=.025+m*p+(1-m)*(u*.201-(d+g-v)*f);return[a,h,t*Math.max(.012,b)]}function R0(n,e,t){let s=Math.max(10,Math.round((e-n)*94)),r=[],a=[],o=[];for(let c=0;c<=s;c++)for(let h=0;h<=129;h++){let u=h/129,f=n+(e-n)*c/s;r.push(...kr(u,f,t)),a.push(t>0?u:1-u,f)}for(let c=0;c<s;c++)for(let h=0;h<129;h++){let u=c*130+h,f=u+1,d=u+129+1,g=d+1;t>0?o.push(u,f,d,f,g,d):o.push(u,d,f,f,d,g)}let l=new mt;return l.setAttribute("position",new Qe(r,3)),l.setAttribute("uv",new Qe(a,2)),l.setIndex(o),l.computeVertexNormals(),l}function X2(n,e){let t=[],i=[];function s(o){let l=t.length/3;o.forEach(([c,h])=>t.push(...kr(c,h,1),...kr(c,h,-1)));for(let c=0;c+1<o.length;c++){let h=l+c*2;i.push(h,h+1,h+2,h+1,h+3,h+2)}}for(let o of[0,1])s(Array.from({length:65},(l,c)=>[o,n+(e-n)*c/64]));for(let o of[n,e])o!==Ws&&s(Array.from({length:130},(l,c)=>[c/129,o]));let r=e===Ws?-1:1;for(let o of[1,-1]){let l=t.length/3;for(let c=0;c<=129;c++){let[h,u,f]=kr(c/129,Ws,o);if(t.push(h,u,f,h,u+r*.045,f*.83),c<129){let d=l+c*2;i.push(d,d+1,d+2,d+1,d+3,d+2)}}}let a=new mt;return a.setAttribute("position",new Qe(t,3)),a.setIndex(i),a.computeVertexNormals(),a}function fh(n,e){let t=new _t,i=new _t,s=new _t;t.add(i,s);let r=z2(t,n,"pack",{seriesId:e}),a=new $i({map:r,color:16777215,metalness:.47,roughness:.31,clearcoat:.79,clearcoatRoughness:.22,iridescence:.28,iridescenceIOR:1.48,iridescenceThicknessRange:[170,455]}),o=new $i({map:r,color:16777215,metalness:.27,roughness:.34,clearcoat:.46,emissive:1778176,emissiveIntensity:.42}),l=new $i({color:12897495,metalness:.89,roughness:.31,clearcoat:.3,side:Gt}),c=new an({color:2567217,metalness:.74,roughness:.3});for(let[h,u,f,d]of[[i,0,Ws,a],[s,Ws,1,o]]){let g=Dt(h,R0(u,f,1),d);g.castShadow=!0,Dt(h,R0(u,f,-1),l),Dt(h,X2(u,f),l)}Uf(i,1.93,.026,.16,.011,c,0,1.18,0,.003);for(let h of[.033,.963]){let u=[];for(let f=0;f<54;f++){let d=(f+.5)/54,g=kr(d,h-.026,1),v=kr(d,h+.025,1);g[2]+=.002,v[2]+=.002,u.push([g,v])}Gs(h>.5?s:i,u,h>.5?10669586:6910850,.44)}return Uf(i,.145,2.55,.018,.015,c,.17,-.09,-.206,.006),{pack:t,lower:i,strip:s}}var uo=new k;function Un(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;uo.copy(e),uo[i]=0,uo.normalize();let c=.5*a/(a+o),h=1-uo.angleTo(n)/l;return Math.sign(uo[t])===1?h*c:o/(a+o)+c+c*(1-h)}var dh=class extends oi{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new k,l=new k,c=new k(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new k,v=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=Un(g,l,"z","y",r,i),f[p+1]=1-Un(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),f[p+0]=1-Un(g,l,"z","y",r,i),f[p+1]=1-Un(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),f[p+0]=1-Un(g,l,"x","z",r,e),f[p+1]=Un(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),f[p+0]=1-Un(g,l,"x","z",r,e),f[p+1]=1-Un(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),f[p+0]=1-Un(g,l,"x","y",r,e),f[p+1]=1-Un(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),f[p+0]=Un(g,l,"x","y",r,e),f[p+1]=1-Un(g,l,"y","x",r,t);break}}};var ph=13434624,q2=61439,Y2={saber:"caster",caster:"shielder",shielder:"ranger",ranger:"saber"},$2='Consolas,"Courier New",monospace',po='"Arial Black","Microsoft YaHei",Arial,sans-serif';function gh(n){return{width:Math.max(6.32,Math.min(n,5)*2.1+.8),height:5.26}}function Vf(n,e){let t=n-(e-1)/2,i=Math.abs(t),s=n===Math.floor(e/2);return{x:t*(i===2?2:2.05)+(s?.25:t>0?.09:0),y:.57-i*i*.15+t*.065,z:.98-i*.37,yaw:-t*.13-.06,roll:-t*.068+(s?-.085:.035),scale:s?1.08:i>1?.86:.94}}function mo(n,e={}){let t=n.filter(c=>c.side==="player"),i=n.filter(c=>c.side!=="player"),s=!!(e.preview||!i.length),r=[...n],a=(c,h)=>({id:"sealed-"+c+h,key:"sealed-"+c+h,side:c,mystery:!0,name:c==="player"?"\u5F85\u7F16\u961F":"\u6311\u6218\u8005",seriesId:1,rarity:"N",artIndex:0});if(s&&(t.length||r.push(a("player",0)),!i.length)){let c=e.mode==="relay"?3:1;for(let h=0;h<c;h++)r.push(a("enemy",h))}let o=r.filter(c=>c.side==="player"),l=r.filter(c=>c.side!=="player");return r.map((c,h)=>{let u=c.side==="player"?-1:1,f=u<0?o:l,d=f.indexOf(c);if(!s&&r.length>6){let g=h<4,v=h%4;return{f:c,x:(v-1.5)*1.91*(g?1:-1),y:(g?-1:1)*(1.08+Math.sin(Math.PI*v/3)*.14),z:.3,scale:.83,roll:(v-1.5)*(g?.034:-.034),yaw:.025*(v-1.5)}}return f.length===1||d===0?{f:c,x:u*(f.length===1?2.05:1.83),y:.14,z:.53,scale:f.length===1?1.4:1.2,roll:u*.055,yaw:-u*.19}:{f:c,x:u*(d===1?3.03:3.58),y:d===1?.54:-.64,z:-.54-d*.13,scale:.83,roll:u*(d===1?.09:.16),yaw:-u*.29}})}function vh(n,e){return e!=="relay"?n:["player","enemy"].map(t=>n.find(i=>i.side===t)).filter(Boolean)}function xh(n,e){return e?{width:n>2?3:1.84,height:4.67}:{width:n>2?4.6:3.46,height:2.43}}function yh(n,e,t){let i=n.filter(({f:r})=>e.includes(r.key)).sort((r,a)=>r.x-a.x||r.y-a.y),s=0;return n.map(r=>{let a=i.indexOf(r);if(a>=0){let c=a===0?-1:1;return{...r,x:c*(t?.095:.84),y:t?-c*1.135:0,z:.17,scale:1,yaw:-c*.05,roll:c*.026}}let o=s%2===0?-1:1,l=Math.floor(s++/2);return{...r,x:o*(t?1.16:1.96),y:(1-l)*(t?.93:.77),z:-.22,scale:t?.35:.3,yaw:0,roll:0}})}function Or(n,e){let t=n?.f,i=e?.f;if(!t?.classId||!i?.classId||t.mystery||i.mystery)return{top:"VS",bottom:"\u5BF9\u624B\u5F85\u63ED\u6653",active:!1};let s=n.x>e.x||n.x===e.x&&n.y>e.y,r=Nr[t.classId],a=Nr[i.classId],o=t.classId==="ex"?1.1:Y2[t.classId]===i.classId?1.25:1;return{top:s?a+" \u2190 "+r:r+" \u2192 "+a,bottom:(o>1?"\u514B\u5236  \xD7":"\u4F24\u5BB3  \xD7")+o.toFixed(2),active:o>1}}function U0(n){let e=new Ti(n);return e.colorSpace=qt,e}function Fn(n,e,t,i,s,r,a,o,l){let c=Dt(n,new dh(e,t,i,2,s),r,a,o,l);return c.castShadow=!0,c.receiveShadow=!0,c}function go(n,e,t){let i=Yt(n,e),s=i.getContext("2d");return t(s,n,e),U0(i)}function F0(n,e,t,i,s,r,a,o=!1){let l=go(512,112,(c,h,u)=>{c.fillStyle=o?"#caff00":"#e8edf0",c.beginPath(),c.moveTo(17,0),c.lineTo(h,0),c.lineTo(h-18,u),c.lineTo(0,u),c.fill(),c.fillStyle="#111317",c.font="900 54px "+po,c.textBaseline="middle",c.fillText(a,26,u*.5,h-52)});return Dt(n,new Ut(s,r),new At({map:l,transparent:!0,depthWrite:!1,toneMapped:!1}),e,t,i)}function mh(n){return new At({color:new Ze(n).multiplyScalar(1.55),toneMapped:!1})}function zf(n,e,t,i,s){let r=go(128,128,o=>{let l=o.createRadialGradient(64,64,4,64,64,62);l.addColorStop(0,"rgba(0,0,0,.9)"),l.addColorStop(.59,"rgba(0,0,0,.60)"),l.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=l,o.fillRect(0,0,128,128)}),a=Dt(n,new Ut(i,s),new At({map:r,transparent:!0,depthWrite:!1}),e,-1.73+t*.11,t);return a.rotation.x=-Math.PI/2+.06,a.renderOrder=1,a}function fo(n,e,t,i,s,r,a,o,l){let c=new Ei;[[-e/2+s,-t/2],[e/2-s,-t/2],[e/2,-t/2+s],[e/2,t/2-s],[e/2-s,t/2],[-e/2+s,t/2],[-e/2,t/2-s],[-e/2,-t/2+s]].forEach(([d,g],v)=>v?c.lineTo(d,g):c.moveTo(d,g)),c.closePath();let u=new Ms(c,{depth:i,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:2});u.translate(0,0,-i/2);let f=Dt(n,u,r,a,o,l);return f.castShadow=f.receiveShadow=!0,f}function Hf(n,e,t,i=2.3){let s=new _t;s.position.y=t,s.rotation.set(.2,-.12,0),n.add(s);let r=new an({color:1053465,roughness:.66,metalness:.34}),a=ho(2370098,.58);return Fn(s,e,.22,i,.055,r,0,-.18,0),Fn(s,e*.9,.22,i*.88,.038,a,0,.035,-.04),s}function Z2(){return go(512,768,(n,e,t)=>{n.fillStyle="#181d24",n.fillRect(0,0,e,t),n.strokeStyle="#363e49",n.lineWidth=5;for(let i=-3;i<11;i++)n.beginPath(),n.moveTo(i*69,0),n.lineTo(i*69-215,t),n.stroke();n.save(),n.translate(83,570),n.rotate(-Math.PI/2),n.fillStyle="#e5ebee",n.font="italic 900 74px "+po,n.fillText("PRISM",0,0),n.fillStyle="#b8c3cc",n.font="700 20px "+$2,n.fillText("COLLECTOR   /   ARCHIVE",3,35),n.restore(),n.fillStyle="#aebbc6";for(let i=30;i<190;i+=8)n.fillRect(i,680,i%3+2,28)})}function K2(n){let e=new _t;e.position.set(-.64,-.07,-.45),e.rotation.set(.07,-.43,-Math.PI*16/180),n.add(e);let t=f0(),i=ho(8293015,.39);i.bumpMap=t,i.bumpScale=.018;let s=ho(11451332,.24),r=ho(2436149,.44),a=new an({color:1053465,roughness:.71,metalness:.22}),o=mh(ph);fo(e,1.93,2.65,.69,.2,r,0,0,0);for(let h of[-1,1]){fo(e,1.99,2.72,.14,.21,i,0,0,h*.36);for(let u=0;u<6;u++)Fn(e,.025,.068,.45,.01,a,h*.976,-.78+u*.23,0)}fo(e,1.67,2.4,.065,.15,s,0,0,.435),fo(e,1.59,2.32,.07,.13,a,0,0,.48),Dt(e,new Ut(1.26,2.02),new At({map:Z2(),toneMapped:!1}),0,0,.541);for(let h of[-1,1]){for(let u=0;u<5;u++){let f=Fn(e,.16,.024,.014,.004,r,h*.84,h*(.42+u*.082),.446);f.rotation.z=-.52}Fn(e,.04,.58,.13,.009,i,h*1.004,.53,-.12)}fo(e,2.02,.4,.81,.13,i,0,1.12,0),Fn(e,1.81,.038,.05,.01,r,0,.88,.53);for(let h of[-1,1])Fn(e,.038,.09,.84,.012,a,h*.994,.89,0),Fn(e,.045,.2,.58,.016,r,h*1.005,-.72,0);let l=new Ai(.072,.072,.022,16),c=new Ai(.031,.031,.013,6);for(let h of[-1,1])for(let u of[-1,1])Dt(e,l,r,h*.853,u*1.166,.445).rotation.x=Math.PI/2,Dt(e,c,a,h*.853,u*1.166,.462).rotation.x=Math.PI/2;for(let h=0;h<3;h++)Fn(e,.086,.23,.022,.008,o,.28+h*.146,-.9,.555).rotation.z=-.45;return e}function vo(n,e){return{x:(n-1.5)*2.04,y:(n-1.5)*.21,z:n===e?.42:-.16}}function N0(n,e,t){for(let[i,s]of e.entries()){let r=vo(i,-1),a=Hf(n,2.11,r.y-1.5,1.65);a.position.x=r.x,a.rotation.y=-.18;let o=go(360,64,(l,c,h)=>{l.fillStyle=s.id===t?"#ccff00":"#edf1f5",l.fillRect(0,0,c,h),l.fillStyle="#101319";for(let u=0;u<11;u++)l.fillRect(12+u*7,10,u%3+2,44);l.font="900 37px "+po,l.fillText("0"+s.id+"  /  "+s.price,111,46,223)});Dt(a,new Ut(1.04,.185),new At({map:o,toneMapped:!1}),0,-.18,.839)}}function J2(n){let e=Hf(n,9.8,-1.72,4.4);e.scale.x=.86,Gs(e,[[[-4.36,.16,1.62],[-3.84,.16,1.91],[3.83,.16,1.91],[4.36,.16,1.62]]],ph),Fn(e,7.7,.036,.018,.005,mh(14477294),0,-.075,2.205);for(let i=0;i<5;i++){let s=Fn(e,.13,.063,.02,.005,mh(ph),-.48+.23*i,-.17,2.21);s.rotation.z=-.26}for(let i of[-1,1])Fn(e,1.18,.036,.025,.006,mh(i<0?q2:ph),i*3.04,-.14,2.21)}function _h(n){let e=co(1.565,2.185,.068);e.holes.push(co(1.545,2.165,.063));let t=Dt(n,new Ra(e),new At({color:4410200,side:Gt,toneMapped:!1}));t.raycast=()=>{}}function j2(n){let e=go(144,184,i=>{i.shadowColor="rgba(42,54,76,0.46)",i.shadowBlur=9,i.fillStyle="rgba(47,59,76,0.23)",i.fillRect(18,19,108,146)}),t=Dt(n,new Ut(2.07,2.71),new At({map:e,transparent:!0,depthWrite:!1}),.034,-.05,-.11);return t.raycast=()=>{},t}function D0(n,e,t){return t.map((i,s)=>{let r=Vf(s,t.length),a=Xs(e,i,{printWidth:e.tableWidth,fullBack:!1});return a.userData.index=s,a.userData.slot=r,a.userData.focus=0,a.rotation.set(-.026,r.yaw,r.roll),a.scale.setScalar(r.scale),a.position.set(r.x,r.y,r.z),_h(a),j2(a),n.add(a),a})}function B0(n,e,t){let i=new _t,s=zf(i,0,0,6.7,2.2);s.position.set(.08,-2.03,-.3),s.rotation.x=-1.12,s.material.opacity=.4;let r=Hf(i,5.48,-1.72),a=zf(r,-.54,.01,3.65,1.5);a.position.y=.152;let o=F0(r,-1.44,-.15,1.16,1.14,.15,"PRISM  /  05");o.rotation.x=-.04;let l=K2(i),c=new _t;return c.scale.setScalar(.78),c.position.z=t*(1-c.scale.x),i.add(c),{root:i,cassette:l,cards:D0(c,n,e),refill(h){let u=new _t;c.add(u);for(let f of this.cards)u.add(f);return this.cards=D0(c,n,h),u}}}function Q2(){let n=Yt(650,350),e=n.getContext("2d"),t=U0(n),i="";function s(r,a){let o=Or(r,a),l=o.top+o.bottom;l!==i&&(i=l,e.clearRect(0,0,650,350),e.textAlign="center",e.fillStyle="#0d1015",e.beginPath(),e.moveTo(66,39),e.lineTo(641,39),e.lineTo(583,254),e.lineTo(8,254),e.fill(),e.strokeStyle="#697783",e.lineWidth=5,e.stroke(),e.fillStyle=o.active?"#caff00":"#eff4f5",e.font="italic 900 "+(o.top==="VS"?177:95)+"px "+po,e.fillText(o.top,326,216,560),e.fillStyle=o.active?"#caff00":"#b7c8ce",e.fillRect(80,255,485,65),e.fillStyle="#101316",e.font="900 40px "+po,e.fillText(o.bottom,325,303,460),t.needsUpdate=!0)}return{map:t,update:s}}function k0(n,e,t={}){let i=new _t,s=new _t;i.add(s),t.compact||J2(i);let r=mo(e,t),a=new Map,o=t.compact?null:Q2();if(o){let u=Dt(i,new Ut(1.67,.94),new At({map:o.map,transparent:!0,depthWrite:!1,toneMapped:!1}),0,.15,.14);r.length>6&&(u.scale.setScalar(.67),u.position.set(0,0,.12))}let l=r.length>2?n.tableWidth:Math.min(1536,n.detailWidth);for(let[u,f]of r.entries()){let{f:d,x:g,y:v,z:m,roll:p,scale:b,yaw:M}=f,x=Xs(n,d,{printWidth:l,backFacing:!!d.mystery,fullBack:!1});s.add(x),x.position.set(g,v,m),x.rotation.set(-.018,M+(d.mystery?Math.PI:0),p),x.scale.setScalar(b),x.userData.index=d.mystery?-1:u;let T=t.compact?null:zf(s,g,m,2.1*b,1.16*b),P=Gs(x,[[[.7,.92,.068],[.51,.71,.068],[.53,.55,.068],[.32,.36,.068],[.38,.12,.068],[.15,-.02,.068]],[[.53,.55,.068],[.3,.61,.068],[.18,.53,.068]],[[-.68,-.41,.068],[-.46,-.26,.068],[-.49,-.13,.068],[-.31,-.01,.068]]],16742523,.95);if(P.visible=!1,d.mystery&&d.side==="enemy"&&r.find(A=>A.f.side==="enemy")===f){let A=F0(s,g,v-1.38*b,m+.22,1.66,.35,"CHALLENGER",!0);A.rotation.z=p}a.set(d.key,{card:x,slot:f,shadow:T,cracks:P,home:x.position.clone(),scale:b,angle:p,hp:d.hp||1,totalHp:d.hp||1})}let c=r.find(u=>u.f.side==="player"),h=r.find(u=>u.f.side==="enemy");return o?.update(c,h),{root:i,board:s,entries:a,slots:r,matchup:o?.update}}function O0(n){let e=Vs(3549),t=184,i=[],s=new Float32Array(t),r=new Float32Array(t),a=new Float32Array(t*3),o=new Float32Array(t*3),l=new Float32Array(t),c=new Float32Array(t),h=new mt;for(let[te,ge,W]of[["position",a,3],["color",o,3],["scale",l,1],["shape",c,1]])h.setAttribute(te,new Jt(ge,W).setUsage(Iu));for(let te=0;te<t;te++)a[te*3+2]=-50,i[te]=en();let u=new ht({vertexShader:["attribute vec3 color; attribute float scale, shape; varying vec3 vColor; varying float vShape;","uniform float px;void main(){vColor=color;vShape=shape;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=max(.01,scale*px);}"].join(`
`),fragmentShader:["varying vec3 vColor;varying float vShape;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;","vec2 q=gl_PointCoord-.5;float angle=vShape*3.14-.65;vec2 u=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;","float blade=1.-smoothstep(.045,.135,abs(u.x+u.y*.19));float cut=1.-smoothstep(.31,.52,abs(u.y));","float dotCore=1.-smoothstep(.12,.48,abs(q.x)+abs(q.y));float a=vShape>.82?dotCore:blade*cut;","if(a<.018)discard;gl_FragColor=vec4(vColor*1.85,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:ci,uniforms:{px:{value:1}}}),f=new pa(h,u);f.frustumCulled=!1,f.renderOrder=5,n.add(f);let d=0;function g(te,ge=16763774,W=44,ie=1,pe=0){let he=new Ze(ge);for(let Ne=0;Ne<W;Ne++){let Xe=d++%t,He=e()*Dn,tt=(.6+e()*2.9)*ie;i[Xe].set(Math.cos(He)*tt,Math.sin(He)*tt+pe,(e()-.12)*2.8),a.set([te.x,te.y,te.z+.1],Xe*3);let qe=e()*.62;o.set([he.r*(1-qe)+qe,he.g*(1-qe)+qe,he.b*(1-qe)+qe],Xe*3),l[Xe]=3+e()*8,c[Xe]=e(),s[Xe]=r[Xe]=.35+e()*.66}h.attributes.color.needsUpdate=h.attributes.shape.needsUpdate=!0}let v=new mt().setFromPoints([en(),en()]),m=new Yi({color:9434879,transparent:!0,opacity:0,depthWrite:!1,blending:ci}),p=new vr(v,m);p.frustumCulled=!1,n.add(p);let b=0,M=new ht({uniforms:{tint:{value:new Ze},life:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;void main(){","float cross=vUv.y-.5;float r=abs(cross)*2.;float flare=pow(max(0.,1.-r),3.2);float runner=fract(vUv.x*6.-life*2.5);","float stripe=exp(-61.*abs(cross-.14*sin(vUv.x*9.+life*3.)))*(.48+.52*step(.22,runner));","float ribbon=exp(-100.*abs(cross+.30-.08*vUv.x));float taper=pow(max(0.,sin(3.14159*vUv.x)),.22);float a=(flare+stripe*.83+ribbon*.62)*taper*life;","gl_FragColor=vec4(mix(tint,vec3(1.),flare*.8)*2.2,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:ci,side:Gt}),x=new Et(new Ut(1,1),M);x.renderOrder=4,n.add(x);let T=.38;function P(te,ge,W,ie=.3,pe=.38){let he=p.geometry.attributes.position;he.setXYZ(0,te.x,te.y,te.z+.12),he.setXYZ(1,ge.x,ge.y,ge.z+.12),he.needsUpdate=!0,m.color.set(W).multiplyScalar(2.2),m.opacity=1,b=T=pe,x.position.lerpVectors(te,ge,.5),x.position.z+=.14,x.rotation.z=Math.atan2(ge.y-te.y,ge.x-te.x),x.scale.set(Math.hypot(ge.y-te.y,ge.x-te.x),ie,1),M.uniforms.tint.value.set(W),M.uniforms.life.value=1;let Ne=en();for(let Xe=0;Xe<13;Xe++)g(Ne.lerpVectors(te,ge,Xe/12),W,2,.21)}let A=new ht({uniforms:{tint:{value:new Ze},life:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;void main(){float r=length(vUv)*2.;","float angle=atan(vUv.y,vUv.x);float arc=step(.27,fract(angle*1.59+life*.15));float outer=exp(-90.*abs(r-.87))*mix(.22,1.,arc);","float flare=exp(-17.*abs(r-.85));float inner=exp(-124.*abs(r-.70))*arc;","gl_FragColor=vec4(tint*2.+.45,life*(outer+.32*flare+inner*.62));}"].join(`
`),transparent:!0,depthWrite:!1,blending:ci}),E=new Et(new Ut(1,1),A);E.renderOrder=4,n.add(E);let y=0,S=1,R=new Pa(.09,0),U=new ys(R,new an({color:14284279,emissive:2054499,metalness:.72,roughness:.28,transparent:!0,opacity:1}),22);U.frustumCulled=!1,U.visible=!1,n.add(U);let O=[],H=new It,G=0;function V(te,ge,W=2.4,ie=!1){if(E.position.copy(te),E.position.z+=.21,S=W,y=.53,A.uniforms.tint.value.set(ge),ie){O.length=0,U.visible=!0,G=.78;for(let pe=0;pe<U.count;pe++){let he=e()*Dn;O.push({p:te.clone(),v:en(Math.cos(he)*(1+e()*2.8),Math.sin(he)*(1+e()*2.8),e()*1.7),r:e()*7,s:[.7+e()*1.7,.25+e()*.5,1+e()*3.3]})}}}let ne=[];for(let te=0;te<3;te++){let ge=Gs(n,[Ff(1.48,2.15,.09,0),Ff(1.41,2.08,.08,.005)],[127487,16017571,12254976][te],.66);ge.visible=!1,ne.push(ge)}let Z=0;function oe(te,ge,W){Z=.48,ne.forEach((ie,pe)=>{ie.visible=!0,ie.position.copy(te),ie.position.y+=pe*.19,ie.position.z+=.16+pe*.02,ie.rotation.z=W+pe*.078,ie.scale.setScalar(ge)})}function xe(te,ge){let W=!1;for(let ie=0;ie<t;ie++){if(s[ie]<=0)continue;W=!0,s[ie]-=te;let pe=i[ie],he=ie*3;a[he]+=pe.x*te,a[he+1]+=pe.y*te,a[he+2]+=pe.z*te,pe.y-=te*2.6,pe.multiplyScalar(Math.exp(-te*1.4)),l[ie]=s[ie]>0?(3+c[ie]*10)*et(s[ie]/r[ie]*2,0,1):0}if(W&&(h.attributes.position.needsUpdate=h.attributes.scale.needsUpdate=!0),b=Math.max(0,b-te),m.opacity=b/T,x.visible=b>0,M.uniforms.life.value=Math.sqrt(b/T),y=Math.max(0,y-te),E.visible=y>0,E.scale.setScalar(S*(1-(y/.53)**2)),A.uniforms.life.value=y/.53,Z=Math.max(0,Z-te),ne.forEach((ie,pe)=>{ie.visible=Z>0,ie.material.opacity=(.36+pe*.12)*Z/.48}),G>0){G=Math.max(0,G-te),U.visible=G>0,U.material.opacity=Math.min(1,G*4);for(let ie=0;ie<O.length;ie++){let pe=O[ie];pe.p.addScaledVector(pe.v,te),pe.v.y-=te*3.2,H.position.copy(pe.p),H.rotation.set(pe.r+G*4,ie+G*7,pe.r+G*5),H.scale.set(...pe.s),H.updateMatrix(),U.setMatrixAt(ie,H.matrix)}U.instanceMatrix.needsUpdate=!0}u.uniforms.px.value=ge}function q(){s.fill(0),l.fill(0),h.attributes.scale.needsUpdate=!0,b=y=Z=G=0,U.visible=!1}return{burst:g,beam:P,shock:V,afterimage:oe,reset:q,update:xe}}var vn={width:1.65,height:2.34};function Mh(){let n=0,e=0,t=0,i=.3,s=!1;return{open(r,a){n=r-a*1.45,this.select(r)},select(r){e=n,t=r,i=0,s=!1},drag(r){s=!0,n=t-r},update(r,a){a?n=t:s||(i=Math.min(.3,i+r),n=tn(e,t,Rt(i/.3)))},slot(r){let a=r-n,o=Math.min(2,Math.abs(a));return{x:a*.67,y:-o*.032,z:-o*.44,yaw:-et(a,-1,1)*.15,roll:-et(a,-1,1)*.105,scale:1-o*.125}}}}function eM(n,e,t,i,s,r,a,o){let l=t+i*.36,c=i*(a?.72:.64)*(o?.85:1);n.save(),n.translate(e,t);let h=n.createRadialGradient(0,0,0,0,0,c*2.6);h.addColorStop(0,"#211e26c7"),h.addColorStop(.55,"#201d26a6"),h.addColorStop(1,"#201d2600"),n.save(),n.translate(0,-l*.52),n.scale(1,l/(c*2.6)),n.globalAlpha=r.exposure*(.5+.5*r.strength),n.fillStyle=h,n.fillRect(-c*2.6,-c*2.6,c*5.2,c*5.2),n.restore();let u=l*r.head,f=l*r.tail;if(n.globalAlpha=r.exposure,n.strokeStyle="#fff4a4",n.lineWidth=Math.max(1,i*.009),n.beginPath(),n.moveTo(0,-f),n.lineTo(0,-l*r.pilot),n.stroke(),u>f&&r.strength>.001){let d=c*r.spread,g=n.createLinearGradient(-d,0,d,0);for(let[v,m]of[[0,"#b8ff4000"],[.045,"#e8ff8ad6"],[.15,"#f6bb4560"],[.37,"#ffcf7359"],[.48,"#ffeaaccc"],[.52,"#fffdf0dc"],[.64,"#ffde9577"],[.84,"#fbb54044"],[.95,"#ffdf7dbc"],[1,"#ccff0000"]])g.addColorStop(v,m);n.save(),n.beginPath(),n.moveTo(-d,-f),n.lineTo(-d,-Math.max(f,u*.84)),n.quadraticCurveTo(-d*.92,-u*.94,0,-u),n.quadraticCurveTo(d*.92,-u*.94,d,-Math.max(f,u*.84)),n.lineTo(d,-f),n.closePath(),n.clip(),n.globalAlpha=r.strength,n.fillStyle=g,n.fillRect(-d,-u,d*2,u-f),n.strokeStyle="#fff6cbb3",n.lineWidth=Math.max(1,i*.025);for(let v of[0,Math.PI]){n.beginPath();for(let m=0;m<=32;m++){let p=f+(u-f)*m/32,b=d*.92*Math.sin(p/l*9-s*14+v);m===0?n.moveTo(b,-p):n.lineTo(b,-p)}n.stroke()}n.strokeStyle="#fff4b5",n.lineWidth=i*.012;for(let v=0;v<9;v++){let m=(v/9+s*2.9)%1,p=d*Math.sin(v*2.4+m*3);n.beginPath(),n.moveTo(p,-u*m),n.lineTo(p+d*.035,-u*m+i*.32),n.stroke()}n.restore()}if(r.aftershock>.001){n.globalAlpha=r.aftershock,n.strokeStyle="#fff4bc",n.lineWidth=Math.max(1,i*.022);for(let d of[-1,1]){n.beginPath(),n.moveTo(d*c*.46,0);for(let g=1;g<=14;g++){let v=r.second*g/14;n.lineTo(d*c*(.46+1.06*Math.pow(v,.73)),-l*v)}n.stroke()}}n.strokeStyle="#ffdc6a",n.lineWidth=Math.max(1,i*.01),n.globalAlpha=r.exposure;for(let d of[.77,1,1.38])n.beginPath(),n.ellipse(0,0,d*c*r.charge,d*c*.205*r.charge,0,0,Math.PI*2),n.stroke();for(let d of a?[.285,.423,.62]:[.285,.423]){let g=et((s-d)/(d===.62?.2:.3),0,1);if(g<=0||g>=1)continue;n.globalAlpha=Math.sin(g*Math.PI),n.strokeStyle=d===.423?"#ccff47":"#fff4b3";let v=c*(.46+.75*Math.sin(g*1.9));n.beginPath(),n.ellipse(0,-l*g*g,v,v*.19,0,0,Math.PI*2),n.stroke()}n.restore()}function Gf(n,e){let t=n.getContext("2d"),i="",s=0,r=0,a=0,o=0,l=0,c=0,h=[],u=[],f=[],d=0,g=null,v=new Set,m=!1,p=0,b=-1,M=[],x=null,T=null,P=[],A=[],E=new Map,y,S=[],R=[],U=[],O=Mh(),H=!1,G=0,V=0,ne=0,Z=0,oe=!1,xe=null,q=new Set,te=new Map,ge=L=>L?.phase==="foil"?.35*Math.sin(Dn*et((L.t-.95)/.7,0,1)):0,W=()=>{q.clear(),te.clear(),y=null;for(let L of S)L.dispose();S=[],R=[];for(let L of u)L?.dispose();u=[],h=[]};function ie(L,B,N,ee,ae){if(ee<=0)return;t.save(),t.translate(-L/2,-B/2),t.scale(L/640,B/896),t.save(),ui(t,640,896,ee);let ce=t.createLinearGradient(0,0,640,896);ce.addColorStop(0,N===3?"#cda8e4":"#bde9fd"),ce.addColorStop(.51,N===3?"#fff0c2":"#fff3cb"),ce.addColorStop(1,N===3?"#d5ab64":"#edccff"),t.globalAlpha=ae?.65+.25*Math.sin(r*3):.34,t.strokeStyle=ce,t.lineWidth=ae?4:2;let ue=N===2||N===3;if(ue?$p(t,N,ce):t.strokeRect(9,9,622,878),t.globalAlpha=1,t.save(),ue?(t.translate(301,837),t.scale(.8,.8),t.beginPath(),t.rect(0,0,47,22),t.clip()):N===0?t.translate(438,823):t.translate(465,838),uh(t,N===4,ue?N===2?"#494949":"#624629":void 0),t.restore(),N===3)for(let J=0;J<48;J++){let Ce=65+J*173%510,me=100+J*233%690,Ae=.5+.5*Math.cos(J*2.7+r*1.4);t.globalAlpha=.78*Ae**4,Pi(t,Ce,me,1.2+2.8*Ae,J%3?"#e8c67d":"#d7a5e9")}if(ae)for(let[J,Ce]of[[29,35],[611,35],[29,861],[611,861]])t.globalAlpha=.6+.31*Math.sin(r*3+Ce+J),Pi(t,J,Ce,13,ce);t.restore(),ue||ja(t,640,896,ee),t.restore()}function pe(L,B,N,ee,ae,ce=0,ue=null,J=null,Ce=1,me=0,Ae=0,ye){if(t.save(),t.translate(B,N),t.rotate(ce),t.shadowColor="#02070fbb",t.shadowBlur=Math.abs(ee)*.07,t.shadowOffsetY=ae*.035,L.drawPaper&&ue?(t.fillStyle="#15171a",t.fillRect(-ee/2,-ae/2,ee,ae),t.shadowColor="transparent",t.translate(-ee/2,-ae/2),t.scale(ee/640,ae/896),L.drawPaper(t,me,Ae,r,Ce,ye)):t.drawImage(L.canvas,-ee/2,-ae/2,ee,ae),J&&!J.mystery){t.shadowColor="transparent";let Ie=xt(J);xf(t,ee,ae,Ie,0,0,r,J.isFoil?Ce:0),J.isFoil&&ie(ee,ae,Ie,Ce,J.foilRevealMode==="direct")}t.restore()}function he(L,B,N,ee,ae,ce,ue,J,Ce=!1){let me=Math.round(ue*L.height),Ae=Math.round(J*L.height);t.save(),t.translate(B,N),t.rotate(ce),Ce&&(t.shadowColor="#daff60",t.shadowBlur=ee*.09),t.drawImage(L,0,me,L.width,Ae-me,-ee/2,(ue-.5)*ae,ee,(J-ue)*ae),t.restore()}function Ne(L,B,N){t.beginPath(),L.forEach(([ee,ae],ce)=>ce?t.lineTo(ee,ae):t.moveTo(ee,ae)),t.closePath(),t.fillStyle=B,t.fill(),N&&(t.strokeStyle=N,t.lineWidth=1.5,t.stroke())}function Xe(L,B){Ne([[L*.08,B*.74],[L*.88,B*.69],[L*.98,B*.87],[L*.16,B*.94]],"#181d24"),Ne([[L*.16,B*.94],[L*.98,B*.87],[L*.98,B*.89],[L*.16,B*.96]],"#0b0d12"),Ne([[L*.18,B*.9],[L*.71,B*.86],[L*.7,B*.865],[L*.18,B*.906]],"#ccff00")}function He(L,B,N,ee){for(let ae=0;ae<2;ae++){let ce=N*(1-ae*.1),ue=ee,J=B-ae*ue*.68;Ne([[L-ce/2,J],[L+ce*.37,J+ue*.14],[L+ce/2,J-ue*.56],[L-ce*.38,J-ue*.67]],"#343b44"),Ne([[L-ce/2,J],[L+ce*.37,J+ue*.14],[L+ce*.37,J+ue*.64],[L-ce/2,J+ue*.48]],"#171b21"),Ne([[L+ce*.37,J+ue*.14],[L+ce/2,J-ue*.56],[L+ce/2,J-ue*.05],[L+ce*.37,J+ue*.64]],"#0b0d12")}}function tt(L,B,N,ee){t.save(),t.translate(L,B),t.scale(N,N),t.rotate(.279+ee*.035);let ae=t.createLinearGradient(-1,-1,1,1.3);for(let[ce,ue]of[[0,"#eef3f8"],[.31,"#8594a1"],[.53,"#e9eff6"],[.81,"#8a98a5"],[1,"#cbd6e0"]])ae.addColorStop(ce,ue);Ne([[-.93,-1.3],[.66,-1.3],[.87,-1.1],[.87,1.12],[.66,1.32],[-.9,1.32],[-1.08,1.13],[-1.08,-1.1]],ae),Ne([[.87,-1.1],[1.12,-1.3],[1.12,.97],[.87,1.12]],"#45525e"),t.fillStyle="#20262d",t.fillRect(-.91,-1.1,1.58,2.2),t.fillStyle="#d8e1eb",t.save(),t.translate(-.62,.6),t.rotate(-Math.PI/2),t.font="900 .26px Arial",t.fillText("PRISM",0,0),t.restore();for(let ce of[-.93,.72])for(let ue of[-1.16,1.16])t.fillStyle="#29353e",t.beginPath(),t.arc(ce,ue,.044,0,Dn),t.fill();t.fillStyle="#ccff00";for(let ce=0;ce<3;ce++)t.fillRect(.02+ce*.15,.78,.07,.2);t.restore(),y=[L,B,1.9*N,2.58*N]}function je(L,B=0){let N=i==="binder"&&B!==p,ee=N?u:[],ae=f;N&&(u=[]),W(),S=ee,R=ae,m=N?Math.sign(B-p):0,p=B,b=-1,s=0,i="binder",f=L,u=L.map(ce=>ce?e.sheet("front",ce,e.tableWidth):null)}function qe(L,B,N=0){W(),i="carousel",s=0,f=L,u=L.map(ee=>e.sheet(xt(ee)===1||xt(ee)===0&&ee.isFoil?"inspect-front":"front",ee,e.tableWidth)),O.open(B,N)}function I(L,B=[]){W();let N=Number(L)||1;i="pack",s=0,o=0,u=[N,...B].map(ee=>e.sheet("pack",{seriesId:ee},1024))}function Le(L,B){W(),i="shop",d=L,f=B,u=B.map(({id:N})=>e.sheet("pack",{seriesId:N},768))}let _e=null;function Te(L){let B=h[f.findIndex(ee=>ee.id===L)];if(_e=null,!B||!["binder","carousel","reveal"].includes(i))return;let N=n.getBoundingClientRect();_e=[N.left+B[0],N.top+B[1],B[2]]}function le(L,B=1,N=!1){let ee=i==="inspect"&&f[0]?.id===L.id,ae=ee&&L.isFoil&&!f[0]?.isFoil&&B===0;if(W(),T=_e,_e=null,T){let ce=n.getBoundingClientRect();T[0]-=ce.left,T[1]-=ce.top}i="inspect",H=N,f=[L],P=[B],s=0,u=[e.sheet("inspect-front",L,e.detailWidth),e.sheet("back",L,Math.min(e.detailWidth,2048))],ee?ae&&(l=o=0,a=c=Math.round(a/Dn)*Dn):a=c=0}function Ge(L,B=0,N=[],ee=!1){let ae=i==="reveal"&&f.length===L.length&&f.every((ce,ue)=>ce.id===L[ue]?.id);W(),i="reveal",f=L,ae||(s=0,A=[]),d=B,oe=ee,ee&&O.open(Math.max(0,B-1),0),P=N.slice(),u=[...L.map(ce=>e.sheet(ce.isFoil||ce.didLimitBreak?"inspect-front":"front",ce.didLimitBreak?{...ce,revealInk:!0}:ce,e.tableWidth)),...L.map(ce=>e.sheet("back",ce,e.tableWidth))]}function Me(L,B={}){if(W(),i="arena",s=0,f=L,v=new Set,g=null,M=mo(L,B),xe=B.compact?{pair:["player","enemy"].map(N=>L.find(ee=>ee.side===N)?.key)}:null,E.clear(),!B.preview)for(let N of vh(L,B.mode))_(N);x=Or(M.find(N=>N.f.side==="player"),M.find(N=>N.f.side==="enemy")),u=M.map(({f:N})=>e.sheet(N.mystery?"hidden":"front",N,e.tableWidth))}function w(L){g={event:L,start:s};let B=M.find(({f:ee})=>ee.key===L.actor),N=M.find(({f:ee})=>ee.key===L.target);xe&&(!xe.pair.includes(L.actor)||!xe.pair.includes(L.target))&&(xe.pair=[L.actor,L.target],xe.seats=null),_(B?.f),_(N?.f),x=Or(B,N),L.dead&&v.add(L.target)}function _(L){L?.isFoil&&!L.mystery&&!E.has(L.key)&&E.set(L.key,s)}function D(L,B,N,ee,ae=null){let ce=n.width/L,ue=L,J=B;t.setTransform(ce,0,0,ce,0,0),t.imageSmoothingQuality="high",t.clearRect(0,0,ue,J),s+=N,r=ee?0:s;let Ce=ee?1:1-Math.exp(-N*12);if(G+=((ee?0:ne)-G)*Ce,V+=((ee?0:Z)-V)*Ce,h=[],i==="binder"){let me=gh(f.length),Ae=Math.min(ue/me.width,J/me.height);He(ue/2,J/2+1.78*Ae,5.5*Ae,.42*Ae),tt(ue/2-.64*Ae,J/2+.07*Ae,Ae,m&&!ee?Math.max(0,1-Math.abs(s-.25)/.12):0);let ye=(Ie,De,Je,F,fe)=>{let j=Vf(De,Je.length),de=ee||!m?1:Rt(et((s-.22-De*.044)/.36,0,1)),Re=fe?Rt(et(s/.25,0,1)):0,Se=fe?1:de,$e=j.scale*(b===De&&!fe?1.075:1)*(.12+Se*.88)*(1-Re);if($e<.01||Se===0)return;let it=ue/2+(j.x*Se-.45*(1-Se)-Re*3.3)*Ae,pt=J/2-(j.y*Se+Re*1.8)*Ae,nt=$e*Ae*1.55,Pt=$e*Ae*2.17;pe(F,it,pt,nt,Pt,-j.roll,Ie),fe||(h[De]=[it,pt,nt,Pt])};!ee&&s<.25?R.forEach((Ie,De)=>{S[De]&&ye(Ie,De,R,S[De],!0)}):S.length&&(S.forEach(Ie=>Ie.dispose()),S=[],R=[]),f.forEach((Ie,De)=>ye(Ie,De,f,u[De],!1))}else if(i==="carousel"){O.update(N,ee);let me=Math.min(ue/vn.width,J/vn.height);U=f.map((Ae,ye)=>({index:ye,...O.slot(ye)})).sort((Ae,ye)=>Ae.z-ye.z);for(let Ae of U){let{index:ye,scale:Ie}=Ae,De=ue/2+Ae.x*me,Je=J/2-Ae.y*me,F=1.55*Ie*me*Math.cos(Ae.yaw+G),fe=2.17*Ie*me*Math.cos(V);De+F/2<0||De-F/2>ue||(pe(u[ye],De,Je,F,fe,-Ae.roll+G*.1,f[ye],null,1,Ae.yaw+G,V),h[ye]=[De,Je,F,fe])}}else if(i==="shop"){let me=Math.min(ue/9.26,J/4.7);u.forEach((Ae,ye)=>{let Ie=vo(ye,d-1),De=ue/2+Ie.x*me,Je=J/2-Ie.y*me;He(De,Je+1.48*me,2.14*me,.31*me),t.fillStyle=f[ye].id===d?"#ccff00":"#edf1f5",t.fillRect(De-.62*me,Je+1.46*me,me,.23*me),t.fillStyle="#101319",t.textAlign="center",t.font="900 "+Math.max(7,.145*me)+"px Consolas",t.fillText("0"+f[ye].id+" / "+f[ye].price,De-.12*me,Je+1.63*me);let F=(ye+1===d?2.84:2.55)*me;pe(Ae,De,Je,F*2/3,F,.085),h[ye]=[De,Je,F*2/3,F]})}else if(i==="inspect"){a+=(c-a)*(ee?1:1-Math.exp(-N*13));let me=a+G+ge(te.get(0)),Ae=l+V,ye=(H?Math.min(ue/vn.width,J/vn.height)*2.17:Math.min(J*.87,ue*1.25))*Math.cos(V),Ie=ye*(1024/1434),De=Math.cos(me);t.save();let Je=T&&!ee?Rt(et(s/.32,0,1)):1;if(t.translate(T?T[0]+(ue*.5-T[0])*Je:ue*.5,T?T[1]+(J*.5-T[1])*Je:J*.5),T){let de=T[2]/Ie+(1-T[2]/Ie)*Je;t.scale(de,de)}let F=P[0]??1,fe=!ee&&F>0&&F<.32?Math.sin(F*59)*(.32-F)*.075:0;t.rotate(l*.035+G*.1+fe),h[0]=[ue/2,J/2,Ie,ye];let j=Math.max(3,Ie*Math.abs(De));if(De>.01&&u[0].drawPaper)t.save(),t.translate(-j/2,-ye/2),t.scale(j/640,ye/896),u[0].drawPaper(t,Math.sin(me),Ae,r,F,te.get(0)),t.restore();else{let de=u[De>=0?0:1];pe(de,0,0,j,ye)}De<-.01&&(xf(t,j,ye,f[0].mystery?0:xt(f[0]),Math.sin(me),Ae*.4,r,f[0].isFoil?F:0),!f[0].mystery&&f[0].isFoil&&ie(j,ye,xt(f[0]),F,!1)),t.restore()}else if(i==="pack"){if(ae===1)return;let me=Math.min(J*.77,ue*(u.length>1?.79:.97)),Ae=me*2/3,ye=ae===null?0:Rt(et(ae/.88,0,1)),Ie=ae===null?0:Rt(et((ae-.3)/.7,0,1));for(let De=u.length-1;De>=0;De--){let Je=De===0?0:De===1?-1:1,F=ue/2+Je*Ae*.32,fe=J*.5-Math.abs(Je)*me*.025,j=Je*.21-.04+o*.07;if(De!==0||ae===null)pe(u[De],F,fe+Ie*me*1.25,Ae,me,j+Ie*.27);else{let Re=o<0?-1:1,Se=u[De].canvas;he(Se,F,fe+Ie*me*1.25,Ae,me,j+Ie*.27,.106,1),he(Se,F+Re*ye*Ae*.87,fe-ye*me*.38,Ae,me,j+Re*ye*.83,0,.106,!0)}}}else if(i==="reveal"){let me=ue/J<1.1,Ae=me?3:5,ye=Math.min(ue/vn.width,J/vn.height),Ie=Math.min(ue/(Ae+.6),J/(me?3.6:1.98)),De=Ie*1.5,Je=ee?1:Rt(et(s/.56,0,1));oe&&O.update(N,ee),U=f.map((F,fe)=>({index:fe,...oe?O.slot(fe):{}})),oe&&U.sort((F,fe)=>F.z-fe.z);for(let F of U){let fe=F.index,j=f[fe],de=me&&fe>2?1:0,Re=de?f.length-3:Math.min(Ae,f.length),Se=oe?ye*1.55*F.scale:Ie,$e=oe?ye*2.17*F.scale:De,it=oe?0:(fe%Ae-(Re-1)/2)*Ie*1.1,pt=ue/2+(oe?F.x*ye:it*Je),nt=J/2+(oe?-F.y*ye:me?(de-.5)*De*1.1:0);if(pt+Se/2<0||pt-Se/2>ue)continue;let Pt=s-(A[fe]??-1),un=ee||Pt>=.3?1:Rt(et(Pt/.3,0,1)),as=fe<d||q.has(fe),ki=as&&un>=.5,kn=as?Math.max(2,Se*Math.abs(Math.cos(un*Math.PI))*Math.cos(ge(te.get(fe)))):Se,On=P[fe]??1,os=!ee&&On>0&&On<.32?Math.sin(On*59)*(.32-On)*.072:0,yn=te.get(fe),mi=(yn?.pillar?.lift??0)*$e/2.17;yn?.pillar&&eM(t,pt,nt+$e*.55,Se,yn.t,yn.pillar,j.isMaxBreakNow,yn.compact),pe(u[ki?fe:fe+f.length],pt,nt-mi,kn,$e,(oe?-F.roll:me?0:(fe-2)*.032)+os,ki?j:null,ki?null:j,On,ge(yn),0,yn);let qs={x:ue/2+it,bottom:oe?J/2+ye*1.085:nt+De/2,width:oe?ye*1.55:Ie};h[fe]=[pt,nt-mi,Se,$e,qs]}}else if(i==="arena"){let me=ue/J<.86;xe&&(!xe.seats||xe.portrait!==me)&&(xe.portrait=me,xe.seats=yh(M,xe.pair,me));let Ae=xe?.seats||M,ye=xe?xh(Ae.length,me):{width:9.3,height:5.32},Ie=Math.min(ue/ye.width,J/ye.height),De=g?et((s-g.start)/.52,0,1):1;xe||Xe(ue,J);let Je=Ae.find(F=>F.f.key===g?.event.target);for(let[F,fe]of Ae.entries()){let{f:j}=fe,de=j.key===g?.event.actor?Math.sin(De*Math.PI):0,Re=ue*.5+Ie*(fe.x+((Je?.x??fe.x)-fe.x)*de*.56),Se=J*.5-Ie*(fe.y+(xe?((Je?.y??fe.y)-fe.y)*de*.56:0)),$e=Ie*fe.scale*1.55,it=Ie*fe.scale*2.17;t.save(),v.has(j.key)&&(t.globalAlpha=.22),pe(u[F],Re,Se,$e,it,-fe.roll,j);let pt=s-(E.get(j.key)??-1);if(!ee&&pt<.46&&(t.save(),t.translate(Re,Se),t.rotate(-fe.roll),t.translate(-$e/2,-it/2),t.beginPath(),t.rect(0,0,$e,it),t.clip(),t.globalAlpha*=.43,ja(t,$e,it,pt/.46),t.restore()),j.mystery&&j.side==="enemy"&&M.find(nt=>nt.f.side==="enemy")===fe){let nt=Se+it*.51,Pt=Math.max(14,Ie*.25);t.fillStyle="#caff00",t.fillRect(Re-$e*.49,nt,$e*.98,Pt),t.fillStyle="#101317",t.textAlign="center",t.textBaseline="middle",t.font="900 "+Math.max(9,Ie*.15)+"px Arial,sans-serif",t.fillText("CHALLENGER",Re,nt+Pt/2,$e*.91)}t.restore()}if(!xe){let F=J/2,fe=x.top;t.textAlign="center",t.fillStyle="#101317",t.fillRect(ue/2-Ie*.8,F-Ie*.38,Ie*1.6,Ie*.7),t.fillStyle=x.active?"#caff00":"#edf1f5",t.font="italic 900 "+Ie*(fe==="VS"?.55:.28)+"px Arial,sans-serif",t.fillText(fe,ue/2,F+.02*Ie,Ie*1.5),t.fillStyle="#caff00",t.font="700 "+Math.max(9,Ie*.15)+"px Arial,sans-serif",t.fillText(x.bottom,ue/2,F+Ie*.22,Ie*1.5)}if(g&&De<.8&&!ee){let F=Je;F&&(t.save(),t.strokeStyle=g.event.type==="dodge"?"#00edff":"#caff00",t.globalAlpha=1-De,t.lineWidth=Ie*.052,t.beginPath(),t.arc(ue*.5+F.x*Ie,J*.5-F.y*Ie,Ie*(.25+De*1.15),0,Dn),t.stroke(),t.restore())}}}return{clear(){W(),i="",f=[],t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height)},showBinder:je,showCarousel:qe,selectCarousel:L=>O.select(L),dragCarousel:L=>O.drag(L),setTilt(L,B){ne=L,Z=B},captureInspectionOrigin:Te,showInspect:le,showPack:I,showShop:Le,revealPack:Ge,showArena:Me,attack:w,draw:D,reveal(L){for(let B=d;B<L;B++)q.has(B)||(A[B]=s);d=L,oe&&O.select(Math.max(0,L-1))},turnSlot(L,B){A[L]=B?s-.31:s,q.add(L),oe&&O.select(L)},location(L){let B=h[L];if(!B)return null;let[N,ee,ae,ce,ue]=B;return{x:N,y:ee,width:ae,statAnchor:ue??{x:N,bottom:ee+ce/2,width:ae}}},revealFrame(L,B){P[L]=B?.sweep??1,B?te.set(L,B):te.delete(L)},setFoilSweep(L,B){P[L]=B},flip(){c=Math.round(c/Math.PI)*Math.PI+Math.PI},drag(L,B){c+=L*.014,l=et(l+B*.012,-1,1),o=et(o+L*.01,-1,1)},pick(L,B){let N=ae=>ae&&Math.abs(L-ae[0])<ae[2]/2&&Math.abs(B-ae[1])<ae[3]/2;if(i==="carousel"||i==="reveal"&&oe){for(let ae=U.length-1;ae>=0;ae--){let{index:ce}=U[ae];if(N(h[ce]))return ce}return-1}let ee=h.findIndex(N);return ee<0&&i==="binder"&&N(y)?-2:ee},hover(L,B){return b=this.pick(L,B),b},dispose:W,resize(L,B,N){n.width=Math.max(1,L*N),n.height=Math.max(1,B*N)}}}var Nn=(n,e,t)=>Math.max(0,Math.min(1,(n-e)/(t-e))),Bi=n=>n*n*(3-2*n),zr=-1.19;function z0(n,e){let t=Bi(Nn(n,.02,.29)),i=Nn(n,.285,.54),s=e?Nn(n,.62,.815):0,r=Bi(Nn(n,.8,.95)),a=Bi(Nn(n,.285,.38))*(1-r),o=i*i*(2.35-1.35*i),l=Math.sin(s*Math.PI);return{charge:t,head:o,second:s,aftershock:l,release:r,strength:a,pilot:Bi(Nn(n,.22,.38)),tail:.96*r*r,spread:.57+.43*Bi(Nn(n,.32,.54))+.23*l,exposure:Bi(Nn(n,.035,.25))*(1-r),lift:-.065*t*(1-Bi(Nn(n,.285,.37)))+(.34*Bi(Nn(n,.3,.49))+.11*l)*(1-Bi(Nn(n,.69,.95)))}}var tM=`varying vec2 inkUV;
void main(){inkUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,nM=`
uniform float head, spread, clock;
varying vec2 inkUV;
void main(){
  inkUV=uv;
  vec3 p=position;
  float h=uv.y;
  float endCap=mix(.07,1.,smoothstep(0.,.15,1.-h));
  float flute=1.+.045*sin(uv.x*37.7-h*8.+clock*13.);
  float waist=.90+.13*exp(-h*9.)+.09*h;
  p.xz*=endCap*spread*flute*waist;
  p.y=(p.y+.5)*head;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,iM=`
uniform float head, tail, clock, strength, second, overdrive;
varying vec2 inkUV;
void main(){
  float y=inkUV.y*head, angle=6.2831853*inkUV.x;
  float front=head-y;
  float side=abs(sin(angle)), middle=1.-side;
  float crest=exp(-front*38.);
  float twist=.5+.5*cos(2.*angle-10.*y+clock*18.);
  float braid=pow(twist,13.);
  float grooves=pow(.5+.5*cos(angle*15.+.6*sin(y*14.-clock*26.)),8.);
  float rising=pow(.5+.5*cos(y*24.-clock*44.+angle*2.),5.);
  float secondFront=exp(-abs(y-second)*18.)*overdrive;
  float core=pow(middle,2.);
  float a=(.16+.53*core+.29*braid+.28*grooves*(.22+.78*rising)+.48*crest+.32*secondFront)
    *smoothstep(tail-.045,tail+.045,y)*strength;
  vec3 amber=vec3(1.0,.48,.045);
  vec3 chartreuse=vec3(.72,1.0,.055);
  vec3 dye=mix(amber,chartreuse,smoothstep(.58,.98,side)*(.53+.32*braid));
  vec3 col=mix(dye,vec3(1.,.96,.73),clamp(core+.58*braid+.8*crest+secondFront,0.,1.));
  gl_FragColor=vec4(col*(.89+.37*braid+.62*crest),clamp(a,0.,.96));
}`,sM=`
uniform float clock, pilot, head, tail, exposure, strength, second, overdrive;
varying vec2 inkUV;
void main(){
  float x=(inkUV.x-.5)*2., h=inkUV.y;
  float halo=1.-smoothstep(.22,1.,abs(x));
  float sky=halo*smoothstep(0.,.12,h)*exposure;
  sky*=mix(.48,1.,strength)*exp(-max(h-head,0.)*2.3);
  // The outriders have different speeds and lengths; their bright tips all travel upward.
  float lane=floor(inkUV.x*56.);
  float seed=fract(sin(lane*41.73)*437.12);
  float tick=fract(h*(2.7+seed*1.6)-clock*(1.25+seed*2.3)+seed*7.);
  float hair=1.-smoothstep(.018,.095,abs(fract(inkUV.x*56.)-.5));
  float trail=hair*pow(tick,8.)*smoothstep(.20,.39,abs(x))*halo*2.1;
  float reach=(1.-smoothstep(head,head+.065,h))*smoothstep(tail-.06,tail+.06,h);
  float pin=exp(-abs(x)*175.)*(1.-smoothstep(pilot-.025,pilot,h))*exposure;
  // At maximum level a second pair of jets peels out from the common foot.
  float jetAxis=.20+.42*pow(h,.73);
  float jet=exp(-abs(abs(x)-jetAxis)*140.)*(1.-smoothstep(second,second+.055,h));
  float light=clamp(trail*reach*strength+pin*(1.-.70*strength)+jet*overdrive,0.,1.);
  float smoke=.82*sky;
  vec3 dark=mix(vec3(.025,.035,.054),vec3(.17,.115,.038),halo*.55);
  float alpha=smoke+light*(1.-smoke);
  vec3 col=mix(dark*smoke,vec3(1.,.86,.38),light);
  gl_FragColor=vec4(col/max(alpha,.001),alpha);
}`,rM=`
uniform float clock, charge, strength, overdrive, release;
varying vec2 inkUV;
void main(){
  vec2 p=inkUV*2.-1.;
  float r=length(p), a=atan(p.y,p.x);
  float hot=exp(-r*r*12.);
  float trace=exp(-abs(r-.54)*130.)+.75*exp(-abs(r-.61)*160.);
  float teeth=pow(.5+.5*cos(40.*a-clock*6.),8.)*smoothstep(.63,.66,r)*(1.-smoothstep(.70,.73,r));
  float shock=clamp((clock-.29)/.32,0.,1.);
  float wave=exp(-abs(r-mix(.24,.98,shock))*72.)*(1.-shock)*step(.29,clock);
  float ignite=charge*(1.-release);
  float alpha=clamp((.66*trace+teeth+hot*.83)*ignite+wave*strength*2.,0.,1.);
  vec3 col=mix(vec3(.96,.61,.12),vec3(1.,.99,.77),hot+min(wave,.65));
  col=mix(col,vec3(.75,1.,.09),teeth*.58);
  gl_FragColor=vec4(col*(1.+strength*.28+overdrive*.30),alpha);
}`;function V0(n,e){let t=Object.fromEntries(["clock","charge","head","tail","pilot","second","exposure","strength","spread","release","overdrive"].map(h=>[h,{value:0}]));function i(h,u=tM){return new ht({vertexShader:u,fragmentShader:h,uniforms:t,transparent:!0,depthWrite:!1})}let s=n(new Ut(1,1),i(sM)),r=n(new Ai(1,1,1,40,22,!0),i(iM,nM)),a=n(new Ut(1,1),i(rM));a.position.set(0,zr,.12);let o=Array.from({length:e?3:2},(h,u)=>{let f=n(new Ia(1,.024,6,72),new At({color:u===1?13434712:16770967,transparent:!0,depthWrite:!1}));return f.rotation.x=1.32,f});function l(h,u,f,d){t.clock.value=h;for(let p of["charge","head","tail","pilot","second","exposure","strength","spread","release"])t[p].value=u[p];t.overdrive.value=u.aftershock;let g=(e?1.13:1)*(d?.85:1);r.position.set(0,zr,-.61),r.scale.set(g,f,.38),r.visible=u.head>.001&&u.strength>.001;let v=.68;s.position.set(0,zr+(f-v)/2,-.99),s.scale.set(g*(d?3.35:5.7),f+v,1),s.visible=u.exposure>.001;let m=g*(2.85*u.charge+.52*u.strength+.28*u.aftershock);a.scale.set(m,m*.235,1),o.forEach((p,b)=>{let M=[.285,.423,.62][b],x=Nn(h,M,M+(b===2?.2:.3));if(p.visible=x>0&&x<1,!p.visible)return;let T=g*(.46+.75*Math.sin(x*1.9));p.position.set(0,zr+f*x*x,-.45),p.scale.set(T,T*.73,T),p.material.opacity=Math.min(1,x*8,(1-x)*5)*.86})}function c(){for(let h of[s,r,a,...o])h.visible=!1}return{draw:l,hide:c}}var H0=`varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,aM=`varying vec2 vUv;uniform sampler2D plate;uniform float opacity;
void main(){vec4 ink=texture2D(plate,vUv);
  float rim=step(.48,max(abs(vUv.x-.5),abs(vUv.y-.5)));
  float luma=dot(ink.rgb,vec3(.21,.72,.07));
  gl_FragColor=vec4(mix(vec3(.30,.16,.019),vec3(1.,.91,.59),max(luma,rim)),opacity*(.35+.65*max(ink.a,rim)));
}`,xo=n=>Math.min(1,Math.max(0,n)),G0=[16730298,3600383,16767849,11497983,16514303],oM=[16767065,16777215,13434624],ei=new It;function W0(n,e,t){let i=new _t,s=[];function r(p,b,M){let x=M?new ys(p,b,M):new Et(p,b);return x.frustumCulled=!1,i.add(x),s.push(()=>{M&&x.dispose(),p.dispose(),b.dispose()}),x}let a=e==="foil",o=a?32:t?48:26,l=a?G0:oM,c=r(a?new Ea(1):new ga(1,2,3),new an({metalness:a?.78:.24,roughness:.21,emissive:a?4469317:6837777,transparent:!0,depthWrite:!1}),o);for(let p=0;p<o;p++)c.setColorAt(p,new Ze(l[p%l.length]).multiplyScalar(1.45));let h=r(new Ca(.955,1,a?44:4),new At({color:a?16568575:16767570,transparent:!0,depthWrite:!1,side:Gt})),u,f,d;if(a){let p=new yr([new k(-.5,-.46,0),new k(-.22,-.08,.14),new k(.24,.14,.03),new k(.59,.53,-.04)]);d=r(new La(p,14,.014,3,!1),new At({transparent:!0,depthWrite:!1}),6);for(let b=0;b<6;b++)d.setColorAt(b,new Ze(G0[b%5]).multiplyScalar(1.8))}else{u=V0(r,t);let p=n.userData.surface;f=r(new Ut(1.55,2.17),new ht({vertexShader:H0,fragmentShader:aM,uniforms:{plate:p.face||p.subject,opacity:{value:0}},transparent:!0,depthWrite:!1}))}let g=t&&!a?r(new Ut(3.65,3.65),new ht({vertexShader:H0,uniforms:{burst:{value:0}},transparent:!0,depthWrite:!1,fragmentShader:`varying vec2 vUv;uniform float burst;
    void main(){
      vec2 p=vUv-.5;float a=atan(p.y,p.x),r=length(p);
      float outer=exp(-abs(r-.27-.20*burst)*35.)*pow(abs(cos(8.*a)),24.);
      float inner=exp(-abs(r-.20-.16*burst)*42.)*pow(abs(sin(6.*a)),24.);
      gl_FragColor=vec4(mix(vec3(1.,.77,.17),vec3(.84,1.,.39),inner)*1.45,
        (outer+inner)*sin(3.14159*burst));
    }`})):null;g&&(g.position.z=.25);function v(p,b,M,x){g&&(g.material.uniforms.burst.value=xo((p-.57)/.38));let T=xo(a?(p-.18)/.81:(p-.31)/.64);c.visible=T>0&&T<1,c.material.opacity=Math.min(1,T*12,(1-T)*5);for(let A=0;c.visible&&A<o;A++){let E=A*2.39996,y=A*37%101/101,S=A%2?1:-1;if(a)ei.position.set(Math.cos(E)*(.43+T*(.62+y))+.48*T,Math.sin(E)*(.64+T*(.45+y))+.61*T,.14+T*(.24+.64*y));else{let U=(y+T*(1.46+.57*y))%1,O=(x?.8:1)*(.74+.38*y+.13*U);ei.position.set(S*O+.045*Math.sin(E+T*10),zr+U*M*b.head,-.16+.2*Math.cos(E))}let R=.035+y*.054;ei.scale.set(R*(a?1:.52),R*(a?1.7:2.3+3.2*y),R*.58),ei.rotation.set(a?E+T*4:0,E+T*6,a?E+T*2:0),ei.updateMatrix(),c.setMatrixAt(A,ei.matrix)}c.instanceMatrix.needsUpdate=c.visible;let P=xo((p-(a?.54:.28))/(a?.34:.36));if(h.visible=P>0&&P<1,h.position.set(a?.53:0,a?.62:0,.19),h.scale.setScalar((a?.47:1.55)*Math.sqrt(P)+.04),h.material.opacity=(1-P)*.92,a){d.visible=c.visible,d.material.opacity=.82*Math.sin(T*Math.PI);for(let A=0;A<6;A++){let E=A*1.047;ei.position.set(Math.cos(E)*(.6+T*.56),Math.sin(E)*(.86+T*.63),.22),ei.rotation.set(0,E*.5,-.27+E*.16),ei.scale.setScalar(.18+.83*T),ei.updateMatrix(),d.setMatrixAt(A,ei.matrix)}d.instanceMatrix.needsUpdate=!0}else{u.draw(p,b,M,x);let A=xo((p-.04)/.15),E=xo((p-.19)/.13),y=A*(1-E*E);f.visible=y>.001,f.position.set(.69*y,.47*y,.19),f.rotation.z=-.14*y,f.material.uniforms.opacity.value=.8*y}}function m(p){h.visible=!1,f&&(f.visible=!1),u?.hide(),g&&(g.visible=!1),c.material.opacity=Math.min(c.material.opacity,p),d&&(d.material.opacity=Math.min(d.material.opacity,p))}return{root:i,draw:v,fade:m,dispose(){i.removeFromParent();for(let p of s)p();i.clear()}}}var lM=n=>Math.max(0,Math.min(1,n)),bh=(n,e,t)=>lM((n-e)/(t-e)),cM=n=>n*n*(3-2*n),Wf=.72,Vr=n=>!!(n.didLimitBreak&&(n.drawnIsFoil||n.didFoilUpgrade)),wh=n=>n.isNew??n.gain==="new";function hM(n){let e=[];return wh(n)&&e.push(["new",.82]),Vr(n)&&e.push(["double",Wf]),n.didLimitBreak?e.push(["ascend",.95]):n.overflowDust>0&&e.push(["dust",.67]),(n.drawnIsFoil||n.didFoilUpgrade)&&((n.didLimitBreak||n.overflowDust>0)&&e.push(["pause",.22]),e.push(["foil",n.didLimitBreak?1.28:1.65])),e}function X0(n,e,t){let i=n.card,s=i.statStages,r=i.isFoil&&!i.didFoilUpgrade&&!i.isNew,a=e==="foil",o=e==="ascend",l=a?bh(t,.18,.72)**1.75:Number(r&&!n.hasFoil),c=cM(a?bh(t,.54,1.2):o?bh(t,.3,.74):e==="double"?0:1),h=a?s.afterBreakAtk:s.beforeAtk,u=a?s.afterBreakHp:s.beforeHp,f=a?s.finalAtk:s.afterBreakAtk,d=a?s.finalHp:s.afterBreakHp,g=h+(f-h)*c,v=u+(d-u)*c,m=e==="double"||o&&t<.5?i.prevBreakLevel:i.newBreakLevel;return{phase:e,t,sweep:l,level:m,pillar:o?z0(t,i.isMaxBreakNow):null,showFoil:a?t>=.57:!!l,atk:Math.round(g),hp:Math.round(v),statRoll:(a||o)&&(f>h||d>u)?{atk:g,hp:v,progress:c}:null,ascend:o?bh(t,.3,.94):0,compact:n.compact}}var Sh=class{constructor({flip:e,frame:t,phase:i,settle:s,done:r}){Object.assign(this,{flip:e,frame:t,phase:i,settle:s,done:r}),this.tracks=[]}get active(){return this.tracks.length>0}play(e,{compact:t=!1,manual:i=!1,reduced:s=!1}={}){this.finish();let r=0;this.tracks=e.map(({card:l,index:c})=>{let h=hM(l),u=h.every(([f])=>f==="new");return{card:l,index:c,sequence:h,compact:t,manual:i,ordinaryFlip:u,hasFoil:h.some(([f])=>f==="foil"),flipAt:t&&u?r++*.055:0,flipped:!1,current:null}});for(let l of this.tracks)t&&!l.ordinaryFlip&&r&&(l.flipAt=(r-1)*.055+.3),l.rate=t?.6:1,l.start=l.flipAt+(i||wh(l.card)||Vr(l.card)?0:l.card.foilRevealMode==="reversal"&&!l.card.didLimitBreak?.32:.14)*l.rate;if(s){this.finish();return}let a=performance.now(),o=l=>{for(let c of this.tracks)this.advance(c,(l-a)/1e3);this.tracks.every(c=>c.finished)?this.finish(!1):this.raf=requestAnimationFrame(o)};o(a)}advance(e,t){if(e.finished||t<e.flipAt)return;if(e.flipped||(e.flipped=!0,this.flip(e)),!e.sequence.length){e.finished=!0;return}let i=(t-e.start)/e.rate;if(i<0){this.frame(e,{...X0(e,"waiting",0),atk:e.card.statStages.beforeAtk,hp:e.card.statStages.beforeHp,level:e.card.prevBreakLevel});return}for(let[s,r]of e.sequence){let a=s==="pause"?r/e.rate:r;if(i<a){let o=s==="foil"?i*1.65/r:i;e.current!==s&&(e.current=s,this.phase(e,s,e.rate*(s==="foil"?r/1.65:1))),this.frame(e,X0(e,s,o));return}i-=a}this.settle(e),e.finished=!0}finish(e=!0){if(!this.active)return!1;cancelAnimationFrame(this.raf);for(let t of this.tracks)e&&this.flip(t,!0),t.finished||this.settle(t,e);return this.tracks=[],this.done(),!0}};var yo=n=>Math.min(1,Math.max(0,n)),Th=n=>1-(1-yo(n))**3,Ah=["#fff6ab","#ffcd43","#b56d17","#fffbea"],Eh=["#fff1ff","#70edff","#9957ec","#ff83cc"];function Bn(n,e,t){n.beginPath(),n.moveTo(t[0],t[1]);for(let i=2;i<t.length;i+=2)n.lineTo(t[i],t[i+1]);n.closePath(),n.fillStyle=e,n.fill()}function q0(n,e){let t=n.createLinearGradient(0,-.72,.56,.69);t.addColorStop(0,e[3]),t.addColorStop(.26,e[1]),t.addColorStop(.5,e[2]),t.addColorStop(.83,e[0]),t.addColorStop(1,e[2]),Bn(n,t,[0,-1,.83,-.12,0,1]);let i=n.createLinearGradient(0,-1,.83,-.12);i.addColorStop(0,e[2]),i.addColorStop(.54,e[0]),i.addColorStop(1,e[1]),Bn(n,i,[0,-1,.83,-.12,.24,.05]),Bn(n,e[3],[0,-1,.24,.05,0,-.12]),Bn(n,e[0],[0,-.12,.24,.05,0,1]),Bn(n,e[1],[.24,.05,.83,-.12,.44,.23]),Bn(n,e[3],[.24,.05,.83,-.12,.31,.065]),Bn(n,e[2],[0,1,.24,.05,.13,.53])}function Y0(n,e,t,i,s){n.save(),n.globalAlpha=i;for(let r=0;r<s;r++){n.save(),n.rotate(r*2.39996);let a=e*(.32+t*(.78+r%5*.14)),o=e*(.12+r%4*.1),l=e*(r%3===0?.024:.008);Bn(n,(r%2?Ah:Eh)[r%4],[a,0,a+o,-l,a+o*1.24,0]),n.restore()}n.restore()}function Xf(n,e,t){let i=e.compact,s=document.createElement("div");s.className="double-reveal "+(t?"double-intro":"double-wings")+(i?" batch":"");let r=document.createElement("canvas");s.append(r);let a;if(t){a=document.createElement("div"),a.className="double-title";let v=document.createElement("b"),m=document.createElement("i"),p=document.createElement("b");v.textContent="\u95EA\u5361",m.textContent="\xD7",p.textContent=e.card.isMaxBreakNow?"\u6EE1\u7834":"\u7A81\u7834",a.append(v,m,p),s.append(a)}n.append(s);let o=t&&!i,l=n.getBoundingClientRect(),c=o?l.width/Math.max(1,l.height):i?5/7:1,h=o?Math.min(1500,Math.ceil(l.width*Math.min(devicePixelRatio,2))):i?320:720;r.width=Math.max(1,h),r.height=Math.max(1,Math.min(1800,Math.round(h/c)));let u=r.getContext("2d"),f=r.width,d=r.height;function g(v,m){if(!o){if(!m)return;s.style.left=m.x+"px",s.style.top=m.y+"px",s.style.width=(i?m.width:Math.min(m.width*2.25,l.width*1.2))+"px"}let p=yo(t?v/Wf:(v-.42)/.85);if(s.style.opacity=String(t?1-Th((p-.87)/.14):Math.sin(p*Math.PI)),!t&&(p===0||p===1))return;u.clearRect(0,0,f,d),u.save(),u.translate(f*.5,d*(t?.44:.5));let b=Math.min(f,d)*(t?.29:.41);if(t){let M=yo((p-.27)/.67);u.rotate(-.095);let x=d*(i?.43:.31);Bn(u,"#0a0913f2",[-f,-x,f,-x*.73,f,x,-f,x*.82]),Bn(u,Ah[1],[-f,-x,f,-x*.73,f,-x*.73+2,-f,-x+6]),Bn(u,Eh[1],[-f,x*.82,f,x,f,x-5,-f,x*.82-2]);let T=Th(p/.31),P=b*(1-T)*1.04;Y0(u,b,Th(M),.78*(1-M),i?12:34),u.save(),u.rotate(-.39+p*.33),u.lineWidth=b*.012;for(let A of[-1,1]){let E=A*Math.PI*.5+p*1.18;u.strokeStyle=A<0?"#ffdb7e":"#a7daff",u.beginPath(),u.ellipse(0,0,b*(1.3+.23*M),b*.45,0,E,E+2.55),u.stroke()}u.restore();for(let A of[-1,1])u.save(),u.translate(A*P,-A*P*.23),u.scale(A*b*(.75+.1*Math.sin(M*Math.PI)),b),q0(u,A<0?Ah:Eh),u.restore();M>0&&M<.78&&(u.save(),u.scale(f*.49,b),u.globalAlpha=1-M/.78,Bn(u,"#fff7db",[-1,0,-.035,-.023,0,-.38,.024,-.018,1,0,.026,.018,0,.35,-.03,.016]),u.restore()),a.style.setProperty("--hit",String(Math.sin(Math.PI*yo((p-.27)/.36))))}else{let M=Th(p);Y0(u,b,M,1-p,i?12:28);for(let x of[-1,1]){u.save(),u.scale(x,1),u.translate(b*(.32+.38*M),b*.05);for(let T=0;T<3;T++)u.save(),u.rotate(.34+M*.44+T*.26),u.translate(b*(.08+T*.085)*M,-b*(.04+T*.085)*M),u.scale(b*(.29-T*.049),b*(.87-T*.16)),q0(u,x<0?Ah:Eh),u.restore();u.restore()}}u.restore()}return{paint:g,remove:()=>s.remove()}}var xn=n=>Math.min(1,Math.max(0,n)),yt=(n,e)=>{let t=document.createElement("div");return t.className=n,e&&(t.textContent=e),t};function $0(n,e,t,i){let s=yt("stat-counter"),r=yt("stat-caption",e);i>t&&r.append(yt("stat-gain","+"+(i-t)));let a=yt("stat-wheels"),o=String(i).length,l=Array.from({length:o},(c,h)=>{let u=yt("stat-digit"),f=yt("stat-strip");return u.append(f),a.append(u),{place:10**(o-1-h),strip:f,current:null}});return s.append(r,a),n.append(s),c=>{for(let h of l){let{current:u,next:f,offset:d}=sh(c,h.place);h.current!==u&&(h.strip.textContent=(u||"\xA0")+`
`+f,h.current=u),h.strip.style.transform="translateY("+-d+"em)"}}}function Z0(n){let e=new Map;function t(r){let a=e.get(r);a?.root?.remove(),a?.statAnchor?.remove(),a?.doubleEffect?.remove(),e.delete(r),e.size||n.classList.remove("is-lit")}function i(r,a){if(t(r.index),a==="pause")return;if(a==="double"){e.set(r.index,{doubleEffect:Xf(n,r,!0)});return}if(a==="new"){let R=yt("new-reveal"+(r.compact?" batch":""));R.dataset.slot=r.index,R.setAttribute("aria-hidden","true");let U=yt("new-seal"),O=yt("new-impact");for(let H=0;H<10;H++){let G=yt("new-ray");G.style.setProperty("--angle",H*36+9+"deg"),O.append(G)}U.append(yt("new-word","NEW"),yt("new-caption","\u9996\u6B21\u6536\u5F55")),R.append(O,U),n.append(R),e.set(r.index,{root:R,seal:U,rays:O});return}let o=r.card,l=a==="foil",c=a==="dust",h=l&&Vr(o)?Xf(n,r,!1):null,u=yt("reveal-card-fx "+a+(r.compact?" batch":""));u.dataset.slot=r.index;let f=c?null:yt("reveal-stat-anchor "+a+(r.compact?" batch":"")),d=yt("reveal-slug"),g=yt("reveal-title",l?o.didFoilUpgrade?"\u2726 FOIL UPGRADE":"\u2726 KIRA FOIL":c?"\u6EE1\u7834\u8F6C\u5316":"LIMIT BREAK"),v=yt("reveal-subtitle",l?o.didFoilUpgrade?"\u95EA\u5361\u5347\u683C":"\u9540\u5F69\u95EA\u5361":c?"+"+o.overflowDust+" \u8679\u5F69\u95EA\u7C89":"\u754C\u9650\u7A81\u7834");d.append(g,v);let m=yt("kira-die","\u2726 \u95EA / KIRA"),p=yt("reveal-stat-jump"),b=yt("reveal-register"),M=[],x=yt("max-break-seal","\u2605 MAX LIMIT BREAK // \u6EE1\u7834\u8FBE\u6210 \xD71.25 \u2605"),T=o.statStages,P,A;if(c)o.dustMultiplier>1&&d.append(yt("dust-mult","\xD7"+o.dustMultiplier));else{p.append(yt("jump-mult",l?"\xD71.1":"\u5F53\u524D\u500D\u7387 \xD7"+(1+.05*o.newBreakLevel).toFixed(2)));let R=l?T.afterBreakAtk:T.beforeAtk,U=l?T.afterBreakHp:T.beforeHp,O=l?T.finalAtk:T.afterBreakAtk,H=l?T.finalHp:T.afterBreakHp;if(O>R||H>U){p.classList.add("has-gains");let G=yt("stat-pair");P=$0(G,"ATK",R,O),A=$0(G,"HP",U,H),p.append(G)}}if(a==="ascend"){b.append(yt("break-counter",o.prevBreakLevel+" \u2192 "+o.newBreakLevel));for(let R=1;R<=5;R++){let U=yt("break-gem");b.append(U),M.push(U)}d.append(b),u.append(x,yt("ascend-trails"))}let E=[];if(c)for(let R=0;R<8;R++){let U=yt("dust-mote");u.append(U),E.push(U)}u.append(d),l&&u.append(m),n.append(u),f&&(f.dataset.slot=r.index,f.append(p),n.append(f));let y=n.getBoundingClientRect(),S=document.querySelector('.wallet [title="\u8679\u5F69\u95EA\u7C89"]')?.getBoundingClientRect();e.set(r.index,{layerWidth:y.width,root:u,heading:d,stamp:m,stats:p,statAnchor:f,crown:x,chain:M,dustMotes:E,atkCounter:P,hpCounter:A,doubleEffect:h,dustX:S?S.x+S.width/2-y.x:y.width,dustY:S?S.y+S.height/2-y.y:0})}function s(r,a,o){let l=e.get(r.index);if(l?.doubleEffect?.paint(a.t,o),l?.seal){let{root:S,seal:R,rays:U}=l,O=o?.statAnchor;S.hidden=!O&&r.compact,O&&(S.style.left=O.x+"px",S.style.top=O.bottom-O.width*.64+"px",S.style.width=O.width+"px");let H=xn(a.t/.16),G=xn((a.t-.54)/.28),V=1+.24*(1-H)**2-.07*Math.sin(Math.PI*H)-.34*G*G;R.style.transform="translate(-50%,-50%) translateY("+-63*G+"%) rotate("+(-9+3*H)+"deg) scale("+V+")",S.style.opacity=String(1-G**3);let ne=xn((a.t-.06)/.38);U.style.transform="scale("+(.6+.63*(1-(1-ne)**3))+")",U.style.opacity=String(1-ne*ne);return}if(!l?.root||!o)return;let{root:c,heading:h,stamp:u,stats:f,crown:d,chain:g,dustMotes:v}=l,{phase:m,t:p}=a,b=m==="foil",M=m==="dust",x=o.width,T=x*1.4;c.style.left=o.x+"px",c.style.top=o.y+"px",c.style.width=x+"px",c.style.setProperty("--head-inset",Math.max(10,115+T/2-o.y)+"px");let P=xn(((b?1.65:M?.67:.95)-p)/(b?.18:.09));c.style.opacity=String(P);let A=xn((p-(b?.49:M?0:.2))/.105);if(h.style.opacity=String(A),h.style.transform="translateX(-50%) skewX(-10deg) rotate(-3deg) translateX("+(1-A)*-22+"px)",b){r.compact||(n.classList.add("is-lit"),n.style.setProperty("--spot-x",o.x+"px"),n.style.setProperty("--spot-y",o.y+"px"),n.style.setProperty("--spot-size",x*.92+"px"),n.style.setProperty("--spot-opacity",String(xn(p/.08)*xn((1.65-p)/.25))));let S=xn((p-.55)/.22);u.style.opacity=String(xn(S*5)*xn((.89-p)/.11)),u.style.transform="rotate(8deg) scale("+(1+1.2*(1-S)**3-.13*Math.sin(S*Math.PI*2))+")"}else if(M)v.forEach((S,R)=>{let U=xn((p-R*.017)/.49),O=(1-U)*Math.cos(R*2.4)*x*.51+(l.dustX-o.x)*U*U,H=(1-U)*Math.sin(R*2.4)*T*.46+(l.dustY-o.y)*U*U-T*.4*Math.sin(U*Math.PI);S.style.transform="translate("+O+"px,"+H+"px) rotate(45deg) scale("+(1-U)+")",S.style.opacity=String(Math.sin(Math.PI*U))});else{if(!r.compact){let R=o.x+x*.72+100<l.layerWidth?1:-1,U=Math.min(110,l.layerWidth/2),O=Math.max(U,Math.min(l.layerWidth-U,o.x+R*x*.67));h.style.left=x/2+O-o.x+"px"}c.style.setProperty("--rise",-T*.48*a.pillar.head+"px"),c.style.setProperty("--rise-alpha",String(Math.sin(Math.PI*xn((p-.3)/.65)))),g.forEach((R,U)=>{R.classList.toggle("lit",U<a.level);let O=xn((p-(r.card.isMaxBreakNow?.52+U*.064:.49))/.2),H=r.card.isMaxBreakNow||U===a.level-1?Math.sin(O*Math.PI):0;R.style.setProperty("--burst",String(H))});let S=r.card.isMaxBreakNow&&p>=.7;d.hidden=!S,c.classList.toggle("maxed",S)}if(M)return;let E=o.statAnchor;l.statAnchor.style.left=E.x+"px",l.statAnchor.style.width=E.width+"px",l.statAnchor.style.setProperty("--slot-bottom",E.bottom+"px"),a.statRoll&&l.atkCounter&&(l.atkCounter(a.statRoll.atk),l.hpCounter(a.statRoll.hp),f.classList.toggle("landed",a.statRoll.progress===1));let y=xn((p-(b?.37:.13))/.13);l.statAnchor.style.opacity=String(y*P)}return{mount:i,paint:s,clear:t}}function uM(n,e,t,i){let s=new Cc({canvas:n,context:t,alpha:!0,antialias:!0,powerPreference:"high-performance"});s.setClearColor(0,0),s.toneMapping=qn;let r=s.capabilities.getMaxAnisotropy();e.anisotropy=Math.min(16,r);let a=P0(e,r);e.cardBacks=a,s.shadowMap.enabled=!i,s.shadowMap.type=Tl;let o=new xs,l=new Kt(26,1,.1,60);l.position.set(0,0,14),l.lookAt(0,0,0);let c=p0(s);o.environment=c.texture,o.environmentIntensity=1.05;let h=new ws(16054527,2.12);h.position.set(-3.8,5,7),h.castShadow=!i,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-6,right:6,top:5,bottom:-5}),h.shadow.bias=-7e-4,h.shadow.normalBias=.008,o.add(h);let u=new ws(14478591,1);u.position.set(4,-1,4),o.add(u);let f=new ws(16777215,1.4);f.position.set(2.5,4,-3),o.add(f),o.add(new Na(15528954,5069156,.77));let d=new _t,g=new _t,v=new _t;o.add(d),d.add(g,v);let m=O0(v),p,b,M,x,P=!i&&s.extensions.has("EXT_color_buffer_float")?[...t.getInternalformatParameter(t.RENDERBUFFER,t.RGBA16F,t.SAMPLES)].filter(z=>z>=2&&z<=8):[];if(P.length){let z=new Ht(1,1,{type:mn});p=new Lc(s,z),x=new Dc(o,l),p.addPass(x),b=new Ir(new we(1,1),.21,.2,1.03),Object.assign(b.blendMaterial,{blending:Al,blendSrc:Mr,blendDst:Mr,blendEquation:Gn,blendSrcAlpha:El,blendDstAlpha:Mr,blendEquationAlpha:Gn}),p.addPass(b),M=new Uc,M.needsSwap=!1,p.addPass(M)}let A=1,E=1,y=1,S=1,R="",U=0,O=0,H=5,G=4,V=0,ne=0,Z=0,oe=0,xe=0,q=0,te=null,ge=null,W=null,ie=[],pe=null,he=null,Ne=null,Xe=0,He=0,tt=-1,je=9,qe=null,I=null,Le=null,_e=0,Te=0,le=[],Ge=null,Me=null,w=0,_=0,D=!1,L=[],B=0,N=new we,ee=new ka,ae=new we,ce=en(),ue=en(),J=Mh(),Ce=!1,me=null,Ae=0,ye=0,Ie=0,De=0;function Je(z){z&&(z.removeFromParent(),Br(z))}let F=new Map,fe=new Set,j=new Map;function de(){for(let z of j.keys())z.dispose();j.clear();for(let z of F.values())z.dispose();F.clear()}function Re(z){de(),fe.clear(),Br(g),m.reset(),n.style.cursor="";let $=z==="pack"||z==="shop";h.intensity=$?1.26:2.12,o.environmentIntensity=$?.82:1.05,l.position.set(0,0,14),l.zoom=1,l.lookAt(0,0,0),R=z,O=0,B=0,te=ge=W=pe=he=qe=I=null,Ne=null,ie=[],L=[],w=_=0,tt=-1,Xe=He=Z=oe=0,z!=="inspect"&&(Ge=null)}function Se(z,$){H=z,G=$,$e()}function $e(){l.aspect=A/E;let z=it()*(E/y);l.fov=2*Math.atan(z/28)*180/Math.PI,l.updateProjectionMatrix()}function it(){return Math.max(G,H*y/A)}function pt(z,$,Q,Y=0){if(A=z,y=$,E=$+2*Y,S=Q,s.setPixelRatio(S),s.setSize(A,E,!1),p){s.getDrawingBufferSize(ae);let{x:ve,y:Ee}=ae,ke=ve*Ee<=175e4?8:4,We=Math.max(Math.min(...P),...P.filter(be=>be<=ke)),Ue=p.readBuffer;Ue.samples!==We&&(Ue.dispose(),Ue.samples=We),p.setSize(ve,Ee)}R==="reveal"?os():R==="arena"&&me&&me.portrait!==A/y<.86?Hr():$e()}function nt(z,$=0){let Q=R==="binder"?Math.sign($-_e):0;if(te&&R==="binder"){qe&&Je(qe.outgoing);let ve=te.refill(z.slice(0,5));Q?qe={outgoing:ve,direction:Q,elapsed:0}:(Je(ve),qe=null)}else Re("binder"),te=B0(e,z.slice(0,5),l.position.z),g.add(te.root);_e=$,tt=-1,te.cassette.userData.index=-2,L=[...te.cards,te.cassette];let Y=gh(te.cards.length);Se(Y.width,Y.height)}function Pt(z,$,Q=0){Re("carousel"),J.open($,Q),L=z.map((Y,ve)=>{let Ee=Xs(e,Y,{printWidth:e.tableWidth,fullBack:!1});return Ee.userData.index=ve,_h(Ee),g.add(Ee),Ee}),Se(vn.width,vn.height)}function un(z=1,$=[]){Re("pack"),V=ne=0;let Q=new _t,Y=fh(e,z);for(let[ve,Ee]of $.entries()){let ke=fh(e,Ee);ke.pack.rotation.set(-.1,ve?-.26:.2,ve?-.23:.23),ke.pack.position.set(ve?.7:-.73,ve?.08:.02,-.35-ve*.055),Q.add(ke.pack)}Y.pack.rotation.set(-.02,-.09,-.065),Y.pack.position.z=.24,Q.add(Y.pack),ge={group:Q,...Y},g.add(Q),Se($.length?4.42:3.96,4.22)}function as(z,$){Re("shop"),N0(g,$,z);for(let[Q,Y]of $.entries()){let{pack:ve}=fh(e,Y.id),Ee=vo(Q,z-1);ve.position.set(Ee.x,Ee.y,Ee.z),ve.rotation.set(-.03,-.22,-.09),ve.scale.setScalar(Q+1===z?.92:.81),ve.userData.index=Q,g.add(ve),L.push(ve)}Se(9.26,4.7)}function ki(z,$){if(!ge||$)return;g.attach(ge.strip),Ne={stripPosition:ge.strip.position.clone(),stripRoll:ge.strip.rotation.z,wrapperY:ge.group.position.y};let Q=Math.max(0,...z.map(xt)),Y=pi[Q],ve=g.worldToLocal(ge.strip.localToWorld(en(0,1.34,.22)));m.beam(ve,en(ve.x+.47,ve.y+3.4,ve.z-.25),Q>=2?Y:61951,1.39,.6),m.shock(ve,Y,2.24),m.burst(ve,Y,82,1.17,1.38)}function kn(z){let $=L.find(Ee=>Ee.userData.card?.id===z);if(Le=null,!$||!["binder","carousel","reveal"].includes(R))return;let Q=n.getBoundingClientRect(),Y=$.getWorldPosition(en()).project(l),ve=$.localToWorld(en(.775,0,0)).project(l);Le={x:Q.left+(Y.x+1)*Q.width/2,y:Q.top+(1-Y.y)*Q.height/2,width:Math.abs(ve.x-Y.x)*Q.width}}function On(z,$=1,Q=!1){let Y=R==="inspect"&&z.id===Ge,ve=Y&&Me==="pending",Ee=Y&&z.isFoil&&!le[0]?.isFoil&&$===0,ke=Le;if(Le=null,Re("inspect"),!Y){oe=Z=0;let We=z.mystery||xt(z)===2;V=We?-.12:0,ne=We?-.06:0,q=-.39,xe=-.12}if(Ee&&(V=q=Math.round(q/Dn)*Dn,ne=xe=0),Ge=z.id,Me=z.artStatus,le=[z],W=Xs(e,z,{sweep:$}),_h(W),g.add(W),L=[W],Q?Se(vn.width,vn.height):Se(2.12,2.79),ke){let We=n.getBoundingClientRect(),Ue=it()/y;I={source:en((ke.x-We.left-We.width/2)*Ue,(We.top+We.height/2-ke.y)*Ue,0),scale:ke.width*Ue/1.55}}if(ve&&z.artStatus==="ready"){let We=en(0,.08,.25),Ue=pi[xt(z)];m.shock(We,Ue,2.8),m.burst(We,Ue,88,1.35)}}function os(){Ce?Se(vn.width,vn.height):A/y<1.12?Se(5.85,5.47):Se(9.15,3.58)}function yn(z){let $=A/y<1.12,Q=$?3:5,Y=Math.floor(z/Q),ve=Math.min(Q,ie.length-Y*Q),Ee=z%Q-(ve-1)/2;return{x:Ee*($?1.63:1.64),y:$?(.5-Y)*2.38:Math.cos(Ee*.68)*.21,z:.06+z*.014,roll:Ee*-.052}}function mi(z,$=0,Q=[],Y=!1){let ve=R==="reveal"&&z.length===le.length&&z.every((ke,We)=>ke.id===le[We]?.id),Ee=ve?ie.map(ke=>ke.rotation.y):null;Re("reveal"),le=z,Te=$,Ce=Y,Y&&J.open(Math.max(0,$-1),0),ve&&(O=1.1),ie=z.map((ke,We)=>{let Ue=Xs(e,ke.didLimitBreak?{...ke,revealInk:!0}:ke,{printWidth:e.tableWidth,backFacing:!0,sweep:Q[We]??1,foilCue:ke.foilRevealMode==="direct"});return Ue.userData.index=We,Ue.rotation.y=Ee?.[We]??(We<$?0:Math.PI),Ue.userData.flipAngle=Ue.rotation.y,g.add(Ue),Ue}),L=ie,os()}function qs(z){for(let $=Te;$<z&&$<ie.length;$++){let Q=le[$],Y=xt(Q),ve=Ce?ce.set(0,0,.26):ie[$].position;fe.has($)||(Y>1&&m.shock(ve,pi[Y],2.29),m.burst(ve,pi[Y],Y>1?47:18,Y>1?.8:.56))}Te=z,Ce&&J.select(Math.max(0,z-1))}function Ys(z,$,Q){if(!$&&Q&&!D&&!fe.has(z)){let Y=xt(le[z]),ve=ie[z].position;Y>1&&m.shock(ve,pi[Y],2.29),m.burst(ve,pi[Y],Y>1?47:18,Y>1?.8:.56)}fe.add(z),$&&ie[z]&&(ie[z].userData.flipAngle=0),Ce&&J.select(z)}function _o(z,$,Q){let Y=R==="inspect"?W:ie[z];if(!Y)return;let ve=Y.userData,Ee=ve.surface,ke=["ascend","foil"].includes($?.phase)?$.phase:null;if(ve.reveal?.phase!==$?.phase||!$){let be=F.get(z);if(Q&&be?(be.fade(1),j.set(be,.1)):be?.dispose(),F.delete(z),ke){let Ye=W0(Y,ke,ve.card.isMaxBreakNow);v.add(Ye.root),F.set(z,Ye)}}ve.reveal=$,(!$||$.phase!=="ascend")&&(Ee.flash.value=0),Ee.uFusionFlash.value=$?.phase==="ascend"?Math.max(0,1-Math.abs($.t-.32)/.035):0;let We=$?.phase==="foil",Ue=$&&(We||$.phase==="ascend")?et(($.t-(We?.65:.43))/.4,0,1):0;Ee.uStatPulse.value=Math.sin(Math.PI*Ue)*(We?-1:1),Ee.uAscendProgress.value=$?.ascend??0,Ee.uFoilSweep.value=$?.sweep??1,ve.paintFoil?.(Ee.uFoilSweep.value,$)}function Mo(z){let $=R==="inspect"?W:ie[z];if(!$)return null;let Q=$.getWorldPosition(ce).project(l),Y=$.localToWorld(ue.set(.775,0,0)).project(l),ve=R==="reveal"&&!Ce?yn(z):{x:0,y:0,z:0},Ee=y/it()*l.position.z/(l.position.z-ve.z);return{x:(1+Q.x)*A/2,y:(1-Q.y)*E/2-(E-y)/2,width:Math.max(1.1*y/it(),Math.abs(Y.x-Q.x)*A),statAnchor:{x:A/2+ve.x*Ee,bottom:y/2+(1.085-ve.y)*Ee,width:1.55*Ee}}}function Ch(z,$){let Q=R==="inspect"?W:ie[z],Y=Q?.userData.surface;Y?.uIsFoil.value&&(!D&&Y.uFoilSweep.value===0&&$>0&&$<1&&(_=Math.max(_,.022),m.burst(Q.position,13428991,19,.62,.46)),I0(Q,$))}function Rh(z,$={}){if(Re("arena"),pe=k0(e,z,$),g.add(pe.root),me=$.compact?{pair:["player","enemy"].map(Q=>z.find(Y=>Y.side===Q)?.key),portrait:null}:null,me?Hr():Se(9.3,5.32),L=[...pe.entries.values()].map(Q=>Q.card),!$.preview)for(let Q of vh(z,$.mode))Gr(pe.entries.get(Q.key))}function Hr(){he&&(bo(he),he=null),me.portrait=A/y<.86;let z=xh(pe.slots.length,me.portrait);Se(z.width,z.height);for(let{f:$,x:Q,y:Y,z:ve,roll:Ee,scale:ke,yaw:We}of yh(pe.slots,me.pair,me.portrait)){let Ue=pe.entries.get($.key);Ue.home.set(Q,Y,ve),Ue.scale=ke,Ue.angle=Ee,Ue.card.position.copy(Ue.home),Ue.card.scale.setScalar(ke),Ue.card.rotation.set(-.018,We+($.mystery?Math.PI:0),Ee)}}function Gr({card:z,slot:$}){$.f.mystery||!$.f.isFoil||z.userData.foilEntered||(z.userData.foilArrival=O,z.userData.foilEntered=!0)}function bo(z){if(!z)return;let{a:$,b:Q,e:Y}=z;$.card.position.copy($.home),Q.card.position.copy(Q.home),$.card.rotation.z=$.angle,Q.card.rotation.z=Q.angle,$.card.scale.setScalar($.scale),Q.card.scale.setScalar(Q.scale),Q.hp=Y.hp,Q.cracks.visible=Q.hp>0&&Q.hp/Q.totalHp<.32,Y.dead&&(Q.card.visible=!1,Q.shadow&&(Q.shadow.visible=!1))}function Ph(z){if(!pe||!z)return;he&&C(.64,D);let $=pe.entries.get(z.actor),Q=pe.entries.get(z.target);!$||!Q||(me&&(!me.pair.includes(z.actor)||!me.pair.includes(z.target))&&(me.pair=[z.actor,z.target],Hr()),Gr($),Gr(Q),pe.matchup?.($.slot,Q.slot),he={a:$,b:Q,e:z,t:0,impact:!1})}function C(z,$){if(!he)return;let Q=he,{a:Y,b:ve,e:Ee}=Q;Q.t+=z/($?.2:.6);let ke=et(Q.t,0,1),We=Ee.type,Ue=We==="skill",be=We==="dodge",Ye=Math.sin(Math.PI*et(ke/.26,0,1)),Be=.49,ct=ke<Be?Rt(et((ke-.18)/(.49-.18),0,1)):1-Rt((ke-Be)/(1-Be)),ut=(Ue?.18:.67)*ct-($?0:Ye*.12);if(Y.card.position.lerpVectors(Y.home,ve.home,ut),Y.card.position.z+=ct*(Ue?.53:.41),Y.card.rotation.z=Y.angle+Ye*.13-ct*.08,Y.card.scale.setScalar(Y.scale*(1+(Ue?.17:.05)*ct)),ke>=.33&&be){let ft=Math.sin(Math.PI*et((ke-.33)/.67,0,1));ve.card.position.set(ve.home.x,ve.home.y+(me?.23:.63)*ft,ve.home.z+ft*.24),ve.card.rotation.z=ve.angle+.33*ft}if(ke>=Be&&!Q.impact){Q.impact=!0,pe.board.updateMatrixWorld(!0),Y.card.getWorldPosition(ce),ve.card.getWorldPosition(ue),v.worldToLocal(ce),v.worldToLocal(ue);let ft=be?62719:Ue?8057599:We==="critical"?12910336:We==="burn"?16730458:12254976;(Ue||We==="combo")&&m.beam(ce,ue,ft,Ue?.48:.19),be&&m.afterimage(ue,ve.scale,ve.angle),be||m.shock(ue,ft,Ee.dead?3.14:Ue?2.63:1.83,Ee.dead),m.burst(ue,ft,Ee.dead?96:Ue?72:be?25:38,Ee.dead?1.57:.97),be||(ve.card.userData.surface.flash.value=Ue?.78:.62,_=$?0:Ee.dead?.11:We==="critical"?.072:.036),!$&&Ue&&!me&&(w=Y.card.userData.card.rarity==="UR"?.19:.1)}if(ke>Be&&!be){let ft=Math.sin(Math.PI*(ke-Be)/(1-Be));if(ve.card.position.lerpVectors(ve.home,Y.home,-ft*.095),ve.card.rotation.z=ve.angle+ft*.16,Ee.dead){let Cn=Rt(et((ke-.6)/.4,0,1));ve.card.scale.setScalar(ve.scale*(1-.95*Cn)),ve.card.rotation.z+=Cn*1.1}}ve.card.userData.surface.flash.value*=Math.exp(-z*7),ke>=1&&(bo(Q),he=null)}function X(z,$){je+=z;let Q=1-Math.exp(-z*6);l.position.x=tn(l.position.x,$?0:Xe*.21,Q),l.position.y=tn(l.position.y,$?0:-He*.1,Q),l.lookAt(0,0,0);let Y=qe;if(Y){Y.elapsed+=z;let Ee=$?1:Rt(et(Y.elapsed/.25,0,1));Y.outgoing.position.set(-Ee*3.3,Ee*1.8,-Ee*1.4),Y.outgoing.rotation.z=Ee*.17,Y.outgoing.scale.setScalar(1-Ee*.99),Y.outgoing.visible=Ee<1}let ve=Y&&!$?Math.max(0,1-Math.abs(Y.elapsed-.25)/.12):0;te.cassette.rotation.z=-Math.PI*16/180+ve*Math.sin(U*53)*.036,te.cassette.position.y=-.07+($?0:Math.sin(U*.81)*.028),te.cassette.rotation.y=-.43+($?0:Xe*.065),te.cassette.rotation.x=.07+($?0:He*.04),Y&&!$&&Y.elapsed>=.22&&!Y.flashed&&(Y.flashed=!0,m.shock(en(-.48,-.12,.02),13434624,1.4));for(let Ee of te.cards){let ke=Ee.userData,We=ke.slot,Ue=Y&&!$?Rt(et((Y.elapsed-.22-ke.index*.044)/.36,0,1)):1,be=ke.index===tt&&Ue===1?1:0;ke.focus=tn(ke.focus,be,$?1:1-Math.exp(-z*13));let Ye=ke.focus,Be=$?0:Math.sin(U*.85+ke.index*.77)*.026;Ee.visible=Ue>0,Ee.position.set(tn(-.45,We.x,Ue),tn(-.04,We.y+Be+Ye*.17,Ue),We.z+Ye*.46-(1-Ue)*1.1),Ee.rotation.set(-.026+Ye*Z,We.yaw+Ye*oe+(1-Ue)*.32,We.roll*(1-Ye*.35)-(1-Ue)*.22),Ee.scale.setScalar(We.scale*(1+Ye*.075)*(.12+Ue*.88)),ke.surface.flash.value=Ye*($?.15:.21+.25*Math.exp(-Math.pow(je/.24,2)))}Y&&($||Y.elapsed>=.78)&&(Je(Y.outgoing),qe=null)}function se(z,$,Q,Y,ve=null){U+=Q,O+=Q,D=Y;let Ee=Y?1:1-Math.exp(-Q*12);if(Ae=tn(Ae,Y?0:Ie,Ee),ye=tn(ye,Y?0:De,Ee),B=et(B+Q/.3,0,1),R==="pack"&&ge&&Ne&&ve!==null){let be=Rt(et(ve/.88,0,1)),Ye=Rt(et((ve-.3)/.7,0,1)),Be=V<0?-1:1;ge.strip.position.copy(Ne.stripPosition),ge.strip.position.x+=Be*be*1.92,ge.strip.position.y+=be*1.87,ge.strip.position.z+=be*.32,ge.strip.rotation.z=Ne.stripRoll-Be*be*1.16,ge.group.position.y=Ne.wrapperY-Ye*4.4,ge.group.rotation.z=Ye*.27,ge.group.scale.setScalar(1-.16*Ye),ge.group.visible=ge.strip.visible=ve<1}else R==="pack"&&ge&&(ge.group.rotation.y=Math.sin(U*.48)*(Y?0:.13)+V,ge.group.rotation.x=Math.cos(U*.42)*(Y?0:.037)+ne,ge.group.position.y=Math.sin(U*.81)*(Y?0:.045),ge.strip.rotation.z=V*.09,ge.strip.position.set(V*.13,Math.abs(V)*.048,Math.abs(V)*.025));if(R==="inspect"&&W){let be=Y?1:1-Math.exp(-Q*15),Ye=!le[0]?.mystery&&xt(le[0])>=3,Be=Ye&&!Y?1:0;xe=tn(xe,ne+Z+ye+Be*.021*Math.sin(U*.54),be),q=tn(q,V+oe+Ae+Be*.038*Math.sin(U*.43),be),W.rotation.set(xe,q,Ye||xt(le[0])<2||Math.cos(q)<0?0:.015),I||W.scale.setScalar(1);let ct=I&&!Y?Rt(et(O/.32,0,1)):1,ut=xt(le[0])===0||xt(le[0])===1&&!le[0]?.isFoil,ft=Y||ut||le[0]?.rarity==="SSR"||Math.cos(q)<0?0:Math.sin(U*.8)*.013;I?(W.position.copy(I.source).multiplyScalar(1-ct),W.position.y+=ft,W.scale.setScalar(tn(I.scale,1,ct)),ct===1&&(I=null)):W.position.set(0,ft,0)}if(R==="binder"&&te&&X(Q,Y),R==="carousel"&&(J.update(Q,Y),L.forEach((be,Ye)=>{let Be=J.slot(Ye);be.visible=Math.abs(Be.x)<it()*A/y/2+.79,be.position.set(Be.x,Be.y,Be.z),be.rotation.set(ye,Be.yaw+Ae,Be.roll),be.scale.setScalar(Be.scale)})),R==="reveal"&&(Ce&&J.update(Q,Y),ie.forEach((be,Ye)=>{if(Ce){let ct=J.slot(Ye);be.visible=Math.abs(ct.x)<it()*A/y/2+.79,be.position.set(ct.x,ct.y,ct.z),be.rotation.z=ct.roll,be.scale.setScalar(ct.scale)}else{let ct=yn(Ye),ut=Y?1:Rt(et((O-Ye*.045)/.6,0,1));be.position.set(ct.x*ut,tn(-.26,ct.y,ut),ct.z+.4*Math.sin(ut*Math.PI)),be.rotation.z=tn(-.18,ct.roll,ut)}let Be=Ye<Te||fe.has(Ye)?0:Math.PI;be.userData.flipAngle=tn(be.userData.flipAngle,Be,Y?1:1-Math.exp(-Q*13)),be.rotation.y=be.userData.flipAngle,be.rotation.x=0,Ce||be.scale.setScalar(1)})),R==="arena"){for(let{card:be}of pe.entries.values()){let Ye=be.userData.foilArrival;if(Ye==null)continue;let Be=Y?1:et((O-Ye)/.46,0,1);be.userData.surface.uKiraArrival.value=Be,Be===1&&delete be.userData.foilArrival}C(Q,Y)}w*=Math.exp(-Q*5),_*=Math.exp(-Q*9);for(let[be,Ye]of j)Ye<=Q?(be.dispose(),j.delete(be)):(be.fade((Ye-Q)/.1),j.set(be,Ye-Q));let ke=0,We=0,Ue=0;for(let[be,Ye]of F){let Be=R==="inspect"?W:ie[be],{phase:ct,t:ut,compact:ft,pillar:Cn}=Be.userData.reveal;Ye.root.position.copy(Be.position);let gt=ct==="foil",fn=Math.min(1,ut/.1,Math.max(0,((gt?1.65:.95)-ut)/.21));if(!ft&&gt&&(ke=.105*Rt(fn),We=Be.position.x,Ue=Be.position.y),gt){let Xt=et((ut-.95)/.7,0,1);Be.rotation.y+=Math.sin(Xt*Math.PI*2)*.4*Math.sin(Math.PI*Xt)**.22;let Wr=ut<.1?Rt(ut/.1):ut<.18?1:Math.max(0,1-(ut-.18)/.16);Be.rotation.x-=.11*Wr,ut>=.1&&ut<.18&&(Ye.hold??={y:Be.rotation.y,height:Be.position.y},Be.rotation.y=Ye.hold.y,Be.position.y=Ye.hold.height),ut>.18&&ut<.72&&(Be.position.x+=.014*Math.sin(ut*88))}else Be.position.y+=Cn.lift*Be.scale.y,ft||(Ue=.09*Cn.strength),ut>.29&&ut<.37&&(Be.position.x+=.033*Math.sin(ut*125),_=Math.max(_,.021)),Be.userData.surface.flash.value=Math.max(0,1-Math.abs(ut-.32)/.041);gt&&Ye.root.position.copy(Be.position),Ye.root.scale.copy(Be.scale);let dn=it()*E/y*.56,Wt=Math.max(3.8,1.32+(dn-Ye.root.position.y)/Be.scale.y);Ye.draw(ut,Cn,Wt,ft)}(R==="inspect"||R==="reveal")&&(l.position.x=We*ke/(1+ke),l.position.y=ke?Ue*ke/(1+ke):Ue),l.zoom=1+w+ke,l.updateProjectionMatrix(),d.position.x=Math.sin(U*74)*_,d.position.y=Math.cos(U*69)*_*.52,g.scale.setScalar(Y?1:.979+.021*Rt(B)),a.time.value=Y?0:U,L0(g,a.time.value,l),m.update(Q,S),p?p.render():s.render(o,l)}function re(z,$){N.set(z/A*2-1,1-$/E*2),ee.setFromCamera(N,l);let Y=ee.intersectObjects(L.filter(ve=>ve.visible),!0)[0]?.object;for(;Y&&Y.userData.index==null;)Y=Y.parent;return Y?.userData.index??-1}function K(z,$){if(R==="inspect"&&!le[0]?.mystery&&(le[0]?.isFoil||xt(le[0])!==2||Math.cos(q)<0)){let Y=(z-A*.5)/Math.min(A*.4,E*.32),ve=($-E*.5)/Math.min(A*.56,E*.45),Ee=z>=0&&Math.abs(Y)<=1&&Math.abs(ve)<=1;oe=Ee?Y*.14:0,Z=Ee?ve*.1:0;return}if(R!=="binder")return;Xe=z<0?0:z/A*2-1,He=$<0?0:$/E*2-1;let Q=z<0||$<0?-1:re(z,$);if(Q>=0){let Y=te.cards[Q].getWorldPosition(ce).project(l);oe=et((Xe-Y.x)*1.7,-.18,.18),Z=et((He+Y.y)*.55,-.11,.11)}return n.style.cursor=Q>=0||Q===-2?"pointer":"",Q!==tt&&(tt=Q,je=0),Q}function Pe(z,$){R==="inspect"&&(oe=Z=0,V+=z*.015,ne=et(ne+$*.011,-1.16,1.16)),R==="pack"&&(V=et(V+z*.007,-.37,.37),ne=et(ne+$*.004,-.2,.2))}function ze(){de(),Br(g),a.dispose(),Br(v),h.shadow.map?.dispose(),b?.dispose(),M?.dispose(),x?.dispose(),p?.dispose(),o.environment=null,c.dispose(),o.clear();let z=t.isContextLost();s.dispose(),z||s.forceContextLoss()}function Ve(z){return(...$)=>{z(...$),d0(g,e.anisotropy)}}return{showPack:Ve(un),showShop:Ve(as),beginTear:ki,clear(){Re(""),s.clear()},showBinder:Ve(nt),showCarousel:Ve(Pt),selectCarousel:z=>J.select(z),dragCarousel:z=>J.drag(z),setTilt(z,$){Ie=z,De=$},captureInspectionOrigin:kn,showInspect:Ve(On),revealPack:Ve(mi),reveal:qs,turnSlot:Ys,revealFrame:_o,location:Mo,setFoilSweep:Ch,showArena:Ve(Rh),attack:Ph,resize:pt,draw:se,pick:re,hover:K,drag:Pe,dispose:ze,flip(){V=Math.round(V/Math.PI)*Math.PI+Math.PI,ne=-.04}}}function fM(n,{onCard:e,onTear:t,onCase:i,onHoverCard:s,onSwipe:r,onRevealNext:a,onSkip:o}={}){let l=u0(),c=new AbortController,h=matchMedia("(prefers-reduced-motion: reduce)"),u=new Map,f=-1,d=new IntersectionObserver(w=>{for(let _ of w){let D=u.get(_.target);D&&(D.visible=_.isIntersecting,_.isIntersecting&&h.matches&&D.paint(0))}}),g,v,m=null,p="",b=[],M=0,x=0,T=0,P=!1,A=!1,E=1,y=[],S={},R=!1,U=!0,O=!0,H=0,G=0,V=1,ne=1,Z=0,oe=null,xe=!1,q=1/0,te=2048,ge=[],W=[],ie=-1;function pe(){let w=document.createElement("canvas");w.style.cssText="touch-action:none;outline-offset:-3px;",w.setAttribute("role","img"),w.setAttribute("aria-label","\u95EA\u5361\u6536\u85CF\u9986\u4E09\u7EF4\u821E\u53F0"),g?.replaceWith(w),w.isConnected||n.append(w),g=w}pe();try{let w=g.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(w){let _=w.getExtension("WEBGL_debug_renderer_info"),D=_?w.getParameter(_.UNMASKED_RENDERER_WEBGL):"",L=w.getParameter(w.MAX_TEXTURE_SIZE),B=/swiftshader|llvmpipe|software|microsoft basic render/i.test(D)||L<8192;v=uM(g,l,w,B),q=Math.min(L,w.getParameter(w.MAX_RENDERBUFFER_SIZE)),te=Math.min(B?2048:3072,Math.floor(L/1.4)),xe=!0}}catch(w){console.warn("[\u95EA\u5361\u5BF9\u51B3] \u4E09\u7EF4\u821E\u53F0\u4F7F\u7528\u5370\u5237\u6A21\u5F0F",w.message)}v||(pe(),v=Gf(g,l));let he=new Set,Ne=new Map;function Xe(w,_=0){let D=w==="showShop"?[E,b]:w==="showPack"?[E,y]:w==="showArena"?[b,S]:w==="showInspect"?[b[0],W[0],P]:w==="showCarousel"?[b,T,_]:w==="showBinder"?[b,x]:w==="revealPack"?[b,M,W,A]:[b];v[w](...D)}function He(){if(p){if(Xe(p),p==="revealPack")for(let w of he)v.turnSlot(w,!0);for(let[w,_]of Ne)v.revealFrame(w,_);if(p==="showArena")for(let w of ge)v.attack(w)}}function tt(){let w=m;m=null,w?.resolve()}function je(w=!0){let _=n.getBoundingClientRect();if(V=_.width,ne=_.height,V<=0||ne<=0){tt();return}Z=xe&&(p==="showPack"||p==="revealPack"&&!A)?Math.round(et(ne*.14,56,104)):0,g.style.setProperty("--stage-light-outset",`${Z}px`);let L=ne+2*Z,B=Math.min(Math.max(1.6,(devicePixelRatio||1)*1.2),3.5,Math.max(1,Math.sqrt(5e6/(V*L))),q/Math.max(V,L)),N=Math.min(V*.9,ne*.66)*B,ee=P?N:Math.min(V*.8,ne*.65)*B,ce=p==="showCarousel"||p==="revealPack"&&A?N:Math.min(V*.34,ne*.42)*B,ue=et(Math.ceil(ee*1.8/256)*256,1536,te),J=et(Math.ceil(ce*1.5/128)*128,768,Math.min(1024,te)),Ce=p==="showInspect"?ue>l.detailWidth:J>l.tableWidth;l.detailWidth=ue,l.tableWidth=J,v.resize(V,ne,B,Z),w&&Ce&&p&&p!=="showPack"&&He()}function qe(w){if(R)return;if(H=requestAnimationFrame(qe),O&&u.size){let N=h.matches?0:w/1e3;if(N<f||N-f>=1/24){for(let ee of u.values())ee.visible&&ee.paint(N);f=N}}if(!O||!U||V<1||ne<1||!p){G=0;return}let _=G?Math.min(.2,(w-G)/1e3):.016;G=w;let D=m,L=D?Math.min(_,.055):_,B=null;D&&(D.started||(D.started=!0,v.beginTear?.(D.cards,h.matches),D.onStart?.()),B=h.matches?1:et(D.elapsed/.62,0,1),D.elapsed+=L),v.draw(V,ne,L,h.matches,B),B===1&&tt()}let I=c.signal;function Le(w){let _=g.getBoundingClientRect();return[w.clientX-_.left,w.clientY-_.top]}function _e(w,_){let D=v.hover?.(w,_)??-1;D!==ie&&(ie=D,(p==="showBinder"||p==="showCarousel")&&D>=0&&s?.(D))}function Te(){g.addEventListener("pointerdown",_=>{if(_.button!==0||oe||m)return;let[D,L]=Le(_);L<Z||L>=Z+ne||(oe={id:_.pointerId,x:D,y:L,lastX:D,lastY:L,max:0},g.setPointerCapture(_.pointerId))},{signal:I}),g.addEventListener("pointermove",_=>{let[D,L]=Le(_);if(!oe){_e(D,L);return}if(oe.id===_.pointerId){if(oe.max=Math.max(oe.max,Math.hypot(D-oe.x,L-oe.y)),p==="showCarousel"){let B=D-oe.x;if(!h.matches&&Math.abs(B)>Math.abs(L-oe.y)){let N=B>0?T===0:T===b.length-1;v.dragCarousel(et(B/(V*.42),-1,1)*(N?.45:1))}}else v.drag(D-oe.lastX,L-oe.lastY);oe.lastX=D,oe.lastY=L}},{signal:I}),g.addEventListener("pointerup",_=>{if(!oe||_.pointerId!==oe.id)return;let[D,L]=Le(_),B=oe;oe=null,g.hasPointerCapture(_.pointerId)&&g.releasePointerCapture(_.pointerId);let N=Math.abs(D-B.x),ee=Math.abs(L-B.y),ae=N>=Math.max(30,V*.08)&&N>ee*1.25;if(p==="showCarousel"){if(v.selectCarousel(T),ae){r?.(D<B.x?1:-1);return}}else if(p==="revealPack"&&A&&ae){a?.();return}if(p==="showPack"&&(B.max<9||N>=Math.max(30,V*.083)&&N>ee*1.25)){t?.();return}if(Math.max(B.max,Math.hypot(N,ee))<=10){if(o?.())return;if(p==="showInspect"){v.flip();return}let ce=v.pick(D,L);ce>=0?e?.(ce):ce===-2&&p==="showBinder"&&i?.()}},{signal:I}),g.addEventListener("pointerleave",()=>_e(-1,-1),{signal:I});let w=()=>{oe&&p==="showCarousel"&&v.selectCarousel(T),oe=null};g.addEventListener("lostpointercapture",w,{signal:I}),g.addEventListener("pointercancel",w,{signal:I}),g.addEventListener("webglcontextlost",_=>{R||!xe||(_.preventDefault(),tt(),xe=!1,q=1/0,te=2048,v.dispose(),pe(),v=Gf(g,l),je(),He(),Te())},{signal:I})}Te();let le=new ResizeObserver(()=>je());le.observe(n);let Ge=new IntersectionObserver(w=>{U=w.some(_=>_.isIntersecting),U||tt()});Ge.observe(n),document.addEventListener("visibilitychange",()=>{O=!document.hidden,G=0,O||tt()},{signal:I}),je(),H=requestAnimationFrame(qe);function Me(w,_,D,L=0){if(R)return;tt(),he.clear(),Ne.clear();let B=p==="showPack"||p==="revealPack";w!==p&&(G=0),w==="showInspect"?W=[h.matches?1:D]:w==="revealPack"?w===p&&b.length===_.length&&b.every((ae,ce)=>ae.id===_[ce]?.id)||(W=_.map((ae,ce)=>!h.matches&&ce>=D&&ae.foilRevealMode==="reversal"?0:1)):W=[],w!==p&&(ie=-1,oe=null),p=w,b=_,(w==="showPack"||w==="showShop")&&(E=D),w==="showBinder"&&(x=D),w==="showCarousel"&&(T=D),w==="revealPack"&&(M=D),w==="showArena"&&(ge=[]),(w==="showInspect"||w==="showCarousel"||w==="revealPack"||xe&&B!==(w==="showPack"||w==="revealPack"))&&je(!1),Xe(w,L),!xe&&V>0&&ne>0&&v.draw(V,ne,0,h.matches)}return{get renderer(){return xe?"webgl":"canvas"},thumbnail(w,_){let D=xt(w);if(w.mystery||D===0||D<3&&!w.isFoil)return l.sheet("front",w,_);let L=Fi(w.id),B=!1,N=l.sheet("front",w,_,()=>ce(h.matches?0:performance.now()/1e3,!0)),ee=Yt(N.canvas.width,N.canvas.height),ae=ee.getContext("2d",{alpha:!1});ae.scale(ee.width/640,ee.height/896);function ce(J,Ce=!1){let me=D>=3||Oc(J,L)>=0;!me&&!B&&!Ce||(N.drawPaper(ae,0,0,J),B=me)}function ue(){d.unobserve(ee),u.delete(ee),N.dispose()}return ce(h.matches?0:performance.now()/1e3,!0),u.set(ee,{visible:!1,paint:ce,release:ue}),d.observe(ee),{canvas:ee,dispose:ue}},captureInspectionOrigin(w){v.captureInspectionOrigin(w)},showBinder:(w=[],_=0)=>Me("showBinder",w,_),showCarousel:(w,_,D)=>Me("showCarousel",w,_,D),selectCarousel(w){p==="showCarousel"&&(T=w,v.selectCarousel(w))},showInspect(w,_=1,D=!1){P=D,Me("showInspect",[w],_)},setTilt(w,_){v.setTilt(w,_)},showPack(w=1,_=1){y=Array.isArray(_)?_.map(Number).filter(D=>Number.isInteger(D)&&D>=1&&D<=4).slice(0,2):Array(et(Math.trunc(Number(_)||1),1,3)-1).fill(w),Me("showPack",[],w)},showShop:(w,_)=>Me("showShop",_,w),tearPack(w,_){return R||p!=="showPack"||document.hidden||!U||V<1||ne<1?Promise.resolve():(tt(),oe=null,new Promise(D=>{m={cards:w,onStart:_,resolve:D,elapsed:0,started:!1}}))},clear(){R||(tt(),he.clear(),Ne.clear(),p="",b=[],ge=[],W=[],ie=-1,Z&&je(!1),v.clear())},revealPack(w,_=0,D=!1){A=D,Me("revealPack",w,_)},turnSlot(w,_=!1,D=!1){he.add(w),v.turnSlot(w,_,D)},location(w){return v.location(w)},revealFrame(w,_,D){_?Ne.set(w,_):Ne.delete(w),W[w]=_?.sweep??1,v.revealFrame(w,_,D)},reveal(w){he.clear(),M=w,v.reveal(w)},setFoilSweep(w,_){if(R||p!=="showInspect"&&p!=="revealPack"||!b[w]?.isFoil)return;let D=h.matches?1:et(_,0,1);W[w]=D,v.setFoilSweep(w,D)},flip(){v.flip()},showArena(w,_={}){S=_,Me("showArena",w)},setArenaCompact(w){p!=="showArena"||S.compact===w||(S={...S,compact:w},je(!1),He())},attack(w){ge.push(w),v.attack(w)},dispose(){if(!R){R=!0,tt(),c.abort(),cancelAnimationFrame(H),le.disconnect(),Ge.disconnect();for(let w of u.values())w.release();d.disconnect(),v.dispose(),l.dispose(),g.remove()}}}}return tg(dM);})();

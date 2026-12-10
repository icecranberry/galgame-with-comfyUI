/*! 嘶啦！闪卡对决 | Three.js r176 | see scene-LICENSE.txt | rebuild with npm ci && npm run build in scene/ */
var HoloStage=(()=>{var Fp=Object.defineProperty;var O_=Object.getOwnPropertyDescriptor;var z_=Object.getOwnPropertyNames;var V_=Object.prototype.hasOwnProperty;var G_=(t,e)=>{for(var n in e)Fp(t,n,{get:e[n],enumerable:!0})},H_=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of z_(e))!V_.call(t,s)&&s!==n&&Fp(t,s,{get:()=>e[s],enumerable:!(i=O_(e,s))||i.enumerable});return t};var W_=t=>H_(Fp({},"__esModule",{value:!0}),t);var _E={};G_(_E,{PackRevealChoreographer:()=>Rp,advantage:()=>Oa,arenaSlots:()=>vf,battleCasts:()=>Pg,battlePresentation:()=>uM,casterDescription:()=>V2,casterEchoDescription:()=>zu,casterSpecialistDescription:()=>G2,classNames:()=>Wi,configureSeries:()=>E1,createPackPreview:()=>Ky,createRevealOverlay:()=>U_,createStage:()=>ME,curseDescription:()=>W2,curseSpecialistWeaken:()=>H2,isDoubleReveal:()=>h1,isFoilReveal:()=>fr,isNewReveal:()=>ha,isTeamMode:()=>ja,matchup:()=>bl,rollFoilStat:()=>Ba,runeBreakMs:()=>Xg,smallArtwork:()=>sg,strongAgainst:()=>Nu,teamBondProgress:()=>wg,teamBonds:()=>jy});var Up=new Map;function E1(t=[]){Up.clear();for(let e of t)Up.set(Number(e.id),e)}function C1(t){return Up.get(Number(t))||{id:t,name:["\u65E5\u5E38\u4E0E\u5FAE\u5149","\u534E\u5F69\u793C\u88C5","\u5F02\u754C\u6B66\u88C5","\u4E56\u79BB\u4E0E\u79D8\u85CF"][(t-1)%4],accent:["#f5b800","#e6324b","#2b66ff","#e62e8a"][(t-1)%4],coverUrl:`./assets/street/series-${(t-1)%4+1}.png`}}var hv=0,wm=1,uv=2;var Tm=1,Ih=2,tr=3,Cs=0,Pi=1,on=2,Ds=0,Rs=1,Mi=2,Am=3,Em=4,Lh=5,Ps=100,dv=101,pv=102,mv=103,gv=104,Dh=200,Ho=201,vv=202,xv=203,th=204,nh=205,yv=206,Mv=207,_v=208,bv=209,Sv=210,wv=211,Tv=212,Av=213,Ev=214,kh=0,Fh=1,Uh=2,Ma=3,Bh=4,Nh=5,Oh=6,zh=7,Cm=0,Cv=1,Rv=2,ks=0,Vh=1,Gh=2,Hh=3,Wh=4,qh=5,Xh=6,$h=7;var Rm=300,Ca=301,Ra=302,Yh=303,Kh=304,Sc=306,_r=1e3,Wr=1001,ih=1002,Ni=1003,Pv=1004;var wc=1005;var oi=1006,Zh=1007;var hs=1008;var Fs=1009,Pm=1010,Im=1011,Wo=1012,jh=1013,Yr=1014,Us=1015,Oi=1016,Jh=1017,Qh=1018,qo=1020,Lm=35902,Dm=1021,km=1022,zi=1023,Ro=1026,Xo=1027,eu=1028,tu=1029,Fm=1030,nu=1031;var iu=1033,Tc=33776,Ac=33777,Ec=33778,Cc=33779,su=35840,ru=35841,au=35842,ou=35843,lu=36196,cu=37492,fu=37496,hu=37808,uu=37809,du=37810,pu=37811,mu=37812,gu=37813,vu=37814,xu=37815,yu=37816,Mu=37817,_u=37818,bu=37819,Su=37820,wu=37821,Rc=36492,Tu=36494,Au=36495,Um=36283,Eu=36284,Cu=36285,Ru=36286;var ql=2300,sh=2301,eh=2302,fm=2400,hm=2401,um=2402;var Iv=3200,Lv=3201;var Bm=0,Dv=1,Bs="",an="srgb",br="srgb-linear",Xl="linear",gn="srgb";var ya=7680;var dm=519,kv=512,Fv=513,Uv=514,Nm=515,Bv=516,Nv=517,Ov=518,zv=519,pm=35044,Vi=35048;var Om="300 es",Ys=2e3,$l=2001;var Sr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],R1=1234567,Eo=Math.PI/180,Po=180/Math.PI;function Pa(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xi[t&255]+xi[t>>8&255]+xi[t>>16&255]+xi[t>>24&255]+"-"+xi[e&255]+xi[e>>8&255]+"-"+xi[e>>16&15|64]+xi[e>>24&255]+"-"+xi[n&63|128]+xi[n>>8&255]+"-"+xi[n>>16&255]+xi[n>>24&255]+xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]).toLowerCase()}function Yt(t,e,n){return Math.max(e,Math.min(n,t))}function zm(t,e){return(t%e+e)%e}function q_(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function X_(t,e,n){return t!==e?(n-t)/(e-t):0}function Gl(t,e,n){return(1-n)*t+n*e}function $_(t,e,n,i){return Gl(t,e,1-Math.exp(-n*i))}function Y_(t,e=1){return e-Math.abs(zm(t,e*2)-e)}function K_(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function Z_(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function j_(t,e){return t+Math.floor(Math.random()*(e-t+1))}function J_(t,e){return t+Math.random()*(e-t)}function Q_(t){return t*(.5-Math.random())}function eb(t){t!==void 0&&(R1=t);let e=R1+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tb(t){return t*Eo}function nb(t){return t*Po}function ib(t){return(t&t-1)===0&&t!==0}function sb(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function rb(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function ab(t,e,n,i,s){let r=Math.cos,a=Math.sin,o=r(n/2),l=a(n/2),c=r((e+i)/2),f=a((e+i)/2),h=r((e-i)/2),u=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":t.set(o*f,l*h,l*u,o*c);break;case"YZY":t.set(l*u,o*f,l*h,o*c);break;case"ZXZ":t.set(l*h,l*u,o*f,o*c);break;case"XZX":t.set(o*f,l*p,l*d,o*c);break;case"YXY":t.set(l*d,o*f,l*p,o*c);break;case"ZYZ":t.set(l*p,l*d,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ao(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Ei(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var $o={DEG2RAD:Eo,RAD2DEG:Po,generateUUID:Pa,clamp:Yt,euclideanModulo:zm,mapLinear:q_,inverseLerp:X_,lerp:Gl,damp:$_,pingpong:Y_,smoothstep:K_,smootherstep:Z_,randInt:j_,randFloat:J_,randFloatSpread:Q_,seededRandom:eb,degToRad:tb,radToDeg:nb,isPowerOfTwo:ib,ceilPowerOfTwo:sb,floorPowerOfTwo:rb,setQuaternionFromProperEuler:ab,normalize:Ei,denormalize:Ao},Fe=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Yt(this.x,e.x,n.x),this.y=Yt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Yt(this.x,e,n),this.y=Yt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class t{constructor(e,n,i,s,r,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=n,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],d=i[5],p=i[8],g=s[0],v=s[3],m=s[6],_=s[1],M=s[4],x=s[7],E=s[2],w=s[5],b=s[8];return r[0]=a*g+o*_+l*E,r[3]=a*v+o*M+l*w,r[6]=a*m+o*x+l*b,r[1]=c*g+f*_+h*E,r[4]=c*v+f*M+h*w,r[7]=c*m+f*x+h*b,r[2]=u*g+d*_+p*E,r[5]=u*v+d*M+p*w,r[8]=u*m+d*x+p*b,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return n*a*f-n*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=f*a-o*c,u=o*l-f*r,d=c*r-a*l,p=n*h+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=h*g,e[1]=(s*c-f*i)*g,e[2]=(o*i-s*a)*g,e[3]=u*g,e[4]=(f*n-s*l)*g,e[5]=(s*r-o*n)*g,e[6]=d*g,e[7]=(i*l-c*n)*g,e[8]=(a*n-i*r)*g,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Bp.makeScale(e,n)),this}rotate(e){return this.premultiply(Bp.makeRotation(-e)),this}translate(e,n){return this.premultiply(Bp.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bp=new Ht;function Vm(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Io(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Vv(){let t=Io("canvas");return t.style.display="block",t}var P1={};function Pc(t){t in P1||(P1[t]=!0,console.warn(t))}function Gv(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function Hv(t){let e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wv(t){let e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var I1=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),L1=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ob(){let t={enabled:!0,workingColorSpace:br,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gn&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gn&&(s.r=Co(s.r),s.g=Co(s.g),s.b=Co(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bs?Xl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[br]:{primaries:e,whitePoint:i,transfer:Xl,toXYZ:I1,fromXYZ:L1,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:i,transfer:gn,toXYZ:I1,fromXYZ:L1,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),t}var Qt=ob();function Mr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Co(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var uo,rh=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{uo===void 0&&(uo=Io("canvas")),uo.width=e.width,uo.height=e.height;let s=uo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=uo}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Io("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mr(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Mr(n[i]/255)*255):n[i]=Mr(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lb=0,Lo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lb++}),this.uuid=Pa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Np(s[a].image)):r.push(Np(s[a]))}else r=Np(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function Np(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?rh.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cb=0,Ci=class t extends Sr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Wr,s=Wr,r=oi,a=hs,o=zi,l=Fs,c=t.DEFAULT_ANISOTROPY,f=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cb++}),this.uuid=Pa(),this.name="",this.source=new Lo(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _r:e.x=e.x-Math.floor(e.x);break;case Wr:e.x=e.x<0?0:1;break;case ih:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _r:e.y=e.y-Math.floor(e.y);break;case Wr:e.y=e.y<0?0:1;break;case ih:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ci.DEFAULT_IMAGE=null;Ci.DEFAULT_MAPPING=Rm;Ci.DEFAULT_ANISOTROPY=1;var hn=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],p=l[9],g=l[2],v=l[6],m=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-g)<.01&&Math.abs(p-v)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+g)<.1&&Math.abs(p+v)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let M=(c+1)/2,x=(d+1)/2,E=(m+1)/2,w=(f+u)/4,b=(h+g)/4,T=(p+v)/4;return M>x&&M>E?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=b/i):x>E?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=T/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=b/r,s=T/r),this.set(i,s,r,n),this}let _=Math.sqrt((v-p)*(v-p)+(h-g)*(h-g)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(v-p)/_,this.y=(h-g)/_,this.z=(u-f)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Yt(this.x,e.x,n.x),this.y=Yt(this.y,e.y,n.y),this.z=Yt(this.z,e.z,n.z),this.w=Yt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Yt(this.x,e,n),this.y=Yt(this.y,e,n),this.z=Yt(this.z,e,n),this.w=Yt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ah=class extends Sr{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth?i.depth:1,this.scissor=new hn(0,0,e,n),this.scissorTest=!1,this.viewport=new hn(0,0,e,n);let s={width:e,height:n,depth:this.depth};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},i);let r=new Ci(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new Lo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends ah{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Yl=class extends Ci{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oh=class extends Ci{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Is=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],u=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=f,e[n+3]=h;return}if(o===1){e[n+0]=u,e[n+1]=d,e[n+2]=p,e[n+3]=g;return}if(h!==g||l!==u||c!==d||f!==p){let v=1-o,m=l*u+c*d+f*p+h*g,_=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let E=Math.sqrt(M),w=Math.atan2(E,m*_);v=Math.sin(v*w)/E,o=Math.sin(o*w)/E}let x=o*_;if(l=l*v+u*x,c=c*v+d*x,f=f*v+p*x,h=h*v+g*x,v===1-o){let E=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=E,c*=E,f*=E,h*=E}}e[n]=l,e[n+1]=c,e[n+2]=f,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[n]=o*p+f*h+l*d-c*u,e[n+1]=l*p+f*u+c*h-o*d,e[n+2]=c*p+f*d+o*u-l*h,e[n+3]=f*p-o*h-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),h=o(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"YZX":this._x=u*f*h+c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h-u*d*p;break;case"XZY":this._x=u*f*h-c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],f=n[6],h=n[10],u=i+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-n;return this._w=d*a+n*this._w,this._x=d*i+n*this._x,this._y=d*s+n*this._y,this._z=d*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),h=Math.sin((1-n)*f)/c,u=Math.sin(n*f)/c;return this._w=a*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(D1.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(D1.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*n-r*s),h=2*(r*i-a*n);return this.x=n+l*c+a*h-o*f,this.y=i+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Yt(this.x,e.x,n.x),this.y=Yt(this.y,e.y,n.y),this.z=Yt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Yt(this.x,e,n),this.y=Yt(this.y,e,n),this.z=Yt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Op.copy(this).projectOnVector(e),this.sub(Op)}reflect(e){return this.sub(Op.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Op=new W,D1=new Is,Zs=class{constructor(e=new W(1/0,1/0,1/0),n=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ts.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ts.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Ts.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ts):Ts.fromBufferAttribute(r,a),Ts.applyMatrix4(e.matrixWorld),this.expandByPoint(Ts);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tf.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tf.copy(i.boundingBox)),Tf.applyMatrix4(e.matrixWorld),this.union(Tf)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ts),Ts.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dl),Af.subVectors(this.max,Dl),po.subVectors(e.a,Dl),mo.subVectors(e.b,Dl),go.subVectors(e.c,Dl),Nr.subVectors(mo,po),Or.subVectors(go,mo),ma.subVectors(po,go);let n=[0,-Nr.z,Nr.y,0,-Or.z,Or.y,0,-ma.z,ma.y,Nr.z,0,-Nr.x,Or.z,0,-Or.x,ma.z,0,-ma.x,-Nr.y,Nr.x,0,-Or.y,Or.x,0,-ma.y,ma.x,0];return!zp(n,po,mo,go,Af)||(n=[1,0,0,0,1,0,0,0,1],!zp(n,po,mo,go,Af))?!1:(Ef.crossVectors(Nr,Or),n=[Ef.x,Ef.y,Ef.z],zp(n,po,mo,go,Af))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ts).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ts).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pr=[new W,new W,new W,new W,new W,new W,new W,new W],Ts=new W,Tf=new Zs,po=new W,mo=new W,go=new W,Nr=new W,Or=new W,ma=new W,Dl=new W,Af=new W,Ef=new W,ga=new W;function zp(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){ga.fromArray(t,r);let o=s.x*Math.abs(ga.x)+s.y*Math.abs(ga.y)+s.z*Math.abs(ga.z),l=e.dot(ga),c=n.dot(ga),f=i.dot(ga);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var fb=new Zs,kl=new W,Vp=new W,js=class{constructor(e=new W,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):fb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kl.subVectors(e,this.center);let n=kl.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(kl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kl.copy(e.center).add(Vp)),this.expandByPoint(kl.copy(e.center).sub(Vp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mr=new W,Gp=new W,Cf=new W,zr=new W,Hp=new W,Rf=new W,Wp=new W,_a=class{constructor(e=new W,n=new W(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=mr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(mr.copy(this.origin).addScaledVector(this.direction,n),mr.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Gp.copy(e).add(n).multiplyScalar(.5),Cf.copy(n).sub(e).normalize(),zr.copy(this.origin).sub(Gp);let r=e.distanceTo(n)*.5,a=-this.direction.dot(Cf),o=zr.dot(this.direction),l=-zr.dot(Cf),c=zr.lengthSq(),f=Math.abs(1-a*a),h,u,d,p;if(f>0)if(h=a*l-o,u=a*o-l,p=r*f,h>=0)if(u>=-p)if(u<=p){let g=1/f;h*=g,u*=g,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-p?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=p?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Gp).addScaledVector(Cf,u),d}intersectSphere(e,n){mr.subVectors(e.center,this.origin);let i=mr.dot(this.direction),s=mr.dot(mr)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,mr)!==null}intersectTriangle(e,n,i,s,r){Hp.subVectors(n,e),Rf.subVectors(i,e),Wp.crossVectors(Hp,Rf);let a=this.direction.dot(Wp),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zr.subVectors(this.origin,e);let l=o*this.direction.dot(Rf.crossVectors(zr,Rf));if(l<0)return null;let c=o*this.direction.dot(Hp.cross(zr));if(c<0||l+c>a)return null;let f=-o*zr.dot(Wp);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class t{constructor(e,n,i,s,r,a,o,l,c,f,h,u,d,p,g,v){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,f,h,u,d,p,g,v)}set(e,n,i,s,r,a,o,l,c,f,h,u,d,p,g,v){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=h,m[14]=u,m[3]=d,m[7]=p,m[11]=g,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/vo.setFromMatrixColumn(e,0).length(),r=1/vo.setFromMatrixColumn(e,1).length(),a=1/vo.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*f,d=a*h,p=o*f,g=o*h;n[0]=l*f,n[4]=-l*h,n[8]=c,n[1]=d+p*c,n[5]=u-g*c,n[9]=-o*l,n[2]=g-u*c,n[6]=p+d*c,n[10]=a*l}else if(e.order==="YXZ"){let u=l*f,d=l*h,p=c*f,g=c*h;n[0]=u+g*o,n[4]=p*o-d,n[8]=a*c,n[1]=a*h,n[5]=a*f,n[9]=-o,n[2]=d*o-p,n[6]=g+u*o,n[10]=a*l}else if(e.order==="ZXY"){let u=l*f,d=l*h,p=c*f,g=c*h;n[0]=u-g*o,n[4]=-a*h,n[8]=p+d*o,n[1]=d+p*o,n[5]=a*f,n[9]=g-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let u=a*f,d=a*h,p=o*f,g=o*h;n[0]=l*f,n[4]=p*c-d,n[8]=u*c+g,n[1]=l*h,n[5]=g*c+u,n[9]=d*c-p,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,g=o*c;n[0]=l*f,n[4]=g-u*h,n[8]=p*h+d,n[1]=h,n[5]=a*f,n[9]=-o*f,n[2]=-c*f,n[6]=d*h+p,n[10]=u-g*h}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,g=o*c;n[0]=l*f,n[4]=-h,n[8]=c*f,n[1]=u*h+g,n[5]=a*f,n[9]=d*h-p,n[2]=p*h-d,n[6]=o*f,n[10]=g*h+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hb,e,ub)}lookAt(e,n,i){let s=this.elements;return Zi.subVectors(e,n),Zi.lengthSq()===0&&(Zi.z=1),Zi.normalize(),Vr.crossVectors(i,Zi),Vr.lengthSq()===0&&(Math.abs(i.z)===1?Zi.x+=1e-4:Zi.z+=1e-4,Zi.normalize(),Vr.crossVectors(i,Zi)),Vr.normalize(),Pf.crossVectors(Zi,Vr),s[0]=Vr.x,s[4]=Pf.x,s[8]=Zi.x,s[1]=Vr.y,s[5]=Pf.y,s[9]=Zi.y,s[2]=Vr.z,s[6]=Pf.z,s[10]=Zi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],d=i[13],p=i[2],g=i[6],v=i[10],m=i[14],_=i[3],M=i[7],x=i[11],E=i[15],w=s[0],b=s[4],T=s[8],y=s[12],S=s[1],P=s[5],k=s[9],F=s[13],I=s[2],U=s[6],Y=s[10],ce=s[14],G=s[3],de=s[7],Me=s[11],ae=s[15];return r[0]=a*w+o*S+l*I+c*G,r[4]=a*b+o*P+l*U+c*de,r[8]=a*T+o*k+l*Y+c*Me,r[12]=a*y+o*F+l*ce+c*ae,r[1]=f*w+h*S+u*I+d*G,r[5]=f*b+h*P+u*U+d*de,r[9]=f*T+h*k+u*Y+d*Me,r[13]=f*y+h*F+u*ce+d*ae,r[2]=p*w+g*S+v*I+m*G,r[6]=p*b+g*P+v*U+m*de,r[10]=p*T+g*k+v*Y+m*Me,r[14]=p*y+g*F+v*ce+m*ae,r[3]=_*w+M*S+x*I+E*G,r[7]=_*b+M*P+x*U+E*de,r[11]=_*T+M*k+x*Y+E*Me,r[15]=_*y+M*F+x*ce+E*ae,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],d=e[14],p=e[3],g=e[7],v=e[11],m=e[15];return p*(+r*l*h-s*c*h-r*o*u+i*c*u+s*o*d-i*l*d)+g*(+n*l*d-n*c*u+r*a*u-s*a*d+s*c*f-r*l*f)+v*(+n*c*h-n*o*d-r*a*h+i*a*d+r*o*f-i*c*f)+m*(-s*o*f-n*l*h+n*o*u+s*a*h-i*a*u+i*l*f)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],d=e[11],p=e[12],g=e[13],v=e[14],m=e[15],_=h*v*c-g*u*c+g*l*d-o*v*d-h*l*m+o*u*m,M=p*u*c-f*v*c-p*l*d+a*v*d+f*l*m-a*u*m,x=f*g*c-p*h*c+p*o*d-a*g*d-f*o*m+a*h*m,E=p*h*l-f*g*l-p*o*u+a*g*u+f*o*v-a*h*v,w=n*_+i*M+s*x+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/w;return e[0]=_*b,e[1]=(g*u*r-h*v*r-g*s*d+i*v*d+h*s*m-i*u*m)*b,e[2]=(o*v*r-g*l*r+g*s*c-i*v*c-o*s*m+i*l*m)*b,e[3]=(h*l*r-o*u*r-h*s*c+i*u*c+o*s*d-i*l*d)*b,e[4]=M*b,e[5]=(f*v*r-p*u*r+p*s*d-n*v*d-f*s*m+n*u*m)*b,e[6]=(p*l*r-a*v*r-p*s*c+n*v*c+a*s*m-n*l*m)*b,e[7]=(a*u*r-f*l*r+f*s*c-n*u*c-a*s*d+n*l*d)*b,e[8]=x*b,e[9]=(p*h*r-f*g*r-p*i*d+n*g*d+f*i*m-n*h*m)*b,e[10]=(a*g*r-p*o*r+p*i*c-n*g*c-a*i*m+n*o*m)*b,e[11]=(f*o*r-a*h*r-f*i*c+n*h*c+a*i*d-n*o*d)*b,e[12]=E*b,e[13]=(f*g*s-p*h*s+p*i*u-n*g*u-f*i*v+n*h*v)*b,e[14]=(p*o*s-a*g*s-p*i*l+n*g*l+a*i*v-n*o*v)*b,e[15]=(a*h*s-f*o*s+f*i*l-n*h*l-a*i*u+n*o*u)*b,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,f=a+a,h=o+o,u=r*c,d=r*f,p=r*h,g=a*f,v=a*h,m=o*h,_=l*c,M=l*f,x=l*h,E=i.x,w=i.y,b=i.z;return s[0]=(1-(g+m))*E,s[1]=(d+x)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(u+m))*w,s[6]=(v+_)*w,s[7]=0,s[8]=(p+M)*b,s[9]=(v-_)*b,s[10]=(1-(u+g))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=vo.set(s[0],s[1],s[2]).length(),a=vo.set(s[4],s[5],s[6]).length(),o=vo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],As.copy(this);let c=1/r,f=1/a,h=1/o;return As.elements[0]*=c,As.elements[1]*=c,As.elements[2]*=c,As.elements[4]*=f,As.elements[5]*=f,As.elements[6]*=f,As.elements[8]*=h,As.elements[9]*=h,As.elements[10]*=h,n.setFromRotationMatrix(As),i.x=r,i.y=a,i.z=o,this}makePerspective(e,n,i,s,r,a,o=Ys){let l=this.elements,c=2*r/(n-e),f=2*r/(i-s),h=(n+e)/(n-e),u=(i+s)/(i-s),d,p;if(o===Ys)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===$l)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=Ys){let l=this.elements,c=1/(n-e),f=1/(i-s),h=1/(a-r),u=(n+e)*c,d=(i+s)*f,p,g;if(o===Ys)p=(a+r)*h,g=-2*h;else if(o===$l)p=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},vo=new W,As=new un,hb=new W(0,0,0),ub=new W(1,1,1),Vr=new W,Pf=new W,Zi=new W,k1=new un,F1=new Is,Ji=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return k1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(k1,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return F1.setFromEuler(this),this.setFromQuaternion(F1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var Do=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},db=0,U1=new W,xo=new Is,gr=new un,If=new W,Fl=new W,pb=new W,mb=new Is,B1=new W(1,0,0),N1=new W(0,1,0),O1=new W(0,0,1),z1={type:"added"},gb={type:"removed"},yo={type:"childadded",child:null},qp={type:"childremoved",child:null},Fn=class t extends Sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:db++}),this.uuid=Pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new W,n=new Ji,i=new Is,s=new W(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new un},normalMatrix:{value:new Ht}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return xo.setFromAxisAngle(e,n),this.quaternion.multiply(xo),this}rotateOnWorldAxis(e,n){return xo.setFromAxisAngle(e,n),this.quaternion.premultiply(xo),this}rotateX(e){return this.rotateOnAxis(B1,e)}rotateY(e){return this.rotateOnAxis(N1,e)}rotateZ(e){return this.rotateOnAxis(O1,e)}translateOnAxis(e,n){return U1.copy(e).applyQuaternion(this.quaternion),this.position.add(U1.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(B1,e)}translateY(e){return this.translateOnAxis(N1,e)}translateZ(e){return this.translateOnAxis(O1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gr.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?If.copy(e):If.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gr.lookAt(Fl,If,this.up):gr.lookAt(If,Fl,this.up),this.quaternion.setFromRotationMatrix(gr),s&&(gr.extractRotation(s.matrixWorld),xo.setFromRotationMatrix(gr),this.quaternion.premultiply(xo.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(z1),yo.child=e,this.dispatchEvent(yo),yo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(gb),qp.child=e,this.dispatchEvent(qp),qp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gr.multiply(e.parent.matrixWorld)),e.applyMatrix4(gr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(z1),yo.child=e,this.dispatchEvent(yo),yo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fl,e,pb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fl,mb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?{min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}:void 0,boundingSphere:o.boundingSphere?{radius:o.boundingSphere.radius,center:o.boundingSphere.center.toArray()}:void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),h=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Fn.DEFAULT_UP=new W(0,1,0);Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Es=new W,vr=new W,Xp=new W,xr=new W,Mo=new W,_o=new W,V1=new W,$p=new W,Yp=new W,Kp=new W,Zp=new hn,jp=new hn,Jp=new hn,yr=class t{constructor(e=new W,n=new W,i=new W){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),Es.subVectors(e,n),s.cross(Es);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){Es.subVectors(s,n),vr.subVectors(i,n),Xp.subVectors(e,n);let a=Es.dot(Es),o=Es.dot(vr),l=Es.dot(Xp),c=vr.dot(vr),f=vr.dot(Xp),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-o*f)*u,p=(a*f-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,xr)===null?!1:xr.x>=0&&xr.y>=0&&xr.x+xr.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,xr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xr.x),l.addScaledVector(a,xr.y),l.addScaledVector(o,xr.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return Zp.setScalar(0),jp.setScalar(0),Jp.setScalar(0),Zp.fromBufferAttribute(e,n),jp.fromBufferAttribute(e,i),Jp.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Zp,r.x),a.addScaledVector(jp,r.y),a.addScaledVector(Jp,r.z),a}static isFrontFacing(e,n,i,s){return Es.subVectors(i,n),vr.subVectors(e,n),Es.cross(vr).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Es.subVectors(this.c,this.b),vr.subVectors(this.a,this.b),Es.cross(vr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;Mo.subVectors(s,i),_o.subVectors(r,i),$p.subVectors(e,i);let l=Mo.dot($p),c=_o.dot($p);if(l<=0&&c<=0)return n.copy(i);Yp.subVectors(e,s);let f=Mo.dot(Yp),h=_o.dot(Yp);if(f>=0&&h<=f)return n.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),n.copy(i).addScaledVector(Mo,a);Kp.subVectors(e,r);let d=Mo.dot(Kp),p=_o.dot(Kp);if(p>=0&&d<=p)return n.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),n.copy(i).addScaledVector(_o,o);let v=f*p-d*h;if(v<=0&&h-f>=0&&d-p>=0)return V1.subVectors(r,s),o=(h-f)/(h-f+(d-p)),n.copy(s).addScaledVector(V1,o);let m=1/(v+g+u);return a=g*m,o=u*m,n.copy(i).addScaledVector(Mo,a).addScaledVector(_o,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gr={h:0,s:0,l:0},Lf={h:0,s:0,l:0};function Qp(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var ht=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,s=Qt.workingColorSpace){return this.r=e,this.g=n,this.b=i,Qt.toWorkingColorSpace(this,s),this}setHSL(e,n,i,s=Qt.workingColorSpace){if(e=zm(e,1),n=Yt(n,0,1),i=Yt(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=Qp(a,r,e+1/3),this.g=Qp(a,r,e),this.b=Qp(a,r,e-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(e,n=an){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=an){let i=qv[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}copyLinearToSRGB(e){return this.r=Co(e.r),this.g=Co(e.g),this.b=Co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return Qt.fromWorkingColorSpace(yi.copy(this),e),Math.round(Yt(yi.r*255,0,255))*65536+Math.round(Yt(yi.g*255,0,255))*256+Math.round(Yt(yi.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Qt.workingColorSpace){Qt.fromWorkingColorSpace(yi.copy(this),n);let i=yi.r,s=yi.g,r=yi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,n=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(yi.copy(this),n),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=an){Qt.fromWorkingColorSpace(yi.copy(this),e);let n=yi.r,i=yi.g,s=yi.b;return e!==an?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Gr),this.setHSL(Gr.h+e,Gr.s+n,Gr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Gr),e.getHSL(Lf);let i=Gl(Gr.h,Lf.h,n),s=Gl(Gr.s,Lf.s,n),r=Gl(Gr.l,Lf.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new ht;ht.NAMES=qv;var vb=0,Js=class extends Sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vb++}),this.uuid=Pa(),this.name="",this.type="Material",this.blending=Rs,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=nh,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ma,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(i.blending=this.blending),this.side!==Cs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==th&&(i.blendSrc=this.blendSrc),this.blendDst!==nh&&(i.blendDst=this.blendDst),this.blendEquation!==Ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ma&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dm&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ya&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ya&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ya&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gt=class extends Js{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Cm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kn=new W,Df=new Fe,xb=0,kn=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xb++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=pm,this.updateRanges=[],this.gpuType=Us,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Df.fromBufferAttribute(this,n),Df.applyMatrix3(e),this.setXY(n,Df.x,Df.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Kn.fromBufferAttribute(this,n),Kn.applyMatrix3(e),this.setXYZ(n,Kn.x,Kn.y,Kn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Kn.fromBufferAttribute(this,n),Kn.applyMatrix4(e),this.setXYZ(n,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Kn.fromBufferAttribute(this,n),Kn.applyNormalMatrix(e),this.setXYZ(n,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Kn.fromBufferAttribute(this,n),Kn.transformDirection(e),this.setXYZ(n,Kn.x,Kn.y,Kn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Ao(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Ei(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Ao(n,this.array)),n}setX(e,n){return this.normalized&&(n=Ei(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Ao(n,this.array)),n}setY(e,n){return this.normalized&&(n=Ei(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Ao(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Ei(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Ao(n,this.array)),n}setW(e,n){return this.normalized&&(n=Ei(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Ei(n,this.array),i=Ei(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=Ei(n,this.array),i=Ei(i,this.array),s=Ei(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=Ei(n,this.array),i=Ei(i,this.array),s=Ei(s,this.array),r=Ei(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pm&&(e.usage=this.usage),e}};var Kl=class extends kn{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Zl=class extends kn{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var At=class extends kn{constructor(e,n,i){super(new Float32Array(e),n,i)}},yb=0,ls=new un,em=new Fn,bo=new W,ji=new Zs,Ul=new Zs,ai=new W,Ot=class t extends Sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yb++}),this.uuid=Pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vm(e)?Zl:Kl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ls.makeRotationFromQuaternion(e),this.applyMatrix4(ls),this}rotateX(e){return ls.makeRotationX(e),this.applyMatrix4(ls),this}rotateY(e){return ls.makeRotationY(e),this.applyMatrix4(ls),this}rotateZ(e){return ls.makeRotationZ(e),this.applyMatrix4(ls),this}translate(e,n,i){return ls.makeTranslation(e,n,i),this.applyMatrix4(ls),this}scale(e,n,i){return ls.makeScale(e,n,i),this.applyMatrix4(ls),this}lookAt(e){return em.lookAt(e),em.updateMatrix(),this.applyMatrix4(em.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bo).negate(),this.translate(bo.x,bo.y,bo.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];ji.setFromBufferAttribute(r),this.morphTargetsRelative?(ai.addVectors(this.boundingBox.min,ji.min),this.boundingBox.expandByPoint(ai),ai.addVectors(this.boundingBox.max,ji.max),this.boundingBox.expandByPoint(ai)):(this.boundingBox.expandByPoint(ji.min),this.boundingBox.expandByPoint(ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(ji.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];Ul.setFromBufferAttribute(o),this.morphTargetsRelative?(ai.addVectors(ji.min,Ul.min),ji.expandByPoint(ai),ai.addVectors(ji.max,Ul.max),ji.expandByPoint(ai)):(ji.expandByPoint(Ul.min),ji.expandByPoint(Ul.max))}ji.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ai.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ai));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ai.fromBufferAttribute(o,c),l&&(bo.fromBufferAttribute(e,c),ai.add(bo)),s=Math.max(s,i.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<i.count;T++)o[T]=new W,l[T]=new W;let c=new W,f=new W,h=new W,u=new Fe,d=new Fe,p=new Fe,g=new W,v=new W;function m(T,y,S){c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,y),h.fromBufferAttribute(i,S),u.fromBufferAttribute(r,T),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,S),f.sub(c),h.sub(c),d.sub(u),p.sub(u);let P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(g.copy(f).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(P),v.copy(h).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(P),o[T].add(g),o[y].add(g),o[S].add(g),l[T].add(v),l[y].add(v),l[S].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,y=_.length;T<y;++T){let S=_[T],P=S.start,k=S.count;for(let F=P,I=P+k;F<I;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new W,x=new W,E=new W,w=new W;function b(T){E.fromBufferAttribute(s,T),w.copy(E);let y=o[T];M.copy(y),M.sub(E.multiplyScalar(E.dot(y))).normalize(),x.crossVectors(w,y);let P=x.dot(l[T])<0?-1:1;a.setXYZW(T,M.x,M.y,M.z,P)}for(let T=0,y=_.length;T<y;++T){let S=_[T],P=S.start,k=S.count;for(let F=P,I=P+k;F<I;F+=3)b(e.getX(F+0)),b(e.getX(F+1)),b(e.getX(F+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new kn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,f=new W,h=new W;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),g=e.getX(u+1),v=e.getX(u+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,g),a.fromBufferAttribute(n,v),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),o.add(f),l.add(f),c.add(f),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)ai.fromBufferAttribute(e,n),ai.normalize(),e.setXYZ(n,ai.x,ai.y,ai.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),d=0,p=0;for(let g=0,v=l.length;g<v;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*f;for(let m=0;m<f;m++)u[p++]=c[d++]}return new kn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=e(u,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let r=e.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},G1=new un,va=new _a,kf=new js,H1=new W,Ff=new W,Uf=new W,Bf=new W,tm=new W,Nf=new W,W1=new W,Of=new W,Ut=class extends Fn{constructor(e=new Ot,n=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Nf.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],h=r[l];f!==0&&(tm.fromBufferAttribute(h,e),a?Nf.addScaledVector(tm,f):Nf.addScaledVector(tm.sub(n),f))}n.add(Nf)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kf.copy(i.boundingSphere),kf.applyMatrix4(r),va.copy(e.ray).recast(e.near),!(kf.containsPoint(va.origin)===!1&&(va.intersectSphere(kf,H1)===null||va.origin.distanceToSquared(H1)>(e.far-e.near)**2))&&(G1.copy(r).invert(),va.copy(e.ray).applyMatrix4(G1),!(i.boundingBox!==null&&va.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,va)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let v=u[p],m=a[v.materialIndex],_=Math.max(v.start,d.start),M=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let x=_,E=M;x<E;x+=3){let w=o.getX(x),b=o.getX(x+1),T=o.getX(x+2);s=zf(this,m,e,i,c,f,h,w,b,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let v=p,m=g;v<m;v+=3){let _=o.getX(v),M=o.getX(v+1),x=o.getX(v+2);s=zf(this,a,e,i,c,f,h,_,M,x),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let v=u[p],m=a[v.materialIndex],_=Math.max(v.start,d.start),M=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let x=_,E=M;x<E;x+=3){let w=x,b=x+1,T=x+2;s=zf(this,m,e,i,c,f,h,w,b,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let v=p,m=g;v<m;v+=3){let _=v,M=v+1,x=v+2;s=zf(this,a,e,i,c,f,h,_,M,x),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}}};function Mb(t,e,n,i,s,r,a,o){let l;if(e.side===Pi?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Cs,o),l===null)return null;Of.copy(o),Of.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Of);return c<n.near||c>n.far?null:{distance:c,point:Of.clone(),object:t}}function zf(t,e,n,i,s,r,a,o,l,c){t.getVertexPosition(o,Ff),t.getVertexPosition(l,Uf),t.getVertexPosition(c,Bf);let f=Mb(t,e,n,i,Ff,Uf,Bf,W1);if(f){let h=new W;yr.getBarycoord(W1,Ff,Uf,Bf,h),s&&(f.uv=yr.getInterpolatedAttribute(s,o,l,c,h,new Fe)),r&&(f.uv1=yr.getInterpolatedAttribute(r,o,l,c,h,new Fe)),a&&(f.normal=yr.getInterpolatedAttribute(a,o,l,c,h,new W),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new W,materialIndex:0};yr.getNormal(Ff,Uf,Bf,u.normal),f.face=u,f.barycoord=h}return f}var cs=class t extends Ot{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,d=0;p("z","y","x",-1,-1,i,n,e,a,r,0),p("z","y","x",1,-1,i,n,-e,a,r,1),p("x","z","y",1,1,e,i,n,s,a,2),p("x","z","y",1,-1,e,i,-n,s,a,3),p("x","y","z",1,-1,e,n,i,s,r,4),p("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(h,2));function p(g,v,m,_,M,x,E,w,b,T,y){let S=x/b,P=E/T,k=x/2,F=E/2,I=w/2,U=b+1,Y=T+1,ce=0,G=0,de=new W;for(let Me=0;Me<Y;Me++){let ae=Me*P-F;for(let Ve=0;Ve<U;Ve++){let Ue=Ve*S-k;de[g]=Ue*_,de[v]=ae*M,de[m]=I,c.push(de.x,de.y,de.z),de[g]=0,de[v]=0,de[m]=w>0?1:-1,f.push(de.x,de.y,de.z),h.push(Ve/b),h.push(1-Me/T),ce+=1}}for(let Me=0;Me<T;Me++)for(let ae=0;ae<b;ae++){let Ve=u+ae+U*Me,Ue=u+ae+U*(Me+1),ne=u+(ae+1)+U*(Me+1),Se=u+(ae+1)+U*Me;l.push(Ve,Ue,Se),l.push(Ue,ne,Se),G+=6}o.addGroup(d,G,y),d+=G,u+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ia(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function _i(t){let e={};for(let n=0;n<t.length;n++){let i=Ia(t[n]);for(let s in i)e[s]=i[s]}return e}function _b(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Gm(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qt.workingColorSpace}var Er={clone:Ia,merge:_i},bb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bt=class extends Js{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bb,this.fragmentShader=Sb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ia(e.uniforms),this.uniformsGroups=_b(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},jl=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=Ys}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hr=new W,q1=new Fe,X1=new Fe,ti=class extends jl{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Po*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z),Hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hr.x,Hr.y).multiplyScalar(-e/Hr.z)}getViewSize(e,n){return this.getViewBounds(e,q1,X1),n.subVectors(X1,q1)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Eo*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},So=-90,wo=1,lh=class extends Fn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ti(So,wo,e,n);s.layers=this.layers,this.add(s);let r=new ti(So,wo,e,n);r.layers=this.layers,this.add(r);let a=new ti(So,wo,e,n);a.layers=this.layers,this.add(a);let o=new ti(So,wo,e,n);o.layers=this.layers,this.add(o);let l=new ti(So,wo,e,n);l.layers=this.layers,this.add(l);let c=new ti(So,wo,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(e===Ys)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$l)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,a),e.setRenderTarget(i,2,s),e.render(n,o),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(n,f),e.setRenderTarget(h,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Jl=class extends Ci{constructor(e=[],n=Ca,i,s,r,a,o,l,c,f){super(e,n,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ch=class extends Zn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Jl(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:oi}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cs(5,5,5),r=new Bt({name:"CubemapFromEquirect",uniforms:Ia(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pi,blending:Ds});r.uniforms.tEquirect.value=n;let a=new Ut(s,r),o=n.minFilter;return n.minFilter===hs&&(n.minFilter=oi),new lh(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},Ft=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wb={type:"move"},ko=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let v=n.getJointPose(g,i),m=this._getHandJoint(c,g);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wb)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}};var wr=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Fo=class extends Ci{constructor(e=null,n=1,i=1,s,r,a,o,l,c=Ni,f=Ni,h,u){super(null,a,o,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ba=class extends kn{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},To=new un,$1=new un,Vf=[],Y1=new Zs,Tb=new un,Bl=new Ut,Nl=new js,Ls=class extends Ut{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new ba(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Tb)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Zs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,To),Y1.copy(e.boundingBox).applyMatrix4(To),this.boundingBox.union(Y1)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new js),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,To),Nl.copy(e.boundingSphere).applyMatrix4(To),this.boundingSphere.union(Nl)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,n){let i=this.matrixWorld,s=this.count;if(Bl.geometry=this.geometry,Bl.material=this.material,Bl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nl.copy(this.boundingSphere),Nl.applyMatrix4(i),e.ray.intersectsSphere(Nl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,To),$1.multiplyMatrices(i,To),Bl.matrixWorld=$1,Bl.raycast(e,Vf);for(let a=0,o=Vf.length;a<o;a++){let l=Vf[a];l.instanceId=r,l.object=this,n.push(l)}Vf.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fo(new Float32Array(s*this.count),s,this.count,eu,Us));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nm=new W,Ab=new W,Eb=new Ht,$s=class{constructor(e=new W(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=nm.subVectors(i,n).cross(Ab.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(nm),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||Eb.getNormalMatrix(e),s=this.coplanarPoint(nm).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xa=new js,Gf=new W,Uo=class{constructor(e=new $s,n=new $s,i=new $s,s=new $s,r=new $s,a=new $s){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ys){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],f=s[5],h=s[6],u=s[7],d=s[8],p=s[9],g=s[10],v=s[11],m=s[12],_=s[13],M=s[14],x=s[15];if(i[0].setComponents(l-r,u-c,v-d,x-m).normalize(),i[1].setComponents(l+r,u+c,v+d,x+m).normalize(),i[2].setComponents(l+a,u+f,v+p,x+_).normalize(),i[3].setComponents(l-a,u-f,v-p,x-_).normalize(),i[4].setComponents(l-o,u-h,v-g,x-M).normalize(),n===Ys)i[5].setComponents(l+o,u+h,v+g,x+M).normalize();else if(n===$l)i[5].setComponents(o,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xa)}intersectsSprite(e){return xa.center.set(0,0,0),xa.radius=.7071067811865476,xa.applyMatrix4(e.matrixWorld),this.intersectsSphere(xa)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Gf.x=s.normal.x>0?e.max.x:e.min.x,Gf.y=s.normal.y>0?e.max.y:e.min.y,Gf.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gf)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fs=class extends Js{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fh=new W,hh=new W,K1=new un,Ol=new _a,Hf=new js,im=new W,Z1=new W,Sa=class extends Fn{constructor(e=new Ot,n=new fs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)fh.fromBufferAttribute(n,s-1),hh.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=fh.distanceTo(hh);e.setAttribute("lineDistance",new At(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hf.copy(i.boundingSphere),Hf.applyMatrix4(s),Hf.radius+=r,e.ray.intersectsSphere(Hf)===!1)return;K1.copy(s).invert(),Ol.copy(e.ray).applyMatrix4(K1);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=d,v=p-1;g<v;g+=c){let m=f.getX(g),_=f.getX(g+1),M=Wf(this,e,Ol,l,m,_,g);M&&n.push(M)}if(this.isLineLoop){let g=f.getX(p-1),v=f.getX(d),m=Wf(this,e,Ol,l,g,v,p-1);m&&n.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,v=p-1;g<v;g+=c){let m=Wf(this,e,Ol,l,g,g+1,g);m&&n.push(m)}if(this.isLineLoop){let g=Wf(this,e,Ol,l,p-1,d,p-1);g&&n.push(g)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wf(t,e,n,i,s,r,a){let o=t.geometry.attributes.position;if(fh.fromBufferAttribute(o,s),hh.fromBufferAttribute(o,r),n.distanceSqToSegment(fh,hh,im,Z1)>i)return;im.applyMatrix4(t.matrixWorld);let c=e.ray.origin.distanceTo(im);if(!(c<e.near||c>e.far))return{distance:c,point:Z1.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}var j1=new W,J1=new W,wa=class extends Sa{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[];for(let s=0,r=n.count;s<r;s+=2)j1.fromBufferAttribute(n,s),J1.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+j1.distanceTo(J1);e.setAttribute("lineDistance",new At(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ql=class extends Sa{constructor(e,n){super(e,n),this.isLineLoop=!0,this.type="LineLoop"}},uh=class extends Js{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Q1=new un,mm=new _a,qf=new js,Xf=new W,ec=class extends Fn{constructor(e=new Ot,n=new uh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qf.copy(i.boundingSphere),qf.applyMatrix4(s),qf.radius+=r,e.ray.intersectsSphere(qf)===!1)return;Q1.copy(s).invert(),mm.copy(e.ray).applyMatrix4(Q1);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,g=d;p<g;p++){let v=c.getX(p);Xf.fromBufferAttribute(h,v),ev(Xf,v,l,s,e,n,this)}}else{let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=u,g=d;p<g;p++)Xf.fromBufferAttribute(h,p),ev(Xf,p,l,s,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ev(t,e,n,i,s,r,a){let o=mm.distanceSqToPoint(t);if(o<n){let l=new W;mm.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Cn=class extends Ci{constructor(e,n,i,s,r,a,o,l,c){super(e,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},tc=class extends Ci{constructor(e,n,i=Yr,s,r,a,o=Ni,l=Ni,c,f=Ro){if(f!==Ro&&f!==Xo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}};var Bo=class t extends Ot{constructor(e=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],p=0,g=[],v=i/2,m=0;_(),a===!1&&(e>0&&M(!0),n>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new At(h,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(d,2));function _(){let x=new W,E=new W,w=0,b=(n-e)/i;for(let T=0;T<=r;T++){let y=[],S=T/r,P=S*(n-e)+e;for(let k=0;k<=s;k++){let F=k/s,I=F*l+o,U=Math.sin(I),Y=Math.cos(I);E.x=P*U,E.y=-S*i+v,E.z=P*Y,h.push(E.x,E.y,E.z),x.set(U,b,Y).normalize(),u.push(x.x,x.y,x.z),d.push(F,1-S),y.push(p++)}g.push(y)}for(let T=0;T<s;T++)for(let y=0;y<r;y++){let S=g[y][T],P=g[y+1][T],k=g[y+1][T+1],F=g[y][T+1];(e>0||y!==0)&&(f.push(S,P,F),w+=3),(n>0||y!==r-1)&&(f.push(P,k,F),w+=3)}c.addGroup(m,w,0),m+=w}function M(x){let E=p,w=new Fe,b=new W,T=0,y=x===!0?e:n,S=x===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,v*S,0),u.push(0,S,0),d.push(.5,.5),p++;let P=p;for(let k=0;k<=s;k++){let I=k/s*l+o,U=Math.cos(I),Y=Math.sin(I);b.x=y*Y,b.y=v*S,b.z=y*U,h.push(b.x,b.y,b.z),u.push(0,S,0),w.x=U*.5+.5,w.y=Y*.5*S+.5,d.push(w.x,w.y),p++}for(let k=0;k<s;k++){let F=E+k,I=P+k;x===!0?f.push(I,I+1,F):f.push(I+1,I,F),T+=3}c.addGroup(m,T,x===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nc=class t extends Bo{constructor(e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,n,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},dh=class t extends Ot{constructor(e=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new At(r,3)),this.setAttribute("normal",new At(r.slice(),3)),this.setAttribute("uv",new At(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new W,x=new W,E=new W;for(let w=0;w<n.length;w+=3)d(n[w+0],M),d(n[w+1],x),d(n[w+2],E),l(M,x,E,_)}function l(_,M,x,E){let w=E+1,b=[];for(let T=0;T<=w;T++){b[T]=[];let y=_.clone().lerp(x,T/w),S=M.clone().lerp(x,T/w),P=w-T;for(let k=0;k<=P;k++)k===0&&T===w?b[T][k]=y:b[T][k]=y.clone().lerp(S,k/P)}for(let T=0;T<w;T++)for(let y=0;y<2*(w-T)-1;y++){let S=Math.floor(y/2);y%2===0?(u(b[T][S+1]),u(b[T+1][S]),u(b[T][S])):(u(b[T][S+1]),u(b[T+1][S+1]),u(b[T+1][S]))}}function c(_){let M=new W;for(let x=0;x<r.length;x+=3)M.x=r[x+0],M.y=r[x+1],M.z=r[x+2],M.normalize().multiplyScalar(_),r[x+0]=M.x,r[x+1]=M.y,r[x+2]=M.z}function f(){let _=new W;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let x=v(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;a.push(x,1-E)}p(),h()}function h(){for(let _=0;_<a.length;_+=6){let M=a[_+0],x=a[_+2],E=a[_+4],w=Math.max(M,x,E),b=Math.min(M,x,E);w>.9&&b<.1&&(M<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,M){let x=_*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function p(){let _=new W,M=new W,x=new W,E=new W,w=new Fe,b=new Fe,T=new Fe;for(let y=0,S=0;y<r.length;y+=9,S+=6){_.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),w.set(a[S+0],a[S+1]),b.set(a[S+2],a[S+3]),T.set(a[S+4],a[S+5]),E.copy(_).add(M).add(x).divideScalar(3);let P=v(E);g(w,S+0,_,P),g(b,S+2,M,P),g(T,S+4,x,P)}}function g(_,M,x,E){E<0&&_.x===1&&(a[M]=_.x-1),x.x===0&&x.z===0&&(a[M]=E/2/Math.PI+.5)}function v(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var $f=new W,Yf=new W,sm=new W,Kf=new yr,ic=class extends Ot{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){let s=Math.pow(10,4),r=Math.cos(Eo*n),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],f=["a","b","c"],h=new Array(3),u={},d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:g,b:v,c:m}=Kf;if(g.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Kf.getNormal(sm),h[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,h[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let _=0;_<3;_++){let M=(_+1)%3,x=h[_],E=h[M],w=Kf[f[_]],b=Kf[f[M]],T=`${x}_${E}`,y=`${E}_${x}`;y in u&&u[y]?(sm.dot(u[y].normal)<=r&&(d.push(w.x,w.y,w.z),d.push(b.x,b.y,b.z)),u[y]=null):T in u||(u[T]={index0:c[_],index1:c[M],normal:sm.clone()})}}for(let p in u)if(u[p]){let{index0:g,index1:v}=u[p];$f.fromBufferAttribute(o,g),Yf.fromBufferAttribute(o,v),d.push($f.x,$f.y,$f.z),d.push(Yf.x,Yf.y,Yf.z)}this.setAttribute("position",new At(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Qi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],u=i[s+1]-f,d=(a-f)/u;return(s+d)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new Fe:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new W,s=[],r=[],a=[],o=new W,l=new un;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Yt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(n===!0){let d=Math.acos(Yt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},No=class extends Qi{constructor(e=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new Fe){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*f-d*h+this.aX,c=u*h+d*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ph=class extends No{constructor(e,n,i,s,r,a){super(e,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hm(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+h)+(l-o)/h;u*=f,d*=f,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var Zf=new W,rm=new Hm,am=new Hm,om=new Hm,Oo=class extends Qi{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new W){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Zf.subVectors(s[0],s[1]).add(s[0]),c=Zf);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Zf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Zf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d);g<1e-4&&(g=1),p<1e-4&&(p=g),v<1e-4&&(v=g),rm.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,p,g,v),am.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,p,g,v),om.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,p,g,v)}else this.curveType==="catmullrom"&&(rm.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),am.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),om.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return i.set(rm.calc(l),am.calc(l),om.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tv(t,e,n,i,s){let r=(i-e)*.5,a=(s-n)*.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function Cb(t,e){let n=1-t;return n*n*e}function Rb(t,e){return 2*(1-t)*t*e}function Pb(t,e){return t*t*e}function Hl(t,e,n,i){return Cb(t,e)+Rb(t,n)+Pb(t,i)}function Ib(t,e){let n=1-t;return n*n*n*e}function Lb(t,e){let n=1-t;return 3*n*n*t*e}function Db(t,e){return 3*(1-t)*t*t*e}function kb(t,e){return t*t*t*e}function Wl(t,e,n,i,s){return Ib(t,e)+Lb(t,n)+Db(t,i)+kb(t,s)}var sc=class extends Qi{constructor(e=new Fe,n=new Fe,i=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new Fe){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Wl(e,s.x,r.x,a.x,o.x),Wl(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mh=class extends Qi{constructor(e=new W,n=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new W){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Wl(e,s.x,r.x,a.x,o.x),Wl(e,s.y,r.y,a.y,o.y),Wl(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rc=class extends Qi{constructor(e=new Fe,n=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Fe){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Fe){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gh=class extends Qi{constructor(e=new W,n=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new W){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new W){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends Qi{constructor(e=new Fe,n=new Fe,i=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Fe){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Hl(e,s.x,r.x,a.x),Hl(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oc=class extends Qi{constructor(e=new W,n=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new W){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Hl(e,s.x,r.x,a.x),Hl(e,s.y,r.y,a.y),Hl(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends Qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Fe){let i=n,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(tv(o,l.x,c.x,f.x,h.x),tv(o,l.y,c.y,f.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new Fe().fromArray(s))}return this}},vh=Object.freeze({__proto__:null,ArcCurve:ph,CatmullRomCurve3:Oo,CubicBezierCurve:sc,CubicBezierCurve3:mh,EllipseCurve:No,LineCurve:rc,LineCurve3:gh,QuadraticBezierCurve:ac,QuadraticBezierCurve3:oc,SplineCurve:lc}),xh=class extends Qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vh[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(n.push(f),i=f)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(new vh[s.type]().fromJSON(s))}return this}},cc=class extends xh{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new rc(this.currentPoint.clone(),new Fe(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,s){let r=new ac(this.currentPoint.clone(),new Fe(e,n),new Fe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,n,i,s,r,a){let o=new sc(this.currentPoint.clone(),new Fe(e,n),new Fe(i,s),new Fe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new lc(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,s,r,a),this}absarc(e,n,i,s,r,a){return this.absellipse(e,n,i,i,s,r,a),this}ellipse(e,n,i,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,n+f,i,s,r,a,o,l),this}absellipse(e,n,i,s,r,a,o,l){let c=new No(e,n,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},es=class extends cc{constructor(e){super(e),this.uuid=Pa(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(new cc().fromJSON(s))}return this}};function Fb(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=Xv(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=zb(t,e,r,n)),t.length>80*n){o=1/0,l=1/0;let f=-1/0,h=-1/0;for(let u=n;u<s;u+=n){let d=t[u],p=t[u+1];d<o&&(o=d),p<l&&(l=p),d>f&&(f=d),p>h&&(h=p)}c=Math.max(f-o,h-l),c=c!==0?32767/c:0}return fc(r,a,n,o,l,c,0),a}function Xv(t,e,n,i,s){let r;if(s===jb(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=nv(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=nv(a/i|0,t[a],t[a+1],r);return r&&zo(r,r.next)&&(uc(r),r=r.next),r}function Ta(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(zo(n,n.next)||On(n.prev,n,n.next)===0)){if(uc(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function fc(t,e,n,i,s,r,a){if(!t)return;!a&&r&&qb(t,i,s,r);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(r?Bb(t,i,s,r):Ub(t)){e.push(l.i,t.i,c.i),uc(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=Nb(Ta(t),e),fc(t,e,n,i,s,r,2)):a===2&&Ob(t,e,n,i,s,r):fc(Ta(t),e,n,i,s,r,1);break}}}function Ub(t){let e=t.prev,n=t,i=t.next;if(On(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,c=i.y,f=Math.min(s,r,a),h=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=f&&p.x<=u&&p.y>=h&&p.y<=d&&Vl(s,o,r,l,a,c,p.x,p.y)&&On(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Bb(t,e,n,i){let s=t.prev,r=t,a=t.next;if(On(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,h=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(f,h,u),g=Math.max(o,l,c),v=Math.max(f,h,u),m=gm(d,p,e,n,i),_=gm(g,v,e,n,i),M=t.prevZ,x=t.nextZ;for(;M&&M.z>=m&&x&&x.z<=_;){if(M.x>=d&&M.x<=g&&M.y>=p&&M.y<=v&&M!==s&&M!==a&&Vl(o,f,l,h,c,u,M.x,M.y)&&On(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=d&&x.x<=g&&x.y>=p&&x.y<=v&&x!==s&&x!==a&&Vl(o,f,l,h,c,u,x.x,x.y)&&On(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=g&&M.y>=p&&M.y<=v&&M!==s&&M!==a&&Vl(o,f,l,h,c,u,M.x,M.y)&&On(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=g&&x.y>=p&&x.y<=v&&x!==s&&x!==a&&Vl(o,f,l,h,c,u,x.x,x.y)&&On(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Nb(t,e){let n=t;do{let i=n.prev,s=n.next.next;!zo(i,s)&&Yv(i,n,n.next,s)&&hc(i,s)&&hc(s,i)&&(e.push(i.i,n.i,s.i),uc(n),uc(n.next),n=t=s),n=n.next}while(n!==t);return Ta(n)}function Ob(t,e,n,i,s,r){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Yb(a,o)){let l=Kv(a,o);a=Ta(a,a.next),l=Ta(l,l.next),fc(a,e,n,i,s,r,0),fc(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function zb(t,e,n,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,c=Xv(t,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push($b(c))}s.sort(Vb);for(let r=0;r<s.length;r++)n=Gb(s[r],n);return n}function Vb(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}return n}function Gb(t,e){let n=Hb(t,e);if(!n)return e;let i=Kv(n,t);return Ta(i,i.next),Ta(n,n.next)}function Hb(t,e){let n=e,i=t.x,s=t.y,r=-1/0,a;if(zo(t,n))return n;do{if(zo(t,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let h=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>r&&(r=h,a=n.x<n.next.x?n:n.next,h===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&$v(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let h=Math.abs(s-n.y)/(i-n.x);hc(n,t)&&(h<f||h===f&&(n.x>a.x||n.x===a.x&&Wb(a,n)))&&(a=n,f=h)}n=n.next}while(n!==o);return a}function Wb(t,e){return On(t.prev,t,e.prev)<0&&On(e.next,t,t.next)<0}function qb(t,e,n,i){let s=t;do s.z===0&&(s.z=gm(s.x,s.y,e,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,Xb(s)}function Xb(t){let e,n=1;do{let i=t,s;t=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:t=s,s.prevZ=r,r=s;i=a}r.nextZ=null,n*=2}while(e>1);return t}function gm(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function $b(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function $v(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Vl(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&$v(t,e,n,i,s,r,a,o)}function Yb(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Kb(t,e)&&(hc(t,e)&&hc(e,t)&&Zb(t,e)&&(On(t.prev,t,e.prev)||On(t,e.prev,e))||zo(t,e)&&On(t.prev,t,t.next)>0&&On(e.prev,e,e.next)>0)}function On(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function zo(t,e){return t.x===e.x&&t.y===e.y}function Yv(t,e,n,i){let s=Jf(On(t,e,n)),r=Jf(On(t,e,i)),a=Jf(On(n,i,t)),o=Jf(On(n,i,e));return!!(s!==r&&a!==o||s===0&&jf(t,n,e)||r===0&&jf(t,i,e)||a===0&&jf(n,t,i)||o===0&&jf(n,e,i))}function jf(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Jf(t){return t>0?1:t<0?-1:0}function Kb(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Yv(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function hc(t,e){return On(t.prev,t,t.next)<0?On(t,e,t.next)>=0&&On(t,t.prev,e)>=0:On(t,e,t.prev)<0||On(t,t.next,e)<0}function Zb(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Kv(t,e){let n=vm(t.i,t.x,t.y),i=vm(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function nv(t,e,n,i){let s=vm(t,e,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function uc(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function vm(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jb(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}var xm=class{static triangulate(e,n,i=2){return Fb(e,n,i)}},Ks=class t{static area(e){let n=e.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],s=[],r=[];iv(e),sv(i,e);let a=e.length;n.forEach(iv);for(let l=0;l<n.length;l++)s.push(a),a+=n[l].length,sv(i,n[l]);let o=xm.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function iv(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function sv(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var Tr=class t extends Ot{constructor(e=new es([new Fe(.5,.5),new Fe(-.5,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new At(s,3)),this.setAttribute("uv",new At(r,2)),this.computeVertexNormals();function a(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,f=n.steps!==void 0?n.steps:1,h=n.depth!==void 0?n.depth:1,u=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:d-.1,g=n.bevelOffset!==void 0?n.bevelOffset:0,v=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,_=n.UVGenerator!==void 0?n.UVGenerator:Jb,M,x=!1,E,w,b,T;m&&(M=m.getSpacedPoints(f),x=!0,u=!1,E=m.computeFrenetFrames(f,!1),w=new W,b=new W,T=new W),u||(v=0,d=0,p=0,g=0);let y=o.extractPoints(c),S=y.shape,P=y.holes;if(!Ks.isClockWise(S)){S=S.reverse();for(let R=0,z=P.length;R<z;R++){let X=P[R];Ks.isClockWise(X)&&(P[R]=X.reverse())}}function F(R){let X=10000000000000001e-36,ie=R[0];for(let fe=1;fe<=R.length;fe++){let Te=fe%R.length,ye=R[Te],D=ye.x-ie.x,C=ye.y-ie.y,ee=D*D+C*C,ve=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(ie.x),Math.abs(ie.y)),we=X*ve*ve;if(ee<=we){R.splice(Te,1),fe--;continue}ie=ye}}F(S),P.forEach(F);let I=P.length,U=S;for(let R=0;R<I;R++){let z=P[R];S=S.concat(z)}function Y(R,z,X){return z||console.error("THREE.ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(z,X)}let ce=S.length;function G(R,z,X){let ie,fe,Te,ye=R.x-z.x,D=R.y-z.y,C=X.x-R.x,ee=X.y-R.y,ve=ye*ye+D*D,we=ye*ee-D*C;if(Math.abs(we)>Number.EPSILON){let ue=Math.sqrt(ve),je=Math.sqrt(C*C+ee*ee),me=z.x-D/ue,Je=z.y+ye/ue,dt=X.x-ee/je,Le=X.y+C/je,We=((dt-me)*ee-(Le-Je)*C)/(ye*ee-D*C);ie=me+ye*We-R.x,fe=Je+D*We-R.y;let at=ie*ie+fe*fe;if(at<=2)return new Fe(ie,fe);Te=Math.sqrt(at/2)}else{let ue=!1;ye>Number.EPSILON?C>Number.EPSILON&&(ue=!0):ye<-Number.EPSILON?C<-Number.EPSILON&&(ue=!0):Math.sign(D)===Math.sign(ee)&&(ue=!0),ue?(ie=-D,fe=ye,Te=Math.sqrt(ve)):(ie=ye,fe=D,Te=Math.sqrt(ve/2))}return new Fe(ie/Te,fe/Te)}let de=[];for(let R=0,z=U.length,X=z-1,ie=R+1;R<z;R++,X++,ie++)X===z&&(X=0),ie===z&&(ie=0),de[R]=G(U[R],U[X],U[ie]);let Me=[],ae,Ve=de.concat();for(let R=0,z=I;R<z;R++){let X=P[R];ae=[];for(let ie=0,fe=X.length,Te=fe-1,ye=ie+1;ie<fe;ie++,Te++,ye++)Te===fe&&(Te=0),ye===fe&&(ye=0),ae[ie]=G(X[ie],X[Te],X[ye]);Me.push(ae),Ve=Ve.concat(ae)}let Ue;if(v===0)Ue=Ks.triangulateShape(U,P);else{let R=[],z=[];for(let X=0;X<v;X++){let ie=X/v,fe=d*Math.cos(ie*Math.PI/2),Te=p*Math.sin(ie*Math.PI/2)+g;for(let ye=0,D=U.length;ye<D;ye++){let C=Y(U[ye],de[ye],Te);it(C.x,C.y,-fe),ie===0&&R.push(C)}for(let ye=0,D=I;ye<D;ye++){let C=P[ye];ae=Me[ye];let ee=[];for(let ve=0,we=C.length;ve<we;ve++){let ue=Y(C[ve],ae[ve],Te);it(ue.x,ue.y,-fe),ie===0&&ee.push(ue)}ie===0&&z.push(ee)}}Ue=Ks.triangulateShape(R,z)}let ne=Ue.length,Se=p+g;for(let R=0;R<ce;R++){let z=u?Y(S[R],Ve[R],Se):S[R];x?(b.copy(E.normals[0]).multiplyScalar(z.x),w.copy(E.binormals[0]).multiplyScalar(z.y),T.copy(M[0]).add(b).add(w),it(T.x,T.y,T.z)):it(z.x,z.y,0)}for(let R=1;R<=f;R++)for(let z=0;z<ce;z++){let X=u?Y(S[z],Ve[z],Se):S[z];x?(b.copy(E.normals[R]).multiplyScalar(X.x),w.copy(E.binormals[R]).multiplyScalar(X.y),T.copy(M[R]).add(b).add(w),it(T.x,T.y,T.z)):it(X.x,X.y,h/f*R)}for(let R=v-1;R>=0;R--){let z=R/v,X=d*Math.cos(z*Math.PI/2),ie=p*Math.sin(z*Math.PI/2)+g;for(let fe=0,Te=U.length;fe<Te;fe++){let ye=Y(U[fe],de[fe],ie);it(ye.x,ye.y,h+X)}for(let fe=0,Te=P.length;fe<Te;fe++){let ye=P[fe];ae=Me[fe];for(let D=0,C=ye.length;D<C;D++){let ee=Y(ye[D],ae[D],ie);x?it(ee.x,ee.y+M[f-1].y,M[f-1].x+X):it(ee.x,ee.y,h+X)}}}ke(),Ee();function ke(){let R=s.length/3;if(u){let z=0,X=ce*z;for(let ie=0;ie<ne;ie++){let fe=Ue[ie];$(fe[2]+X,fe[1]+X,fe[0]+X)}z=f+v*2,X=ce*z;for(let ie=0;ie<ne;ie++){let fe=Ue[ie];$(fe[0]+X,fe[1]+X,fe[2]+X)}}else{for(let z=0;z<ne;z++){let X=Ue[z];$(X[2],X[1],X[0])}for(let z=0;z<ne;z++){let X=Ue[z];$(X[0]+ce*f,X[1]+ce*f,X[2]+ce*f)}}i.addGroup(R,s.length/3-R,0)}function Ee(){let R=s.length/3,z=0;He(U,z),z+=U.length;for(let X=0,ie=P.length;X<ie;X++){let fe=P[X];He(fe,z),z+=fe.length}i.addGroup(R,s.length/3-R,1)}function He(R,z){let X=R.length;for(;--X>=0;){let ie=X,fe=X-1;fe<0&&(fe=R.length-1);for(let Te=0,ye=f+v*2;Te<ye;Te++){let D=ce*Te,C=ce*(Te+1),ee=z+ie+D,ve=z+fe+D,we=z+fe+C,ue=z+ie+C;Pe(ee,ve,we,ue)}}}function it(R,z,X){l.push(R),l.push(z),l.push(X)}function $(R,z,X){K(R),K(z),K(X);let ie=s.length/3,fe=_.generateTopUV(i,s,ie-3,ie-2,ie-1);ge(fe[0]),ge(fe[1]),ge(fe[2])}function Pe(R,z,X,ie){K(R),K(z),K(ie),K(z),K(X),K(ie);let fe=s.length/3,Te=_.generateSideWallUV(i,s,fe-6,fe-3,fe-2,fe-1);ge(Te[0]),ge(Te[1]),ge(Te[3]),ge(Te[1]),ge(Te[2]),ge(Te[3])}function K(R){s.push(l[R*3+0]),s.push(l[R*3+1]),s.push(l[R*3+2])}function ge(R){r.push(R.x),r.push(R.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return Qb(n,i,e)}static fromJSON(e,n){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=n[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new vh[s.type]().fromJSON(s)),new t(i,e.options)}},Jb={generateTopUV:function(t,e,n,i,s){let r=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new Fe(r,a),new Fe(o,l),new Fe(c,f)]},generateSideWallUV:function(t,e,n,i,s,r){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],f=e[i*3+1],h=e[i*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],g=e[r*3],v=e[r*3+1],m=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new Fe(a,1-l),new Fe(c,1-h),new Fe(u,1-p),new Fe(g,1-m)]:[new Fe(o,1-l),new Fe(f,1-h),new Fe(d,1-p),new Fe(v,1-m)]}};function Qb(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}var Qs=class t extends dh{constructor(e=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Wt=class t extends Ot{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,h=e/o,u=n/l,d=[],p=[],g=[],v=[];for(let m=0;m<f;m++){let _=m*u-a;for(let M=0;M<c;M++){let x=M*h-r;p.push(x,-_,0),g.push(0,0,1),v.push(M/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let M=_+c*m,x=_+c*(m+1),E=_+1+c*(m+1),w=_+1+c*m;d.push(M,x,w),d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new At(p,3)),this.setAttribute("normal",new At(g,3)),this.setAttribute("uv",new At(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},dc=class t extends Ot{constructor(e=.5,n=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],f=[],h=e,u=(n-e)/s,d=new W,p=new Fe;for(let g=0;g<=s;g++){for(let v=0;v<=i;v++){let m=r+v/i*a;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/n+1)/2,p.y=(d.y/n+1)/2,f.push(p.x,p.y)}h+=u}for(let g=0;g<s;g++){let v=g*(i+1);for(let m=0;m<i;m++){let _=m+v,M=_,x=_+i+1,E=_+i+2,w=_+1;o.push(M,x,w),o.push(x,E,w)}}this.setIndex(o),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},pc=class t extends Ot{constructor(e=new es([new Fe(0,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let f=0;f<e.length;f++)c(e[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new At(s,3)),this.setAttribute("normal",new At(r,3)),this.setAttribute("uv",new At(a,2));function c(f){let h=s.length/3,u=f.extractPoints(n),d=u.shape,p=u.holes;Ks.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,m=p.length;v<m;v++){let _=p[v];Ks.isClockWise(_)===!0&&(p[v]=_.reverse())}let g=Ks.triangulateShape(d,p);for(let v=0,m=p.length;v<m;v++){let _=p[v];d=d.concat(_)}for(let v=0,m=d.length;v<m;v++){let _=d[v];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let v=0,m=g.length;v<m;v++){let _=g[v],M=_[0]+h,x=_[1]+h,E=_[2]+h;i.push(M,x,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes;return eS(n,e)}static fromJSON(e,n){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=n[e.shapes[s]];i.push(a)}return new t(i,e.curveSegments)}};function eS(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){let s=t[n];e.shapes.push(s.uuid)}else e.shapes.push(t.uuid);return e}var qr=class t extends Ot{constructor(e=1,n=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],f=new W,h=new W,u=new W;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let g=p/s*r,v=d/i*Math.PI*2;h.x=(e+n*Math.cos(v))*Math.cos(g),h.y=(e+n*Math.cos(v))*Math.sin(g),h.z=n*Math.sin(v),o.push(h.x,h.y,h.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(p/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let g=(s+1)*d+p-1,v=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,_=(s+1)*d+p;a.push(g,v,_),a.push(v,m,_)}this.setIndex(a),this.setAttribute("position",new At(o,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var mc=class t extends Ot{constructor(e=new oc(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(n,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,l=new W,c=new Fe,f=new W,h=[],u=[],d=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new At(h,3)),this.setAttribute("normal",new At(u,3)),this.setAttribute("uv",new At(d,2));function g(){for(let M=0;M<n;M++)v(M);v(r===!1?n:0),_(),m()}function v(M){f=e.getPointAt(M/n,f);let x=a.normals[M],E=a.binormals[M];for(let w=0;w<=s;w++){let b=w/s*Math.PI*2,T=Math.sin(b),y=-Math.cos(b);l.x=y*x.x+T*E.x,l.y=y*x.y+T*E.y,l.z=y*x.z+T*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=n;M++)for(let x=1;x<=s;x++){let E=(s+1)*(M-1)+(x-1),w=(s+1)*M+(x-1),b=(s+1)*M+x,T=(s+1)*(M-1)+x;p.push(E,w,T),p.push(w,b,T)}}function _(){for(let M=0;M<=n;M++)for(let x=0;x<=s;x++)c.x=M/n,c.y=x/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new vh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var gc=class extends Bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ri=class extends Js{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bm,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},er=class extends Ri{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var yh=class extends Js{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Mh=class extends Js{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qf(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function tS(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var Aa=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break e}a=n.length;break t}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_h=class extends Aa{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fm,endingEnd:fm}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hm:r=e,o=2*n-i;break;case um:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hm:a=e,l=2*i-n;break;case um:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-n)/(s-n),g=p*p,v=g*p,m=-u*v+2*u*g-u*p,_=(1+u)*v+(-1.5-2*u)*g+(-.5+u)*p+1,M=(-1-d)*v+(1.5+d)*g+.5*p,x=d*v-d*g;for(let E=0;E!==o;++E)r[E]=m*a[f+E]+_*a[c+E]+M*a[l+E]+x*a[h+E];return r}},bh=class extends Aa{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-n)/(s-n),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},Sh=class extends Aa{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ts=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qf(n,this.TimeBufferType),this.values=Qf(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Qf(e.times,Array),values:Qf(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _h(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case ql:n=this.InterpolantFactoryMethodDiscrete;break;case sh:n=this.InterpolantFactoryMethodLinear;break;case eh:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ql;case this.InterpolantFactoryMethodLinear:return sh;case this.InterpolantFactoryMethodSmooth:return eh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&tS(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===eh,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let g=n[h+p];if(g!==n[u+p]||g!==n[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)n[u+d]=n[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};ts.prototype.ValueTypeName="";ts.prototype.TimeBufferType=Float32Array;ts.prototype.ValueBufferType=Float32Array;ts.prototype.DefaultInterpolation=sh;var Xr=class extends ts{constructor(e,n,i){super(e,n,i)}};Xr.prototype.ValueTypeName="bool";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=ql;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends ts{constructor(e,n,i,s){super(e,n,i,s)}};wh.prototype.ValueTypeName="color";var Th=class extends ts{constructor(e,n,i,s){super(e,n,i,s)}};Th.prototype.ValueTypeName="number";var Ah=class extends Aa{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=e*o;for(let f=c+o;c!==f;c+=4)Is.slerpFlat(r,0,a,c-o,a,c,l);return r}},vc=class extends ts{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new Ah(this.times,this.values,this.getValueSize(),e)}};vc.prototype.ValueTypeName="quaternion";vc.prototype.InterpolantFactoryMethodSmooth=void 0;var $r=class extends ts{constructor(e,n,i){super(e,n,i)}};$r.prototype.ValueTypeName="string";$r.prototype.ValueBufferType=Array;$r.prototype.DefaultInterpolation=ql;$r.prototype.InterpolantFactoryMethodLinear=void 0;$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Eh=class extends ts{constructor(e,n,i,s){super(e,n,i,s)}};Eh.prototype.ValueTypeName="vector";var ym={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(this.files[t]=e)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}},Ch=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null}}},Zv=new Ch,xc=class{constructor(e){this.manager=e!==void 0?e:Zv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var yc=class extends xc{constructor(e){super(e)}load(e,n,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ym.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){n&&n(a),r.manager.itemEnd(e)},0),a;let o=Io("img");function l(){f(),ym.add(e,this),n&&n(this),r.manager.itemEnd(e)}function c(h){f(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Vo=class extends Fn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},Mc=class extends Vo{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}},lm=new un,rv=new W,av=new W,Rh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=Fs,this.map=null,this.mapPass=null,this.matrix=new un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uo,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new hn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,i=this.matrix;rv.setFromMatrixPosition(e.matrixWorld),n.position.copy(rv),av.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(av),n.updateMatrixWorld(),lm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lm),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(lm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ov=new un,zl=new W,cm=new W,Mm=class extends Rh{constructor(){super(new ti(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new hn(2,1,1,1),new hn(0,1,1,1),new hn(3,1,1,1),new hn(1,1,1,1),new hn(3,0,1,1),new hn(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,n=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),zl.setFromMatrixPosition(e.matrixWorld),i.position.copy(zl),cm.copy(i.position),cm.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(cm),i.updateMatrixWorld(),s.makeTranslation(-zl.x,-zl.y,-zl.z),ov.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ov)}},Go=class extends Vo{constructor(e,n,i=0,s=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Mm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ea=class extends jl{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},_m=class extends Rh{constructor(){super(new Ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ar=class extends Vo{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new _m}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ph=class extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},_c=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lv(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=lv();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}};function lv(){return performance.now()}var Wm="\\[\\]\\.:\\/",nS=new RegExp("["+Wm+"]","g"),qm="[^"+Wm+"]",iS="[^"+Wm.replace("\\.","")+"]",sS=/((?:WC+[\/:])*)/.source.replace("WC",qm),rS=/(WCOD+)?/.source.replace("WCOD",iS),aS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qm),oS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qm),lS=new RegExp("^"+sS+rS+aS+oS+"$"),cS=["material","materials","bones","map"],bm=class{constructor(e,n,i){let s=i||In.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},In=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nS,"")}static parseTrackName(e){let n=lS.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};In.Composite=bm;In.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};In.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};In.prototype.GetterByBindingType=[In.prototype._getValue_direct,In.prototype._getValue_array,In.prototype._getValue_arrayElement,In.prototype._getValue_toArray];In.prototype.SetterByBindingTypeAndVersioning=[[In.prototype._setValue_direct,In.prototype._setValue_direct_setNeedsUpdate,In.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[In.prototype._setValue_array,In.prototype._setValue_array_setNeedsUpdate,In.prototype._setValue_array_setMatrixWorldNeedsUpdate],[In.prototype._setValue_arrayElement,In.prototype._setValue_arrayElement_setNeedsUpdate,In.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[In.prototype._setValue_fromArray,In.prototype._setValue_fromArray_setNeedsUpdate,In.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wE=new Float32Array(1);var cv=new un,bc=class{constructor(e,n,i=0,s=1/0){this.ray=new _a(e,n),this.near=i,this.far=s,this.camera=null,this.layers=new Do,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return cv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cv),this}intersectObject(e,n=!0,i=[]){return Sm(e,this,i,n),i.sort(fv),i}intersectObjects(e,n=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Sm(e[s],this,i,n);return i.sort(fv),i}};function fv(t,e){return t.distance-e.distance}function Sm(t,e,n,i){let s=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(s=!1),s===!0&&i===!0){let r=t.children;for(let a=0,o=r.length;a<o;a++)Sm(r[a],e,n,!0)}}function Xm(t,e,n,i){let s=fS(i);switch(n){case Dm:return t*e;case eu:return t*e/s.components*s.byteLength;case tu:return t*e/s.components*s.byteLength;case Fm:return t*e*2/s.components*s.byteLength;case nu:return t*e*2/s.components*s.byteLength;case km:return t*e*3/s.components*s.byteLength;case zi:return t*e*4/s.components*s.byteLength;case iu:return t*e*4/s.components*s.byteLength;case Tc:case Ac:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ec:case Cc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ru:case ou:return Math.max(t,16)*Math.max(e,8)/4;case su:case au:return Math.max(t,8)*Math.max(e,8)/2;case lu:case cu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case fu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case hu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case uu:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case du:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case pu:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case mu:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case gu:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case vu:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case xu:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case yu:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case _u:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case bu:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Su:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case wu:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Rc:case Tu:case Au:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Um:case Eu:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Cu:case Ru:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function fS(t){switch(t){case Fs:case Pm:return{byteLength:1,components:1};case Wo:case Im:case Oi:return{byteLength:2,components:1};case Jh:case Qh:return{byteLength:2,components:4};case Yr:case jh:case Us:return{byteLength:4,components:1};case Lm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"176"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="176");function M2(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function uS(t){let e=new WeakMap;function n(o,l){let c=o.array,f=o.usage,h=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=t.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=t.HALF_FLOAT:d=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=t.SHORT;else if(c instanceof Uint32Array)d=t.UNSIGNED_INT;else if(c instanceof Int32Array)d=t.INT;else if(c instanceof Int8Array)d=t.BYTE;else if(c instanceof Uint8Array)d=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let f=l.array,h=l.updateRanges;if(t.bindBuffer(c,o),h.length===0)t.bufferSubData(c,0,f);else{h.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<h.length;d++){let p=h[u],g=h[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,h[u]=g)}h.length=u+1;for(let d=0,p=h.length;d<p;d++){let g=h[d];t.bufferSubData(c,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var dS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pS=`#ifdef USE_ALPHAHASH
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
#endif`,mS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yS=`#ifdef USE_AOMAP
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
#endif`,MS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_S=`#ifdef USE_BATCHING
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
#endif`,bS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,SS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,TS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,AS=`#ifdef USE_IRIDESCENCE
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
#endif`,ES=`#ifdef USE_BUMPMAP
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
#endif`,CS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,RS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,PS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,IS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,LS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,DS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,FS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,US=`#define PI 3.141592653589793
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
} // validated`,BS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,NS=`vec3 transformedNormal = objectNormal;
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
#endif`,OS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,VS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,GS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,HS="gl_FragColor = linearToOutputTexel( gl_FragColor );",WS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qS=`#ifdef USE_ENVMAP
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
#endif`,XS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$S=`#ifdef USE_ENVMAP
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
#endif`,YS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,KS=`#ifdef USE_ENVMAP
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
#endif`,ZS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,JS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,QS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e3=`#ifdef USE_GRADIENTMAP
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
}`,t3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s3=`uniform bool receiveShadow;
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
#endif`,r3=`#ifdef USE_ENVMAP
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
#endif`,a3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f3=`PhysicalMaterial material;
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
#endif`,h3=`struct PhysicalMaterial {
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
}`,u3=`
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
#endif`,d3=`#if defined( RE_IndirectDiffuse )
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
#endif`,p3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m3=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g3=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v3=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x3=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b3=`#if defined( USE_POINTS_UV )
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
#endif`,S3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C3=`#ifdef USE_MORPHTARGETS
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
#endif`,R3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F3=`#ifdef USE_NORMALMAP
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
#endif`,U3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j3=`float getShadowMask() {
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
}`,J3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q3=`#ifdef USE_SKINNING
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
#endif`,ew=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tw=`#ifdef USE_SKINNING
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
#endif`,nw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aw=`#ifdef USE_TRANSMISSION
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
#endif`,ow=`#ifdef USE_TRANSMISSION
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
#endif`,lw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dw=`uniform sampler2D t2D;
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
}`,pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xw=`#include <common>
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
}`,yw=`#if DEPTH_PACKING == 3200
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
}`,Mw=`#define DISTANCE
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
}`,_w=`#define DISTANCE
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
}`,bw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ww=`uniform float scale;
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
}`,Tw=`uniform vec3 diffuse;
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
}`,Aw=`#include <common>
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
}`,Ew=`uniform vec3 diffuse;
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
}`,Cw=`#define LAMBERT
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
}`,Rw=`#define LAMBERT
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
}`,Pw=`#define MATCAP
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
}`,Iw=`#define MATCAP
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
}`,Lw=`#define NORMAL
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
}`,Dw=`#define NORMAL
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
}`,kw=`#define PHONG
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
}`,Fw=`#define PHONG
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
}`,Uw=`#define STANDARD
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
}`,Bw=`#define STANDARD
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
}`,Nw=`#define TOON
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
}`,Ow=`#define TOON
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
}`,zw=`uniform float size;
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
}`,Vw=`uniform vec3 diffuse;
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
}`,Gw=`#include <common>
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
}`,Hw=`uniform vec3 color;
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
}`,Ww=`uniform float rotation;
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
}`,qw=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:dS,alphahash_pars_fragment:pS,alphamap_fragment:mS,alphamap_pars_fragment:gS,alphatest_fragment:vS,alphatest_pars_fragment:xS,aomap_fragment:yS,aomap_pars_fragment:MS,batching_pars_vertex:_S,batching_vertex:bS,begin_vertex:SS,beginnormal_vertex:wS,bsdfs:TS,iridescence_fragment:AS,bumpmap_pars_fragment:ES,clipping_planes_fragment:CS,clipping_planes_pars_fragment:RS,clipping_planes_pars_vertex:PS,clipping_planes_vertex:IS,color_fragment:LS,color_pars_fragment:DS,color_pars_vertex:kS,color_vertex:FS,common:US,cube_uv_reflection_fragment:BS,defaultnormal_vertex:NS,displacementmap_pars_vertex:OS,displacementmap_vertex:zS,emissivemap_fragment:VS,emissivemap_pars_fragment:GS,colorspace_fragment:HS,colorspace_pars_fragment:WS,envmap_fragment:qS,envmap_common_pars_fragment:XS,envmap_pars_fragment:$S,envmap_pars_vertex:YS,envmap_physical_pars_fragment:r3,envmap_vertex:KS,fog_vertex:ZS,fog_pars_vertex:jS,fog_fragment:JS,fog_pars_fragment:QS,gradientmap_pars_fragment:e3,lightmap_pars_fragment:t3,lights_lambert_fragment:n3,lights_lambert_pars_fragment:i3,lights_pars_begin:s3,lights_toon_fragment:a3,lights_toon_pars_fragment:o3,lights_phong_fragment:l3,lights_phong_pars_fragment:c3,lights_physical_fragment:f3,lights_physical_pars_fragment:h3,lights_fragment_begin:u3,lights_fragment_maps:d3,lights_fragment_end:p3,logdepthbuf_fragment:m3,logdepthbuf_pars_fragment:g3,logdepthbuf_pars_vertex:v3,logdepthbuf_vertex:x3,map_fragment:y3,map_pars_fragment:M3,map_particle_fragment:_3,map_particle_pars_fragment:b3,metalnessmap_fragment:S3,metalnessmap_pars_fragment:w3,morphinstance_vertex:T3,morphcolor_vertex:A3,morphnormal_vertex:E3,morphtarget_pars_vertex:C3,morphtarget_vertex:R3,normal_fragment_begin:P3,normal_fragment_maps:I3,normal_pars_fragment:L3,normal_pars_vertex:D3,normal_vertex:k3,normalmap_pars_fragment:F3,clearcoat_normal_fragment_begin:U3,clearcoat_normal_fragment_maps:B3,clearcoat_pars_fragment:N3,iridescence_pars_fragment:O3,opaque_fragment:z3,packing:V3,premultiplied_alpha_fragment:G3,project_vertex:H3,dithering_fragment:W3,dithering_pars_fragment:q3,roughnessmap_fragment:X3,roughnessmap_pars_fragment:$3,shadowmap_pars_fragment:Y3,shadowmap_pars_vertex:K3,shadowmap_vertex:Z3,shadowmask_pars_fragment:j3,skinbase_vertex:J3,skinning_pars_vertex:Q3,skinning_vertex:ew,skinnormal_vertex:tw,specularmap_fragment:nw,specularmap_pars_fragment:iw,tonemapping_fragment:sw,tonemapping_pars_fragment:rw,transmission_fragment:aw,transmission_pars_fragment:ow,uv_pars_fragment:lw,uv_pars_vertex:cw,uv_vertex:fw,worldpos_vertex:hw,background_vert:uw,background_frag:dw,backgroundCube_vert:pw,backgroundCube_frag:mw,cube_vert:gw,cube_frag:vw,depth_vert:xw,depth_frag:yw,distanceRGBA_vert:Mw,distanceRGBA_frag:_w,equirect_vert:bw,equirect_frag:Sw,linedashed_vert:ww,linedashed_frag:Tw,meshbasic_vert:Aw,meshbasic_frag:Ew,meshlambert_vert:Cw,meshlambert_frag:Rw,meshmatcap_vert:Pw,meshmatcap_frag:Iw,meshnormal_vert:Lw,meshnormal_frag:Dw,meshphong_vert:kw,meshphong_frag:Fw,meshphysical_vert:Uw,meshphysical_frag:Bw,meshtoon_vert:Nw,meshtoon_frag:Ow,points_vert:zw,points_frag:Vw,shadow_vert:Gw,shadow_frag:Hw,sprite_vert:Ww,sprite_frag:qw},ot={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},nr={basic:{uniforms:_i([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:_i([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new ht(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:_i([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:_i([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:_i([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new ht(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:_i([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:_i([ot.points,ot.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:_i([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:_i([ot.common,ot.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:_i([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:_i([ot.sprite,ot.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:_i([ot.common,ot.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:_i([ot.lights,ot.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};nr.physical={uniforms:_i([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Pu={r:0,b:0,g:0},La=new Ji,Xw=new un;function $w(t,e,n,i,s,r,a){let o=new ht(0),l=r===!0?0:1,c,f,h=null,u=0,d=null;function p(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?n:e).get(x)),x}function g(M){let x=!1,E=p(M);E===null?m(o,l):E&&E.isColor&&(m(E,1),x=!0);let w=t.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(M,x){let E=p(x);E&&(E.isCubeTexture||E.mapping===Sc)?(f===void 0&&(f=new Ut(new cs(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:Ia(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),La.copy(x.backgroundRotation),La.x*=-1,La.y*=-1,La.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(La.y*=-1,La.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Xw.makeRotationFromEuler(La)),f.material.toneMapped=Qt.getTransfer(E.colorSpace)!==gn,(h!==E||u!==E.version||d!==t.toneMapping)&&(f.material.needsUpdate=!0,h=E,u=E.version,d=t.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Ut(new Wt(2,2),new Bt({name:"BackgroundMaterial",uniforms:Ia(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(E.colorSpace)!==gn,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,d=t.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,x){M.getRGB(Pu,Gm(t)),i.buffers.color.setClear(Pu.r,Pu.g,Pu.b,x,a)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),l=x,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(o,l)},render:g,addToRenderList:v,dispose:_}}function Yw(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(S,P,k,F,I){let U=!1,Y=h(F,k,P);r!==Y&&(r=Y,c(r.object)),U=d(S,F,k,I),U&&p(S,F,k,I),I!==null&&e.update(I,t.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,x(S,P,k,F),I!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return t.createVertexArray()}function c(S){return t.bindVertexArray(S)}function f(S){return t.deleteVertexArray(S)}function h(S,P,k){let F=k.wireframe===!0,I=i[S.id];I===void 0&&(I={},i[S.id]=I);let U=I[P.id];U===void 0&&(U={},I[P.id]=U);let Y=U[F];return Y===void 0&&(Y=u(l()),U[F]=Y),Y}function u(S){let P=[],k=[],F=[];for(let I=0;I<n;I++)P[I]=0,k[I]=0,F[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:F,object:S,attributes:{},index:null}}function d(S,P,k,F){let I=r.attributes,U=P.attributes,Y=0,ce=k.getAttributes();for(let G in ce)if(ce[G].location>=0){let Me=I[G],ae=U[G];if(ae===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),Me===void 0||Me.attribute!==ae||ae&&Me.data!==ae.data)return!0;Y++}return r.attributesNum!==Y||r.index!==F}function p(S,P,k,F){let I={},U=P.attributes,Y=0,ce=k.getAttributes();for(let G in ce)if(ce[G].location>=0){let Me=U[G];Me===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(Me=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(Me=S.instanceColor));let ae={};ae.attribute=Me,Me&&Me.data&&(ae.data=Me.data),I[G]=ae,Y++}r.attributes=I,r.attributesNum=Y,r.index=F}function g(){let S=r.newAttributes;for(let P=0,k=S.length;P<k;P++)S[P]=0}function v(S){m(S,0)}function m(S,P){let k=r.newAttributes,F=r.enabledAttributes,I=r.attributeDivisors;k[S]=1,F[S]===0&&(t.enableVertexAttribArray(S),F[S]=1),I[S]!==P&&(t.vertexAttribDivisor(S,P),I[S]=P)}function _(){let S=r.newAttributes,P=r.enabledAttributes;for(let k=0,F=P.length;k<F;k++)P[k]!==S[k]&&(t.disableVertexAttribArray(k),P[k]=0)}function M(S,P,k,F,I,U,Y){Y===!0?t.vertexAttribIPointer(S,P,k,I,U):t.vertexAttribPointer(S,P,k,F,I,U)}function x(S,P,k,F){g();let I=F.attributes,U=k.getAttributes(),Y=P.defaultAttributeValues;for(let ce in U){let G=U[ce];if(G.location>=0){let de=I[ce];if(de===void 0&&(ce==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),ce==="instanceColor"&&S.instanceColor&&(de=S.instanceColor)),de!==void 0){let Me=de.normalized,ae=de.itemSize,Ve=e.get(de);if(Ve===void 0)continue;let Ue=Ve.buffer,ne=Ve.type,Se=Ve.bytesPerElement,ke=ne===t.INT||ne===t.UNSIGNED_INT||de.gpuType===jh;if(de.isInterleavedBufferAttribute){let Ee=de.data,He=Ee.stride,it=de.offset;if(Ee.isInstancedInterleavedBuffer){for(let $=0;$<G.locationSize;$++)m(G.location+$,Ee.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let $=0;$<G.locationSize;$++)v(G.location+$);t.bindBuffer(t.ARRAY_BUFFER,Ue);for(let $=0;$<G.locationSize;$++)M(G.location+$,ae/G.locationSize,ne,Me,He*Se,(it+ae/G.locationSize*$)*Se,ke)}else{if(de.isInstancedBufferAttribute){for(let Ee=0;Ee<G.locationSize;Ee++)m(G.location+Ee,de.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ee=0;Ee<G.locationSize;Ee++)v(G.location+Ee);t.bindBuffer(t.ARRAY_BUFFER,Ue);for(let Ee=0;Ee<G.locationSize;Ee++)M(G.location+Ee,ae/G.locationSize,ne,Me,ae*Se,ae/G.locationSize*Ee*Se,ke)}}else if(Y!==void 0){let Me=Y[ce];if(Me!==void 0)switch(Me.length){case 2:t.vertexAttrib2fv(G.location,Me);break;case 3:t.vertexAttrib3fv(G.location,Me);break;case 4:t.vertexAttrib4fv(G.location,Me);break;default:t.vertexAttrib1fv(G.location,Me)}}}}_()}function E(){T();for(let S in i){let P=i[S];for(let k in P){let F=P[k];for(let I in F)f(F[I].object),delete F[I];delete P[k]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;let P=i[S.id];for(let k in P){let F=P[k];for(let I in F)f(F[I].object),delete F[I];delete P[k]}delete i[S.id]}function b(S){for(let P in i){let k=i[P];if(k[S.id]===void 0)continue;let F=k[S.id];for(let I in F)f(F[I].object),delete F[I];delete k[S.id]}}function T(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:g,enableAttribute:v,disableUnusedAttributes:_}}function Kw(t,e,n){let i;function s(c){i=c}function r(c,f){t.drawArrays(i,c,f),n.update(f,i,1)}function a(c,f,h){h!==0&&(t.drawArraysInstanced(i,c,f,h),n.update(f,i,h))}function o(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let d=0;for(let p=0;p<h;p++)d+=f[p];n.update(d,i,1)}function l(c,f,h,u){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],f[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=f[g]*u[g];n.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Zw(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==zi&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let T=b===Oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Fs&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Us&&!T)}function l(b){if(b==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=n.logarithmicDepthBuffer===!0,u=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),_=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,w=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:E,maxSamples:w}}function jw(t){let e=this,n=null,i=0,s=!1,r=!1,a=new $s,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){n=f(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,g=h.clipIntersection,v=h.clipShadows,m=t.get(h);if(!s||p===null||p.length===0||r&&!v)r?f(null):c();else{let _=r?0:i,M=_*4,x=m.clippingState||null;l.value=x,x=f(p,u,M,d);for(let E=0;E!==M;++E)x[E]=n[E];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,d,p){let g=h!==null?h.length:0,v=null;if(g!==0){if(v=l.value,p!==!0||v===null){let m=d+g*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(v===null||v.length<m)&&(v=new Float32Array(m));for(let M=0,x=d;M!==g;++M,x+=4)a.copy(h[M]).applyMatrix4(_,o),a.normal.toArray(v,x),v[x+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,v}}function Jw(t){let e=new WeakMap;function n(a,o){return o===Yh?a.mapping=Ca:o===Kh&&(a.mapping=Ra),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Yh||o===Kh)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ch(l.height);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ko=4,jv=[.125,.215,.35,.446,.526,.582],Fa=20,$m=new Ea,Jv=new ht,Ym=null,Km=0,Zm=0,jm=!1,ka=(1+Math.sqrt(5))/2,Yo=1/ka,Qv=[new W(-ka,Yo,0),new W(ka,Yo,0),new W(-Yo,0,ka),new W(Yo,0,ka),new W(0,ka,-Yo),new W(0,ka,Yo),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Qw=new W,jo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=Qw}=r;Ym=this._renderer.getRenderTarget(),Km=this._renderer.getActiveCubeFace(),Zm=this._renderer.getActiveMipmapLevel(),jm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ym,Km,Zm),this._renderer.xr.enabled=jm,e.scissorTest=!1,Iu(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Ca||e.mapping===Ra?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ym=this._renderer.getRenderTarget(),Km=this._renderer.getActiveCubeFace(),Zm=this._renderer.getActiveMipmapLevel(),jm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:Oi,format:zi,colorSpace:br,depthBuffer:!1},s=e2(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=e2(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eT(r)),this._blurMaterial=tT(r,e,n)}return s}_compileMaterial(e){let n=new Ut(this._lodPlanes[0],e);this._renderer.compile(n,$m)}_sceneToCubeUV(e,n,i,s,r){let l=new ti(90,1,n,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Jv),h.toneMapping=ks,h.autoClear=!1;let p=new Gt({name:"PMREM.Background",side:Pi,depthWrite:!1,depthTest:!1}),g=new Ut(new cs,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Jv),v=!0);for(let _=0;_<6;_++){let M=_%3;M===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[_],r.y,r.z)):M===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[_]));let x=this._cubeSize;Iu(s,M*x,_>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===Ca||e.mapping===Ra;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=n2()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=t2());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ut(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Iu(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,$m)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Qv[(s-r-1)%Qv.length];this._blur(e,r-1,r,a,o)}n.autoClear=i}_blur(e,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new Ut(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fa-1),g=r/p,v=isFinite(r)?1+Math.floor(f*g):Fa;v>Fa&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Fa}`);let m=[],_=0;for(let b=0;b<Fa;++b){let T=b/g,y=Math.exp(-T*T/2);m.push(y),b===0?_+=y:b<v&&(_+=2*y)}for(let b=0;b<m.length;b++)m[b]=m[b]/_;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=p,u.mipInt.value=M-i;let x=this._sizeLods[s],E=3*x*(s>M-Ko?s-M+Ko:0),w=4*(this._cubeSize-x);Iu(n,E,w,3*x,2*x),l.setRenderTarget(n),l.render(h,$m)}};function eT(t){let e=[],n=[],i=[],s=t,r=t-Ko+1+jv.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;a>t-Ko?l=jv[a-t+Ko-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,p=6,g=3,v=2,m=1,_=new Float32Array(g*p*d),M=new Float32Array(v*p*d),x=new Float32Array(m*p*d);for(let w=0;w<d;w++){let b=w%3*2/3-1,T=w>2?0:-1,y=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];_.set(y,g*p*w),M.set(u,v*p*w);let S=[w,w,w,w,w,w];x.set(S,m*p*w)}let E=new Ot;E.setAttribute("position",new kn(_,g)),E.setAttribute("uv",new kn(M,v)),E.setAttribute("faceIndex",new kn(x,m)),e.push(E),s>Ko&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function e2(t,e,n){let i=new Zn(t,e,n);return i.texture.mapping=Sc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Iu(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function tT(t,e,n){let i=new Float32Array(Fa),s=new W(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:Fa,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:o0(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function t2(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:o0(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function n2(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:o0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function o0(){return`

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
	`}function nT(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Yh||l===Kh,f=l===Ca||l===Ra;if(c||f){let h=e.get(o),u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return n===null&&(n=new jo(t)),h=c?n.fromEquirectangular(o,h):n.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return c&&d&&d.height>0||f&&d&&s(d)?(n===null&&(n=new jo(t)),h=c?n.fromEquirectangular(o):n.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function iT(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Pc("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function sT(t,e,n,i){let s={},r=new WeakMap;function a(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++),u}function l(h){let u=h.attributes;for(let d in u)e.update(u[d],t.ARRAY_BUFFER)}function c(h){let u=[],d=h.index,p=h.attributes.position,g=0;if(d!==null){let _=d.array;g=d.version;for(let M=0,x=_.length;M<x;M+=3){let E=_[M+0],w=_[M+1],b=_[M+2];u.push(E,w,w,b,b,E)}}else if(p!==void 0){let _=p.array;g=p.version;for(let M=0,x=_.length/3-1;M<x;M+=3){let E=M+0,w=M+1,b=M+2;u.push(E,w,w,b,b,E)}}else return;let v=new(Vm(u)?Zl:Kl)(u,1);v.version=g;let m=r.get(h);m&&e.remove(m),r.set(h,v)}function f(h){let u=r.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function rT(t,e,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){t.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,p){p!==0&&(t.drawElementsInstanced(i,d,r,u*a,p),n.update(d,i,p))}function f(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];n.update(v,i,1)}function h(u,d,p,g){if(p===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<u.length;m++)c(u[m]/a,d[m],g[m]);else{v.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,g,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*g[_];n.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function aT(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function oT(t,e,n){let i=new WeakMap,s=new hn;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==h){let y=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),g===!0&&(M=3);let x=o.attributes.position.count*M,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*E*4*h),b=new Yl(w,x,E,h);b.type=Us,b.needsUpdate=!0;let T=M*4;for(let S=0;S<h;S++){let P=v[S],k=m[S],F=_[S],I=x*E*4*S;for(let U=0;U<P.count;U++){let Y=U*T;d===!0&&(s.fromBufferAttribute(P,U),w[I+Y+0]=s.x,w[I+Y+1]=s.y,w[I+Y+2]=s.z,w[I+Y+3]=0),p===!0&&(s.fromBufferAttribute(k,U),w[I+Y+4]=s.x,w[I+Y+5]=s.y,w[I+Y+6]=s.z,w[I+Y+7]=0),g===!0&&(s.fromBufferAttribute(F,U),w[I+Y+8]=s.x,w[I+Y+9]=s.y,w[I+Y+10]=s.z,w[I+Y+11]=F.itemSize===4?s.w:1)}}u={count:h,texture:b,size:new Fe(x,E)},i.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(t,"morphTargetBaseInfluence",p),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function lT(t,e,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:a}}var _2=new Ci,i2=new tc(1,1),b2=new Yl,S2=new oh,w2=new Jl,s2=[],r2=[],a2=new Float32Array(16),o2=new Float32Array(9),l2=new Float32Array(4);function Qo(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=s2[s];if(r===void 0&&(r=new Float32Array(s),s2[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function ni(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function ii(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Du(t,e){let n=r2[e];n===void 0&&(n=new Int32Array(e),r2[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function cT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function fT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ni(n,e))return;t.uniform2fv(this.addr,e),ii(n,e)}}function hT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(ni(n,e))return;t.uniform3fv(this.addr,e),ii(n,e)}}function uT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ni(n,e))return;t.uniform4fv(this.addr,e),ii(n,e)}}function dT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ni(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),ii(n,e)}else{if(ni(n,i))return;l2.set(i),t.uniformMatrix2fv(this.addr,!1,l2),ii(n,i)}}function pT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ni(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),ii(n,e)}else{if(ni(n,i))return;o2.set(i),t.uniformMatrix3fv(this.addr,!1,o2),ii(n,i)}}function mT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ni(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),ii(n,e)}else{if(ni(n,i))return;a2.set(i),t.uniformMatrix4fv(this.addr,!1,a2),ii(n,i)}}function gT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function vT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ni(n,e))return;t.uniform2iv(this.addr,e),ii(n,e)}}function xT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ni(n,e))return;t.uniform3iv(this.addr,e),ii(n,e)}}function yT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ni(n,e))return;t.uniform4iv(this.addr,e),ii(n,e)}}function MT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function _T(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ni(n,e))return;t.uniform2uiv(this.addr,e),ii(n,e)}}function bT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ni(n,e))return;t.uniform3uiv(this.addr,e),ii(n,e)}}function ST(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ni(n,e))return;t.uniform4uiv(this.addr,e),ii(n,e)}}function wT(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(i2.compareFunction=Nm,r=i2):r=_2,n.setTexture2D(e||r,s)}function TT(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||S2,s)}function AT(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||w2,s)}function ET(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||b2,s)}function CT(t){switch(t){case 5126:return cT;case 35664:return fT;case 35665:return hT;case 35666:return uT;case 35674:return dT;case 35675:return pT;case 35676:return mT;case 5124:case 35670:return gT;case 35667:case 35671:return vT;case 35668:case 35672:return xT;case 35669:case 35673:return yT;case 5125:return MT;case 36294:return _T;case 36295:return bT;case 36296:return ST;case 35678:case 36198:case 36298:case 36306:case 35682:return wT;case 35679:case 36299:case 36307:return TT;case 35680:case 36300:case 36308:case 36293:return AT;case 36289:case 36303:case 36311:case 36292:return ET}}function RT(t,e){t.uniform1fv(this.addr,e)}function PT(t,e){let n=Qo(e,this.size,2);t.uniform2fv(this.addr,n)}function IT(t,e){let n=Qo(e,this.size,3);t.uniform3fv(this.addr,n)}function LT(t,e){let n=Qo(e,this.size,4);t.uniform4fv(this.addr,n)}function DT(t,e){let n=Qo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function kT(t,e){let n=Qo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function FT(t,e){let n=Qo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function UT(t,e){t.uniform1iv(this.addr,e)}function BT(t,e){t.uniform2iv(this.addr,e)}function NT(t,e){t.uniform3iv(this.addr,e)}function OT(t,e){t.uniform4iv(this.addr,e)}function zT(t,e){t.uniform1uiv(this.addr,e)}function VT(t,e){t.uniform2uiv(this.addr,e)}function GT(t,e){t.uniform3uiv(this.addr,e)}function HT(t,e){t.uniform4uiv(this.addr,e)}function WT(t,e,n){let i=this.cache,s=e.length,r=Du(n,s);ni(i,r)||(t.uniform1iv(this.addr,r),ii(i,r));for(let a=0;a!==s;++a)n.setTexture2D(e[a]||_2,r[a])}function qT(t,e,n){let i=this.cache,s=e.length,r=Du(n,s);ni(i,r)||(t.uniform1iv(this.addr,r),ii(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||S2,r[a])}function XT(t,e,n){let i=this.cache,s=e.length,r=Du(n,s);ni(i,r)||(t.uniform1iv(this.addr,r),ii(i,r));for(let a=0;a!==s;++a)n.setTextureCube(e[a]||w2,r[a])}function $T(t,e,n){let i=this.cache,s=e.length,r=Du(n,s);ni(i,r)||(t.uniform1iv(this.addr,r),ii(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||b2,r[a])}function YT(t){switch(t){case 5126:return RT;case 35664:return PT;case 35665:return IT;case 35666:return LT;case 35674:return DT;case 35675:return kT;case 35676:return FT;case 5124:case 35670:return UT;case 35667:case 35671:return BT;case 35668:case 35672:return NT;case 35669:case 35673:return OT;case 5125:return zT;case 36294:return VT;case 36295:return GT;case 36296:return HT;case 35678:case 36198:case 36298:case 36306:case 35682:return WT;case 35679:case 36299:case 36307:return qT;case 35680:case 36300:case 36308:case 36293:return XT;case 36289:case 36303:case 36311:case 36292:return $T}}var Qm=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=CT(n.type)}},e0=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=YT(n.type)}},t0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},Jm=/(\w+)(\])?(\[|\.)?/g;function c2(t,e){t.seq.push(e),t.map[e.id]=e}function KT(t,e,n){let i=t.name,s=i.length;for(Jm.lastIndex=0;;){let r=Jm.exec(i),a=Jm.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){c2(n,c===void 0?new Qm(o,t,e):new e0(o,t,e));break}else{let h=n.map[o];h===void 0&&(h=new t0(o),c2(n,h)),n=h}}}var Zo=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),a=e.getUniformLocation(n,r.name);KT(r,a,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function f2(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var ZT=37297,jT=0;function JT(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var h2=new Ht;function QT(t){Qt._getMatrix(h2,Qt.workingColorSpace,t);let e=`mat3( ${h2.elements.map(n=>n.toFixed(4))} )`;switch(Qt.getTransfer(t)){case Xl:return[e,"LinearTransferOETF"];case gn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function u2(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=t.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+JT(t.getShaderSource(e),a)}else return s}function e5(t,e){let n=QT(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function t5(t,e){let n;switch(e){case Vh:n="Linear";break;case Gh:n="Reinhard";break;case Hh:n="Cineon";break;case Wh:n="ACESFilmic";break;case Xh:n="AgX";break;case $h:n="Neutral";break;case qh:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Lu=new W;function n5(){Qt.getLuminanceCoefficients(Lu);let t=Lu.x.toFixed(4),e=Lu.y.toFixed(4),n=Lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i5(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ic).join(`
`)}function s5(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function r5(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Ic(t){return t!==""}function d2(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function p2(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var a5=/^[ \t]*#include +<([\w\d./]+)>/gm;function n0(t){return t.replace(a5,l5)}var o5=new Map;function l5(t,e){let n=qt[e];if(n===void 0){let i=o5.get(e);if(i!==void 0)n=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return n0(n)}var c5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m2(t){return t.replace(c5,f5)}function f5(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function g2(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function h5(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Tm?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Ih?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===tr&&(e="SHADOWMAP_TYPE_VSM"),e}function u5(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Ca:case Ra:e="ENVMAP_TYPE_CUBE";break;case Sc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function d5(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Ra:e="ENVMAP_MODE_REFRACTION";break}return e}function p5(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Cm:e="ENVMAP_BLENDING_MULTIPLY";break;case Cv:e="ENVMAP_BLENDING_MIX";break;case Rv:e="ENVMAP_BLENDING_ADD";break}return e}function m5(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function g5(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=h5(n),c=u5(n),f=d5(n),h=p5(n),u=m5(n),d=i5(n),p=s5(r),g=s.createProgram(),v,m,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Ic).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Ic).join(`
`),m.length>0&&(m+=`
`)):(v=[g2(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ic).join(`
`),m=[g2(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ks?"#define TONE_MAPPING":"",n.toneMapping!==ks?qt.tonemapping_pars_fragment:"",n.toneMapping!==ks?t5("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,e5("linearToOutputTexel",n.outputColorSpace),n5(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ic).join(`
`)),a=n0(a),a=d2(a,n),a=p2(a,n),o=n0(o),o=d2(o,n),o=p2(o,n),a=m2(a),o=m2(o),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",n.glslVersion===Om?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Om?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=_+v+a,x=_+m+o,E=f2(s,s.VERTEX_SHADER,M),w=f2(s,s.FRAGMENT_SHADER,x);s.attachShader(g,E),s.attachShader(g,w),n.index0AttributeName!==void 0?s.bindAttribLocation(g,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(P){if(t.debug.checkShaderErrors){let k=s.getProgramInfoLog(g).trim(),F=s.getShaderInfoLog(E).trim(),I=s.getShaderInfoLog(w).trim(),U=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,g,E,w);else{let ce=u2(s,E,"vertex"),G=u2(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+ce+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||I==="")&&(Y=!1);Y&&(P.diagnostics={runnable:U,programLog:k,vertexShader:{log:F,prefix:v},fragmentShader:{log:I,prefix:m}})}s.deleteShader(E),s.deleteShader(w),T=new Zo(s,g),y=r5(s,g)}let T;this.getUniforms=function(){return T===void 0&&b(this),T};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,ZT)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=jT++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=w,this}var v5=0,i0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new s0(e),n.set(e,i)),i}},s0=class{constructor(e){this.id=v5++,this.code=e,this.usedTimes=0}};function x5(t,e,n,i,s,r,a){let o=new Do,l=new i0,c=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function v(y,S,P,k,F){let I=k.fog,U=F.geometry,Y=y.isMeshStandardMaterial?k.environment:null,ce=(y.isMeshStandardMaterial?n:e).get(y.envMap||Y),G=ce&&ce.mapping===Sc?ce.image.height:null,de=p[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let Me=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ae=Me!==void 0?Me.length:0,Ve=0;U.morphAttributes.position!==void 0&&(Ve=1),U.morphAttributes.normal!==void 0&&(Ve=2),U.morphAttributes.color!==void 0&&(Ve=3);let Ue,ne,Se,ke;if(de){let Xt=nr[de];Ue=Xt.vertexShader,ne=Xt.fragmentShader}else Ue=y.vertexShader,ne=y.fragmentShader,l.update(y),Se=l.getVertexShaderID(y),ke=l.getFragmentShaderID(y);let Ee=t.getRenderTarget(),He=t.state.buffers.depth.getReversed(),it=F.isInstancedMesh===!0,$=F.isBatchedMesh===!0,Pe=!!y.map,K=!!y.matcap,ge=!!ce,R=!!y.aoMap,z=!!y.lightMap,X=!!y.bumpMap,ie=!!y.normalMap,fe=!!y.displacementMap,Te=!!y.emissiveMap,ye=!!y.metalnessMap,D=!!y.roughnessMap,C=y.anisotropy>0,ee=y.clearcoat>0,ve=y.dispersion>0,we=y.iridescence>0,ue=y.sheen>0,je=y.transmission>0,me=C&&!!y.anisotropyMap,Je=ee&&!!y.clearcoatMap,dt=ee&&!!y.clearcoatNormalMap,Le=ee&&!!y.clearcoatRoughnessMap,We=we&&!!y.iridescenceMap,at=we&&!!y.iridescenceThicknessMap,st=ue&&!!y.sheenColorMap,tt=ue&&!!y.sheenRoughnessMap,vt=!!y.specularMap,Et=!!y.specularColorMap,wt=!!y.specularIntensityMap,j=je&&!!y.transmissionMap,ze=je&&!!y.thicknessMap,_e=!!y.gradientMap,Re=!!y.alphaMap,rt=y.alphaTest>0,Ke=!!y.alphaHash,mt=!!y.extensions,jt=ks;y.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(jt=t.toneMapping);let pn={shaderID:de,shaderType:y.type,shaderName:y.name,vertexShader:Ue,fragmentShader:ne,defines:y.defines,customVertexShaderID:Se,customFragmentShaderID:ke,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:$,batchingColor:$&&F._colorsTexture!==null,instancing:it,instancingColor:it&&F.instanceColor!==null,instancingMorph:it&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Ee===null?t.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:br,alphaToCoverage:!!y.alphaToCoverage,map:Pe,matcap:K,envMap:ge,envMapMode:ge&&ce.mapping,envMapCubeUVHeight:G,aoMap:R,lightMap:z,bumpMap:X,normalMap:ie,displacementMap:u&&fe,emissiveMap:Te,normalMapObjectSpace:ie&&y.normalMapType===Dv,normalMapTangentSpace:ie&&y.normalMapType===Bm,metalnessMap:ye,roughnessMap:D,anisotropy:C,anisotropyMap:me,clearcoat:ee,clearcoatMap:Je,clearcoatNormalMap:dt,clearcoatRoughnessMap:Le,dispersion:ve,iridescence:we,iridescenceMap:We,iridescenceThicknessMap:at,sheen:ue,sheenColorMap:st,sheenRoughnessMap:tt,specularMap:vt,specularColorMap:Et,specularIntensityMap:wt,transmission:je,transmissionMap:j,thicknessMap:ze,gradientMap:_e,opaque:y.transparent===!1&&y.blending===Rs&&y.alphaToCoverage===!1,alphaMap:Re,alphaTest:rt,alphaHash:Ke,combine:y.combine,mapUv:Pe&&g(y.map.channel),aoMapUv:R&&g(y.aoMap.channel),lightMapUv:z&&g(y.lightMap.channel),bumpMapUv:X&&g(y.bumpMap.channel),normalMapUv:ie&&g(y.normalMap.channel),displacementMapUv:fe&&g(y.displacementMap.channel),emissiveMapUv:Te&&g(y.emissiveMap.channel),metalnessMapUv:ye&&g(y.metalnessMap.channel),roughnessMapUv:D&&g(y.roughnessMap.channel),anisotropyMapUv:me&&g(y.anisotropyMap.channel),clearcoatMapUv:Je&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:dt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:at&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:st&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:tt&&g(y.sheenRoughnessMap.channel),specularMapUv:vt&&g(y.specularMap.channel),specularColorMapUv:Et&&g(y.specularColorMap.channel),specularIntensityMapUv:wt&&g(y.specularIntensityMap.channel),transmissionMapUv:j&&g(y.transmissionMap.channel),thicknessMapUv:ze&&g(y.thicknessMap.channel),alphaMapUv:Re&&g(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ie||C),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(Pe||Re),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:He,skinning:F.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Ve,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:jt,decodeVideoTexture:Pe&&y.map.isVideoTexture===!0&&Qt.getTransfer(y.map.colorSpace)===gn,decodeVideoTextureEmissive:Te&&y.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(y.emissiveMap.colorSpace)===gn,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===on,flipSided:y.side===Pi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:mt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&y.extensions.multiDraw===!0||$)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return pn.vertexUv1s=c.has(1),pn.vertexUv2s=c.has(2),pn.vertexUv3s=c.has(3),c.clear(),pn}function m(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(_(S,y),M(S,y),S.push(t.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function _(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){let S=p[y.type],P;if(S){let k=nr[S];P=Er.clone(k.uniforms)}else P=y.uniforms;return P}function E(y,S){let P;for(let k=0,F=f.length;k<F;k++){let I=f[k];if(I.cacheKey===S){P=I,++P.usedTimes;break}}return P===void 0&&(P=new g5(t,S,y,r),f.push(P)),P}function w(y){if(--y.usedTimes===0){let S=f.indexOf(y);f[S]=f[f.length-1],f.pop(),y.destroy()}}function b(y){l.remove(y)}function T(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:x,acquireProgram:E,releaseProgram:w,releaseShaderCache:b,programs:f,dispose:T}}function y5(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function M5(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function v2(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function x2(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(h,u,d,p,g,v){let m=t[e];return m===void 0?(m={id:h.id,object:h,geometry:u,material:d,groupOrder:p,renderOrder:h.renderOrder,z:g,group:v},t[e]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=g,m.group=v),e++,m}function o(h,u,d,p,g,v){let m=a(h,u,d,p,g,v);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):n.push(m)}function l(h,u,d,p,g,v){let m=a(h,u,d,p,g,v);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):n.unshift(m)}function c(h,u){n.length>1&&n.sort(h||M5),i.length>1&&i.sort(u||v2),s.length>1&&s.sort(u||v2)}function f(){for(let h=e,u=t.length;h<u;h++){let d=t[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:f,sort:c}}function _5(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new x2,t.set(i,[a])):s>=r.length?(a=new x2,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function b5(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new W,color:new ht};break;case"SpotLight":n={position:new W,direction:new W,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new W,color:new ht,distance:0,decay:0};break;case"HemisphereLight":n={direction:new W,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":n={color:new ht,position:new W,halfWidth:new W,halfHeight:new W};break}return t[e.id]=n,n}}}function S5(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var w5=0;function T5(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function A5(t){let e=new b5,n=S5(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);let s=new W,r=new un,a=new un;function o(c){let f=0,h=0,u=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,p=0,g=0,v=0,m=0,_=0,M=0,x=0,E=0,w=0,b=0;c.sort(T5);for(let y=0,S=c.length;y<S;y++){let P=c[y],k=P.color,F=P.intensity,I=P.distance,U=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=k.r*F,h+=k.g*F,u+=k.b*F;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(P.sh.coefficients[Y],F);b++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ce=P.shadow,G=n.get(P);G.shadowIntensity=ce.intensity,G.shadowBias=ce.bias,G.shadowNormalBias=ce.normalBias,G.shadowRadius=ce.radius,G.shadowMapSize=ce.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=P.shadow.matrix,_++}i.directional[d]=Y,d++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(k).multiplyScalar(F),Y.distance=I,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,i.spot[g]=Y;let ce=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,ce.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[g]=ce.matrix,P.castShadow){let G=n.get(P);G.shadowIntensity=ce.intensity,G.shadowBias=ce.bias,G.shadowNormalBias=ce.normalBias,G.shadowRadius=ce.radius,G.shadowMapSize=ce.mapSize,i.spotShadow[g]=G,i.spotShadowMap[g]=U,x++}g++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy(k).multiplyScalar(F),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),i.rectArea[v]=Y,v++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let ce=P.shadow,G=n.get(P);G.shadowIntensity=ce.intensity,G.shadowBias=ce.bias,G.shadowNormalBias=ce.normalBias,G.shadowRadius=ce.radius,G.shadowMapSize=ce.mapSize,G.shadowCameraNear=ce.camera.near,G.shadowCameraFar=ce.camera.far,i.pointShadow[p]=G,i.pointShadowMap[p]=U,i.pointShadowMatrix[p]=P.shadow.matrix,M++}i.point[p]=Y,p++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(F),Y.groundColor.copy(P.groundColor).multiplyScalar(F),i.hemi[m]=Y,m++}}v>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ot.LTC_FLOAT_1,i.rectAreaLTC2=ot.LTC_FLOAT_2):(i.rectAreaLTC1=ot.LTC_HALF_1,i.rectAreaLTC2=ot.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let T=i.hash;(T.directionalLength!==d||T.pointLength!==p||T.spotLength!==g||T.rectAreaLength!==v||T.hemiLength!==m||T.numDirectionalShadows!==_||T.numPointShadows!==M||T.numSpotShadows!==x||T.numSpotMaps!==E||T.numLightProbes!==b)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=v,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+E-w,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=b,T.directionalLength=d,T.pointLength=p,T.spotLength=g,T.rectAreaLength=v,T.hemiLength=m,T.numDirectionalShadows=_,T.numPointShadows=M,T.numSpotShadows=x,T.numSpotMaps=E,T.numLightProbes=b,i.version=w5++)}function l(c,f){let h=0,u=0,d=0,p=0,g=0,v=f.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let M=c[m];if(M.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(v),h++}else if(M.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(v),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(v),d++}else if(M.isRectAreaLight){let x=i.rectArea[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(v),a.identity(),r.copy(M.matrixWorld),r.premultiply(v),a.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(M.isPointLight){let x=i.point[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(v),u++}else if(M.isHemisphereLight){let x=i.hemi[g];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(v),g++}}}return{setup:o,setupView:l,state:i}}function y2(t){let e=new A5(t),n=[],i=[];function s(f){c.camera=f,n.length=0,i.length=0}function r(f){n.push(f)}function a(f){i.push(f)}function o(){e.setup(n)}function l(f){e.setupView(n,f)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function E5(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;return a===void 0?(o=new y2(t),e.set(s,[o])):r>=a.length?(o=new y2(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var C5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R5=`uniform sampler2D shadow_pass;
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
}`;function P5(t,e,n){let i=new Uo,s=new Fe,r=new Fe,a=new hn,o=new yh({depthPacking:Lv}),l=new Mh,c={},f=n.maxTextureSize,h={[Cs]:Pi,[Pi]:Cs,[on]:on},u=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:C5,fragmentShader:R5}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ot;p.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ut(p,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tm;let m=this.type;this.render=function(w,b,T){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;let y=t.getRenderTarget(),S=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),k=t.state;k.setBlending(Ds),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=m!==tr&&this.type===tr,I=m===tr&&this.type!==tr;for(let U=0,Y=w.length;U<Y;U++){let ce=w[U],G=ce.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let de=G.getFrameExtents();if(s.multiply(de),r.copy(G.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/de.x),s.x=r.x*de.x,G.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/de.y),s.y=r.y*de.y,G.mapSize.y=r.y)),G.map===null||F===!0||I===!0){let ae=this.type!==tr?{minFilter:Ni,magFilter:Ni}:{};G.map!==null&&G.map.dispose(),G.map=new Zn(s.x,s.y,ae),G.map.texture.name=ce.name+".shadowMap",G.camera.updateProjectionMatrix()}t.setRenderTarget(G.map),t.clear();let Me=G.getViewportCount();for(let ae=0;ae<Me;ae++){let Ve=G.getViewport(ae);a.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),k.viewport(a),G.updateMatrices(ce,ae),i=G.getFrustum(),x(b,T,G.camera,ce,this.type)}G.isPointLightShadow!==!0&&this.type===tr&&_(G,T),G.needsUpdate=!1}m=this.type,v.needsUpdate=!1,t.setRenderTarget(y,S,P)};function _(w,b){let T=e.update(g);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Zn(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(b,null,T,u,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(b,null,T,d,g,null)}function M(w,b,T,y){let S=null,P=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)S=P;else if(S=T.isPointLight===!0?l:o,t.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let k=S.uuid,F=b.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let U=I[F];U===void 0&&(U=S.clone(),I[F]=U,b.addEventListener("dispose",E)),S=U}if(S.visible=b.visible,S.wireframe=b.wireframe,y===tr?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:h[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let k=t.properties.get(S);k.light=T}return S}function x(w,b,T,y,S){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===tr)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let F=e.update(w),I=w.material;if(Array.isArray(I)){let U=F.groups;for(let Y=0,ce=U.length;Y<ce;Y++){let G=U[Y],de=I[G.materialIndex];if(de&&de.visible){let Me=M(w,de,y,S);w.onBeforeShadow(t,w,b,T,F,Me,G),t.renderBufferDirect(T,null,F,Me,w,G),w.onAfterShadow(t,w,b,T,F,Me,G)}}}else if(I.visible){let U=M(w,I,y,S);w.onBeforeShadow(t,w,b,T,F,U,null),t.renderBufferDirect(T,null,F,U,w,null),w.onAfterShadow(t,w,b,T,F,U,null)}}let k=w.children;for(let F=0,I=k.length;F<I;F++)x(k[F],b,T,y,S)}function E(w){w.target.removeEventListener("dispose",E);for(let T in c){let y=c[T],S=w.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}var I5={[kh]:Fh,[Uh]:Oh,[Bh]:zh,[Ma]:Nh,[Fh]:kh,[Oh]:Uh,[zh]:Bh,[Nh]:Ma};function L5(t,e){function n(){let j=!1,ze=new hn,_e=null,Re=new hn(0,0,0,0);return{setMask:function(rt){_e!==rt&&!j&&(t.colorMask(rt,rt,rt,rt),_e=rt)},setLocked:function(rt){j=rt},setClear:function(rt,Ke,mt,jt,pn){pn===!0&&(rt*=jt,Ke*=jt,mt*=jt),ze.set(rt,Ke,mt,jt),Re.equals(ze)===!1&&(t.clearColor(rt,Ke,mt,jt),Re.copy(ze))},reset:function(){j=!1,_e=null,Re.set(-1,0,0,0)}}}function i(){let j=!1,ze=!1,_e=null,Re=null,rt=null;return{setReversed:function(Ke){if(ze!==Ke){let mt=e.get("EXT_clip_control");Ke?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),ze=Ke;let jt=rt;rt=null,this.setClear(jt)}},getReversed:function(){return ze},setTest:function(Ke){Ke?Ee(t.DEPTH_TEST):He(t.DEPTH_TEST)},setMask:function(Ke){_e!==Ke&&!j&&(t.depthMask(Ke),_e=Ke)},setFunc:function(Ke){if(ze&&(Ke=I5[Ke]),Re!==Ke){switch(Ke){case kh:t.depthFunc(t.NEVER);break;case Fh:t.depthFunc(t.ALWAYS);break;case Uh:t.depthFunc(t.LESS);break;case Ma:t.depthFunc(t.LEQUAL);break;case Bh:t.depthFunc(t.EQUAL);break;case Nh:t.depthFunc(t.GEQUAL);break;case Oh:t.depthFunc(t.GREATER);break;case zh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Re=Ke}},setLocked:function(Ke){j=Ke},setClear:function(Ke){rt!==Ke&&(ze&&(Ke=1-Ke),t.clearDepth(Ke),rt=Ke)},reset:function(){j=!1,_e=null,Re=null,rt=null,ze=!1}}}function s(){let j=!1,ze=null,_e=null,Re=null,rt=null,Ke=null,mt=null,jt=null,pn=null;return{setTest:function(Xt){j||(Xt?Ee(t.STENCIL_TEST):He(t.STENCIL_TEST))},setMask:function(Xt){ze!==Xt&&!j&&(t.stencilMask(Xt),ze=Xt)},setFunc:function(Xt,Qn,mn){(_e!==Xt||Re!==Qn||rt!==mn)&&(t.stencilFunc(Xt,Qn,mn),_e=Xt,Re=Qn,rt=mn)},setOp:function(Xt,Qn,mn){(Ke!==Xt||mt!==Qn||jt!==mn)&&(t.stencilOp(Xt,Qn,mn),Ke=Xt,mt=Qn,jt=mn)},setLocked:function(Xt){j=Xt},setClear:function(Xt){pn!==Xt&&(t.clearStencil(Xt),pn=Xt)},reset:function(){j=!1,ze=null,_e=null,Re=null,rt=null,Ke=null,mt=null,jt=null,pn=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},h={},u=new WeakMap,d=[],p=null,g=!1,v=null,m=null,_=null,M=null,x=null,E=null,w=null,b=new ht(0,0,0),T=0,y=!1,S=null,P=null,k=null,F=null,I=null,U=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ce=0,G=t.getParameter(t.VERSION);G.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(G)[1]),Y=ce>=1):G.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Y=ce>=2);let de=null,Me={},ae=t.getParameter(t.SCISSOR_BOX),Ve=t.getParameter(t.VIEWPORT),Ue=new hn().fromArray(ae),ne=new hn().fromArray(Ve);function Se(j,ze,_e,Re){let rt=new Uint8Array(4),Ke=t.createTexture();t.bindTexture(j,Ke),t.texParameteri(j,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(j,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let mt=0;mt<_e;mt++)j===t.TEXTURE_3D||j===t.TEXTURE_2D_ARRAY?t.texImage3D(ze,0,t.RGBA,1,1,Re,0,t.RGBA,t.UNSIGNED_BYTE,rt):t.texImage2D(ze+mt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,rt);return Ke}let ke={};ke[t.TEXTURE_2D]=Se(t.TEXTURE_2D,t.TEXTURE_2D,1),ke[t.TEXTURE_CUBE_MAP]=Se(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[t.TEXTURE_2D_ARRAY]=Se(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ke[t.TEXTURE_3D]=Se(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ee(t.DEPTH_TEST),a.setFunc(Ma),X(!1),ie(wm),Ee(t.CULL_FACE),R(Ds);function Ee(j){f[j]!==!0&&(t.enable(j),f[j]=!0)}function He(j){f[j]!==!1&&(t.disable(j),f[j]=!1)}function it(j,ze){return h[j]!==ze?(t.bindFramebuffer(j,ze),h[j]=ze,j===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=ze),j===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=ze),!0):!1}function $(j,ze){let _e=d,Re=!1;if(j){_e=u.get(ze),_e===void 0&&(_e=[],u.set(ze,_e));let rt=j.textures;if(_e.length!==rt.length||_e[0]!==t.COLOR_ATTACHMENT0){for(let Ke=0,mt=rt.length;Ke<mt;Ke++)_e[Ke]=t.COLOR_ATTACHMENT0+Ke;_e.length=rt.length,Re=!0}}else _e[0]!==t.BACK&&(_e[0]=t.BACK,Re=!0);Re&&t.drawBuffers(_e)}function Pe(j){return p!==j?(t.useProgram(j),p=j,!0):!1}let K={[Ps]:t.FUNC_ADD,[dv]:t.FUNC_SUBTRACT,[pv]:t.FUNC_REVERSE_SUBTRACT};K[mv]=t.MIN,K[gv]=t.MAX;let ge={[Dh]:t.ZERO,[Ho]:t.ONE,[vv]:t.SRC_COLOR,[th]:t.SRC_ALPHA,[Sv]:t.SRC_ALPHA_SATURATE,[_v]:t.DST_COLOR,[yv]:t.DST_ALPHA,[xv]:t.ONE_MINUS_SRC_COLOR,[nh]:t.ONE_MINUS_SRC_ALPHA,[bv]:t.ONE_MINUS_DST_COLOR,[Mv]:t.ONE_MINUS_DST_ALPHA,[wv]:t.CONSTANT_COLOR,[Tv]:t.ONE_MINUS_CONSTANT_COLOR,[Av]:t.CONSTANT_ALPHA,[Ev]:t.ONE_MINUS_CONSTANT_ALPHA};function R(j,ze,_e,Re,rt,Ke,mt,jt,pn,Xt){if(j===Ds){g===!0&&(He(t.BLEND),g=!1);return}if(g===!1&&(Ee(t.BLEND),g=!0),j!==Lh){if(j!==v||Xt!==y){if((m!==Ps||x!==Ps)&&(t.blendEquation(t.FUNC_ADD),m=Ps,x=Ps),Xt)switch(j){case Rs:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Mi:t.blendFunc(t.ONE,t.ONE);break;case Am:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Em:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Rs:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Mi:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Am:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Em:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}_=null,M=null,E=null,w=null,b.set(0,0,0),T=0,v=j,y=Xt}return}rt=rt||ze,Ke=Ke||_e,mt=mt||Re,(ze!==m||rt!==x)&&(t.blendEquationSeparate(K[ze],K[rt]),m=ze,x=rt),(_e!==_||Re!==M||Ke!==E||mt!==w)&&(t.blendFuncSeparate(ge[_e],ge[Re],ge[Ke],ge[mt]),_=_e,M=Re,E=Ke,w=mt),(jt.equals(b)===!1||pn!==T)&&(t.blendColor(jt.r,jt.g,jt.b,pn),b.copy(jt),T=pn),v=j,y=!1}function z(j,ze){j.side===on?He(t.CULL_FACE):Ee(t.CULL_FACE);let _e=j.side===Pi;ze&&(_e=!_e),X(_e),j.blending===Rs&&j.transparent===!1?R(Ds):R(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),a.setFunc(j.depthFunc),a.setTest(j.depthTest),a.setMask(j.depthWrite),r.setMask(j.colorWrite);let Re=j.stencilWrite;o.setTest(Re),Re&&(o.setMask(j.stencilWriteMask),o.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),o.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Te(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?Ee(t.SAMPLE_ALPHA_TO_COVERAGE):He(t.SAMPLE_ALPHA_TO_COVERAGE)}function X(j){S!==j&&(j?t.frontFace(t.CW):t.frontFace(t.CCW),S=j)}function ie(j){j!==hv?(Ee(t.CULL_FACE),j!==P&&(j===wm?t.cullFace(t.BACK):j===uv?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):He(t.CULL_FACE),P=j}function fe(j){j!==k&&(Y&&t.lineWidth(j),k=j)}function Te(j,ze,_e){j?(Ee(t.POLYGON_OFFSET_FILL),(F!==ze||I!==_e)&&(t.polygonOffset(ze,_e),F=ze,I=_e)):He(t.POLYGON_OFFSET_FILL)}function ye(j){j?Ee(t.SCISSOR_TEST):He(t.SCISSOR_TEST)}function D(j){j===void 0&&(j=t.TEXTURE0+U-1),de!==j&&(t.activeTexture(j),de=j)}function C(j,ze,_e){_e===void 0&&(de===null?_e=t.TEXTURE0+U-1:_e=de);let Re=Me[_e];Re===void 0&&(Re={type:void 0,texture:void 0},Me[_e]=Re),(Re.type!==j||Re.texture!==ze)&&(de!==_e&&(t.activeTexture(_e),de=_e),t.bindTexture(j,ze||ke[j]),Re.type=j,Re.texture=ze)}function ee(){let j=Me[de];j!==void 0&&j.type!==void 0&&(t.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function ve(){try{t.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function we(){try{t.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ue(){try{t.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function je(){try{t.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function me(){try{t.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Je(){try{t.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function dt(){try{t.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Le(){try{t.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function We(){try{t.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function at(){try{t.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function st(j){Ue.equals(j)===!1&&(t.scissor(j.x,j.y,j.z,j.w),Ue.copy(j))}function tt(j){ne.equals(j)===!1&&(t.viewport(j.x,j.y,j.z,j.w),ne.copy(j))}function vt(j,ze){let _e=c.get(ze);_e===void 0&&(_e=new WeakMap,c.set(ze,_e));let Re=_e.get(j);Re===void 0&&(Re=t.getUniformBlockIndex(ze,j.name),_e.set(j,Re))}function Et(j,ze){let Re=c.get(ze).get(j);l.get(ze)!==Re&&(t.uniformBlockBinding(ze,Re,j.__bindingPointIndex),l.set(ze,Re))}function wt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},de=null,Me={},h={},u=new WeakMap,d=[],p=null,g=!1,v=null,m=null,_=null,M=null,x=null,E=null,w=null,b=new ht(0,0,0),T=0,y=!1,S=null,P=null,k=null,F=null,I=null,Ue.set(0,0,t.canvas.width,t.canvas.height),ne.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ee,disable:He,bindFramebuffer:it,drawBuffers:$,useProgram:Pe,setBlending:R,setMaterial:z,setFlipSided:X,setCullFace:ie,setLineWidth:fe,setPolygonOffset:Te,setScissorTest:ye,activeTexture:D,bindTexture:C,unbindTexture:ee,compressedTexImage2D:ve,compressedTexImage3D:we,texImage2D:We,texImage3D:at,updateUBOMapping:vt,uniformBlockBinding:Et,texStorage2D:dt,texStorage3D:Le,texSubImage2D:ue,texSubImage3D:je,compressedTexSubImage2D:me,compressedTexSubImage3D:Je,scissor:st,viewport:tt,reset:wt}}function D5(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,f=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,C){return d?new OffscreenCanvas(D,C):Io("canvas")}function g(D,C,ee){let ve=1,we=ye(D);if((we.width>ee||we.height>ee)&&(ve=ee/Math.max(we.width,we.height)),ve<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ue=Math.floor(ve*we.width),je=Math.floor(ve*we.height);h===void 0&&(h=p(ue,je));let me=C?p(ue,je):h;return me.width=ue,me.height=je,me.getContext("2d").drawImage(D,0,0,ue,je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+we.width+"x"+we.height+") to ("+ue+"x"+je+")."),me}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+we.width+"x"+we.height+")."),D;return D}function v(D){return D.generateMipmaps}function m(D){t.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?t.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(D,C,ee,ve,we=!1){if(D!==null){if(t[D]!==void 0)return t[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ue=C;if(C===t.RED&&(ee===t.FLOAT&&(ue=t.R32F),ee===t.HALF_FLOAT&&(ue=t.R16F),ee===t.UNSIGNED_BYTE&&(ue=t.R8)),C===t.RED_INTEGER&&(ee===t.UNSIGNED_BYTE&&(ue=t.R8UI),ee===t.UNSIGNED_SHORT&&(ue=t.R16UI),ee===t.UNSIGNED_INT&&(ue=t.R32UI),ee===t.BYTE&&(ue=t.R8I),ee===t.SHORT&&(ue=t.R16I),ee===t.INT&&(ue=t.R32I)),C===t.RG&&(ee===t.FLOAT&&(ue=t.RG32F),ee===t.HALF_FLOAT&&(ue=t.RG16F),ee===t.UNSIGNED_BYTE&&(ue=t.RG8)),C===t.RG_INTEGER&&(ee===t.UNSIGNED_BYTE&&(ue=t.RG8UI),ee===t.UNSIGNED_SHORT&&(ue=t.RG16UI),ee===t.UNSIGNED_INT&&(ue=t.RG32UI),ee===t.BYTE&&(ue=t.RG8I),ee===t.SHORT&&(ue=t.RG16I),ee===t.INT&&(ue=t.RG32I)),C===t.RGB_INTEGER&&(ee===t.UNSIGNED_BYTE&&(ue=t.RGB8UI),ee===t.UNSIGNED_SHORT&&(ue=t.RGB16UI),ee===t.UNSIGNED_INT&&(ue=t.RGB32UI),ee===t.BYTE&&(ue=t.RGB8I),ee===t.SHORT&&(ue=t.RGB16I),ee===t.INT&&(ue=t.RGB32I)),C===t.RGBA_INTEGER&&(ee===t.UNSIGNED_BYTE&&(ue=t.RGBA8UI),ee===t.UNSIGNED_SHORT&&(ue=t.RGBA16UI),ee===t.UNSIGNED_INT&&(ue=t.RGBA32UI),ee===t.BYTE&&(ue=t.RGBA8I),ee===t.SHORT&&(ue=t.RGBA16I),ee===t.INT&&(ue=t.RGBA32I)),C===t.RGB&&ee===t.UNSIGNED_INT_5_9_9_9_REV&&(ue=t.RGB9_E5),C===t.RGBA){let je=we?Xl:Qt.getTransfer(ve);ee===t.FLOAT&&(ue=t.RGBA32F),ee===t.HALF_FLOAT&&(ue=t.RGBA16F),ee===t.UNSIGNED_BYTE&&(ue=je===gn?t.SRGB8_ALPHA8:t.RGBA8),ee===t.UNSIGNED_SHORT_4_4_4_4&&(ue=t.RGBA4),ee===t.UNSIGNED_SHORT_5_5_5_1&&(ue=t.RGB5_A1)}return(ue===t.R16F||ue===t.R32F||ue===t.RG16F||ue===t.RG32F||ue===t.RGBA16F||ue===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function x(D,C){let ee;return D?C===null||C===Yr||C===qo?ee=t.DEPTH24_STENCIL8:C===Us?ee=t.DEPTH32F_STENCIL8:C===Wo&&(ee=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Yr||C===qo?ee=t.DEPTH_COMPONENT24:C===Us?ee=t.DEPTH_COMPONENT32F:C===Wo&&(ee=t.DEPTH_COMPONENT16),ee}function E(D,C){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ni&&D.minFilter!==oi?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function w(D){let C=D.target;C.removeEventListener("dispose",w),T(C),C.isVideoTexture&&f.delete(C)}function b(D){let C=D.target;C.removeEventListener("dispose",b),S(C)}function T(D){let C=i.get(D);if(C.__webglInit===void 0)return;let ee=D.source,ve=u.get(ee);if(ve){let we=ve[C.__cacheKey];we.usedTimes--,we.usedTimes===0&&y(D),Object.keys(ve).length===0&&u.delete(ee)}i.remove(D)}function y(D){let C=i.get(D);t.deleteTexture(C.__webglTexture);let ee=D.source,ve=u.get(ee);delete ve[C.__cacheKey],a.memory.textures--}function S(D){let C=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(C.__webglFramebuffer[ve]))for(let we=0;we<C.__webglFramebuffer[ve].length;we++)t.deleteFramebuffer(C.__webglFramebuffer[ve][we]);else t.deleteFramebuffer(C.__webglFramebuffer[ve]);C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer[ve])}else{if(Array.isArray(C.__webglFramebuffer))for(let ve=0;ve<C.__webglFramebuffer.length;ve++)t.deleteFramebuffer(C.__webglFramebuffer[ve]);else t.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&t.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ve=0;ve<C.__webglColorRenderbuffer.length;ve++)C.__webglColorRenderbuffer[ve]&&t.deleteRenderbuffer(C.__webglColorRenderbuffer[ve]);C.__webglDepthRenderbuffer&&t.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ee=D.textures;for(let ve=0,we=ee.length;ve<we;ve++){let ue=i.get(ee[ve]);ue.__webglTexture&&(t.deleteTexture(ue.__webglTexture),a.memory.textures--),i.remove(ee[ve])}i.remove(D)}let P=0;function k(){P=0}function F(){let D=P;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),P+=1,D}function I(D){let C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function U(D,C){let ee=i.get(D);if(D.isVideoTexture&&fe(D),D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){let ve=D.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(ee,D,C);return}}n.bindTexture(t.TEXTURE_2D,ee.__webglTexture,t.TEXTURE0+C)}function Y(D,C){let ee=i.get(D);if(D.version>0&&ee.__version!==D.version){ne(ee,D,C);return}n.bindTexture(t.TEXTURE_2D_ARRAY,ee.__webglTexture,t.TEXTURE0+C)}function ce(D,C){let ee=i.get(D);if(D.version>0&&ee.__version!==D.version){ne(ee,D,C);return}n.bindTexture(t.TEXTURE_3D,ee.__webglTexture,t.TEXTURE0+C)}function G(D,C){let ee=i.get(D);if(D.version>0&&ee.__version!==D.version){Se(ee,D,C);return}n.bindTexture(t.TEXTURE_CUBE_MAP,ee.__webglTexture,t.TEXTURE0+C)}let de={[_r]:t.REPEAT,[Wr]:t.CLAMP_TO_EDGE,[ih]:t.MIRRORED_REPEAT},Me={[Ni]:t.NEAREST,[Pv]:t.NEAREST_MIPMAP_NEAREST,[wc]:t.NEAREST_MIPMAP_LINEAR,[oi]:t.LINEAR,[Zh]:t.LINEAR_MIPMAP_NEAREST,[hs]:t.LINEAR_MIPMAP_LINEAR},ae={[kv]:t.NEVER,[zv]:t.ALWAYS,[Fv]:t.LESS,[Nm]:t.LEQUAL,[Uv]:t.EQUAL,[Ov]:t.GEQUAL,[Bv]:t.GREATER,[Nv]:t.NOTEQUAL};function Ve(D,C){if(C.type===Us&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===oi||C.magFilter===Zh||C.magFilter===wc||C.magFilter===hs||C.minFilter===oi||C.minFilter===Zh||C.minFilter===wc||C.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(D,t.TEXTURE_WRAP_S,de[C.wrapS]),t.texParameteri(D,t.TEXTURE_WRAP_T,de[C.wrapT]),(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)&&t.texParameteri(D,t.TEXTURE_WRAP_R,de[C.wrapR]),t.texParameteri(D,t.TEXTURE_MAG_FILTER,Me[C.magFilter]),t.texParameteri(D,t.TEXTURE_MIN_FILTER,Me[C.minFilter]),C.compareFunction&&(t.texParameteri(D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(D,t.TEXTURE_COMPARE_FUNC,ae[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ni||C.minFilter!==wc&&C.minFilter!==hs||C.type===Us&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");t.texParameterf(D,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Ue(D,C){let ee=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",w));let ve=C.source,we=u.get(ve);we===void 0&&(we={},u.set(ve,we));let ue=I(C);if(ue!==D.__cacheKey){we[ue]===void 0&&(we[ue]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),we[ue].usedTimes++;let je=we[D.__cacheKey];je!==void 0&&(we[D.__cacheKey].usedTimes--,je.usedTimes===0&&y(C)),D.__cacheKey=ue,D.__webglTexture=we[ue].texture}return ee}function ne(D,C,ee){let ve=t.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ve=t.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ve=t.TEXTURE_3D);let we=Ue(D,C),ue=C.source;n.bindTexture(ve,D.__webglTexture,t.TEXTURE0+ee);let je=i.get(ue);if(ue.version!==je.__version||we===!0){n.activeTexture(t.TEXTURE0+ee);let me=Qt.getPrimaries(Qt.workingColorSpace),Je=C.colorSpace===Bs?null:Qt.getPrimaries(C.colorSpace),dt=C.colorSpace===Bs||me===Je?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Le=g(C.image,!1,s.maxTextureSize);Le=Te(C,Le);let We=r.convert(C.format,C.colorSpace),at=r.convert(C.type),st=M(C.internalFormat,We,at,C.colorSpace,C.isVideoTexture);Ve(ve,C);let tt,vt=C.mipmaps,Et=C.isVideoTexture!==!0,wt=je.__version===void 0||we===!0,j=ue.dataReady,ze=E(C,Le);if(C.isDepthTexture)st=x(C.format===Xo,C.type),wt&&(Et?n.texStorage2D(t.TEXTURE_2D,1,st,Le.width,Le.height):n.texImage2D(t.TEXTURE_2D,0,st,Le.width,Le.height,0,We,at,null));else if(C.isDataTexture)if(vt.length>0){Et&&wt&&n.texStorage2D(t.TEXTURE_2D,ze,st,vt[0].width,vt[0].height);for(let _e=0,Re=vt.length;_e<Re;_e++)tt=vt[_e],Et?j&&n.texSubImage2D(t.TEXTURE_2D,_e,0,0,tt.width,tt.height,We,at,tt.data):n.texImage2D(t.TEXTURE_2D,_e,st,tt.width,tt.height,0,We,at,tt.data);C.generateMipmaps=!1}else Et?(wt&&n.texStorage2D(t.TEXTURE_2D,ze,st,Le.width,Le.height),j&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Le.width,Le.height,We,at,Le.data)):n.texImage2D(t.TEXTURE_2D,0,st,Le.width,Le.height,0,We,at,Le.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Et&&wt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ze,st,vt[0].width,vt[0].height,Le.depth);for(let _e=0,Re=vt.length;_e<Re;_e++)if(tt=vt[_e],C.format!==zi)if(We!==null)if(Et){if(j)if(C.layerUpdates.size>0){let rt=Xm(tt.width,tt.height,C.format,C.type);for(let Ke of C.layerUpdates){let mt=tt.data.subarray(Ke*rt/tt.data.BYTES_PER_ELEMENT,(Ke+1)*rt/tt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_e,0,0,Ke,tt.width,tt.height,1,We,mt)}C.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_e,0,0,0,tt.width,tt.height,Le.depth,We,tt.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,_e,st,tt.width,tt.height,Le.depth,0,tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?j&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,_e,0,0,0,tt.width,tt.height,Le.depth,We,at,tt.data):n.texImage3D(t.TEXTURE_2D_ARRAY,_e,st,tt.width,tt.height,Le.depth,0,We,at,tt.data)}else{Et&&wt&&n.texStorage2D(t.TEXTURE_2D,ze,st,vt[0].width,vt[0].height);for(let _e=0,Re=vt.length;_e<Re;_e++)tt=vt[_e],C.format!==zi?We!==null?Et?j&&n.compressedTexSubImage2D(t.TEXTURE_2D,_e,0,0,tt.width,tt.height,We,tt.data):n.compressedTexImage2D(t.TEXTURE_2D,_e,st,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?j&&n.texSubImage2D(t.TEXTURE_2D,_e,0,0,tt.width,tt.height,We,at,tt.data):n.texImage2D(t.TEXTURE_2D,_e,st,tt.width,tt.height,0,We,at,tt.data)}else if(C.isDataArrayTexture)if(Et){if(wt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ze,st,Le.width,Le.height,Le.depth),j)if(C.layerUpdates.size>0){let _e=Xm(Le.width,Le.height,C.format,C.type);for(let Re of C.layerUpdates){let rt=Le.data.subarray(Re*_e/Le.data.BYTES_PER_ELEMENT,(Re+1)*_e/Le.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Re,Le.width,Le.height,1,We,at,rt)}C.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Le.width,Le.height,Le.depth,We,at,Le.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,st,Le.width,Le.height,Le.depth,0,We,at,Le.data);else if(C.isData3DTexture)Et?(wt&&n.texStorage3D(t.TEXTURE_3D,ze,st,Le.width,Le.height,Le.depth),j&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Le.width,Le.height,Le.depth,We,at,Le.data)):n.texImage3D(t.TEXTURE_3D,0,st,Le.width,Le.height,Le.depth,0,We,at,Le.data);else if(C.isFramebufferTexture){if(wt)if(Et)n.texStorage2D(t.TEXTURE_2D,ze,st,Le.width,Le.height);else{let _e=Le.width,Re=Le.height;for(let rt=0;rt<ze;rt++)n.texImage2D(t.TEXTURE_2D,rt,st,_e,Re,0,We,at,null),_e>>=1,Re>>=1}}else if(vt.length>0){if(Et&&wt){let _e=ye(vt[0]);n.texStorage2D(t.TEXTURE_2D,ze,st,_e.width,_e.height)}for(let _e=0,Re=vt.length;_e<Re;_e++)tt=vt[_e],Et?j&&n.texSubImage2D(t.TEXTURE_2D,_e,0,0,We,at,tt):n.texImage2D(t.TEXTURE_2D,_e,st,We,at,tt);C.generateMipmaps=!1}else if(Et){if(wt){let _e=ye(Le);n.texStorage2D(t.TEXTURE_2D,ze,st,_e.width,_e.height)}j&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,We,at,Le)}else n.texImage2D(t.TEXTURE_2D,0,st,We,at,Le);v(C)&&m(ve),je.__version=ue.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function Se(D,C,ee){if(C.image.length!==6)return;let ve=Ue(D,C),we=C.source;n.bindTexture(t.TEXTURE_CUBE_MAP,D.__webglTexture,t.TEXTURE0+ee);let ue=i.get(we);if(we.version!==ue.__version||ve===!0){n.activeTexture(t.TEXTURE0+ee);let je=Qt.getPrimaries(Qt.workingColorSpace),me=C.colorSpace===Bs?null:Qt.getPrimaries(C.colorSpace),Je=C.colorSpace===Bs||je===me?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let dt=C.isCompressedTexture||C.image[0].isCompressedTexture,Le=C.image[0]&&C.image[0].isDataTexture,We=[];for(let Re=0;Re<6;Re++)!dt&&!Le?We[Re]=g(C.image[Re],!0,s.maxCubemapSize):We[Re]=Le?C.image[Re].image:C.image[Re],We[Re]=Te(C,We[Re]);let at=We[0],st=r.convert(C.format,C.colorSpace),tt=r.convert(C.type),vt=M(C.internalFormat,st,tt,C.colorSpace),Et=C.isVideoTexture!==!0,wt=ue.__version===void 0||ve===!0,j=we.dataReady,ze=E(C,at);Ve(t.TEXTURE_CUBE_MAP,C);let _e;if(dt){Et&&wt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ze,vt,at.width,at.height);for(let Re=0;Re<6;Re++){_e=We[Re].mipmaps;for(let rt=0;rt<_e.length;rt++){let Ke=_e[rt];C.format!==zi?st!==null?Et?j&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,0,0,Ke.width,Ke.height,st,Ke.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,vt,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?j&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,0,0,Ke.width,Ke.height,st,tt,Ke.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt,vt,Ke.width,Ke.height,0,st,tt,Ke.data)}}}else{if(_e=C.mipmaps,Et&&wt){_e.length>0&&ze++;let Re=ye(We[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ze,vt,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Le){Et?j&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,We[Re].width,We[Re].height,st,tt,We[Re].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,vt,We[Re].width,We[Re].height,0,st,tt,We[Re].data);for(let rt=0;rt<_e.length;rt++){let mt=_e[rt].image[Re].image;Et?j&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,0,0,mt.width,mt.height,st,tt,mt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,vt,mt.width,mt.height,0,st,tt,mt.data)}}else{Et?j&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,st,tt,We[Re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,vt,st,tt,We[Re]);for(let rt=0;rt<_e.length;rt++){let Ke=_e[rt];Et?j&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,0,0,st,tt,Ke.image[Re]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,rt+1,vt,st,tt,Ke.image[Re])}}}v(C)&&m(t.TEXTURE_CUBE_MAP),ue.__version=we.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function ke(D,C,ee,ve,we,ue){let je=r.convert(ee.format,ee.colorSpace),me=r.convert(ee.type),Je=M(ee.internalFormat,je,me,ee.colorSpace),dt=i.get(C),Le=i.get(ee);if(Le.__renderTarget=C,!dt.__hasExternalTextures){let We=Math.max(1,C.width>>ue),at=Math.max(1,C.height>>ue);we===t.TEXTURE_3D||we===t.TEXTURE_2D_ARRAY?n.texImage3D(we,ue,Je,We,at,C.depth,0,je,me,null):n.texImage2D(we,ue,Je,We,at,0,je,me,null)}n.bindFramebuffer(t.FRAMEBUFFER,D),ie(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ve,we,Le.__webglTexture,0,X(C)):(we===t.TEXTURE_2D||we>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&we<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ve,we,Le.__webglTexture,ue),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ee(D,C,ee){if(t.bindRenderbuffer(t.RENDERBUFFER,D),C.depthBuffer){let ve=C.depthTexture,we=ve&&ve.isDepthTexture?ve.type:null,ue=x(C.stencilBuffer,we),je=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=X(C);ie(C)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,me,ue,C.width,C.height):ee?t.renderbufferStorageMultisample(t.RENDERBUFFER,me,ue,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,ue,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,je,t.RENDERBUFFER,D)}else{let ve=C.textures;for(let we=0;we<ve.length;we++){let ue=ve[we],je=r.convert(ue.format,ue.colorSpace),me=r.convert(ue.type),Je=M(ue.internalFormat,je,me,ue.colorSpace),dt=X(C);ee&&ie(C)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,dt,Je,C.width,C.height):ie(C)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,dt,Je,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,Je,C.width,C.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function He(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ve=i.get(C.depthTexture);ve.__renderTarget=C,(!ve.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),U(C.depthTexture,0);let we=ve.__webglTexture,ue=X(C);if(C.depthTexture.format===Ro)ie(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,we,0,ue):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,we,0);else if(C.depthTexture.format===Xo)ie(C)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,we,0,ue):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,we,0);else throw new Error("Unknown depthTexture format")}function it(D){let C=i.get(D),ee=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){let ve=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ve){let we=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ve.removeEventListener("dispose",we)};ve.addEventListener("dispose",we),C.__depthDisposeCallback=we}C.__boundDepthTexture=ve}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");let ve=D.texture.mipmaps;ve&&ve.length>0?He(C.__webglFramebuffer[0],D):He(C.__webglFramebuffer,D)}else if(ee){C.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[ve]),C.__webglDepthbuffer[ve]===void 0)C.__webglDepthbuffer[ve]=t.createRenderbuffer(),Ee(C.__webglDepthbuffer[ve],D,!1);else{let we=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=C.__webglDepthbuffer[ve];t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,we,t.RENDERBUFFER,ue)}}else{let ve=D.texture.mipmaps;if(ve&&ve.length>0?n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=t.createRenderbuffer(),Ee(C.__webglDepthbuffer,D,!1);else{let we=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=C.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,we,t.RENDERBUFFER,ue)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function $(D,C,ee){let ve=i.get(D);C!==void 0&&ke(ve.__webglFramebuffer,D,D.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),ee!==void 0&&it(D)}function Pe(D){let C=D.texture,ee=i.get(D),ve=i.get(C);D.addEventListener("dispose",b);let we=D.textures,ue=D.isWebGLCubeRenderTarget===!0,je=we.length>1;if(je||(ve.__webglTexture===void 0&&(ve.__webglTexture=t.createTexture()),ve.__version=C.version,a.memory.textures++),ue){ee.__webglFramebuffer=[];for(let me=0;me<6;me++)if(C.mipmaps&&C.mipmaps.length>0){ee.__webglFramebuffer[me]=[];for(let Je=0;Je<C.mipmaps.length;Je++)ee.__webglFramebuffer[me][Je]=t.createFramebuffer()}else ee.__webglFramebuffer[me]=t.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ee.__webglFramebuffer=[];for(let me=0;me<C.mipmaps.length;me++)ee.__webglFramebuffer[me]=t.createFramebuffer()}else ee.__webglFramebuffer=t.createFramebuffer();if(je)for(let me=0,Je=we.length;me<Je;me++){let dt=i.get(we[me]);dt.__webglTexture===void 0&&(dt.__webglTexture=t.createTexture(),a.memory.textures++)}if(D.samples>0&&ie(D)===!1){ee.__webglMultisampledFramebuffer=t.createFramebuffer(),ee.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let me=0;me<we.length;me++){let Je=we[me];ee.__webglColorRenderbuffer[me]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,ee.__webglColorRenderbuffer[me]);let dt=r.convert(Je.format,Je.colorSpace),Le=r.convert(Je.type),We=M(Je.internalFormat,dt,Le,Je.colorSpace,D.isXRRenderTarget===!0),at=X(D);t.renderbufferStorageMultisample(t.RENDERBUFFER,at,We,D.width,D.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,ee.__webglColorRenderbuffer[me])}t.bindRenderbuffer(t.RENDERBUFFER,null),D.depthBuffer&&(ee.__webglDepthRenderbuffer=t.createRenderbuffer(),Ee(ee.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ue){n.bindTexture(t.TEXTURE_CUBE_MAP,ve.__webglTexture),Ve(t.TEXTURE_CUBE_MAP,C);for(let me=0;me<6;me++)if(C.mipmaps&&C.mipmaps.length>0)for(let Je=0;Je<C.mipmaps.length;Je++)ke(ee.__webglFramebuffer[me][Je],D,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+me,Je);else ke(ee.__webglFramebuffer[me],D,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);v(C)&&m(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(je){for(let me=0,Je=we.length;me<Je;me++){let dt=we[me],Le=i.get(dt);n.bindTexture(t.TEXTURE_2D,Le.__webglTexture),Ve(t.TEXTURE_2D,dt),ke(ee.__webglFramebuffer,D,dt,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,0),v(dt)&&m(t.TEXTURE_2D)}n.unbindTexture()}else{let me=t.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(me=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(me,ve.__webglTexture),Ve(me,C),C.mipmaps&&C.mipmaps.length>0)for(let Je=0;Je<C.mipmaps.length;Je++)ke(ee.__webglFramebuffer[Je],D,C,t.COLOR_ATTACHMENT0,me,Je);else ke(ee.__webglFramebuffer,D,C,t.COLOR_ATTACHMENT0,me,0);v(C)&&m(me),n.unbindTexture()}D.depthBuffer&&it(D)}function K(D){let C=D.textures;for(let ee=0,ve=C.length;ee<ve;ee++){let we=C[ee];if(v(we)){let ue=_(D),je=i.get(we).__webglTexture;n.bindTexture(ue,je),m(ue),n.unbindTexture()}}}let ge=[],R=[];function z(D){if(D.samples>0){if(ie(D)===!1){let C=D.textures,ee=D.width,ve=D.height,we=t.COLOR_BUFFER_BIT,ue=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,je=i.get(D),me=C.length>1;if(me)for(let dt=0;dt<C.length;dt++)n.bindFramebuffer(t.FRAMEBUFFER,je.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+dt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,je.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+dt,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer);let Je=D.texture.mipmaps;Je&&Je.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,je.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let dt=0;dt<C.length;dt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(we|=t.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(we|=t.STENCIL_BUFFER_BIT)),me){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,je.__webglColorRenderbuffer[dt]);let Le=i.get(C[dt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Le,0)}t.blitFramebuffer(0,0,ee,ve,0,0,ee,ve,we,t.NEAREST),l===!0&&(ge.length=0,R.length=0,ge.push(t.COLOR_ATTACHMENT0+dt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ge.push(ue),R.push(ue),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,R)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),me)for(let dt=0;dt<C.length;dt++){n.bindFramebuffer(t.FRAMEBUFFER,je.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+dt,t.RENDERBUFFER,je.__webglColorRenderbuffer[dt]);let Le=i.get(C[dt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,je.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+dt,t.TEXTURE_2D,Le,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let C=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[C])}}}function X(D){return Math.min(s.maxSamples,D.samples)}function ie(D){let C=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function fe(D){let C=a.render.frame;f.get(D)!==C&&(f.set(D,C),D.update())}function Te(D,C){let ee=D.colorSpace,ve=D.format,we=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ee!==br&&ee!==Bs&&(Qt.getTransfer(ee)===gn?(ve!==zi||we!==Fs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),C}function ye(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=U,this.setTexture2DArray=Y,this.setTexture3D=ce,this.setTextureCube=G,this.rebindTextures=$,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=ie}function k5(t,e){function n(i,s=Bs){let r,a=Qt.getTransfer(s);if(i===Fs)return t.UNSIGNED_BYTE;if(i===Jh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Qh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Lm)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Pm)return t.BYTE;if(i===Im)return t.SHORT;if(i===Wo)return t.UNSIGNED_SHORT;if(i===jh)return t.INT;if(i===Yr)return t.UNSIGNED_INT;if(i===Us)return t.FLOAT;if(i===Oi)return t.HALF_FLOAT;if(i===Dm)return t.ALPHA;if(i===km)return t.RGB;if(i===zi)return t.RGBA;if(i===Ro)return t.DEPTH_COMPONENT;if(i===Xo)return t.DEPTH_STENCIL;if(i===eu)return t.RED;if(i===tu)return t.RED_INTEGER;if(i===Fm)return t.RG;if(i===nu)return t.RG_INTEGER;if(i===iu)return t.RGBA_INTEGER;if(i===Tc||i===Ac||i===Ec||i===Cc)if(a===gn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Tc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Tc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ac)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ec)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===su||i===ru||i===au||i===ou)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===su)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ru)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===au)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ou)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lu||i===cu||i===fu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===lu||i===cu)return a===gn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fu)return a===gn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hu||i===uu||i===du||i===pu||i===mu||i===gu||i===vu||i===xu||i===yu||i===Mu||i===_u||i===bu||i===Su||i===wu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hu)return a===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uu)return a===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===du)return a===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pu)return a===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mu)return a===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gu)return a===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vu)return a===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xu)return a===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yu)return a===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mu)return a===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_u)return a===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bu)return a===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Su)return a===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wu)return a===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rc||i===Tu||i===Au)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Rc)return a===gn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Au)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Um||i===Eu||i===Cu||i===Ru)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Eu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ru)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qo?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var F5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U5=`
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

}`,r0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){let s=new Ci,r=e.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!==i.depthNear||n.depthFar!==i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new Bt({vertexShader:F5,fragmentShader:U5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ut(new Wt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},a0=class extends Sr{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,p=null,g=new r0,v=n.getContextAttributes(),m=null,_=null,M=[],x=[],E=new Fe,w=null,b=new ti;b.viewport=new hn;let T=new ti;T.viewport=new hn;let y=[b,T],S=new Ph,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let Se=M[ne];return Se===void 0&&(Se=new ko,M[ne]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(ne){let Se=M[ne];return Se===void 0&&(Se=new ko,M[ne]=Se),Se.getGripSpace()},this.getHand=function(ne){let Se=M[ne];return Se===void 0&&(Se=new ko,M[ne]=Se),Se.getHandSpace()};function F(ne){let Se=x.indexOf(ne.inputSource);if(Se===-1)return;let ke=M[Se];ke!==void 0&&(ke.update(ne.inputSource,ne.frame,c||a),ke.dispatchEvent({type:ne.type,data:ne.inputSource}))}function I(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",U);for(let ne=0;ne<M.length;ne++){let Se=x[ne];Se!==null&&(x[ne]=null,M[ne].disconnect(Se))}P=null,k=null,g.reset(),e.setRenderTarget(m),d=null,u=null,h=null,s=null,_=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",I),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,Ee=null,He=null;v.depth&&(He=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ke=v.stencil?Xo:Ro,Ee=v.stencil?qo:Yr);let it={colorFormat:n.RGBA8,depthFormat:He,scaleFactor:r};h=new XRWebGLBinding(s,n),u=h.createProjectionLayer(it),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Zn(u.textureWidth,u.textureHeight,{format:zi,type:Fs,depthTexture:new tc(u.textureWidth,u.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ke={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,n,ke),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Zn(d.framebufferWidth,d.framebufferHeight,{format:zi,type:Fs,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ue.setContext(s),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(ne){for(let Se=0;Se<ne.removed.length;Se++){let ke=ne.removed[Se],Ee=x.indexOf(ke);Ee>=0&&(x[Ee]=null,M[Ee].disconnect(ke))}for(let Se=0;Se<ne.added.length;Se++){let ke=ne.added[Se],Ee=x.indexOf(ke);if(Ee===-1){for(let it=0;it<M.length;it++)if(it>=x.length){x.push(ke),Ee=it;break}else if(x[it]===null){x[it]=ke,Ee=it;break}if(Ee===-1)break}let He=M[Ee];He&&He.connect(ke)}}let Y=new W,ce=new W;function G(ne,Se,ke){Y.setFromMatrixPosition(Se.matrixWorld),ce.setFromMatrixPosition(ke.matrixWorld);let Ee=Y.distanceTo(ce),He=Se.projectionMatrix.elements,it=ke.projectionMatrix.elements,$=He[14]/(He[10]-1),Pe=He[14]/(He[10]+1),K=(He[9]+1)/He[5],ge=(He[9]-1)/He[5],R=(He[8]-1)/He[0],z=(it[8]+1)/it[0],X=$*R,ie=$*z,fe=Ee/(-R+z),Te=fe*-R;if(Se.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(Te),ne.translateZ(fe),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),He[10]===-1)ne.projectionMatrix.copy(Se.projectionMatrix),ne.projectionMatrixInverse.copy(Se.projectionMatrixInverse);else{let ye=$+fe,D=Pe+fe,C=X-Te,ee=ie+(Ee-Te),ve=K*Pe/D*ye,we=ge*Pe/D*ye;ne.projectionMatrix.makePerspective(C,ee,ve,we,ye,D),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function de(ne,Se){Se===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(Se.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let Se=ne.near,ke=ne.far;g.texture!==null&&(g.depthNear>0&&(Se=g.depthNear),g.depthFar>0&&(ke=g.depthFar)),S.near=T.near=b.near=Se,S.far=T.far=b.far=ke,(P!==S.near||k!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,k=S.far),b.layers.mask=ne.layers.mask|2,T.layers.mask=ne.layers.mask|4,S.layers.mask=b.layers.mask|T.layers.mask;let Ee=ne.parent,He=S.cameras;de(S,Ee);for(let it=0;it<He.length;it++)de(He[it],Ee);He.length===2?G(S,b,T):S.projectionMatrix.copy(b.projectionMatrix),Me(ne,S,Ee)};function Me(ne,Se,ke){ke===null?ne.matrix.copy(Se.matrixWorld):(ne.matrix.copy(ke.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(Se.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(Se.projectionMatrix),ne.projectionMatrixInverse.copy(Se.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Po*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(ne){l=ne,u!==null&&(u.fixedFoveation=ne),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ne)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let ae=null;function Ve(ne,Se){if(f=Se.getViewerPose(c||a),p=Se,f!==null){let ke=f.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ee=!1;ke.length!==S.cameras.length&&(S.cameras.length=0,Ee=!0);for(let $=0;$<ke.length;$++){let Pe=ke[$],K=null;if(d!==null)K=d.getViewport(Pe);else{let R=h.getViewSubImage(u,Pe);K=R.viewport,$===0&&(e.setRenderTargetTextures(_,R.colorTexture,R.depthStencilTexture),e.setRenderTarget(_))}let ge=y[$];ge===void 0&&(ge=new ti,ge.layers.enable($),ge.viewport=new hn,y[$]=ge),ge.matrix.fromArray(Pe.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Pe.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(K.x,K.y,K.width,K.height),$===0&&(S.matrix.copy(ge.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Ee===!0&&S.cameras.push(ge)}let He=s.enabledFeatures;if(He&&He.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let $=h.getDepthInformation(ke[0]);$&&$.isValid&&$.texture&&g.init(e,$,s.renderState)}}for(let ke=0;ke<M.length;ke++){let Ee=x[ke],He=M[ke];Ee!==null&&He!==void 0&&He.update(Ee,Se,c||a)}ae&&ae(ne,Se),Se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Se}),p=null}let Ue=new M2;Ue.setAnimationLoop(Ve),this.setAnimationLoop=function(ne){ae=ne},this.dispose=function(){}}},Da=new Ji,B5=new un;function N5(t,e){function n(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function i(v,m){m.color.getRGB(v.fogColor.value,Gm(t)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,_,M,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),h(v,m)):m.isMeshPhongMaterial?(r(v,m),f(v,m)):m.isMeshStandardMaterial?(r(v,m),u(v,m),m.isMeshPhysicalMaterial&&d(v,m,x)):m.isMeshMatcapMaterial?(r(v,m),p(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),g(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(a(v,m),m.isLineDashedMaterial&&o(v,m)):m.isPointsMaterial?l(v,m,_,M):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,n(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,n(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===Pi&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,n(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===Pi&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,n(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,n(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let _=e.get(m),M=_.envMap,x=_.envMapRotation;M&&(v.envMap.value=M,Da.copy(x),Da.x*=-1,Da.y*=-1,Da.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Da.y*=-1,Da.z*=-1),v.envMapRotation.value.setFromMatrix4(B5.makeRotationFromEuler(Da)),v.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,v.aoMapTransform))}function a(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,n(m.map,v.mapTransform))}function o(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,_,M){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*_,v.scale.value=M*.5,m.map&&(v.map.value=m.map,n(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,n(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,n(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function f(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function h(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function u(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function d(v,m,_){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Pi&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=_.texture,v.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,m){m.matcap&&(v.matcap.value=m.matcap)}function g(v,m){let _=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(_.matrixWorld),v.nearDistance.value=_.shadow.camera.near,v.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function O5(t,e,n,i){let s={},r={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){let x=M.program;i.uniformBlockBinding(_,x)}function c(_,M){let x=s[_.id];x===void 0&&(p(_),x=f(_),s[_.id]=x,_.addEventListener("dispose",v));let E=M.program;i.updateUBOMapping(_,E);let w=e.render.frame;r[_.id]!==w&&(u(_),r[_.id]=w)}function f(_){let M=h();_.__bindingPointIndex=M;let x=t.createBuffer(),E=_.__size,w=_.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,E,w),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,M,x),x}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let M=s[_.id],x=_.uniforms,E=_.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let w=0,b=x.length;w<b;w++){let T=Array.isArray(x[w])?x[w]:[x[w]];for(let y=0,S=T.length;y<S;y++){let P=T[y];if(d(P,w,y,E)===!0){let k=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],I=0;for(let U=0;U<F.length;U++){let Y=F[U],ce=g(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,t.bufferSubData(t.UNIFORM_BUFFER,k+I,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,I),I+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,k,P.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(_,M,x,E){let w=_.value,b=M+"_"+x;if(E[b]===void 0)return typeof w=="number"||typeof w=="boolean"?E[b]=w:E[b]=w.clone(),!0;{let T=E[b];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return E[b]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function p(_){let M=_.uniforms,x=0,E=16;for(let b=0,T=M.length;b<T;b++){let y=Array.isArray(M[b])?M[b]:[M[b]];for(let S=0,P=y.length;S<P;S++){let k=y[S],F=Array.isArray(k.value)?k.value:[k.value];for(let I=0,U=F.length;I<U;I++){let Y=F[I],ce=g(Y),G=x%E,de=G%ce.boundary,Me=G+de;x+=de,Me!==0&&E-Me<ce.storage&&(x+=E-Me),k.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=ce.storage}}}let w=x%E;return w>0&&(x+=E-w),_.__size=x,_.__cache={},this}function g(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function v(_){let M=_.target;M.removeEventListener("dispose",v);let x=a.indexOf(M.__bindingPointIndex);a.splice(x,1),t.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let _ in s)t.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Jo=class{constructor(e={}){let{canvas:n=Vv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,_=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ks,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,E=!1;this._outputColorSpace=an;let w=0,b=0,T=null,y=-1,S=null,P=new hn,k=new hn,F=null,I=new ht(0),U=0,Y=n.width,ce=n.height,G=1,de=null,Me=null,ae=new hn(0,0,Y,ce),Ve=new hn(0,0,Y,ce),Ue=!1,ne=new Uo,Se=!1,ke=!1,Ee=new un,He=new un,it=new W,$=new hn,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function ge(){return T===null?G:1}let R=i;function z(A,H){return n.getContext(A,H)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"176"}`),n.addEventListener("webglcontextlost",Re,!1),n.addEventListener("webglcontextrestored",rt,!1),n.addEventListener("webglcontextcreationerror",Ke,!1),R===null){let H="webgl2";if(R=z(H,A),R===null)throw z(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let X,ie,fe,Te,ye,D,C,ee,ve,we,ue,je,me,Je,dt,Le,We,at,st,tt,vt,Et,wt,j;function ze(){X=new iT(R),X.init(),Et=new k5(R,X),ie=new Zw(R,X,e,Et),fe=new L5(R,X),ie.reverseDepthBuffer&&u&&fe.buffers.depth.setReversed(!0),Te=new aT(R),ye=new y5,D=new D5(R,X,fe,ye,ie,Et,Te),C=new Jw(x),ee=new nT(x),ve=new uS(R),wt=new Yw(R,ve),we=new sT(R,ve,Te,wt),ue=new lT(R,we,ve,Te),st=new oT(R,ie,D),Le=new jw(ye),je=new x5(x,C,ee,X,ie,wt,Le),me=new N5(x,ye),Je=new _5,dt=new E5(X),at=new $w(x,C,ee,fe,ue,d,l),We=new P5(x,ue,ie),j=new O5(R,Te,ie,fe),tt=new Kw(R,X,Te),vt=new rT(R,X,Te),Te.programs=je.programs,x.capabilities=ie,x.extensions=X,x.properties=ye,x.renderLists=Je,x.shadowMap=We,x.state=fe,x.info=Te}ze();let _e=new a0(x,R);this.xr=_e,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let A=X.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=X.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(Y,ce,!1))},this.getSize=function(A){return A.set(Y,ce)},this.setSize=function(A,H,J=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=A,ce=H,n.width=Math.floor(A*G),n.height=Math.floor(H*G),J===!0&&(n.style.width=A+"px",n.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(Y*G,ce*G).floor()},this.setDrawingBufferSize=function(A,H,J){Y=A,ce=H,G=J,n.width=Math.floor(A*J),n.height=Math.floor(H*J),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(ae)},this.setViewport=function(A,H,J,q){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,H,J,q),fe.viewport(P.copy(ae).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy(Ve)},this.setScissor=function(A,H,J,q){A.isVector4?Ve.set(A.x,A.y,A.z,A.w):Ve.set(A,H,J,q),fe.scissor(k.copy(Ve).multiplyScalar(G).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(A){fe.setScissorTest(Ue=A)},this.setOpaqueSort=function(A){de=A},this.setTransparentSort=function(A){Me=A},this.getClearColor=function(A){return A.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,J=!0){let q=0;if(A){let N=!1;if(T!==null){let te=T.texture.format;N=te===iu||te===nu||te===tu}if(N){let te=T.texture.type,L=te===Fs||te===Yr||te===Wo||te===qo||te===Jh||te===Qh,B=at.getClearColor(),V=at.getClearAlpha(),re=B.r,pe=B.g,he=B.b;L?(p[0]=re,p[1]=pe,p[2]=he,p[3]=V,R.clearBufferuiv(R.COLOR,0,p)):(g[0]=re,g[1]=pe,g[2]=he,g[3]=V,R.clearBufferiv(R.COLOR,0,g))}else q|=R.COLOR_BUFFER_BIT}H&&(q|=R.DEPTH_BUFFER_BIT),J&&(q|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Re,!1),n.removeEventListener("webglcontextrestored",rt,!1),n.removeEventListener("webglcontextcreationerror",Ke,!1),at.dispose(),Je.dispose(),dt.dispose(),ye.dispose(),C.dispose(),ee.dispose(),ue.dispose(),wt.dispose(),j.dispose(),je.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",dr),_e.removeEventListener("sessionend",Xs),Un.stop()};function Re(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function rt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=Te.autoReset,H=We.enabled,J=We.autoUpdate,q=We.needsUpdate,N=We.type;ze(),Te.autoReset=A,We.enabled=H,We.autoUpdate=J,We.needsUpdate=q,We.type=N}function Ke(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function mt(A){let H=A.target;H.removeEventListener("dispose",mt),jt(H)}function jt(A){pn(A),ye.remove(A)}function pn(A){let H=ye.get(A).programs;H!==void 0&&(H.forEach(function(J){je.releaseProgram(J)}),A.isShaderMaterial&&je.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,J,q,N,te){H===null&&(H=Pe);let L=N.isMesh&&N.matrixWorld.determinant()<0,B=xt(A,H,J,q,N);fe.setMaterial(q,L);let V=J.index,re=1;if(q.wireframe===!0){if(V=we.getWireframeAttribute(J),V===void 0)return;re=2}let pe=J.drawRange,he=J.attributes.position,Oe=pe.start*re,Ie=(pe.start+pe.count)*re;te!==null&&(Oe=Math.max(Oe,te.start*re),Ie=Math.min(Ie,(te.start+te.count)*re)),V!==null?(Oe=Math.max(Oe,0),Ie=Math.min(Ie,V.count)):he!=null&&(Oe=Math.max(Oe,0),Ie=Math.min(Ie,he.count));let qe=Ie-Oe;if(qe<0||qe===1/0)return;wt.setup(N,q,B,J,V);let ft,pt=tt;if(V!==null&&(ft=ve.get(V),pt=vt,pt.setIndex(ft)),N.isMesh)q.wireframe===!0?(fe.setLineWidth(q.wireframeLinewidth*ge()),pt.setMode(R.LINES)):pt.setMode(R.TRIANGLES);else if(N.isLine){let Ye=q.linewidth;Ye===void 0&&(Ye=1),fe.setLineWidth(Ye*ge()),N.isLineSegments?pt.setMode(R.LINES):N.isLineLoop?pt.setMode(R.LINE_LOOP):pt.setMode(R.LINE_STRIP)}else N.isPoints?pt.setMode(R.POINTS):N.isSprite&&pt.setMode(R.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Pc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))pt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ye=N._multiDrawStarts,Ct=N._multiDrawCounts,bt=N._multiDrawCount,fn=V?ve.get(V).bytesPerElement:1,An=ye.get(q).currentProgram.getUniforms();for(let bn=0;bn<bt;bn++)An.setValue(R,"_gl_DrawID",bn),pt.render(Ye[bn]/fn,Ct[bn])}else if(N.isInstancedMesh)pt.renderInstances(Oe,qe,N.count);else if(J.isInstancedBufferGeometry){let Ye=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ct=Math.min(J.instanceCount,Ye);pt.renderInstances(Oe,qe,Ct)}else pt.render(Oe,qe)};function Xt(A,H,J){A.transparent===!0&&A.side===on&&A.forceSinglePass===!1?(A.side=Pi,A.needsUpdate=!0,Ce(A,H,J),A.side=Cs,A.needsUpdate=!0,Ce(A,H,J),A.side=on):Ce(A,H,J)}this.compile=function(A,H,J=null){J===null&&(J=A),m=dt.get(J),m.init(H),M.push(m),J.traverseVisible(function(N){N.isLight&&N.layers.test(H.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),A!==J&&A.traverseVisible(function(N){N.isLight&&N.layers.test(H.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();let q=new Set;return A.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let te=N.material;if(te)if(Array.isArray(te))for(let L=0;L<te.length;L++){let B=te[L];Xt(B,J,N),q.add(B)}else Xt(te,J,N),q.add(te)}),m=M.pop(),q},this.compileAsync=function(A,H,J=null){let q=this.compile(A,H,J);return new Promise(N=>{function te(){if(q.forEach(function(L){ye.get(L).currentProgram.isReady()&&q.delete(L)}),q.size===0){N(A);return}setTimeout(te,10)}X.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Qn=null;function mn(A){Qn&&Qn(A)}function dr(){Un.stop()}function Xs(){Un.start()}let Un=new M2;Un.setAnimationLoop(mn),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(A){Qn=A,_e.setAnimationLoop(A),A===null?Un.stop():Un.start()},_e.addEventListener("sessionstart",dr),_e.addEventListener("sessionend",Xs),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(H),H=_e.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,H,T),m=dt.get(A,M.length),m.init(H),M.push(m),He.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ne.setFromProjectionMatrix(He),ke=this.localClippingEnabled,Se=Le.init(this.clippingPlanes,ke),v=Je.get(A,_.length),v.init(),_.push(v),_e.enabled===!0&&_e.isPresenting===!0){let te=x.xr.getDepthSensingMesh();te!==null&&di(te,H,-1/0,x.sortObjects)}di(A,H,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(de,Me),K=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,K&&at.addToRenderList(v,A),this.info.render.frame++,Se===!0&&Le.beginShadows();let J=m.state.shadowsArray;We.render(J,A,H),Se===!0&&Le.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=v.opaque,N=v.transmissive;if(m.setupLights(),H.isArrayCamera){let te=H.cameras;if(N.length>0)for(let L=0,B=te.length;L<B;L++){let V=te[L];be(q,N,A,V)}K&&at.render(A);for(let L=0,B=te.length;L<B;L++){let V=te[L];se(v,A,V,V.viewport)}}else N.length>0&&be(q,N,A,H),K&&at.render(A),se(v,A,H);T!==null&&b===0&&(D.updateMultisampleRenderTarget(T),D.updateRenderTargetMipmap(T)),A.isScene===!0&&A.onAfterRender(x,A,H),wt.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(m=M[M.length-1],Se===!0&&Le.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?v=_[_.length-1]:v=null};function di(A,H,J,q){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ne.intersectsSprite(A)){q&&$.setFromMatrixPosition(A.matrixWorld).applyMatrix4(He);let L=ue.update(A),B=A.material;B.visible&&v.push(A,L,B,J,$.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ne.intersectsObject(A))){let L=ue.update(A),B=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),$.copy(A.boundingSphere.center)):(L.boundingSphere===null&&L.computeBoundingSphere(),$.copy(L.boundingSphere.center)),$.applyMatrix4(A.matrixWorld).applyMatrix4(He)),Array.isArray(B)){let V=L.groups;for(let re=0,pe=V.length;re<pe;re++){let he=V[re],Oe=B[he.materialIndex];Oe&&Oe.visible&&v.push(A,L,Oe,J,$.z,he)}}else B.visible&&v.push(A,L,B,J,$.z,null)}}let te=A.children;for(let L=0,B=te.length;L<B;L++)di(te[L],H,J,q)}function se(A,H,J,q){let N=A.opaque,te=A.transmissive,L=A.transparent;m.setupLightsView(J),Se===!0&&Le.setGlobalState(x.clippingPlanes,J),q&&fe.viewport(P.copy(q)),N.length>0&&De(N,H,J),te.length>0&&De(te,H,J),L.length>0&&De(L,H,J),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function be(A,H,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new Zn(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?Oi:Fs,minFilter:hs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let te=m.state.transmissionRenderTarget[q.id],L=q.viewport||P;te.setSize(L.z*x.transmissionResolutionScale,L.w*x.transmissionResolutionScale);let B=x.getRenderTarget();x.setRenderTarget(te),x.getClearColor(I),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),K&&at.render(J);let V=x.toneMapping;x.toneMapping=ks;let re=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),Se===!0&&Le.setGlobalState(x.clippingPlanes,q),De(A,J,q),D.updateMultisampleRenderTarget(te),D.updateRenderTargetMipmap(te),X.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let he=0,Oe=H.length;he<Oe;he++){let Ie=H[he],qe=Ie.object,ft=Ie.geometry,pt=Ie.material,Ye=Ie.group;if(pt.side===on&&qe.layers.test(q.layers)){let Ct=pt.side;pt.side=Pi,pt.needsUpdate=!0,le(qe,J,q,ft,pt,Ye),pt.side=Ct,pt.needsUpdate=!0,pe=!0}}pe===!0&&(D.updateMultisampleRenderTarget(te),D.updateRenderTargetMipmap(te))}x.setRenderTarget(B),x.setClearColor(I,U),re!==void 0&&(q.viewport=re),x.toneMapping=V}function De(A,H,J){let q=H.isScene===!0?H.overrideMaterial:null;for(let N=0,te=A.length;N<te;N++){let L=A[N],B=L.object,V=L.geometry,re=L.group,pe=L.material;pe.allowOverride===!0&&q!==null&&(pe=q),B.layers.test(J.layers)&&le(B,H,J,V,pe,re)}}function le(A,H,J,q,N,te){A.onBeforeRender(x,H,J,q,N,te),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),N.onBeforeRender(x,H,J,q,A,te),N.transparent===!0&&N.side===on&&N.forceSinglePass===!1?(N.side=Pi,N.needsUpdate=!0,x.renderBufferDirect(J,H,q,N,A,te),N.side=Cs,N.needsUpdate=!0,x.renderBufferDirect(J,H,q,N,A,te),N.side=on):x.renderBufferDirect(J,H,q,N,A,te),A.onAfterRender(x,H,J,q,N,te)}function Ce(A,H,J){H.isScene!==!0&&(H=Pe);let q=ye.get(A),N=m.state.lights,te=m.state.shadowsArray,L=N.state.version,B=je.getParameters(A,N.state,te,H,J),V=je.getProgramCacheKey(B),re=q.programs;q.environment=A.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(A.isMeshStandardMaterial?ee:C).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,re===void 0&&(A.addEventListener("dispose",mt),re=new Map,q.programs=re);let pe=re.get(V);if(pe!==void 0){if(q.currentProgram===pe&&q.lightsStateVersion===L)return Ze(A,B),pe}else B.uniforms=je.getUniforms(A),A.onBeforeCompile(B,x),pe=je.acquireProgram(B,V),re.set(V,pe),q.uniforms=B.uniforms;let he=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(he.clippingPlanes=Le.uniform),Ze(A,B),q.needsLights=et(A),q.lightsStateVersion=L,q.needsLights&&(he.ambientLightColor.value=N.state.ambient,he.lightProbe.value=N.state.probe,he.directionalLights.value=N.state.directional,he.directionalLightShadows.value=N.state.directionalShadow,he.spotLights.value=N.state.spot,he.spotLightShadows.value=N.state.spotShadow,he.rectAreaLights.value=N.state.rectArea,he.ltc_1.value=N.state.rectAreaLTC1,he.ltc_2.value=N.state.rectAreaLTC2,he.pointLights.value=N.state.point,he.pointLightShadows.value=N.state.pointShadow,he.hemisphereLights.value=N.state.hemi,he.directionalShadowMap.value=N.state.directionalShadowMap,he.directionalShadowMatrix.value=N.state.directionalShadowMatrix,he.spotShadowMap.value=N.state.spotShadowMap,he.spotLightMatrix.value=N.state.spotLightMatrix,he.spotLightMap.value=N.state.spotLightMap,he.pointShadowMap.value=N.state.pointShadowMap,he.pointShadowMatrix.value=N.state.pointShadowMatrix),q.currentProgram=pe,q.uniformsList=null,pe}function Qe(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=Zo.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function Ze(A,H){let J=ye.get(A);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function xt(A,H,J,q,N){H.isScene!==!0&&(H=Pe),D.resetTextureUnits();let te=H.fog,L=q.isMeshStandardMaterial?H.environment:null,B=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:br,V=(q.isMeshStandardMaterial?ee:C).get(q.envMap||L),re=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pe=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),he=!!J.morphAttributes.position,Oe=!!J.morphAttributes.normal,Ie=!!J.morphAttributes.color,qe=ks;q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(qe=x.toneMapping);let ft=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,pt=ft!==void 0?ft.length:0,Ye=ye.get(q),Ct=m.state.lights;if(Se===!0&&(ke===!0||A!==S)){let $t=A===S&&q.id===y;Le.setState(q,A,$t)}let bt=!1;q.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Ct.state.version||Ye.outputColorSpace!==B||N.isBatchedMesh&&Ye.batching===!1||!N.isBatchedMesh&&Ye.batching===!0||N.isBatchedMesh&&Ye.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ye.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ye.instancing===!1||!N.isInstancedMesh&&Ye.instancing===!0||N.isSkinnedMesh&&Ye.skinning===!1||!N.isSkinnedMesh&&Ye.skinning===!0||N.isInstancedMesh&&Ye.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ye.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ye.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ye.instancingMorph===!1&&N.morphTexture!==null||Ye.envMap!==V||q.fog===!0&&Ye.fog!==te||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Le.numPlanes||Ye.numIntersection!==Le.numIntersection)||Ye.vertexAlphas!==re||Ye.vertexTangents!==pe||Ye.morphTargets!==he||Ye.morphNormals!==Oe||Ye.morphColors!==Ie||Ye.toneMapping!==qe||Ye.morphTargetsCount!==pt)&&(bt=!0):(bt=!0,Ye.__version=q.version);let fn=Ye.currentProgram;bt===!0&&(fn=Ce(q,H,N));let An=!1,bn=!1,Vn=!1,Ge=fn.getUniforms(),_t=Ye.uniforms;if(fe.useProgram(fn.program)&&(An=!0,bn=!0,Vn=!0),q.id!==y&&(y=q.id,bn=!0),An||S!==A){fe.buffers.depth.getReversed()?(Ee.copy(A.projectionMatrix),Hv(Ee),Wv(Ee),Ge.setValue(R,"projectionMatrix",Ee)):Ge.setValue(R,"projectionMatrix",A.projectionMatrix),Ge.setValue(R,"viewMatrix",A.matrixWorldInverse);let ut=Ge.map.cameraPosition;ut!==void 0&&ut.setValue(R,it.setFromMatrixPosition(A.matrixWorld)),ie.logarithmicDepthBuffer&&Ge.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ge.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,bn=!0,Vn=!0)}if(N.isSkinnedMesh){Ge.setOptional(R,N,"bindMatrix"),Ge.setOptional(R,N,"bindMatrixInverse");let $t=N.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Ge.setValue(R,"boneTexture",$t.boneTexture,D))}N.isBatchedMesh&&(Ge.setOptional(R,N,"batchingTexture"),Ge.setValue(R,"batchingTexture",N._matricesTexture,D),Ge.setOptional(R,N,"batchingIdTexture"),Ge.setValue(R,"batchingIdTexture",N._indirectTexture,D),Ge.setOptional(R,N,"batchingColorTexture"),N._colorsTexture!==null&&Ge.setValue(R,"batchingColorTexture",N._colorsTexture,D));let Xe=J.morphAttributes;if((Xe.position!==void 0||Xe.normal!==void 0||Xe.color!==void 0)&&st.update(N,J,fn),(bn||Ye.receiveShadow!==N.receiveShadow)&&(Ye.receiveShadow=N.receiveShadow,Ge.setValue(R,"receiveShadow",N.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(_t.envMap.value=V,_t.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&H.environment!==null&&(_t.envMapIntensity.value=H.environmentIntensity),bn&&(Ge.setValue(R,"toneMappingExposure",x.toneMappingExposure),Ye.needsLights&&nt(_t,Vn),te&&q.fog===!0&&me.refreshFogUniforms(_t,te),me.refreshMaterialUniforms(_t,q,G,ce,m.state.transmissionRenderTarget[A.id]),Zo.upload(R,Qe(Ye),_t,D)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Zo.upload(R,Qe(Ye),_t,D),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ge.setValue(R,"center",N.center),Ge.setValue(R,"modelViewMatrix",N.modelViewMatrix),Ge.setValue(R,"normalMatrix",N.normalMatrix),Ge.setValue(R,"modelMatrix",N.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let $t=q.uniformsGroups;for(let ut=0,Bn=$t.length;ut<Bn;ut++){let Z=$t[ut];j.update(Z,fn),j.bind(Z,fn)}}return fn}function nt(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function et(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(A,H,J){let q=ye.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ye.get(A.texture).__webglTexture=H,ye.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let J=ye.get(A);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0};let nn=R.createFramebuffer();this.setRenderTarget=function(A,H=0,J=0){T=A,w=H,b=J;let q=!0,N=null,te=!1,L=!1;if(A){let V=ye.get(A);if(V.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(R.FRAMEBUFFER,null),q=!1;else if(V.__webglFramebuffer===void 0)D.setupRenderTarget(A);else if(V.__hasExternalTextures)D.rebindTextures(A,ye.get(A.texture).__webglTexture,ye.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let he=A.depthTexture;if(V.__boundDepthTexture!==he){if(he!==null&&ye.has(he)&&(A.width!==he.image.width||A.height!==he.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(A)}}let re=A.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(L=!0);let pe=ye.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(pe[H])?N=pe[H][J]:N=pe[H],te=!0):A.samples>0&&D.useMultisampledRTT(A)===!1?N=ye.get(A).__webglMultisampledFramebuffer:Array.isArray(pe)?N=pe[J]:N=pe,P.copy(A.viewport),k.copy(A.scissor),F=A.scissorTest}else P.copy(ae).multiplyScalar(G).floor(),k.copy(Ve).multiplyScalar(G).floor(),F=Ue;if(J!==0&&(N=nn),fe.bindFramebuffer(R.FRAMEBUFFER,N)&&q&&fe.drawBuffers(A,N),fe.viewport(P),fe.scissor(k),fe.setScissorTest(F),te){let V=ye.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+H,V.__webglTexture,J)}else if(L){let V=ye.get(A.texture),re=H;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,V.__webglTexture,J,re)}else if(A!==null&&J!==0){let V=ye.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,V.__webglTexture,J)}y=-1},this.readRenderTargetPixels=function(A,H,J,q,N,te,L){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let B=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&L!==void 0&&(B=B[L]),B){fe.bindFramebuffer(R.FRAMEBUFFER,B);try{let V=A.texture,re=V.format,pe=V.type;if(!ie.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-q&&J>=0&&J<=A.height-N&&R.readPixels(H,J,q,N,Et.convert(re),Et.convert(pe),te)}finally{let V=T!==null?ye.get(T).__webglFramebuffer:null;fe.bindFramebuffer(R.FRAMEBUFFER,V)}}},this.readRenderTargetPixelsAsync=async function(A,H,J,q,N,te,L){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let B=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&L!==void 0&&(B=B[L]),B)if(H>=0&&H<=A.width-q&&J>=0&&J<=A.height-N){fe.bindFramebuffer(R.FRAMEBUFFER,B);let V=A.texture,re=V.format,pe=V.type;if(!ie.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,he),R.bufferData(R.PIXEL_PACK_BUFFER,te.byteLength,R.STREAM_READ),R.readPixels(H,J,q,N,Et.convert(re),Et.convert(pe),0);let Oe=T!==null?ye.get(T).__webglFramebuffer:null;fe.bindFramebuffer(R.FRAMEBUFFER,Oe);let Ie=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Gv(R,Ie,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,he),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,te),R.deleteBuffer(he),R.deleteSync(Ie),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,J=0){let q=Math.pow(2,-J),N=Math.floor(A.image.width*q),te=Math.floor(A.image.height*q),L=H!==null?H.x:0,B=H!==null?H.y:0;D.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,J,0,0,L,B,N,te),fe.unbindTexture()};let yt=R.createFramebuffer(),Mt=R.createFramebuffer();this.copyTextureToTexture=function(A,H,J=null,q=null,N=0,te=null){te===null&&(N!==0?(Pc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=N,N=0):te=0);let L,B,V,re,pe,he,Oe,Ie,qe,ft=A.isCompressedTexture?A.mipmaps[te]:A.image;if(J!==null)L=J.max.x-J.min.x,B=J.max.y-J.min.y,V=J.isBox3?J.max.z-J.min.z:1,re=J.min.x,pe=J.min.y,he=J.isBox3?J.min.z:0;else{let Xe=Math.pow(2,-N);L=Math.floor(ft.width*Xe),B=Math.floor(ft.height*Xe),A.isDataArrayTexture?V=ft.depth:A.isData3DTexture?V=Math.floor(ft.depth*Xe):V=1,re=0,pe=0,he=0}q!==null?(Oe=q.x,Ie=q.y,qe=q.z):(Oe=0,Ie=0,qe=0);let pt=Et.convert(H.format),Ye=Et.convert(H.type),Ct;H.isData3DTexture?(D.setTexture3D(H,0),Ct=R.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(D.setTexture2DArray(H,0),Ct=R.TEXTURE_2D_ARRAY):(D.setTexture2D(H,0),Ct=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,H.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,H.unpackAlignment);let bt=R.getParameter(R.UNPACK_ROW_LENGTH),fn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),An=R.getParameter(R.UNPACK_SKIP_PIXELS),bn=R.getParameter(R.UNPACK_SKIP_ROWS),Vn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ft.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ft.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,re),R.pixelStorei(R.UNPACK_SKIP_ROWS,pe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,he);let Ge=A.isDataArrayTexture||A.isData3DTexture,_t=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let Xe=ye.get(A),$t=ye.get(H),ut=ye.get(Xe.__renderTarget),Bn=ye.get($t.__renderTarget);fe.bindFramebuffer(R.READ_FRAMEBUFFER,ut.__webglFramebuffer),fe.bindFramebuffer(R.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let Z=0;Z<V;Z++)Ge&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ye.get(A).__webglTexture,N,he+Z),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ye.get(H).__webglTexture,te,qe+Z)),R.blitFramebuffer(re,pe,L,B,Oe,Ie,L,B,R.DEPTH_BUFFER_BIT,R.NEAREST);fe.bindFramebuffer(R.READ_FRAMEBUFFER,null),fe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(N!==0||A.isRenderTargetTexture||ye.has(A)){let Xe=ye.get(A),$t=ye.get(H);fe.bindFramebuffer(R.READ_FRAMEBUFFER,yt),fe.bindFramebuffer(R.DRAW_FRAMEBUFFER,Mt);for(let ut=0;ut<V;ut++)Ge?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Xe.__webglTexture,N,he+ut):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Xe.__webglTexture,N),_t?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,$t.__webglTexture,te,qe+ut):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,$t.__webglTexture,te),N!==0?R.blitFramebuffer(re,pe,L,B,Oe,Ie,L,B,R.COLOR_BUFFER_BIT,R.NEAREST):_t?R.copyTexSubImage3D(Ct,te,Oe,Ie,qe+ut,re,pe,L,B):R.copyTexSubImage2D(Ct,te,Oe,Ie,re,pe,L,B);fe.bindFramebuffer(R.READ_FRAMEBUFFER,null),fe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else _t?A.isDataTexture||A.isData3DTexture?R.texSubImage3D(Ct,te,Oe,Ie,qe,L,B,V,pt,Ye,ft.data):H.isCompressedArrayTexture?R.compressedTexSubImage3D(Ct,te,Oe,Ie,qe,L,B,V,pt,ft.data):R.texSubImage3D(Ct,te,Oe,Ie,qe,L,B,V,pt,Ye,ft):A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,te,Oe,Ie,L,B,pt,Ye,ft.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,te,Oe,Ie,ft.width,ft.height,pt,ft.data):R.texSubImage2D(R.TEXTURE_2D,te,Oe,Ie,L,B,pt,Ye,ft);R.pixelStorei(R.UNPACK_ROW_LENGTH,bt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,fn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,An),R.pixelStorei(R.UNPACK_SKIP_ROWS,bn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Vn),te===0&&H.generateMipmaps&&R.generateMipmap(Ct),fe.unbindTexture()},this.copyTextureToTexture3D=function(A,H,J=null,q=null,N=0){return Pc('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,H,J,q,N)},this.initRenderTarget=function(A){ye.get(A).__webglFramebuffer===void 0&&D.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?D.setTextureCube(A,0):A.isData3DTexture?D.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?D.setTexture2DArray(A,0):D.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){w=0,b=0,T=null,fe.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ys}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(e),n.unpackColorSpace=Qt._getUnpackColorSpace()}};var Ua=`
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
vec3 kiraPrism(float phase) {
  vec3 tones=.5+.5*cos(6.2831853*(phase+vec3(.00,.33,.67)));
  return pow(tones,vec3(1.18))*.92+vec3(.08);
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
`;function Ns(t){let e=t<2?[[68,116],[776,896]]:[[68,116],[747,896]],n=8,i=0,s=e.map(([l,c])=>{let f=l-i;return i+=c-l+n,{start:l,end:c,offset:f}}),r=t<2?596:730,a=t<2?686:813,o={start:r,end:a,offset:r-i};return{height:i+a-r,hudHeight:i-n,strips:s,nameStrip:o}}var A2=4.8,E2=1.15;function ku(t,e){if(t<=0)return-1;let n=(t+e%113*.031)%A2/E2;return n<=1?n:-1}function T2(t){let{height:e,strips:n}=Ns(t);return n.map(({start:i,end:s,offset:r})=>`if(row>=${i}. && row<${s}.) ink=texture2D(kiraPrint,vec2(p.x,1.-(row-${r}.)/${e}.));`).join(`
  `)}var C2=(t=!1)=>`
// The atlas packs the small, interchangeable registration and stat strips.
uniform sampler2D kiraPrint;
uniform vec2 uNameSpan;
uniform float uKiraArrival, uAscendProgress, uMaxArrival, uRevealInk, uStatPulse, uFusionFlash, uNewPulse;
vec4 newPrintLight(vec2 uv) {
  if(uNewPulse<=0. || uNewPulse>=1.) return vec4(0.);
  float axis=.57*uv.x+.43*uv.y;
  float d=(axis-mix(-.12,1.12,uNewPulse))*18.;
  float edge=1.-smoothstep(.012,.065,min(min(uv.x,uv.y),1.-max(uv.x,uv.y)));
  float band=exp(-d*d);
  return vec4(mix(vec3(1.,.88,.29),vec3(.91,.96,1.),band),
    (.56*band+.43*edge)*sin(3.14159*uNewPulse));
}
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
  ${T2(0)}
#else
  ${T2(2)}
#endif
  ink.rgb=clamp(ink.rgb/max(ink.a,1./255.),0.,1.);
  ink=sRGBTransferEOTF(ink);
  float pulse=pow(.5+.5*cos(6.2831853*(p.x*.74+p.y*.39+dot(uTilt,vec2(.87,-.48))-uTime*.17)),8.);
  float faint=step(.89,uFoilSweep)*(.26+.74*pulse)${t?"*step(.5,uIsFoil)":""};
  // The printed lettering and counters keep their contrast under the prism.
  ink.rgb=kiraScreen(ink.rgb,ink.rgb*kiraPrism(p.x*1.3+p.y*.4+uTilt.x)*faint*.58);
  if(uIsFoil>.5 && uFoilSweep>=.96 && uTime>0.) {
    float pass=mod(uTime+seed*.031,${A2})/${E2};
#if CARD_RANK < 2
    const float top=${Ns(0).nameStrip.start}., bottom=${Ns(0).nameStrip.end}.;
    const float offset=${Ns(0).nameStrip.offset}., height=${Ns(0).height}.;
#else
    const float top=${Ns(2).nameStrip.start}., bottom=${Ns(2).nameStrip.end}.;
    const float offset=${Ns(2).nameStrip.offset}., height=${Ns(2).height}.;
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
`,R2=C2(),l0=C2(!0);function Ba(t,e,n){let i=t[e]??0,s=t[e==="atk"?"normalAtk":"normalHp"]??i,r=Math.max(0,Math.min(1,(n-.35)/.65));return Math.round(s+(i-s)*r*r*(3-2*r))}function bi(t,e,n,i){let s=-.1+1.2*i,r=a=>(s-(1-a)*.35)/.65*e;t.beginPath(),t.moveTo(0,0),t.lineTo(r(0),0),t.lineTo(r(1),n),t.lineTo(0,n),t.closePath(),t.clip()}function el(t,e,n,i){if(i<=0||i>=1)return;let s=-.1+1.2*i,r=o=>(s-(1-o)*.35)/.65*e,a=t.createLinearGradient(r(0),0,r(1),n);for(let[o,l]of[[0,"#f9d6ff"],[.24,"#e5ffff"],[.53,"#fff8d9"],[.78,"#d0e4ff"],[1,"#f9deff"]])a.addColorStop(o,l);t.save(),t.shadowColor="#e3d4ff",t.shadowBlur=12,t.globalAlpha*=Math.min(1,i*12,(1-i)*12),t.strokeStyle=a,t.lineWidth=e*.15,t.beginPath(),t.moveTo(r(0),0),t.lineTo(r(1),n),t.stroke(),t.lineWidth=e*.017,t.strokeStyle="#fffafa",t.stroke(),t.restore()}function us(t,e,n,i,s){t.beginPath(),t.moveTo(e,n-i),t.quadraticCurveTo(e+i*.16,n-i*.16,e+i*.75,n),t.quadraticCurveTo(e+i*.16,n+i*.16,e,n+i),t.quadraticCurveTo(e-i*.16,n+i*.16,e-i*.75,n),t.quadraticCurveTo(e-i*.16,n-i*.16,e,n-i),t.fillStyle=s,t.fill()}var Gi=640,Hi=896,D2=.73,k2=.27,Kr=.3,Uu=.055,c0=.17,F2=.48,f0=.49,Na=[[2.2,-3.3],[3.6,-5.3]],U2=.65,Bu=.82,z5=["#52e6ff","#5cffdb","#ffe86e","#ff70c8","#ad88ff"],V5=["#ffe08a","#fff6dc","#c684ff","#8f52e8"],G5,H5,W5,q5;function P2(t,e,n,i,s){t.beginPath(),t.moveTo(e,n-i*1.15),t.lineTo(e+i*.48,n),t.lineTo(e,n+i*1.15),t.lineTo(e-i*.48,n),t.closePath(),t.fillStyle=s,t.fill()}function X5(t,e,n,i,s,r,a,o=!1){let l=a[r],c=a[(r+2)%a.length];if(t.save(),t.translate(e,n),t.scale(f0,f0),t.rotate(s),i>9){let h=t.createRadialGradient(0,0,0,0,0,i);h.addColorStop(0,l+"e2"),h.addColorStop(.28,l+"86"),h.addColorStop(.66,c+"28"),h.addColorStop(1,c+"00"),t.fillStyle=h,t.fillRect(-i,-i,i*2,i*2),o||(t.save(),t.rotate(Math.PI/4),us(t,0,0,i*.64,c),t.restore())}let f=t.createLinearGradient(-i*.36,-i*.65,i*.36,i*.65);f.addColorStop(0,l),f.addColorStop(.42,l),f.addColorStop(.54,"#fff8eb"),f.addColorStop(.68,c),f.addColorStop(1,c),o&&r%2===1?(P2(t,0,0,i*.92,f),P2(t,0,0,i*.38,"#fffaf0")):(us(t,0,0,i,f),us(t,0,0,i*.42,"#fffaff")),t.restore()}function B2(t,e=!1){let n=Na.map(()=>{let o=document.createElement("canvas");return o.width=Gi,o.height=Hi,o}),i=n.map(o=>o.getContext("2d")),s=e?5419:3917;function r(){return s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296}let a=e?[[9,13,6.2,20],[18,25,1.8,4.5]]:[[9,13,7.6,25],[18,25,2,5.5]];for(let[o,l,c,f]of a)for(let h=0;h<l;h++)for(let u=0;u<o;u++){let d=(u+r())*Gi/o,p=(h+r())*Hi/l,g=c+f*r()**2,v=i[(u+h)%2],m=(r()-.5)*.95,_=Math.floor(r()*t.length),M=g*f0+1,x=[d],E=[p];d<M&&x.push(d+Gi),d>Gi-M&&x.push(d-Gi),p<M&&E.push(p+Hi),p>Hi-M&&E.push(p-Hi);for(let w of x)for(let b of E)X5(v,w,b,g,m,_,t,e)}return n}function h0(){return G5??=B2(z5,!1)}function u0(){return H5??=B2(V5,!0)}var N2=`
varying vec2 ssrView;
uniform sampler2D ssrFirstStars, ssrSecondStars;
uniform sampler2D ssrGildedFirst, ssrGildedSecond;
float ssrStarReflection(float distance,float phase) {
  float lobe=1.-smoothstep(0.,${Kr},abs(distance));
  float glint=.76+.24*cos(phase+distance*21.);
  return lobe*glint;
}
vec3 ssrStarFinish(vec3 color,vec2 p) {
  float tilt=-ssrView.x+.30*ssrView.y, angle=abs(tilt);
  float baseVis=1.-smoothstep(${U2},${Bu},angle);
  if(baseVis<=0.) return color;
  float signedTravel=clamp(tilt/${Bu},-1.,1.);
  float center=.5+.42*signedTravel+.10*sin(uTime*.62+seed*.17);
  float position=p.x*${D2}+(1.-p.y)*${k2};
  float d=position-center;
  vec2 travelUV=uTime/vec2(${Gi}.,-${Hi}.);
  float phase=uTime*2.65+signedTravel*18.;
  float a=ssrStarReflection(d-${Uu},phase);
  float b=ssrStarReflection(d+${Uu},phase+2.6);
  float veil=1.-smoothstep(0.,${Kr},abs(d));

  // Normal SSR: gilded champagne-amethyst foil flakes & velvet silk sweep (non-rainbow).
  float normalVis=baseVis*mix(.56,1.,smoothstep(0.,.18,angle));
  vec4 gFirst=decodeInk(texture2D(ssrGildedFirst,p-travelUV*vec2(${Na[0].join(",")})));
  vec4 gSecond=decodeInk(texture2D(ssrGildedSecond,p-travelUV*vec2(${Na[1].join(",")})));
  vec3 normalColor=mix(color,gFirst.rgb,gFirst.a*normalVis*.22);
  normalColor=mix(normalColor,gSecond.rgb,gSecond.a*normalVis*.22);
  vec3 gReflected=gFirst.a*a*(gFirst.rgb*1.12+vec3(.13,.09,.02))+gSecond.a*b*(gSecond.rgb*1.12+vec3(.11,.04,.16));
  vec3 velvet=mix(vec3(.24,.06,.42),vec3(1.0,.82,.40),pow(veil,1.4));
  normalColor+=normalVis*(gReflected*.72+.11*veil*velvet);

  float slash;
  float foilMask=kiraSweepMask(p,slash);
  if(foilMask<=.001) return normalColor;

  // Foil SSR: 5-color rainbow stars & prism diffraction veil, smooth across all tilt angles.
  float foilVis=baseVis*mix(.68,1.,smoothstep(0.,.18,angle));
  vec4 fFirst=decodeInk(texture2D(ssrFirstStars,p-travelUV*vec2(${Na[0].join(",")})));
  vec4 fSecond=decodeInk(texture2D(ssrSecondStars,p-travelUV*vec2(${Na[1].join(",")})));
  vec3 foilColor=mix(color,fFirst.rgb,fFirst.a*foilVis*${c0});
  foilColor=mix(foilColor,fSecond.rgb,fSecond.a*foilVis*${c0});
  vec3 spectral=kiraPrism(d*1.85+p.x*.32+uTime*.08);
  vec3 fReflected=fFirst.a*a*(fFirst.rgb*1.06+.18*spectral)+fSecond.a*b*(fSecond.rgb*1.06+.18*spectral);
  foilColor+=foilVis*(fReflected*${F2}+.075*veil*veil*spectral);
  return mix(normalColor,foilColor,foilMask);
}
`;function Lc(t,e,n){let i=Math.min(1,Math.max(0,(n-t)/(e-t)));return i*i*(3-2*i)}function I2(t,e,n){let i=n*D2/Gi,s=n*k2/Hi,r=i*i+s*s,a=n>0?0:1,o=(e-Kr-a)/r,l=(e+Kr-a)/r;return t.createLinearGradient(o*i,o*s,l*i,l*s)}var tl;function L2(t,e,n,i){let s=i?W5??=h0().map(o=>t.createPattern(o,"repeat")):q5??=u0().map(o=>t.createPattern(o,"repeat")),r=Na[e][0]*n%Gi,a=Na[e][1]*n%Hi;t.save(),t.translate(r,a),t.fillStyle=s[e],t.fillRect(-r,-a,Gi,Hi),t.restore()}function Fu(t,e,n,i,s){let r=e+.3*n,a=Math.abs(r),o=1-Lc(U2,Bu,a);if(o<=0)return;let l=o*(s?.68+.32*Lc(0,.18,a):.56+.44*Lc(0,.18,a)),c=Math.max(-1,Math.min(1,r/Bu)),f=.5+.42*c+.1*Math.sin(i*.62),h=1,u=i*2.65+c*18;tl||(tl=document.createElement("canvas"),tl.width=Gi,tl.height=Hi);let d=tl.getContext("2d");t.save(),t.globalAlpha*=l,t.save(),t.globalAlpha*=s?c0:.22;for(let g=0;g<2;g++)L2(t,g,i,s);t.restore(),t.globalCompositeOperation="screen";let p=I2(t,f,h);for(let g=0;g<=12;g++){let v=g/12,m=(2*v-1)*Kr,_=1-Lc(0,Kr,Math.abs(m));if(s){let M=[0,2.094,4.188].map(x=>Math.round(255*(.08+.92*Math.pow(.5+.5*Math.cos(m*13+i*.5+x),1.18))));p.addColorStop(v,`rgba(${M.join(",")},${.14*_*_})`)}else{let M=Math.pow(_,1.4),x=[Math.round(61+194*M),Math.round(15+194*M),Math.round(107-5*M)];p.addColorStop(v,`rgba(${x.join(",")},${.2*_})`)}}t.fillStyle=p,t.fillRect(0,0,Gi,Hi),t.globalAlpha*=s?F2:.72;for(let g=0;g<2;g++){d.clearRect(0,0,Gi,Hi),L2(d,g,i,s),d.save(),d.globalCompositeOperation="destination-in";let v=I2(d,f+(g===0?Uu:-Uu),h);for(let m=0;m<=12;m++){let _=m/12,M=(2*_-1)*Kr,x=1-Lc(0,Kr,Math.abs(M)),E=.76+.24*Math.cos(u+2.6*g+M*21);v.addColorStop(_,`rgba(255,255,255,${x*E})`)}d.fillStyle=v,d.fillRect(0,0,Gi,Hi),d.restore(),t.drawImage(tl,0,0)}t.restore()}function O2(t,e,n,i,s=0){if(s<=0){Fu(t,e,n,i,!1);return}if(s<1){Fu(t,e,n,i,!1),t.save(),bi(t,Gi,Hi,s),Fu(t,e,n,i,!0),t.restore();return}Fu(t,e,n,i,!0)}var Wi={saber:"\u7834\u950B",caster:"\u9B54\u5BFC",shielder:"\u91CD\u88C5",ranger:"\u6E38\u4FA0",ex:"\u5384\u5492"},Nu={caster:"shielder",shielder:"ranger",ranger:"caster"};function Oa(t,e){return t==="ex"||e==="ex"?1.1:Nu[t]===e?1.25:1}function Ou(t,e,n=0){return Nu[t]===e&&Oa(t,e)>1?n:0}var z2=4,$5=16,Y5=24,K5=42,Z5=75,zu=`\u51FA\u624B\u7684\u9996\u6BB5\u653B\u51FB\u547D\u4E2D\u65F6\uFF0C\u4E0E\u8BE5\u6BB5\u653B\u51FB\u4E00\u540C\u7ED3\u7B97\u300C\u5965\u672F\u56DE\u54CD\u300D\uFF0C\u8FFD\u52A0\u76F8\u5F53\u4E8E\u5F53\u524D\u653B\u51FB\u529B ${K5}% \u7684\u4F24\u5BB3\u3002\u56DE\u54CD\u65E0\u9700\u518D\u6B21\u5224\u5B9A\u547D\u4E2D\uFF0C\u5E76\u7A7F\u900F ${Z5}% \u7684\u62A4\u76FE\u4E0E\u51CF\u4F24\u3002`,V2=`\u6BCF\u6B21\u51FA\u624B\u524D\uFF0C\u653B\u51FB\u529B\u63D0\u9AD8 ${z2}%\uFF0C\u6700\u591A\u7D2F\u8BA1\u63D0\u9AD8 ${$5}%\u3002${zu}`,G2=`\u5168\u961F\u5171\u4EAB\u53E0\u653B\u8FDB\u5EA6\uFF0C\u6BCF\u6B21\u51FA\u624B\u524D\u653B\u51FB\u529B\u63D0\u9AD8 ${z2}%\uFF0C\u6700\u591A\u7D2F\u8BA1\u63D0\u9AD8 ${Y5}%\u3002${zu}`,j5=20,H2=30,W2=`\u7B2C 1\u30013\u30015\u2026\u6B21\u51FA\u624B\u547D\u4E2D\u65F6\uFF0C\u4F7F\u76EE\u6807\u4E0B\u56DE\u5408\u653B\u51FB\u964D\u4F4E ${j5}%\u3002\u53EF\u51C0\u5316\uFF0C\u4E0E\u666E\u901A\u8870\u5F31\u53D6\u8F83\u5F3A\u503C\u3002`;var Dc=[[255,111,216],[56,242,255],[255,225,90],[185,124,255]],jr=1.5;function q2(t,e,n){let i=(e+n)*.5*1.5,s=(n-e)*.5*1.3;return{center:t,inner:i-s,outer:i+s}}var d0=[q2(-.041,.035,.145),q2(.229,.019,.093)],J5=d0.map(({center:t,inner:e,outer:n})=>`vec3(${t.toFixed(5)}, ${e.toFixed(5)}, ${n.toFixed(5)})`);function Ii(t,e=1){let n=(t-Math.floor(t))*Dc.length,i=Math.floor(n),s=n-i,r=s*s*(3-2*s);return`rgba(${Dc[i].map((o,l)=>Math.round(o+r*(Dc[(i+1)%Dc.length][l]-o))).join(",")},${e})`}var Zr=Dc.map(t=>"vec3("+t.map(e=>(e/255).toFixed(5)).join(",")+")"),nl=`
vec3 opalSpectrum(float phase) {
  float x = fract(phase) * 4.;
  float f = smoothstep(0.,1.,fract(x));
  vec3 stone = x < 1. ? mix(${Zr[0]},${Zr[1]},f)
             : x < 2. ? mix(${Zr[1]},${Zr[2]},f)
             : x < 3. ? mix(${Zr[2]},${Zr[3]},f)
                      : mix(${Zr[3]},${Zr[0]},f);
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
  return opalBands(uv,tilt,frameTime,${J5.join(", ")});
}
`;var p0=[[320,95,16],[320,785,15],[92,417,12],[548,417,13],[132,268,8],[508,268,8],[340.3,384.5,6.5],[396.4,427,8]],Q5=p0.map(([t,e,n])=>`jewelPin(pixel, vec2(${t.toFixed(2)},${e.toFixed(2)}), ${n.toFixed(1)}, aa)`).join(" + "),X2=`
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
  vec3 basePorcelain=ink*.92;
  vec3 satin=basePorcelain*(.985+grain*(.12+.49*wide));
  vec3 platinumSilk=mix(vec3(.76,.80,.88),vec3(.90,.92,.95),smoothstep(-.11,.10,d));
  satin=screenLight(satin,(vec3(.075)*wide+platinumSilk*.080*core)*(.87+.08*thread+.05*silk));

  // Fixed silver grains resolve to about one print pixel, fading at binder size.
  vec2 g=pixel/4.8, id=floor(g);
  vec2 off=(fract(g)-(.20+.60*vec2(hash(id),hash(id+31.))))*4.8;
  vec2 footprint=fwidth(pixel);
  float aa=clamp(max(footprint.x,footprint.y)*.5,.16,1.);
  float dust=(1.-smoothstep(max(0.,.46-aa),.46+aa,length(off)))*step(.45,hash(id+61.));
  return satin+vec3(.11,.115,.122)*dust*wide*core*(1.-smoothstep(.8,2.4,aa*2.));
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
  return ${Q5};
}
`,$2=`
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
  vec3 platFire=mix(vec3(.72,.79,.89),vec3(.94,.96,.98),peak);
  metal=mix(metal,platFire*(.62+.32*peak)+vec3(.06),clamp(fire*.82,0.,.76));

  // The raised silver panels and caps are stamped at these two die heights.
  float plate=1.-smoothstep(.012,.043,min(abs(tool.r-.47),abs(tool.r-.82)));
  plate*=1.-step(.995,tool.g);
  float foilSlash;
  float foilCoat=kiraSweepMask(uv,foilSlash);
  float glint=foilCoat*plate*(1.-recessed)*smoothstep(.16,.82,peak);
  vec3 prism=opalSpectrum(along*.87+lateral*.51+dot(ray,vec2(.72,-.40))+.10*time);
  metal=mix(metal,metal*(.64+.36*prism),glint*.58);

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
  vec3 platTrail=mix(vec3(.58,.72,.88),vec3(.86,.89,.95),step(0.,grainUV.x*grainUV.y));
  vec3 chrome=metal*(.48+.36*peak)+.06*hair;
  chrome=mix(chrome,platTrail*.74+vec3(.08),tail*.84);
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
`;var il=640,sl=896,e4={mirror:[.18,"#c9d1dd"],groove:[.38,"#4e586b"],rail:[.34,"#b6c1d0"],satin:[.48,"#c1cad7"],pearl:[.92,"#dae1ec"],facet:[.24,"#e3e8f1"],trace:[.055,"#eef3fb"],recess:[.52,"#79869a"],etch:[.64,"#66758b"]};function m0(t,e){let n=t,i=t+e;return new Path2D(`M${i} ${n}H${il-i}L${il-n} ${i}V${sl-i}L${il-i} ${sl-n}H${i}L${n} ${sl-i}V${i}Z`)}var t4="M19 37L37 19H104L116 31L99 48H81L48 81V99L31 116L19 104Z",n4="M23 38L38 23H102L109 30L95 44H79L44 79V96L30 109L23 102Z",i4="M38 129L129 38H202L169 71H143L71 143V228L38 261Z",s4="M174 75L207 42H307V68L278 97H202Z",r4="M38 278L75 241V163L108 130H141L96 175V268L58 306V365L38 385Z";function a4(){return[0,1,2].map(t=>{let e=t*8;return new Path2D(`M${50+e} ${75-e}L${104+e} ${129-e}V${167-e}L${154+e} ${217-e}H${185+e}L${218+e} ${250-e}V${300-e}`)})}function g0(t,e,n){t.translate(e<0?il:0,n<0?sl:0),t.scale(e,n)}function za(t,e,n){let i=new Path2D;return i.arc(t,e,n,0,Math.PI*2),i}var Vu;function Y2(){if(Vu)return Vu;let t=new Path2D(t4),e=new Path2D("M0 0H640V896H0Z M320 95L548 417L320 785L92 417Z");for(let n of[1,-1])for(let i of[1,-1])e.addPath(t,new DOMMatrix([n,0,0,i,n<0?il:0,i<0?sl:0]));return Vu={clasps:t,cap:new Path2D(n4),exposed:e,lip:m0(8,14),rail:m0(29,31),traces:a4(),plates:[[new Path2D(i4),45],[new Path2D(s4),0],[new Path2D(r4),-45]]},Vu}function v0(t,e=!1){t.save(),t.lineJoin="round";let n=(l,c,f=0)=>{let[h,u]=e4[l],d=f==="contour"?255:Math.round((f+180)%180*254/180);return e?`rgb(${Math.round(c*255)},${d},${Math.round(h*255)})`:u};function i(l,c,f,h){t.fillStyle=n(c,f,h),t.fill(l)}function s(l,c,f,h,u){t.strokeStyle=n(f,h,u),t.lineWidth=c,t.stroke(l)}let r=Y2(),a=new Path2D;a.rect(0,0,il,sl),i(a,"mirror",.37,"contour");for(let[l,c,f,h]of[[2,14,"facet",.52],[4,14,"mirror",.68],[7,14,"mirror",.78],[12,14,"facet",.73],[14,15,"recess",.43],[15.5,16,"groove",.17],[20.5,18,"recess",.31],[22.5,22,"facet",.58],[25,27,"rail",.65],[33,35,"mirror",.59],[35,36,"groove",.25],[37,37,"pearl",.42]])i(m0(l,c),f,h,"contour");s(r.rail,4.2,"recess",.32,"contour"),s(r.rail,2.3,"trace",.61,"contour");for(let l of[1,-1])for(let c of[1,-1]){t.save(),g0(t,l,c);let f=l*c*45;for(let[g,v]of r.plates){let m=v*l*c;s(g,3.4,"recess",.28,m),s(g,1.9,"facet",.52,m),i(g,"satin",.47,m)}let h=new Path2D("M39 388L62 365V326L109 279V192L145 156H185L239 102H282L303 81");s(h,1.8,"recess",.3,f),s(h,.65,"facet",.41,f);for(let[g,v]of r.traces.entries()){let m=g===0?6.1:4.5;s(v,m,"recess",.24,f),s(v,m-1.65,"mirror",.53,f),s(v,m-2.65,"trace",.68,f);let _=g*8,M=za(218+_,300-_,3.5-g*.45);i(M,"recess",.3),s(M,1.6,"trace",.62,f)}let u=new Path2D;for(let g=0;g<23;g++){let v=138+g*9,m=g%5===0?6:3;u.moveTo(25,v),u.lineTo(25+m,v)}for(let g=0;g<17;g++){let v=140+g*8;u.moveTo(v,25),u.lineTo(v,g%4===0?31:28)}s(u,1.2,"etch",.39),s(r.clasps,4.8,"groove",.19,f),i(r.clasps,"mirror",.58,f),s(r.cap,3.4,"facet",.76,f),i(r.cap,"satin",.82,-f);let d=za(44,44,13.5);i(d,"groove",.16),s(d,1.8,"facet",.78),i(za(44,44,10.5),"rail",.56,f),s(za(44,44,7),1.4,"recess",.25);let p=new Path2D("M32 44H40 M48 44H56 M44 32V40 M44 48V56");s(p,1.55,"etch",.19),i(za(44,44,1.85),"facet",.8);for(let[g,v]of[[86,32],[32,86]])i(za(g,v,5.2),"groove",.18),i(za(g-.3,v-.5,3.4),"mirror",.62,f),s(new Path2D(`M${g-1.8} ${v+1.8}l3.6 -3.6`),1.45,"groove",.19);t.restore()}let o=new Path2D("M187 836L194 829H446L453 836L446 843H194Z");s(o,2.8,"recess",.28),i(o,"satin",.49),t.font='600 8px Consolas, "Liberation Mono", monospace',t.textAlign="center",t.textBaseline="middle",t.letterSpacing=".60px",t.fillStyle=n("etch",.24),t.fillText("UR // OPAL PRISM FOIL \xB7 LIMITED ARCHIVE",320,836.5),t.restore()}function K2(t,e,n,i,s=!1){let r=Y2();t.save();let a=t.createConicGradient(i*.24+e*2.4+n,320,448),o=[[0,"#cbd4e0"],[.12,"#73839b"],[.15,"#f5f8fc"],[.19,"#bcc9dc"],[.34,"#dae0e8"],[.65,"#78869b"],[.69,"#f8fbff"],[.73,"#c5d0e0"],[1,"#cbd4e0"]];for(let[l,c]of o)a.addColorStop(l,c);t.lineWidth=6,t.strokeStyle=a,t.stroke(r.lip),t.globalCompositeOperation="soft-light";for(let l of[1,-1])for(let c of[1,-1]){t.save(),g0(t,l,c);for(let[f,h]of[...r.plates,[r.cap,-45]]){let u=h/45,d=60+l*e*190+c*n*60,p=t.createLinearGradient(d-54,78-u*54,d+54,78+u*54);for(let[g,v]of[[0,"#f7faff00"],[.33,"#64738a95"],[.48,"#d0dbe5a8"],[.54,"#ffffffed"],[1,"#fafcff18"]])p.addColorStop(g,v);if(t.fillStyle=p,t.fill(f),s){let g=t.createLinearGradient(d-54,78-u*54,d+54,78+u*54),v=e*.9-n*.6+u*.2+i*.13;g.addColorStop(.42,Ii(v,0)),g.addColorStop(.5,Ii(v,.18)),g.addColorStop(.54,Ii(v+.14,.43)),g.addColorStop(.6,Ii(v+.34,.19)),g.addColorStop(.67,Ii(v+.34,0)),t.save(),t.globalCompositeOperation="source-over",t.fillStyle=g,t.fill(f),t.restore()}}t.restore()}t.globalCompositeOperation="source-over",t.clip(r.exposed,"evenodd"),t.strokeStyle="#eef3fa",t.lineWidth=2,t.setLineDash([36,560]),t.lineDashOffset=-i*115,t.stroke(r.rail);for(let l of[1,-1])for(let c of[1,-1]){t.save(),g0(t,l,c),t.strokeStyle=l===c?"#c5d6ea":"#dbe4f2",t.lineWidth=2.6,t.setLineDash([33,410]),t.lineDashOffset=28-i*100;for(let f of r.traces)t.stroke(f);t.restore()}t.restore()}var x0=new Map,Jr={start:48,span:480,stagger:.21,silverRate:.26,goldRate:.2},vn={valley:"#6d6354",face:"#ddd3c0",peak:"#fffdf7"},o4={pit:[.92,"#101010","#100e18"],etch:[.86,"#292929","#332e40"],plate:[.76,"#363636","#161321"],wing:[.64,"#484848","#201b2c"],satin:[.43,"#888888","#241f33"],lip:[.25,"#dddddd",vn.face],edge:[.18,"#eeeeee",vn.peak],trace:[.06,"#c3c3c3",vn.face]};function kc(t,e,n,i,s){return new Path2D(`M${t+s} ${e}h${n-2*s}l${s} ${s}v${i-2*s}l-${s} ${s}h-${n-2*s}l-${s} -${s}v-${i-2*s}Z`)}function rl(t,e,n){let i=new Path2D;return i.arc(t,e,n,0,Math.PI*2),i}function l4(t){if(x0.has(t))return x0.get(t);let e=t===3,n=[],i=new DOMMatrix,s=1;function r(f,h,u,d=0,p=0){let g=new Path2D;g.addPath(typeof f=="string"?new Path2D(f):f,i);let v=d==="rim"?255:Math.round((d*s+180)%180*254/180),[m,_,M]=o4[h],x=+(i.a<0)+2*+(i.d<0);n.push({path:g,width:p,finish:h,ink:e?M:_,axis:v,corner:x,data:`rgb(${Math.round(u*255)},${v},${Math.round(m*255)})`})}function a(f,h,u,d,p){r(kc(f,f,640-f*2,896-f*2,h),d,p,"rim",u)}a(11,15,23,"pit",.16),a(8,15,14,"satin",.52),a(8,15,e?4:9,"lip",.75),a(4.5,15,1.8,"edge",.65),a(16,16,3.2,"etch",.27),a(e?27:23,24,e?15:10,"pit",.14),a(e?27:23,24,e?10:6.8,"satin",.48),a(e?27:23,24,e?3:4.2,e?"lip":"wing",.62),e&&(a(39,28,7.2,"pit",.2),a(39,28,4.3,"satin",.51),a(38,28,1.35,"edge",.66));function o(f,h,u,d){r(f,"pit",.17,d,5.4),r(f,"satin",u-.12,d,2.5),r(f,h,u,d)}function l(f,h,u){r(rl(f,h,u+1.6),"pit",.14),r(rl(f,h,u),"lip",.63),r(rl(f,h,u*.75),"satin",.55,45),r(`M${f-u*.39} ${h}l${u*.2} -${u*.33}h${u*.38}l${u*.2} ${u*.33}l-${u*.2} ${u*.33}h-${u*.38}Z`,"pit",.19)}for(let f of[1,-1])for(let h of[1,-1]){if(s=f*h,i=new DOMMatrix([f,0,0,h,f<0?640:0,h<0?896:0]),e)o("M47 186V140L139 47H291L257 77H164L116 123H109Z","wing",.45,38),o("M47 267L76 228V168L106 140L91 207V276L71 299V356L47 382Z","plate",.42,-58),o("M45 389L72 361V292L90 273V342L80 378V411L64 431H45Z","wing",.46,67),r("M46 391L70 367V386L53 409H46Z","satin",.57,-54),r("M49 418L65 400V379","etch",.29,62,1.8),o("M177 99L203 82H256L287 51H316V80L279 118H199Z","satin",.57,14),r("M201 107H273L302 78","etch",.3,14,1.6),r("M56 161L148 69H190","lip",.6,45,1.4);else{o("M32 153V112L112 32H268L238 61H159L83 138V183L54 212V151Z","plate",.47,43),o("M33 231L89 175V146L143 92H207L183 117H156L114 159V206L70 250V320L33 358Z","wing",.44,-53),r("M34 233L88 179V186L40 236V347L34 354Z","satin",.51,-53),o("M33 371L72 331V282L89 265V325L72 349V404L55 424H33Z","plate",.45,70),r("M35 374L69 339V350L42 380V415H35Z","wing",.54,-70),r("M43 402L62 383 M43 393L62 374 M43 384L62 365","etch",.32,-45,2.4),o("M153 80L190 44H254L266 32H316V67L274 107H180Z","plate",.43,0),r("M157 80L191 46H250L244 52H194L165 82Z","wing",.5,-44);for(let d=0;d<5;d++){let p=212+d*11;r(`M${p} 87l9 -9`,"etch",.32,45,2.2)}r("M35 367L78 324V255L118 215","etch",.23,-53,2)}for(let d=0;d<2;d++){let p=d*11,g=e?`M${66+p} ${60-p}L${122+p} ${116-p}V${151-p}L${162+p} ${191-p}H${190+p}L${212+p} ${213-p}`:`M${55+p} 82V${120-p}L${101+p} ${166-p}V${195-p}L${144+p} ${238-p}H${177+p}L${194+p} ${255-p}`;r(g,"pit",.17,45,e?6.8:8),r(g,"satin",.43,45,e?4.85:5.7),r(g,"trace",.7,45,e?2.65:3.1);let v=(e?212:194)+p,m=(e?213:255)-p;r(rl(v,m,4.8),"pit",.19),r(rl(v,m,3.25),"trace",.62),r(rl(v,m,1.35),"etch",.26)}let u=new Path2D;for(let d=0;d<(e?18:5);d++){let p=(e?144:147)+d*(e?6:12);u.moveTo(p,e?25:20),u.lineTo(p+(e?2:4),e?29:26)}r(u,"pit",.23,45,e?1.2:2.5),e?(o("M15 45L45 15H113L126 29L106 49L85 53L53 85L49 106L29 126L15 113Z","satin",.71,38),r("M18 108V46L46 18H111","lip",.82,-45,2.1),r("M34 96L46 80L81 45L98 33L108 33L90 47L49 89L39 107Z","wing",.51,65),r("M72 35L90 31 M35 72L31 90","edge",.81,45,1.6),l(52,52,6.5),r("M62 42L75 29 M42 62L29 75","pit",.23,-45,2)):(o("M15 37L37 15H95L108 27L86 49H67L49 67V86L27 108L15 95Z","satin",.69,45),r("M19 39L39 19H91L85 25H43L25 43V83L19 90Z","lip",.79,-45),r("M59 33H83 M33 59V83","etch",.29,0,3.3),l(40,40,10.2))}if(i=new DOMMatrix,s=1,e)r("M144 832H198 M442 832H496","etch",.27,0,1.6),r("M159 832H197 M443 832H481","edge",.4,0,.9);else{let f=kc(157,817,326,38,8);o(f,"satin",.56,0),r(kc(161,820,318,32,6),"lip",.65),r("M178 845H280 M360 845H462","etch",.33,0,1.05),l(168,836,3.5),l(472,836,3.5)}let c={cuts:n,title:e?"SSR // IMPERIAL RELIEF FOIL":"SR // OPTICAL DISC EDITION"};return x0.set(t,c),c}function Gu(t,e,n,i){n?(t.strokeStyle=i,t.lineWidth=n,t.stroke(e)):(t.fillStyle=i,t.fill(e))}function Hu(t,e,n=!1,i=null){let{cuts:s,title:r}=l4(e);t.save(),t.lineJoin="round";for(let a of s)Gu(t,a.path,a.width,n?a.data:a.ink),i&&i(a);t.font='600 12px Consolas, "Liberation Mono", monospace',t.textAlign="center",t.textBaseline="middle",t.letterSpacing="1.0px",t.fillStyle=n?"rgb(160,0,230)":e===2?"#292929":vn.face,t.fillText(r,320,832),t.restore()}function Z2(t,e,n,i,s){let r=e===2,a=n*2.2-i*1.3+.08*Math.sin(s*.65),o=t.createConicGradient(a,320,448);for(let[v,m,_]of[[0,"#484848",vn.valley],[.13,"#dddddd",vn.face],[.18,"#ffffff",vn.peak],[.27,"#535353",vn.valley],[.54,"#acacac",vn.face],[.66,"#ffffff",vn.peak],[.82,"#454545",vn.valley],[1,"#484848",vn.valley]])o.addColorStop(v,r?m:_);let{start:l,span:c,stagger:f,silverRate:h,goldRate:u}=Jr,d=Array.from({length:4},(v,m)=>{let _=(s*(r?h:u)+m*f)%1,M=l+c*(r?_:1-_),x=r?1:-1,E=(M-62*x)/2,w=(M+34*x)/2,b=m%2===1,T=m>=2,y=t.createLinearGradient(b?640-E:E,T?896-E:E,b?640-w:w,T?896-w:w);return y.addColorStop(0,"transparent"),y.addColorStop(.39,r?"#d8d8d84d":"#ddd3c069"),y.addColorStop(.65,r?"#ffffff":vn.peak),y.addColorStop(1,"transparent"),y}),p=new Map,g=t.globalAlpha;Hu(t,e,!1,v=>{if(v.finish==="lip"||v.finish==="trace"||v.finish==="edge")t.globalAlpha=.56*g,Gu(t,v.path,v.width,o),v.finish==="trace"&&(t.globalAlpha=.91*g,Gu(t,v.path,v.width,d[v.corner]));else if(["plate","wing","satin"].includes(v.finish)){if(!p.has(v.axis)){let m=v.axis*Math.PI/254,_=Math.cos(m)*208,M=Math.sin(m)*208,x=t.createLinearGradient(320+(a-1)*_,448+(a-1)*M,320+(a+1)*_,448+(a+1)*M);for(let[E,w]of[[0,"#00000028"],[.29,"#00000052"],[.48,"#ffffff4d"],[.57,"#ffffff12"],[1,"#00000026"]])x.addColorStop(E,w);p.set(v.axis,x)}r||(t.globalAlpha=.31*g),Gu(t,v.path,v.width,p.get(v.axis))}t.globalAlpha=g})}function j2(t,e,n){t.strokeStyle=n,t.lineWidth=1.8,t.stroke(kc(8,8,624,880,15)),e===2&&t.stroke(kc(158,818,324,36,8))}var ds=320,ns=434,Va=44,Os=199,J2=4.25,Wu=2*Math.PI,Fc;function y0(){if(!Fc){Fc=new Path2D;for(let t=Va;t<=Os;t+=J2)Fc.moveTo(ds+t,ns),Fc.arc(ds,ns,t,0,Wu)}return Fc}function Q2(t){t.save(),t.globalAlpha*=.79;let e=t.createRadialGradient(ds,ns,Va,ds,ns,Os);e.addColorStop(0,"#15181e"),e.addColorStop(.86,"#21262e"),e.addColorStop(1,"#12151a"),t.beginPath(),t.arc(ds,ns,Os,0,Wu),t.fillStyle=e,t.fill(),t.strokeStyle="#69707c",t.lineWidth=1,t.stroke(),t.strokeStyle="#424853",t.lineWidth=.8,t.stroke(y0()),t.restore(),t.save();let n=t.createLinearGradient(122,465,218,607);n.addColorStop(0,"#8c9bad00"),n.addColorStop(.38,"#b3becb"),n.addColorStop(.6,"#81909d"),n.addColorStop(1,"#8c9bad00"),t.strokeStyle=n,t.lineWidth=2.8,t.beginPath(),t.arc(ds,ns,Os,.65*Math.PI,.96*Math.PI),t.stroke(),t.restore()}function ex(t,e,n,i,s){let r=.37+e*2.4-n*1.65+.17*i;t.save(),t.beginPath(),t.arc(ds,ns,Os,0,Wu),t.moveTo(ds+Va,ns),t.arc(ds,ns,Va,0,Wu),t.clip("evenodd");let a=t.globalAlpha;t.globalAlpha=a*.46;let o=t.createConicGradient(-r,ds,ns);for(let l of[0,.5])for(let[c,f]of[[0,"#e4e8ef86"],[.022,"#d3d7dd48"],[.09,"#ffffff00"],[.41,"#ffffff00"],[.478,"#d3d7dd48"],[.5,"#e4e8ef86"]])o.addColorStop(l+c,f);if(t.fillStyle=o,t.fillRect(ds-Os,ns-Os,Os*2,Os*2),t.strokeStyle=o,t.lineWidth=1.3,t.stroke(y0()),s>0){bi(t,640,896,s);let l=t.createConicGradient(-r,ds,ns);for(let c of[0,.5])for(let[f,h]of[[0,"#ffffff00"],[.018,"#ffcbe6"],[.04,"#9de5eb"],[.055,"#f7deb1"],[.076,"#c6b3ee"],[.1,"#ffffff00"],[.4,"#ffffff00"],[.424,"#c6b3ee"],[.445,"#f7deb1"],[.46,"#9de5eb"],[.482,"#ffcbe6"],[.5,"#ffffff00"]])l.addColorStop(c+f,h);t.strokeStyle=l,t.globalAlpha=a*.56,t.stroke(y0())}t.restore()}var tx=`
// q is in card widths, centered on the disc. The logo mask excludes the raised silver ink.
vec3 srBackFinish(vec3 ink, vec4 m, vec2 uv, float rake, float brush, float relief) {
  vec2 q=(uv-vec2(.5,${1-ns/896}))*vec2(1.,1.4);
  float r=length(q), px=r*640.;
  vec2 radial=q/max(r,.00001);
  float axis=.37+dot(uTilt,vec2(2.4,-1.65))+.17*uTime;
  float incidence=abs(dot(radial,vec2(cos(axis),sin(axis))));
  float fan=pow(incidence,10.), peak=pow(incidence,66.);
  float trackPhase=(px-${Va}.)*TAU/${J2};
  float groove=.5+.5*cos(trackPhase)*(1.-smoothstep(1.,3.14,fwidth(trackPhase)));
  float disc=smoothstep(${Va-1}.,${Va+2}.,px)*(1.-smoothstep(${Os-2}.,${Os}.,px))
             *(1.-smoothstep(.02,.22,m.r));
  vec3 white=vec3(.95,.965,.99);
  float polish=exp(-abs(rake+.075*sin(uTime*.56))*11.);
  vec3 color=ink*(1.-.24*m.r*(1.-polish));
  color+=white*(fan*(.006+.014*groove)+peak*(.012+.025*groove))*disc;
  color+=white*((.03+.42*polish)*m.r*(.72+.28*brush)+(.055+.20*polish)*relief);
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
`;var M0=new WeakMap,Uc=new WeakMap,ix=5;function nx(t){return t?"#"+t.slice(1,4).map(e=>Math.round(e/t[4]).toString(16).padStart(2,"0")).join(""):""}function c4(t){if(Uc.has(t))return Uc.get(t);let e=document.createElement("canvas"),n=Math.min(1,1024/Math.max(t.width,t.height)),i=e.width=Math.max(1,Math.round(t.width*n)),s=e.height=Math.max(1,Math.round(t.height*n)),r=e.getContext("2d",{willReadFrequently:!0});r.drawImage(t,0,0,i,s);let a=r.getImageData(0,0,i,s),o=a.data,l=new Int32Array(i*s),c=0,f=0,h=0;function u(p){let g=p*4;o[g+3]!==255||Math.min(o[g],o[g+1],o[g+2])<232||(o[g+3]=0,l[c++]=p)}function d(p){f++,o[p*4+3]<255?h++:u(p)}for(let p=0;p<i;p++)d(p),s>1&&d((s-1)*i+p);for(let p=1;p<s-1;p++)d(p*i),i>1&&d(p*i+i-1);if(h||c*2<f)return Uc.set(t,t),t;for(let p=0;p<c;p++){let g=l[p],v=g%i;v>0&&u(g-1),v+1<i&&u(g+1),g>=i&&u(g-i),g+i<i*s&&u(g+i)}return c===l.length?(Uc.set(t,t),t):(r.putImageData(a,0,0),Uc.set(t,e),e)}function Bc(t,e=!1){if(!t?.width)return null;if(e&&(t=c4(t)),M0.has(t))return M0.get(t);let n=Math.min(1,320/Math.max(t.width,t.height)),i=document.createElement("canvas"),s=i.width=Math.max(1,Math.round(t.width*n)),r=i.height=Math.max(1,Math.round(t.height*n)),a=i.getContext("2d",{willReadFrequently:!0});a.drawImage(t,0,0,s,r);let l=a.getImageData(0,0,s,r).data,c=0;for(let b=3;b<l.length;b+=52)l[b]<48&&c++;let f=c>s*r/13*.015,h=s,u=-1,d=r,p=-1,g=new Map;for(let b=0;b<r;b++)for(let T=0;T<s;T++){let y=(b*s+T)*4;if(l[y+3]<110)continue;h=Math.min(h,T),u=Math.max(u,T),d=Math.min(d,b),p=Math.max(p,b);let S=l[y],P=l[y+1],k=l[y+2],F=Math.max(S,P,k)-Math.min(S,P,k);if(F<28||Math.max(S,P,k)<55)continue;let I=(S>>5)*64+(P>>5)*8+(k>>5),U=g.get(I)||[0,0,0,0,0];U[0]+=F*F,U[1]+=S,U[2]+=P,U[3]+=k,U[4]++,g.set(I,U)}let v=[...g.values()].sort((b,T)=>T[0]-b[0])[0],m,_=0;for(let b of g.values()){let[T,y,S,P,k]=b,F=y/k,I=S/k,U=P/k,Y=F-Math.max(I,U),ce=F-Math.min(I,U),G=Y>0&&Y<F*.58&&U>=I-ce*.72&&U<=I+ce*.4,de=T*(G?.27:1);de>_&&(_=de,m=b)}let M=!1;if(f&&d===0){a.clearRect(0,0,s,1),a.drawImage(t,0,0,t.width,1,0,0,s,1);let b=a.getImageData(0,0,s,1).data,T=0;for(let y=3;y<b.length;y+=4)b[y]>=110&&T++;M=T>=Math.max(2,Math.ceil(s*.02))}let x=Math.floor(Math.max(0,h-1)*t.width/s),E=Math.floor(Math.max(0,d-1)*t.height/r),w=u<0?null:{image:t,transparent:f,accent:nx(v),discAccent:nx(m),croppedTop:M,x,y:E,w:Math.ceil(Math.min(s,u+2)*t.width/s)-x,h:Math.ceil(Math.min(r,p+2)*t.height/r)-E};return M0.set(t,w),w}function _0(t,e,n,i,s,r,a,o,l,c){t.imageSmoothingQuality="high",t.drawImage(e.image,n,i,s,r,a,o,l,c)}function Nc(t,e,n,i,s,r,a=i){let o=e.image,l=Math.max(s/o.width,r/o.height),c=s/l,f=r/l,h=Math.max(0,(o.height-f)*.035),u=e.transparent?Math.min(h,e.y):h,d=i;if(e.transparent){let g=i+(u-h)*l-ix;d=e.croppedTop?a:Math.max(a,g)}let p=Math.min(o.height-u,(i+r-d)/l);_0(t,e,Math.max(0,(o.width-c)/2),u,c,p,n,d,s,p*l)}function sx(t,e,n,i,s,r){let a=Math.min(Math.max(s/e.w,r/e.h),s*1.17/e.w),o=e.w*a;_0(t,e,e.x,e.y,e.w,e.h,n+(s-o)/2,i,o,e.h*a)}function b0(t,e,n,i,s,r,a){if(!e)return;let o=e.transparent?Math.min(e.h,e.w*1.86):e.h,l=Math.min(s/e.w,r/o),c=e.w*l,f=o*l,h=i+Math.min(r*.11,(r-f)/2),u=a!==void 0&&e.transparent,d=u?e.croppedTop?a:Math.max(a,h-ix):h,p=u?e.h:o;_0(t,e,e.x,e.y,e.w,p,n+(s-c)/2,d,c,p*l)}var T0="#8ed2ff",lx="M12 597H167L210 568H535L565 543H628",cx=18,qu=new Path2D(`M314.2 ${cx}H486L456 112H622V543H565L535 568H210L167 597H18V72H290Z`),A0=new Path2D("M0 0H640V896H0Z");A0.addPath(qu);var f4=new Path2D("M2 2H638V894H2Z M44 12H608L628 32V852L596 884H44L12 852V44Z"),h4=new Path2D("M12 72H18V595H12Z M314 12H488L486 18H312Z M622 112H628V543H622Z"),u4="M17 77V570L29 585 M316 17H485 M622 115V528L610 539 M44 12L12 44 M12 852L44 884 M596 884L628 852",d4=new Path2D(lx+"V884H12Z"),p4=new Path2D("M12 594H166L209 565H534L564 540H628V546H566L536 571H211L168 600H12Z"),m4=new Path2D("M14 14H316L290 72H14Z"),g4=new Path2D("M488 12H628V112H456Z"),v4=new Path2D("M506 17H621L605 70H490Z"),x4=new Path2D("M12 791H36L46 797H594L604 791H628V805H605L595 802H45L35 805H12Z"),y4=new Path2D("M300 821H336L340 825V853L336 857H304L300 853Z M304 825H336V853H304Z"),w0=new Path2D("M60 88H580L590 98V546L580 556H60L50 546V98Z"),rx=new Path2D("M46 104V94L56 84H84L80 91H60L53 98V104Z M556 84H584L594 94V104H587V98L580 91H560Z M46 540H53V546L60 553H80L84 560H56L46 550Z M587 540H594V550L584 560H556L560 553H580L587 546Z"),fx=[[18,23],[627,13],[18,875],[622,875]],M4=[[0,"#596679"],[.29,"#8e9eaf"],[.49,"#c8d4e0"],[.56,"#9aa8ba"],[.74,"#728194"],[1,"#536073"]],_4=[[0,"#596679"],[.25,"#b6c5d4"],[.45,"#edf4fb"],[.51,"#c2cfdd"],[.76,"#8e9eaf"],[1,"#c8d4e0"]],b4=[[0,"#a8b6c8"],[.28,"#dde5ef"],[.56,"#bac6d6"],[.73,"#d5e0ec"],[1,"#95a5b9"]],ax={saber:"M-112 85L71 -100L112 -118L96 -74L-85 110ZM-90 50L-49 91",caster:"M0 -120L69 -24L0 33L-69 -24ZM0 33V116M-97 11L-72 60L-27 78M97 11L72 60L27 78",shielder:"M0 -116L102 -76L84 27L48 83L0 119L-48 83L-84 27L-102 -76ZM0 -84V81",ranger:"M-104 -76Q72 -85 89 101L8 5ZM-75 89L90 -77M42 -73L96 -84L85 -32",ex:"M0 -118L112 -13L0 119L-112 -13ZM-112 -13H112M0 -118L-38 -13L0 119L38 -13Z"};function jn(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.stroke(new Path2D(e))}function Li(t,e,n,i,s,r){let a=t.createLinearGradient(e,n,i,s);for(let[o,l]of r)a.addColorStop(o,l);return a}function zs(t,e,n,i="nonzero"){t.fillStyle=n,t.fill(e,i)}var S0=new Map;function hx(t,e,n,i=2.4){if(!S0.has(i)){let a=[new Path2D,new Path2D],o=71243;for(let l=0;l<955;l+=i)o=Math.imul(o,1664525)+1013904223>>>0,a[o>>>8&1].rect((o>>>18)%930-270,l,65+(o>>>6)%520,.78);S0.set(i,a)}let[s,r]=S0.get(i);t.save(),t.transform(1,-.09,0,1,0,0),zs(t,s,n),zs(t,r,e),t.restore()}function ox(t,e,n,i,s="nonzero"){t.save(),t.clip(e,s),t.fillStyle=n,t.fillRect(0,0,640,896),t.globalAlpha=i,hx(t,"#e2f0ff","#182230"),t.restore()}function ux(t,e,n,i,s){t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.strokeStyle=s,t.lineWidth=1.05,t.stroke()}function Xu(t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),i=n.createImageData(96,96),s=314159;for(let r=0;r<96;r++)for(let a=0;a<96;a++){s=Math.imul(s,1664525)+1013904223>>>0;let o=(r*96+a)*4,l=s>>>31?255:0;i.data[o]=i.data[o+1]=i.data[o+2]=l,i.data[o+3]=2+(s>>>26)*.19+((a+r)%8<2?3:0)}return n.putImageData(i,0,0),t.createPattern(e,"repeat")}function $u(t,e,n,i,s){t.fillStyle=s,t.beginPath();for(let r=0;r<i;r+=7)for(let a=r%14?3.5:0;a<=640;a+=7){let o=1-Math.abs(r+.71*a-e)/n;if(o<=.04)continue;let l=2.1*Math.sqrt(o);t.moveTo(a+l,r),t.arc(a,r,l,0,Math.PI*2)}t.fill()}function S4(t,e,n){t.fillStyle="#2f333d",t.fill(new Path2D("M0 380L190 245H230L0 408Z M640 106L548 170H495L640 69Z")),$u(t,518,95,608,"#626872"),jn(t,"M32 134V463L51 482 M607 128V189 M607 405V485L587 505 M40 477L120 420 M533 177L601 129","#636a76",1),t.beginPath();for(let i=0;i<34;i++){let s=151+i*9;t.moveTo(32,s),t.lineTo(32+(i%5===0?12:4),s)}t.stroke(),t.save(),t.translate(607,204),t.rotate(Math.PI/2),t.font="600 13px Consolas, monospace",t.textAlign="left",t.fillStyle="#a2a8b1",t.fillText("ARCHIVE // UNIT-"+String(e.seriesId||1).padStart(2,"0"),0,0),t.restore();for(let[i,s]of[[32,120],[603,505],[100,500]])jn(t,`M${i-7} ${s}h14 M${i} ${s-7}v14`,"#9298a3",1);t.globalAlpha=.58,t.fillStyle=n,t.fillRect(0,0,640,612)}function dx(t){t.save(),t.strokeStyle="#424751",t.lineWidth=1,t.strokeRect(3.5,3.5,633,889),t.strokeRect(6.5,6.5,627,883),jn(t,"M259 39l9 -13 M267 39l9 -13 M275 39l9 -13","#454953",2.3),t.setLineDash([2,5]),jn(t,"M18 606H165L210 576H533L565 552H622","#a2a6ad",1.2),t.restore()}function px(t,e,n,i){if(n===1){t.fillStyle="#0c1016",t.fillRect(0,0,640,896),t.save(),Qr(t),t.fillStyle=Li(t,45,24,565,595,[[0,"#1c2531"],[1,"#10151d"]]),t.fillRect(0,0,640,600),t.fillStyle=Li(t,155,145,380,570,[[0,"#738eab00"],[.42,"#738eab2b"],[.53,"#9ebbd834"],[1,"#738eab00"]]),t.fillRect(0,0,640,600),hx(t,"#bad1eb11","#05091037",3.6),t.save(),t.translate(247,284),t.scale(2.06,2.06),t.lineJoin="bevel";let r=ax[e.classId]||ax.ex;jn(t,r,"#060a11a6",8),t.translate(-1,-1),jn(t,r,"#a4bfd73d",6),t.restore(),jn(t,"M35 116V93H57 M583 128H605V151 M35 558V580H57 M583 526H604V504","#8ca7bf9c",1.2),t.restore();return}let s=t.createLinearGradient(42,0,555,612);s.addColorStop(0,"#23262d"),s.addColorStop(1,"#16181e"),t.fillStyle=s,t.fillRect(0,0,640,896),t.save(),t.beginPath(),t.rect(0,0,640,601),t.clip(),S4(t,e,i),t.restore()}var w4="M0 601H167L210 572H535L565 547H640V805H0Z";function E0(t,e){if(e===0){zs(t,new Path2D(w4),"#0b0b0c");return}t.save(),t.clip(d4),t.fillStyle=Li(t,130,560,425,885,[[0,"#1a222d"],[.31,"#121720"],[1,"#0d1118"]]),t.fillRect(12,543,616,341),t.fillStyle="#05091035";for(let n=31;n<628;n+=37)t.fillRect(n,543,8,341);t.beginPath();for(let n=-190;n<850;n+=5)t.moveTo(n,543),t.lineTo(n-211,884);t.lineWidth=.8,t.strokeStyle="#bfcfe01a",t.stroke(),t.restore()}function Qr(t){t.clip(qu)}function mx(t){t.save(),Qr(t),t.lineJoin="bevel",t.strokeStyle="#05080dc0",t.lineWidth=4,t.stroke(qu),t.strokeStyle="#05080d58",t.lineWidth=12,t.stroke(qu),t.restore()}function Yu(t,e,n){let i=n||Li(t,20,0,606,865,M4),s=[[f4,i,"evenodd"],[p4,i],[x4,i],[y4,i,"evenodd"],[m4,n||Li(t,21,19,304,65,b4)],[v4,n||Li(t,490,67,621,16,_4)]];for(let[r,a,o]of s)n?zs(t,r,a,o):ox(t,r,a,.16,o);e&&(t.save(),Qr(t),n?zs(t,rx,n):ox(t,rx,i,.16),t.restore())}function gx(t,e){t.save(),zs(t,h4,Li(t,12,0,628,375,[[0,"#435063"],[.11,"#111923"],[.48,"#566579"],[1,"#1b2431"]])),zs(t,g4,Li(t,480,14,606,112,[[0,"#394453"],[.42,"#101821"],[1,"#0b111a"]])),jn(t,lx,"#070b10",11),Yu(t,e),jn(t,"M44 12H608L628 32V852L596 884H44L12 852V44Z","#101720",1.6),jn(t,"M3.5 23V873L23 892.5H617L636.5 873V23L617 3.5H23Z","#dbebfc66",1),zs(t,new Path2D("M488 77H626V93H482Z"),"#080c12"),jn(t,"M483 93H626","#778697",1),jn(t,"M478 72L493 29M482 72L493 41","#647388",1.1),jn(t,"M513 23h21m-24 4h9 M586 63h14","#3d4c60",1.25),jn(t,"M19 69H160m6 0h13",T0,2.4),t.font="900 46px Bahnschrift, Arial, sans-serif",t.textAlign="center",t.textBaseline="alphabetic",t.fillStyle="#f2f7fd",t.fillText("R",556.8,60),t.fillStyle="#10151d",t.fillText("R",556,59);for(let[n,i]of fx)ux(t,n,i,3.8,"#3b4858"),zs(t,new Path2D(`M${n-2.3} ${i-1.3}l2.3 -1.4 2.3 1.4v2.6l-2.3 1.4-2.3-1.4Z`),"#161e2a");jn(t,"M279 889H361 M302 887V891 M311 887V891 M320 886V892 M329 887V891 M338 887V891","#364456",1.25),t.restore()}function Oc(t,e){t.save(),t.lineJoin="bevel",jn(t,u4,e,1.5),jn(t,"M22 14H316L290 72 M490 70L506 17H621 M605 70H568 M37 608H111L100 671H25Z",e,1.5),jn(t,"M19 594H166L209 565H534L564 540H621 M37 792L46 797H594L603 792 M304 821H336L340 825",e,1.35),jn(t,"M75 683.5H608 M320 810V819 M320 858V868 M289 891H351",e,1);for(let[n,i]of fx)ux(t,n,i,3.2,e);for(let n=0;n<8;n++){let i=537+n*8;jn(t,`M${i} 678l-3 ${n%3?5:9}`,e,1.4)}t.restore()}function zc(t,e,n=0){if(n===1){t.save(),Qr(t),e.transparent?Nc(t,e,18,22,604,575,cx+2):(t.clip(w0),Nc(t,e,50,88,540,468)),t.restore();return}e.transparent?Nc(t,e,0,19,640,597,10):Nc(t,e,58,92,524,490)}function vx(t){t.save(),Qr(t),t.lineJoin="bevel",t.strokeStyle="#0a0f17",t.lineWidth=6,t.stroke(w0),t.strokeStyle="#7f90a4",t.lineWidth=1.2,t.stroke(w0),t.restore()}function xx(t,e,n){let i=t.getContext("2d");i.save(),i.scale(t.width/640,t.height/896),i.clearRect(0,0,640,896),i.fillStyle="#fff",n||(i.fill(new Path2D("M0 66H286L311 0H493L461 99H640V539H564L537 563H209L166 592H0Z")),i.globalCompositeOperation="destination-out",e?zc(i,e):i.fillRect(166,230,304,177),i.globalCompositeOperation="source-over"),i.strokeStyle="#fff",i.lineWidth=7,i.strokeRect(3.5,3.5,633,889),i.restore()}function T4(t,e,n){!e||n||(zc(t,e,1),t.globalCompositeOperation="source-in",t.fillStyle="#000",t.fillRect(0,0,640,896),t.globalCompositeOperation="source-over")}function C0(t,e,n,i=!1){let s=t.getContext("2d");s.save(),s.scale(t.width/640,t.height/896),s.clearRect(0,0,640,896);let r=!!(e&&!e.transparent);T4(s,e,n),i&&(s.globalCompositeOperation="destination-out"),zs(s,A0,"#0000ff","evenodd"),Yu(s,r,"#ff0000"),Oc(s,"#00ff00"),s.restore()}function yx(t,e,n,i){let s=580+n,r=e.getContext("2d");r.save(),r.setTransform(e.width/640,0,0,e.height/896,0,0),r.clearRect(0,0,640,896),r.drawImage(t,0,0,640,896),r.globalCompositeOperation="source-in";let a=Li(r,s-92,315,s+90,223,[[0,"#eaf5ff00"],[.35,"#eaf5ff0a"],[.5,"#eff8ff3b"],[.57,"#eaf5ff18"],[1,"#eaf5ff00"]]);r.fillStyle=a,r.fillRect(0,0,640,896),r.globalCompositeOperation="source-over";let o=Li(r,s-400,640,s+100,480,[[0,"#b8d7ff00"],[.53,"#b8d7ff08"],[1,"#b8d7ff00"]]);zs(r,A0,o,"evenodd");let l=Li(r,s-385,310,s+82,170,[[0,"#dcf0ff00"],[.3,"#dcf0ff13"],[.52,"#eff8ff3d"],[.63,"#d6edff2a"],[1,"#dcf0ff00"]]);Yu(r,i,l);let c=Li(r,s-380,310,s+20,108,[[0,"#65748719"],[.31,"#99a8bb44"],[.48,"#f4f8ffe6"],[.54,"#ccd6e175"],[.78,"#58647633"],[1,"#95a3b719"]]);Oc(r,c),r.restore()}var Ga;function Mx(t,e,n,i=0,s=0,r=0){let a=!!(e&&!e.transparent),o=Math.round(i*320-s*190),l=.2+.8*Math.min(1,Math.hypot(i,s)/.32);if(!n){Ga??=document.createElement("canvas"),(Ga.width!==640||Ga.height!==896)&&(Ga.width=640,Ga.height=896);let h=Ga.getContext("2d");h.setTransform(1,0,0,1,0,0),h.clearRect(0,0,640,896),h.save(),Qr(h),h.globalAlpha=l;let u=Li(h,60+o,20,580+o,590,[[0,"#44ebff00"],[.22,"#66dcff12"],[.43,"#9b6bff25"],[.58,"#ff6ec72b"],[.74,"#ffe79b18"],[1,"#44ebff00"]]);if(h.fillStyle=u,h.fillRect(0,0,640,610),h.restore(),e){h.save(),h.globalCompositeOperation="destination-out",h.globalAlpha=.65,zc(h,e,1),h.globalAlpha=1;let d=h.createRadialGradient(320,225,25,320,225,125);d.addColorStop(0,"#000000d9"),d.addColorStop(1,"#00000000"),h.fillStyle=d,h.fillRect(160,60,320,330),h.restore()}t.save(),t.globalCompositeOperation="screen",t.drawImage(Ga,0,0,640,896),t.restore()}t.save(),t.globalCompositeOperation="screen",t.globalAlpha=l;let c=Li(t,30+o,20,610+o,870,[[0,"#4be9ff00"],[.24,"#63cfff22"],[.44,"#9e75ff46"],[.59,"#ff81ca4a"],[.74,"#ffe6a02c"],[1,"#58f2ff00"]]);Yu(t,a,c);let f=Li(t,40+o*.7,860,600+o*.7,40,[[0,"#62f5ff44"],[.33,"#ff77cf44"],[.66,"#ffe97d44"],[1,"#9d74ff44"]]);Oc(t,f),t.restore()}var A4=25.6.toFixed(1),Ku=`
vec3 archiveFoil(vec3 ink, vec2 uv, vec2 tilt, float coverage, float strength) {
  vec2 paper = uv * vec2(1.,1.4);
  vec2 grid = vec2(paper.x + paper.y, paper.x - paper.y) * ${A4};
  vec2 aa = max(fwidth(grid)*.5, vec2(.012));
  vec2 dist = abs(fract(grid + .5) - .5);
  vec2 lines = 1. - smoothstep(vec2(.040)-aa, vec2(.040)+aa, dist);
  lines = mix(lines, vec2(.08), smoothstep(vec2(.26),vec2(.52),aa));
  float thread = max(lines.x,lines.y);
  float phase = dot(uv-.5,vec2(.81,.62)) - dot(tilt,vec2(.93,-.46)) + .14*sin(uTime*.48);
  float beam = exp(-phase*phase/.085);
  float specPhase = uv.x*.88 - uv.y*.56 + dot(tilt,vec2(1.08,-.64)) + .11*uTime;
  vec3 prism = kiraPrism(specPhase + .18*(lines.x - lines.y));
  vec3 veil = kiraPrism(specPhase + .37);
  vec3 fleck = kiraDust(uv,vec2(22.,30.),tilt,uTime*.45,.88,0.);
  vec3 tintFleck = fleck * (.65 + .65*kiraPrism(uv.x*1.7 + uv.y*1.1 + uTime*.2));
  float white = smoothstep(.62,.94,dot(ink,vec3(.213,.715,.072)));
  float coat = coverage*strength;
  vec3 borderTint = mix(vec3(.78,.84,.94),prism,.45);
  ink = mix(ink,borderTint,white*thread*(.22+.26*beam)*coat);
  return kiraScreen(ink,coat*(prism*thread*(.09+.21*beam) + veil*(.032+.055*beam) + tintFleck*(.14+.32*beam)));
}
`;function Zu(t,e,n,i=!1){t.save();let s=320+(e*.93-n*.46)*640/.81,r=[[0,"#ff66c44c"],[.2,"#ffe45e50"],[.42,"#5effcb50"],[.64,"#48d9ff50"],[.84,"#ad75ff50"],[1,"#ff66c44c"]],a=t.createLinearGradient(s-260,720,s+260,180);for(let[f,h]of r)a.addColorStop(f,h.slice(0,7)+(i?"0e":"16"));t.fillStyle=a,t.fillRect(0,0,640,896);let o=t.createLinearGradient(s-210,610,s+210,270);for(let[f,h]of r)o.addColorStop(f,h);t.globalAlpha*=i?.45:.82,t.strokeStyle=o,t.lineWidth=1.5,t.beginPath();for(let f=-900;f<1550;f+=25)t.moveTo(f,0),t.lineTo(f+896,896);t.stroke();let l=t.createLinearGradient(s+210,610,s-210,270);for(let[f,h]of r)l.addColorStop(f,h);t.strokeStyle=l,t.beginPath();for(let f=-900;f<1550;f+=25)t.moveTo(f,0),t.lineTo(f-896,896);t.stroke();let c=["#ff77d6","#ffe768","#5ff5ff","#c28fff"];for(let f=0;f<55;f++){let h=(f*281+37)%640,u=(f*157+f*f*3+19)%896,d=(h/640-.5)*.81+(.5-u/896)*.62-e*.93+n*.46,p=Math.exp(-d*d/.09);if(p<.08)continue;t.save(),t.globalAlpha*=.18+.34*p,t.fillStyle=c[f%c.length];let g=1.5+f%5*.48;t.beginPath(),t.moveTo(h,u-g*1.6),t.lineTo(h+g*.3,u-g*.3),t.lineTo(h+g,u),t.lineTo(h+g*.3,u+g*.3),t.lineTo(h,u+g*1.6),t.lineTo(h-g*.3,u+g*.3),t.lineTo(h-g,u),t.lineTo(h-g*.3,u-g*.3),t.closePath(),t.fill(),t.restore()}t.restore()}var _n=640,En=896,ea=[[126,446,234,307,372,307,344,342,253,342,180,436,232,436,300,350,350,350,264,460,140,460],[285,516,375,400,501,400,516,416,407,557,269,557,296,522,387,522,463,424,409,424,336,516],[198,490,212,472,427,374,414,392]],ed=[38,94,94,38,525,38,602,115,602,790,535,858,116,858,38,780];function en(t,e,n,i,s=1){t.beginPath(),t.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)t.lineTo(e[r],e[r+1]);t.closePath(),n&&(t.fillStyle=n,t.fill()),i&&(t.strokeStyle=i,t.lineWidth=s,t.stroke())}function Di(t,e,n,i=1){if(n){t.beginPath(),t.moveTo(e[0],e[1]);for(let s=2;s<e.length;s+=2)t.lineTo(e[s],e[s+1]);t.lineWidth=i,t.strokeStyle=n,t.stroke()}}function Sx(t,e){t.save();for(let[n,i]of[[44,45],[596,45],[44,851],[596,851]])t.strokeStyle=e,t.lineWidth=1.5,t.beginPath(),t.arc(n,i,7,0,2*Math.PI),t.stroke(),Di(t,[n-13,i,n+13,i],e),Di(t,[n,i-13,n,i+13],e);t.restore()}function E4(t){return[58+t,308,58+t,202+t,135+t,125+t,301+t,125+t,329+t,97+t]}var qi=[["#20262b","#2c343b","#424a50","#586269"],["#29323b","#43515b","#667480","#96a7b1"],["#5b6575","#9da5b2","#dce3ee","#ffffff"],["#100d18",vn.valley,vn.face,vn.peak],["#6d7892","#adb7c9","#e2e6ed","#fffdf6"]],C4=[["#30363d","#151a20","#222930","#101419"],["#202020","#1b1b1b","#161616","#101010"],["#1a122b","#0d0916","#181124","#100c18"],["#dfe5ef","#dbe1ec","#cdd5e4","#bcc7da"]],_x=[.8,.84,.6,.49,.39];function ta(t,e){t.translate(320,434),t.scale(_x[e],_x[e]),t.translate(-320,-434)}function na(t,e,n){if(e===2)return;let[i,s,r,a]=n;if(e===3){for(let o of[-1,1]){t.save(),t.translate(320,0),t.scale(o,1),en(t,[10,178,174,231,238,303,204,408,181,355,207,308,152,255,10,208],s,r,2),en(t,[15,180,175,232,235,302,218,305,164,249,15,198],r),en(t,[175,240,222,294,203,295,164,250],a),en(t,[220,438,195,560,135,618,8,707,36,649,149,557,181,494],s,r,2),en(t,[195,554,188,573,12,707,73,638],r),Di(t,[228,434,206,560,135,631,13,716],a,2.5);for(let l=0;l<4;l++){let c=125+10*l,f=270+l*4;Di(t,[c,f,c+7,f+11],a,2)}t.restore()}return}for(let o of[-1,1]){t.save(),t.translate(320,0),t.scale(o,1),en(t,[0,95,107,263,62,333,0,257],o>0?r:s,r,2),en(t,[0,95,63,333,0,257],o>0?s:i),en(t,[117,258,228,417,146,502,97,414,65,338],o>0?i:s,r,2),en(t,[117,258,227,417,188,430,158,361],r),en(t,[193,445,232,425,104,633,67,599],s,r,2),en(t,[98,639,0,785,0,598,56,560],o>0?s:r,r,2),en(t,[65,607,0,785,6,660],o>0?i:s),en(t,[188,268,273,379,247,396,218,329],s,r,2),en(t,[231,525,253,495,210,595,175,627],s,r,1.5),Di(t,[0,95,106,263,164,340],a,3),Di(t,[228,431,103,636,0,785],a,2);for(let l=1;l<8;l++){let c=10*l;Di(t,[1,111+c*1.5,c*.65,212+c],r,1.1)}t.restore()}}function wx(t,e=0,n=0){let i=t.createRadialGradient(320-e*48,434-n*48,12,320,434,300);i.addColorStop(0,"#b2bdd4"),i.addColorStop(1,"#cbd4e4"),td(t,4,i),t.save(),t.clip();for(let[s,r]of[[21,"#4351720b"],[12,"#43517213"],[5,"#43517220"]])t.strokeStyle=r,t.lineWidth=s,t.stroke();t.restore()}function P0(t,e,n=0,i=0){en(t,ed,null,e||"#606875",2.4),t.save(),t.translate(320,448),t.scale(.974,.981),t.translate(-320,-448),en(t,ed,null,e||"#424955",1.4),t.restore(),Sx(t,e||"#8a929d"),t.save(),ta(t,0);for(let[s,r]of ea.entries())e||(t.save(),t.translate(-1.1+n*1.6,-1.8-i*1.6),en(t,r,"#0d1015","#14171c",2),t.restore()),en(t,r,e||["#838d9c","#78828f","#8a93a2"][s]);t.restore(),t.textAlign="center",t.textBaseline="alphabetic",t.font="600 17px Consolas, monospace",t.fillStyle=e||"#a1a8b3",t.fillText("N // STANDARD ARCHIVE",320,788);for(let s=0;s<29;s++)t.fillRect(265+s*3.8,801,s%3===0?2.2:1.1,s%5===0?12:8)}function al(t,e,n){if(!e)return P0(t,n);en(t,ed,null,n,e?2.5:2),Sx(t,n),t.save(),ta(t,e);for(let i of ea)en(t,i,n);t.restore(),t.textAlign="center",t.textBaseline="alphabetic",t.font="600 15px Consolas, monospace",t.fillStyle=n,t.fillText("R // TITANIUM EDITION",320,806)}function R4(t,e){if(!e){t.fillStyle="#1b1e24",t.fillRect(0,0,_n,En),en(t,[0,0,478,0,0,335],"#262a33"),en(t,[640,466,640,896,68,896],"#262a33"),$u(t,321,42,338,"#464d58"),$u(t,924,46,896,"#383e49");for(let s=0;s<5;s++){let r=109+s*11;Di(t,[r,78,r+10,63],"#737c89",3),Di(t,[665-r,764,655-r,779],"#737c89",3)}t.save(),t.globalAlpha=.58,t.fillStyle=Xu(t),t.fillRect(0,0,_n,En),t.restore(),P0(t);return}let n=t.createLinearGradient(32,32,586,850);if(n.addColorStop(0,"#232a35"),n.addColorStop(1,"#151a22"),t.fillStyle=n,t.fillRect(0,0,_n,En),e){t.save(),t.transform(1,-.09,0,1,0,0);let s=71243;for(let r=0;r<960;r+=1.7){s=Math.imul(s,1664525)+1013904223>>>0;let a=(s>>>18)%930-270;t.fillStyle=s&256?"#d0e0f415":"#03060b4d",t.fillRect(a,r,65+(s>>>6)%520,.78)}t.restore()}t.save(),t.translate(.8,1.1),al(t,e,"#090e14"),t.translate(-1.6,-2.2),al(t,e,"#4f5d6e"),t.restore();let i=t.createLinearGradient(142,190,498,640);for(let[s,r]of[[0,"#596679"],[.37,"#8e9eaf"],[.5,"#c1ccd8"],[.64,"#728194"],[1,"#536073"]])i.addColorStop(s,r);al(t,e,i)}function Tx(t,e){if(t.save(),e<2){R4(t,e),t.restore();return}let n=e===2||e===4?t.createRadialGradient(320,420,16,320,448,547):t.createLinearGradient(30,0,585,En),i=C4[Math.max(0,e-1)];n.addColorStop(0,i[0]),n.addColorStop(.28,i[1]),n.addColorStop(.65,i[2]),n.addColorStop(1,i[3]),t.fillStyle=n,t.fillRect(0,0,_n,En),t.save(),e===4?v0(t):(Hu(t,e),e===2&&Q2(t)),t.restore(),na(t,e,qi[e]),e===4&&wx(t),R0(t,e),t.restore()}function R0(t,e){let n=e>=2;t.save(),ta(t,e);let i=t.createLinearGradient(110,270,477,578);i.addColorStop(0,n?qi[e][2]:"#56606a"),i.addColorStop(.35,n?qi[e][0]:"#323b44"),i.addColorStop(.52,n?qi[e][3]:qi[e][2]),i.addColorStop(.7,n?qi[e][1]:"#38414b"),i.addColorStop(1,n?qi[e][0]:"#252d35");for(let r of ea)t.save(),t.translate(1.5,4),en(t,r,n?qi[e][0]:"#090c10",n?qi[e][0]:"#0e1318",2),t.restore(),en(t,r,i,qi[e][2],1.7);let s=n?qi[e][3]:e===1?"#798590":"#565f69";Di(t,[126,446,234,307,370,307],s,2.5),Di(t,[516,416,407,557,271,557],s,2),e>=2&&(Di(t,[218,326,234,307,279,307],e===2?qi[2][3]:e===4?"#efdfc9":vn.peak,2),Di(t,[449,502,407,557,375,557],e===2?qi[2][2]:e===4?"#c8d8e8":vn.face,1.5)),t.restore()}function td(t,e,n){e===3?en(t,[320,207,466,259,522,315,492,493,463,555,320,662,177,555,148,493,118,315,174,259],n):e===4&&en(t,[320,137,523,434,320,731,117,434],n)}function Ax(t){let e=t===3?1536:768,n=Math.round(e*En/_n),i=document.createElement("canvas");i.width=e,i.height=n;let s=i.getContext("2d",{willReadFrequently:!0,alpha:!1});s.scale(e/_n,n/En);let r=new Uint8Array(e*n*4);function a(o,l){s.fillStyle="#000",s.fillRect(0,0,_n,En),l();let c=s.getImageData(0,0,e,n).data;for(let f=0;f<c.length;f+=4)r[f+o]=c[f]}return a(0,()=>{if(t<2)return al(s,t,"#fff");t!==2&&t!==3&&en(s,ed,null,"#767676",3),na(s,t,["#383838","#666666","#979797","#b4b4b4"]),s.save(),ta(s,t);for(let o of ea)en(s,o,"#fff","#eee",1.7);s.restore()}),t===4&&(a(1,()=>Di(s,E4(0),"#fff",1.3)),a(2,()=>{s.save(),ta(s,4);for(let o of ea)en(s,o,"#fff");s.restore()})),t===3&&a(2,()=>{let o=s.createLinearGradient(30,200,610,695);for(let[l,c]of[[0,"#acacac"],[.42,"#565656"],[.67,"#484848"],[1,"#a0a0a0"]])o.addColorStop(l,c);s.fillStyle=o,s.fillRect(0,0,_n,En),na(s,t,["#666","#888","#bdbdbd","#aaa"])}),t>=3&&a(3,()=>td(s,t,"#fff")),{data:r,width:e,height:n}}function Ex(t){let e=document.createElement("canvas");e.width=t===3?1280:960,e.height=e.width*En/_n;let n=e.getContext("2d",{willReadFrequently:!0});n.scale(e.width/_n,e.height/En),Hu(n,t,!0),n.globalCompositeOperation="destination-out",na(n,t,["#fff","#fff","#fff","#fff"]),t===3?td(n,t,"#fff"):(n.beginPath(),n.arc(320,434,199,0,2*Math.PI),n.fillStyle="#fff",n.fill());let{data:i,width:s,height:r}=n.getImageData(0,0,e.width,e.height);return{data:new Uint8Array(i.buffer),width:s,height:r}}function Cx(){let t=document.createElement("canvas");t.width=960,t.height=1344;let e=t.getContext("2d",{willReadFrequently:!0});e.scale(t.width/_n,t.height/En),v0(e,!0),e.globalCompositeOperation="destination-out",na(e,4,["#fff","#fff","#fff","#fff"]),en(e,[320,124,533,434,320,744,107,434],"#fff");let{data:n,width:i,height:s}=e.getImageData(0,0,t.width,t.height);return{data:new Uint8Array(n.buffer),width:i,height:s}}var ju,Ju;function P4(t,e,n,i){if(!ju){ju=new Path2D,Ju=new Path2D;let c=293,f=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<En;h+=6)for(let u=0;u<_n;u+=6){if(f()<.4)continue;let d=u+f()*5,p=h+f()*5;ju.rect(d,p,.48+f()*.42,.65)}for(let h=-_n;h<En+_n;h+=3.4)Ju.moveTo(0,h),Ju.lineTo(_n,h+_n*.66)}t.save(),t.beginPath(),t.rect(0,0,_n,En),t.moveTo(320,95),t.lineTo(548,417),t.lineTo(320,785),t.lineTo(92,417),t.closePath(),t.clip("evenodd");let s=.72/_n,r=-.68/En,a=s*s+r*r,o=.02+.85*e-.38*n+.1*Math.sin(i*.65),l=t.createLinearGradient((o-.54)*s/a,(o-.54)*r/a,(o+.54)*s/a,(o+.54)*r/a);for(let c=0;c<=24;c++){let f=(c/24-.5)*1.08,h=.1*Math.exp(-((f/.22)**2))+.08*Math.exp(-(((f+.027)/.085)**2));l.addColorStop(c/24,"rgba("+(f<0?"210,219,235":"184,196,216")+","+h+")")}t.fillStyle=l,t.fillRect(0,0,_n,En),t.strokeStyle=l,t.lineWidth=.5,t.stroke(Ju),t.fill(ju),t.restore()}function I4(t,e,n,i){t.save();for(let[s,r,a]of p0){let o=.71*(s/_n-r/En),l=o-.76*e+.43*n-.085*Math.sin(i*.57),c=o-.86*e+.46*n-.065*Math.sin(i*.51),h=Math.max(Math.exp(-((c/.088)**2)),Math.exp(-(((l+.037)/.095)**2)),.79*Math.exp(-(((l-.208)/.059)**2)))**3*(.44+.56*Math.min(1,Math.hypot(e,n)*3));if(!(h<.02)){t.save(),t.translate(s,r);for(let[u,d,p]of[[0,a,h],[Math.PI/4,a*.42,h*.45]])t.save(),t.rotate(u),t.globalAlpha=p,en(t,[0,-d,.65,-.65,d,0,.65,.65,0,d,-.65,.65,-d,0,-.65,-.65],"#fffffc"),t.restore();t.restore()}}t.restore()}var Vc,bx=["#5d5082","#4a6375","#725277"];function L4(t,e,n,i,s=!1){if(!Vc){Vc=Array.from({length:16},()=>new Path2D);let o=21973,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,c=Array.from({length:17},(f,h)=>Array.from({length:13},(u,d)=>[(d-1+l()*.63)*64,(h-1+l()*.63)*64]));for(let f=1;f<c.length;f++)for(let h=1;h<c[f].length;h++){let u=Vc[Math.floor(l()*Vc.length)];u.moveTo(...c[f-1][h-1]),u.lineTo(...c[f-1][h]),u.lineTo(...c[f][h]),u.lineTo(...c[f][h-1]),u.closePath()}}let r=Math.min(1,Math.hypot(e,n)*3),a=.5+.5*Math.cos(i*.59);t.save();for(let[o,l]of Vc.entries()){let c=.5+.5*Math.cos(o*Math.PI/8+e*4.8+n*3.2+(s?i*.35:0));s?(t.fillStyle=bx[o%bx.length],t.globalAlpha=.032+.055*c+(.04*a+.18*r)*c**6):(t.fillStyle="#4a257a",t.globalAlpha=.018+.038*c+(.06*a+.57*r)*c**15),t.fill(l)}t.restore()}function Qu(t,e,n,i,s,r,a){let o=i*.9+s*.45,l=2*Math.PI;if(n===4)P4(t,i,s,r),K2(t,i,s,r,a);else if(n>=2){if(n===3&&(L4(t,i,s,r,a),a)){let c=t.createLinearGradient(0,0,_n,En);c.addColorStop(0,"rgba(170,225,255,0)"),c.addColorStop(.45,"rgba(205,190,255,.045)"),c.addColorStop(.6,"rgba(245,215,190,.045)"),c.addColorStop(1,"rgba(170,225,255,0)"),t.save(),t.globalCompositeOperation="screen",t.fillStyle=c,t.fillRect(0,0,_n,En),t.restore()}if(Z2(t,n,i,s,r),n===3){let c=o*410+16*Math.sin(r*.56),f=t.createLinearGradient(90+c,315,423+c,531);for(let[h,u]of[[0,vn.valley],[.35,vn.face],[.49,vn.peak],[.66,vn.valley],[1,vn.face]])f.addColorStop(h,u);if(na(t,n,[qi[n][0],f,vn.face,vn.peak]),a){t.save(),t.globalCompositeOperation="screen";let h=t.createLinearGradient(90+c,315,423+c,531);for(let[u,d]of[[0,"rgba(180,235,255,.09)"],[.5,"rgba(235,205,255,.11)"],[1,"rgba(255,230,190,.08)"]])h.addColorStop(u,d);na(t,n,[null,h,h,h]),t.restore()}}if(n===2){ex(t,i,s,r,a?1:0),R0(t,n);let c=320+i*440-s*210,f=t.createLinearGradient(c-85,445,c+85,484);f.addColorStop(0,"transparent"),f.addColorStop(.48,"#f5f7fb9c"),f.addColorStop(1,"transparent"),t.save(),ta(t,n);for(let h of ea)en(t,h,f);t.restore()}}if(n>=3){if(n===4){let c=i*105+s*70+38*Math.sin(r*.39),f=t.createLinearGradient(248+c,486,391+c,385);f.addColorStop(0,Ii(0,0)),f.addColorStop(.4,Ii(.14+i*.9,.87)),f.addColorStop(.62,Ii(.47+i*.9,.7)),f.addColorStop(1,Ii(0,0)),na(t,n,[null,f,f,f])}if(t.save(),n===4?wx(t,i,s):td(t,n,"#15101e"),t.clip(),n===3&&a){t.save(),t.globalCompositeOperation="screen";let c=t.createRadialGradient(320-i*32,434-s*32,20,320,434,205);c.addColorStop(0,"rgba(160,220,255,.065)"),c.addColorStop(.55,"rgba(195,155,255,.075)"),c.addColorStop(1,"rgba(245,215,180,0)"),t.fillStyle=c,t.fillRect(90,190,460,490),t.restore();let f=t.createLinearGradient(117,137,523,731);f.addColorStop(0,"rgba(170,225,255,.14)"),f.addColorStop(.5,"rgba(205,175,255,.16)"),f.addColorStop(1,"rgba(245,220,180,.14)"),t.strokeStyle=f,t.lineWidth=5,t.stroke()}if(t.translate(320,434),n===4)for(let c=0;c<4;c++){let f=(c/4+r*.2)%1,h=28+f*257;t.save(),t.translate(-i*(1-f)*54,-s*(1-f)*54),t.globalAlpha=.84*Math.sin(Math.PI*f);let u=f>.55?"#ffffff":"#ebd8ff";en(t,[0,-h,h*.69,0,0,h,-h*.69,0],null,u,1.8),t.restore()}for(let[c,f,h]of[[134,.29,n===3?vn.face:"#f8fbff"],[103,-.37,n===3?"#57455e":"#fffaf3"]]){t.save(),t.translate(-i*c*.13,-s*c*.13),t.rotate(r*f),n===4&&(t.globalAlpha=.88),t.strokeStyle=h,t.lineWidth=n===4?1.35:.95,t.setLineDash([9,6]),t.beginPath(),t.arc(0,0,c,0,l),t.stroke(),t.setLineDash([]);for(let u=0;u<48;u++)Di(t,[0,c+6,0,c+(u%4===0?15:10)],h,n===3?1.15:1.9),t.rotate(l/48);(n===4||a)&&(n===4?t.strokeStyle=c>110?"#b4f4ff":"#e1ccff":t.strokeStyle=c>110?"#66f0ff":"#ff92dd",t.lineWidth=n===4?2.3:2.6,t.beginPath(),t.arc(0,0,c,r*.55+c,r*.55+c+.45),t.stroke()),t.restore()}if(n===4){t.save(),t.filter="blur("+Math.max(.7,e/_n*3.6)+"px)",t.translate(-320+2.5-i*42,-421+s*42),ta(t,4);for(let c of ea)en(t,c,"#44547155");t.restore()}if(t.restore(),R0(t,n),n===4){let c=i*115+36*Math.sin(r*.57),f=t.createLinearGradient(230+c,474,394+c,389),h=Ii(0,0);f.addColorStop(0,h),f.addColorStop(.45,Ii(r*.1+i,.76)),f.addColorStop(1,h),t.save(),ta(t,n);for(let u of ea)en(t,u,f);t.restore(),I4(t,i,s,r)}}}function I0(t,e,n,i,s,r,a=0,o=0){t.save(),t.translate(-e/2,-n/2),t.scale(e/_n,n/En),t.beginPath(),t.rect(0,0,_n,En),t.clip();let l=s*.9+r*.45;if(i<2){if(i===0)o>0&&(t.save(),bi(t,_n,En,o),Zu(t,-s,r,!0),t.restore()),P0(t,null,s,r);else{let c=395+l*640,f=t.createLinearGradient(300,c-202,328,c+198);for(let[u,d]of[[0,"#afc6e000"],[.5,"#afc6e020"],[1,"#afc6e000"]])f.addColorStop(u,d);t.fillStyle=f,t.fillRect(0,0,_n,En);let h=t.createLinearGradient(94+l*490,364,542+l*490,203);for(let[u,d]of[[0,"#607186"],[.27,"#8f9fb0"],[.48,"#f4f8ff"],[.57,"#cbd7e3"],[.81,"#66778b"],[1,"#8594a4"]])h.addColorStop(u,d);if(al(t,i,h),o>0){t.save(),bi(t,_n,En,o),t.globalCompositeOperation="screen";let u=.2+.8*Math.min(1,Math.hypot(s,r)/.32),d=l*490,p=t.createLinearGradient(65+d,90,575+d,790);for(let[g,v]of[[0,"#62dfff00"],[.22,"#62dfff24"],[.43,"#a27bff38"],[.59,"#ff91cf3b"],[.76,"#ffe9ab24"],[1,"#62dfff00"]])p.addColorStop(g,v);t.globalAlpha=u*.48,t.fillStyle=p,t.fillRect(0,0,_n,En),t.globalAlpha=u,al(t,i,p),t.restore()}}t.restore();return}o<=0?Qu(t,e,i,s,r,a,!1):o>=1?Qu(t,e,i,s,r,a,!0):(Qu(t,e,i,s,r,a,!1),t.save(),bi(t,_n,En,o),Qu(t,e,i,s,r,a,!0),t.restore()),t.restore()}var B0=.785,Px=.412,ir=.568,ol=.126,Ix=.17,nd=86,ll=.69,id=-.18,Gc=.08,Vs=640,Ha=896,k0=6,sd=14,Cr=20,Wa="#38eadc",Lx=sd+2,Dx=`
float grooveLine(float phase, float width) {
  float footprint = max(fwidth(phase), 0.014);
  float line = 1.0 - smoothstep(width, width + footprint, abs(fract(phase + 0.5) - 0.5));
  return line * (1.0 - smoothstep(0.26, 0.82, footprint));
}
float engravedLine(float value, float width) {
  return 1.0 - smoothstep(width, width + max(fwidth(value), 0.0007), abs(value));
}
vec3 srCyan() {
  return sRGBTransferEOTF(vec4(0.220, 0.918, 0.863, 1.0)).rgb;
}
vec3 srIce() {
  return sRGBTransferEOTF(vec4(.910,.953,.980,1.)).rgb;
}
vec3 srFrameOverlay(vec3 base, vec2 p) {
  vec2 corner = (.5 - abs(p - .5)) * vec2(${Vs}.0,${Ha}.0);
  // Distances to the two sides and their miter, in master-print pixels.
  float miter = (corner.x + corner.y - ${Cr}.0) * .5;
  float edge = min(min(corner.x, corner.y), miter);
  float outerRail = engravedLine((edge - ${k0}.0) / ${Vs}.0,.00135);
  float innerRail = engravedLine((edge - ${sd}.0) / ${Vs}.0,.00085);
  float channel = smoothstep(5.,7.,edge) * (1. - smoothstep(13.,15.,edge));
  float rake = dot(p - .5,vec2(.84,.56)) - dot(uTilt,vec2(.77,-.46));
  float sweep = (rake + .12) * 5.3;
  float polish = exp(-sweep * sweep);
  float cornerWindow = 1. - smoothstep(28.,32.,max(corner.x,corner.y));
  float clasp = channel * cornerWindow;
  float slots = engravedLine((miter - 9.) / 640.,.0006) + engravedLine((miter - 11.5) / 640.,.0006);
  slots *= smoothstep(5.,8.,abs(corner.x - corner.y)) * clasp;
  float rivet = 1. - smoothstep(1.,2.2,length(corner - vec2(17.,17.)));
  vec3 titanium = sRGBTransferEOTF(vec4(.624,.698,.769,1.)).rgb;
  vec3 silver = mix(titanium,srIce(),.20 + .54 * polish);
  float glint = cornerWindow * (.30 + .40 * polish + .12 * sin(uTime * .72 + p.x * 3. + p.y * 4.));
  vec3 color = mix(base,vec3(.018,.024,.034),channel * .76);
  color = mix(color,silver * .54,clasp * .75);
  color = mix(color,vec3(.020,.028,.038),slots * .72);
  color = mix(color,silver,clamp(outerRail * .77 + innerRail * .54 + rivet * .70,0.,1.));
  color = mix(color,srCyan(),glint * (.82 * outerRail + .30 * innerRail + .32 * rivet));
  if (uIsFoil > .5) {
    float slash;
    float coat = kiraSweepMask(p,slash);
    float prism = clamp(outerRail + innerRail * .66 + clasp * .42,0.,1.);
    vec3 split = mix(srCyan(),kiraSpectrum(rake * 1.75 + uTime * .09),.78);
    color = kiraScreen(color,split * coat * prism * (.08 + .22 * polish + .19 * glint));
  }
  return color;
}
float srCoatingCenter(vec2 tilt) {
  return -.05 + clamp(dot(tilt,vec2(.34,-.20)),-.10,.10);
}
float srRegisterMark(vec2 p, vec2 center) {
  vec2 d = abs(p - center) * vec2(1.,1.4);
  float crosshair = engravedLine(d.x,.0008) * (1. - smoothstep(.011,.013,d.y))
                  + engravedLine(d.y,.0008) * (1. - smoothstep(.011,.013,d.x));
  float scale = grooveLine(d.y * 95.,.10) * (1. - smoothstep(.004,.008,d.x))
              * smoothstep(.017,.020,d.y) * (1. - smoothstep(.045,.048,d.y));
  return clamp(crosshair + scale,0.,1.);
}
vec3 screenprint(vec2 p) {
  vec2 uv = p - uTilt * 0.026;
  float accentPeak = max(accent.r, max(accent.g, accent.b));
  vec3 pigment = accent / max(.12,accentPeak);
  vec3 ice = srIce();
  vec3 silver = mix(ice,accent / max(.27,accentPeak),.17);
  vec2 hub = vec2(${B0},1.0 - ${Px});
  vec2 q = (uv - hub) * vec2(1.0, 1.4);
  q.x -= q.y * ${Ix};
  float r = max(length(q), 0.0001);
  vec2 radial = q / r;
  float a = atan(q.y, q.x);
  float registerPhase = mod(seed, 11.0) * 0.27;
  float angle = 0.67 + registerPhase * 0.19 + dot(uTilt, vec2(1.48, -0.97)) + sin(uTime * 0.23) * 0.052;
  float anisotropy = abs(dot(radial, vec2(cos(angle), sin(angle))));
  float fan = pow(anisotropy, 8.0);
  float caustic = pow(anisotropy, 72.0);
  float wash = pow(anisotropy, 2.8);

  // A cut diagonal swath of pigmented foil lies beneath the circular engraving.
  float stripCoord = uv.x - uv.y * ${ll};
  float swath = smoothstep(${id}, ${id+.008}, stripCoord) * (1.0 - smoothstep(${Gc-.008}, ${Gc}, stripCoord));
  float hatch = grooveLine((uv.x * 0.92 + uv.y * 1.4) * 30.0, 0.095);
  float brush = grooveLine((uv.y * 1.4 + uv.x * .14) * 206.,.12);
  vec3 ground = mix(vec3(.010,.014,.020),vec3(.028,.038,.055),smoothstep(.05,1.03,uv.y * .74 + uv.x * .41));
  ground += silver * brush * .012;
  vec3 enamel = mix(pigment,ice,.17);
  ground = mix(ground,ground * .66 + enamel * (.115 + .060 * hatch),swath);
  float beam = (stripCoord - srCoatingCenter(uTilt)) * 26.;
  float sheen = exp(-beam * beam);
  ground += mix(pigment,ice,sheen * .72) * swath * sheen * (.036 + .077 * min(length(uTilt),1.));
  if (uIsFoil > .5) {
    float slash;
    float coat = kiraSweepMask(p, slash);
    float swathGrid = grooveLine((uv.x * 0.92 + uv.y * 1.4) * 44.0, 0.14);
    vec3 swathPrism = kiraPrism(stripCoord * 2.8 + uv.y * .85 + dot(uTilt, vec2(.9, -.5)) + uTime * .08);
    ground = kiraScreen(ground, swath * coat * swathPrism * (.09 + .15 * swathGrid + .18 * sheen));
  }
  float insideRail = engravedLine(stripCoord + .174,.0013) + engravedLine(stripCoord - .074,.0013);
  float outsideRail = engravedLine(stripCoord + .182,.0009) + engravedLine(stripCoord - .082,.0009);
  ground += ice * insideRail * .24 + pigment * outsideRail * .28;
  vec2 openSide = vec2(1. - hub.x,0.);
  ground += silver * (.18 * srRegisterMark(uv,vec2(openSide.x,.30))
                    + .12 * srRegisterMark(uv,vec2(openSide.x,.73)));

  // Two reflected fans run across the radial grooves of the nickel master.
  float die = 1.0 - smoothstep(${ir-.004}, ${ir}, r);
  float cutTrack = smoothstep(${ol}, ${ol+.004}, r) * die;
  float groove = grooveLine(r * ${nd}.0 + 0.10 * sin(a * 4.0 + registerPhase), 0.12);
  float oblique = dot(uv - 0.5, vec2(1.18, 0.63)) - dot(uTilt, vec2(0.60, 0.28));
  float rakeOffset = (oblique + 0.15) * 5.4;
  float rake = exp(-rakeOffset * rakeOffset);
  // Lift dark pigments on the nickel surface while leaving the bright glint silver.
  vec3 discSilver = mix(ice,pigment,.42);
  float interference = .5 + .5 * cos(r * 17. - a - angle * 2.6);
  vec3 nacre = mix(discSilver,pigment,.15 + .28 * interference);
  vec3 record = vec3(.027,.032,.041) + pigment * (.105 + fan * .125);
  record += cutTrack * (discSilver * (.046 + wash * .054 + fan * .09) + nacre * groove * (.12 + fan * .38 + rake * .15)
            + mix(nacre,ice,.46) * caustic * (.13 + .27 * groove));
  record += enamel * swath * (.008 + .011 * sheen);
  float labelEdge = engravedLine(r - ${ol}, 0.0017) + engravedLine(r - 0.113, 0.0009);
  float boss = smoothstep(0.043, 0.058, r) * (1.0 - smoothstep(0.085, 0.090, r));
  float spindle = engravedLine(r - .058,.0016) + engravedLine(r - .085,.0013);
  record += silver * (labelEdge * .44 + boss * (.10 + .25 * fan) + spindle * (.24 + .28 * wash));

  // Counter-running engine-turned waves form the security rosette on the outer track.
  float ribbon = 0.477 + 0.008 * sin(a * 5.0 + registerPhase);
  float etchA = engravedLine(r - ribbon - 0.021 * sin(a * 16.0 + registerPhase), 0.0011);
  float etchB = engravedLine(r - ribbon + 0.021 * sin(a * 16.0 + registerPhase + 0.34), 0.0011);
  float rim = engravedLine(r - 0.539, 0.0014) + engravedLine(r - 0.552, 0.0011);
  record += (ice * etchA + mix(ice,srCyan(),.62) * etchB) * (.24 + fan * .34 + rake * .10);
  record += silver * rim * (0.37 + 0.42 * fan);
  if(uIsFoil>.5) {
    float slash;
    float coat=kiraSweepMask(p,slash);
    // Both lobes share the original nickel master axis and the concentric tracks.
    float diffraction=pow(anisotropy,3.8);
    float wavelength=abs(sin(a-angle))*2.30+r*.78+.063*sin(r*190.)+uTilt.x*.58;
    vec3 dyeBand=.5+.5*cos(6.2831853*(wavelength+vec3(.0,.70,.38)));
    vec3 spectrum=mix(vec3(.18,.22,.35),dyeBand,.84);
    float foundation=cutTrack*diffraction*(.31+.47*groove)*(1.-smoothstep(.52,${ir},r));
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
`;function kx(t,e,n){t.translate(e*B0,n*Px),t.transform(1,0,-Ix,1,0,0),t.scale(e,-e)}function L0(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.beginPath(),t.arc(0,0,e,0,Math.PI*2),t.stroke()}function F0(t,e,n,i){t.moveTo((i+ll)*e,0),t.lineTo(i*e,n)}function U0(t,e,n){t.beginPath(),F0(t,e,n,id),t.lineTo(Gc*e,n),t.lineTo((Gc+ll)*e,0),t.closePath()}function D4(t,e,n){let i=e*(1-B0),s=e/Vs;t.strokeStyle="#c3d6e575",t.lineWidth=s,t.beginPath();for(let r of[n*.27,n*.7]){t.moveTo(i-8*s,r),t.lineTo(i+8*s,r),t.moveTo(i,r-8*s),t.lineTo(i,r+8*s);for(let a of[-28,-22,-16,16,22,28])t.moveTo(i-3*s,r+a*s),t.lineTo(i+3*s,r+a*s)}t.stroke()}function Fx(t){let e=t.slice(1).match(/../g).map(i=>parseInt(i,16)),n=220/Math.max(96,...e);return"#"+e.map(i=>Math.round(i*n).toString(16).padStart(2,"0")).join("")}function Ux(t,e,n,i,s){let r=s%113,a=r%11*.27,o=e/Vs,l=Fx(i);t.save();let c=t.createLinearGradient(e*.9,0,0,n);c.addColorStop(0,"#262e39"),c.addColorStop(1,"#181e27"),t.fillStyle=c,t.fillRect(0,0,e,n),t.strokeStyle="#d8edff18",t.lineWidth=.65*o,t.beginPath();for(let h=-e*.14;h<n;h+=3.2*o)t.moveTo(0,h),t.lineTo(e,h+e*.14);t.stroke(),U0(t,e,n),t.fillStyle=l+"4d",t.fill(),t.save(),t.clip(),t.strokeStyle="#e8f3fa2f",t.lineWidth=1.2*o,t.beginPath();for(let h=0;h<n+e;h+=22*o)t.moveTo(0,h),t.lineTo(e,h-e*.92);t.stroke(),t.restore();for(let[h,u,d]of[[.006,"#e8f3fa7a",1.7],[-.002,l+"86",1.2]])t.strokeStyle=u,t.lineWidth=d*o,t.beginPath(),F0(t,e,n,id+h),F0(t,e,n,Gc-h),t.stroke();D4(t,e,n),kx(t,e,n);let f=t.createLinearGradient(-ir,-ir,ir,ir);f.addColorStop(0,"#3b4654"),f.addColorStop(.47,"#596978"),f.addColorStop(1,"#343e4b"),t.fillStyle=f,t.beginPath(),t.arc(0,0,ir,0,Math.PI*2),t.fill(),t.fillStyle=l+"78",t.fill();for(let h=Math.ceil(ol*nd);h<ir*nd;h++)L0(t,h/nd,h%5===0?"#d5e5ed41":l+"4c",.0018);L0(t,.0715,"#9fb2c466",.027);for(let[h,u]of[[.058,.0027],[.085,.0018],[.113,.0017],[ol,.0028],[.539,.0025],[.552,.002]])L0(t,h,"#e8f3fa92",u);for(let h of[-1,1]){t.beginPath();for(let u=0;u<=360;u++){let d=Math.PI*u/180,p=.477+.008*Math.sin(d*5+a)+h*.021*Math.sin(d*16+a+(h>0?0:.34)),g=p*Math.cos(d),v=p*Math.sin(d);u===0?t.moveTo(g,v):t.lineTo(g,v)}t.strokeStyle=h>0?"#e8f3faaa":Wa+"82",t.lineWidth=.002,t.stroke()}t.beginPath();for(let h=0;h<96;h++){if((h/32+a*.17)%1<.33)continue;let u=Math.PI*2*h/96-Math.PI,d=h%8===0?.596:.587;t.moveTo(Math.cos(u)*.577,Math.sin(u)*.577),t.lineTo(Math.cos(u)*d,Math.sin(u)*d)}t.strokeStyle="#dae4e5a6",t.lineWidth=.0025,t.stroke(),t.restore()}function N0(t,e,n,i,s,r,a,o=!1){let l=s%113,c=Fx(i);if(o){t.save(),U0(t,e,n),t.clip();let h=t.createLinearGradient(0,n,e,0);h.addColorStop(0,"#4beeff2e"),h.addColorStop(.32,"#aa75ff36"),h.addColorStop(.66,"#ff6bc938"),h.addColorStop(1,"#ffe66d30"),t.fillStyle=h,t.fillRect(0,0,e,n),t.restore()}else{let h=-.05+Math.max(-.1,Math.min(.1,r*.34-a*.2)),u=[1/e,ll/n],d=u[0]**2+u[1]**2,p=(h+ll-.078)/d,g=(h+ll+.078)/d,v=t.createLinearGradient(p*u[0],p*u[1],g*u[0],g*u[1]);v.addColorStop(0,c+"00"),v.addColorStop(.32,c+"29"),v.addColorStop(.5,"#e8f3fa44"),v.addColorStop(.68,c+"29"),v.addColorStop(1,c+"00"),t.save(),U0(t,e,n),t.clip(),t.fillStyle=v,t.globalAlpha*=.46+.54*Math.min(1,Math.hypot(r,a)),t.fillRect(0,0,e,n),t.restore()}t.save(),kx(t,e,n);let f=.67+l%11*.27*.19+r*1.48-a*.97;if(t.beginPath(),t.arc(0,0,ir,0,Math.PI*2),t.arc(0,0,ol,0,Math.PI*2,!0),o){let h=t.createConicGradient(f-.54,0,0),u=[[0,"#cb84ff00"],[.035,"#d592fdc2"],[.07,"#5ef4ffdc"],[.11,"#a6ffb8c8"],[.15,"#ffe36ec8"],[.19,"#ff72c9b8"],[.235,"#fd9ad300"]];for(let d of[0,.5])for(let[p,g]of u)h.addColorStop(d+p,g);h.addColorStop(1,"#cb84ff00"),t.fillStyle=h}else{let h=t.createConicGradient(f,0,0);for(let u of[0,.5])for(let[d,p]of[[0,"#e8f3fa91"],[.024,"#c3d9ea66"],[.075,c+"76"],[.14,c+"2a"],[.25,c+"00"],[.36,c+"2a"],[.425,c+"76"],[.476,"#c3d9ea66"]])h.addColorStop(u+d,p);h.addColorStop(1,"#e8f3fa91"),t.fillStyle=h}t.fill("evenodd"),t.restore()}function D0(t){let e=new Path2D,n=t,i=Vs-t,s=t,r=Ha-t;return e.moveTo(n+Cr,s),e.lineTo(i-Cr,s),e.lineTo(i,s+Cr),e.lineTo(i,r-Cr),e.lineTo(i-Cr,r),e.lineTo(n+Cr,r),e.lineTo(n,r-Cr),e.lineTo(n,s+Cr),e.closePath(),e}var Rx;function Bx(t,e,n,i=0,s=0,r=0,a=!1,o=1){Rx??=[D0(k0),D0((k0+sd)/2),D0(sd)];let[l,c,f]=Rx;t.save(),t.scale(e/Vs,n/Ha),t.lineJoin="round",t.strokeStyle="#111821cc",t.lineWidth=8,t.stroke(c);let h=.38+Math.max(-.25,Math.min(.25,i*.37-s*.22)),u=t.createLinearGradient(0,Ha,Vs,0);u.addColorStop(0,"#8094a6"),u.addColorStop(h,"#e8f3fa"),u.addColorStop(1,"#9fb2c4"),t.strokeStyle=u,t.lineWidth=1.7,t.stroke(l),t.lineWidth=1.1,t.stroke(f);let d=new Path2D;for(let p of[1,-1])for(let g of[1,-1]){let v=p<0?Vs:0,m=g<0?Ha:0;d.moveTo(v+p*31,m+g*12),d.lineTo(v+p*12,m+g*31),t.save(),t.translate(v,m),t.scale(p,g),t.beginPath(),t.moveTo(32,7),t.lineTo(27,7),t.lineTo(7,27),t.lineTo(7,32),t.lineTo(13,32),t.lineTo(32,13),t.closePath();let _=t.createLinearGradient(5,5,26,26);_.addColorStop(0,"#e8f3fa"),_.addColorStop(.48,"#8197a9"),_.addColorStop(1,"#414e5d"),t.fillStyle=_,t.fill(),t.strokeStyle="#263543",t.lineWidth=1,t.beginPath(),t.moveTo(23,15),t.lineTo(27,11),t.moveTo(28,14),t.lineTo(31,11),t.moveTo(15,23),t.lineTo(11,27),t.moveTo(14,28),t.lineTo(11,31),t.stroke(),t.fillStyle="#d5e6ef",t.beginPath(),t.arc(17,17,1.65,0,Math.PI*2),t.fill();let M=.48+.24*Math.sin(r*.72+p*1.5-g*2+i*p*2+s*g);t.globalAlpha*=M,t.strokeStyle=Wa,t.lineWidth=1.6,t.beginPath(),t.moveTo(6,32),t.lineTo(6,26),t.lineTo(26,6),t.lineTo(32,6),t.stroke(),t.restore()}if(a&&o>0){bi(t,Vs,Ha,o);let p=t.createLinearGradient(0,Ha,Vs,0);p.addColorStop(0,"#85e9ff18"),p.addColorStop(h*.7,"#a1aafd86"),p.addColorStop(h,"#cbfaffbd"),p.addColorStop((h+1)/2,"#93f9e07d"),p.addColorStop(1,"#d0b7ff2b"),t.strokeStyle=p,t.lineWidth=2.3,t.stroke(l),t.lineWidth=1.3,t.stroke(f),t.stroke(d)}t.restore()}var Rr=t=>Math.min(1,Math.max(0,t));function Nx(){let t=document.createElement("canvas");return t.width=160,t.height=224,t}function Ox(t,e,n){let i=Vx(t,e,n),s;do s=i.next();while(!s.done);return s.value}async function zx(t,e,n,i){let s=Vx(t,e,n);for(;i();){let r=s.next();if(r.done)return r.value;await new Promise(a=>setTimeout(a,16))}return s.return(),null}function*Vx(t,e,n){let i=t.width,s=t.height,r=t.getContext("2d",{willReadFrequently:!0});r.clearRect(0,0,i,s),r.drawImage(e,0,0,i,s),yield;let a=r.getImageData(0,0,i,s),o=a.data;yield;let l=i*s,c=new Float32Array(l),f=new Float32Array((i+1)*(s+1));for(let b=0;b<s;b++){let T=0;for(let y=0;y<i;y++){let S=b*i+y,P=S*4,k=o[P],F=o[P+1],I=o[P+2];c[S]=Rr((k-F-2)/16)*Rr((k-I+1)/16)*Rr((F-I+29)/26)*Rr((k-65)/70)*Rr((115-k+F)/45)*o[P+3]/255,T+=c[S],f[(b+1)*(i+1)+y+1]=f[b*(i+1)+y+1]+T}}yield;let h=.5,u=.245,d=.13,p=8,g=7,v=i+1;for(let b=15;b<s*.59;b+=2)for(let T=18;T<i-18;T+=2){let y=(b-g)*v,S=(b+g)*v,k=(f[S+T+p]-f[y+T+p]-f[S+T-p]+f[y+T-p])/(4*p*g)*(.44+.56*Math.exp(-((T/i-.5)**2/.1+(b/s-.23)**2/.065)));k>d&&(d=k,h=T/i,u=b/s)}yield;let m=new Float32Array(l),_=new Float32Array(l),M=new Float32Array(l),x=new Float32Array(l),E=new Float32Array(l);function w(b,T){return 1+31*(Math.max(Math.abs(o[b]-o[T]),Math.abs(o[b+1]-o[T+1]),Math.abs(o[b+2]-o[T+2]))/255)}for(let b=0;b<s;b++)for(let T=0;T<i;T++){let y=b*i+T,S=T/i-h,P=b/s-u,k=Math.hypot(S/.146,(P+.012)/.108);if(E[y]=Rr((1.37-k)*3.4),n)continue;let F=P<-.06?.15:.22+.07*Math.sin(Math.PI*Rr(P/.72)),I=Math.hypot(S/F,(P-.15)/.57);m[y]=k<.63||P>0&&P<.62&&Math.abs(S)<.046?0:1e4,_[y]=I>1.7||T<3||T>=i-3||b>=s-2?0:1e4,T&&(M[y]=w(y*4,(y-1)*4)),b&&(x[y]=w(y*4,(y-i)*4))}if(yield,!n)for(let b of[m,_])for(let T=0;T<3;T++){for(let y=0;y<l;y++)y%i&&(b[y]=Math.min(b[y],b[y-1]+M[y])),y>=i&&(b[y]=Math.min(b[y],b[y-i]+x[y]));for(let y=l-1;y>=0;y--)y%i<i-1&&(b[y]=Math.min(b[y],b[y+1]+M[y+1])),y<l-i&&(b[y]=Math.min(b[y],b[y+i]+x[y+i]));yield}for(let b=0;b<l;b++){let T=b*4;o[T]=n?o[T+3]:255*Rr(.5+(_[b]-m[b])/37),o[T+1]=255*Math.max(E[b],Rr(c[b]*1.65)),o[T+2]=0,o[T+3]=255}return r.putImageData(a,0,0),{x:h,y:u}}function rd(t,e,n,i,s){let r=new Path2D;return r.moveTo(t+s,e),r.lineTo(t+n-s,e),r.lineTo(t+n,e+s),r.lineTo(t+n,e+i-s),r.lineTo(t+n-s,e+i),r.lineTo(t+s,e+i),r.lineTo(t,e+i-s),r.lineTo(t,e+s),r.closePath(),r}var ad,Hc;function Gx(){Hc||(ad=rd(24,24,592,848,23),Hc=rd(0,0,640,896,11),Hc.addPath(ad))}function Hx(t,e,n,i,s=!1){Gx(),t.save();let r=54*Math.sin(i*.37)+e*102+n*63,a=t.createLinearGradient(0,r-60,570,870+r);for(let[o,l]of[[0,"#673792"],[.15,"#edc879"],[.26,"#705380"],[.45,"#442263"],[.58,"#ffdf91"],[.74,"#9862b7"],[.9,"#d5ae68"],[1,"#44234f"]])a.addColorStop(o,l);if(t.fillStyle=a,t.fill(Hc,"evenodd"),t.save(),t.clip(Hc,"evenodd"),s){let o=t.createLinearGradient(0,r-40,640,896+r);for(let[c,f]of[[0,"#46ecff52"],[.22,"#a473ff54"],[.46,"#ff6bc458"],[.7,"#ffe56d56"],[1,"#46ecff52"]])o.addColorStop(c,f);t.fillStyle=o,t.fillRect(0,0,640,896);let l=["#54f4ff4c","#ff77cf4c","#ffe9704c","#b788ff4c"];for(let c=0;c<32;c++){let f=c*137%640,h=c*211%896,u=36+c%4*16;t.fillStyle=l[c+Math.round(e*5)&3],t.beginPath(),t.moveTo(f,h-u),t.lineTo(f+u*.9,h),t.lineTo(f,h+u),t.lineTo(f-u*.9,h),t.closePath(),t.fill()}}t.strokeStyle=s?"#ffffff9e":"#ffdf9f77",t.lineWidth=1;for(let o=-896;o<640;o+=13)t.beginPath(),t.moveTo(o,0),t.lineTo(o+896,896),t.stroke();t.restore(),t.strokeStyle=s?"#a8f6ff":"#f8d484",t.lineWidth=2.2,t.stroke(ad),t.strokeStyle="#351b47",t.lineWidth=2.6,t.stroke(rd(19,19,602,858,25)),t.strokeStyle=s?"#ff9de0":"#ffdf9c",t.lineWidth=1.3,t.stroke(rd(4,4,632,888,16)),t.restore()}function Wx(t,e,n){let l=t.createLinearGradient(510,27,618,63),c=.5+.2*Math.sin(e*.55+n*4);l.addColorStop(0,"#9366b4"),l.addColorStop(c,"#ffdf92"),l.addColorStop(1,"#bf8f58"),t.save(),t.fillStyle=l,t.beginPath(),t.moveTo(537,27),t.lineTo(612,27),t.lineTo(599,73),t.lineTo(524,73),t.closePath(),t.fill(),t.fillStyle=l,t.fillRect(34,724,182,1.5),t.restore()}function qx(t,e,n,i,s,r=!1){if(Gx(),t.save(),t.clip(ad),s){let o=new Path2D;o.rect(0,0,640,896),o.moveTo(s.x*640+99,s.y*896),o.ellipse(s.x*640,s.y*896,99,112,0,0,2*Math.PI),t.clip(o,"evenodd")}t.globalCompositeOperation="screen";for(let o=0;o<3;o++){let l=90+o*207+32*Math.sin(e*.38+o)+n*16,c=t.createLinearGradient(l,0,l+114,65);if(r){let f=o===0?"#4beeff1e":o===1?"#ff70cc1e":"#ffe6681e";c.addColorStop(0,"#ffffff00"),c.addColorStop(.49,f),c.addColorStop(1,"#ffffff00")}else c.addColorStop(0,"#ffe08a00"),c.addColorStop(.49,o===1?"#bf86ff26":"#ffe08a2c"),c.addColorStop(1,"#ffe08a00");t.fillStyle=c,t.beginPath(),t.moveTo(l,0),t.lineTo(l+104,0),t.lineTo(l-125,685),t.lineTo(l-325,685),t.fill()}let a=r?["#5ef5ff6e","#ff7bd06e","#ffe8706e","#b788ff58"]:["#ffe39dad","#b967ff48"];for(let o=0;o<22;o++){let l=(o*97+55*Math.sin(o))%600+12+n*(o%3?18:38),c=856-(o*193+e*(8+o%9)+i*18)%844;t.fillStyle=r?a[o%a.length]:o%3?a[0]:a[1],t.beginPath(),t.ellipse(l,c,o%3?2.8:6,o%3?1.3:6,e*.35+o,0,2*Math.PI),t.fill()}t.restore()}var cl=Math.PI*2,fl=640,ia=896,Pr=.71/fl,Ir=-.71/ia;function O0(t,e,n){return-.76*t+.43*e+.085*Math.sin(n*.57)}function z0(t,e,n,i,s,r=-.037,a=.95,o=s*.24){let l=O0(e,n,i)+r,c=Pr*Pr+Ir*Ir,f=(l-s)/c,h=(l+s)/c,u=t.createLinearGradient(f*Pr,f*Ir,h*Pr,h*Ir);for(let d=0;d<=16;d++){let p=d/16,g=Math.abs(2*p-1)*s,v=Math.min(1,Math.max(0,(g-o)/(s-o)));u.addColorStop(p,Ii(p*.66-e*1.21+n*.78+.12*Math.sin(i*.57)+r,a*(1-v*v*(3-2*v))))}return u}function Xx(t,e,n,i,s,r=-.037,a=.45,o=s*.24){let l=O0(e,n,i)+r,c=Pr*Pr+Ir*Ir,f=(l-s)/c,h=(l+s)/c,u=t.createLinearGradient(f*Pr,f*Ir,h*Pr,h*Ir);for(let d=0;d<=16;d++){let p=d/16,g=Math.abs(2*p-1)*s,v=Math.min(1,Math.max(0,(g-o)/(s-o))),m=d%2===0?[182,200,226]:[224,228,236];u.addColorStop(p,`rgba(${m.join(",")},${a*(1-v*v*(3-2*v))})`)}return u}var Wc;function $x(t,e="rgba(72,75,89,.045)"){if(!Wc){Wc=new Path2D;for(let n=-ia;n<fl;n+=3.6)Wc.moveTo(n,0),Wc.lineTo(n+ia,ia)}t.strokeStyle=e,t.lineWidth=.65,t.stroke(Wc)}function li(t,e){let n=Math.sin(t*12.9898+e*78.233)*43758.5453;return n-Math.floor(n)}var Yx=[];for(let[t,e,n]of[[14,20,3],[24,33,17]])for(let i=0;i<e;i++)for(let s=-1;s<t;s++)li(s+n,i+2)<.48||Yx.push({x:(s+i%2*.43+.19)*fl/t,y:(i+.16)*ia/e,w:(.28+.22*li(s+n,i+21))*fl/t,h:(.28+.21*li(s,i+n))*ia/e,phase:li(s+n,i),threshold:.61+.2*li(i+n,s),strength:t===14?.45:.32});var Kx=[];for(let t=0;t<13;t++)for(let e=0;e<9;e++)li(e+5,t)<.42||Kx.push({x:(e+.18+.59*li(e,t+2))*fl/9,y:(t+.22+.55*li(e,t+3))*ia/13,nx:(li(e+3,t)-.5)*1.1,ny:(li(e+9,t)-.5)*1.1,size:4.5+5*li(e+1,t+1)});var od=["#5ff5ff","#ff77cf","#ffe873","#c18bff"];function Zx(t,e,n,i,s,r=!1){for(let[a,o]of Kx.entries()){let l=o.nx+e*.57+.09-.06*Math.sin(i*.53),c=o.ny-n*.57-.15,f=(.29+.71*Math.exp(-11*(l*l+c*c)))*s*(.57+.43*Math.sin(i*.94+o.nx*16));if(f<.14)continue;let h=o.size*Math.sqrt(f)*(r?1.18:1);t.save(),r?(t.globalAlpha*=Math.min(1,f),t.fillStyle=od[a%od.length]):t.fillStyle="rgba(255,250,255,"+Math.min(1,f)+")",t.beginPath(),t.moveTo(o.x,o.y-h),t.quadraticCurveTo(o.x,o.y,o.x+h*.76,o.y),t.quadraticCurveTo(o.x,o.y,o.x,o.y+h),t.quadraticCurveTo(o.x,o.y,o.x-h*.76,o.y),t.quadraticCurveTo(o.x,o.y,o.x,o.y-h),t.fill(),t.restore()}}function jx(t,e,n,i){let s=-1.18*e-.84*n+.1*Math.sin(i*.5);for(let r of Yx){let a=.5+.5*Math.cos(cl*(r.phase-s)),o=r.threshold-.1;if(a<=o)continue;let l=Math.abs(Pr*r.x+Ir*r.y-O0(e,n,i)),c=l>=.52?.35:.35+.65*(1-l/.52),f=Math.min(1,(a-o)/(.9-o))*r.strength*c*.7,h=r.phase>.5;t.fillStyle=h?`rgba(224,228,236,${f})`:`rgba(174,194,224,${f})`,t.fillRect(r.x,r.y,r.w,r.h)}}function Jx(t,e,n,i=!1){for(let s=0;s<225;s++){let r=li(s,71),a=li(s,12)*fl+3*Math.sin(e*.37+r*cl)+n*9,o=ia*(1-(li(s,61)+e*(.002+.004*r))%1),l=.2+.48*(.5+.5*Math.cos(e*.87+r*cl))**2;t.fillStyle=i?od[s%od.length]+Math.round(Math.min(1,l*1.35)*255).toString(16).padStart(2,"0"):"rgba(223,235,249,"+l+")",t.beginPath(),t.arc(a,o,(i?.9:.7)+1.1*r,0,cl),t.fill()}}var Qx=[];for(let t=0;t<58;t++)for(let e=0;e<42;e++){if(li(e+7,t)<.78)continue;let n=li(e,t+33);Qx.push({x:(e+.23+.54*li(e+51,t))/42,y:(t+.23+.54*li(e,t+82))/58,pick:n,color:["#88edff","#ff95ce","#ffdc96","#f5faff"][Math.floor(n*4)]})}function V0(t,e,n,i,s,r,a){for(let o of Qx){let l=Math.hypot((o.x-i.x)/i.rx,(o.y-i.y)/i.ry),c=.15+.85*Math.min(1,Math.max(0,(l-.62)/.52)),f=.5+.5*Math.cos(o.pick*cl-s*14+r*10+a*2.2);t.globalAlpha=c*(.14+.86*f**3);let h=e*(.074+.052*o.pick)/42;t.fillStyle=o.color,t.beginPath(),t.arc(o.x*e,o.y*n,h,0,cl),t.fill()}}var qc=.11520000000000001,Lr=.085,qa=1/1.18;var ld=t=>Math.min(1,Math.max(0,t)),ey=(t,e,n)=>.213*t+.715*e+.072*n;function G0(t){let e=document.createElement("canvas"),n=160,i=224;e.width=n,e.height=i;let s=e.getContext("2d",{willReadFrequently:!0});s.drawImage(t,0,0,n,i);let r=s.getImageData(0,0,n,i).data,a=new Uint8Array(n*i),o=new Int32Array(n*i),l=null;for(let c of[184,102]){for(let f=0;f<a.length;f++){let h=f*4,u=r[h],d=r[h+1],p=r[h+2],g=u-d,v=d-p;a[f]=r[h+3]>180&&u>c&&g>9&&g<90&&u-p>16&&v<.7*g+1&&v>-5}for(let f=0;f<a.length;f++){if(!a[f])continue;let h=n,u=0,d=i,p=0,g=1,v=0,m=0;o[0]=f,a[f]=0;let _=T=>{a[T]&&(a[T]=0,o[g++]=T)};for(let T=0;T<g;T++){let y=o[T],S=y%n,P=Math.floor(y/n);v+=S,m+=P,h=Math.min(h,S),u=Math.max(u,S),d=Math.min(d,P),p=Math.max(p,P),S>0&&_(y-1),S+1<n&&_(y+1),P>0&&_(y-n),P+1<i&&_(y+n)}let M=v/g/n,x=m/g/i;if(g<60||M<.15||M>.85||x<.1||x>.57||p-d>i*.4)continue;let E=Math.sqrt(g)*Math.exp(-((M-.48)**2/.13+(x-.32)**2/.12));if(l&&E<=l.score)continue;let w=Math.max(.057,Math.min(.205,(u-h+10)/(2*n))),b=Math.max(.044,Math.min(.12,(p-d+10)/(2*i)));l={x:(h+u)*.5/n,y:(d+.4*(p-d))/i,rx:w,ry:b,score:E}}if(l)break}return l||{x:.5,y:.31,rx:.082,ry:.057}}function ty(t,e){let n=t.width,i=t.height,s=t.getContext("2d",{willReadFrequently:!0});s.clearRect(0,0,n,i),s.drawImage(e,0,0,n,i);let r=s.getImageData(0,0,n,i),a=r.data,o=G0(e),l=document.createElement("canvas");l.width=Math.min(32,n),l.height=Math.round(l.width*i/n),l.getContext("2d").drawImage(t,0,0,l.width,l.height),s.clearRect(0,0,n,i),s.drawImage(l,0,0,n,i);let c=s.getImageData(0,0,n,i).data,f=new Float32Array(n*i);for(let u=0;u<i;u++)for(let d=0;d<n;d++){let p=u*n+d,g=4*p,v=d/n,m=u/i,_=ey(c[g],c[g+1],c[g+2])/255;f[p]=1.3*Math.sin(5.7*v+1.35*Math.sin(4.6*m))+.97*Math.cos(5.2*m-2*v)+.49*_}let h=.064;for(let u=0;u<i;u++)for(let d=0;d<n;d++){let p=u*n+d,g=p*4,v=a[g+3];if(v===0)continue;let m=a[g],_=a[g+1],M=a[g+2],x=ey(m,_,M),E=d/n,w=u/i,b=f[p],T=b-Math.floor(b)-.5,y=Math.round(T/h+1.5);if(a[g+3]=0,y<0||y>3)continue;let S=f[u*n+Math.min(n-1,d+1)]-f[u*n+Math.max(0,d-1)],P=f[Math.min(i-1,u+1)*n+d]-f[Math.max(0,u-1)*n+d],k=Math.max(.0034,.5*Math.hypot(S,P*i/n)),F=(T-(y-1.5)*h)/k,I=n/640,U=ld(1.08-Math.abs(F-.52*I)/(1.05*I+.42)),Y=ld(1.04-Math.abs(F+.89*I)/(.87*I+.42)),ce=Math.max(U,Y);if(!ce)continue;let G=ld((.4+.48*Math.sin(12.1*E-8.4*w+.8*Math.sin(6.2*w)+Math.floor(b)*1.27)-.08*Math.abs(y-1.5))*2.1),de=Math.hypot((E-o.x)/o.rx,(w-o.y)/o.ry),Me=G*(.15+.85*ld((de-.62)/.52));if(Me<.018)continue;let ae=(U*(15+.17*Math.min(x,255-x))-Y*(13+.2*x))/ce,Ve=.5+.5*Math.sin(5.4*E+3.5*w+.48*y),Ue=-40+80*Ve,ne=48-18*Ve,Se=-(.213*Ue+.072*ne)/.715,ke=.38+.53*U/ce;a[g]=m+ae+ke*Ue,a[g+1]=_+ae+ke*Se,a[g+2]=M+ae+ke*ne,a[g+3]=v*Me*ce}return s.putImageData(r,0,0),o}var ki=640,Fi=896;function iy(t,e,n,i,s,r){let a=1/qa;if(t.save(),t.translate(ki*((1-a)/2-e*Lr*a),Fi*((1-a)/2-n*Lr*a)),t.scale(a,a),!s&&r){t.save(),t.beginPath(),t.ellipse(r.x*ki,(r.y+.18)*Fi,ki*.24,Fi*.46,0,0,Math.PI*2),t.clip(),V0(t,ki,Fi,r,e,n,i),t.restore();let l=new Path2D;l.rect(0,0,ki,Fi),l.moveTo((r.x+r.rx)*ki,r.y*Fi),l.ellipse(r.x*ki,r.y*Fi,r.rx*ki,r.ry*Fi,0,0,Math.PI*2),t.clip(l,"evenodd")}t.globalCompositeOperation="screen";let o=t.createLinearGradient(0,0,ki,Fi*.73);o.addColorStop(0,"rgba(176,196,226,.12)"),o.addColorStop(.5,"rgba(222,226,236,.16)"),o.addColorStop(1,"rgba(172,190,220,.12)"),t.fillStyle=o,t.fillRect(0,0,ki,Fi),jx(t,e,n,i),t.globalAlpha*=.19,$x(t,Xx(t,e,n,i,.26)),t.restore()}function sy(t,e,n){let i=ty(e,t);if(!n)return{face:i};let s=document.createElement("canvas");s.width=e.width,s.height=e.height,s.getContext("2d").drawImage(t,0,0,e.width,e.height);let r=document.createElement("canvas");r.width=e.width,r.height=e.height;let a=document.createElement("canvas");a.width=160,a.height=224;let o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,160,224);let l=o.getImageData(0,0,160,224),c=l.data,f=new Uint8ClampedArray(35840);for(let u=0;u<f.length;u++)f[u]=c[u*4+3];let h=(u,d)=>f[Math.min(223,Math.max(0,d))*160+Math.min(159,Math.max(0,u))];for(let u=0;u<224;u++)for(let d=0;d<160;d++){let p=(u*160+d)*4,g=h(d,u),v=Math.max(h(d-6,u-6),h(d+6,u-6),h(d-6,u+6),h(d+6,u+6)),m=Math.min(h(d-3,u),h(d+3,u),h(d,u-3),h(d,u+3)),_=Math.hypot((d/160-i.x)/i.rx,(u/224-i.y)/i.ry),M=.15+.85*Math.min(1,Math.max(0,(_-.62)/.52));c[p+3]=Math.max(v*(1-g/255),Math.max(0,g-m))*M}return o.putImageData(l,0,0),{face:i,mask:e,silhouette:s,reflection:r,starMask:a,ctx:r.getContext("2d")}}function ny(t,e,n,i,s){let{silhouette:r,reflection:a,ctx:o}=e,l=r.width,c=r.height;o.globalCompositeOperation="copy",o.drawImage(r,n*.35,i*.35),o.globalCompositeOperation="destination-out",o.drawImage(r,-n*.65,-i*.65),o.globalCompositeOperation="source-in",o.fillStyle=s,o.fillRect(0,0,l,c),t.drawImage(a,0,0,ki,Fi)}function ry(t,e,n,i,s,r=!1){let{mask:a,reflection:o,ctx:l}=e,c=a.width,f=a.height,h=.84+.64*n+.34*i+.23*Math.sin(s*.45),u=1.1/c,d=.62/f,p=u*u+d*d,g=(h-.49)/p,v=(h+.49)/p,m=l.createLinearGradient(g*u,g*d,v*u,v*d);m.addColorStop(0,"rgba(0,0,0,.15)"),m.addColorStop(.36/.98,"#000"),m.addColorStop(.62/.98,"#000"),m.addColorStop(1,"rgba(0,0,0,.15)"),l.globalCompositeOperation="copy",l.drawImage(a,0,0),l.globalCompositeOperation="destination-in",l.fillStyle=m,l.fillRect(0,0,c,f),t.save(),t.globalAlpha*=.36,t.drawImage(o,0,0,ki,Fi),t.restore();let _=-1.97-s*.33+n*2.6+i*1.7,M=Math.max(1,c*.0033),x=Math.cos(_)*M,E=Math.sin(_)*M;ny(t,e,x,E,r?"#5df5ff9e":"#e5edf67a"),ny(t,e,-x,-E,r?"#ff79d380":"#eadcdb4f"),l.clearRect(0,0,c,f),l.save(),l.globalCompositeOperation="source-over",V0(l,c,f,e.face,n,i,s),l.restore(),l.globalCompositeOperation="destination-in",l.drawImage(e.silhouette,0,0),t.drawImage(o,0,0,ki,Fi),l.clearRect(0,0,c,f),l.save(),l.globalCompositeOperation="source-over",l.scale(c/ki,f/Fi),Jx(l,s,n,r),Zx(l,n,i,s,r?1.5:1.05,r),l.restore(),l.globalCompositeOperation="destination-in",l.drawImage(e.starMask,0,0,c,f),t.drawImage(o,0,0,ki,Fi)}var sr=640,rr=896,ay="M51 71H147Q153 71 158 67L182 48Q186 45 192 45H509L528 61H585Q608 61 608 84V780Q608 795 596 804L568 825H488L468 846H66Q32 846 32 811V104Q32 89 42 79Z",sa,Xc;function H0(t,e,n,i,s,r){let a=t.createLinearGradient(e,n,i,s);for(let[o,l]of r)a.addColorStop(o,l);return a}function cd(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.stroke(e)}function W0(){if(sa)return sa;sa=document.createElement("canvas"),sa.width=sr*2,sa.height=rr*2;let t=sa.getContext("2d");t.scale(2,2);let e=new Path2D(ay);Xc=new Path2D(e),Xc.rect(0,0,sr,rr),t.save(),t.clip(Xc,"evenodd"),t.fillStyle=H0(t,0,0,sr*.94,rr*.67,[[0,"#d2e8ed"],[.21,"#f2f6f6"],[.44,"#d7e2ed"],[.64,"#edf3f6"],[.81,"#ccdee4"],[1,"#f0f5f4"]]),t.fillRect(0,0,sr,rr),t.fillStyle=H0(t,0,0,sr,rr,[[0,"#ffffffd9"],[.5,"#9db7c461"],[1,"#e6f6f9aa"]]),t.fill(new Path2D("M0 0H198L174 10H37L9 36V323L0 339Z M640 896H440L461 886H600L630 859V609L640 588Z"));let n=H0(t,0,0,sr,rr*.74,[[0,"#8299a7"],[.28,"#b7cbd2"],[.48,"#f5faf9"],[.69,"#91a6b8"],[1,"#b6cbd1"]]);return cd(t,e,n,9),cd(t,e,"#f4fafb",4),cd(t,e,"#5b7384",1.6),t.restore(),sa}function oy(t,e,n,i,s=!1){W0(),t.save(),t.clip(Xc,"evenodd"),t.drawImage(sa,0,0,sr,rr);let r=i*jr;for(let[a,o]of d0.entries()){let l=a===0?.95:.79+.16*Math.abs(e);t.fillStyle=z0(t,e,n,r,o.outer,o.center,l,o.inner),t.fillRect(0,0,sr,rr)}s&&(t.globalCompositeOperation="screen",t.globalAlpha*=.36,t.fillStyle=z0(t,e,n,r*1.25,.42,.05,.85,.1),t.fillRect(0,0,sr,rr)),t.restore(),t.save(),t.clip(Xc,"evenodd"),cd(t,new Path2D(ay),s?"#bdf7ffd4":"#f4f6ffb0",s?3.5:3),t.strokeStyle=s?"#ff9ee0cc":"#fff9",t.lineWidth=s?2.4:1.8,t.strokeRect(.9,.9,sr-1.8,rr-1.8),t.restore()}function fd(t,e){let n=Math.floor(t),i=Math.floor(n/e),s=(n+1)%e===0?t-n:0;return{current:i||e===1?String(i%10):"",next:String((i+1)%10),offset:s}}var ci="#120e20",Xa="#251e3d",$a="#f2f0f7",rn="#d6d2e6",ln="#ffc800",hl="#fff000",Lt="#6d38ff",Xn="#e62e8a",k4=["#f5b800","#e6324b","#2b66ff",Xn],hd=[rn,"#c8baf1","#8a5cff","#d0a6ff",ln],JP={hit:"#ffb800",dodge:Lt,skill:Xn,critical:ln,burn:k4[1]};var e8=Math.PI/180,t8=180/Math.PI;function q0(t,e,n){return Math.max(e,Math.min(n,t))}function ly(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}var Si=.894,fi=2.18,is=3.31,ud=(Si-.5)*is,$c=34,$0=.5;function X0(t){let e=0,n=1;for(let s=0;s<16;s++){let r=(e+n)/2;1.5*(1-r)**2*r+2.7*(1-r)*r*r+r**3<t?e=r:n=r}let i=(e+n)/2;return t<=0?0:t>=1?1:1.2*(1-i)*i*i+i**3}function Yc(t=0,e=!1){let n=q0(t,0,1),i=X0((n-.35)/.65),s=X0(n/.35);return{y:e?0:n<.35?-.02*s:-.02+.295*i,scale:e?1:n<.35?1+.04*s:1.04-.22*i,opacity:1-X0(n),strip:e?0:Math.min(1,(n*$0/.43)**1.4),pileOpacity:1-Math.min(1,n*2)}}function dd(t,e,n,i,s=1){let r=Math.hypot(e[0]-t[0],e[1]-t[1]),a=(e[0]-t[0])/r,o=(e[1]-t[1])/r,l=(n[0]-t[0])*o-(n[1]-t[1])*a,c=(i[1]-t[1])*a-(i[0]-t[0])*o;return{left:t,width:r,height:l,bodyDepth:c,ux:a,uy:o,depthRatio:s}}function pd(t,e,n){if(!t?.width)return!1;let{left:i,width:s,bodyDepth:r,ux:a,uy:o}=t,l=e-i[0],c=n-i[1],f=l*a+c*o,h=c*a-l*o;return f>=0&&f<=s&&h>0&&h<=r}function md(t,e,n,i=e,s=n){if(!t?.width)return null;let{left:r,width:a,height:o,ux:l,uy:c}=t,f=i-r[0],h=s-r[1],u=e-i,d=n-s,p=5,g=0,v=1;for(let[_,M,x,E]of[[f*l+h*c,u*l+d*c,-p,a+p],[f*c-h*l,u*c-d*l,-p,o+p]]){if(!M){if(_<x||_>E)return null;continue}let w=(x-_)/M,b=(E-_)/M;if(g=Math.max(g,Math.min(w,b)),v=Math.min(v,Math.max(w,b)),g>v)return null}let m=(f+u*g)*l+(h+d*g)*c;return{width:a,ux:l,uy:c,left:r,along:m,seal:t}}function Y0(t,e,n,i,s){let{left:r,width:a,ux:o,uy:l,along:c}=e,f=n-r[0]-c*o,h=i-r[1]-c*l,u=f*o+h*l,d=t.direction||(Math.abs(u)>=5&&Math.abs(u)>=Math.abs(h*o-f*l)*.6?Math.sign(u):0);if(!d)return t;let p=q0((n-s.left[0])/(s.width*s.ux),0,1),g=p/(p+(1-p)*s.depthRatio);return{progress:d>0?g:1-g,direction:d,strength:ly(d*u,2,a*.15),exit:0}}function gd(t,{progress:e,direction:n,strength:i}){let s=e-(n>0?t:1-t);if(s<=0||!i)return{offset:0,rise:0,depth:0,sin:0,cos:1};let r=.2/i,a=Math.min(s/r,3),o=Math.sin(a),l=Math.cos(a),c=s-a*r;return{offset:n*(s-r*o-c*l),rise:r*(1-l)+c*o,depth:s*i*.13,sin:n*o,cos:l}}var F4=["N","R","SR","SSR","UR"],U4=["#cbd1dc",T0,Wa,"#cf9bff","#e1fa51"];var B4=["#caff18","#ff6f8c","#35efff","#c39aff"],$e=640,gt=896,Ya={x:38,y:27,width:158,height:41},dy=[Ya.x/$e,1-(Ya.y+Ya.height)/gt,Ya.width/$e,Ya.height/gt],pi="#0a0c10",ng="#191d24",K0="#cfd6e2",rs="#f4f6fa",Z0="#ccff00",N4="#00f0ff",py='"Deck Display","Bahnschrift","Arial","Microsoft YaHei","PingFang SC",system-ui,sans-serif',ig='"Cascadia Mono","Consolas","SFMono-Regular",monospace';function yd(t){let e=String(t.name||"\u95EA\u5361"),n=t.formPrefix||e.match(/^([^·]+型)·/)?.[1]||"",i=n&&e.startsWith(n)?e.slice(n.length).replace(/^·/,""):"";return{prefix:n,name:t.characterName||i||e}}function cn(t){return Math.max(0,F4.indexOf(t?.rarity))}function ms(t){let e=2166136261;for(let n of String(t))e=Math.imul(e^n.charCodeAt(0),16777619);return e>>>0}function Gs(t=871){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function $n(t,e){let n=document.createElement("canvas");return n.width=t,n.height=e,n}function sg(t,e=!1){return t?.startsWith("/")||/^\.\/assets\/series-[1-4]\.webp$/.test(t)?"/api/games/holo-card-arena/ext/thumbnail-art?source="+encodeURIComponent(t)+(e?"&display=hd":""):""}function ra(t,e,n){return t.get(e.compactArtwork?sg(n,e.compactArtwork==="display")||(/^\.\/assets\/street\//.test(n)?n:""):n)}function Tn(t,e,n,i,s,r){t.fillStyle=e,t.fillRect(n,i,s,r)}function mi(t,e,n){t.fillStyle=n,t.beginPath(),t.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)t.lineTo(e[i],e[i+1]);t.closePath(),t.fill()}function ps(t,e,n,i,s,r,a=12){mi(t,[e+a,n,e+i,n,e+i-a,n+s,e,n+s],r)}function dl(t,e,n=700,i=py){t.font=n+" "+e+"px "+i}function Ln(t,e,n,i,s,r=rs,a={}){dl(t,s,a.weight??800,a.mono?ig:py),t.fillStyle=r,t.textAlign=a.align??"left",t.textBaseline="alphabetic",a.width?t.fillText(String(e??""),n,i,a.width):t.fillText(String(e??""),n,i)}function fy(t,e,n){let i=[],s="";for(let r of String(e??""))(r===`
`||s&&t.measureText(s+r).width>n&&!/[，。！？、；：”’）]/u.test(r))&&(i.push(s),s="",r===`
`)||(s+=r);return s&&i.push(s),i}function my(t,e,n,i,s,r){let a,o;do{if(dl(t,s,r),a=fy(t,e,n),o=s*1.27,a.length*o<=i||s<=12)break;s--}while(s>0);if(a.length===2&&!String(e).includes(`
`)&&t.measureText(a[1]).width<n*.32){let l=t.measureText(String(e)).width,c=fy(t,e,Math.min(n,l*.59));c.length===2&&(a=c)}return{lines:a,step:Math.min(o,i/Math.max(1,a.length))}}function gy(t,{lines:e,step:n},i,s,r,a){t.fillStyle=a,t.textAlign="left",t.textBaseline="top",e.forEach((o,l)=>t.fillText(o,i,s+l*n,r)),t.textBaseline="alphabetic"}function vy(t,e,n,i,s,r,a,o,l=500){gy(t,my(t,e,s,r,a,l),n,i,s,o)}function Kc(t,e,n,i,s,r,a){let o=Gs(r),l=[],c=0;for(let f=0;f<32;f++){let h=1+Math.floor(o()*4),u=1+Math.floor(o()*2);l.push([c,h]),c+=h+u}t.fillStyle=a;for(let[f,h]of l)t.fillRect(e+f*i/c,n,h*i/c,s)}function O4(t,e,n,i,s,r,a=17){t.save(),t.beginPath(),t.rect(e,n,i,s),t.clip();for(let o=-s;o<i+s;o+=a)ps(t,e+o,n,a*.52+s*.36,s,r,s*.36);t.restore()}function xy(t,e,n,i,s,r,a=13){t.fillStyle=r;for(let o=0;o*a<s;o++)for(let l=0;l*a<i;l++){let c=l*a+o%2*a*.5,f=.8+2.3*(1-c/i);t.beginPath(),t.arc(e+c,n+o*a,Math.max(.6,f),0,Math.PI*2),t.fill()}}function j0(t,e,n,i,s){let r=t.createLinearGradient(e,n,e+i,n+s);for(let[a,o]of[[0,"#666e7a"],[.21,"#f0f4fb"],[.34,"#a3acb9"],[.48,"#737b87"],[.51,"#d9dfe7"],[.73,"#f4f6fa"],[1,"#79828f"]])r.addColorStop(a,o);return r}function z4(t,e,n){Tn(t,ng,0,0,$e,gt),mi(t,[0,40,368,0,150,678,0,724],"#292f38"),mi(t,[640,190,640,850,251,896],"#101317");let i=Gs(e);for(let s=0;s<64;s++){let r=i()*$e;Tn(t,"rgba(226,233,246,.055)",r,0,.7,gt)}xy(t,13,89,208,459,"#e1e8f51a",16),ps(t,35,462,111,9,n,4)}function yy(t,e,n,i,s,r=!0){t.save(),t.translate(e,n),t.scale(i,i);let a=[0,62,51,0,226,0,175,62,113,62,148,20,118,20,84,62],o=[41,152,92,89,151,89,117,132,147,132,181,89,267,89,215,152];r&&(t.translate(5,7),mi(t,a,pi),mi(t,o,pi),t.translate(-5,-7)),mi(t,a,s),mi(t,o,s),mi(t,[23,89,40,69,236,69,219,89],Z0),t.restore()}function J0(t,e,n,i,s,r,a=.24){if(!e?.width||!e.height)return;let o=Math.max(s/e.width,r/e.height),l=s/o,c=r/o;t.drawImage(e,(e.width-l)*.5,(e.height-c)*a,l,c,n,i,s,r)}function V4(t,e,n,i,s,r){let a=Math.min(s/e.width,r/e.height),o=e.width*a,l=e.height*a;t.drawImage(e,n+(s-o)/2,i+(r-l)/2,o,l)}function My(t,e,n,i,s,r,a,o,l="left"){if(n==null||Number.isInteger(n)){Ln(t,e,i,s,r,a,{mono:!0,width:o,align:l});return}let c=String(Math.ceil(n)).length;dl(t,r,800,ig);let f=Math.min(t.measureText("0").width,o/c),h=l==="right"?i-c*f:i;t.save(),t.beginPath(),t.rect(h,s-r*.82,c*f,r),t.clip(),t.fillStyle=a,t.textAlign="center",t.textBaseline="alphabetic";for(let u=0;u<c;u++){let{current:d,next:p,offset:g}=fd(n,10**(c-u-1)),v=h+(u+.5)*f,m=s-g*r;t.fillText(d,v,m,f),g&&t.fillText(p,v,m+r,f)}t.restore()}function xd(t,e,n,i,s,r=!1,a){let o=String(a==null?n??0:Math.ceil(a));dl(t,48,800,ig);let l=Math.min(132,t.measureText(o).width),c=49,f=11,h=i-(c+f+l)/2;ps(t,h,s-28,c,29,ng,5),Ln(t,e,h+c/2,s-7,16,rs,{mono:!0,align:"center"}),My(t,n??0,a,h+c+f,s+2,48,r?rg(t,h,s):rs,l)}function hy(t,e,n,i){i===0?(Tn(t,"#5c636d",0,797,$e,99),Tn(t,"#0b0b0c",0,800,$e,85),Tn(t,"#929ba7",319,812,2,56),Tn(t,"#171a1f",309,823,22,33)):Tn(t,"#080c12",302,823,36,32),Kc(t,303,831,34,15,878,"#747b87"),n||(xd(t,"ATK",e.atk,161,853),xd(t,"HP",e.hp,479,853)),i===0&&Tn(t,pi,0,885,$e,11)}function rg(t,e,n){let i=t.createLinearGradient(e,n-28,e+92,n+6);for(let[s,r]of[[0,"#88f5ff"],[.24,"#ffffff"],[.48,"#ffe88f"],[.72,"#ebb0ff"],[.88,"#ff93cf"],[1,"#ffe6be"]])i.addColorStop(s,r);return i}function Md(t,e,n,i=!1){let s=Math.min(5,Math.max(0,Number(e.breaks)||0)),r=n<2?617:$e-(n===4?45:31),a=n<2?85:86,o=n<2?31:16,l=n<2?8:5.8,c=n<2?7:5.8;t.save();for(let f=0;f<5;f++){let h=r-(4-f)*o;t.beginPath(),t.moveTo(h,a-c),t.lineTo(h+l,a),t.lineTo(h,a+c),t.lineTo(h-l,a),t.closePath(),f<s?(t.fillStyle=i?rg(t,h-28,a):n>=3?"#ffe1a8":"#e2edf9",s===5&&(t.shadowColor=i?"#daa6ff":n>=3?"#ffe1a8":"#b8d4ef",t.shadowBlur=Math.max(2,3*Math.abs(t.getTransform().a))),t.fill(),t.strokeStyle=i?"#fcf5ff":"#ffffffaa",t.lineWidth=.8):(t.strokeStyle="#abbacd99",t.lineWidth=1.45),t.stroke()}t.restore()}function _y(t,e,n,i){let s=n<2,r=n===4?45:32,a=s?123:r,o=s?666:798,l=s?53:44,c=s?479:$e-r*2-180;dl(t,l,900);let f=t.measureText(e).width,u=s&&(f>580||i&&e.includes(`
`))?my(t,e,c,65,40,850):null,d=u?Math.max(...u.lines.map(p=>t.measureText(p).width)):f;return{x:a,y:o,size:l,width:c,wrapped:u,inkWidth:Math.min(d,c)}}function _d(t,e,n,i,s=rs,r=_y(t,e,n,i)){let{x:a,y:o,size:l,width:c,wrapped:f}=r;return f?gy(t,f,a,613,c,s):Ln(t,e,a,o,l,s,{weight:900,width:c}),r}function ag(t,e,n,i,s){if(n===0||!e.isFoil||s<.96)return;let r=ku(i,ms(e.id));if(r<0)return;let a=yd(e).name,o=_y(t,a,n,!0);if(!o.inkWidth)return;let l=o.x+(1.84*r-.42)*o.inkWidth,c=o.inkWidth*.34,f=n<2?641:771.5,h=t.createLinearGradient(l-c,f-c*.24,l+c,f+c*.24);for(let[u,d]of[[0,"#66efff00"],[.22,"#66efff"],[.38,"#fff5c4"],[.52,"#c280ff"],[.76,"#ff87c7"],[1,"#ff87c700"]])h.addColorStop(u,d);_d(t,a,n,!0,h,o)}function Q0(t,e,n){return(i,s,r,a,o=1)=>{i.drawImage(t,0,0,$e,gt),ag(i,e,n,a,o)}}function eg(t,e,n,i,s=!1,r){My(t,e??0,r,n,i+2,29,s?rg(t,n-76,i):rs,100,"right")}function G4(t,e,n,i,s,r){let[a,o]=s,l=i>=.48;if(i>=.96&&e.breaks>=5&&Md(t,e,n,!0),n<2)xd(t,"ATK",a,161,853,l,r?.atk),xd(t,"HP",o,479,853,l,r?.hp);else{let c=$e-(n===4?45:32);eg(t,a,c,803,l,r?.atk),eg(t,o,c,840,l,r?.hp)}}function bd(t,e,n,i,s){let r=s?.level??e.breaks,a=s?[s.atk,s.hp]:[Ba(e,"atk",i),Ba(e,"hp",i)],o={...e,breaks:r};G4(t,o,n,e.isFoil?i:0,a,s?.statRoll),e.revealInk&&!(e.isFoil&&i>=.96&&r===5)&&Md(t,o,n)}function by(t,e,n,i,s,r=null,a=0,o=0){if(!(i<=0)){if(t.save(),bi(t,$e,gt,i),n===1){Mx(t,r,e.artStatus==="pending",a,o,s);let l=t.createLinearGradient(0,0,$e,gt*.76);l.addColorStop(0,"#5ef4ff44"),l.addColorStop(.32+.19*Math.sin(s*.63),"#ff78d248"),l.addColorStop(.68,"#ffe77044"),l.addColorStop(1,"#9d74ff38"),t.strokeStyle=l,t.lineWidth=3,t.strokeRect(1.5,1.5,$e-3,gt-3)}if(n===2){let l=Gs(ms(e.id)%541+62),c=["#5cf4ff","#ff75cf","#ffe870","#b68aff"];for(let f=0;f<18;f++){let h=$e*(.048+.135*l()),u=f%2===0?h:$e-h,d=118+580*l(),p=1.6+1.5*l();t.globalAlpha=.34+.42*(.5+.5*Math.sin(f*3.4+s*.95)),us(t,u,d,p,c[f%c.length])}}else if(n===3){let l=Gs(ms(e.id)%541+62),c=["#5ff5ff","#ff73ce","#ffe86e","#b88aff"];for(let f=0;f<22;f++){let h=$e*(.04+.92*l()),u=l(),d=1.6+2.6*l(),p=114+(u+s*.016)%1*570;h>182&&h<452&&p<435||(t.globalAlpha=.36+.56*(.5+.5*Math.sin(f*3.4+s)),us(t,h,p,d,c[f%c.length]))}}t.restore(),el(t,$e,gt,i)}}function Sy(t,e,n,i){let s=Math.min(1.6,n/$e),{height:r,hudHeight:a,strips:o,nameStrip:l}=Ns(e),c=$n(Math.round($e*s),Math.round(r*s)),f=c.getContext("2d"),h=[0,1],u=Math.round(a*c.height/r);if(t.isFoil){f.save(),f.scale(c.width/$e,c.height/r),f.translate(0,-l.offset);let{x:g,inkWidth:v}=_d(f,yd(t).name,e,!0);h=[g,v],f.restore()}let d;function p(g,v){let m=v?[v.atk,v.hp]:[Ba(t,"atk",g),Ba(t,"hp",g)],_=v?.level??t.breaks,M=v?.statRoll,x=[_,...m,M&&Math.round(M.atk*16),M&&Math.round(M.hp*16),g>=.48,g>=.96].join(":");if(d===x)return!1;d=x,f.resetTransform(),f.clearRect(0,0,c.width,u);for(let{start:E,end:w,offset:b}of o)f.save(),f.setTransform(c.width/$e,0,0,c.height/r,0,0),f.beginPath(),f.rect(0,E-b,$e,w-E),f.clip(),f.translate(0,-b),bd(f,t,e,g,v),f.restore();return!0}return p(i),{canvas:c,paint:p,nameSpan:h}}function H4(t,e,n){n===0&&(t.strokeStyle="#fafafa",t.lineWidth=9,t.strokeRect(4.5,4.5,$e-9,gt-9),dx(t)),e.revealInk||Md(t,e,n)}function W4(t,e,n,i,s,r){let a=cn(e),o=ms(e.id||e.name),l=U4[a],c=Number(e.seriesId)||1,f=s||e.revealInk,h=!!(n&&!n.transparent);if(px(t,e,a,r),n?zc(t,n,a):a===0&&yy(t,172,234,1.1,"#667079"),a===1&&h&&vx(t),e.artStatus==="pending"){t.save(),a===1&&Qr(t),Tn(t,e.previewUrl?"#08323d40":"#071b28bb",0,0,$e,608);for(let v=110;v<572;v+=11)Tn(t,"rgba(19,236,246,.15)",0,v,$e,1);let p=Math.round(Math.max(0,Math.min(1,Number(e.artProgress)||0))*100),g=442-p*2.8;Tn(t,"#11e8ff65",0,g-10,$e,10),Tn(t,"#b5ffff",0,g,$e,2),ps(t,30,454,250,59,pi),Kc(t,56,466,96,22,o,Z0),Ln(t,p+"%",253,489,27,N4,{mono:!0,align:"right"}),Ln(t,"\u663E\u5F71\u4E2D",59,506,12,rs),t.restore()}a===1?(mx(t),E0(t,a),hy(t,e,f,a),gx(t,h)):mi(t,[0,0,311,0,286,66,0,66],rs),Kc(t,a===1?25:20,a===1?25:14,75,33,o,pi),Ln(t,"SERIES "+String(c).padStart(2,"0"),a===1?111:106,a===1?33:27,13,ng,{mono:!0}),Ln(t,e.number||"\u2014",a===1?110:105,a===1?58:52,24,pi,{mono:!0,width:154}),a===0&&(mi(t,[493,0,640,0,640,99,461,99],pi),ps(t,493,11,132,62,"#e7e7e7",17),Ln(t,"N",558,59,46,pi,{align:"center",weight:900}),E0(t,a),mi(t,[0,592,166,592,209,563,537,563,564,539,640,539,640,545,568,545,540,569,212,569,169,598,0,598],l));let{prefix:u,name:d}=yd(e);if(ps(t,24,607,88,65,"#2a303a",11),i?V4(t,i,27,594,82,82):Ln(t,Wi[e.classId]||"\u7279\u6B8A",69,646,25,rs,{align:"center"}),u){dl(t,17,800);let p=Math.min(190,Math.max(69,t.measureText(u).width+22));ps(t,126,587,p,25,l,6),Ln(t,u,137,605,16,pi,{width:p-21})}_d(t,d,a,e.isFoil),Tn(t,"#424a56",31,683,577,2),a===1?mi(t,[31,683,75,683,72,687,31,687],l):Tn(t,Z0,31,683,43,3),Ln(t,"SKILL",33,716,15,K0,{mono:!0}),Ln(t,e.skillName||"\u2014",106,719,29,rs,{width:489,weight:850}),vy(t,e.skillEffect,32,735,576,55,22,"#e0e5ec"),a===1?Oc(t,j0(t,0,gt,$e,-gt)):hy(t,e,f,a),H4(t,e,a)}function q4(t,{id:e,accent:n,name:i},s){z4(t,93+e,n),Tn(t,j0(t,-94,-70,940,990),0,0,$e,gt),mi(t,[0,47,543,47,380,739,0,837],pi),s?J0(t,s,9,89,622,720,0):yy(t,94,281,1.68,j0(t,0,0,311,182)),mi(t,[0,681,179,681,211,652,640,652,640,864,0,864],pi),ps(t,24,687,132,25,n,7),Ln(t,"SERIES "+String(e).padStart(2,"0"),39,706,18,pi,{mono:!0}),Ln(t,i,26,771,59,rs,{width:529,weight:900}),Ln(t,"01 CARD",33,810,21,K0,{mono:!0}),Kc(t,425,786,179,28,e*79,K0),Tn(t,hl,0,0,$e,91),t.strokeStyle="#391498",t.lineWidth=5,t.strokeRect(2.5,2.5,$e-5,86),Tn(t,pi,0,86,$e,5),O4(t,14,18,83,36,pi,15),Ln(t,"\u6495\u5F00",117,53,30,pi),Ln(t,"TEAR   >>>",602,52,24,pi,{mono:!0,align:"right"});for(let r=0;r<$c;r++)Tn(t,pi,(r+.5)*$e/$c-4.5,72,9,4);Tn(t,"#acb4bf",0,827,$e,69);for(let r=2;r<$e;r+=7)Tn(t,r%2?"#7d8794":"#d4dce5",r,832,2,61)}var tg=class{constructor(e){this.images=new Map,this.displayImages=new Map,this.loadImage=e,this.pending=new Set,this.failed=new Set}get(e){if(!e)return Promise.resolve(null);let n=e.endsWith("&display=hd"),i=n?this.displayImages:this.images;if(i.has(e))return i.get(e);let s;if(this.loadImage)s=Promise.resolve().then(()=>this.loadImage(e)).catch(()=>null);else{let r=new Image;r.crossOrigin="anonymous",r.decoding="async",s=new Promise(a=>{let o=()=>{i.get(e)===s&&i.delete(e),a(null)};r.onload=()=>r.decode().then(()=>a(r),o),r.onerror=o}),r.src=e}return i.set(e,s),this.pending.add(s),s.then(r=>{this.pending.delete(s),r?this.failed.delete(e):this.failed.add(e)}),i.size>(n?8:48)&&i.delete(i.keys().next().value),s}async ready(){for(;this.pending.size;)await Promise.all([...this.pending]);if(this.failed.size)throw new Error("\u5361\u9762\u7D20\u6750\u672A\u80FD\u5B8C\u6574\u52A0\u8F7D\uFF0C\u8BF7\u68C0\u67E5\u8FDE\u63A5\u540E\u91CD\u8BD5\u3002")}dispose(){this.images.clear(),this.displayImages.clear(),this.failed.clear()}};function X4(t,e){let n=1.2432432432432432;t.save(),t.translate(e-45*n,27),t.scale(n,n),t.transform(1,0,-Math.tan(Math.PI/18),1,0,0);let i=t.createLinearGradient(-3.1,6.6,48.1,30.4);i.addColorStop(0,"#8cf2e7"),i.addColorStop(.5,"#e7b7ff"),i.addColorStop(1,"#f0ff79"),Tn(t,i,0,0,45,37);let s=new Path2D("M11.1 11.5H13.6V21.2Q13.6 24.1 16.1 24.1Q18.6 24.1 18.6 21.2V11.5H21.1V21.4Q21.1 26.7 16.1 26.7Q11.1 26.7 11.1 21.4Z M24.1 11.5H29.5Q34.6 11.5 34.6 16.1Q34.6 19 31.7 20.2L34.8 26.4H32.0L29 20.8H26.6V26.4H24.1Z M26.6 13.8V18.3H29.4Q32 18.3 32 16.1Q32 13.8 29.4 13.8Z");for(let[r,a]of[[-.68,"#397bd2"],[.68,"#c96643"],[0,"#161a1e"]])t.save(),t.translate(r,0),t.fillStyle=a,t.fill(s,"evenodd"),t.restore();t.restore()}var ul;function $4(){if(ul)return ul;ul=$n($e,Math.ceil(gt*.22));let t=ul.getContext("2d"),e=ul.height,n=t.createLinearGradient(0,0,0,e);for(let[s,r]of[[0,0],[.32,.48],[.86,.88],[.91,.84],[.99,0]])n.addColorStop(s,`rgba(10,12,15,${r})`);t.fillStyle=n,t.fillRect(0,0,$e,e);let i=t.createLinearGradient(0,0,$e,0);for(let[s,r]of[[.018,0],[.061,1],[.939,1],[.982,0]])i.addColorStop(s,`rgba(0,0,0,${r})`);return t.globalCompositeOperation="destination-in",t.fillStyle=i,t.fillRect(0,0,$e,e),ul}function Y4(t,e){let n=e-84,i=t.createLinearGradient(n,23,n+69,78);for(let[s,r]of[[0,"#e8f3fa"],[.37,"#a4b9c9"],[.56,"#879bab"],[.81,"#c1d9e6"],[1,"#b1f1ed"]])i.addColorStop(s,r);ps(t,n,27,88,46,i,13),t.strokeStyle="#bdf9f2",t.lineWidth=1.5,t.stroke(),t.save(),t.clip(),t.strokeStyle="#e8f3fa48",t.lineWidth=.8,t.beginPath();for(let s=25;s<75;s+=2.6)t.moveTo(n,s),t.lineTo(n+88,s-3);t.stroke(),Tn(t,Wa,n,71,88,1.6),t.restore(),Ln(t,"SR",e-38,61,30,"#edf9ff",{align:"center",weight:900,mono:!0}),Ln(t,"SR",e-38,60,30,"#121b22",{align:"center",weight:900,mono:!0})}function K4(t,e,n){let i=t.createLinearGradient(0,726,0,876);i.addColorStop(0,"#313d4d8a"),i.addColorStop(1,"#171f2bb9"),mi(t,[34,726,616,726,616,866,606,876,24,876,24,736],i),t.lineWidth=1,t.strokeStyle="#9fb2c43e",t.stroke(),Tn(t,"#a3b8c7a6",e+4,727,n-e-7,1),Tn(t,Wa,e+4,726,50,2);for(let s=n-3;s>n-33;s-=6)Tn(t,"#c0d7e799",s,729,1,4);for(let s of[803,840])ps(t,n-152,s-15,42,20,"#17202ad9",4),t.strokeStyle="#89a1b25e",t.lineWidth=1,t.stroke()}function wy(t,e,n,i){ps(t,i-5,29,154,37,n===2?"#17202ad9":"#0a0c10b8",8),n===2&&(t.lineWidth=1.15,t.strokeStyle="#9fb2c4b8",t.stroke(),t.strokeStyle=Wa,t.beginPath(),t.moveTo(i-3,53),t.lineTo(i+3,29),t.lineTo(i+39,29),t.stroke()),Kc(t,i+8,41,36,12,ms(e.id||e.name),"#e9edf2"),Ln(t,e.number||"\u2014",i+53,55,17,rs,{mono:!0,width:85})}function Z4(t,e){let{x:n,y:i,width:s,height:r}=Ya,a=$n(Math.ceil(e*s/$e),Math.ceil(e*r/$e)),o=a.getContext("2d");return o.scale(a.width/s,a.height/r),o.translate(-n,-i),wy(o,t,4,45),a}function uy(t,e,n){let i=n===4?45:32,s=$e-i,r="#e5ff00";if(n===4)t.drawImage($4(),0,gt*.78,$e,gt*.22);else{let l=t.createLinearGradient(0,gt*.78,0,gt);l.addColorStop(0,"rgba(10,12,15,0)"),l.addColorStop(.32,n===2?"#151d2852":"rgba(10,12,15,.48)"),l.addColorStop(1,n===2?"#101823bf":"rgba(10,12,15,.88)"),Tn(t,l,0,gt*.78,$e,gt*.22),wy(t,e,n,i)}n===4?X4(t,s+4):n===3?Ln(t,"SSR",s-38,60,30,"#23152b",{align:"center",weight:900,mono:!0}):Y4(t,s),e.revealInk||Md(t,e,n),n===2?K4(t,i,s):n===3&&ps(t,i-11,724,s-i+22,140,"#bcd7d916",12),t.save(),t.shadowColor="#040509",t.shadowBlur=5;let{prefix:a,name:o}=yd(e);Ln(t,[a,Wi[e.classId]].filter(Boolean).join("  /  "),i,751,16,r,{width:295}),_d(t,o,n,e.isFoil),Ln(t,e.skillName||"",i,831,23,rs,{width:s-i-176}),vy(t,e.skillEffect||"",i,843,s-i-174,31,16,"#ebeff4",600);for(let[l,[c,f]]of[["ATK",e.atk],["HP",e.hp]].entries()){let h=803+l*37;Ln(t,c,s-145,h,15,r,{mono:!0}),!e.isFoil&&!e.revealInk&&eg(t,f,s,h)}e.artStatus==="pending"&&Ln(t,"\u663E\u5F71 "+Math.round(100*(e.artProgress||0))+"%",i,93,17,rs,{mono:!0}),t.restore()}function j4(t,e){Tn(t,"#0e141c",0,0,$e,gt);let n=t.createRadialGradient(402,302,9,402,302,640);n.addColorStop(0,e+"a3"),n.addColorStop(1,e+"03"),Tn(t,n,0,0,$e,gt),t.lineWidth=1,t.strokeStyle="#dff4fc2e",t.beginPath();for(let i=-680;i<=$e;i+=49)t.moveTo(i,0),t.lineTo(i+670,gt);for(let i=55;i<gt;i+=55)t.moveTo(0,i),t.lineTo($e,i);t.stroke(),mi(t,[0,107,130,0,308,0,0,374],e+"42"),mi(t,[0,513,483,0,506,0,0,560],"#caf9fa26"),xy(t,6,248,145,410,"#e5f6ff51",11)}function vd(t){let e=t.getContext("2d");return e.imageSmoothingQuality="high",e.setTransform(t.width/$e,0,0,t.height/gt,0,0),e}function J4(t,e,n,i,s,r,{deferRegistration:a=!1}={}){let o=cn(e),l=Math.max(1,Number(e.seriesId)||1),c=($=n)=>$n($,Math.ceil($*gt/$e)),f=i==="layers",h=i==="inspect-front",u=i==="flat-reveal-front",d=i==="flat-front"||u,p=e.seriesArt||"./assets/series-"+((l-1)%4+1)+".webp",g=e.artUrl||"",v=!e.artLayout&&(e.artStatus==="ready"||g.includes("/game-media/")),m=e.artLayout==="scene"||v||o===3&&e.previewUrl&&e.artLayout!=="layered",_=o===2||!m,M=g===p?"":g,x=_?e.sceneSubjectUrl||e.cutoutUrl||(!e.artLayout||o===2?M:""):"",E=o===2?"":!e.compactArtwork&&e.previewUrl||(e.artLayout||m?g:p),w=o===2?"#657785":e.seriesAccent||B4[(l-1)%4],b=Math.min(n,2048),T=o===4?Math.min(Math.max(2048,n),Math.ceil(b*(1+2*.216)/(1+2*.06))):b,y=r?{...r.images,featureCenter:r.meta.featureCenter}:!d&&(f||h||o>=3)?{hud:c(),subject:x?c(T):$n(1,1),subjectFoil:o===4?x?c(Math.min(640,b)):$n(1,1):null,ssrGuide:o===3?Nx():null,scene:o>2||h?c(b):null,accentColor:w}:null,S=r||f?y.hud:c(),P=o===4?Z4(e,n):null;y&&P&&(y.numberPlate=P),y&&!r&&uy(vd(y.hud),e,o);let k=!0,F=null,I=null,U=null,Y=null,ce=null,G=null,de={x:.5,y:.25},Me=ms(e.id);function ae($){o===4&&I&&!I.transparent?J0($,I.image,0,0,$e,gt,.12):o===2?Ux($,$e,gt,w,Me):F?J0($,F,0,0,$e,gt,.12):j4($,w),o===3&&I&&!I.transparent&&b0($,I,35,30,$e-70,gt*1.02)}function Ve($){if(!I||o===3&&!I.transparent)return;if(o===4){if(I.transparent){let K=.06,ge=gt*.03;sx($,I,-$e*K,ge,$e*(1+2*K),gt*(1+K)-ge)}return}let Pe=I.transparent?0:35;b0($,I,Pe,30,$e-2*Pe,gt*1.02,o===2?Lx:void 0)}function Ue($,Pe=0,K=0,ge=0,R=1,z){if(o===4){let X=(1-qa)/(2*Lr);Pe=Math.max(-X,Math.min(X,Pe)),K=Math.max(-X,Math.min(X,K))}if($.save(),$.beginPath(),$.rect(0,0,$e,gt),$.clip(),y?.scene)if(o===4){let X=1/qa;$.drawImage(y.scene,$e*((1-X)/2-Pe*Lr*X),gt*((1-X)/2-K*Lr*X),$e*X,gt*X)}else if(o===3&&I?.transparent){let X=Math.min(.04,Math.max(-.04,Pe*.04)),ie=Math.min(.04,Math.max(-.04,K*.04));$.drawImage(y.scene,$e*X,gt*ie,$e,gt)}else{let X=o===2?7:0;$.drawImage(y.scene,-X*(1+Pe),-X*(1+K),$e+2*X,gt+2*X)}else ae($);if(o===2)N0($,$e,gt,w,Me,Pe,K),e.isFoil&&R>0&&($.save(),bi($,$e,gt,R),N0($,$e,gt,w,Me,Pe,K,!0),$.restore()),Bx($,$e,gt,Pe,K,ge,e.isFoil,R);else if(o===4){let X=e.isFoil?R:0;d||iy($,Pe,K,ge,I?.transparent,y.featureCenter),oy($,Pe,K,ge,X>0);let{x:ie,y:fe,width:Te,height:ye}=Ya;$.drawImage(P,ie,fe,Te,ye)}else{let X=!!(e.isFoil&&R>0);d||qx($,ge,Pe,K,de,X),Hx($,Pe,K,ge,X)}if($.save(),o===2&&I?.transparent){let X=$.getTransform().a;$.shadowColor="#080e19a6",$.shadowOffsetX=-(6+5*Pe)*X,$.shadowOffsetY=-(4-5*K)*X,$.shadowBlur=11*X}I&&(d?Ve($):o===4?($.translate($e*(qc*Pe-.216),gt*(qc*K-.216)),$.scale(1+2*.216,1+2*.216),$.save(),$.shadowColor="rgba(41,43,66,.24)",$.shadowBlur=y.subject.width*.009,$.shadowOffsetX=(.007-Pe*.024)*$.canvas.width,$.shadowOffsetY=(.009-K*.024)*$.canvas.height,$.drawImage(y.subject,0,0,$e,gt),$.restore(),U&&ry($,U,Pe,K,ge,!!(e.isFoil&&R>0))):o===3&&I.transparent?($.shadowColor="#ddbb7f",$.shadowBlur=2,$.drawImage(y.subject,-$e*Pe*.02,-gt*K*.02,$e,gt)):y?$.drawImage(y.subject,0,0,$e,gt):Ve($)),$.restore(),o===3&&Wx($,ge,Pe),y?$.drawImage(y.hud,0,0,$e,gt):uy($,e,o),!u&&e.isFoil&&by($,e,o,R,ge),!u&&(e.isFoil||e.revealInk)&&bd($,e,o,R,z),ag($,e,o,ge,R),o===3&&!d&&O2($,Pe,K,ge,e.isFoil?R:0),$.restore()}function ne(){if(y){if(y.accentColor=w,y.hasSubject=!!I?.transparent,y.scene&&ae(vd(y.scene)),I){let $=vd(y.subject);if($.clearRect(0,0,$e,gt),$.save(),o===4){let Pe=1/(1+2*.216);$.scale(Pe,Pe),$.translate($e*.216,gt*.216)}Ve($),o===4&&I.transparent&&Y!==I&&(U=sy(y.subject,y.subjectFoil,!f),y.featureCenter=U.face,Y=I),$.restore()}if(o===4&&!y.hasSubject&&(!x||I)&&(I||F)&&ce!==(I||F)&&(y.featureCenter=G0(y.scene),ce=I||F),o===3&&!a){let $=I||F,Pe=I?.transparent?null:F;$&&($!==ce||Pe!==G)&&(de=Ox(y.ssrGuide,I?.transparent?y.subject:y.scene,!!I?.transparent),ce=$,G=Pe)}}f||Ue(vd(S))}if(r){if(I=r.meta.hasFigure?{transparent:r.meta.transparent}:null,de=r.meta.faceCenter,y.mask){let $=$n(y.mask.width,y.mask.height);U={...y,face:y.featureCenter,reflection:$,ctx:$.getContext("2d")}}return{canvas:S,drawPaper:Ue,dispose(){}}}let Se=[];ne(),x&&Se.push(ra(t,e,x).then(async $=>{if(!k)return;let Pe=Bc($,x===e.fallbackPortrait);if(!Pe&&o===2&&M&&M!==x&&(Pe=Bc(await ra(t,e,M),M===e.fallbackPortrait)),o>=3&&!Pe?.transparent&&e.cutoutUrl&&e.cutoutUrl!==x){let K=Bc(await ra(t,e,e.cutoutUrl),e.cutoutUrl===e.fallbackPortrait);K?.transparent&&(Pe=K)}if(!(!k||!Pe))return I=Pe,w=(o===2?I.discAccent:I.accent)||w,ne(),s(),!!$})),o>2&&Se.push(ra(t,e,E||p).then(async $=>{let Pe=!!$;if(!$&&k&&e.previewUrl&&g&&($=await ra(t,e,g)),!$&&k&&E!==p&&($=await ra(t,e,p)),!(!k||!$))return F=$,ne(),s(),Pe}));let ke=u?Ty(S,e,o):!d&&(h||o>=3&&!f)?Ue:i==="front"&&e.isFoil?Q0(S,e,o):null,Ee=a&&o===3?Promise.all(Se).then(async $=>(k&&(I||F)&&(de=await zx(y.ssrGuide,I?.transparent?y.subject:y.scene,!!I?.transparent,()=>k),k&&s()),$)):null,He=()=>Ee??Promise.all(Se);async function it(){if(!(await He()).every(Boolean)||!k)return null;if(d||o<3)return{images:{face:S}};let $={scene:y.scene,hud:y.hud};return I&&($.subject=y.subject),U&&Object.assign($,{mask:U.mask,silhouette:U.silhouette,starMask:U.starMask}),{images:$,meta:{hasFigure:!!I,transparent:!!I?.transparent,faceCenter:de,featureCenter:y.featureCenter}}}return{canvas:S,layers:y,drawPaper:ke,ready:He,snapshot:it,dispose(){k=!1}}}function Ty(t,e,n){return(i,s,r,a,o=1,l)=>{i.drawImage(t,0,0,$e,gt),e.isFoil&&o>0&&o<1&&el(i,$e,gt,o),bd(i,e,n,o,l)}}function Sd({loadImage:t}={}){let e=new tg(t),n,i=new Map,s=new Map;return{anisotropy:1,ready:()=>e.ready(),detailWidth:1024,tableWidth:512,backMask(r){return i.has(r)||i.set(r,Ax(r)),i.get(r)},sheet(r,a={},o=1024,l=()=>{},c,f){let h=["front","flat-front","flat-reveal-front","layers","inspect-front","webgl-front"].includes(r),u=Math.max(128,Math.round(o));if(c?.images.face){let Ue=c.images.face,ne=$n(Ue.width,Ue.height);return ne.getContext("2d").drawImage(Ue,0,0),{canvas:ne,drawPaper:Q0(ne,a,cn(a)),dispose(){}}}if(h&&!a.mystery&&cn(a)>=2)return J4(e,a,u,r,l,c,f);let d=cn(a),p=!!(h&&!a.mystery&&a.isFoil),g=r==="inspect-front",v=r==="flat-reveal-front",m=d===0&&p&&r!=="flat-front"&&!v,_=r==="webgl-front"&&(d===1||m)&&!a.mystery,M=p&&(g||r==="webgl-front"||v);if(h&&(r=a.mystery?"hidden":"front"),r==="back"||r==="hidden"){let Ue=r==="hidden"||a.mystery?0:cn(a),ne=s.get(Ue);if(!ne||ne.width<u){ne=$n(u,Math.ceil(u*gt/$e));let Se=ne.getContext("2d",{alpha:!1});Se.scale(ne.width/$e,ne.height/gt),Tx(Se,Ue),s.set(Ue,ne)}return{canvas:ne,dispose(){}}}let x=$n(u,Math.ceil(u*gt/$e)),E=x.getContext("2d",{alpha:!1});a.compactArtwork==="display"&&(E.imageSmoothingQuality="high");let w=Math.min(u,1024),b=()=>$n(w,Math.round(w*gt/$e)),T=_||m?b():null,y=null,S=null,P=!0,k=null,F=null,I=null,U=Math.max(1,Number(a.seriesId)||1),Y=r==="pack"?a.packSeries||C1(U):null;function ce(Ue,ne,Se,ke,Ee=0,He=0){if(m&&Se>0){let it=Math.round((Ee*.93-He*.46)*640);if(S!==it){y??=b();let $=y.getContext("2d");$.setTransform(y.width/$e,0,0,y.height/gt,0,0),$.clearRect(0,0,$e,gt),Zu($,Ee,He),$.globalCompositeOperation="destination-in",$.drawImage(T,0,0,$e,gt),$.globalCompositeOperation="source-over",S=it}Ue.save(),bi(Ue,$e,gt,Se),Ue.drawImage(y,0,0,$e,gt),Ue.restore()}p&&by(Ue,a,d,Se,ne,F,Ee,He),bd(Ue,a,d,Se,ke)}let G=()=>{P&&(E.setTransform(x.width/$e,0,0,x.height/gt,0,0),Y?q4(E,Y,k):(d===0&&(n??=Xu(E)),W4(E,a,F,I,p,n),T&&(m?xx(T,F,a.artStatus==="pending"):C0(T,F,a.artStatus==="pending",g),S=null),p&&!M&&ce(E,0,1)))};G();let de=[];if(r==="pack"||r==="front"){let Ue="./assets/series-"+U+".webp",ne=a.artUrl!==Ue?a.artUrl:"",Se=Y?Y.coverUrl:a.cutoutUrl||ne,ke=()=>{P&&(G(),l())};de.push(ra(e,a,Se).then(async Ee=>{let He=!Se||!!Ee,it=!Ee&&P&&r==="front"&&ne?ne:Se;return it!==Se&&(Ee=await ra(e,a,it)),P&&Ee&&(r==="pack"?k=Ee:F=Bc(Ee,it===a.fallbackPortrait),ke()),He})),r==="front"&&Wi[a.classId]&&de.push(e.get("./assets/street/"+a.classId+".png").then(Ee=>(P&&Ee&&(I=Ee,ke()),!!Ee)))}let Me=v?Ty(x,a,d):g&&(d===1||p||a.revealInk)?(Ue,ne,Se,ke,Ee=1,He)=>{if(Ue.drawImage(x,0,0,$e,gt),d===1){T||(T=b(),y=b(),C0(T,F,a.artStatus==="pending",!0));let it=Math.round(-ne*474+Se*245);it!==S&&(yx(T,y,it,!!(F&&!F.transparent)),S=it),Ue.drawImage(y,0,0,$e,gt)}(p||a.revealInk)&&ce(Ue,ke,Ee,He,ne,Se),ag(Ue,a,d,ke,Ee)}:p&&!M?Q0(x,a,d):null,ae=()=>Promise.all(de);async function Ve(){return(await ae()).every(Boolean)&&P?{images:{face:x}}:null}return{canvas:x,spotPlate:_?T:null,drawPaper:Me,ready:ae,snapshot:Ve,dispose(){P=!1,T=y=null}}},dispose(){s.clear(),i.clear(),e.dispose(),n=null}}}var Q4=12963029,Gn=(t=0,e=0,n=0)=>new W(t,e,n),kt=$o.clamp,tn=$o.lerp,Zt=t=>t*t*(3-2*t),Xi=Math.PI*2;function Ay(t,e,n){let i=new es,s=-t/2,r=-e/2;return i.moveTo(s+n,r),i.lineTo(s+t-n,r),i.quadraticCurveTo(s+t,r,s+t,r+n),i.lineTo(s+t,r+e-n),i.quadraticCurveTo(s+t,r+e,s+t-n,r+e),i.lineTo(s+n,r+e),i.quadraticCurveTo(s,r+e,s,r+e-n),i.lineTo(s,r+n),i.quadraticCurveTo(s,r,s+n,r),i}function wd(t,e){t.traverse(n=>{for(let i of[].concat(n.material||[]))for(let s of[...Object.values(i),...Object.values(i.uniforms||{}).map(r=>r.value)])s?.userData?.sharedCardBack||s?.isTexture&&!s.isRenderTargetTexture&&s.anisotropy!==e&&(s.anisotropy=e,s.needsUpdate=!0)})}function Ey(t=Q4,e=.28){return new Ri({color:t,metalness:.78,roughness:e})}function dn(t,e,n,i=0,s=0,r=0){let a=new Ut(e,n);return a.position.set(i,s,r),t.add(a),a}function og(t,e,n,i,s,r,a=0,o=0,l=0,c=.025,{curveSegments:f=7,bevelSegments:h=3}={}){let u=new Tr(Ay(e,n,s),{depth:i,bevelEnabled:c>0,bevelSegments:h,steps:1,bevelSize:c,bevelThickness:c,curveSegments:f});u.translate(0,0,-i*.5);let d=dn(t,u,r,a,o,l);return d.castShadow=!0,d.receiveShadow=!0,d}function aa(t,e,n,i=1){let s=[];for(let l of e)for(let c=1;c<l.length;c++)s.push(...l[c-1],...l[c]);let r=new Ot;r.setAttribute("position",new At(s,3));let a=new fs({color:n,transparent:i<1,opacity:i,depthWrite:!1}),o=new wa(r,a);return t.add(o),o}function lg(t,e,n,i,s=0,r=0){return Ay(t,e,n).getPoints(10).map(a=>[a.x+s,a.y+r,i])}function Ui(t){let e=new Set,n=new Set,i=new Set;t.traverse(s=>{if(s.geometry&&e.add(s.geometry),s.material)for(let r of[].concat(s.material))n.add(r);s.userData.cancelPrint?.(),s.userData.disposeTarget?.(),s.isInstancedMesh&&s.dispose()});for(let s of n)if(!s.userData.sharedCardBack){for(let r of Object.values(s))r?.isTexture&&i.add(r);for(let r of Object.values(s.uniforms||{}))r?.value?.isTexture&&i.add(r.value);s.dispose()}for(let s of e)s.dispose();for(let s of i)s.userData.sharedCardBack||s.dispose();t.clear()}function Td(t){let e=new wr;e.background=new ht(5923436);let n=[[-5,2,4,5,8,1,16777215,3.8],[4,2,3,1.4,7,1,14086143,3.7],[2,-4,4,7,.7,.7,13953018,1.7],[-2,6,-2,6,2,3,15069183,1.9],[0,0,-5,8,8,1,4607576,.8]];for(let[r,a,o,l,c,f,h,u]of n)dn(e,new cs(l,c,f),new Gt({color:new ht(h).multiplyScalar(u)}),r,a,o);let i=new jo(t),s=i.fromScene(e,.025,.1,35);return i.dispose(),Ui(e),s}var Zc=1.55,jc=2.17;function Cy(t,e,n,i){let a=i?8:24,o=i?2:8,l=n-.012,c=[[t/2-n,e/2-n],[-t/2+n,e/2-n],[-t/2+n,-e/2+n],[t/2-n,-e/2+n]],f=[];c.forEach(([x,E],w)=>{for(let b=0;b<=a;b++){let T=(w+b/a)*Math.PI/2;f.push([x,E,Math.cos(T),Math.sin(T)])}});let h=[0,0,.02],u=[.5,.5],d=[];for(let[x,[E,w,b,T]]of f.entries()){let y=E+l*b,S=w+l*T;h.push(y,S,.02),u.push(.5+y/(t-2*.012),.5+S/(e-2*.012)),d.push(0,x+1,(x+1)%f.length+1)}let p=new Ot;p.setAttribute("position",new At(h,3)),p.setAttribute("uv",new At(u,2)),p.setIndex(d),p.computeVertexNormals();let g=[],v=[],m=[];function _(x,E){let w=E/o*Math.PI/2,b=E===o?0:Math.cos(w),T=Math.sin(w),y=l+.012*b,S=x*(.02-.012*(1-T)),P=g.length/3;for(let[k,[F,I,U,Y]]of f.entries()){if(g.push(F+y*U,I+y*Y,S),v.push(b*U,b*Y,T*x),P===0)continue;let ce=P-f.length+k,G=P-f.length+(k+1)%f.length;m.push(ce,G,ce+f.length,G,G+f.length,ce+f.length)}}for(let x=o;x>=0;x--)_(-1,x);for(let x=0;x<=o;x++)_(1,x);let M=new Ot;return M.setAttribute("position",new At(g,3)),M.setAttribute("normal",new At(v,3)),M.setIndex(m),{face:p,rim:M}}var Ka;function cg(t){let e=(t%2.6-.48)/1.02;return e>0&&e<1?Math.floor(e*20)+1:0}function fg(){if(Ka)return Ka;Ka=document.createElement("canvas"),Ka.width=2016,Ka.height=64;let t=Ka.getContext("2d"),e=new Path2D("M0 0h1v5H0zM4 0h1v5H4zM1 1h1v1H1zM2 2h1v1H2zM3 3h1v1H3zM6 0h5v1H7v1h3v1H7v1h4v1H6zM12 0h1v4h1V3h1V2h1v1h1v1h1V0h1v5h-3V4h-1v1h-3zM20 0h1.5v3.25H20zM20 4h1.5v1H20z"),n=new Path2D("M-44 -8 L-37 -9 L-39 -16 L-17 -13 L-12 -17 L14 -13 L34 -16 L32 -11 L44 -12 L40 1 L44 2 L36 12 L14 12 L9 16 L-14 13 L-36 16 L-35 10 L-44 11 L-40 1 Z");for(let i=0;i<21;i++){if(t.save(),t.translate((i+.5)*96,64/2),t.rotate(-17*Math.PI/180),t.translate(1,2),t.fillStyle="#7e50dd",t.fill(n),t.translate(-1,-2),t.fillStyle="#171125",t.fill(n),t.strokeStyle="#fff09a",t.lineWidth=1.4,t.stroke(n),t.translate(-33.325,-8),t.scale(3.1,3.2),t.fillStyle="#fff000",i){let s=-10+i*33/20,r=t.createLinearGradient(s,1,s+8,4);for(let[a,o]of[[0,"#fff000"],[.2,"#ff86e9"],[.38,"#b899ff"],[.52,"#fff"],[.65,"#85f6ff"],[.81,"#a7ff9d"],[1,"#fff000"]])r.addColorStop(a,o);t.fillStyle=r}t.fill(e),t.restore()}return Ka}function hg(t,e,n,i){let s=e*.32,r=n/1.4*.32/ug;t.drawImage(fg(),cg(i)*96,0,96,64,e*(.11-.5)-s/2,n*(-.005-.5)-r/2,s,r)}var ug=96/64;var Ry=`
${nl}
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
  float window = smoothstep(0.42 + threshold * 0.22, 0.88, alignment);
  float density = step(0.42, foilHash(id + 63.0));
  float cover = box.x * box.y * window * density;
  vec3 platinumFacet = mix(vec3(0.48, 0.56, 0.69), vec3(0.76, 0.80, 0.87), cellPhase);
  return vec4(platinumFacet, cover);
}
vec3 sceneFoil(vec3 ink, vec2 p, float permission) {
  float distance = opalDistance(p,uTilt,uTime);
  float window = 1.-smoothstep(.06,.31,abs(distance));
  vec2 cuts = grating(p);
  float phase = spectralPhase(p,vec2(cuts.x*.07,cuts.y*.35));
  float view = dot(uTilt,vec2(1.18,-.84))+.16*sin(uTime*.56);

  // Both editions use the same cool-platinum background.
  vec4 pCoarse = mosaic(p,vec2(14.,20.),2.1,view);
  vec4 pFine = mosaic(p+vec2(.023,.017),vec2(24.,33.),9.1,view*1.18);
  vec3 silver = mix(vec3(.52,.60,.73),vec3(.78,.80,.85),.5+.5*cos(6.283*(phase+.12)));
  float pVeil = .10+.075*(.5+.5*cos(6.283*(phase+.16)));
  vec3 ground = screenFoil(ink, silver * pVeil * permission);
  float pRuling = (.038*(.5+.5*cuts.x)+.095*cuts.y)*(.42+.58*window);
  return screenFoil(ground, permission * (silver * pRuling + (.38 + .62 * window) * (pCoarse.rgb * pCoarse.a * .32 + pFine.rgb * pFine.a * .24)));
}
vec3 frameFoil(vec2 p, float plateValue) {
  float frameTime=uTime*${jr};
  float refGate=frontOpalGate(p,uTilt,frameTime);
  vec3 pearl=sRGBTransferEOTF(vec4(.93,.94,.97,1.)).rgb;
  float warmth=.5+.5*sin(dot(p,vec2(3.,-4.))+.7);
  pearl+=mix(vec3(-.012,.001,.010),vec3(.029,.012,-.030),warmth);
  pearl*=.84+.16*plateValue;
  vec3 fire=opalSpectrum(dot(p,vec2(1.79,1.16))+dot(uTilt,vec2(1.21,-.78))+.12*sin(frameTime*.57));
  vec3 metal=mix(pearl,fire*.97,refGate*.95);
  float edge=lineFalloff(.0007,.0027,borderDistance(p));
  if(uIsFoil>.5) {
    float slash;
    float coat=kiraSweepMask(p,slash);
    vec3 prismSpark=kiraPrism(dot(p,vec2(2.4,1.7))+uTime*.15);
    metal+=prismSpark*edge*.20*coat;
  }
  return metal + (.045+.10*refGate)*edge;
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
`;var Py=`
${N2}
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
    vec3 flashes=kiraDust(uv,vec2(28.,39.),uTilt,uTime*.5,.90,0.);
    float crest=ridge*swath*amount*(.28+.72*spec);
    vec3 holo=kiraPrism(rake*1.95+h.x*.85+n.x*.55+.06*uTime);
    light+=coat*(crest*holo*.20+pow(spec,1.5)*ridge*amount*flashes*1.1);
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
  vec3 cutTint=champagne*.19+hue*.11;
  if(uIsFoil>.5) {
    float slash;
    float coat=kiraSweepMask(p,slash);
    vec3 crystalPrism=kiraPrism(orbit*2.+facets.x*1.55+facets.y*.95+dot(uTilt,vec2(1.35,-.85))+.09*uTime);
    hue=mix(hue,crystalPrism,.46*coat);
    cutTint=mix(cutTint,crystalPrism*.24,coat);
  }
  float trench=reliefLine(edge-.012,.0021)+reliefLine(edge-.031,.0014);
  vec3 metal=hue*(.16+.16*facets.y+.10*plane+.79*shine)+vec3(.032,.014,.029);
  metal*=1.-.78*min(1.,trench);
  metal=screenSsr(metal,cutTint*(cut+.45*exp(-abs(cleavage)*56.))*(.40+shine));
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
    vec3 refraction=kiraDust(p+uTilt*.061,vec2(11.,16.),uTilt,uTime*.7,.91,.18);
    refraction*=.6+.7*kiraPrism(p.x*1.8-p.y*1.2+uTime*.15);
    color+=refraction*mask*(1.-smoothstep(.035,.44,protectedFace))*(1.-frame)*.48;
  }
  return fittings(color,p);
}
`;var Iy=`
varying vec2 printUV;
varying vec2 uTilt;
#if CARD_RANK == 3
varying vec2 ssrView;
#endif
#if CARD_RANK == 4
varying vec2 trimUV;
varying vec2 subjectProjection;
uniform float uUrCharge;
#endif
uniform float uTime;
uniform float uIsFoil;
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
#if CARD_RANK == 3
  ssrView = uTilt;
#endif
#if CARD_RANK >= 3
  // Even a stationary card in the binder sees a slowly moving studio reflection.
  float breathTime=uTime;
#if CARD_RANK == 4
#if UR_LAYER == 1
  breathTime *= ${jr};
#endif
#endif
  uTilt += vec2(0.026 * sin(breathTime * 0.56), 0.018 * sin(breathTime * 0.41));
#else
  if (uIsFoil > .5) {
    uTilt += vec2(0.022 * sin(uTime * 0.56), 0.015 * sin(uTime * 0.41));
  }
#endif
#if CARD_RANK == 4
  // Intersect the ray through each trim vertex with this physical print plane.
  // Extend only the portrait pass toward the top, keeping the card trim fixed.
  vec3 platePosition=position;
#if UR_LAYER == 2
  // Lift the registered UR cutout beyond the foil bezel during a cast.
  float extraHeight=uv.y*.42*uUrCharge;
  trimUV.y+=extraHeight;
  printUV.y+=extraHeight;
  platePosition.y+=extraHeight*2.146;
  platePosition.z+=.12*uUrCharge;
#endif
  vec3 plate=(modelViewMatrix*vec4(platePosition,1.)).xyz;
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
`,pg=`
varying vec2 printUV;
varying vec2 uTilt;
uniform float uTime;
uniform float flash;
uniform float uSkillSweep;
uniform float uSkillWeight;
vec4 skillLight(vec2 uv) {
  if (uSkillSweep <= 0. || uSkillSweep >= 1.) return vec4(0.);
  float d = abs(dot(uv, vec2(.65,.35)) - mix(-.12,1.12,uSkillSweep));
  float band = 1. - smoothstep(.012,.096,d);
  float peak = smoothstep(.50,.82,uSkillSweep)*(1.-smoothstep(.82,1.,uSkillSweep));
  return vec4(mix(vec3(.84,.78,1.),vec3(1.,.98,.78),band), (.58+.38*peak)*band*uSkillWeight);
}
uniform float seed;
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
`,Ly=`
varying vec2 printUV;
varying vec2 uTilt;
void main() {
  printUV = uv;
  vec3 eye = normalize(-modelViewMatrix[3].xyz);
  uTilt = vec2(dot(eye, normalize(modelViewMatrix[0].xyz)),
              dot(eye, normalize(modelViewMatrix[1].xyz)));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}
`,Dy=pg+Ua+l0+`
uniform sampler2D face;
void main() {
  vec2 uv = printUV;
  vec3 color = texture2D(face, uv).rgb;
  #ifdef COMPACT_DISPLAY
    float shift = dot(uv - .5, vec2(.68,.32)) - dot(uTilt, vec2(1.25,-.9));
    float sheen = .13 * exp(-shift * shift * 28.) * smoothstep(.035,.35,length(uTilt));
    vec3 ink = mix(vec3(.63,.78,1.), kiraPrism(uv.y + uTilt.x), max(.6 * uIsFoil, step(2.5, float(CARD_RANK)) * .48));
    color = mix(color, max(color, ink), sheen);
  #endif
  #ifdef COMPACT_REVEAL_INK
    float slash;
    kiraSweepMask(uv, slash);
    color = kiraScreen(color, kiraSlash(uv, slash));
    vec4 ink = kiraFrontInk(uv);
    color = mix(color, ink.rgb, ink.a) + ascensionLight(uv);
  #endif
  vec4 arrival = newPrintLight(uv);
  vec4 skill = skillLight(uv);
  color = kiraScreen(color, arrival.rgb * arrival.a + flash * .18);
  color = mix(color, skill.rgb, skill.a);
  gl_FragColor = vec4(clamp(color, 0., 1.), 1.);
  #include <colorspace_fragment>
}
`,ky=pg+Ua+l0+`
uniform sampler2D face;
uniform sampler2D spotPlate;
#if CARD_RANK == 0
${Ku}
#endif
void main() {
  vec2 uv = printUV;
  vec3 color = texture2D(face, uv).rgb;
#if CARD_RANK == 1
  // The linear separation assigns RGB to opaque finishes and residual alpha to varnish.
  vec4 plate = texture2D(spotPlate, uv);
  float brushedMask = plate.r;
  float polishMask = plate.g;
  float panelMask = plate.b;
  float charMask = max(0., plate.a - brushedMask - polishMask - panelMask);
  float windowBgMask = max(0., 1. - plate.a);
  float rake = dot(uv - .5, vec2(.82, .57)) - dot(uTilt, vec2(.92, -.48));
  float groove = (uv.y - .063 * uv.x) * 2690.;
  float grain = cos(groove) * (1. - smoothstep(1., 3.14, fwidth(groove)));
  float drift = rake + .12;
  float satin = exp(-drift * drift / (.22 * .22));
  float sheen = exp(-abs(drift + .085) * 11.);
  vec3 coldSilver = vec3(.84, .92, 1.);
  color *= 1. + brushedMask * (.30 * satin + .095 * sheen + .085 * grain);
  color += (1. - color) * coldSilver * brushedMask * satin * .052
         * smoothstep(.025, .26, dot(color, vec3(.213, .715, .072)));
  float fall = dot(uTilt, vec2(-.17, .22));
  color *= 1. + panelMask * (.026 * grain + .035 * satin + .14 * fall);
  color += (1. - color) * coldSilver * windowBgMask * satin * (.010 + .003 * grain);
  float softbox = rake - .32;
  float lip = softbox - .027;
  float clearcoat = exp(-softbox*softbox/(.12*.12)) * .058 + exp(-lip*lip/(.031*.031)) * .110;
  color += (1. - color) * charMask * coldSilver * clearcoat;
  float shoulder = .5 + .5 * cos((rake + .19) * 8.8);
  float polish = pow(shoulder, 12.);
  vec3 valley = sRGBTransferEOTF(vec4(.345,.392,.463,1.)).rgb;
  vec3 peak = sRGBTransferEOTF(vec4(.957,.973,1.,1.)).rgb;
  color = mix(color, mix(valley, peak, .14 + .28*shoulder + .58*polish), polishMask * .85);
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
  #if CARD_RANK == 0
    color=archiveFoil(color,uv,uTilt,coat*texture2D(spotPlate,uv).a,1.);
  #else
    /* R foil follows the existing finishes; no independent particle field. */
    float holoCoord=(uv.y-.063*uv.x)*1250.;
    float holoLine=.5+.5*cos(holoCoord)*(1.-smoothstep(1.,3.14,fwidth(holoCoord)));
    float fineHolo=(uv.x-uv.y*.7)*240.+uTilt.x*16.;
    float fineWave=.5+.5*cos(fineHolo)*(1.-smoothstep(1.,3.14,fwidth(fineHolo)));
    float anoPhase=dot(uv-.5,vec2(.95,-.45))-dot(uTilt,vec2(1.05,-.55))+.08*sin(uTime*.47)+.06*grain;
    float rPhase=dot(uv-.5,vec2(.78,.62))-dot(uTilt,vec2(1.15,-.68))+.11*sin(uTime*.52);
    vec3 anodized=kiraPrism(anoPhase);
    vec3 winPrism=kiraPrism(rPhase+.16*fineWave+.08*holoLine);
    vec3 rimPrism=kiraPrism(rPhase*1.5+uv.x*.6);
    float winBeam=exp(-pow(rake+.06,2.)/.11);
    float viewGate=.20+.80*smoothstep(.035,.32,length(uTilt));
    float faceQuiet=1.-.80*exp(-dot((uv-vec2(.50,.75))*vec2(6.,8.),(uv-vec2(.50,.75))*vec2(6.,8.)));
    vec3 winGlow=windowBgMask*winPrism*(.018+.11*winBeam)*viewGate;
    vec3 armorGlow=brushedMask*anodized*(.020+.24*satin+.10*sheen)*(.88+.12*holoLine)*viewGate;
    vec3 rimGlow=polishMask*rimPrism*(.025+.30*polish)*viewGate;
    vec3 edgeRim=border*rimPrism*(.025+.15*winBeam)*viewGate;
    vec3 charEdge=charMask*winPrism*winBeam*.065*faceQuiet*viewGate;
    color=kiraScreen(color,coat*(winGlow+armorGlow+rimGlow+edgeRim+charEdge));
  #endif
    color=color*(1.-.76*slash)+kiraSlash(uv,slash);
    if(uKiraArrival>0. && uKiraArrival<1.) color=kiraScreen(color,kiraSlash(uv,kiraArrival(uv)));
  }
  vec4 stamp=kiraFrontInk(uv);
  color=mix(color,stamp.rgb,stamp.a)+ascensionLight(uv);
  vec4 arrival=newPrintLight(uv);
  color=kiraScreen(color,arrival.rgb*arrival.a);
  vec4 sweep=skillLight(uv);
  color=mix(color,sweep.rgb,sweep.a);
  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  #include <colorspace_fragment>
}
`,Fy=pg+Ua+R2+`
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
uniform float uUrCharge;
uniform vec4 uFeatureCenter;
uniform sampler2D bezelPrint;
uniform sampler2D subjectFoil;
uniform sampler2D numberPrint;
uniform vec4 uNumberUv;
#endif
vec4 decodeInk(vec4 ink) {
  // The canvas uploads premultiplied sRGB ink so mipmaps can filter by coverage.
  // Recover the ink color before converting it to linear light for compositing.
  ink.rgb = clamp(ink.rgb / max(ink.a, 1.0 / 255.0), 0.0, 1.0);
  return sRGBTransferEOTF(ink);
}

#if CARD_RANK == 2
${Dx}
vec3 srInk(vec2 p) {
  vec3 metal = srFrameOverlay(screenprint(p),p);
  vec4 actor = decodeInk(texture2D(subject, p));
  vec2 light = lightDirection();
  vec2 behind = p + vec2(.007,-.007) + light * vec2(.009,.006);
  vec2 blur = vec2(.006,.0043);
  float shadow = .25 * (texture2D(subject,behind + blur,1.5).a + texture2D(subject,behind - blur,1.5).a
                     + texture2D(subject,behind + vec2(blur.x,-blur.y),1.5).a
                     + texture2D(subject,behind + vec2(-blur.x,blur.y),1.5).a);
  metal *= 1. - .24 * shadow;
  float nearAlpha = texture2D(subject, clamp(p + light * vec2(0.005, 0.0036), 0.0, 1.0)).a;
  float softAlpha = texture2D(subject, clamp(p + light * vec2(0.014, 0.010), 0.0, 1.0)).a;
  float rim = actor.a * (1.0 - mix(nearAlpha, softAlpha, 0.32));
  vec3 rimTint = mix(mix(srIce(),srCyan(),.36),accent,.25);
  if(uIsFoil>.5) {
    float slash;
    float mask=kiraSweepMask(p,slash);
    rimTint=mix(rimTint,kiraSpectrum(dot(p,vec2(2.0,1.2))+dot(uTilt,vec2(.9,-.7))),.38*mask);
  }
  actor.rgb += (1.0 - actor.rgb) * rimTint * rim
             * (.31 + .46 * length(uTilt));
  float rake = dot(p - .5,vec2(.82,.57)) - dot(uTilt,vec2(.92,-.48));
  float softbox = (rake - .24) / .14;
  float face = 1. - smoothstep(.60,1.26,length((p - vec2(.50,.72)) / vec2(.27,.31)));
  actor.rgb += (1. - actor.rgb) * srIce() * exp(-softbox * softbox) * (.034 - .025 * face);
  return mix(metal, actor.rgb, actor.a);
}
#endif

#if CARD_RANK == 3
${Py}
#elif CARD_RANK == 4
${Ry}
#endif

#if CARD_RANK == 4
vec2 subjectUV() {
  // Every pass samples the same moving silhouette, including shadow and outer glints.
  vec2 shift=clamp(subjectProjection*${3.6.toFixed(1)}+uTilt*${qc},-${.216},${.216});
  vec2 portraitPoint=trimUV-vec2(0.,.135*uUrCharge);
  return (portraitPoint+shift+${.216})/(1.+2.*${.216});
}
vec4 urLayer(vec2 p) {
#if UR_LAYER == 0
  // Limit travel, not the sampled UV: an edge-on view never repeats the outer texel row.
  const float crop=${qa}, bleed=(1.-crop)*.5;
  vec2 travel=clamp((p-trimUV)*crop-uTilt*${Lr},-bleed,bleed);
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
  vec3 metal=frameFoil(p,dot(die.rgb,vec3(.213,.715,.072)));
  vec4 frame=vec4(metal+lipFlash(p)*.38,die.a);
  vec2 numberUv=(p-uNumberUv.xy)/uNumberUv.zw;
  if(all(greaterThanEqual(numberUv,vec2(0.))) && all(lessThanEqual(numberUv,vec2(1.)))) {
    frame=kiraOver(frame,decodeInk(texture2D(numberPrint,numberUv)));
  }
  return frame;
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
    float glint=(.36+.64*smoothstep(.04,.42,length(uTilt)))*rim*band*(.35+.65*max(0.,facing))*guard;
    vec3 split=kiraPrism(dot(slope,vec2(2.6,-2.9))+dot(uTilt,vec2(2.1,-1.6))+.12*uTime);
    actor.rgb=kiraScreen(actor.rgb,split*glint*coat*.86);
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
  if(uIsFoil>.5) {
    float fSlash;
    float fMask=kiraSweepMask(trimUV,fSlash)*uSeparateSubject;
    vec3 starPrism=kiraPrism(p.x*1.5-p.y*1.2+dot(uTilt,vec2(1.2,-.8))+.12*uTime);
    starlight=mix(starlight,starPrism,.88*fMask);
    glow*=1.+.32*fMask;
  }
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
    kiraSweepMask(trimUV,slash);
    if(slash>.002) gl_FragColor=kiraOver(gl_FragColor,vec4(kiraSlash(trimUV,slash)/slash,slash*.94));
    if(uKiraArrival>0. && uKiraArrival<1.) gl_FragColor=kiraOver(gl_FragColor,vec4(kiraSlash(trimUV,1.),kiraArrival(trimUV)));
  }
  gl_FragColor=kiraOver(gl_FragColor,kiraFrontInk(p));
  vec3 rise=ascensionLight(trimUV);
  float intensity=max(rise.r,max(rise.g,rise.b));
  if(intensity>.001) gl_FragColor=kiraOver(gl_FragColor,vec4(rise/intensity,min(intensity,.88)));
  gl_FragColor=kiraOver(gl_FragColor,newPrintLight(trimUV));
  gl_FragColor=kiraOver(gl_FragColor,skillLight(trimUV));
  #endif
#else
#if CARD_RANK == 2
  vec3 color = srInk(p);
  if (uIsFoil > .5) {
    float slash;
    float coat = kiraSweepMask(p,slash);
    float sides = smoothstep(.29,.40,abs(p.x - .5));
    float inset = smoothstep(.035,.07,borderDistance(p));
    float window = smoothstep(.20,.26,p.y) * (1. - smoothstep(.81,.87,p.y));
    vec3 dust = kiraDust(p,vec2(20.,28.),uTilt,uTime,.935,0.)*(.6+.6*kiraPrism(p.x*1.8+p.y*.9+uTime*.15));
    color = kiraScreen(color,dust * coat * sides * inset * window * .76);
  }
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
  vec4 arrival=newPrintLight(p);
  color=kiraScreen(color,arrival.rgb*arrival.a);
  vec4 sweep=skillLight(p);
  color=mix(color,sweep.rgb,sweep.a);
#if CARD_RANK == 3
  color=ssrStarFinish(color,p);
#endif
  gl_FragColor = vec4(max(color, vec3(0.0)), 1.0);
#endif
  #include <colorspace_fragment>
}
`;function mg(t){return"vec3("+t.slice(1).match(/../g).map(n=>{let i=parseInt(n,16)/255;return(i<=.04045?i/12.92:((i+.055)/1.055)**2.4).toFixed(6)}).join(",")+")"}var Uy=`
uniform sampler2D machiningMap;
#if BACK_LEVEL == 3
const vec3 champagneValley=${mg(vn.valley)};
const vec3 champagneFace=${mg(vn.face)};
const vec3 champagnePeak=${mg(vn.peak)};
#endif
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
  const vec3 dark=champagneValley,face=champagneFace,flash=champagnePeak;
#endif
  vec3 env=mix(face*.82,dark,valley);
  env=mix(env,flash,clamp(peak+.34*hair,0.,1.));
  float polish=(1.-smoothstep(.22,.86,rough))*smoothstep(.12,.62,tool.r);
  vec3 metal=mix(ink*(.79+.34*peak),env,polish*(.56+.42*tool.r));
  metal*=directional*(1.+grain*(.019+.033*rough));
  // Rougher titanium lands retain their printed pigment.
  float darkPlate=smoothstep(.55,.70,rough)*(1.-smoothstep(.79,.87,rough));
  float satin=studioStrip(phase-.11,.15);
  metal=mix(metal,ink*directional*(.66+.58*satin+.90*peak+.35*hair+.10*grain),darkPlate);
#if BACK_LEVEL == 3
  // Only the polished lip, trace and edge occupy the low-roughness range.
  float polished=1.-smoothstep(.26,.40,rough);
  vec3 obsidian=ink*(.86+.19*satin+.08*grain)+vec3(.016,.017,.022)*(peak+.22*hair);
  metal=mix(obsidian,env*(.975+.025*grain),polished)*directional;
#endif
  float rail=(1.-smoothstep(.075,.16,rough))*smoothstep(.30,.62,tool.r);
  float quadrant=step(.5,uv.x)+2.*(1.-step(.5,uv.y));
  float run=(corner.x+corner.y-${Jr.start.toFixed(1)})/${Jr.span.toFixed(1)};
#if BACK_LEVEL == 2
  float flowPhase=run-uTime*${Jr.silverRate}-quadrant*${Jr.stagger};
#else
  float flowPhase=1.-run-uTime*${Jr.goldRate}-quadrant*${Jr.stagger};
#endif
  float head=studioStrip(flowPhase,.036), tail=studioStrip(flowPhase+.044,.062);
  metal+=rail*(flash*.82*head+face*.28*tail)*(.55+.45*float(BACK_DETAIL));
  return mix(original,metal,tool.a);
}
`;var By=`
${nl}
float perimeterGlint(vec2 centered, float t) {
  float turns = atan(centered.y,centered.x+.000001)/6.2831853;
  return pow(abs(cos(6.2831853*(turns-t*.135))),19.);
}
`,Ny=`
vec3 titaniumFoilHue(float angle) {
  vec3 spectral=.5+.5*cos(6.2831853*(angle+vec3(.0,.33,.67)));
  return mix(vec3(.72,.80,.94),spectral,.68);
}
`,tA=`
varying vec2 printUV;
varying vec2 uTilt;
#if BACK_DETAIL == 1
varying float vInspectionStrip;
#endif
uniform float uTime;
void main() {
  printUV = uv;
#if BACK_DETAIL == 1
  vec3 world = (modelMatrix * vec4(position,1.)).xyz;
  vInspectionStrip = world.x + .37 * world.y - .08;
#endif
  vec3 eye = normalize(-modelViewMatrix[3].xyz);
  uTilt = vec2(dot(eye, normalize(modelViewMatrix[0].xyz)), dot(eye, normalize(modelViewMatrix[1].xyz)));
#if BACK_LEVEL >= 2
  uTilt += .025 * vec2(sin(uTime*.58),sin(uTime*.43));
#endif
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
}
`,nA=`
uniform sampler2D baseMap, backMaskMap;
uniform float uFoilCue;
#if BACK_DETAIL == 1
varying float vInspectionStrip;
uniform float uInspectionLight;
#endif
uniform float uTime, uRarityLevel;
varying vec2 printUV, uTilt;
${Ua}
#if BACK_LEVEL == 1
${Ny}
#endif
#if BACK_LEVEL == 0
${Ku}
#endif
const float TAU = 6.28318530718;
#if BACK_LEVEL == 4
${By}
#endif
const vec3 silver = vec3(.66,.80,.92);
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
${tx}
#endif
#if BACK_LEVEL == 2 || BACK_LEVEL == 3
${Uy}
#endif
#if BACK_LEVEL == 4
${X2}
${$2}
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
  float teeth=1.-smoothstep(.077-w,.077+w,abs(fract(a*ticks+.5)-.5));
  teeth=mix(teeth,.154,smoothstep(.30,.70,w));
#endif
  float longTicks = band(a*ticks*.25,.073);
#if BACK_LEVEL == 3
  float tick=teeth*lineAt(r-radius,.0045+.0045*longTicks);
  float dashPhase=cos(a*TAU*12.);
  float dashAA=max(.05,fwidth(dashPhase)*.55);
  float dashed=smoothstep(.27-dashAA,.27+dashAA,dashPhase)*lineAt(r-radius+.015,.0009);
#else
  float tick = teeth*lineAt(r-radius,.007 + .006*longTicks);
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
vec3 facets(vec2 p,float scale,vec3 cell,vec3 halfEye) {
  float shine=pow(max(0.,dot(normalize(vec3(cell.xy*1.5,1.)),halfEye)),37.);
  float sweep=dot(p,vec2(.73,.55))-.09*sin(uTime*.59)-dot(uTilt,vec2(.76,.39));
  float pulse=exp(-sweep*sweep/.009);
  float gate=shine*(smoothstep(.04,.32,length(uTilt))+.24*pulse);
  float cut=1.-smoothstep(0.,max(.045,fwidth(p.y)*scale*1.5),cell.z);
  return vec3(.004,.002,.008)*(.5+cell.y)+vec3(.064,.015,.175)*gate
       +champagneFace*cut*gate*.13;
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
  color=ink*(.92+.15*brush)+champagneFace*metal*.14*studioStrip(rake,.16);
#endif
#else
  float coreKeep=1.-logo;
#if BACK_LEVEL == 3
  vec2 space=q-uTilt*.045*vec2(1.,1.4);
  float lattice=max(lineAt(fract((space.x+space.y)*14.+.5)-.5,.024),lineAt(fract((space.x-space.y)*14.+.5)-.5,.024));
  float t=uTime;
  vec3 inset=vec3(.006,.0035,.010)+vec3(.012,.006,.019)*lattice;
  inset+=vec3(.015,.006,.026)*exp(-length(space)*8.)*(.84+.16*cos(t*.63));
  vec2 dial=q-uTilt*.014;
  float dialLight=.42+.32*pow(.5+.5*cos(atan(dial.y,dial.x)+t*.32),3.);
  inset+=champagneFace*dialLight*orbit(dial,.253,64.,t*.24);
  inset+=vec3(.092,.048,.123)*orbit(dial,.206,36.,-t*.10);
  color=mix(ink,inset,m.a);
  vec3 crystal=iceCell(q*9.,5.);
  vec3 ice=facets(q,9.,crystal,halfEye)+.32*facets(q,21.,iceCell(q*21.,46.),halfEye);
  color+=ice*(1.-m.a);
  // Each shield plane has a registered die height. Use it to turn the
  // stripbox across a cut, keeping the flat faces and the bevel distinct.
  float plane=metal*(1.-logo);
  float phase=rake*1.42+plane*.64+q.y*.19+.04*sin(t*.56);
  float sheen=.28+.43*plane+.27*cos(phase*TAU);
  vec3 alloy=mix(champagneValley,champagneFace,clamp(sheen,0.,1.));
  alloy=mix(alloy,champagnePeak,.80*studioStrip(phase-.17,.10));
  alloy*=.94+.06*brush;
  alloy=mix(alloy,champagnePeak,relief*.75);
  color=mix(color,alloy,smoothstep(0.,.38,metal));
  vec2 shadowTap=vec2(-1.8,3.8)/vec2(640.,896.);
  float shadow=smoothstep(.75,.96,texture2D(backMaskMap,uv+shadowTap).r);
  color*=1.-.76*shadow*coreKeep;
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
  color+=vec3(.86,.90,.96)*m.g*traceLight(uv,t)*.28;
  color+=platinum*.048*relief;
#endif
#if BACK_LEVEL == 4
  // The raised die catches studio light after the recessed optics; additive highlights stay HDR.
  float spec=exp(-abs(rake+sin(uTime*.56)*.07)*15.);
  // A separate die normal follows the registered metal edges in card coordinates.
  vec2 texel=vec2(.0017,.0012);
  vec2 bevelSlope=vec2(texture2D(backMaskMap,uv+vec2(texel.x,0.)).r-texture2D(backMaskMap,uv-vec2(texel.x,0.)).r,
                       texture2D(backMaskMap,uv+vec2(0.,texel.y)).r-texture2D(backMaskMap,uv-vec2(0.,texel.y)).r);
  vec3 dieNormal=normalize(vec3(-1.85*bevelSlope+vec2(.08,-.13)*sign(q.x+q.y),1.));
  float dieSpec=pow(max(0.,dot(dieNormal,halfEye)),48.);
  color=mix(color,opal*(.51+.55*facetValue),logo*spec*.68);
  color+=logo*.055*spec*platinum + relief*platinum*.070 + alloy*metal*dieSpec*.047;
  vec4 jewels=settingFlares(uv);
  color=color*(1.-min(jewels.a,.48)*vec3(.91,.78,.56))+jewels.rgb;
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
#if BACK_LEVEL != 4
  if(uIsFoil > (BACK_LEVEL == 2 ? .01 : .5)) {
    float slash;
    float mask=kiraSweepMask(uv,slash);
#if BACK_LEVEL == 0
    vec3 prism=kiraSpectrum(rake*.9+edge*6.);
#elif BACK_LEVEL == 1
    vec3 prism=titaniumFoilHue(uTilt.x+.38*(uv.x-uv.y));
#else
    vec3 prism=kiraSpectrum(rake*.9+edge*6.+.08*sin(uTime*.71));
#endif
#if BACK_LEVEL == 0
    color=archiveFoil(color,uv,uTilt,mask*(1.-metal),.52);
#endif
#if BACK_LEVEL == 3
    // Ultra-restrained champagne-amethyst opal trim: preserves deep royal plum ground without beige/olive haze.
    vec3 jewelTint=mix(vec3(.78,.88,1.),prism,.75);
    prism=mix(champagnePeak,jewelTint,.65);
  #if BACK_DETAIL == 1
    float openIce=(1.-texture2D(machiningMap,uv).a)*(1.-m.a)*(1.-metal);
    float facetCatch=pow(max(0.,dot(normalize(vec3(crystal.xy*1.5,1.)),halfEye)),8.);
    float shardEdge=1.-smoothstep(0.,max(.024,fwidth(q.y)*10.),crystal.z);
    float sheenBeam=exp(-pow((rake+.04-.06*sin(uTime*.48))/.11,2.));
    vec3 fineRidges=openIce*shardEdge*jewelTint*(.032+.075*facetCatch);
    vec3 silkRibbon=openIce*jewelTint*sheenBeam*.038;
    float dialArc=m.a*(1.-logo)*exp(-abs(length(q)-.230)*44.);
    vec3 innerRing=dialArc*jewelTint*.11;
    float tinyStars=stars(q,34.,71.,halfEye)*.38;
    vec3 tinyDust=kiraDust(uv,vec2(108.,150.),uTilt,uTime,.93,0.)*mix(vec3(.96,.94,1.),jewelTint,.65);
    vec3 rimGleam=(relief*.115+smoothstep(.65,.95,metal)*.020)*prism;
    color=kiraScreen(color,mask*(fineRidges+silkRibbon+innerRing+openIce*(jewelTint*tinyStars+tinyDust*.26)+rimGleam));
  #else
    float openField=(1.-m.a)*(1.-metal);
    float sheenLow=exp(-pow((rake+.04-.06*sin(uTime*.48))/.11,2.));
    vec3 silkLow=openField*jewelTint*sheenLow*.035;
    vec3 dustLow=openField*kiraDust(uv,vec2(52.,72.),uTilt,uTime,.91,0.)*jewelTint*.26;
    vec3 rimLow=(relief*.115+metal*.022)*prism;
    color=kiraScreen(color,mask*(silkLow+dustLow+rimLow));
  #endif
#endif
    float rail=lineAt(edge-.015,.0022);
  #if BACK_LEVEL == 1
    float glint=(rake-.06)/.075;
    float wide=exp(-pow((rake+.08)/.24,2.));
    float viewGate=.20+.80*smoothstep(.035,.32,length(uTilt));
    // Offset the three emblem blades without changing their printed silhouette.
    float sector=floor((atan(q.y,q.x)+3.141593)/2.094395);
    vec3 diePrism=titaniumFoilHue(uTilt.x*.9+rake*.72+sector*.13);
    float dieBeam=exp(-pow((rake-.06+sector*.045)/.12,2.));
    float emblemArea=(1.-smoothstep(.25,.34,abs(q.x)))*(1.-smoothstep(.31,.42,abs(q.y)));
    float die=metal*emblemArea;
    vec3 plateFoil=(1.-metal)*prism*wide*(.075+.035*brush);
    vec3 dieFoil=die*diePrism*(.025+.30*dieBeam);
    vec3 lipFoil=(rail+relief*emblemArea*.26)*prism*(.025+.24*exp(-glint*glint));
    color=kiraScreen(color,mask*viewGate*(plateFoil+dieFoil+lipFoil)+rail*silver*slash*.12);
  #else
    color=kiraScreen(color,prism*rail*mask*(BACK_LEVEL == 3 ? .09 : .07)+prism*rail*mask*((BACK_LEVEL == 3 ? .12 : .20)*exp(-abs(rake)*15.)));
  #if BACK_LEVEL == 2
    vec2 plate=abs(vec2(uv.x,1.-uv.y)*vec2(640.,896.)-vec2(320.,836.))-vec2(163.,19.);
    float plateEdge=max(max(plate.x,plate.y),(plate.x+plate.y+8.)*.7071);
    color=kiraScreen(color,prism*lineAt(plateEdge+1.,1.05)*mask*(.22+.24*cos(rake*9.)*cos(rake*9.)));
  #endif
  #endif
#if BACK_LEVEL != 1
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
#endif
  }
#endif
#if BACK_DETAIL == 1
  // A stationary stripbox crosses the actual printed die as the model passes beneath it.
  if (uInspectionLight > 0.) {
    float broad = exp(-12.*vInspectionStrip*vInspectionStrip);
    float sharp = exp(-24.*abs(vInspectionStrip));
  #if BACK_LEVEL == 0
    vec3 bounce = vec3(.78,.83,.89)*sharp*(.09*relief+.18*lineAt(edge-.014,.004));
  #elif BACK_LEVEL == 1
    vec3 bounce = silver*(broad*(.065+.024*grain)+sharp*(.35*metal+.09*relief));
  #elif BACK_LEVEL == 2
    // Reuse the record's registered groove reflections, with a narrow catch on the rails.
    vec3 bounce = (max(color-ink,vec3(0.))*1.45 + vec3(.09)*m.g)*broad + silver*.24*sharp*relief;
  #elif BACK_LEVEL == 3
    vec3 bounce = champagneFace*(.15*metal+.28*relief+.19*m.g)*sharp
                + vec3(.15,.045,.20)*broad*(.4+crystal.x)*(1.-m.a)*(1.-metal);
  #else
    float tooling=texture2D(machiningMap,uv).a;
    vec3 bounce = vec3(.86,.90,.96)*(.34*metal+.26*relief)*sharp*tooling;
  #endif
    color += uInspectionLight*bounce;
  }
#endif
  gl_FragColor=vec4(max(color,vec3(0.)),1.);
  #include <colorspace_fragment>
}
`;function gg(t,e){let n=new Fo(t.data,t.width,t.height,zi);return n.flipY=!0,n.minFilter=hs,n.magFilter=oi,n.generateMipmaps=!0,n.anisotropy=e,n.needsUpdate=!0,n}function Oy(t,e,n,i,s,r){return new Bt({name:"CardBackHoloShader",defines:{BACK_LEVEL:n,BACK_DETAIL:Number(s)},uniforms:{baseMap:t,backMaskMap:{value:e},...r&&{machiningMap:{value:r}},uRarityLevel:{value:n},uTime:i,uIsFoil:{value:0},uFoilSweep:{value:1},uFoilCue:{value:0},uInspectionLight:{value:0}},vertexShader:tA,fragmentShader:nA,toneMapped:!1})}function zy(t,e,n,i,s){t.onBeforeCompile=r=>{r.uniforms.uBackTime=e.uTime,r.uniforms.uIsFoil=e.uIsFoil,r.uniforms.uFoilSweep=e.uFoilSweep,r.uniforms.uBackSize={value:new Fe(i,s)},r.vertexShader=`varying vec2 vBackCoord; varying vec3 vBackView; uniform vec2 uBackSize;
`+r.vertexShader,r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBackCoord=vec2(-position.x,position.y)/uBackSize;
      vec3 e=normalize(-modelViewMatrix[3].xyz);
      vBackView=vec3(-dot(e,normalize(modelViewMatrix[0].xyz)),dot(e,normalize(modelViewMatrix[1].xyz)),-dot(e,normalize(modelViewMatrix[2].xyz)));`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vBackCoord; varying vec3 vBackView; uniform float uBackTime;
      #define KIRA_CLOCK uBackTime
      #define KIRA_UR ${+(n===4)}
      ${Ua}
      ${n===1?Ny:""}
      ${n===4?By:""}`),r.fragmentShader=r.fragmentShader.replace("#include <metalnessmap_fragment>",`
      #include <metalnessmap_fragment>
      float rimSlash;
      float rimCoat=kiraSweepMask(vec2(-vBackCoord.x,vBackCoord.y)+.5,rimSlash);
      #if KIRA_UR == 1
      float frontLip=1.-smoothstep(-.04,.30,vBackView.z);
      rimCoat*=frontLip;
      rimSlash*=frontLip;
      #endif
      roughnessFactor=mix(roughnessFactor,.18,rimCoat);
      metalnessFactor=mix(metalnessFactor,.94,rimCoat);
    `),r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
      float back=smoothstep(-.04,.30,vBackView.z);
      float studio=dot(outgoingLight,vec3(.2126,.7152,.0722));
      #if KIRA_UR == 1
      float edgeTime=uBackTime*mix(${jr},1.,back);
      vec2 breath=mix(vec2(.026*sin(edgeTime*.56),.018*sin(edgeTime*.41)),.025*vec2(sin(edgeTime*.58),sin(edgeTime*.43)),back);
      vec2 panel=mix(vBackCoord*vec2(-1.,1.),vBackCoord,back);
      vec2 tilt=mix(vBackView.xy*vec2(-1.,1.),vBackView.xy,back)+breath;
      float gate=mix(frontOpalGate(panel+.5,tilt,edgeTime),opalGate(panel+.5,tilt,edgeTime),back);
      vec3 hue=opalSpectrum(dot(panel+.5,vec2(1.79,1.16))+dot(tilt,vec2(1.21,-.78))+.12*sin(edgeTime*.57));
      vec3 plat=mix(vec3(.78,.81,.87),vec3(.92,.93,.96),clamp(.5+.5*studio,0.,1.));
      vec3 urHue=mix(plat,hue,1.-back);
      vec3 silver=mix(vec3(.86,.88,.92),urHue,gate*.94);
      outgoingLight=silver*(.72+.33*studio/(.84+studio))+
                    vec3(.12)*back*perimeterGlint(vBackCoord,uBackTime);
      #endif
      ${n===2?`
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
      ${n===1?`
      vec3 titanium=mix(vec3(.71,.76,.83),titaniumFoilHue(vBackView.x),beam*.24);
      mirror=mix(mirror,titanium*(.70+.24*studio/(.39+studio)),back);
      rimSlash*=1.-back;`:""}
      ${n===2||n===3?"rimSlash*=1.-back;":""}
      outgoingLight=mix(outgoingLight,mirror,rimCoat*.89)+kiraSlash(panelUV,rimSlash);
      ${n===2||n===3?`
      float backLip=smoothstep(0.,.40,vBackView.z);
      float value=dot(outgoingLight,vec3(.2126,.7152,.0722));
      ${n===2?"outgoingLight=mix(outgoingLight,vec3(value),backLip*(1.-rimCoat));":`vec3 backSteel=mix(vec3(.012,.010,.018),vec3(.49,.45,.38),smoothstep(.10,1.2,value));
           outgoingLight=mix(outgoingLight,backSteel,backLip*(1.-rimCoat));
           // A long bevel can reflect the studio light along its entire length at grazing angles.
           // Keep that reflection on the metal, below the stage bloom threshold.
           outgoingLight/=max(1.,max3(outgoingLight));`}`:""}
      #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"card-kira-bevel-"+n}function ar(t,e,n=!1){let i=new Cn(t);return i.colorSpace=n?Bs:an,i.premultiplyAlpha=n,i.anisotropy=e.anisotropy||1,i.minFilter=hs,i.magFilter=oi,i}function Ad(t,e){let n=t.userData.cancelPrint;t.userData.cancelPrint=()=>{n?.(),e.dispose()},t.userData.printReady=Promise.all([t.userData.printReady,e.ready?.()])}function sA(t,e,n,i,s=1024){let r,a=e.sheet(n,i,s,()=>{r&&(r.needsUpdate=!0)});return Ad(t,a),r=ar(a.canvas,e),r}function qy(t,e){let n=new Map,i={value:0};return{time:i,material(s,r,a){let o=s.mystery?0:cn(s),{canvas:l}=t.sheet("back",s,o>=3?r:Math.min(r,2048)),c=n.get(o);if(c?.baseMap.value.image!==l){let u=ar(l,t);if(o>=3&&(u.anisotropy=e),u.userData.sharedCardBack=!0,c)c.baseMap.value.dispose(),c.baseMap.value=u;else{let d=o===4?Cx():o>=2?Ex(o):null;c={baseMap:{value:u},mask:gg(t.backMask(o),u.anisotropy),machining:d?gg(d,u.anisotropy):null,materials:[]},o===3&&(c.mask.userData.sharedCardBack=!0,c.machining.userData.sharedCardBack=!0),n.set(o,c)}}let f=Number(a),h=c.materials[f];return h||(h=Oy(c.baseMap,c.mask,o,i,f,c.machining),h.userData.sharedCardBack=!0,c.materials[f]=h),h},dispose(){for(let{baseMap:s,mask:r,machining:a,materials:o}of n.values()){for(let l of o)l?.dispose();s.value.dispose(),r.dispose(),a?.dispose()}n.clear()}}}var vg,xg,Gy;function rA(t,e,n,i,s,r,a,o,l,c){let f={uTime:{value:0},uRarityLevel:{value:i},flash:{value:0},uSkillSweep:{value:0},uSkillWeight:{value:1},seed:{value:ms(n.id)%113},uIsFoil:{value:+(!n.mystery&&!!n.isFoil)},uFoilSweep:{value:r},uStatPulse:{value:0},uFusionFlash:{value:0},uAscendProgress:{value:0},uMaxArrival:{value:+!!n.isMaxBreakNow},uRevealInk:{value:+!!n.revealInk},uNameSpan:{value:new Fe(0,1)},uKiraArrival:{value:0},uNewPulse:{value:0},kiraPrint:{value:null}},h=!n.mystery&&(n.revealInk||l==="reveal"&&n.isFoil);if(!o&&f.uIsFoil.value||h){let u=Sy(n,i,s,r);f.uNameSpan.value.fromArray(u.nameSpan);let d=ar(u.canvas,e,!0);f.kiraPrint.value=d,t.userData.paintFoil=(p,g)=>{u.paint(p,g)&&(d.needsUpdate=!0)}}if(o){let u=e.sheet(h?"flat-reveal-front":"flat-front",n,s,()=>{d.needsUpdate=!0});Ad(t,u);let d=ar(u.canvas,e);if(!l){let g=new Gt({map:d,toneMapped:!1});return g.uniforms=f,g}f.face={value:d};let p={CARD_RANK:i};return h&&(p.COMPACT_REVEAL_INK=1),l==="display"&&(p.COMPACT_DISPLAY=1),new Bt({defines:p,uniforms:f,vertexShader:Ly,fragmentShader:Dy})}if(i<2)if(n.mystery)f.face=e.cardBacks.material(n,s,!1).uniforms.baseMap;else{let u=a??e.sheet("webgl-front",n,s,()=>{f.face.value.needsUpdate=!0,f.spotPlate&&(f.spotPlate.value.needsUpdate=!0)});Ad(t,u),f.face={value:ar(u.canvas,e)},u.spotPlate&&(f.spotPlate={value:ar(u.spotPlate,e,!0)})}else{let u=[],d=new ht,p=a??e.sheet("layers",n,s,()=>{for(let v of u)v.needsUpdate=!0;if(d.set(p.layers.accentColor),i===4&&p.layers.featureCenter){let{x:v,y:m,rx:_,ry:M}=p.layers.featureCenter;f.uFeatureCenter.value.set(v,1-m,_,M)}i>=3&&(f.uSeparateSubject.value=Number(p.layers.hasSubject))},void 0,{deferRegistration:c});Ad(t,p);let g=(v,m,_)=>{let M=ar(m,e,_);u.push(M),f[v]={value:M}};if(d.set(p.layers.accentColor),f.accent={value:d},g("hud",p.layers.hud,!0),g("subject",p.layers.subject,!0),i>=3&&(g("scenePrint",p.layers.scene),f.uSeparateSubject={value:Number(p.layers.hasSubject)}),i===3){g("ssrRegistration",p.layers.ssrGuide,!0);let v=m=>m.map(_=>{let M=ar(_,e,!0);return M.wrapS=M.wrapT=_r,M});vg??=v(h0()),xg??=v(u0()),f.ssrFirstStars={value:vg[0].clone()},f.ssrSecondStars={value:vg[1].clone()},f.ssrGildedFirst={value:xg[0].clone()},f.ssrGildedSecond={value:xg[1].clone()}}if(i===4){f.uUrCharge={value:0};let v=p.layers.featureCenter||{x:.5,y:.3,rx:.082,ry:.057};f.uFeatureCenter={value:new hn(v.x,1-v.y,v.rx,v.ry)},g("subjectFoil",p.layers.subjectFoil,!0),f.numberPrint={value:ar(p.layers.numberPlate,e,!0)},f.uNumberUv={value:new hn().fromArray(dy)},Gy??=ar(W0(),e,!0),f.bezelPrint={value:Gy.clone()}}}return new Bt({name:["Printed Card","Printed Card","Printed Card","Champagne Violet Relief","Holographic Diffraction Foil"][i],defines:{CARD_RANK:i},uniforms:f,vertexShader:Iy,fragmentShader:i<2?ky:Fy})}function Za(t,e={},{printWidth:n=t.detailWidth,backFacing:i=!1,fullBack:s=!0,sweep:r=1,foilCue:a=!1,frontSheet:o,newBadge:l=e.newBadge,deferFront:c=!1,flatFront:f=!1,compactEffects:h,deferRegistration:u=!1}={}){let d=new Ft,p=Zc,g=jc,v=.065,m=e.mystery?0:cn(e),_=m===0?{color:2434860,metalness:0,roughness:.93}:m===1?{color:7964310,metalness:.76,roughness:.46}:{color:14278375,metalness:.83,roughness:.37},M=new er({..._,clearcoat:m===0?0:.33,clearcoatRoughness:.32,iridescence:m===3?.56:0,iridescenceIOR:1.42,iridescenceThicknessRange:[150,465]}),{face:x,rim:E}=Cy(p,g,v,t.touchStage.matches);dn(d,E,M).castShadow=!0;let w;function b(){if(w)return;w=rA(d,t,e,m,n,r,o,f,h,u);let{uIsFoil:S}=w.uniforms;if(!f&&(m>=2||S.value)&&zy(M,w.uniforms,m,p,g),!f&&m===4){let P=[-.045,0,.028,.042],k=["Scene","Bezel","Character Glints","Foreground and HUD"];P.forEach((F,I)=>{let U=I===0?w:new Bt({vertexShader:w.vertexShader,fragmentShader:w.fragmentShader,uniforms:w.uniforms,transparent:!0,depthWrite:!1});U.name="UR "+k[I],U.defines={CARD_RANK:4,UR_LAYER:I,UR_DEPTH:F.toFixed(3)},dn(d,x,U,0,0,F).castShadow=I===1})}else dn(d,x,w).castShadow=!0;if(l){let P=new Cn(fg());P.colorSpace=an,P.minFilter=P.magFilter=oi,P.generateMipmaps=!1,P.repeat.x=1/21;let k=p*.32,F=k/ug,I=dn(d,new Wt(k,F),new Gt({map:P,alphaTest:.5}),p*(.11-.5),g*(.5- -.005),m===4?.065:.023);I.onBeforeRender=()=>{P.offset.x=cg(t.cardBacks.time.value)/21}}d.userData.surface=w.uniforms}c?d.userData.mountFront=b:b();let T=dn(d,x,M);T.quaternion.set(0,1,0,0),T.castShadow=!0;function y(){T.material=t.cardBacks.material(e,n,s),T.onBeforeRender=()=>{let S=T.material;S.uniforms.uIsFoil.value=w?.uniforms.uIsFoil.value??+(!e.mystery&&!!e.isFoil),S.uniforms.uFoilSweep.value=w?.uniforms.uFoilSweep.value??r,S.uniforms.uFoilCue.value=Number(a),S.uniforms.uInspectionLight.value=d.userData.inspectionLight??0,S.uniformsNeedUpdate=!0}}return!s&&!i&&!e.mystery?d.userData.mountBack=y:y(),d.userData.card=e,d}function Sg(t,e){let n=t?.userData.surface.uFoilSweep;!n||n.value===e||(n.value=e,t.userData.paintFoil?.(e))}var Hy=new W,aA=new W;function Xy(t,e,n){n.getWorldPosition(Hy),t.traverseVisible(i=>{let s=i.userData;if(s.surface){let r=s.surface,a=r.uRarityLevel.value===0&&r.uIsFoil.value<.5&&r.uFoilSweep.value>=1&&!(r.uKiraArrival.value>0&&r.uKiraArrival.value<1);r.uTime.value=a?0:e}s.mountBack&&i.worldToLocal(aA.copy(Hy)).z<0&&(s.mountBack(),delete s.mountBack)})}function yg(t,e){return 1-Math.abs(t*e%1*2-1)}function or(t,e,n){let i=t*2-1,s=e*2-1,r=Math.max(0,1-Math.abs(e-Si)/.014),a=i*(fi*.5-.021*(1-s*s)-r*.048),o=Math.min(e,1-e),l=e===1?yg(t,43)*.045:e===0?-yg(t,43)*.032:0,c=Math.max(0,1-Math.abs(e-Si)/.012)*(yg(t,28)*.023+Math.sin(t*14)*.01),f=s*is*.5+l+c,h=Math.pow(Math.max(0,Math.sin(Math.PI*t)*Math.sin(Math.PI*e)),.57),u=1-Math.min(1,Math.exp(-o*27)),d=Math.exp(-Math.pow((Math.abs(i)-.76-.092*Math.sin(9*e+n))*14,2))*.044,p=Math.exp(-Math.pow((Math.abs(i)-.48-.38*Math.cos(5*e))*19,2))*.028,g=Math.sin(e*58+Math.cos(i*19))*Math.pow(Math.abs(i),2.7)*.018,v=Math.max(0,1-o/.084),m=.008*Math.cos(t*Math.PI*108),_=.025+v*m+(1-v)*(h*.201-(d+p-g)*u);return[a,f,n*Math.max(.012,_)]}var $y=[or(0,Si,1),or(1,Si,1),or(.5,1,1),or(.5,0,1)];function Wy(t,e,n,i){let s=i?68:129,r=Math.max(6,Math.round((e-t)*(i?32:94))),a=[],o=[],l=[];for(let f=0;f<=r;f++)for(let h=0;h<=s;h++){let u=h/s,d=t+(e-t)*f/r;a.push(...or(u,d,n)),o.push(n>0?u:1-u,d)}for(let f=0;f<r;f++)for(let h=0;h<s;h++){let u=f*(s+1)+h,d=u+1,p=u+s+1,g=p+1;n>0?l.push(u,d,p,d,g,p):l.push(u,p,d,d,p,g)}let c=new Ot;return c.setAttribute("position",new At(a,3)),c.setAttribute("uv",new At(o,2)),c.setIndex(l),c.computeVertexNormals(),c}function oA(t,e){let n=[],i=[],s=[];function r(l){let c=n.length/3;for(let[f,h]of l)n.push(...or(f,h,1),...or(f,h,-1)),t===Si&&s.push(f,f);for(let f=0;f+1<l.length;f++){let h=c+f*2;i.push(h,h+1,h+2,h+1,h+3,h+2)}}for(let l of[0,1])r(Array.from({length:65},(c,f)=>[l,t+(e-t)*f/64]));for(let l of[t,e])l!==Si&&r(Array.from({length:130},(c,f)=>[f/129,l]));let a=e===Si?-1:1;for(let l of[1,-1]){let c=n.length/3;for(let f=0;f<=129;f++){let[h,u,d]=or(f/129,Si,l);if(n.push(h,u,d,h,u+a*.045,d*.83),t===Si&&s.push(f/129,f/129),f<129){let p=c+f*2;i.push(p,p+1,p+2,p+1,p+3,p+2)}}}let o=new Ot;return o.setAttribute("position",new At(n,3)),o.setIndex(i),o.computeVertexNormals(),s.length&&(o.userData.sealColumns=s),o}function Yy(t){let e=(Si-.5)*is,n=new Map,i=t.children.map(({geometry:o})=>{let l=o.getAttribute("position"),c=o.getAttribute("uv"),f=l.array.slice(),h=o.userData.sealColumns??Float32Array.from({length:l.count},(u,d)=>c?l.getZ(d)>0?c.getX(d):1-c.getX(d):l.getX(d)/fi+.5);for(let u of h)n.set(u,null);return l.setUsage(Vi),{geometry:o,position:l,base:f,columns:h}}),s=0,r=0,a=0;return o=>{if(!(o.progress===s&&o.direction===r&&o.strength===a)){s=o.progress,r=o.direction,a=o.strength;for(let l of n.keys())n.set(l,gd(l,o));for(let{geometry:l,position:c,base:f,columns:h}of i){for(let u=0;u<c.count;u++){let{offset:d,rise:p,depth:g,sin:v,cos:m}=n.get(h[u]),_=u*3,M=f[_+1]-e;c.setXYZ(u,f[_]+d*fi+M*v,e+p*fi+M*m,f[_+2]+g*fi)}c.needsUpdate=!0,l.getAttribute("normal")&&l.computeVertexNormals()}}}}var Mg=new Map;function pl(t,e,n=!1,i){let s=new Ft,r=new Ft,a=new Ft;s.add(r,a);let o=sA(s,t,"pack",{seriesId:e,packSeries:i},n?512:1024),l=new er({map:o,color:16777215,metalness:.47,roughness:.31,clearcoat:.79,clearcoatRoughness:.22,iridescence:.28,iridescenceIOR:1.48,iridescenceThicknessRange:[170,455]}),c=new er({map:o,color:16777215,metalness:.27,roughness:.34,clearcoat:.46,emissive:2760192,emissiveIntensity:.42}),f=new er({color:12897495,metalness:.89,roughness:.31,clearcoat:.3,side:on}),h=new Ri({color:2567217,metalness:.74,roughness:.3});Mg.has(n)||Mg.set(n,[[0,Si],[Si,1]].map(([u,d])=>({front:Wy(u,d,1,n),back:Wy(u,d,-1,n),edge:oA(u,d)})));for(let[u,[d,p]]of[[r,l],[a,c]].entries()){let{front:g,back:v,edge:m}=Mg.get(n)[u],_=dn(d,g.clone(),p);_.castShadow=!0,dn(d,v.clone(),f),dn(d,m.clone(),f)}og(r,1.93,.026,.16,.011,h,0,1.18,0,.003);for(let u of[.033,.963]){let d=[];for(let g=0;g<54;g++){let v=(g+.5)/54,m=or(v,u-.026,1),_=or(v,u+.025,1);m[2]+=.002,_[2]+=.002,d.push([m,_])}let p=aa(u>.5?a:r,d,u>.5?13933312:6910850,.44);u>.5&&(p.geometry.userData.sealColumns=d.flatMap((g,v)=>Array(2).fill((v+.5)/d.length)))}return og(r,.145,2.55,.018,.015,h,.17,-.09,-.206,.006),{pack:s,lower:r,strip:a}}function Ed(t,e=1){let n=t*.75,i=.5*e;return{yaw:Math.sin(n*.85)*.56*i,pitch:(Math.cos(n*.6)*.09-.03)*i,roll:(.055+Math.sin(n*.69)*.035)*i,bob:Math.sin(n*.81)*.045*i}}function Ky(t){let e=document.createElement("canvas");e.setAttribute("aria-label","\u5361\u5305\u9884\u89C8"),e.setAttribute("role","img");let n=e.getContext("webgl2",{alpha:!0,antialias:!0}),i=n?new Jo({canvas:e,context:n,alpha:!0,antialias:!0}):null,s=new wr,r=new Ft,a=new ti(26,1,.1,30),o=Sd(),l=i&&Td(i),c=0,f,h=0,u=null,d=0,p=!1,g=0,v=0;if(i){let w=matchMedia("(pointer: coarse), (max-width: 700px)").matches;i.setPixelRatio(Math.min(window.devicePixelRatio||1,w?1.25:2)),s.environment=l.texture;let b=new Ar(16054527,2.12);b.position.set(-3,4,5),s.add(r,b),t.replaceChildren(e)}function m(){if(!g||!v)return;let{yaw:w,pitch:b,roll:T,bob:y}=Ed(d,1);if(i)r.rotation.set(b,w,T,"YXZ"),r.position.y=y,i.render(s,a);else if(f){let S=-y*v*.85/is;f.canvas.style.transform=`translateY(${S}px) rotate(${-T}rad) scale(${Math.cos(w)}, ${Math.cos(b)})`}}let _=new ResizeObserver(()=>{if(g=t.clientWidth,v=t.clientHeight,i&&g&&v){let w=Math.max(is*.59,1.3*v/g);a.aspect=g/v,a.position.z=w/Math.tan($o.degToRad(a.fov/2)),a.updateProjectionMatrix(),i.setSize(g,v,!1)}m()});_.observe(t);function M(w){u!==null&&(d+=Math.min(.2,(w-u)/1e3)),u=w,m(),h=requestAnimationFrame(M)}function x(){p&&!document.hidden?h||(h=requestAnimationFrame(M)):(cancelAnimationFrame(h),h=0,u=null,p&&!document.hidden&&m())}let E=new IntersectionObserver(([w])=>{p=w.isIntersecting,x()});return E.observe(t),document.addEventListener("visibilitychange",x),{async show(w){let b=++c,T;if(i){Ui(r);let{pack:S}=pl(o,w.id,!0,w);r.add(S),T=S.userData.printReady.then(([,P])=>P.every(Boolean))}else f?.dispose(),f=o.sheet("pack",{seriesId:w.id,packSeries:w},512),f.canvas.className="paper-pack-preview",f.canvas.setAttribute("role","img"),f.canvas.setAttribute("aria-label","\u5361\u5305\u9884\u89C8"),t.replaceChildren(f.canvas),T=f.ready().then(S=>S.every(Boolean));let y=await T;if(b===c&&(m(),!y))throw new Error("\u5C01\u9762\u9884\u89C8\u52A0\u8F7D\u5931\u8D25")},dispose(){c++,cancelAnimationFrame(h),_.disconnect(),E.disconnect(),reduced.removeEventListener("change",x),document.removeEventListener("visibilitychange",x),Ui(r),f?.dispose(),o.dispose(),l?.dispose(),i?.dispose(),i?.forceContextLoss(),t.replaceChildren()}}}var ja=t=>t==="relay",lA=t=>t.rarity==="N"||t.rarity==="R",cA=t=>t.rarity==="SSR"||t.rarity==="UR";var Zy={daily:"\u65E5\u5E38\u7684\u9006\u88AD",festival:"\u76DB\u5178\u4F59\u97F5",armored:"\u706B\u529B\u538B\u5236",awakened:"\u4E56\u79BB\u9886\u57DF"};function wg(t){let e=[];function n(a,o,l,c=l.length,f=2,h=""){c&&e.push({id:a,name:o,members:l.map(u=>u.id),level:c,required:f,detail:h,active:c>=f})}for(let[a,o]of Object.entries(Zy))n(a,o,t.filter(l=>l.lineage===a));if(t.length<=3){let a=new Set(t.map(f=>f.classId));n("balanced","\u4E09\u8272\u5747\u8861",t,a.size,3);let o=[];for(let f of a){let h=t.filter(u=>u.classId===f);h.length>o.length&&(o=h)}n("specialist","\u540C\u9636\u7279\u5316",o,o.length,3,o[0]?.classId);let l=Math.min(2,t.filter(lA).length),c=Number(t.some(cA));n("ace","\u738B\u724C\u5E26\u5947\u5175",t,l+c,3,`N/R ${l}/2 \xB7 SSR/UR ${c}/1`)}for(let a of new Set(t.map(o=>o.characterId))){let o=t.filter(l=>l.characterId===a);n("parallel","\u5E73\u884C\u81EA\u6211",o,new Set(o.map(l=>l.formPrefix)).size,2,o[0].characterName)}let i=new Set,s=0,r="";for(let a of new Set(t.flatMap(o=>o.characterTraits||[]))){let o=t.filter(c=>c.characterTraits?.includes(a)),l=new Set(o.map(c=>c.characterId)).size;if(l>s&&(s=l,r=a),l>=2)for(let c of o)i.add(c)}return n("partners","\u9ED8\u5951\u642D\u6863",[...i],s,2,r),e}function jy(t){let e=wg(t).filter(i=>i.active).map(({id:i,name:s,level:r,members:a})=>({id:i,name:s,level:r,members:a})),n=e.find(i=>i.level===3&&(i.id in Zy||i.id==="parallel"));return{bonds:e,bonusPercent:Math.min(3,e.length)*15,burst:n?.id||null}}var ml={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var as=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},fA=new Ea(-1,1,1,-1,0,1),Tg=class extends Ot{constructor(){super(),this.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new At([0,2,0,0,2,0],2))}},hA=new Tg,oa=class{constructor(e){this._mesh=new Ut(hA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,fA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Cd=class extends as{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Er.clone(e.uniforms),this.material=new Bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new oa(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Jc=class extends as{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Rd=class extends as{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Pd=class{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){let i=e.getSize(new Fe);this._width=i.width,this._height=i.height,n=new Zn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Oi}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cd(ml),this.copyPass.material.blending=Ds,this.clock=new _c}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let n=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Jc!==void 0&&(a instanceof Jc?i=!0:a instanceof Rd&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){let n=this.renderer.getSize(new Fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Id=class extends as{constructor(e,n,i=null,s=null,r=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ht}render(e,n,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Jy={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ht(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var gl=class t extends as{constructor(e,n=1,i,s){super(),this.strength=n,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Fe(e.x,e.y):new Fe(256,256),this.clearColor=new ht(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Zn(r,a,{type:Oi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let h=new Zn(r,a,{type:Oi});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let u=new Zn(r,a,{type:Oi});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Jy;this.highPassUniforms=Er.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Bt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Fe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Er.clone(ml.uniforms),this.blendMaterial=new Bt({uniforms:this.copyUniforms,vertexShader:ml.vertexShader,fragmentShader:ml.fragmentShader,blending:Mi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ht,this._oldClearAlpha=1,this._basic=new Gt,this._fsQuad=new oa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Fe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,n,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Bt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Fe(.5,.5)},direction:{value:new Fe(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Bt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};gl.BlurDirectionX=new Fe(1,0);gl.BlurDirectionY=new Fe(0,1);var Qc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ld=class extends as{constructor(){super(),this.uniforms=Er.clone(Qc.uniforms),this.material=new gc({name:Qc.name,uniforms:this.uniforms,vertexShader:Qc.vertexShader,fragmentShader:Qc.fragmentShader}),this._fsQuad=new oa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Qt.getTransfer(this._outputColorSpace)===gn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Vh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Hh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Xh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$h?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===qh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ag=.21/2.04,Qy=3;function eM(t,e=!1,n=!1){let i=e?3:4,s=Math.ceil(t/i),r=e?3.65:3.9;return{mobile:e,short:n,columns:i,rows:s,pitch:r,scale:e?.87:.81,lift:e?.08:0,width:e?6.66:9.26,height:n?5.8:e?4.22+(Qy-1)*r:6.05}}function tM(t,e,n){let i=Math.min(e/t.width,n/t.height),s=t.mobile&&!t.short?Math.max(0,t.rows-Qy)*t.pitch:Math.max(0,4.22+(t.rows-1)*t.pitch-n/i),r=t.mobile?s:Math.max(0,t.rows-1)*t.pitch;return{unit:i,top:s/2,overflow:Math.ceil(r*i)}}function Eg(t,e){let n=.3,i=t.map(({id:s})=>({id:s,amount:+(s===e),from:0,pulse:0}));return{entries:i,isAnimating:()=>n<.3,select(s){if(s!==e){e=s,n=0;for(let r of i)r.from=r.amount}},update(s,r){if(n===.3)return!1;n=r?.3:Math.min(.3,n+s);let a=n/.3;for(let o of i){let l=o.id===e;o.amount=tn(o.from,Number(l),Zt(a)),o.pulse=l&&a<1?Math.sin(Math.PI*a):0}return!0}}}function Cg(t,{amount:e,pulse:n}){return{lift:t.lift+.2*e+.12*n,scale:t.scale+.04*e+.02*n,rimScale:1+.08*n,rimOpacity:Math.max(e,n*.82)}}function Dd(t,e,n,i=3.9){let s=Math.min(n,e-t*n);return{size:s,width:s*2.04+.1,y:((Math.ceil(e/n)-1)/2-t)*i-1.42}}function uA(t,e,n,i,s){let r=Dd(e,n,i,s),a=r.width,o=.9,l=.14,c=$n(1024,256),f=c.getContext("2d");f.fillStyle="#302441",f.fillRect(0,0,1024,192),f.fillStyle=Lt,f.fillRect(0,192,1024,64),f.fillStyle=hl,f.fillRect(0,192,1024,8),f.fillStyle=ci,f.fillRect(0,238,1024,18);for(let M=0;M<r.size;M++){let x=(.5+(M-(r.size-1)/2)*2.04/a)*1024;f.save(),f.translate(x+8,104),f.scale(1024/a*.96,63);let E=f.createRadialGradient(0,0,.05,0,0,1);E.addColorStop(0,"#100c1eb0"),E.addColorStop(.4,"#100c1e60"),E.addColorStop(1,"#100c1e00"),f.fillStyle=E,f.fillRect(-1,-1,2,2),f.restore()}let h=new Cn(c);h.colorSpace=an;let u=[[-a/2+l,-o/2],[a/2-l,-o/2],[a/2,-o/2+l],[a/2,o/2-l],[a/2-l,o/2],[-a/2+l,o/2],[-a/2,o/2-l],[-a/2,-o/2+l]],d=[],p=[],g=(M,x,E,w,b)=>{d.push(M,x,E),p.push(w,b)},v=([M,x])=>g(M,0,x,M/a+.5,.25+(.5-x/o)*.75);for(let M=0;M<8;M++){let x=u[M],E=u[(M+1)%8];v([0,0]),v(E),v(x);for(let[w,b,T]of[[x,0,.25],[E,0,.25],[x,-.12,0],[E,0,.25],[E,-.12,0],[x,-.12,0]])g(w[0],b,w[1],w[0]/a+.5,T)}let m=new Ot;m.setAttribute("position",new At(d,3)),m.setAttribute("uv",new At(p,2));let _=new Ut(m,new Gt({map:h,side:on,toneMapped:!1}));return _.position.y=r.y,_.rotation.set(.35,0,Math.atan(Ag)),t.add(_),_}function nM(t,e,n,i,s){let{columns:r,pitch:a}=i,o=Eg(e,n),l=Array.from({length:i.rows},(u,d)=>uA(t,d,e.length,r,a)),c=e.map((u,d)=>{let p=Math.floor(d/r),g=Dd(p,e.length,r).size,v=new Gt({color:hl,transparent:!0,opacity:+(u.id===n),depthWrite:!1,toneMapped:!1}),m=new Ut(new Wt(1.22,.09),v);return m.position.set((d%r-(g-1)/2)*2.04,-.055,.456),l[p].add(m),{mark:m}}),f=[];function h(){f.forEach((u,d)=>{let p=s(d,-1,e.length,r,a),{amount:g,pulse:v}=o.entries[d],{lift:m,scale:_,rimScale:M,rimOpacity:x}=Cg(i,o.entries[d]),{mark:E,outline:w,rim:b}=c[d];u.position.set(p.x,p.y+m,-.08),u.scale.setScalar(_),E.material.opacity=Math.max(g,v),E.scale.x=1+.24*v,w.visible=g>0,w.material.opacity=g,b.visible=x>0,b.material.opacity=x,b.scale.setScalar(M)})}return{placeItems(u){f!==u&&(f=u,f.forEach((d,p)=>{for(let[g,v,m,_]of[["outline",Lt,.14,-.06],["rim",hl,.24,-.075]]){let M=new Gt({color:v,transparent:!0,depthWrite:!1,toneMapped:!1}),x=new Ut(new Wt(fi+m,is+m),M);x.position.z=_,x.raycast=()=>{},d.add(x),c[p][g]=x}})),h()},select:o.select,isAnimating:o.isAnimating,update(u,d){o.update(u,d)&&h()}}}var Dr=1.9,si=.84,vs=.055,Hs=512,gs=3,iM=[{colors:[[194,208,232]],reach:.06,power:.68,dust:3,rim:"#dee9ff"},{colors:[[89,166,253]],reach:.105,power:.92,dust:8,rim:"#8bc7ff"},{colors:[[156,99,250],[207,145,255]],reach:.16,power:1.13,dust:16,rim:"#bf8aff"},{colors:[[255,168,51],[255,209,103]],reach:.235,power:1.42,dust:28,rim:"#ffba50",burst:{hold:.26,duration:.42,colors:[[255,158,24],[255,221,132],[255,178,44]],angles:[-.22,.03,.24]}},{colors:[[99,221,244],[178,126,254],[251,144,187],[255,194,104]],reach:.3,power:1.65,dust:41,rim:"#ffe1c0",burst:{hold:.62,duration:.8,spread:2.7,colors:[[0,199,255],[255,240,211],[224,21,247]],angles:[-1.27,.02,1.18]}}],la=t=>iM[t]??iM[0],Hn=t=>Math.min(1,Math.max(0,t)),vl=t=>(1-Hn(t/.28))**2;function kd(t,e){if(e||t?.rank!==4||!t.burstAge)return null;let n=(t.burstAge-.065)/.53;return n<=0||n>=1?null:{offset:.04+.47*n,drop:.035+.44*n,power:Hn(n*11)*(1-n)*vl(t.exit)}}function dA(t,e,n){let i=new Float32Array(e*n);for(let s=0;s<n;s++){let r=si-(s+.5)/n*(si+vs);for(let a=0;a<e;a++){let o=((a+.5)/e-.5)*t,l=Math.abs(o),c=Hn((t/2-l)/.22)*Math.exp(-l*1.1),f=r-.051-o*.038,h=Math.exp(-Math.abs(f)/(.009+l*.006)),u=Math.exp(-Math.abs(f)/.046-l*1.4),d=.052+l*(.09+.18*l)+.018*Math.sin(o*8),p=(r-d)/(.015+l*.058),g=Math.exp(-p*p)*(.32+.68*Math.cos(4.2*p+4*o)**4);i[s*e+a]=c*(3.6*h+.48*u+1.8*g)*Hn((r+vs)/.034)}}return i}function sM(t,e,n,i){let s=t-e*(i?.39:.32)-(i?Math.abs(n-1)*.13:0);return s>0?Hn(s/.085)*Math.exp(-s*(i&&n===1?8:4.8))*Hn((1-t)*8):0}function Fd(t,e){let n=!e&&la(t.rank).burst;return!n||!t.burstAge||t.burstAge>=n.duration?0:sM(t.burstAge/n.duration,0,1,t.rank===4)}function pA(t,e,n){let i=t.burst?.spread??Dr,s=Gs(7193),r=Array.from({length:27},()=>({x:s(),radius:.003+s()**2*.051,transmission:.16+s()**2*1.2})),a=new Float32Array(Hs);for(let p=0;p<Hs;p++){let g=p/(Hs-1),v=.09;for(let m of r)v+=m.transmission*Math.exp(-(((g-m.x)/m.radius)**2));a[p]=v}let o=e*n,l=new Uint16Array(o*gs),c=new Float32Array(o*gs),f=t.burst?new Float32Array(o*gs):null,h=new Float32Array(n),u=Float32Array.from({length:Hs},(p,g)=>{let v=g/(Hs-1);return Hn((v-.016)/.045)*Hn((.48-v)/.18)*(.5+.5*Math.cos(113*v+Math.sin(21*v)))**4});for(let p=0;p<n;p++){let g=si-(p+.5)/n*(si+vs);h[p]=Math.exp(-Math.abs(g)/.019);for(let v=0;v<gs;v++){let m=Math.max(0,g),_=1+m*(.58+.42*v),M=m*(v-.85)*.19,x=Math.exp(-m/(t.reach*(.76+v*.2)))*Math.exp(Math.min(0,g)/.009)*Hn((si-g)/.14);for(let E=0;E<e;E++){let w=((E+.5)/e-.5)*i;if(f){let P=t.burst.angles[v],k=(v-1)*.155,F=.088+m*(v===1?.13:.23),I=(w-k-P*m)/F,U=Math.cos(I*10+v)*.5+.5,Y=Hn((i/2-Math.abs(w))/.13);f[(p*e+E)*gs+v]=Math.exp(-I*I-m*2.6)*(.6+U**3)*Y*Hn((si-g)/.16)*Math.exp(Math.min(0,g)/.009)}let b=.5+(w-M)/_;if(b<=0||b>=1)continue;let T=Math.round(b*(Hs-1)),y=(p*e+E)*gs+v;l[y]=T;let S=Hn(Math.min(b,1-b)/.018);c[y]=x*S*(.19+a[T]*(.62-v*.12))}}}let d=t.burst?.spread?dA(i,e,n):null;return{origins:l,energy:c,core:h,plumes:f,flare:d,filaments:u}}function mA(){let t=Gs(1231),e=Float32Array.from({length:256},()=>t()),n=new Float32Array(16384);function i(s,r,a){let o=Math.floor(s),l=Math.floor(r),c=s-o,f=r-l,h=c*c*(3-2*c),u=f*f*(3-2*f),d=(p,g)=>e[(p&a)+(g&15)*16];return(d(o,l)*(1-h)+d(o+1,l)*h)*(1-u)+(d(o,l+1)*(1-h)+d(o+1,l+1)*h)*u}for(let s=0;s<128;s++)for(let r=0;r<128;r++)n[s*128+r]=.45+i(r/16,s/8,7)*.62+i(r/4,s/4,15)*.21;return n}function Ud(t=!1){let e=t?176:352,n=Math.round(e*(si+vs)/Dr),i=$n(e,n),s=i.getContext("2d"),r=s.createImageData(e,n),a=new Float32Array(Hs),o=mA(),l=Gs(923),c=Array.from({length:41},()=>({u:l(),phase:l(),speed:.3+l()*.48,size:.45+l()**2*1.1,drift:(l()-.5)*.12,rise:.12+l()*.88})),f=new Float32Array(gs),h=new Float32Array(gs),u=new Float32Array(e),d,p,g,v,m,_,M,x;function E(w,b,T){let y=la(w.rank),{progress:S,direction:P,strength:k,exit:F}=w,I=!T&&y.burst&&w.burstAge>0&&w.burstAge<y.burst.duration?w.burstAge/y.burst.duration:0,U=y.burst?.spread??Dr,Y=T?-1:Math.floor(b*30);if(y===d&&Y===g&&S===v&&F===_&&k===m&&P===M&&I===x)return!1;y!==d&&(p=pA(y,e,n)),d=y,g=Y,v=S,_=F,m=k,M=P,x=I;for(let $=0;$<Hs;$++){let Pe=$/(Hs-1),K=S-(P>0?Pe:1-Pe),ge=y.burst&&!T?1+.34*Math.sin(b*5.1-P*Pe*16)+.18*Math.sin(b*3.8+Pe*31):1;a[$]=Hn(K/.045)*k*ge}let{origins:ce,energy:G,core:de,plumes:Me,flare:ae,filaments:Ve}=p,{colors:Ue}=y,ne=r.data,Se=Math.max(0,Y)/30,ke=Math.floor(Se*4),Ee=Math.floor(Se*12),He=y.power,it=T?0:1-Hn((w.burstAge??0)/.16);if(ae&&I)for(let $=0;$<e;$++){let Pe=Math.abs(($+.5)/e-.5)*2,K=I-.09-Pe*.34;u[$]=K>0?28*Hn(K/.055)*Math.exp(-5.2*K)*Hn((1-I)*7):0}for(let $=0,Pe=0;$<n;$++){let K=de[$],ge=T?He*K:He,R=($+Ee&127)*128,z=Math.max(0,si-($+.5)/n*(si+vs)),X=it*Hn((z-.015)/.09);for(let ie=0;ie<gs;ie++){let fe=.5+.5*Math.cos(Se*4.1-z*12.5+ie*.85);h[ie]=.58*X*fe*fe}if(I)for(let ie=0;ie<gs;ie++)f[ie]=24*sM(I,z,ie,w.rank===4);for(let ie=0;ie<e;ie++,Pe++){let fe=Pe*gs,Te=0,ye=0;for(let vt=0;vt<gs;vt++){let Et=ce[fe+vt],wt=G[fe+vt]*a[Et]*(1+Ve[Et]*h[vt]);Te+=wt,ye+=Et*wt}let D=Pe*4,C=I?f[0]*Me[fe]:0,ee=I?f[1]*Me[fe+1]:0,ve=I?f[2]*Me[fe+2]:0,we=ae&&I?ae[Pe]*u[ie]:0,ue=C+ee+ve+we;if(Te+ue<.002||ge<.002){ne[D+3]=0;continue}let je=ye/Math.max(1e-6,Te)/(Hs-1)*(Ue.length-1),me=Math.min(Ue.length-1,Math.floor(je)),Je=Ue[me],dt=Ue[Math.min(Ue.length-1,me+1)],Le=je-me,We=o[R+(ie+ke&127)],at=Te*ge*(We+K*.48),st=at+ue,tt=Hn((at*.4+K*.74)*Math.min(1,Te)+K*ue*.19);for(let vt=0;vt<3;vt++){let Et=Je[vt]+(dt[vt]-Je[vt])*Le;if(ue){let wt=y.burst.colors,j=ie<e/2?wt[0]:wt[2],ze=Math.min(.95,we*.022),_e=j[vt]+(255-j[vt])*ze;Et=(Et*at+wt[0][vt]*C+wt[1][vt]*ee+wt[2][vt]*ve+_e*we)/st}ne[D+vt]=Et+(255-Et)*tt}ne[D+3]=255*(st/(1+st))}}if(s.putImageData(r,0,0),!T){s.fillStyle=y.rim,s.shadowColor=y.rim,s.shadowBlur=2;for(let $=0;$<y.dust;$++){let Pe=c[$],K=(Pe.phase+Se*Pe.speed)%1,ge=a[Math.round(Pe.u*(Hs-1))];if(!ge)continue;let R=(.5+(Pe.u-.5+Pe.drift*K)/U)*e,z=K*Pe.rise*y.reach*(1.4+F),X=(si-z)/(si+vs)*n;s.globalAlpha=Hn(ge*Math.sin(Math.PI*K)**2*.85),s.beginPath(),s.arc(R,X,Pe.size,0,2*Math.PI),s.fill()}if(I){let $=w.rank===4,Pe=e/U,K=n/(si+vs);s.lineCap="round";for(let ge=0;ge<y.dust;ge++){let R=c[ge],z=I-.2*R.phase;if(z<=0)continue;let X=R.u-.5,ie=X*($?3.6:.56)+R.drift,fe=.28+R.rise*($?.86:.72),Te=e/2+(X*.83+ie*z)*Pe,ye=(si-z*fe+.16*z*z)*K;if(s.strokeStyle=$?X<0?"#64f6ff":"#ff8eff":"#ffcb63",s.globalAlpha=Hn(z*24)*(1-I)*Hn(ye/8)*Hn(Math.min(Te,e-Te)/8),s.lineWidth=R.size,s.beginPath(),s.moveTo(Te-ie*Pe*.025,ye+fe*K*.025),s.lineTo(Te,ye),s.stroke(),$&&ge%3===0){let D=Math.sin(z*16+R.phase*5)**6;s.save(),s.translate(Te,ye),s.rotate(R.phase*4+z*(5+R.speed*9)),s.fillStyle=D>.5?"#fff6ce":s.strokeStyle,s.shadowColor=s.fillStyle,s.shadowBlur=2+D*4,s.beginPath(),s.ellipse(0,0,1+R.size*1.8,.3+D,0,0,2*Math.PI),s.fill(),s.restore()}}}s.globalAlpha=1,s.shadowBlur=0}return!0}return{canvas:i,paint:E}}var gA={saber:"melee",shielder:"melee",ranger:"ranged",caster:"magic",ex:"phase"};function Rg(t){return t.type==="reflect"?"reflect":t.cue?t.cue:["heal","relay","skip"].includes(t.type)?t.type:["burn","mine","poison"].includes(t.type)||t.type==="skill"&&t.text?.includes("\u5EF6\u65F6\u96F7\u5F15\u7206")?"dot":t.type==="overheat"||!(t.damage||t.absorbed||t.type==="dodge")?"status":t.actor===t.target?"dot":t.type==="burst"?"magic":gA[t.actorClass]||"melee"}var aM="#eef4ff",Fr="#ffb830",lr="#4be8c8",Bi="#49d2ff",xs="#ffd24c",hi="#fff6d6",kr="#bcefff",Bd="#eaf8ff",ca=Math.PI*2,Rn=(t,e,n=1)=>[t*Math.cos(e),t*Math.sin(e)*n],xn=(t,e=32,n=0,i=1)=>Array.from({length:e+1},(s,r)=>Rn(t,n+r/e*ca,i)),Ws=(t,e,n=4,i=.31)=>Array.from({length:2*n+1},(s,r)=>Rn(r%2?t*i:t,e+r*Math.PI/n)),ct=(t,e,n,i,s,r=!1)=>t(e,n,i,s,r,!0),gi="#e62e8a",fa="#150628";function Nd(t,e,n,i,s,r=""){let a=i.role==="secondary",o=r==="ex",l=!a&&(n==="SSR"||n==="UR"||n==="burst"),c=o?Lt:i.castStyle==="support"?ln:i.castStyle==="trick"?Xn:s,f=o?gi:Xn,{progress:h,lift:u,weight:d,gesture:p}=e,g=u*d,v=1+(a?.18:.46)*(1-h),m=Math.max(0,(h-.84)/.16)**2;for(let M=0;M<(l||o?2:1);M++){let x=M?-p*.23:l||o?.16*(1-h):0,E=v+.13*M,w=([b,T])=>[b*Math.cos(x)-T*Math.sin(x),b*Math.sin(x)+T*Math.cos(x)];for(let b of[-1,1])for(let T of[-1,1]){let y=b*.83*E,S=T*1.15*E,P=[[y-b*.3,S],[y,S],[y,S-T*.28]].map(w);t(P,M?f:c,.065,g*.46),ct(t,P,o&&M?"#f0c6ff":rn,.018,g*(.48+.39*m))}}let _=.13+.14*(1-h);if(ct(t,[[-_,0],[_,0]],rn,.013,g*(.19+.57*m)),ct(t,[[0,-_],[0,_]],rn,.013,g*(.19+.57*m)),o){let M=.92+.26*(1-h),x=h*1.15,E=xn(M,4,x).map(([w,b])=>[w*.86+b*.14,b*1.12]);t(E,fa,.085,g*.58),ct(t,E,Lt,.024,g*(.62+.35*m)),ct(t,xn(M*.84,4,-x*.8).map(([w,b])=>[w*.86-b*.12,b*1.08]),gi,.018,g*(.54+.38*m)),ct(t,xn(.92+.18*(1-h),36,-h*2.4,.92),Lt,.016,g*(.42+.45*m));for(let w=0;w<4;w++){let b=w*ca/4+x*.5,T=M*1.14,y=M*.82;ct(t,[Rn(T,b),Rn(y,b)],w%2?gi:"#e3b8ff",.022,g*(.45+.5*m))}}if(l&&!o&&ct(t,xn(.83+.24*(1-h),36,-h*3,.86),c,.018,g*(.27+.5*m)),l||o||i.castStyle==="support"){let M=o?l?12:8:l?10:5;for(let x=0;x<M;x++){let E=(h*(o?2.4:2.1)+x*.38197)%1,w=Math.cos(x*2.4+h)*(.64+E*.38),b=-1.07+E*2.24,T=o?xn(.052+.026*m,4,E*5).map(([y,S])=>[w+y,b+S]):Ws(.043+.032*m,E*7).map(([y,S])=>[w+y,b+S]);ct(t,T,o?x%2?gi:"#d29dff":x%2?ln:c,.015,g*Math.sin(E*Math.PI))}}}function Od(t,e,n,i){if(e==="magic"){let s=o=>o.map(([l,c])=>[l*.47,c+l*.15]),r=n*.72,a=Math.max(0,1-Math.abs(1-n)*5);t(s(xn(.71,40)),"#10476b",0,i*.26,!0),ct(t,s(xn(.73,40)),Bi,.025,i),ct(t,s(xn(.53,36)),xs,.016,i*.8),ct(t,s(Ws(.5,r,8,.71)),hi,.016,i*.82);for(let o=0;o<24;o++){let l=o*ca/24+r;ct(t,s([Rn(.62,l),Rn(o%3?.66:.7,l)]),o%3?Bi:hi,.014,i)}ct(t,s(Ws(.24,-r)),hi,.018,i,!0),ct(t,s(xn(.78+.07*a,40)),hi,.022,i*a)}else if(e==="phase"){let s=(l,c)=>l.map(([f,h])=>[f*c+h*.26,h*.5]),r=Math.min(1,.35+n*.75),a=Math.max(0,1-Math.abs(1-n)*4),o=s(xn(.84*r,4,n*.42),1.24);t(o,fa,0,i*.94,!0),t(s(xn(.94*r,4,n*.42),1.28),"#260a47",.082,i*.65),ct(t,o,Lt,.054,i),ct(t,s(xn(.67*r,4,-n*.36),1.08),gi,.034,i),ct(t,s(xn(.44*r,4,n*.65),.92),"#f2d8ff",.018,i*(.75+.25*a)),ct(t,s(Ws(.62*r,n*.9,4,.28),1.15),Lt,.022,i*.86),ct(t,[[-.44*r,.14],[-.15,-.07],[.08,.06],[.42*r,-.15]],"#f0b8ff",.022,i*.88);for(let l of[-1,0,1]){let c=l*.26*r;ct(t,[[c,-.12],[c*.55,-.42-.16*a],[0,-.58-.18*a]],l===0?"#ffe0ff":gi,l===0?.024:.016,i*.84)}a>.01&&ct(t,s(xn(.92+.14*a,4,n*.42),1.28),"#ffe6ff",.026,i*a)}else{let s=[[-.52,.6],[.38,.6],[.62,.34],[.49,-.32],[0,-.71],[-.49,-.32],[-.62,.34],[-.52,.6]];t(s,Lt,0,i*.26,!0),ct(t,s,Fr,.042,i*.74),ct(t,s.map(([r,a])=>[r*.88,a*.88]),rn,.022,i),ct(t,[[-.25,0],[0,.23],[.25,0],[0,-.23],[-.25,0]],rn,.023,i)}}function zd(t,e,n,i,s=1.2){if(e==="ranged"){let r=(a,o)=>{let l=c=>c.map(([f,h])=>[f-a,h]);t(l([[-.79,0],[.1,0]]),"#176b62",.074,.72*o),ct(t,l([[-.76,0],[.07,0]]),lr,.037,o),ct(t,l([[-.14,0],[-.01,.071],[.135,0],[-.01,-.071]]),hi,0,o,!0);for(let c of[-1,1])ct(t,l([[-.82,c*.08],[-.63,c*.064],[-.52,0]]),lr,.02,.82*o)};i&&n>.26&&r(.32,.32),r(0,1);return}if(e==="reflect"){for(let r of[0,.23,.46])ct(t,xn(.21,4).map(([a,o])=>[a-r,o*1.47]),Fr,.04,1-r),ct(t,xn(.16,4).map(([a,o])=>[a-r,o*1.47]),rn,.02,1-r);return}if(e==="phase"){let r=Math.max(.75,n*s);t([[-r,0],[.22,0]],fa,.22,.88),ct(t,[[-r,0],[.26,0]],Lt,.105,.86),ct(t,[[-r*.92,0],[.3,0]],"#f6d8ff",.034,.98);let a=[[-.82,.03],[-.38,.22],[-.06,.24],[.36,0],[-.06,-.24],[-.38,-.22],[-.82,.03]];t(a,fa,0,.96,!0),ct(t,a,Lt,.046,.95),ct(t,[[-.56,0],[-.2,.11],[.22,0],[-.2,-.11],[-.56,0]],gi,.03,.94);for(let o of[.26,.64]){let l=-r*o;ct(t,xn(.26*(1-o*.3),4,o*2+n*4).map(([c,f])=>[l+c*.35,f*1.45]),o<.5?gi:Lt,.026,.84)}for(let o of[-1,1]){let l=Array.from({length:10},(c,f)=>[-f*r/9,o*(.24-f*.014)+.046*Math.sin(f*4.7+n*24)]);ct(t,l,o<0?gi:Lt,.028,.86);for(let c=1;c<5;c++){let f=-c*r*.22,h=o*(.26+.06*Math.sin(c*4+n*10));ct(t,[[f,h],[f-.09,h-.04]],"#dcb0ff",.016,1-c*.16)}}return}t([[-.88,0],[-.3,.15],[.16,.095],[.29,0],[.16,-.095],[-.3,-.15]],"#176e9d",0,.78,!0),ct(t,[[-.76,0],[-.28,.081],[.24,0],[-.28,-.081]],Bi,0,.82,!0),ct(t,[[-.5,0],[.015,.043],[.28,0],[.015,-.043]],hi,0,.99,!0),ct(t,Ws(.19,n*5),xs,.018,.86);for(let r of[-1,1]){ct(t,[[-.24,r*.14],[-.7,r*.14],[-.94,r*.23]],Bi,.018,.77),ct(t,[[-.36,r*.21],[-.59,r*.21]],xs,.013,.63);for(let a=0;a<3;a++){let o=-.43-a*.25,l=r*(.19+a*.045);ct(t,Ws(.043-a*.007,0).map(([c,f])=>[o+c,l+f]),hi,.011,.79-a*.17)}}}var vA=Array.from({length:11},(t,e)=>{let n=(e+.19*Math.sin(e*712))*ca/11,[i,s]=Rn(1,n),r=.96/Math.max(Math.abs(i)/.775,Math.abs(s)/1.085),a=Rn(r,n),o=Rn(r*.43,n+Math.sin(e*9)*.25),l=Rn(r*.71,n-.09);return[[[0,0],o,l,a],[o,Rn(r*.72,n+.23),Rn(r*.89,n+.31)],[l,Rn(r*.88,n-.25)]]}).flat(),ef=[[[-.91,-.43],[1,-.27],[-.27,.84]],[[-.85,-.58],[.53,-.43],[.91,.69],[-.49,.36]],[[-.73,-.35],[.89,-.76],[.26,.88]]],rM=["#ffffff","#e4f6ff","#b8e8ff"];function Vd(t,e){if(t.isFoil||t.rarity==="SSR"||t.rarity==="UR"){if(e%13===0)return"#fff1cc";if(e%11===0)return"#b8eff8"}return rM[e%rM.length]}var tf=t=>Math.abs(Math.cos(t))**6;function nf(t,e,n){let i=Math.max(0,1-n/.31),s=Math.min(1,.43+e*15);for(let r of vA){let a=r.map(([o,l])=>[o*s,l*s]);t(a,"#28344a",.024,i*.58),ct(t,a,kr,.02,i*.67),ct(t,a,"#ffffff",.011,i*.89)}for(let r=0;r<5;r++){let a=r*2.4;ct(t,[Rn(.028,a),Rn(.16*s,a+.12),Rn(.09*s,a+.52)],r%2?kr:"#ffffff",0,i*.63,!0)}}var xl=[[-.6,1.09],[.6,1.09],[.79,.89],[.79,-.89],[.6,-1.09],[-.6,-1.09],[-.79,-.89],[-.79,.89],[-.6,1.09]],sf=[-1,1].flatMap(t=>[-1,1].map(e=>[[.4*t,1.04*e],[.58*t,1.04*e],[.74*t,.87*e],[.74*t,.72*e]])),rf=(t,e)=>e?.78:.78+.1*Math.sin(t*1.9);function Gd(t,e){let n=Math.min(1,e*3.8),i=(1-n)**2;ct(t,xl.map(([s,r])=>[s*(1+n*.43),r*(1+n*.3)]),kr,.026,i*.78);for(let s of sf)ct(t,s,"#ffffff",.027,i)}function Hd(t,e,n){for(let s=0;s<3;s++){let r=(s-1)*.22,a=e*1.45+s*2.1,o=Array.from({length:9},(l,c)=>{let f=c/8;return[(f-.5)*1.62,-.92+.14*Math.sin(f*5+a)+r*.32]});t(o,fa,.135,n*.64),ct(t,o,s===1?gi:"#9e62ff",.022,n*.68)}let i=e*.85;ct(t,xn(.74,24,i,.26).map(([s,r])=>[s,r-.88]),Lt,.018,n*.74),ct(t,xn(.54,4,-i*1.2,.3).map(([s,r])=>[s,r-.88]),gi,.016,n*.68);for(let s=0;s<6;s++){let r=s%2?-1:1,a=(e*.48+s*.167)%1,o=Math.sin(a*Math.PI)*n,l=Array.from({length:9},(h,u)=>{let d=u/8;return[r*(.68+.11*Math.sin(d*4.5+a*4.2+s)+.05*d),-.96+a*1.65+(d-.4)*.54]});t(l,fa,.084,o*.72),ct(t,l,s%3===0?gi:"#a66bff",.019,o*.84);let[c,f]=l[6];ct(t,xn(.055,4,a*4+s).map(([h,u])=>[c+h,f+u]),s%2?"#e9b8ff":gi,.016,o*.88)}}function Wd(t,e,n,i,s,r){let a=[Bi,xs,Lt][r%3],o=i*(r%2?-1.4:1.4),l=.52+.13*i;ct(t,xn(l,24,o,.79),a,.021,s),ct(t,Ws(l*.86,o,6,.72),hi,.014,.74*s);let c=Math.hypot(e,n)||1,f=(r-1)*.22;ct(t,[[0,0],[e*.62-n/c*f,n*.62+e/c*f],[e,n]],a,.032,.92*s),ct(t,[[e*.65,n*.65],[e,n]],hi,.013,.82*s)}function af(t,e){let n=(1-e)**1.5;t(xn(.6+e*2.18,6,e*3),rn,.034,n);for(let i=0;i<9;i++){let s=i*ca/9,[r,a]=Rn(.52+e*(1.7+i%4*.3),s);t(xn(.15,6,s+e*7).map(([o,l])=>[r+o,a+l]),i%3?rn:Lt,.023,n)}}function qd(t,e,n,i){let{cue:s,dotType:r,tint:a}=e,o=(1-n)**1.5;if((e.critical||e.advantage>1)&&ct(t,Ws(.38+n*.54,i,6,.47),e.edgeTint,.021,o**2),e.type==="burst"){let l=.71+n*2.18;for(let[c,f]of[xs,Bi,Lt].entries()){let h=l*(1-c*.15);ct(t,Ws(h,n*(c%2?-4:4)+c*.16,8,.74),f,.035,o)}for(let c=0;c<12;c++){let f=c*ca/12+n*.84;ct(t,[Rn(l*.66,f),Rn(l*(1.12+c%3*.14),f+.12)],c%3?Bi:hi,.022,o)}return}if(e.shieldBroken&&af(t,n),s==="dot"&&r==="burn")for(let l=0;l<13;l++){let c=(n*2.2+l*.38197)%1,f=.7*Math.sin(l*11+c*4),h=-.9+c*1.95;t([[f-.04,h-.09],[f,h],[f+.027,h+.11]],l%3?a:"#ffb749",.031,o*Math.sin(c*Math.PI))}else if(s==="dot"&&r==="mine"){let l=.38+n*1.77;t(xn(l,24,0,.74),ln,.075,o);for(let c of[0,Math.PI/2])t([Rn(-.57,c),Rn(.57,c)],"#fff6cd",.044,Math.max(0,1-n*10))}else if(s==="phase"){if(n<.24){let c=1-n/.24;t(xn(.62+n*2.1,4,n*3).map(([f,h])=>[f*1.05,h*1.25]),fa,0,c*.78,!0)}ct(t,xn(.52+n*1.92,4,n*5.2),Lt,.048,o),ct(t,xn(.38+n*1.54,4,-n*3.8),gi,.032,o);let l=1.05-Math.min(.22,n*.8);for(let c of[-1,1])for(let f of[-1,1]){let h=c*.58*l,u=f*.78*l;ct(t,[[h-c*.26,u],[h,u],[h,u-f*.26]],c===f?Lt:gi,.028,o*.9)}if(n<.58){let c=(1-n/.58)**.75;ct(t,xn(.42,4,.18).map(([f,h])=>[f*.9+h*.16,h*1.15]),"#f0c8ff",.022,c*.85),ct(t,[[-.32,-.38],[.32,.38]],gi,.02,c*.82),ct(t,[[-.32,.38],[.32,-.38]],Lt,.02,c*.82)}for(let c=0;c<8;c++){let f=c*ca/8+.2,h=.44+n*1.75,u=[Rn(h,f),Rn(h+.18,f+.13),Rn(h+.22,f-.07),Rn(h+.38,f+.03)];t(u,fa,.052,o*.65),ct(t,u,c%2?gi:Lt,.022,o)}}else if(s==="magic"&&e.type!=="burst"){ct(t,Ws(.71+n*1.35,n*1.3,8,.8),Bi,.028,o),ct(t,xn(.43+n*1.2,32),hi,.023,o);for(let l=0;l<8;l++){let[c,f]=Rn(.53+n*(1.25+l%2*.27),l*ca/8);ct(t,Ws(.095,l+n*4,8,.4).map(([h,u])=>[c+h,f+u]),l%2?hi:xs,.014,o)}}else if(s==="melee"&&e.actorClass==="shielder")for(let l of[.42,.64])ct(t,xn(l+n*1.63,18,0,.33).map(([c,f])=>[c,f-.58]),l<.5?rn:Fr,.035,o);else s==="ranged"&&ct(t,xn(.26+n*.76,20,i,.85),lr,.025,o)}var yn=.36,vi=.17,Jn=t=>Math.max(0,Math.min(1,t)),Ja=t=>{let e=Jn(t);return e*e*(3-2*e)},xA=new Set(["status","heal","relay","skip"]),yA=new Set(["defend","struck","low","lethal"]),oM=/防反|反击|反震|装死|锁血|掀桌|猜拳|硬币|赌命|不死|绝境|返照|互换|契约|轮盘|左轮|传花|换血|盲盒/,MA={saber:aM,shielder:rn,ranger:lr,caster:Bi,ex:Lt},lM={saber:ln,shielder:Fr,ranger:hi,caster:xs,ex:Xn},_A={saber:"#ff724c",caster:Bi,shielder:Fr,ranger:lr,ex:"#dc62ff"};function cM(t,e){return e?{duration:900/t,launchTime:0,leapTime:0,contactTime:470/t,entrance:1,release:800/t,exit:90/t,prelude:0}:{duration:2200/t,launchTime:250/t,leapTime:1e3/t,contactTime:1720/t,entrance:190/t,release:1310/t,exit:280/t,prelude:-250/t}}function Pg(t){return(t.casts||[]).map(e=>{let n=e.gambleWon!==void 0||t.gambleWon!==void 0&&e.actor===t.actor,i=n||yA.has(e.timing)||t.type==="reflect"||e.actor!==t.actor||oM.test(e.title||"")||!e.timing&&oM.test(t.text||""),s=!t.damage&&(e.timing==="opening"||t.ward||t.cue==="heal"||t.cue==="status"&&!t.statusEffects?.some(a=>a.kind==="debuff")),r=t.type==="burst"?"offensive":i?"trick":s?"support":"offensive";return{...e,castStyle:r,gamble:n,role:e.actor===t.actor?"primary":"secondary"}})}function fM(t,e=1){let n=t.casts||[];if(t.portraitPresentation&&(n.length||t.type==="assist")){let a=1/(1+Math.max(0,e-1)*.35),o=n.some(c=>c.castStyle!=="support"),l=t.type==="burst"?2400:o?2200:2e3;return{entrance:300*a,release:l*a,exit:190*a}}if(t.compactPresentation&&t.type!=="burst"&&(n.length||t.type==="assist")){let a=1/(1+Math.max(0,e-1)*.6);return{entrance:100*a,release:620*a,exit:120*a}}if(t.type==="assist"&&!n.length)return{entrance:300/e,release:500/e,exit:300/e};let i=1/(1+Math.max(0,e-1)*.72),s=n.some(a=>a.castStyle!=="support"),r=t.type==="burst"?1500:s?1400:790;return{entrance:140*i,release:n.length?r*i:0,exit:175*i}}function of(t,e,n){let i=e.x-t.x,s=e.y-t.y,r=Math.hypot(i,s)||1,a=n.type==="dodge"&&/马枪炮/.test(n.text||"");return{x:e.x+(i*.32+s*.48)/r,y:e.y+(s*.32-i*.48)/r-(a?.38:0),z:e.z}}function Xd(t,e,n,i,s,r){if(i==="phase"){let f=Math.max(0,r-s.y),h=Math.min(1.36*s.scale,Math.max(.72*s.scale,f-.46*s.scale));return{x:s.x,y:s.y+h,z:s.z}}let a=e.x-t.x,o=e.y-t.y,l=Math.hypot(a,o)||1,c=n*(i==="magic"?.56:.42);return{x:t.x+a/l*c,y:t.y+o/l*c,z:t.z}}function hM(t){let e=new Map(t.map(({key:s})=>[s,{from:s,to:s}])),n=new Set,i=new Set;return{progress:1,coversHealth:s=>i.has(s),retire(s){if(n.has(s))return!1;n.add(s);let r=t.find(f=>f.key===s).side,a=t.filter(f=>f.side===r),o=a.filter(f=>!n.has(f.key)),l=new Set;for(let f of e.values())f.from=f.to;let c=!1;for(let[f,h]of o.entries()){let u=e.get(h.key);u.to=a[f].key,l.add(u.to),c||=u.from!==u.to}for(let f of a)n.has(f.key)&&l.has(e.get(f.key).to)&&i.add(f.key);return this.progress=c?0:1,c},seats(s){let r=new Map(s.map(l=>[l.f.key,l])),a=this.progress*this.progress*(3-2*this.progress),o=(l,c)=>l+(c-l)*a;return s.map(({f:l})=>{let c=e.get(l.key),f=r.get(c.to);if(a===1||c.from===c.to)return{...f,f:l};let h=r.get(c.from);return{...f,f:l,x:o(h.x,f.x),y:o(h.y,f.y),z:o(h.z,f.z),roll:o(h.roll,f.roll),yaw:o(h.yaw,f.yaw),scale:o(h.scale,f.scale)}})}}}function uM(t,e,n,i,s,r=0){let a={...t,actorClass:t.actorClass??e.classId,targetClass:t.targetClass??n.classId};a.quietDamage=!!(a.reactiveDamage||a.echoSegment),a.absorbed===void 0&&!a.cue&&["hit","critical","combo","skill","assist","burst","reflect"].includes(a.type)&&(a.absorbed=Math.max(0,r-(a.shield??r)),a.blocked=!a.damage&&a.absorbed>0,a.shieldBroken=a.absorbed>0&&!a.shield),a.cue=Rg(a),a.ward??=a.cue==="status"&&(a.type==="assist"||a.actor===a.target&&a.actorShield>0),a.quiet=xA.has(a.cue)||a.type==="skip"||a.quietDamage;let o=a.cue==="status"&&a.actor===a.target&&a.damage>0&&!a.quietDamage;a.ko=!!a.dead&&a.type!=="dodge"&&(a.quietDamage?a.dotType!==void 0||a.echoSegment:!a.quiet||o),a.critical=!!a.critical||a.type==="critical",a.heavy=a.critical||a.advantage>1||a.shieldBroken||!a.quiet&&a.type==="skill";let l=a.ko||a.type==="burst";if(a.duration=a.quietDamage&&!a.ko?420:a.ko?2450:l?1200:a.quiet?400:a.heavy?850:620,a.statusEffects?.length&&(a.duration=Math.max(850,a.duration)),a.readTime=a.quietDamage&&!a.ko?680:l?2100:a.heavy?1650:a.quiet?1400:1250,a.type==="assist"&&(a.readTime=500),a.type==="skill"&&(a.cue==="status"||a.cue==="heal")&&!a.damage&&!a.absorbed&&!a.shieldBroken&&(a.readTime=600),!l&&!a.quiet){let c=a.duration*(1-yn),f=a.type==="hit"||a.type==="critical",h=a.advantage>1&&a.damage>0&&!a.shieldBroken;a.type==="hit"&&!a.heavy&&(a.readTime=c+350),f&&(a.critical||h)&&(a.impactAnimationReadTime=a.readTime,a.readTime=c+500),a.type==="skill"&&a.damage>0&&a.cue!=="dot"&&(a.readTime=c+500)}return a.stop=a.quiet||a.type==="dodge"?0:a.ko?480:a.type==="burst"?110:a.cue==="melee"&&a.actorClass==="shielder"?a.heavy?85:56:a.cue==="melee"&&a.actorClass==="saber"?a.heavy?72:26:a.heavy?55:30,a.followIn=a.cue==="ranged"&&a.type==="combo"&&i?.actor===a.actor&&i?.target===a.target&&Rg({...i,actorClass:a.actorClass})==="ranged"&&!i.dead,a.followOut=a.cue==="ranged"&&s?.type==="combo"&&s.actor===a.actor&&s.target===a.target,a.dotType??=a.cue==="dot"?/延时雷/.test(a.text||"")?"mine":a.type:void 0,a.tint=a.cue==="dot"?{burn:"#ff543e",mine:"#ffab33"}[a.dotType]||Xn:a.type==="overheat"?"#ef684a":a.cue==="heal"||a.type==="burst"?xs:a.ward||a.cue==="reflect"?rn:MA[a.actorClass]||rn,a.edgeTint=a.type==="burst"?hi:a.cue==="reflect"?Fr:a.critical?"#ffffff":a.advantage>1?xs:lM[a.actorClass]||hi,a.casts=t.casts===void 0?void 0:Pg(a),a.awakening&&(a.quiet=!(a.damage||a.shieldBroken),a.heavy=!0,a.duration=2200,a.readTime=350,a.stop=105,a.tint=_A[a.actorClass],a.edgeTint=lM[a.actorClass],a.casts=[{actor:a.actor,castStyle:"offensive",role:"primary",awakening:!0}]),a}function Ig(t,e,n,i,s=e*yn){let r=Jn((t-s)/(e-s)),a=t<s?yn*Jn(t/s):yn+(1-yn)*r,o=Jn((t-s-n)/(e-s-n)),l=Jn(a/.24),c=Jn((a-.24)/(yn-.24)),f=a<yn?c**4:(1-o)**3,h=t-s,u=Math.min(n,110),d=h>0&&h<u?Math.sin(h*.25)*.009*(1-h/u):0,p=a<yn?a:yn+o*(1-yn),g=i.release?i.prelude+t:0,v=i.release?Jn(g/i.entrance):0,m=i.release?Jn((g-i.entrance)/(i.release-i.entrance)):0,_=i.release?Jn((g-i.release)/i.exit):1,M=i.release?Jn(g/i.release):0,x=i.leapTime===void 0?0:Jn((t-i.leapTime)/Math.max(1,s-i.leapTime));return{t:a,recovery:o,motionTime:p,tremor:d,castExit:_,castEnter:v,castDrift:m,castProgress:M,awakeningMotion:x,flight:Jn((a-vi)/(yn-vi)),drive:f,brace:(1-(1-l)**2)*(1-c),after:r,recoil:a<yn?0:Math.exp(-7*o)*Math.cos(8*o)*(1-o)}}function Qa(t,e){let n=e.role==="secondary",i=n?.18:0,s=Jn((t.castProgress-i)/(1-i)),r=e.awakening?1.4*Math.sin(Math.PI*t.awakeningMotion):Ja(s/.3)*(1-Ja(t.castExit)),a=Ja((s-.3)/.7),o=Ja(s/.34)*(1-Ja((s-.72)/.24));return{progress:s,lift:r,gesture:a,portraitLift:o,weight:n?.62:1,sweep:t.castExit<1?.82*s+.18*t.castExit:0}}function $d(t,e,n,i,s){let r=n.t<yn?Math.sin(Math.PI*Jn(n.t/yn))*.88:0,a=t.classId==="ex"&&(i?Math.min(1,Math.max(i.lift*i.weight,r)):e.cue==="phase"?r:0),l=s&&(e.cue==="phase"&&e.type!=="dodge"&&e.target===t.key||e.statusEffects?.some(c=>c.kind==="debuff"&&c.target===t.key))?Math.min(1,.8+n.after*5)*(1-n.after)**1.05:0;return Math.max(a,l)}function dM(t){let e=Jn(t/.25),n=Math.min(1,e/.12)*(1-e)**2;return{opacity:n,width:1.6+2.8*(1-(1-e)**3),kickX:.13*Math.sin(e*16)*n,kickY:.085*Math.sin(e*23+.6)*n}}function Yd(t,e,n,i){let s=(i?.left||0)+t/2;return{left:-s/n,right:((i?.width??t)-s)/n,top:((i?.top||0)+e/2)/n}}var Kd={y:-1.06,pitch:.2,widthScale:.86},Lg={y:-.7,pitch:.7,widthScale:.4};function lf(t,e){return t.y+.145/Math.cos(t.pitch)-e*Math.tan(t.pitch)}function Zd(t,e,n,i){return lf(t,e)+i*(1.085*Math.abs(Math.cos(n))+.775*Math.abs(Math.sin(n)))+.06}function cf(t,e,n,i,s,r,a,o=i.casts?.find(l=>l.actor===t.f.key)){let{drive:l,brace:c,recovery:f,recoil:h,t:u}=s,d=t.x,p=t.y,g=t.z,v=t.roll,m=t.scale,_=1,M=0,x=0,w=i.type==="dodge"&&t.f.key===i.actor?of(e,n,i):n,b=w.x-e.x,T=w.y-e.y,y=Math.hypot(b,T)||1,S=b/y,P=T/y,k=r?.12:1,F=!r&&o&&Qa(s,o);if(F&&F.lift>0){let{lift:I,gesture:U,weight:Y}=F,ce=o.castStyle==="support",G=o.castStyle==="trick",de=I*Y,Me=(Math.sign(S)||(t.f.side==="player"?1:-1))*(o.role==="secondary"?-1:1);if(p+=I*(o.role==="secondary"?.5:1)*(ce?.34:G?.26:.29),g+=.2*de,m*=1+.05*de,ce)v-=t.roll*de,M+=Me*.19*Math.sin(Math.PI*U)*de;else if(G)o.gamble?M+=Me*Math.PI*2*U:(d-=Me*.16*U*de,M-=Me*.21*U*de);else{let ae=.105*Math.sin(Math.PI*U)-.14*Ja((U-.46)/.54);x+=ae*de,g+=.08*Ja((U-.48)/.52)*de}}if(t.f.key===i.actor&&!i.quietDamage){let I=0,U=0,Y=0,ce=0;switch(i.cue){case"melee":{let G=i.actorClass==="shielder",de=i.ko?.74*Math.abs(S)+1*Math.abs(P):.47,Me=G?.26:.22,ae=Jn((u-Me)/(yn-Me)),Ve=(1-(1-Jn(u/Me))**2)*(1-ae),Ue=u<yn?G?ae**2.65:ae**1.8:(1-f)**(G?2:4);I=Math.max(.15,y-(e.scale+n.scale)*de)*Ue-Ve*(G?.055:.19),U=G?0:Ue*(.19+.15*Math.sin(Math.PI*Ue/2)),ce=G?0:.18*Ve-.37*Ue,M-=G?0:.26*Ue*k,x-=k*(G?.19:.07)*Ue,p-=G?.16*Ve*k:-.22*Ue*k,Y=Ue*(G?.1:.31),m*=1+k*(G?.16*Ve+.1*Ue:.04*(Ue+Ve));break}case"ranged":{let G=Math.sin(Math.PI*Jn(u/vi)),de=Jn((s.motionTime-vi)/.28),Me=Math.sin(Math.PI*Math.min(1,de*3))*(1-de);I=-.11*Me,ce=(S||1)*(.13*G-.075*Me+(i.followIn||i.followOut?.045*Math.sin(Math.PI*u):0)),m*=1-.035*G*k;break}case"magic":Y=.31*(c+l),p+=k*.24*(c+l),x+=k*(.12*c-.09*l),ce=.06*c-.035*l;break;case"phase":Y=.26*(c+l),p+=k*.19*(c+l),_-=k*.12*c,x-=k*.055*l;break;case"reflect":Y=.13*(c+l),x-=k*.14*l,m*=1+.07*k*(c+l);break;case"status":case"relay":case"heal":case"skip":Y=.12*(c+l),p+=k*Y;break}d+=k*(S*I-P*U),p+=k*(P*I+S*U),g+=k*Y,v+=k*(ce+(i.cue==="phase"?0:s.tremor))}if(t.f.key===i.target&&(!i.quiet&&!i.quietDamage||i.quietDamage&&i.ko&&(i.dotType||i.echoSegment)))if(i.type==="dodge"){let I=Jn((u-.15)/(yn-.15)),U=u<yn?I*I*(3-2*I):(1-f)**2;d-=P*U*.56*k,p+=S*U*.56*k,v+=U*.26*k}else{let I=(i.ko?.22:i.cue==="melee"&&i.actorClass==="shielder"?.29:i.heavy?.22:.12)*(i.ko&&!r&&u>=yn?1:h);if(d+=S*I*k,p+=P*I*k,v+=k*(s.tremor+(S||1)*h*.11),i.ko&&f>0){let U=Math.sign(n.x)||Math.sign(b)||(n.f.side==="player"?-1:1),Y=r?f>=.25?Math.PI:0:Math.PI*f/.46;if(M+=U*Y,!r){x=-Math.PI*f*(3.6-.7*f);let ce=1.65*m,G=Math.min(Y,Math.PI);d+=((U<0?a.left:a.right)+U*ce-d)*f,p+=(a.top+ce-p)*f,g+=m*.5*Math.sin(G),v-=U*.22*f}}}return t.grounded&&(p=Math.max(p,Zd(t.grounded,g,v,m))),{x:d,y:p,z:g,roll:v,scale:m,width:_,yaw:M,pitch:x}}var ff=new W;function ys(t,e,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ff.copy(e),ff[i]=0,ff.normalize();let c=.5*a/(a+o),f=1-ff.angleTo(t)/l;return Math.sign(ff[n])===1?f*c:o/(a+o)+c+c*(1-f)}var jd=class extends cs{constructor(e=1,n=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,n/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new W,l=new W,c=new W(e,n,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,d=f.length/6,p=new W,g=.5/s;for(let v=0,m=0;v<f.length;v+=3,m+=2)switch(o.fromArray(f,v),l.copy(o),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[v+0]=c.x*Math.sign(o.x)+l.x*r,f[v+1]=c.y*Math.sign(o.y)+l.y*r,f[v+2]=c.z*Math.sign(o.z)+l.z*r,h[v+0]=l.x,h[v+1]=l.y,h[v+2]=l.z,Math.floor(v/d)){case 0:p.set(1,0,0),u[m+0]=ys(p,l,"z","y",r,i),u[m+1]=1-ys(p,l,"y","z",r,n);break;case 1:p.set(-1,0,0),u[m+0]=1-ys(p,l,"z","y",r,i),u[m+1]=1-ys(p,l,"y","z",r,n);break;case 2:p.set(0,1,0),u[m+0]=1-ys(p,l,"x","z",r,e),u[m+1]=ys(p,l,"z","x",r,i);break;case 3:p.set(0,-1,0),u[m+0]=1-ys(p,l,"x","z",r,e),u[m+1]=1-ys(p,l,"z","x",r,i);break;case 4:p.set(0,0,1),u[m+0]=1-ys(p,l,"x","y",r,e),u[m+1]=1-ys(p,l,"y","x",r,n);break;case 5:p.set(0,0,-1),u[m+0]=ys(p,l,"x","y",r,e),u[m+1]=1-ys(p,l,"y","x",r,n);break}}};var bA=[{x:-3.38,y:-.14,layer:0,roll:.16},{x:-1.72,y:.25,layer:.24,roll:-.07},{x:.08,y:-.26,layer:.48,roll:.035},{x:1.86,y:.19,layer:.24,roll:-.14},{x:3.44,y:-.05,layer:0,roll:.1}].map(({layer:t,...e})=>({...e,x:e.x+.14,z:Math.tan(-.28)*e.y+t/Math.cos(-.28),pitch:-.28,yaw:0,scale:1.4})),Jd=.3,Qd=.78,eo={x:0,y:-2.18,z:0},hf=(t,e)=>bA[2+t-Math.floor(e/2)],uf=t=>({width:t>=4?11.4:t>=2?8.6:6.8,height:5.7}),kg=t=>Math.max(0,Math.min(1,t)),Dg=t=>{let e=kg(t);return e*e*(3-2*e)},SA=t=>1-(1-kg(t))**3;function ep(t,e,n=0,i=0){let s=kg(e),r=s*.016,a=o=>Math.max(-1,Math.min(1,o));return{x:t.x,y:t.y-Math.sin(-.28)*r,z:t.z+Math.cos(-.28)*r,pitch:t.pitch+a(n/.11)*s*.004,yaw:t.yaw+a(i/.18)*s*.004,roll:t.roll*(1-s*.08),scale:t.scale*(1+s*.01)}}function tp(t,e,n){let i=Dg(t/.19),s=Dg((t-.12)/.18);return{x:e.x*(1-i)-12*s,y:e.y*(1-i)-.12*i,roll:e.roll*(1-i)+.035*n*i}}function np(t,e,n,i){let s=t>=.16,r=SA((t-.16)/.3),a=Dg((t-.32-Math.abs(n-Math.floor(i/2))*.025)/.36);return{visible:s,x:12*(1-r)+e.x*a,y:-.12+(e.y+.12)*a,roll:.035*n*(1-a)+e.roll*a}}var Ug=[-3.8,5,7],Fg=new W(...Ug).normalize(),pM=new Is;function mM(t){let e=new Set;t.traverse(s=>{s.material?.isMeshPhysicalMaterial&&e.add(s.material)});for(let s of e){s.envMapIntensity=.62,s.roughness=Math.max(s.roughness,.42),s.clearcoat=Math.min(s.clearcoat,.24),s.clearcoatRoughness=.36;let r=s.onBeforeCompile,a=s.customProgramCacheKey();s.onBeforeCompile=o=>{r.call(s,o),o.uniforms.deskKeyDirection={value:Fg},o.vertexShader=`varying vec3 vDeskNormal;
`+o.vertexShader,o.vertexShader=o.vertexShader.replace("#include <defaultnormal_vertex>",`
        #include <defaultnormal_vertex>
        vDeskNormal = inverseTransformDirection(transformedNormal, viewMatrix);
      `),o.fragmentShader=`varying vec3 vDeskNormal; uniform vec3 deskKeyDirection;
`+o.fragmentShader,o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
        float deskFacing = dot(normalize(vDeskNormal), deskKeyDirection);
        float deskEdgeLight = smoothstep(-.25, .85, deskFacing);
        // Existing foil hues stay on the physical bevel. The light-facing edge
        // catches a narrow warm glint; the other edges stop forming a white frame.
        outgoingLight *= mix(.58, 1.04, deskEdgeLight);
        outgoingLight += vec3(1., .96, .88) * pow(max(deskFacing, 0.), 10.) * .07;
        #include <opaque_fragment>
      `)},s.customProgramCacheKey=()=>a+"-desk-key-v1"}let n=new Bt({transparent:!0,depthWrite:!1,uniforms:{lightDirection:{value:Fg.clone()},hover:{value:0},ink:{value:new ht("#302a39")}},vertexShader:`
      varying vec2 vShadowPoint;
      void main() {
        vShadowPoint = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,fragmentShader:`
      varying vec2 vShadowPoint;
      uniform vec3 lightDirection;
      uniform float hover;
      uniform vec3 ink;
      float cardDistance(vec2 p) {
        vec2 q = abs(p) - vec2(.775 - .065, 1.085 - .065);
        return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .065;
      }
      void main() {
        vec2 shift = -lightDirection.xy / max(.35, lightDirection.z) * (.065 + hover * .012);
        float contact = 1. - smoothstep(-.006, .017 + hover * .003,
          cardDistance(vShadowPoint - shift * .24));
        float soft = 1. - smoothstep(-.018, .070 + hover * .008,
          cardDistance(vShadowPoint - shift));
        float alpha = 1. - (1. - contact * .23) * (1. - soft * .16);
        gl_FragColor = vec4(ink, alpha * (1. - hover * .10));
      }
    `}),i=new Ut(new Wt(2.07,2.71),n);return i.position.z=-.065,i.raycast=()=>{},t.add(i),ip(t,i,0),i}function ip(t,e,n){pM.copy(t.quaternion).invert(),e.material.uniforms.lightDirection.value.copy(Fg).applyQuaternion(pM),e.material.uniforms.hover.value=n}function gM(t,e,n,i,s,r){let a=Math.abs(i)/1.55;for(let[o,l,c,f]of[[.052,.03,.036,.16],[.013,.008,.01,.23]])t.save(),t.translate(e,n),t.rotate(r),t.shadowColor=`rgba(48,42,57,${f})`,t.shadowBlur=a*o,t.shadowOffsetX=a*l,t.shadowOffsetY=a*c,t.fillStyle="#302a39",t.beginPath(),t.roundRect(-i/2,-s/2,i,s,a*.065),t.fill(),t.restore()}function vM(t,e,n,i,s,r,a){t.save();let o=t.createLinearGradient(e-i/2,n-s/2,e+i/2,n+s/2);o.addColorStop(0,a?"rgba(255,249,235,.42)":"rgba(255,249,235,.18)"),o.addColorStop(.48,"rgba(255,249,235,.09)"),o.addColorStop(1,"rgba(255,249,235,0)"),t.translate(e,n),t.rotate(r),t.strokeStyle=o,t.lineWidth=Math.max(.6,Math.abs(i)*.0025);let l=t.lineWidth/2;t.beginPath(),t.roundRect(-i/2+l,-s/2+l,i-l*2,s-l*2,Math.abs(i)/1.55*.065),t.stroke(),t.restore()}var to=78,sp=.225,Bg=(t,e)=>[[e,18+e],[18+e,e],[t-e,e],[t-e,to-20-e],[t-20-e,to-e],[e,to-e]],Ng=(t,e,n,i)=>[[t+4,e],[t+n,e],[t+n-4,e+i],[t,e+i]];function rp(t,e){let n=new Map;if(!e)return n;for(let i of["player","enemy"]){let f=function(h,u,d,p){c.push({points:h,color:u,top:d,depth:p})},s=t.find(h=>h.f.side===i);if(!s)continue;let{f:r}=s,a=i==="player";if(a?!Number.isInteger(r.stamina)||!(r.maxStamina>0):!r.mystery)continue;let o=a?438:385,l=a?r.stamina<=1?ln:rn:"#af96ff",c=[];if(f(Bg(o,0),"#9e9caf",0,13),f(Bg(o,3),"#393547",2,2),f(Bg(o,7),ci,4,2),f([[11,24],[25,10],[83,10],[63,67],[11,67]],a?l:Lt,7,3),a){f([[44,17],[60,17],[48,34],[61,34],[33,60],[40,42],[28,42]],ci,9,2);let h=127/r.maxStamina;for(let u=0;u<r.maxStamina;u++)f(Ng(91+u*h,52,h-3,9),u<r.stamina?l:"#554d61",6,2);r.stamina<=1&&f(Ng(o-100,17,84,44),l,6,2)}else f([[22,31],[47,37],[66,25],[56,44],[41,53],[33,42]],$a,9,2),f(Ng(90,59,o-123,3),Lt,6,2);n.set(r.key,{w:o,layers:c,card:r,player:a,scale:s.scale*.0036})}return n}function xM(t,{player:e,card:n,w:i}){t.textBaseline="middle",t.textAlign="left",t.fillStyle=$a;let s='"Microsoft YaHei",Arial,sans-serif';e?(t.font="800 31px "+s,t.fillText("\u7CBE\u529B",91,32),t.font="900 50px Consolas,monospace",t.textAlign="center",t.fillText(n.stamina+"/"+n.maxStamina,n.stamina<=1?265:315,40),n.stamina<=1&&(t.fillStyle=ci,t.font="900 27px "+s,t.fillText(n.stamina===0?"\u8FC7\u70ED":"\u5FAE\u70ED",i-58,40))):(t.font="italic 900 34px Arial,sans-serif",t.fillText("CHALLENGER",92,37))}function yM(t){let e=new Ft,n=new Ri({color:"#585467",metalness:.55,roughness:.42});for(let{points:o,color:l,top:c,depth:f}of t.layers){let h=new es(o.map(([g,v])=>new Fe(g-t.w/2,to/2-v))),u=new Tr(h,{depth:f,bevelEnabled:!1}),d=new Gt({color:l,toneMapped:!1}),p=new Ut(u,[d,n]);p.position.z=c-f,e.add(p)}let i=document.createElement("canvas");i.width=t.w*2,i.height=to*2;let s=i.getContext("2d");s.scale(2,2),xM(s,t);let r=new Cn(i);r.colorSpace=an;let a=new Ut(new Wt(t.w,to),new Gt({map:r,transparent:!0,depthWrite:!1,toneMapped:!1}));return a.position.z=9.5,e.add(a),e.scale.setScalar(t.scale),e.rotation.x=-.095,e}function MM(t,e,n,i,s){t.save(),t.translate(n,i),t.scale(s*e.scale,s*e.scale),t.translate(-e.w/2,-to/2);function r(a,o,l){t.fillStyle=o,t.beginPath(),a.forEach(([c,f],h)=>{h===0?t.moveTo(c,f+l):t.lineTo(c,f+l)}),t.closePath(),t.fill()}for(let{points:a,color:o,depth:l,top:c}of e.layers)r(a,"#393545",(l-c)*.48),r(a,o,-c*.48);t.translate(0,-3),xM(t,e),t.restore()}var cr={width:8.15,depth:3.4,top:.145,thickness:.12,cut:.28};function ap(t,{preview:e,mode:n}={}){let i=e&&t.length<=2?7.6:cr.width;return{...cr,width:i,clearance:e?n==="relay"?.035:.48:.16}}function op(t,e){let n=e?1:Math.max(0,Math.min(1,t/.3));return n*n*(3-2*n)}function pf(t,e){return t[0]?.grounded?t[0].grounded.y:Math.min(...t.map(n=>n.y-n.scale*(1.085*Math.abs(Math.cos(n.roll))+.775*Math.abs(Math.sin(n.roll)))+n.z*Math.tan(.2)))-.145/Math.cos(.2)-e.clearance}function lp(t,e){return t+.145/Math.cos(.2)-e*Math.tan(.2)}function yl(t,e){return{x:t,z:(e-.145*Math.sin(.2))/Math.cos(.2)}}function df(t=0,e=cr){let n=e.width/2-t,i=e.depth/2-t,s=e.cut;return[[-n+s,-i],[n-s,-i],[n,-i+s],[n,i-s],[n-s,i],[-n+s,i],[-n,i-s],[-n,-i+s]]}function mf(t,e,n,i,s=cr){let{width:r,depth:a}=s;t.save(),t.scale(e/r,n/a),t.translate(r/2,a/2);let o=l=>{t.beginPath(),l.forEach(([c,f],h)=>h?t.lineTo(c,f):t.moveTo(c,f)),t.closePath()};o(df(0,s)),t.clip(),t.fillStyle=Xa,t.fillRect(-r/2,-a/2,r,a),o(df(.08,s)),t.strokeStyle=rn,t.globalAlpha=.18,t.lineWidth=.018,t.stroke(),t.setLineDash([.15,.12]),t.beginPath(),t.moveTo(0,-a/2+.3),t.lineTo(0,a/2-.3),t.stroke(),t.setLineDash([]);for(let l of i){let c=yl(l.x,l.z),f=l.scale>=1,h=Math.min(1.13,l.scale*.86),u=f?.62:.3;t.save(),t.translate(Math.max(-r/2+h+.08,Math.min(r/2-h-.08,c.x)),c.z),t.strokeStyle=l.f.side==="player"?ln:Lt,t.fillStyle=t.strokeStyle,t.globalAlpha=f?.09:.04,o([[-h+.15,-u],[h,-u],[h-.15,u],[-h,u]]),t.fill(),t.globalAlpha=f?.9:.4,t.lineWidth=f?.035:.024,t.beginPath(),t.moveTo(-h,u*.1),t.lineTo(-h,u),t.lineTo(-h+.38,u),t.moveTo(h,-u*.1),t.lineTo(h,-u),t.lineTo(h-.38,-u),t.stroke(),t.fillRect(-h+.16,u-.025,f?.65:.26,.045),t.restore()}t.globalAlpha=1,t.strokeStyle=ci,t.lineWidth=.06,o(df(.025,s)),t.stroke(),t.restore()}var _M='"Arial Black","Microsoft YaHei",Arial,sans-serif',Ml=new W(0,0,1).applyEuler(new Ji(-.2,.54,.25)),Vg=.7;function fp(t,e=!1){return e&&t===3?{width:3.5,height:3.45}:{width:t===1?1.98:t===2?3.48:4.28,height:2.52}}function vf(t,e={}){let n=t.filter(c=>c.side==="player"),i=t.filter(c=>c.side!=="player"),s=!!(e.preview||!i.length),r=[...t],a=(c,f)=>({id:"sealed-"+c+f,key:"sealed-"+c+f,side:c,mystery:!0,name:c==="player"?"\u5F85\u7F16\u961F":"\u6311\u6218\u8005",seriesId:1,rarity:"N",artIndex:0});if(s&&(n.length||r.push(a("player",0)),!i.length&&!e.homePreview)){let c=e.mode==="royale"?4:ja(e.mode)?3:1;for(let f=0;f<c;f++)r.push(a("enemy",f))}if(e.homePreview)return r.map((c,f)=>{let h=r.length!==3||f===0,u=r.length===2?f*2-1:h?0:f===1?-1:1;return e.portraitPreview&&r.length===3?{f:c,x:u*.93,y:h?-.46:.53,z:h?.38:-.16,scale:h?1.08:.91,roll:u*-.045,yaw:u*-.1}:{f:c,x:u*(h?.86:1.36),y:h?.03:.14,z:h?.38:-.16,scale:r.length===2?.96:h?1.04:.86,roll:u*-.045,yaw:u*-.1}});let o=r.filter(c=>c.side==="player"),l=r.filter(c=>c.side!=="player");return r.map((c,f)=>{let h=c.side==="player"?-1:1,u=h<0?o:l,d=u.indexOf(c);if(e.mode==="royale"&&r.length===5){let p=h<0?0:[-2,-1,1,2][d],g=Math.abs(p),v=1.12-g*.99,m=1.03-g*.05,_=-p*.034;return{f:c,x:p*1.51,y:Zd(Kd,v,_,m),z:v,scale:m,roll:_,yaw:-p*.105,grounded:Kd}}if(!s&&r.length>6){let p=f<4,g=f%4;return{f:c,x:(g-1.5)*1.91*(p?1:-1),y:(p?-.2:1.6)+Math.sin(Math.PI*g/3)*(p?-.06:.06),z:.3,scale:.69,roll:(g-1.5)*(p?.034:-.034),yaw:.025*(g-1.5)}}return u.length===1||d===0?{f:c,x:h*(u.length===1?2.05:1.83),y:!s&&u.length>1?.44:.14,z:.53,scale:u.length===1?1.4:1.2,roll:h*.055,yaw:-h*.19}:{f:c,x:h*(d===1?3.03:3.58),y:s?d===1?.54:-.64:d===1?1.64:.02,z:-.54-d*.13,scale:s?.83:.69,roll:h*(d===1?.09:.16),yaw:-h*.29}})}function cp(t,e,n){return .32+(n?0:.04*Math.sin(t*1.55+e*2.3))}function hp(t,e){return ja(e)?["player","enemy"].map(n=>t.find(i=>i.side===n)).filter(Boolean):t}function up(t,e,n=!1){return n&&t===5?e?{width:3.65,height:4.75}:{width:9.3,height:4.05}:n&&t>2?e?{width:3.62,height:6.08}:{width:4.85,height:3.25}:e?{width:t>2?3:1.84,height:n?5.7:4.67}:{width:t>2?4.6:3.46,height:2.43}}function _l(t,e,n,i,s,r){let a=Math.sin(e),o=n*(1.085*Math.cos(e)+.775*Math.abs(a));return{x:s/2+i*(t.x+n*1.085*a),y:r/2+i*(o-t.y)}}var dp=[[-1,-1],[1,-1],[1,1],[-1,1]];function pp(t,e){let n=t.map(([s])=>s),i=t.map(([,s])=>s);return{corners:t,depth:e,left:Math.min(...n),right:Math.max(...n),top:Math.min(...i),bottom:Math.max(...i)}}function mp(t,e,n,i=!1){let s=t.filter(({f:l})=>e.includes(l.key)).sort((l,c)=>l.x-c.x||l.y-c.y),r=i&&t.length===6,a=s.find(l=>l.f.side!=="player"),o=0;return t.map(l=>{let c=s.indexOf(l);if(l.grounded){if(!n)return l;if(i){let m=l.f.side==="player",_=m||l===a,M=_?0:o++%2?1:-1;return{...l,grounded:!1,x:_?0:M*1.18,y:m?-1.16:_?1.16:1.37-Math.floor((o-1)/2)*.2,z:_?.17:-.25,scale:_?.86:.46,yaw:0,roll:_?0:M*.04}}let u=c>=0,d=u?(c-.5)*1.62:(o++-1)*1.08,p=u?1.28:-1.3,g=u?.88:.61,v=-d*.025;return{...l,x:d,z:p,scale:g,roll:v,yaw:-d*.06,grounded:Lg,y:Zd(Lg,p,v,g)}}if(c>=0){let u=n&&i?l.f.side==="player"?1:-1:c===0?-1:1;return{...l,x:u*(n?.095:.84),y:n?-u*(i?1.46:1.135)+(i&&u<0?.1:0):0,z:.17,scale:1,yaw:-u*.05,roll:u*.026}}if(r){let u=l.f.side==="player"?1:-1,d=Math.abs(l.x)<3.3?-1:1;return n?{...l,x:d*1.23,y:-u*1.46+.27+(u<0?.1:0),z:-.22,scale:.72,yaw:-d*.07,roll:d*.025}:{...l,x:-u*1.78,y:-d*.59,z:-.22-d*.04,scale:.58,yaw:u*.1,roll:-u*.038}}let f=o%2===0?-1:1,h=Math.floor(o++/2);return{...l,x:f*(n?1.16:1.96),y:(1-h)*(n?.93:.77),z:-.22,scale:n?.35:.3,yaw:0,roll:0}})}function bl(t,e,n=!1){let i=t?.f,s=e?.f;if(!i?.classId||!s?.classId||i.mystery||s.mystery)return{top:"VS",bottom:"\u5BF9\u624B\u5F85\u63ED\u6653",active:!1};let r=n?i.side==="enemy":t.x>e.x||t.x===e.x&&t.y>e.y,a=Wi[i.classId],o=Wi[s.classId],c=Oa(i.classId,s.classId)+Ou(i.classId,s.classId,i.advantageBonus);if(n){let f=i.side!==s.side?i.side!=="player":i.key>s.key,h=f?s:i,u=f?i:s,d=Oa(h.classId,u.classId),p=Oa(u.classId,h.classId),g=d>1,v=p>1,m=g,_=v,M=m&&_?"\u2194":m?"\u2192":_?"\u2190":"\u2014",x=d+Ou(h.classId,u.classId,h.advantageBonus),E=p+Ou(u.classId,h.classId,u.advantageBonus);return{top:`${Wi[h.classId]} ${M} ${Wi[u.classId]}`,bottom:(d!==1||p!==1)&&x!==E?`\xD7${x.toFixed(2)} / \xD7${E.toFixed(2)}`:`\xD7${x.toFixed(2)}`,active:g||v}}return{top:r?o+(n?" \u2191 ":" \u2190 ")+a:a+(n?" \u2193 ":" \u2192 ")+o,bottom:(i.classId==="ex"||s.classId==="ex"?"\u5384\u5492\u589E\u4F24  \xD7":c>1?"\u514B\u5236  \xD7":c<1?"\u514B\u5236\u8C03\u8282  \xD7":"\u4F24\u5BB3  \xD7")+c.toFixed(2),active:c!==1}}function SM(t){let e=new Cn(t);return e.colorSpace=an,e}function gf(t,e,n,i,s,r,a,o,l){let c=dn(t,new jd(e,n,i,2,s),r,a,o,l);return c.castShadow=!0,c.receiveShadow=!0,c}function Gg(t,e,n){let i=$n(t,e),s=i.getContext("2d");return n(s,t,e),SM(i)}function Og(t){return new Gt({color:t,toneMapped:!1})}function zg(t,e,n,i,s){let r=Gg(128,128,o=>{let l=o.createRadialGradient(64,64,4,64,64,62);l.addColorStop(0,"rgba(0,0,0,.9)"),l.addColorStop(.59,"rgba(0,0,0,.60)"),l.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=l,o.fillRect(0,0,128,128)}),a=dn(t,new Wt(i,s),new Gt({map:r,transparent:!0,depthWrite:!1}),e,-1.73+n*.11,n);return a.rotation.x=-Math.PI/2+.06,a.renderOrder=1,a}function wA(t,e,n,i,s,r,a,o,l){let c=new es;[[-e/2+s,-n/2],[e/2-s,-n/2],[e/2,-n/2+s],[e/2,n/2-s],[e/2-s,n/2],[-e/2+s,n/2],[-e/2,n/2-s],[-e/2,-n/2+s]].forEach(([d,p],g)=>g?c.lineTo(d,p):c.moveTo(d,p)),c.closePath();let h=new Tr(c,{depth:i,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:2});h.translate(0,0,-i/2);let u=dn(t,h,r,a,o,l);return u.castShadow=u.receiveShadow=!0,u}function TA(t,e,n,i=2.3,s=Ey(Xa,.58)){let r=new Ft;r.position.y=n,r.rotation.set(.2,-.12,0),t.add(r);let a=new Ri({color:ci,roughness:.66,metalness:.34});return gf(r,e,.22,i,.055,a,0,-.18,0),gf(r,e*.9,.22,i*.88,.038,s,0,.035,-.04),r}function Hg(t,e,n=4,i=n,s=3.9){let r=Math.floor(t/i),a=Math.ceil(n/i),o=Math.min(i,n-r*i),l=t%i-(o-1)/2;return{x:l*2.04,y:((a-1)/2-r)*s+l*.21,z:t===e?.42:-.16}}function wM(t,e,n,i){return nM(t,e,n,i,Hg)}function AA(t,e,n){if(e){let r=new Ft;r.position.y=pf(e,n),r.rotation.x=.2,t.add(r);let{width:a,depth:o,thickness:l,top:c,cut:f}=n,h=wA(r,a,o,l,f,new Ri({color:ci,roughness:.92,metalness:0}),0,c-l/2,0);h.rotation.x=-Math.PI/2;let u=Gg(1536,608,(p,g,v)=>mf(p,g,v,e,n)),d=dn(r,new Wt(a,o),new Gt({map:u,transparent:!0,toneMapped:!1}),0,c+.022,0);return d.rotation.x=-Math.PI/2,r.userData.combatGround=!0,r}let i=TA(t,9.8,-1.72,4.4);i.scale.x=.86;let s=[[[-4.36,.16,1.62],[-3.84,.16,1.91],[3.83,.16,1.91],[4.36,.16,1.62]]];aa(i,s,Lt).material.toneMapped=!1,gf(i,7.7,.036,.018,.005,Og(rn),0,-.075,2.205);for(let r=0;r<5;r++){let a=gf(i,.13,.063,.02,.005,Og(ln),-.48+.23*r,-.17,2.21);a.rotation.z=-.26}for(let r of[-1,1])gf(i,1.18,.036,.025,.006,Og(r<0?Lt:ln),r*3.04,-.14,2.21);return i}function Wg(t,e,n=!1){let i=Za(t,e,{printWidth:t.tableWidth,fullBack:!1,deferRegistration:n});return i.userData.deskShadow=mM(i),i}function bM(t,e,n,i=[]){return n.map((s,r)=>{let o={...hf(r,n.length)},l=i[r]??Wg(e,s);return Object.assign(l.userData,{card:s,index:r,slot:o,focus:0}),l.visible=!0,l.rotation.set(o.pitch,o.yaw,o.roll),l.scale.setScalar(o.scale),l.position.set(o.x,o.y,o.z),t.add(l),l})}function TM(t,e,n=[]){let i=new Ft;return{root:i,cards:bM(i,t,e,n),refill(s,r=[],a=[]){let o=new Ft;i.add(o);let l=r.map(c=>this.cards[c]??null);for(let c of this.cards)l.includes(c)||o.attach(c);return this.cards=bM(i,t,s,a.length?a:l),o}}}function EA(){let t=$n(650,350),e=t.getContext("2d"),n=SM(t),i="";function s(r,a){let o=bl(r,a),l=o.top+o.bottom;l!==i&&(i=l,e.clearRect(0,0,650,350),e.textAlign="center",e.fillStyle=ci,e.beginPath(),e.moveTo(66,39),e.lineTo(641,39),e.lineTo(583,254),e.lineTo(8,254),e.fill(),e.strokeStyle=Lt,e.lineWidth=5,e.stroke(),e.fillStyle=o.active?ln:$a,e.font="italic 900 "+(o.top==="VS"?177:95)+"px "+_M,e.fillText(o.top,326,216,560),e.fillStyle=o.active?ln:rn,e.fillRect(80,255,485,65),e.fillStyle=ci,e.font="900 40px "+_M,e.fillText(o.bottom,325,303,460),n.needsUpdate=!0)}return{map:n,update:s}}function AM(t,e,n={}){let i=new Ft,s=new Ft;i.add(s);let r=vf(e,n),a=new Map,o=n.mode==="royale"&&r.length===5,l=!n.compact&&!n.homePreview,c=ap(r,n),f=l||o?AA(i,l?r:null,c):null;o&&!l&&(f.position.y=Kd.y);let h=rp(r,n.preview&&!n.homePreview),u=n.compact||n.homePreview?null:EA();if(u){let E=dn(i,new Wt(1.67,.94),new Gt({map:u.map,transparent:!0,depthWrite:!1,toneMapped:!1}),0,.15,.14);o?(E.position.set(0,1.83,0),E.scale.setScalar(.8)):r.length>6&&(E.scale.setScalar(.67),E.position.set(0,Vg,.12))}let d=r.length>2||n.compact||n.homePreview?t.tableWidth:Math.min(1536,t.detailWidth);for(let[E,w]of r.entries()){let{f:b,x:T,y,z:S,roll:P,scale:k,yaw:F}=w,I=Za(t,b,{printWidth:d,backFacing:!!b.mystery,fullBack:!1,flatFront:b.compactArtwork,compactEffects:b.compactArtwork?n.preview?"display":"battle":void 0});s.add(I),I.position.set(T,y,S),I.rotation.set(-.018,F+(b.mystery?Math.PI:0),P),I.scale.setScalar(k),I.userData.index=b.mystery?-1:E;let U=null;if(l&&f){let Me=yl(T,S);U=zg(f,Me.x,Me.z,1.9,.62),U.position.y=cr.top+.027,U.rotation.x=-Math.PI/2,I.traverse(ae=>{ae.castShadow=!1})}else if((n.preview||o)&&f&&!n.compact){let Me=f.worldToLocal(new W(T,f.position.y,S));U=zg(f,Me.x,Me.z,2.4*k,1.05*k),U.rotation.x=-Math.PI/2,U.position.y=.15,U.material.opacity=.29,I.traverse(ae=>{ae.castShadow=!1})}else f&&!n.compact&&(U=zg(s,T,S,2.1*k,1.16*k));let Y=aa(I,[[[.7,.92,.068],[.51,.71,.068],[.53,.55,.068],[.32,.36,.068],[.38,.12,.068],[.15,-.02,.068]],[[.53,.55,.068],[.3,.61,.068],[.18,.53,.068]],[[-.68,-.41,.068],[-.46,-.26,.068],[-.49,-.13,.068],[-.31,-.01,.068]]],16742523,.4),ce=aa(I,[xl,...sf].map(Me=>Me.map(([ae,Ve])=>[ae,Ve,.1])),rn,.78);ce.visible=!1,Y.visible=!1;let G=null,de=1.085*k+sp;h.has(b.key)&&(G=yM(h.get(b.key)),s.add(G),G.position.set(T,y+(l?0:cp(0,E,!0))-de,S+.16)),a.set(b.key,{card:I,slot:w,shadow:U,cracks:Y,ward:ce,yaw:F,tag:G,tagOffset:de,home:I.position.clone(),scale:k,angle:P,hp:b.hp||1,totalHp:b.hp||1})}let p=r.find(E=>E.f.side==="player"),g=r.find(E=>E.f.side==="enemy");u?.update(p,g);function v(E,w){for(let[b,T]of r.entries()){let{card:y,tag:S,tagOffset:P}=a.get(T.f.key);y.position.y=T.y+(n.homePreview?0:l?w?0:.025*Math.sin(E*1.55+b*2.3):cp(E,b,w)),S&&(S.position.y=y.position.y-P)}}function m(){let E=c.width*f.scale.x,w=c.depth;for(let{card:b,shadow:T}of a.values()){if(!T||!T.visible)continue;let y=b.scale.y,S=yl(b.position.x,b.position.z),P=b.position.y-y*(1.085*Math.abs(Math.cos(b.rotation.z))+.775*Math.abs(Math.sin(b.rotation.z))),k=Math.max(0,P-lp(f.position.y,b.position.z)),F=1+Math.min(k,2)*.17;T.position.x=S.x/f.scale.x,T.position.z=S.z;let I=Math.max(0,Math.min(1,(E/2-.14-Math.abs(S.x))/(y*F),(w/2-.14-Math.abs(S.z))/(.45*y*F)));T.scale.set(y*F*I/f.scale.x,y*F*I,1),T.material.opacity=b.visible?.48*I/(1+k*.8):0}}let _=null;function M(E){if(!l||!E?.preview||n.preview)return;let w=dn(f,new Wt(c.width,c.depth),new Gt({map:Gg(1536,608,(b,T,y)=>mf(b,T,y,E.slots,E.layout)),transparent:!0,depthWrite:!1,toneMapped:!1}),0,cr.top+.024,0);w.rotation.x=-Math.PI/2,w.renderOrder=2,_={previous:E,overlay:w,y:f.position.y},x(0,!1)}function x(E,w){if(!_)return;let b=op(E,w),{previous:T,overlay:y,y:S}=_;f.scale.x=tn(T.layout.width/c.width,1,b),f.position.y=tn(T.y,S,b),y.material.opacity=1-b;for(let P of a.values()){let k=T.slots.find(F=>F.f.id===P.slot.f.id&&P.slot.f.side==="player");k?(P.card.position.set(tn(k.x,P.home.x,b),tn(k.y,P.home.y,b),tn(k.z,P.home.z,b)),P.card.scale.setScalar(tn(k.scale,P.scale,b)),P.card.rotation.y=tn(k.yaw,P.yaw,b),P.card.rotation.z=tn(k.roll,P.angle,b)):(P.card.scale.setScalar(P.scale*(.88+.12*b)),P.card.visible=b>0)}b===1&&(y.removeFromParent(),y.geometry.dispose(),y.material.map.dispose(),y.material.dispose(),_=null)}return l&&m(),{root:i,board:s,floor:f,entries:a,slots:r,matchup:u?.update,floatPreview:n.preview?v:null,groundState:l?{slots:r,layout:c,y:f.position.y,preview:!!n.preview}:null,beginGroundTransition:M,updateGroundTransition:x,updateGroundShadows:l?m:null}}function EM(t){let e=Gs(3549),n=184,i=[],s=new Float32Array(n),r=new Float32Array(n),a=new Float32Array(n*3),o=new Float32Array(n*3),l=new Float32Array(n),c=new Float32Array(n),f=new Ot;for(let[K,ge,R]of[["position",a,3],["color",o,3],["scale",l,1],["shape",c,1]])f.setAttribute(K,new kn(ge,R).setUsage(Vi));for(let K=0;K<n;K++)a[K*3+2]=-50,i[K]=Gn();let h=new Bt({vertexShader:["attribute vec3 color; attribute float scale, shape; varying vec3 vColor; varying float vShape;","uniform float px;void main(){vColor=color;vShape=shape;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=max(.01,scale*px);}"].join(`
`),fragmentShader:["varying vec3 vColor;varying float vShape;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;","vec2 q=gl_PointCoord-.5;float angle=vShape*3.14-.65;vec2 u=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;","float blade=1.-smoothstep(.045,.135,abs(u.x+u.y*.19));float cut=1.-smoothstep(.31,.52,abs(u.y));","float dotCore=1.-smoothstep(.12,.48,abs(q.x)+abs(q.y));float a=vShape>.82?dotCore:blade*cut;","a*=1.-smoothstep(.78,1.,length(p));if(a<.0001)discard;gl_FragColor=vec4(vColor*1.85,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:Mi,uniforms:{px:{value:1}}}),u=new ec(f,h);u.visible=!1,u.frustumCulled=!1,u.renderOrder=5,t.add(u);let d=0;function p(K,ge=ln,R=44,z=1,X=0,ie=null){let fe=new ht(ge);for(let Te=0;Te<R;Te++){let ye=d++%n,D=e()*Xi,C=(.6+e()*2.9)*z,ee=i[ye];if(ee.set(Math.cos(D)*C,Math.sin(D)*C+X,(e()-.12)*2.8),ie){let we=Math.atan2(ie.y,ie.x)+(e()-.5)*(ie.spread??.92);ee.set(Math.cos(we)*C,Math.sin(we)*C,e()*.9)}a.set([K.x,K.y,K.z+.1],ye*3);let ve=e()*.62;o.set([fe.r*(1-ve)+ve,fe.g*(1-ve)+ve,fe.b*(1-ve)+ve],ye*3),l[ye]=3+e()*8,c[ye]=e(),s[ye]=r[ye]=.35+e()*.66}f.attributes.color.needsUpdate=f.attributes.shape.needsUpdate=!0}function g(K,ge,R,z,X){p(K,R,z,X,0,ge)}let v=new Ot().setFromPoints([Gn(),Gn()]),m=new fs({color:Lt,transparent:!0,opacity:0,depthWrite:!1,blending:Mi}),_=new Sa(v,m);_.visible=!1,_.frustumCulled=!1,t.add(_);let M=0,x=new Bt({uniforms:{tint:{value:new ht},life:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;void main(){","float cross=vUv.y-.5;float r=abs(cross)*2.;float flare=pow(max(0.,1.-r),3.2);float runner=fract(vUv.x*6.-life*2.5);","float stripe=exp(-61.*abs(cross-.14*sin(vUv.x*9.+life*3.)))*(.48+.52*step(.22,runner));","float ribbon=exp(-100.*abs(cross+.30-.08*vUv.x));float taper=pow(max(0.,sin(3.14159*vUv.x)),.22);float a=(flare+stripe*.83+ribbon*.62)*taper*life;","a*=smoothstep(0.,.06,min(vUv.x,1.-vUv.x))*(1.-smoothstep(.82,1.,r));","if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),flare*.8)*2.2,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:Mi,side:on}),E=new Ut(new Wt(1,1),x);E.renderOrder=4,t.add(E);let w=.38;function b(K,ge,R,z=.3,X=.38){let ie=_.geometry.attributes.position;ie.setXYZ(0,K.x,K.y,K.z+.12),ie.setXYZ(1,ge.x,ge.y,ge.z+.12),ie.needsUpdate=!0,m.color.set(R).multiplyScalar(2.2),m.opacity=1,M=w=X,E.position.lerpVectors(K,ge,.5),E.position.z+=.14,E.rotation.z=Math.atan2(ge.y-K.y,ge.x-K.x),E.scale.set(Math.hypot(ge.y-K.y,ge.x-K.x),z,1),x.uniforms.tint.value.set(R),x.uniforms.life.value=1;let fe=Gn();for(let Te=0;Te<13;Te++)p(fe.lerpVectors(K,ge,Te/12),R,2,.21)}let T=[!1,!0].map(K=>{let ge=new Ot,R=new kn(new Float32Array(12e3*3),3).setUsage(Vi),z=new kn(new Float32Array(12e3*4),4).setUsage(Vi);ge.setAttribute("position",R),ge.setAttribute("ink",z),ge.setDrawRange(0,0);let X=new Ut(ge,new Bt({uniforms:{inkGain:{value:K?2.35:1}},vertexShader:`attribute vec4 ink; varying vec4 vInk;
        void main() { vInk=ink; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec4 vInk; uniform float inkGain;
        void main() { gl_FragColor=vec4(vInk.rgb * inkGain, vInk.a);
        #include <colorspace_fragment>
        }`,blending:K?Mi:Rs,transparent:!0,depthTest:!1,depthWrite:!1,side:on,forceSinglePass:!0}));return X.visible=!1,X.frustumCulled=!1,X.renderOrder=K?9:8,t.add(X),{geometry:ge,positions:R,colors:z,mesh:X,count:0}}),y=new ht,S=Gn(),P=Gn();function k(K,ge=1,R=0,z=null){let X=z&&new un().copy(t.matrixWorld).invert().multiply(z.matrixWorld),ie=Math.cos(R),fe=Math.sin(R);return(Te,ye,D,C,ee=!1,ve=!1)=>{if(C<.005)return;y.set(ye);let we=T[Number(ve)];function ue(je,me){X?S.set(je,me,.18).applyMatrix4(X):S.set(K.x+ge*(je*ie-me*fe),K.y+ge*(je*fe+me*ie),K.z+.31),we.positions.setXYZ(we.count,S.x,S.y,S.z),we.colors.setXYZW(we.count++,y.r,y.g,y.b,C)}for(let je=1;je<Te.length&&!(we.count+6>we.positions.count);je++){let[me,Je]=Te[je-1],[dt,Le]=Te[je];if(ee)je>1&&(ue(...Te[0]),ue(me,Je),ue(dt,Le));else{let We=Math.hypot(dt-me,Le-Je)||1,at=(Je-Le)*D/(2*We),st=(dt-me)*D/(2*We);ue(me+at,Je+st),ue(me-at,Je-st),ue(dt+at,Le+st),ue(me-at,Je-st),ue(dt-at,Le-st),ue(dt+at,Le+st)}}}}function F(K,ge,R,z,X,ie){if(z<=0||z>1)return;P.lerpVectors(K,ge,z),P.z=Math.max(K.z,ge.z);let fe=Math.hypot(ge.x-K.x,ge.y-K.y)/Math.max(.01,ie);zd(k(P,ie,Math.atan2(ge.y-K.y,ge.x-K.x)),R,z,X,fe)}let I=Array.from({length:2},()=>{let K=new Bt({uniforms:{tint:{value:new ht},life:{value:0}},vertexShader:x.vertexShader,fragmentShader:`varying vec2 vUv;uniform vec3 tint;uniform float life;
        void main(){float x=vUv.x;float taper=max(0.,sin(3.14159*x));
        float d=abs(vUv.y-.19-.62*taper);
        float blade=1.-smoothstep(.009,.055*taper+.011,d);
        float glow=exp(-19.*d)*taper;
        float sweep=smoothstep(x-.18,x,.45+2.6*(1.-life));
        float edge=min(min(x,1.-x),min(vUv.y,1.-vUv.y));
        float a=(blade+glow*.55)*life*sweep*taper*smoothstep(0.,.06,edge);
        if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),blade)*1.8,a);}`,transparent:!0,depthWrite:!1,depthTest:!1,blending:Mi}),ge=new Ut(E.geometry,K);return ge.renderOrder=7,ge.visible=!1,t.add(ge),ge}),U=0;function Y(K,ge,R,z){let X=I[U++%I.length];X.position.copy(K),X.position.z+=.28,X.rotation.z=ge,X.scale.set(z*1.9,z*.65,1),X.material.uniforms.tint.value.set(R),X.material.uniforms.life.value=1,X.visible=!0}let ce=new Bt({uniforms:{tint:{value:new ht},life:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=(uv-.5)*1.25;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;uniform float diamond;void main(){float r=mix(length(vUv),abs(vUv.x)+abs(vUv.y),diamond)*2.;","float angle=atan(vUv.y,vUv.x);float arc=step(.27,fract(angle*1.59+life*.15));float outer=exp(-90.*abs(r-.87))*mix(.22,1.,arc);","float flare=exp(-17.*abs(r-.85));float inner=exp(-124.*abs(r-.70))*arc;","float a=life*(outer+.32*flare+inner*.62)*(1.-smoothstep(.95,1.23,r));","if(a<.0001)discard;gl_FragColor=vec4(tint*2.+.45,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:Mi});ce.uniforms.diamond={value:0};let G=new Ut(new Wt(1.25,1.25),ce);G.renderOrder=4,t.add(G);let de=0,Me=1,ae=ef.map(K=>{let ge=new Ot,R=[],z=(ie,fe)=>R.push(K[ie][0]*.105,K[ie][1]*.091,fe);for(let ie=1;ie<K.length-1;ie++)z(0,.01),z(ie,.01),z(ie+1,.01),z(0,-.01),z(ie+1,-.01),z(ie,-.01);for(let ie=0;ie<K.length;ie++){let fe=(ie+1)%K.length;z(ie,.01),z(ie,-.01),z(fe,-.01),z(ie,.01),z(fe,-.01),z(fe,.01)}ge.setAttribute("position",new At(R,3)),ge.computeVertexNormals();let X=new Ls(ge,new er({metalness:.36,roughness:.13,clearcoat:.82,clearcoatRoughness:.09,transparent:!0,opacity:.73,side:on,depthWrite:!1,forceSinglePass:!0}),20);return X.frustumCulled=!1,X.visible=!1,t.add(X),X}),Ve=[],Ue=new Fn,ne=0;function Se(K,ge){Ve.length=0,ne=.88;for(let R of ae){R.visible=!0;for(let z=0;z<R.count;z++){let X=e()*Xi,ie=1.1+e()*4.2,fe=new ht(Vd(ge,Ve.length));R.setColorAt(z,fe),Ve.push({mesh:R,i:z,p:K.clone().add(Gn((e()-.5)*.57,(e()-.5)*.82,.22)),v:Gn(Math.cos(X)*ie,Math.sin(X)*ie+.55,e()*1.7),r:e()*7,spin:7+e()*13,color:fe,s:[.46+e()*1.4,.42+e()*.82,.52+e()*.88]})}R.instanceColor.needsUpdate=!0}}function ke(K,ge,R=2.4,z="ring"){ce.uniforms.diamond.value=+(z==="diamond"),G.userData.flat=z==="ground",G.position.copy(K),G.position.z+=.21,Me=R,de=.53,ce.uniforms.tint.value.set(ge)}let Ee=[];for(let K of[Lt,Xn,ln]){let ge=aa(t,[lg(1.48,2.15,.09,0),lg(1.41,2.08,.08,.005)],K,.66);ge.visible=!1,Ee.push(ge)}let He=0;function it(K,ge,R,z=Lt,X=!1){He=.48,Ee.forEach((ie,fe)=>{ie.visible=!X||!fe,ie.userData.active=ie.visible,ie.material.color.set(fe===0?z:fe===1?rn:Xn),ie.position.copy(K),ie.position.y+=fe*.19,ie.position.z+=.16+fe*.02,ie.rotation.z=R+fe*.078,ie.scale.setScalar(ge)})}function $(K,ge){for(let z of T){if(z.mesh.visible=z.count>0,z.geometry.setDrawRange(0,z.count),z.count)for(let X of[z.positions,z.colors])X.clearUpdateRanges(),X.addUpdateRange(0,z.count*X.itemSize),X.needsUpdate=!0;z.count=0}for(let z of I){let X=z.material.uniforms.life;X.value=Math.max(0,X.value-K*3.8),z.visible=X.value>0}let R=!1;for(let z=0;z<n;z++){if(s[z]<=0)continue;R=!0,s[z]-=K;let X=i[z],ie=z*3;a[ie]+=X.x*K,a[ie+1]+=X.y*K,a[ie+2]+=X.z*K,X.y-=K*2.6,X.multiplyScalar(Math.exp(-K*1.4)),l[z]=s[z]>0?(3+c[z]*10)*kt(s[z]/r[z]*2,0,1):0}if(R&&(f.attributes.position.needsUpdate=f.attributes.scale.needsUpdate=!0),u.visible=R,M=Math.max(0,M-K),m.opacity=M/w,E.visible=M>0,_.visible=M>0,x.uniforms.life.value=Math.sqrt(M/w),de=Math.max(0,de-K),G.visible=de>0,G.scale.setScalar(Me*(1-(de/.53)**2)),G.userData.flat&&(G.scale.y*=.35),ce.uniforms.life.value=de/.53,He=Math.max(0,He-K),Ee.forEach((z,X)=>{z.visible=He>0&&z.userData.active,z.material.opacity=(.36+X*.12)*He/.48}),ne>0){ne=Math.max(0,ne-K);for(let z of ae)z.visible=ne>0,z.material.opacity=.73*Math.min(1,ne*4);for(let z of Ve){z.p.addScaledVector(z.v,K),z.v.y-=K*3.2,Ue.position.copy(z.p);let X=.88-ne,ie=z.r+X*z.spin;Ue.rotation.set(ie,z.i+X*z.spin*.7,ie*.63),Ue.scale.set(...z.s),Ue.updateMatrix(),z.mesh.setMatrixAt(z.i,Ue.matrix),z.mesh.setColorAt(z.i,y.copy(z.color).multiplyScalar(.6+1.54*tf(ie)))}for(let z of ae)z.instanceMatrix.needsUpdate=!0,z.instanceColor.needsUpdate=!0}h.uniforms.px.value=ge}function Pe(){for(let K of T)K.mesh.visible=!1,K.count=0,K.geometry.setDrawRange(0,0);for(let K of I)K.material.uniforms.life.value=0,K.visible=!1;u.visible=E.visible=_.visible=G.visible=!1;for(let K of Ee)K.visible=!1;s.fill(0),l.fill(0),f.attributes.scale.needsUpdate=!0,M=de=He=ne=0;for(let K of ae)K.visible=!1}return{burst:p,beam:b,shock:ke,sparks:g,slash:Y,projectile:F,inkAt:k,shatter:Se,afterimage:it,reset:Pe,update:$}}var Xg=820,CA=Math.PI*2,qg=24,RA=8,Ms=256,Ur=64,no,io,so,ro,PA=[[0,"#decfff"],[.19,"#b8a1ff"],[.39,"#f9e6b4"],[.53,"#fff7df"],[.72,"#d5baff"],[1,"#decfff"]];function xf(t,e){t.beginPath(),t.moveTo(e[0],e[1]);for(let n=2;n<e.length;n+=2)t.lineTo(e[n],e[n+1]);t.stroke()}function IM(){if(no)return no;no=document.createElement("canvas"),no.width=Ms,no.height=Ur;let t=no.getContext("2d"),e=t.createLinearGradient(0,0,0,64);for(let[s,r]of[[0,"#f8e6ff"],[.06,"#9684cd"],[.17,"#36244edb"],[.46,"#48315cba"],[.69,"#2f184cbf"],[.89,"#6f518ac7"],[1,"#e1b9ee"]])e.addColorStop(s,r);t.fillStyle=e,t.fillRect(0,0,256,64);let n=t.createLinearGradient(0,0,Ms,0);for(let[s,r]of PA)n.addColorStop(s,r);t.fillStyle=n,t.fillRect(0,4,Ms,2),t.fillRect(0,56,Ms,1.5);let i=[[10,34,22,34,34,19,34,45,45,32],[64,35,77,19,89,31,76,46,76,30],[104,39,116,25,126,25,117,39,129,39],[151,43,151,22,166,34,176,22,176,43],[201,33,212,21,224,33,212,45,206,38],[234,38,245,26]];t.lineJoin="bevel";for(let[s,r,a]of[[1.7,"#9d64ee",4],[0,n,3.3]]){t.save(),t.translate(0,s),t.strokeStyle=r,t.lineWidth=a;for(let o of i)xf(t,o);t.restore()}return no}var Sl=.43,$g=-.28,gp=.397;function LM(){if(io)return io;io=document.createElement("canvas"),io.width=io.height=192;let t=io.getContext("2d");t.translate(96,96);let e=t.createRadialGradient(0,0,4,0,0,84);e.addColorStop(0,"#fff2a8bd"),e.addColorStop(.38,"#dfb5fa77"),e.addColorStop(1,"#9a61ec00"),t.fillStyle=e,t.fillRect(-96,-96,192,192),t.strokeStyle="#ffe8b2",t.lineWidth=2.8;for(let s=0;s<4;s++)xf(t,[-22,-49,0,-69,21,-49]),xf(t,[0,-71,0,-84]),t.rotate(Math.PI/2);let n=[[0,-54],[42,0],[0,54],[-42,0]],i=["#fff2ae","#b99ce6","#5f3e92","#e9ceff"];for(let s=0;s<4;s++)t.beginPath(),t.moveTo(-5,3),t.lineTo(...n[s]),t.lineTo(...n[(s+1)%4]),t.closePath(),t.fillStyle=i[s],t.fill();return t.strokeStyle="#fff4cb",t.lineWidth=3,xf(t,[0,-54,42,0,0,54,-42,0,0,-54]),t.fillStyle="#fffce6",t.shadowColor="#ffdc71",t.shadowBlur=10,t.beginPath(),t.moveTo(-5,-29),t.lineTo(1,-3),t.lineTo(18,3),t.lineTo(0,8),t.lineTo(-5,30),t.lineTo(-10,9),t.lineTo(-27,3),t.lineTo(-11,-3),t.closePath(),t.fill(),io}function DM(t,e){return(.93+.07*Math.cos(e*1.8))*Math.max(0,1-Math.max(0,t-.1)/.22)}function kM(){if(so)return so;so=document.createElement("canvas"),so.width=so.height=128;let t=so.getContext("2d");t.translate(64,64);let e=t.createRadialGradient(0,0,1,0,0,61);return e.addColorStop(0,"#fffbe8"),e.addColorStop(.14,"#ffe2acdc"),e.addColorStop(.45,"#d7aaff77"),e.addColorStop(1,"#aa7eff00"),t.fillStyle=e,t.fillRect(-64,-64,128,128),t.fillStyle="#fff4cd",t.beginPath(),t.moveTo(-62,0),t.lineTo(-6,-4),t.lineTo(0,-35),t.lineTo(4,-4),t.lineTo(62,0),t.lineTo(6,3),t.lineTo(0,35),t.lineTo(-4,3),t.closePath(),t.fill(),so}var wl=[];for(let t of[-.49,.49])for(let e of[-1,1])wl.push({slope:t,side:e});wl.push({core:!0});function FM(t,e){let n=e%3.8/3.8,i=Math.min(1,n/.65),s=.94*(1-i*i),r=Math.sqrt(1-(s/.96)**2);for(let a of wl)if(a.core){let o=t?Math.max(0,1-Math.abs(t-.16)/.17):Math.max(0,1-Math.abs(n-.65)/.14);Object.assign(a,{x:0,y:$g,z:gp+.012,width:.37+.4*o,height:.32+.17*o,angle:0,opacity:.18+.82*o}),t&&(a.opacity*=Math.max(0,1-t/.43))}else a.x=s*a.side,a.y=-.13+a.slope*a.x-.15*r,a.z=(a.slope>0?.38:.29)*r+.012,a.angle=Math.atan(a.slope+.15*a.x/(.96**2*r)),a.width=.24,a.height=.085,a.opacity=t?0:.93*Math.sin(Math.PI*i)**.55}function vp(t,e){return t.sealed?0:t.sealBrokenAt==null||e?1:Math.min(1,(performance.now()-t.sealBrokenAt)/Xg)}function UM(){if(ro)return ro;ro=document.createElement("canvas"),ro.width=Ms,ro.height=Ur;let t=ro.getContext("2d"),e=t.createLinearGradient(0,0,Ms,Ur);for(let[n,i]of[[0,"#74579155"],[.32,"#b28ed438"],[.57,"#e1c6f424"],[.6,"#fff0da83"],[.65,"#e8caff32"],[1,"#c4acdc18"]])e.addColorStop(n,i);return t.fillStyle=e,t.fillRect(0,0,Ms,Ur),t.strokeStyle="#f9e7ff96",t.lineWidth=2,t.strokeRect(1,1,Ms-2,Ur-2),t.strokeStyle="#fff2ca66",t.lineWidth=1,xf(t,[0,0,Ms,Ur]),ro}var qs=[];for(let t of[-.49,.49]){let e=function(n,i){let s=n*CA/qg,r=.96*Math.cos(s);return{x:r,y:-.13+t*r-.15*Math.sin(s)+i*(t>0?.12:.096),z:(t>0?.38:.29)*Math.sin(s),u:-n/qg*RA,v:i>0?0:1}};for(let n=0;n<qg;n++){let i=e(n,1),s=e(n+1,1),r=e(n+1,-1),a=e(n,-1),o=n%2?[[i,s,a],[s,r,a]]:[[i,s,r],[i,r,a]];for(let l of o){let c=new W;for(let h of l)c.add(h);c.multiplyScalar(1/3);let f=Math.hypot(c.x,c.z-gp);qs.push({points:l,center:c,delay:Math.min(.23,f*.2),spin:Math.sin(qs.length*2.31)*2.4})}}}var yf=qs.length*3,IA=[[[-.83,.65,.13],[-.67,.78,.16],[-.56,.36,.2],[-.76,.23,.17]],[[.62,.23,.22],[.79,.49,.15],[.84,.14,.12],[.7,-.08,.19]],[[-.79,-.53,.16],[-.69,-.4,.2],[-.63,-.6,.23],[-.73,-.72,.17]]];for(let t of IA){let e=t.map(([n,i,s],r)=>({x:n,y:i,z:s,u:+(r===1||r===2),v:+(r>=2)}));for(let n of[[0,1,2],[0,2,3]]){let i=n.map(r=>e[r]),s=new W;for(let r of i)s.add(r);s.multiplyScalar(1/3),qs.push({points:i,center:s,glass:!0,delay:.22,spin:Math.sin(qs.length*2.31)*2.4})}}function BM(t,e,n){let i=.16+t.delay,s=Math.max(0,(e-i)/(1-i)),r=s*(2-s),{center:a,spin:o,points:l}=t,c=Math.sin(o*r),f=Math.cos(o*r),h=Math.cos(o*s*1.2);for(let u=0;u<3;u++){let d=l[u],p=d.x-a.x,g=d.y-a.y;n[u].set(a.x*(1+.42*r)+(p*f-g*c)*h,a.y+(a.y+.23)*.55*r-.32*s**2+p*c+g*f,d.z+a.z*.85*r+p*Math.sin(o*s))}}var Mf=[new W,new W,new W],CM=new Float32Array(qs.flatMap(t=>t.points.flatMap(e=>[e.x,e.y,e.z]))),LA=new Float32Array(qs.flatMap(t=>t.points.flatMap(e=>[e.u,1-e.v]))),NM=t=>1-Math.max(0,(t-.36)/.64)**1.4;function OM(t,e){let n=Math.max(0,t-e.delay);return Math.min(1,n/.1)*Math.max(0,1-n/.65)}function DA(){let t=new Ot;t.setAttribute("position",new kn(CM.slice(),3).setUsage(Vi)),t.setAttribute("uv",new kn(LA,2));let e=new Float32Array(qs.length*3*4).fill(1);t.setAttribute("color",new kn(e,4).setUsage(Vi));let n=new Cn(IM());n.colorSpace=an,n.wrapS=_r;let i=new Cn(UM());i.colorSpace=an,t.addGroup(yf,CM.length/3-yf,1),t.addGroup(0,yf,0);let s=new Ut(t,[n,i].map(f=>new Gt({map:f,side:on,transparent:!0,depthWrite:!1,toneMapped:!1})));s.renderOrder=5,s.frustumCulled=!1;let r=new Ut(t,new Gt({color:16771782,vertexColors:!0,wireframe:!0,transparent:!0,depthWrite:!1}));r.renderOrder=6,r.frustumCulled=!1;let a=new Cn(LM());a.colorSpace=an;let o=new Ut(new Wt(Sl,Sl),new Gt({map:a,transparent:!0,depthWrite:!1,toneMapped:!1}));o.position.set(0,$g,gp),o.renderOrder=7,s.add(r,o);let l=new Cn(kM());l.colorSpace=an;let c=new Wt(1,1);for(let f of wl){let h=new Ut(c,new Gt({map:l,transparent:!0,side:on,depthWrite:!1,toneMapped:!1,blending:Mi}));h.renderOrder=8,s.add(h)}return s}function zM(t,e,n){let i=t.userData.rune;if(e>=1){i&&(i.removeFromParent(),Ui(i),delete t.userData.rune);return}i||(i=t.userData.rune=DA(),t.add(i)),i.material[0].map.offset.x=n*.12;for(let c of i.material)c.opacity=NM(e);let[s,r]=i.children;r.material.opacity=DM(e,n),FM(e,n);for(let[c,f]of wl.entries()){let h=i.children[2+c];h.visible=f.opacity>.005,h.position.set(f.x,f.y,f.z),h.rotation.z=f.angle,h.scale.set(f.width,f.height,1),h.material.opacity=f.opacity}if(s.visible=e>0,!e)return;let a=i.geometry.attributes.position,o=i.geometry.attributes.color,l=0;for(let c of qs){BM(c,e,Mf);let f=OM(e,c);for(let h of Mf)o.setW(l,f),a.setXYZ(l++,h.x,h.y,h.z)}a.needsUpdate=!0,o.needsUpdate=!0}var kA=[...qs.slice(yf/3),...qs.slice(0,yf/3)],RM,PM;function Yg(t,e,n,i,s,r){RM??=t.createPattern(IM(),"repeat"),PM??=t.createPattern(UM(),"no-repeat");let a=Math.cos(n),o=Math.sin(n);t.save(),t.scale(e/1.55,-e/1.55),t.globalAlpha*=NM(i);for(let l of kA){if(l.center.z*a>=0!==r)continue;BM(l,i,Mf);for(let k of Mf)k.x=k.x*a+k.z*o;let[c,f,h]=Mf,[u,d,p]=l.points,g=(d.u-u.u)*Ms,v=(d.v-u.v)*Ur,m=(p.u-u.u)*Ms,_=(p.v-u.v)*Ur,M=g*_-v*m,x=((f.x-c.x)*_-(h.x-c.x)*v)/M,E=((f.y-c.y)*_-(h.y-c.y)*v)/M,w=(g*(h.x-c.x)-m*(f.x-c.x))/M,b=(g*(h.y-c.y)-m*(f.y-c.y))/M,T=new Path2D;T.moveTo(c.x,c.y),T.lineTo(f.x,f.y),T.lineTo(h.x,h.y),T.closePath();let y=l.glass?PM:RM,S=(u.u+(l.glass?0:s*.12))*Ms,P=u.v*Ur;y.setTransform(new DOMMatrix([x,E,w,b,c.x-x*S-w*P,c.y-E*S-b*P])),t.fillStyle=y,t.fill(T),i>0&&(t.strokeStyle="rgba(255,234,198,"+OM(i,l)+")",t.lineWidth=.006,t.stroke(T))}if(r&&a>0&&(t.save(),t.globalAlpha*=DM(i,s),t.translate(gp*o,$g),t.scale(a,-1),t.drawImage(LM(),-Sl/2,-Sl/2,Sl,Sl),t.restore()),r===a>=0){FM(i,s),t.globalCompositeOperation="lighter";for(let l of wl)l.opacity<=.005||(t.save(),t.globalAlpha*=l.opacity,t.translate(l.x*a+l.z*o,l.y),t.scale(a,1),t.rotate(l.angle),t.drawImage(kM(),-l.width/2,-l.height/2,l.width,l.height),t.restore())}t.restore()}var ao={width:2.3,height:2.96},_s=Math.PI*2,Qg=-1.17,xp=-1.21,e1=1.09,yp=.63,Mp=14,VM=7.4,_p=[[[-14,15,0,-21,15,13],[-8,4,8,4],[0,10,0,22]],[[-14,-11,0,-22,13,-10,0,2,0,21],[-11,6,0,14,10,6]],[[-11,21,-11,-19,13,-4,-11,7],[3,4,14,17]],[[-13,-17,0,-5,13,-17],[0,-5,0,20],[-10,0,0,10,10,0]]],Kg=[],Zg=[],bp=[_s/64,-_s/46];function XM(t,e,n=!1){t.beginPath(),t.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)t.lineTo(e[i],e[i+1]);n&&t.closePath(),t.stroke()}function $M(t,e){t.lineJoin="bevel";for(let[n,i]of[["#aa51ff32",14],["#c28cff77",9],["#633f81",5.8],["#fff4cd",3]]){t.strokeStyle=n,t.lineWidth=i;for(let s of _p[e])XM(t,s)}}function YM(t,e,n,i){t.save(),t.translate(e,n),t.scale(i,i);let s=t.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,"#fff7d6"),s.addColorStop(.12,"#ffe9aedd"),s.addColorStop(.38,"#d98dff94"),s.addColorStop(1,"#ae65ff00"),t.fillStyle=s,t.fillRect(-1,-1,2,2),t.beginPath(),t.moveTo(-1,0),t.lineTo(-.1,-.08),t.lineTo(0,-.7),t.lineTo(.08,-.08),t.lineTo(1,0),t.lineTo(.1,.08),t.lineTo(0,.7),t.lineTo(-.08,.08),t.closePath(),t.fillStyle="#fff6db",t.fill(),t.restore()}function KM(t){if(Zg[t])return Zg[t];let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");n.translate(64,64),n.scale(2,2),$M(n,t);let i=_p[t][0];return YM(n,i[2],i[3],11),Zg[t]=e}function ZM(t){if(Kg[t])return Kg[t];let e=document.createElement("canvas");e.width=e.height=1024;let n=e.getContext("2d");n.translate(512,512),n.scale(2,2);let i=t===0,s=i?237:168,r=i?183:130;n.beginPath(),n.arc(0,0,s,0,_s),n.arc(0,0,r,0,_s,!0),n.fillStyle=i?"#55386362":"#725a8429",n.fill();for(let o of[s,r]){let l=n.createRadialGradient(0,0,o-13,0,0,o+13);l.addColorStop(0,"#ab63fa00"),l.addColorStop(.4,"#c887ff66"),l.addColorStop(.5,"#ffe4c6c9"),l.addColorStop(.6,"#d59bff78"),l.addColorStop(1,"#a364ff00"),n.fillStyle=l,n.fillRect(-256,-256,512,512),n.beginPath(),n.arc(0,0,o,0,_s),n.strokeStyle="#503963",n.lineWidth=4.8,n.stroke(),n.strokeStyle=i?"#fff0be":"#f6dcff",n.lineWidth=2.6,n.stroke()}let a=i?16:8;for(let o=0;o<a;o++){n.save(),n.translate(0,-(s+r)/2);let l=i?.78:.54;n.scale(l,l),$M(n,(o+t)%_p.length),n.restore(),o%(i?4:3)===0&&YM(n,0,-(i?s:r),i?18:12),n.rotate(_s/a)}if(!i)for(let o=0;o<2;o++){for(let[l,c]of[["#59436d",4],["#dfc4eb",1.7]])n.strokeStyle=l,n.lineWidth=c,XM(n,[0,-130,112.6,65,-112.6,65],!0);n.rotate(Math.PI)}return Kg[t]=e}function jM(t,e,n){let i=e/VM+t/Mp,s=i-Math.floor(i),r=e-s*VM,o=(t*7+Math.floor(i)*5)%16*_s/16+Math.PI/2+r*bp[0],l=.82*Math.sin(o);n.x=e1*.82*Math.cos(o)+Math.sin(s*Math.PI)*.077*Math.sin(t+s*_s),n.z=yp*l*Math.sin(xp);let c=Qg+yp*l*Math.cos(xp);n.y=c+(1.43-c)*s,n.size=.14+.052*(.5+.5*Math.sin(t*4.2)),n.roll=.22*Math.sin(o+s*_s);let f=.89+.1*Math.sin(s*_s*1.5+t);n.alpha=f*Math.min(1,s/.085)*Math.min(1,Math.max(0,(1.43-n.y)/(1.43-1.085)))}var wi={};function Sp(t,e){return e?0:(t.sealBrokenAt??performance.now())/1e3}function jg(t,e){let n=(t[0]+t[2]+t[4])/3,i=(t[1]+t[3]+t[5])/3;return{points:t,x:n,y:i,spin:Math.sin(e*4.1+.7)*1.4}}var t1=Array.from({length:16},(t,e)=>{let n=e*_s/16,i=(e+1)*_s/16;return jg([0,0,Math.cos(n),Math.sin(n),Math.cos(i),Math.sin(i)],e)}),n1=[jg([-1,-1,1,-1,1,1],0),jg([-1,-1,1,1,-1,1],1)],JM=t=>Math.max(0,(t-.15)/.85),QM=t=>1-Math.max(0,(t-.4)/.6)**1.3;function e_(t,e,n){let i=e*(2-e),s=t.spin*i,r=Math.cos(s),a=Math.sin(s);n.a=r,n.b=a,n.c=-a,n.d=r,n.e=t.x*(1+1.1*i)-r*t.x+a*t.y,n.f=t.y*(1+1.1*i)-a*t.x-r*t.y}var $i={};function Jg(t,e,n){let i=t.attributes.position,s=0;for(let r of e){e_(r,n,$i);for(let a=0;a<6;a+=2){let o=r.points[a],l=r.points[a+1];i.setXYZ(s++,$i.a*o+$i.c*l+$i.e,$i.b*o+$i.d*l+$i.f,0)}}i.needsUpdate=!0}function GM(t){let e=new Ot;return e.setAttribute("position",new kn(new Float32Array(t.length*9),3).setUsage(Vi)),e.setAttribute("uv",new At(t.flatMap(n=>n.points.map(i=>(i+1)*.5)),2)),Jg(e,t,0),e}function HM(t,e){let n=new Cn(t);return n.colorSpace=an,n.anisotropy=e,new Gt({map:n,transparent:!0,depthWrite:!1,toneMapped:!1,side:on})}function t_(t){let e=new Ft,n=new Ft;n.position.y=Qg,n.rotation.x=xp,n.scale.set(e1,yp,1),e.add(n);let i=GM(t1),s=GM(n1);for(let a=0;a<bp.length;a++){let o=new Ut(i,HM(ZM(a),t));o.renderOrder=2+a,o.frustumCulled=!1,n.add(o)}let r=_p.map((a,o)=>HM(KM(o),t));for(let a=0;a<Mp;a++){let o=r[a%r.length],l=new Ut(s,a<r.length?o:o.clone());l.renderOrder=4,l.frustumCulled=!1,e.add(l)}return e}function n_(t,e,n){let i=QM(n),s=JM(n),r=t.children[0];s>0&&(Jg(r.children[0].geometry,t1,s),Jg(t.children[1].geometry,n1,s));for(let[a,o]of r.children.entries())o.rotation.z=e*bp[a],o.material.opacity=i;for(let a=0;a<Mp;a++){jM(a,e,wi);let o=t.children[a+1];o.position.set(wi.x,wi.y,wi.z),o.scale.setScalar(wi.size*.5),o.rotation.z=wi.roll,o.material.opacity=wi.alpha*i}}function WM(t,e){t.save(),t.scale(1,-1),t.drawImage(e,-1,-1,2,2),t.restore()}function qM(t,e,n,i){if(!i){WM(t,e);return}for(let s of n){e_(s,i,$i),t.save(),t.transform($i.a,$i.b,$i.c,$i.d,$i.e,$i.f);let r=s.points;t.beginPath(),t.moveTo(r[0],r[1]),t.lineTo(r[2],r[3]),t.lineTo(r[4],r[5]),t.closePath(),t.clip(),WM(t,e),t.restore()}}function i1(t,e,n,i,s,r,a){let o=Math.sin(i),l=Math.cos(i),c=JM(r),f=Math.min(e/ao.width,n/ao.height);if(t.save(),t.translate(e/2,n/2),t.scale(f,-f),t.globalAlpha*=QM(r),!a){t.save(),t.translate(0,Qg),t.scale(e1,yp*Math.cos(xp));for(let[h,u]of bp.entries())t.save(),t.rotate(s*u),qM(t,ZM(h),t1,c),t.restore();t.restore()}for(let h=0;h<Mp;h++)jM(h,s,wi),wi.x*o+wi.z*l>=0===a&&(t.save(),t.globalAlpha*=wi.alpha,t.translate(wi.x,wi.y),t.rotate(wi.roll),t.scale(wi.size*.5,wi.size*.5),qM(t,KM(h%4),n1,c),t.restore());t.restore()}var s1=new Map;function Yn(t,e,n,i,s,r,a=0){t.save(),t.translate(e,n),t.rotate(a),t.scale(i,s);let o=t.createRadialGradient(0,0,0,0,0,1);for(let[l,c]of r)o.addColorStop(l,c);t.fillStyle=o,t.fillRect(-1,-1,2,2),t.restore()}function _f(t){if(s1.has(t))return s1.get(t);let e=document.createElement("canvas");e.width=384,e.height=256;let n=e.getContext("2d");if(n.globalCompositeOperation="lighter",t==="impact"){let i=[[0,"#ffffff"],[.2,"#fffaffd8"],[.54,"#e8ddff64"],[1,"#d7cfff00"]],s=[[0,"#ffffff"],[.28,"#fffffff2"],[.66,"#fff8ff5a"],[1,"#ffffff00"]];Yn(n,192,128,152,120,i),Yn(n,192,128,191,15,s,-.07),Yn(n,192,128,98,7,s,-.92),Yn(n,192,128,48,45,s)}else if(t==="curse"){n.globalCompositeOperation="source-over";let i=[[0,"#180630e0"],[.46,"#391368a8"],[.78,"#551c914d"],[1,"#260a4700"]],s=[[0,"#4c145acc"],[.52,"#7d207c70"],[1,"#310a4400"]];Yn(n,192,242,204,56,i),Yn(n,118,232,134,48,s,-.14),Yn(n,266,232,134,48,s,.14);for(let r of[-1,1]){let a=192+r*168;Yn(n,a,142,54,130,i),Yn(n,a-18*r,206,56,74,s,r*.22),Yn(n,a-10*r,76,40,74,i,-r*.15)}Yn(n,192,10,174,24,[[0,"#300f5988"],[.65,"#3b146e38"],[1,"#20083c00"]])}else if(t==="curseGlow"){let i=[[0,"#9e5eff96"],[.44,"#7030ec4c"],[1,"#4f1db800"]],s=[[0,"#e62e8a7e"],[.48,"#a41c6438"],[1,"#68104000"]];Yn(n,192,238,172,42,i),Yn(n,192,248,128,28,s);for(let r of[-1,1]){let a=192+r*166;Yn(n,a,152,34,106,i,r*.06),Yn(n,a-12*r,196,26,62,s,r*.18),Yn(n,a-6*r,94,22,58,i,-r*.12)}}else{let i=t==="buff",s=i?ln:Xn,r=i?"#ff9a19":"#884bff",a=[[0,s+"c0"],[.43,r+"85"],[1,r+"00"]],o=[[0,i?"#fff5c5":"#ffc4fc"],[.28,s+"cb"],[1,s+"00"]];Yn(n,192,128,186,76,[[0,s+"46"],[.65,s+"24"],[1,s+"00"]]);for(let l of[-1,1]){let c=192+l*143;Yn(n,c,130,44,117,a),Yn(n,c,128,10,109,o,l*.035),Yn(n,c-l*18,142+l*12,5,66,a,l*.08),Yn(n,c+l*6,112,21,33,o)}}return s1.set(t,e),e}function r1(t){let e=new Cn(_f(t));return e.colorSpace=an,new Gt({map:e,transparent:!0,depthWrite:!1,blending:t==="curse"?Rs:Mi,toneMapped:!1})}var FA=2.04,UA=1.43,wp=t=>t==="curse"||t==="curseGlow"?[1.62,2.24]:[FA,UA];function i_(t,e,n){return{y:(t==="buff"?1:-1)*(n?-.05:-.74+1.52*e),opacity:n?.6:Math.min(1,.32+e*6,(1-e)*4)}}function a1(t,e,n,i,s,r,a,o=0){if(e==="curse"){let[h,u]=wp("curse"),d=i?.85:.74+.26*Math.sin(o*5.2);t.save(),t.scale(s/1.55,r/2.17),t.globalCompositeOperation="source-over",t.globalAlpha*=a,t.drawImage(_f("curse"),-h/2,-u/2,h,u),t.globalCompositeOperation="lighter",t.globalAlpha*=d,t.drawImage(_f("curseGlow"),-h/2,-u/2,h,u),t.restore();return}let l=i_(e,n,i),[c,f]=wp(e);t.save(),t.scale(s/1.55,r/2.17),t.globalCompositeOperation="lighter",t.globalAlpha*=l.opacity,t.drawImage(_f(e),-c/2,-l.y-f/2,c,f),t.restore()}function o1(t,e,n,i,s,r=0){let a=e==="curse",o=t.userData.statusInk??={};if(a){let f=s>.005;if(!f&&!o.curse&&!o.curseGlow)return;for(let[h,u,d,p]of[["curse",7,.1,1],["curseGlow",10,.13,i?.85:.74+.26*Math.sin(r*5.2)]]){let g=o[h];if(!g){if(!f)continue;g=o[h]=new Ut(new Wt(...wp(h)),r1(h)),t.add(g),g.renderOrder=u}g.visible=f,g.position.set(0,0,d),g.material.opacity=s*p}return}let l=o[e];l||(l=o[e]=new Ut(new Wt(...wp(e)),r1(e)),t.add(l),l.renderOrder=12);let c=i_(e,n,i);l.visible=n<1,l.position.set(0,c.y,.12),l.material.opacity=c.opacity}function s_(t,e,n,i,s){t.save(),t.globalCompositeOperation="lighter",t.globalAlpha*=s,t.drawImage(_f("impact"),e-i/2,n-i/3,i,i*2/3),t.restore()}function r_(t,e,n,i,s,r){let a=t.impactLight;!a&&r>0&&(a=t.impactLight=new Ut(new Wt(1,2/3),r1("impact")),a.material.depthTest=!1,a.renderOrder=18,t.board.add(a)),a&&(a.visible=r>0,a.material.opacity=r,a.position.set(e,n,i),a.scale.setScalar(s))}var Tp=240,Tl=145,bf=.36,Sf=1.15,BA=[{start:.2,height:3.1,speed:1,drift:-.72,arc:.29,spin:-.44,restitution:.25,exitDelay:.025},{start:.36,height:3.9,speed:4,drift:.46,arc:-.43,spin:.29,restitution:.16,exitDelay:.066},{start:.245,height:4.35,speed:2,drift:.82,arc:.15,spin:.53,restitution:.22,exitDelay:0},{start:.32,height:2.85,speed:2,drift:-.32,arc:-.31,spin:-.24,restitution:.31,exitDelay:.042},{start:.43,height:4.65,speed:3,drift:-.19,arc:.18,spin:.19,restitution:.17,exitDelay:.012}];function NA(t){let{start:e,height:n,speed:i,drift:s,arc:r,spin:a,restitution:o,exitDelay:l}=t,c=Math.sqrt(i*i+2*Tl*n),f=(c-i)/Tl,h=e+f,u=[],d=[],p=h,g=c*o;for(let v=0;v<=Math.ceil(Sf*Tp);v++){let m=v/Tp,_=Math.max(0,m-e),M=m-h,x=M>=0,E,w,b=Math.max(0,1-_/f);if(!x)E=n-i*_-.5*Tl*_*_,w=a*b;else{for(;g>.35&&m>=p+2*g/Tl;)p+=2*g/Tl,g*=o;let y=m-p;E=g>.35?Math.max(0,g*y-.5*Tl*y*y):0,w=-a/f/31*Math.sin(31*M)*Math.exp(-21*M)}let T=b*b;if(u.push({visible:m>=e,landed:x,distance:E,x:s*T,y:r*T,roll:w,pitch:-.42*w,yaw:.65*w,flash:x?Math.max(0,1-M/.115):0,recoil:x?Math.sin(M*42)*Math.exp(-19*M):0}),v<=Math.ceil(bf*Tp)){let y=Math.max(0,m-l);d.push({x:-(1.65+s*.6)*y-4*y*y,y:(4.1+r)*y-1.9*y*y,roll:(a*4.2+.36)*y})}}return{arrival:u,departure:d}}var a_=BA.map(NA);function Al(t,e){let n=ms(t.map(r=>r.id).join("|")),i=n%4,s=n&4?1:3;return t.map((r,a)=>{if(a===e)return a_[4];let o=a_[i];return i=(i+s)%4,o})}function o_(t,e){return t[Math.min(t.length-1,Math.max(0,Math.round(e*Tp)))]}var Ap=(t,e)=>o_(e.departure,t),Ep=(t,e)=>o_(e.arrival,t);var bs=(t,e,n)=>Math.max(0,Math.min(1,(t-e)/(n-e))),Br=t=>t*t*(3-2*t),oo=-1.19;function Cp(t,e){let n=Br(bs(t,.02,.29)),i=bs(t,.285,.54),s=e?bs(t,.58,.815):0,r=Br(bs(t,.8,.95)),a=Br(bs(t,.285,.38))*(1-r),o=i*i*(2.35-1.35*i),l=Math.sin(s*Math.PI);return{charge:n,head:o,second:s,aftershock:l,release:r,strength:a,pilot:Br(bs(t,.22,.38)),tail:.96*r*r,spread:.57+.43*Br(bs(t,.32,.54))+.23*l,exposure:Br(bs(t,.035,.25))*(1-r),lift:-.065*n*(1-Br(bs(t,.285,.37)))+(.34*Br(bs(t,.3,.49))+.11*l)*(1-Br(bs(t,.69,.95)))}}var OA=`varying vec2 inkUV;
void main(){inkUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,zA=`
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
}`,VA=`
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
  vec3 violet=vec3(.43,.22,1.);
  vec3 dye=mix(amber,violet,smoothstep(.75,.98,side)*(.14+.18*braid));
  vec3 col=mix(dye,vec3(1.,.96,.73),clamp(core+.58*braid+.8*crest+secondFront,0.,1.));
  gl_FragColor=vec4(col*(.89+.37*braid+.62*crest),clamp(a,0.,.96));
}`,GA=`
uniform float clock, pilot, head, tail, exposure, strength, second, overdrive, smokeOpacity;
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
  float smoke=smokeOpacity*.82*sky;
  vec3 dark=mix(vec3(.031,.018,.062),vec3(.17,.115,.038),halo*.55);
  float alpha=smoke+light*(1.-smoke);
  vec3 col=mix(dark*smoke,vec3(1.,.86,.38),light);
  gl_FragColor=vec4(col/max(alpha,.001),alpha);
}`,HA=`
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
  col=mix(col,vec3(.62,.42,1.),teeth*.34);
  gl_FragColor=vec4(col*(1.+strength*.28+overdrive*.30),alpha);
}`;function l1(t,e,{smoke:n=!0}={}){let i=Object.fromEntries(["clock","charge","head","tail","pilot","second","exposure","strength","spread","release","overdrive"].map(h=>[h,{value:0}]));i.smokeOpacity={value:Number(n)};function s(h,u=OA){return new Bt({vertexShader:u,fragmentShader:h,uniforms:i,transparent:!0,depthWrite:!1})}let r=t(new Wt(1,1),s(GA)),a=t(new Bo(1,1,1,40,22,!0),s(VA,zA)),o=t(new Wt(1,1),s(HA));o.position.set(0,oo,.12);let l=Array.from({length:e?3:2},(h,u)=>{let d=t(new qr(1,.024,6,72),new Gt({color:u===1?16762880:16770967,transparent:!0,depthWrite:!1}));return d.rotation.x=1.32,d});function c(h,u,d,p){i.clock.value=h;for(let M of["charge","head","tail","pilot","second","exposure","strength","spread","release"])i[M].value=u[M];i.overdrive.value=u.aftershock;let g=(e?1.13:1)*(p?.52:1);i.smokeOpacity.value=Number(n&&!p),a.position.set(0,oo,-.61),a.scale.set(g,d,.38),a.visible=u.head>.001&&u.strength>.001;let v=.68;r.position.set(0,oo+(d-v)/2,-.99),r.scale.set(p?1.52:g*5.7,d+v,1),r.visible=u.exposure>.001;let m=g*(2.85*u.charge+.52*u.strength+.28*u.aftershock),_=p?Math.min(1.52,m):m;o.scale.set(_,_*.235,1),l.forEach((M,x)=>{let E=[.285,.423,.62][x],w=bs(h,E,E+(x===2?.2:.3));if(M.visible=w>0&&w<1,!M.visible)return;let b=g*(.46+.75*Math.sin(w*1.9));M.position.set(0,oo+d*w*w,-.45),M.scale.set(b,b*.73,b),M.material.opacity=Math.min(1,w*8,(1-w)*5)*.86})}function f(){for(let h of[r,a,o,...l])h.visible=!1}return{draw:c,hide:f}}var c1=t=>Math.max(0,Math.min(1,t)),Ss=(t,e,n)=>c1((t-e)/(n-e)),lo=t=>t*t*(3-2*t),l_=1.5,WA=1.2,c_=.3,f1=.92,h_=.95,ha=t=>t.isNew??t.gain==="new",fr=t=>!!(t.didFoilUpgrade||ha(t)&&t.drawnIsFoil),h1=t=>!!(t.didLimitBreak&&fr(t));function qA(t){if(h1(t))return[["cutin",f1],["double",1.68]];let e=[];return ha(t)&&e.push(["new",.82]),t.didLimitBreak&&e.push(["ascend",h_]),fr(t)&&e.push(["foil",1.65]),e}function u1(t,e){let n=t.statStages,i=e==="foil";return{fromAtk:i?n.afterBreakAtk:n.beforeAtk,fromHp:i?n.afterBreakHp:n.beforeHp,toAtk:i||e==="double"?n.finalAtk:n.afterBreakAtk,toHp:i||e==="double"?n.finalHp:n.afterBreakHp}}function f_(t,e,n,i){let s=t.card,r=e==="double",a=e==="foil"||r,o=e==="ascend"||r,l=e==="new",c=e==="cutin",f=a?Ss(n,r?.24:.18,r?.84:.72)**1.75:+!t.hasFoil,h=s.statStages,{fromAtk:u,fromHp:d,toAtk:p,toHp:g}=u1(s,e),v=lo(Ss(n,.3,r?.68:.74)),m=lo(Ss(n,r?.68:.54,1.2)),_=a?m:o?v:0,M=r?h.afterBreakAtk:u,x=r?h.afterBreakHp:d,E=u+(M-u)*v+(p-M)*_,w=d+(x-d)*v+(g-x)*_,b=o?Cp(n,s.isMaxBreakNow):null,T=l?Math.sin(Math.PI*Ss(n,0,.53)):0,y=o?Math.max(0,1-Math.abs(n-.32)/.065):0,S=lo(Ss(n,.285,.35))*(1-lo(Ss(n,.4,.95))),P=a?lo(Ss(n,.18,.66))*(1-lo(Ss(n,1.2,i))):0,k=a?Ss(n,.85,i):0,F=c?lo(Ss(n,0,.24)):0;return{phase:e,t:n,length:i,sweep:f,pillar:b,impact:y,charge:F,level:s.didLimitBreak&&(!o||n<.49)?s.prevBreakLevel:s.newBreakLevel,showFoil:a?n>=(r?.68:.57):!!(s.isFoil&&!t.hasFoil),atk:Math.round(E),hp:Math.round(w),statRoll:(a||o)&&(p>u||g>d)?{atk:E,hp:w,progress:_}:null,ascend:o?Ss(n,.3,.94):0,newPulse:l?Ss(n,0,.62):0,lift:(b?.lift??0)+.23*T-.095*F,depth:.42*T+(o?.53*S-.13*b.charge*(1-S)*(1-b.release):0)+.24*P-.16*F,rock:Math.sin(k*Math.PI*2)*.4*Math.sin(Math.PI*k)**.22,push:.065*P+.045*y,shake:.026*y+(l&&["SR","SSR","UR"].includes(s.rarity)?.015*T:0),compact:t.compact,multiCard:t.multiCard}}var Rp=class{constructor({flip:e,frame:n,phase:i,settle:s,done:r}){Object.assign(this,{flip:e,frame:n,phase:i,settle:s,done:r}),this.tracks=[],this.sweeping=!1}get active(){return this.tracks.length>0}setSweeping(e){if(this.sweeping=e,e)return;let n=performance.now();for(let i of this.tracks)i.breakOnly&&!i.current&&(i.start=Math.max(i.start,(n-i.origin)/1e3))}play(e,{compact:n=!1,manual:i=!1,multiCard:s=e.length>1,reduced:r=!1,append:a=!1}={}){a||this.finish();let o=this.active,l=performance.now(),c=0,f=e.map(({card:g,index:v})=>{let m=qA(g),_=m.length===0,M=_||m.length===1&&m[0][0]==="new";return{card:g,index:v,origin:l,sequence:m,compact:n,manual:i,multiCard:s,ordinaryFlip:_,quickCascade:M,hasFoil:fr(g),cutIn:m[0]?.[0]==="cutin",breakOnly:m[0]?.[0]==="ascend",flipAt:n&&M?c++*.055:0,flipped:!1,current:null}}),h=0;for(let g of f){n&&!g.quickCascade&&(g.flipAt=(c?(c-1)*.055+.3:0)+h++*.115),g.rate=n?.6:1;let v=i||g.ordinaryFlip?0:g.hasFoil&&g.card.foilRevealMode==="reversal"?.32:.15;g.start=g.flipAt+v}let u=-1/0,d=-1/0;for(let g of this.tracks)g.finished||(g.cutIn&&(u=Math.max(u,g.origin+(g.start+f1*g.rate)*1e3)),g.current==="ascend"&&(d=Math.max(d,g.origin+(g.start+h_*g.rate*l_)*1e3)));for(let g of f)g.cutIn&&(g.start=Math.max(g.start,(Math.max(u,d)-g.origin)/1e3),u=g.origin+(g.start+f1*g.rate)*1e3);this.tracks.push(...f);for(let g of this.tracks)g.breakOnly&&!g.current&&(g.start=Math.max(g.start,(u-g.origin)/1e3));if(r){this.finish();return}if(o){for(let g of f)this.advance(g,0);return}let p=g=>{for(let v of this.tracks)v.cutIn&&this.advance(v,(g-v.origin)/1e3);for(let v of this.tracks)v.cutIn||this.advance(v,(g-v.origin)/1e3);this.tracks.every(v=>v.finished)?this.finish(!1):this.raf=requestAnimationFrame(p)};p(l)}advance(e,n){if(e.finished||n<e.flipAt)return;if(e.flipped||(e.flipped=!0,this.flip(e)),!e.sequence.length){this.settle(e),e.finished=!0;return}let i=n-e.start;if(i<0||this.sweeping&&e.breakOnly&&!e.current){this.frame(e,{...f_(e,"waiting",0),atk:e.card.statStages.beforeAtk,hp:e.card.statStages.beforeHp,level:e.card.prevBreakLevel});return}for(let[s,r]of e.sequence){let a=s==="ascend"||s==="foil",o=a||s==="double",l=r*e.rate*(a?l_:1),c=l+(o?WA+c_:0);if(i<c){let f=r*c1(i/l);e.current!==s&&(e.current=s,this.phase(e,s,l/r));let h=f_(e,s,f,r);o&&(h.statOpacity=c1((c-i)/c_)),this.frame(e,h);return}i-=c}this.settle(e),e.finished=!0}finish(e=!0){if(!this.active)return!1;cancelAnimationFrame(this.raf);for(let n of this.tracks)e&&this.flip(n,!0),n.finished||this.settle(n,e);return this.tracks=[],this.done(),!0}};var os={width:1.65,height:2.34};function Pp(){let t=0,e=0,n=0,i=.3,s=!1;return{open(r,a){t=r-a*1.45,this.select(r)},select(r){e=t,n=r,i=0,s=!1},drag(r){s=!0,t=n-r},update(r,a){a?t=n:s||(i=Math.min(.3,i+r),t=tn(e,n,Zt(i/.3)))},slot(r){let a=r-t,o=Math.min(2,Math.abs(a));return{x:a*.67,y:-o*.032,z:-o*.44,yaw:-kt(a,-1,1)*.15,roll:-kt(a,-1,1)*.105,scale:1-o*.125}}}}function hr(t,e,n,i,s=0){let r=Math.cos(s),a=Math.sin(s);return(o,l,c,f,h=!1,u=!1)=>{if(!(f<.005)){t.save(),t.translate(e,n),t.transform(i*r,-i*a,-i*a,-i*r,0,0),t.globalAlpha*=Math.min(1,f),t.beginPath();for(let[d,[p,g]]of o.entries())d?t.lineTo(p,g):t.moveTo(p,g);if(h)t.fillStyle=l,t.fill();else{if(t.strokeStyle=l,u){let d=t.globalAlpha;t.globalAlpha=d*.3,t.lineWidth=c+.033,t.stroke(),t.globalAlpha=d}t.lineWidth=c,t.stroke()}t.restore()}}}function XA(t,e,n,i,s,r,a,o,l,c,f,h){let{t:u,flight:d,after:p,recovery:g}=l,v=n.x-e.x,m=n.y-e.y,_=Math.atan2(m,v),M=o.cue==="melee"&&o.actorClass==="shielder",x=o.type==="dodge",E=c*(e.scale??1),w=Xd({x:e.x,y:-e.y},{x:n.x,y:-n.y},E,o.cue,{x:i.x,y:-i.y,scale:c*h.scale},a);w.y*=-1;let b=Math.atan2(w.y-n.y,n.x-w.x),T=e;if(!f){let P=r.filter(Boolean);if(P.length&&u>0&&u<.7){T={x:P.reduce((ce,G)=>ce+G.x,0)/P.length,y:P.reduce((ce,G)=>ce+G.y,0)/P.length-c*.28};let Y=Math.sin(Math.PI*Math.min(1,u/.7));r.forEach((ce,G)=>{if(!ce)return;let de=Math.max(.55,ce.scale)*c;Wd(hr(t,ce.x,ce.y,de),(T.x-ce.x)/de,(ce.y-T.y)/de,u,Y,G)})}let k=c*(h.scale??1),F=M?"shield":o.type!=="burst"&&["magic","phase","reflect"].includes(o.cue)&&o.cue,I=F==="phase"&&o.casts?.some(Y=>Y.actor===o.actor)&&l.castProgress>=.42;if(!o.quietDamage&&F&&(u<yn||F==="phase"&&p<.32)){let Y=Math.max(I?kt((l.castProgress-.42)/.58,0,1)*.72:0,kt((u-.02)/(vi-.02),0,1)),ce=p>0?kt(1-p/.32,0,1)*(1-d*.58):1-d*.58,G=F==="phase"?Y*ce:(M?kt((u-vi)*12,0,1):.38*l.castProgress+.62*l.brace)*(1-d*.58),de=o.cue==="phase"?Math.max(.62*k,Math.min(k*1.15,(a+w.y)*2.35)):E,Me=o.cue==="magic"?b:M?-.18*Math.sign(v):0;G>.01&&Od(hr(t,w.x,w.y,de,Me),F,Math.max(l.castDrift,Math.min(1,u/vi)),G)}if(u<=yn&&d>0&&o.type!=="burst"&&["ranged","magic","phase","reflect"].includes(o.cue)){let Y=w.x+(n.x-w.x)*d,ce=w.y+(n.y-w.y)*d,G=o.cue==="phase"?k:E,de=Math.hypot(n.x-w.x,n.y-w.y)/Math.max(.01,G);zd(hr(t,Y,ce,G,b),o.cue,d,o.heavy,de)}if(!o.quietDamage&&(o.cue==="ranged"||o.cue==="reflect")&&u>=vi&&u<yn+.035){let Y=Math.min(1,(u-vi)/(.035+yn-vi)),ce=(.2+Y*.52)*E;t.save(),t.globalAlpha=(1-Y)*.86,t.strokeStyle=o.cue==="reflect"?Fr:lr,t.lineWidth=c*.023,t.beginPath(),t.ellipse(w.x,w.y,ce,ce*.61,_+Math.PI/2,0,Xi),t.stroke(),t.restore()}let U=x?i:e;if((x||o.cue==="phase")&&u>=.18&&u<.59){t.save(),t.translate(U.x,U.y),t.rotate(U.roll??-.08),t.globalAlpha=(x?.66:.36)*(1-(u-.18)/.41),t.strokeStyle=x?"#b29bff":Lt,t.lineWidth=c*.036;let Y=c*(U.scale??1);t.strokeRect(-Y*.76,-Y*1.08,Y*1.52,Y*2.16),t.strokeStyle=rn,t.lineWidth=c*.013,t.strokeRect(-Y*.71,-Y*1.03,Y*1.42,Y*2.06),t.restore()}}let y=o.cue==="status"&&o.statusEffects?.some(P=>P.kind==="debuff");if(o.quietDamage&&!(o.ko&&(o.dotType||o.echoSegment))||u<yn||p>=1||o.cue==="status"&&o.statusEffects?.length&&!y)return;if(!f&&o.ko&&g>0){$A(t,i,s,c,g,h);return}let S=o.quiet&&!o.quietDamage&&!(o.type==="assist"&&o.ward)&&!y?e:n;if(!f&&!x&&!y&&qd(hr(t,S.x,S.y,c*(h.scale??1)),o,p,-_),t.save(),t.translate(S.x,S.y),t.scale(c,c),t.globalAlpha=(1-p)*(f?.42:y?.86:.94),t.strokeStyle=y?Lt:o.tint,t.lineWidth=.033,!x||M&&!f){let P=(x?.14:y?.26:.21)+(x||o.cue==="ranged"?.57:y?.88:.95)*p;if(t.beginPath(),(o.cue==="phase"||o.cue==="reflect")&&!o.quiet||y)for(let k of[P,P*(y?.72:.78)])t.moveTo(k,0),t.lineTo(0,k),t.lineTo(-k,0),t.lineTo(0,-k),t.closePath();else t.ellipse(0,0,P,M?P*.36:P,0,0,Xi);if(t.stroke(),y&&!f){let k=.18+.64*p;t.save(),t.rotate(.42+p*.7),t.strokeStyle=Xn,t.lineWidth=.024,t.beginPath(),t.moveTo(k,0),t.lineTo(0,k),t.lineTo(-k,0),t.lineTo(0,-k),t.closePath(),t.stroke(),t.restore()}}if(!f&&o.type==="burst"){let P=n.x-T.x,k=n.y-T.y,F=Math.hypot(P,k)/c;t.save(),t.rotate(Math.atan2(k,P));let I=t.createLinearGradient(-F,0,0,0);I.addColorStop(0,"#a977ff20"),I.addColorStop(.42,Bi),I.addColorStop(1,hi),t.globalAlpha*=Math.max(0,1-p*5),t.strokeStyle=I,t.lineWidth=.23,t.beginPath(),t.moveTo(-F,0),t.lineTo(0,0),t.stroke(),t.strokeStyle="#fffad0",t.lineWidth=.055,t.beginPath(),t.moveTo(-F,0),t.lineTo(0,0),t.stroke(),t.restore()}if(!f&&!o.quiet&&o.cue==="melee"&&!M){t.save(),t.rotate(_-.54),t.scale(x?.73:1,x?.73:1);for(let P=0;P<(o.heavy&&!x?2:1);P++)t.rotate(P*1.4),t.beginPath(),t.moveTo(-.94,.17),t.quadraticCurveTo(-.18,-.64,.98,-.14),t.quadraticCurveTo(-.12,-.4,-.94,.17),t.fillStyle=P?o.edgeTint:o.tint,t.fill();t.restore()}if(!f&&(!o.quiet||o.cue==="heal"||y)){let P=y||o.cue==="phase"&&!x&&!o.quiet,k=x?5:y?14:o.shieldBroken||M||o.dotType==="mine"?24:P?20:15;for(let F=0;F<k;F++){let I=P?-Math.PI/2+Math.sin(F*3.7+p*4.2)*.72:o.cue==="heal"||o.dotType==="burn"?-Math.PI/2+Math.sin(F*4)*.48:M||o.cue==="dot"?F*2.4:_+Math.sin(F*4)*(o.cue==="ranged"?.18:.53),U=(P?.16:.13)+p*(x?.45:P?.82+F%5*.28:.76+F%5*.26);t.save(),t.rotate(I),t.translate(U,0),t.fillStyle=P?F%2?Lt:Xn:F%3?o.tint:o.edgeTint,t.beginPath(),t.moveTo(-.15,0),t.lineTo(.09,-.02),t.lineTo(.14,.016),t.fill(),t.restore()}}t.restore()}function $A(t,e,n,i,s,r){t.save();let a=Math.max(0,1-s/.72);for(let o=0;o<60;o++){let l=o*2.399963,c=(.31+o%11*.18)*s*2.8,f=e.x+Math.cos(l)*i*c,h=e.y+i*(Math.sin(l)*c+s**2*1.7),u=i*(.028+o%7*.009);t.save(),t.translate(f,h);let d=l+s*(o%2?36:-28),p=tf(d+o);t.rotate(d),t.scale(1,.13+.87*Math.abs(Math.cos(d+o))),t.beginPath();let g=ef[o%ef.length];t.moveTo(g[0][0]*u,g[0][1]*u);for(let[v,m]of g.slice(1))t.lineTo(v*u,m*u);t.closePath(),t.globalAlpha=a*(.28+.47*p),t.fillStyle=Vd(r,o),t.fill(),t.globalAlpha=a*(.51+.43*p),t.strokeStyle=p>.38?"#ffffff":kr,t.lineWidth=i*.008,t.stroke(),t.restore()}if(s<.7)for(let o=1;o<=12;o++){let l=.012*o,c=Math.max(0,s-l)/s;t.globalAlpha=(1-o/13)*(1-s/.7)*(.52+.48*tf(s*30+o)),t.fillStyle=o%3?Bd:"#ffffff";let f=e.x+(n.x-e.x)*c+Math.sin(o*7)*i*.19,h=e.y+(n.y-e.y)*c+Math.cos(o*9)*i*.15;t.beginPath(),t.moveTo(f-i*.02,h),t.lineTo(f+i*.024,h-i*.01),t.lineTo(f+i*.013,h+i*.013),t.fill()}t.restore()}function YA(t,e,n,i,s,r,a,o,l){let c=o?i*2.08:n+i*.36,f=i*(a?.72:.64)*(o?.48:1);if(t.save(),t.translate(e,n),l&&!o){let d=t.createRadialGradient(0,0,0,0,0,f*2.6);d.addColorStop(0,"#17122bc7"),d.addColorStop(.55,"#17122ba6"),d.addColorStop(1,"#17122b00"),t.save(),t.translate(0,-c*.52),t.scale(1,c/(f*2.6)),t.globalAlpha=r.exposure*(.5+.5*r.strength),t.fillStyle=d,t.fillRect(-f*2.6,-f*2.6,f*5.2,f*5.2),t.restore()}let h=c*r.head,u=c*r.tail;if(t.globalAlpha=r.exposure,t.strokeStyle="#fff4a4",t.lineWidth=Math.max(1,i*.009),t.beginPath(),t.moveTo(0,-u),t.lineTo(0,-c*r.pilot),t.stroke(),h>u&&r.strength>.001){let d=f*r.spread,p=t.createLinearGradient(-d,0,d,0),g=[[0,"#6d38ff00"],[.045,"#8a5cff38"],[.15,"#ffb80068"],[.37,"#ffcf7359"],[.48,"#ffebadcc"],[.52,"#fffdf0dc"],[.64,"#ffde9577"],[.84,"#fbb54044"],[.95,"#6d38ff2e"],[1,"#6d38ff00"]];for(let[v,m]of g)p.addColorStop(v,m);t.save(),t.beginPath(),t.moveTo(-d,-u),t.lineTo(-d,-Math.max(u,h*.84)),t.quadraticCurveTo(-d*.92,-h*.94,0,-h),t.quadraticCurveTo(d*.92,-h*.94,d,-Math.max(u,h*.84)),t.lineTo(d,-u),t.closePath(),t.clip(),t.globalAlpha=r.strength,t.fillStyle=p,t.fillRect(-d,-h,d*2,h-u),t.strokeStyle="#fff6cbb3",t.lineWidth=Math.max(1,i*.025);for(let v of[0,Math.PI]){t.beginPath();for(let m=0;m<=32;m++){let _=u+(h-u)*m/32,M=d*.92*Math.sin(_/c*9-s*14+v);m===0?t.moveTo(M,-_):t.lineTo(M,-_)}t.stroke()}t.strokeStyle="#fff4b5",t.lineWidth=i*.012;for(let v=0;v<9;v++){let m=(v/9+s*2.9)%1,_=d*Math.sin(v*2.4+m*3);t.beginPath(),t.moveTo(_,-h*m),t.lineTo(_+d*.035,-h*m+i*.32),t.stroke()}t.restore()}if(r.aftershock>.001){t.globalAlpha=r.aftershock,t.strokeStyle="#fff4bc",t.lineWidth=Math.max(1,i*.022);for(let d of[-1,1]){t.beginPath(),t.moveTo(d*f*.46,0);for(let p=1;p<=14;p++){let g=r.second*p/14;t.lineTo(d*f*(.46+1.06*Math.pow(g,.73)),-c*g)}t.stroke()}}t.strokeStyle="#ffdc6a",t.lineWidth=Math.max(1,i*.01),t.globalAlpha=r.exposure;for(let d of[.77,1,1.38])t.beginPath(),t.ellipse(0,0,d*f*r.charge,d*f*.205*r.charge,0,0,Math.PI*2),t.stroke();for(let d of a?[.285,.423,.58]:[.285,.423]){let p=kt((s-d)/(d===.58?.2:.3),0,1);if(p<=0||p>=1)continue;t.globalAlpha=Math.sin(p*Math.PI),t.strokeStyle=d===.423?ln:"#fff4b3";let g=f*(.46+.75*Math.sin(p*1.9));t.beginPath(),t.ellipse(0,-c*p*p,g,g*.19,0,0,Math.PI*2),t.stroke()}for(let[d,p]of["#ffdb68","#8f5cff"].entries()){let g=kt((s-.285-d*.035)/.43,0,1);if(g===0||g===1)continue;let v=f*Math.sqrt(g)*(o?1.4:1.8+.3*d),m=-i*.68;t.globalAlpha=(1-g)*.86,t.strokeStyle=p,t.beginPath(),t.moveTo(-v,m),t.lineTo(0,m-v),t.lineTo(v,m),t.lineTo(0,m+v),t.closePath(),t.stroke()}t.restore()}function KA(t,e,n,i,s,{phase:r,t:a,charge:o,multiCard:l}){let c=r==="new",f=r==="cutin",d=kt((a-(c||f?.035:r==="double"?.32:.48))/(c?.65:f?.885:1.08),0,1);if(d===0||d===1||r==="ascend"||r==="waiting")return;let p=c?["#ffe64d","#ccff00","#8f5cff","#fff9c7"]:["#ffc971","#ff83cc","#b899ff","#f8fbff"];t.save(),t.translate(e,n),l&&t.scale(c?.49:.45,c?.54:.65),t.globalAlpha=Math.sin(d*Math.PI)**.65;let g=i*(.47+.31*Math.sqrt(d)),v=c?20+s*3:f?18:28;for(let m=0;m<v;m++){let _=m*37%101/101,M=m*2.39996+(f?o*2+a*3:0),x=f?i*(.81-.37*d)*(.6+.5*_):g*(.75+.65*_),E=f?i*(.6-_*.77):c?0:(m%2?1:-1)*i*.24*d;us(t,Math.cos(M)*x+E*.35,Math.sin(M)*x*1.26+E,i*(.014+.028*_),p[m%4])}if(t.lineWidth=Math.max(1,i*.012),c){let m=g*1.4,_=g*.15;t.strokeStyle=p[0],t.shadowColor=p[2],t.shadowBlur=i*.06,t.beginPath(),t.moveTo(-g+_,-m),t.lineTo(g-_,-m),t.lineTo(g,-m+_),t.lineTo(g,m-_),t.lineTo(g-_,m),t.lineTo(-g+_,m),t.lineTo(-g,m-_),t.lineTo(-g,-m+_),t.closePath(),t.stroke()}else{let m=t.createLinearGradient(-g,g,g,-g);p.forEach((_,M)=>m.addColorStop(M/3,_)),t.strokeStyle=m,t.beginPath(),t.ellipse(0,f?i*.68:0,g*.91,g*(f?.19:.89),0,0,Xi),t.stroke(),f||us(t,0,0,g*.51*(1-d),"#fff7e5")}t.restore()}function d1(t,e,n){let i=t.getContext("2d"),s="",r=null,a=0,o=0,l=0,c=0,f=0,h=[],u=[],d=[],p=0,g=null,v=new Set,m=!1,_=0,M=-1,x=[],E=new Map,w=null,b=null,T=null,y=[],S=[],P=new Map,k=new Map,F=[],I=[],U,Y,ce=0,G,de,Me,ae,Ve=0,Ue=new Map,ne=new Map,Se=Pp(),ke=!1,Ee=0,He=0,it=0,$=0,Pe=!1,K=null,ge=!1,R=!1,z=!1,X=null,ie=null,fe=null,Te=null,ye=new Set,D=new Map,C=se=>se?.rock??0,ee=(se=!1)=>{if(T=null,!se&&Y){for(let be of Y.sheets)be?.dispose();Y=null}E.clear(),ye.clear(),D.clear();for(let be of F)be.sheet.dispose();F=[],m=!1;for(let be of u)be?.dispose();u=[],de=null,h=[]};function ve(se,be){if(Y?.mode!==se||Y.key!==be)return!1;let De=Y;return Y=null,ee(),u=De.sheets,!0}function we(se,be,De,le,Ce,Qe=0){if(le<=0||De===4)return;i.save(),i.translate(-se/2,-be/2),i.scale(se/640,be/896),i.save(),bi(i,640,896,le);let Ze=De===1?i.createLinearGradient(0,896,640,0):i.createLinearGradient(0,0,640,896);if(De===3)Ze.addColorStop(0,"#c2b9dd"),Ze.addColorStop(.5,"#fff8e8"),Ze.addColorStop(1,"#a9dce8");else if(De===1){let et=kt(.5-Qe*.45,.16,.84);Ze.addColorStop(et-.12,"#9fbbdc30"),Ze.addColorStop(et,"#cad9ee"),Ze.addColorStop(et+.12,"#b4a7d630")}else Ze.addColorStop(0,"#bde9fd"),Ze.addColorStop(.51,"#fff3cb"),Ze.addColorStop(1,"#edccff");let xt=De===3?.28:De===1?.58:.34;i.globalAlpha=Ce&&De!==1?.62+.25*Math.sin(o*3):xt,i.strokeStyle=Ze,i.lineWidth=De===1?1.6:Ce?3.5:De===3?1.8:2.2;let nt=De===2||De===3;if(nt?j2(i,De,Ze):i.strokeRect(9,9,622,878),i.globalAlpha=1,De===3){let et=["#d8f4ff","#f3e8ff","#ffeec8","#ffd8f0"];for(let nn=0;nn<18;nn++){let yt=72+nn*211%496,Mt=108+nn*277%680,A=.5+.5*Math.cos(nn*2.7+o*1.3),H=.9+1.6*A;i.globalAlpha=.14+.32*A**3,us(i,yt,Mt,H,et[nn%et.length])}}if(Ce&&De!==1)for(let[et,nn]of[[29,35],[611,35],[29,861],[611,861]])i.globalAlpha=.6+.31*Math.sin(o*3+nn+et),us(i,et,nn,13,Ze);i.restore(),!nt&&De!==1&&el(i,640,896,le),i.restore()}function ue(se,be,De,le,Ce,Qe=0,Ze=null,xt=null,nt=1,et=0,nn=0,yt){if(s==="binder"&&gM(i,be,De,le,Ce,Qe),i.save(),i.translate(be,De),i.rotate(Qe),i.shadowColor=s==="binder"||s==="arena"&&(ge||ie)?"transparent":"#02070fbb",i.shadowBlur=Math.abs(le)*(s==="binder"?.035:.07),i.shadowOffsetY=Ce*(s==="binder"?.012:.035),se.drawPaper&&Ze?(i.fillStyle="#15171a",i.fillRect(-le/2,-Ce/2,le,Ce),i.shadowColor="transparent",i.translate(-le/2,-Ce/2),i.scale(le/640,Ce/896),yt?.multiCard&&(i.beginPath(),i.rect(0,0,640,896),i.clip()),se.drawPaper(i,et,nn,o,nt,yt)):i.drawImage(se.canvas,-le/2,-Ce/2,le,Ce),xt&&!xt.mystery){i.shadowColor="transparent",yt?.multiCard&&(i.beginPath(),i.rect(-le/2,-Ce/2,le,Ce),i.clip());let A=cn(xt);I0(i,le,Ce,A,0,0,o,xt.isFoil?nt:0),xt.isFoil&&we(le,Ce,A,nt,fr(xt)&&xt.foilRevealMode==="direct")}let Mt=yt?.newPulse;if(Ze&&Mt>0&&Mt<1){i.restore(),i.save(),i.translate(be,De),i.rotate(Qe);let A=i.createLinearGradient(-le/2,Ce/2,le/2,-Ce/2),H=(J,q)=>A.addColorStop(kt(Mt+J,0,1),q);H(-.15,"#fff8bf00"),H(-.045,"#fff19669"),H(0,"#f4faffb2"),H(.12,"#fff8bf00"),i.globalAlpha=Math.sin(Mt*Math.PI),i.fillStyle=A,i.fillRect(-le/2,-Ce/2,le,Ce),i.strokeStyle="#ffef9b",i.lineWidth=Math.max(1,le*.012),i.strokeRect(-le/2+i.lineWidth,-Ce/2+i.lineWidth,le-2*i.lineWidth,Ce-2*i.lineWidth)}i.restore(),s==="binder"&&vM(i,be,De,le,Ce,Qe,Ze?.rarity!=="N")}function je(se,be,De){i.translate(se,be),i.rotate(De)}function me(se,be,De,le,Ce,Qe,Ze,xt){let nt=Math.round(wt*se.height);i.save(),je(be,De,Qe),i.drawImage(se,0,nt,se.width,se.height-nt,-le/2,(wt-.5)*Ce,le,(1-wt)*Ce),i.save();let et=Ze.progress*le,nn=Ze.direction>0?-le/2:le/2-et,yt=(wt-.5)*Ce;i.beginPath(),i.rect(nn,yt,et,Ce*.12),i.clip(),i.translate(nn+et*(Ze.direction>0?.82:.18),yt),i.scale(le*.26,le*.065);let Mt=la(Ze.rank).rim,A=i.createRadialGradient(0,0,0,0,0,1);A.addColorStop(0,Mt),A.addColorStop(.35,Mt+"70"),A.addColorStop(1,Mt+"00"),i.globalCompositeOperation="screen",i.globalAlpha*=Ze.strength*vl(Ze.exit)*Math.min(1,.8+Fd(Ze,xt)),i.fillStyle=A,i.fillRect(-1,0,2,1),i.restore();let H=kd(Ze,xt);if(H){i.beginPath(),i.rect(-le/2,yt,le,(1-wt)*Ce),i.clip(),i.globalCompositeOperation="screen",i.globalAlpha*=H.power*.92;for(let L of[-1,1]){i.save(),i.translate(L*H.offset*le,yt+H.drop*le),i.rotate(-L*.42),i.scale(le*.12,le*.38);let B=L<0?"#14dcff":"#f32bff",V=i.createRadialGradient(0,0,0,0,0,1);V.addColorStop(0,"#fffbef"),V.addColorStop(.14,B),V.addColorStop(.5,B+"80"),V.addColorStop(1,B+"00"),i.fillStyle=V,i.fillRect(-1,-1,2,2),i.restore()}}i.restore(),i.save();let J=Yc(Ze.exit,xt).strip;i.globalAlpha*=1-J,i.translate(be,De),i.rotate(Qe),i.translate(Ze.direction*J*le*.75,-J*le*1.2);let q=$c*3,N=wt*Ce,te=le/q;for(let L=0;L<q;L++){let B=(L+.5)/q,{offset:V,rise:re,sin:pe,cos:he}=gd(B,Ze);i.save(),i.transform(he,pe,-pe,he,(B-.5+V)*le,(wt-.5)*Ce-re*le);let Oe=-te/2,Ie=te+.45;i.drawImage(se,L*se.width/q,0,se.width/q,nt,Oe,-N,Ie,N),re>0&&(i.fillStyle=`rgba(29, 15, 56, ${.38*Math.abs(pe)})`,i.fillRect(Oe,-N,Ie,N),i.fillStyle=rn,i.fillRect(Oe,0,Ie,.6+Math.abs(pe)*.9)),i.restore()}i.restore()}function Je(se,be,De){i.beginPath(),se.forEach(([le,Ce],Qe)=>Qe?i.lineTo(le,Ce):i.moveTo(le,Ce)),i.closePath(),i.fillStyle=be,i.fill(),De&&(i.strokeStyle=De,i.lineWidth=1.5,i.stroke())}function dt(se,be){Je([[se*.08,be*.74],[se*.88,be*.69],[se*.98,be*.87],[se*.16,be*.94]],Xa,Lt),Je([[se*.16,be*.94],[se*.98,be*.87],[se*.98,be*.89],[se*.16,be*.96]],ci),Je([[se*.18,be*.9],[se*.71,be*.86],[se*.7,be*.865],[se*.18,be*.906]],ln)}function Le(se,be,De,le,Ce,Qe,Ze){i.save(),i.translate(se,be),i.rotate(Ce),i.globalAlpha=Qe;let xt=1-Qe;for(let nt of[-1,1])for(let et of[-1,1]){let nn=nt*De,yt=et*le;i.strokeStyle=nt===et?ln:Lt,i.lineWidth=Math.max(1.5,De*(Ze?.023:.014)),i.beginPath(),i.moveTo(nn*(.47+.08*xt),yt*(.46+.06*xt)),i.lineTo(nn*(Ze?.72:.61),yt*.59),i.stroke()}i.restore()}function We(se,be,De){let le=[];if(se){let Ce=Al(d,s==="binder"?Math.floor(d.length/2):0);for(let{index:Qe}of I){let Ze=h[Qe];!Ze||!u[Qe]||(le.push({card:d[Qe],sheet:u[Qe],box:Ze,track:Ce[Qe],mounted:!1,index:Qe}),u[Qe]=null)}}ee(),F=le,m=se&&Al(be,De)}function at(se,be){if(F.length)for(let De of F){if(!!De.mounted!==be)continue;let le=Ap(a,De.track),[Ce,Qe,Ze,xt,,nt]=De.box;ue(De.sheet,Ce+le.x*se,Qe-le.y*se,Ze,xt,nt-le.roll,De.card)}}function st(se,be=0,De){ve("binder",De)||(We(s==="binder"&&be!==_,se,Math.floor(se.length/2)),u=se.map(le=>le?e.sheet("front",le,e.tableWidth):null)),U=De,_=be,M=-1,a=0,s="binder",d=se,I=se.map((le,Ce)=>({index:Ce,z:hf(Ce,se.length).z})),I.sort((le,Ce)=>le.z-Ce.z)}function tt(se,be,De=0,le){ve("carousel",le)||(We(s==="carousel"&&De!==0,se,0),u=se.map(Ce=>e.sheet(n.matches?"flat-front":cn(Ce)===1||cn(Ce)===0&&Ce.isFoil?"inspect-front":"front",Ce,e.tableWidth))),U=le,s="carousel",a=0,d=se,Se.open(be,0)}let vt=!1;function Et(se,be=[],De=!1){ee(),vt=De;let le=Number(se)||1;s="pack",a=0,ce=0,u=[le,...be].map(Ce=>e.sheet("pack",{seriesId:Ce},n.matches?512:1024))}let wt=1-Si,j=-.04;function ze(se,be){let De=vt?Math.min(be*.86,se*(u.length>1?.95:1.15)):Math.min(be*.77,se*(u.length>1?.79:.97));return{pw:De*2/3,ph:De}}function _e(se,be){let{pitch:De,yaw:le,roll:Ce,bob:Qe,inspection:Ze,free:xt}=G,{pw:nt,ph:et}=ze(se,be),nn=1+Ze*.14;return{x:se/2,y:be/2-Qe*et/is,pw:nt*nn*Math.cos(le),ph:et*nn*Math.cos(De),angle:-Ce+ce*xt}}function Re(se,be){if(s!=="pack")return null;let{x:De,y:le,pw:Ce,ph:Qe,angle:Ze}=_e(se,be),xt=(nt,et)=>[De+nt*Math.cos(Ze)-et*Math.sin(Ze),le+nt*Math.sin(Ze)+et*Math.cos(Ze)];return dd(xt(-Ce/2,(wt-.5)*Qe),xt(Ce/2,(wt-.5)*Qe),xt(0,-Qe/2),xt(0,Qe/2))}function rt(se,be,De){s==="shop"&&d.length===be.length&&d.every((Ce,Qe)=>Ce.id===be[Qe].id&&Ce.coverRevision===be[Qe].coverRevision)||(ee(),Me=Eg(be,se),u=be.map(({id:Ce})=>e.sheet("pack",{seriesId:Ce},768))),Me.select(se),s="shop",ae=De,d=be}let Ke=null;function mt(se,be){let De=h[be??d.findIndex(Ce=>Ce.id===se)];if(Ke=null,!De||!["binder","carousel","reveal"].includes(s))return;let le=t.getBoundingClientRect();Ke=[le.left+De[0],le.top+De[1],De[2]]}function jt(se,be=1,De=!1,le=!1,Ce){let Qe=s==="inspect"&&d[0]?.id===se.id,Ze=null;le&&s==="inspect"&&t.width&&t.height&&((d[0]?.sealed||d[0]?.sealBrokenAt!=null)&&di(t.clientWidth,t.clientHeight,0,!1,null,null,!0),Ze=document.createElement("canvas"),Ze.width=t.width,Ze.height=t.height,Ze.getContext("2d").drawImage(t,0,0));let xt=Qe&&se.isFoil&&!d[0]?.isFoil&&be===0;if((s==="binder"||s==="carousel")&&(Y={mode:s,sheets:u,key:U},u=[]),ee(!0),T=Ze,b=Ke,Ke=null,b){let nt=t.getBoundingClientRect();b[0]-=nt.left,b[1]-=nt.top}s="inspect",ke=De,d=[se],y=[be],a=0,u=[Ce??e.sheet("inspect-front",se,e.detailWidth),e.sheet("back",se,Math.min(e.detailWidth,2048))],!Qe||le?(l=f=0,le&&(c=0)):xt&&(c=0,l=f=Math.round(l/Xi)*Xi)}function pn(se,be,De=[],le=!1,Ce=be.at(-1)??0){let Qe=s==="reveal"&&d.length===se.length&&d.every((Ze,xt)=>Ze.id===se[xt]?.id);ee(),s="reveal",d=se,Qe||(a=0,S=[]);for(let Ze of be)ye.add(Ze);Pe=le,le&&Se.open(Ce,0),y=De.slice(),u=[...se.map((Ze,xt)=>n.matches&&le&&!ye.has(xt)?null:Xt(Ze)),...se.map(Ze=>e.sheet("back",Ze,e.tableWidth))]}function Xt(se){let be=se.isFoil||se.didLimitBreak,De=n.matches?be?"flat-reveal-front":"flat-front":be?"inspect-front":"front";return e.sheet(De,se.didLimitBreak?{...se,revealInk:!0}:se,e.tableWidth)}function Qn(se,be={}){let De=s==="arena"&&ge&&ie?{print:ie,layout:fe,slots:x,y:pf(x,fe)}:null;if(ee(),s="arena",ge=!!be.preview,R=!!be.homePreview,z=!!be.portraitPreview,X=be.relayFormation,a=0,d=se,v=new Set,k.clear(),g=null,x=vf(se,be),ie=null,fe=ap(x,be),Te=null,!be.compact&&!R&&(ie=document.createElement("canvas"),ie.width=1536,ie.height=608,mf(ie.getContext("2d"),1536,608,x,fe),ge||(Te=De)),E=rp(x,ge&&!R),K=be.compact?{pair:["player","enemy"].map(le=>se.find(Ce=>Ce.side===le)?.key)}:null,P.clear(),!be.preview)for(let le of hp(se,be.mode))Un(le);w=bl(x.find(le=>le.f.side==="player"),x.find(le=>le.f.side==="enemy")),u=x.map(({f:le})=>e.sheet(le.mystery?"hidden":n.matches&&cn(le)!==4?"flat-front":cn(le)===4?"inspect-front":"front",le,e.tableWidth))}function mn(se){k.set(se.actor,{hp:se.actorHp,shield:se.actorShield}),k.set(se.target,{hp:se.hp,shield:se.shield});for(let be of se.shieldBreaks?.keys()??[])k.set(be,{...k.get(be),shield:0});se.ko&&v.add(se.target)}function dr(se){K&&!X&&se.some(be=>!K.pair.includes(be))&&(K.pair=se,K.seats=null),w=bl(...se.map(be=>x.find(De=>De.f.key===be)))}function Xs(se,be){let De=new Map;g={event:se,clock:be,backs:De};let le=x.find(({f:Ze})=>Ze.key===se.actor),Ce=x.find(({f:Ze})=>Ze.key===se.target),Qe=new Set((se.casts||[]).filter(Ze=>Ze.gamble).map(Ze=>Ze.actor));se.ko&&Qe.add(se.target);for(let Ze of Qe){let xt=x.findIndex(({f:et})=>et.key===Ze);if(xt<0)continue;let nt=x.length+xt;De.set(Ze,u[nt]??=e.sheet("back",x[xt].f,e.tableWidth))}dr(se.matchupPair),se.shieldBefore!==void 0&&k.set(se.target,{...k.get(se.target),shield:se.shieldBefore});for(let[Ze,xt]of se.shieldBreaks??[])k.set(Ze,{...k.get(Ze),shield:xt});Un(le?.f),Un(Ce?.f)}function Un(se){se?.isFoil&&!se.mystery&&!P.has(se.key)&&P.set(se.key,a)}function di(se,be,De,le,Ce=null,Qe=null,Ze=!1){s==="arena"&&g&&(le=!1);let xt=t.width/(r?.width??se),nt=se,et=be;i.setTransform(xt,0,0,xt,0,0),i.imageSmoothingQuality="high",i.clearRect(0,0,t.width/xt,t.height/xt),r&&i.translate(r.left,r.top),a+=De,o=le?0:a;let nn=le?1:1-Math.exp(-De*12);if(Ee+=((le?0:it)-Ee)*nn,He+=((le?0:$)-He)*nn,h=[],a>=(s==="binder"?Jd:bf)||le){for(let yt of F)yt.sheet.dispose();F=[]}if((a>=(s==="binder"?Qd:Sf)||le)&&(m=!1),s==="binder"){let yt=uf(d.length),Mt=Math.min(nt/yt.width,et/yt.height);for(let A of F){let[H,J,q,N,,te]=A.box,L=tp(a,{x:(H-nt/2)/Mt,y:(et/2-J)/Mt,roll:-te},A.index);ue(A.sheet,nt/2+L.x*Mt,et/2-L.y*Mt,q,N,-L.roll,A.card)}for(let{index:A}of I){let H=hf(A,d.length),J=m?np(a,H,A,d.length):H;if(J.visible===!1)continue;let q=!m&&M===A&&!le?1:0,N=ep({...H,...J},q),te=N.scale,L=nt/2+N.x*Mt,B=et/2-N.y*Mt,V=te*Mt*1.55*Math.cos(H.yaw),re=te*Mt*2.17*Math.cos(H.pitch),pe=-N.roll;ue(u[A],L,B,V,re,pe,d[A],null,1,H.yaw,H.pitch),h[A]=[L,B,V,re,void 0,pe]}}else if(s==="carousel"){at(et,!1),Se.update(De,le);let yt=Math.min(nt/os.width,et/os.height);I=d.map((Mt,A)=>{let H=Se.slot(A),J=m&&Ep(a,m[A]);return{...H,index:A,drop:J,z:H.z+Ml.z*(J?.distance||0)}}).sort((Mt,A)=>Mt.z-A.z);for(let Mt of I){let{index:A,scale:H,drop:J}=Mt;if(J&&!J.visible)continue;let q=(J?.distance||0)*yt,N=nt/2+(Mt.x+(J?.x||0))*yt+Ml.x*q,te=et/2-(Mt.y+(J?.y||0))*yt-Ml.y*q,L=Mt.yaw+Ee+(J?.yaw||0),B=He+(J?.pitch||0),V=1.55*H*yt*Math.cos(L),re=2.17*H*yt*Math.cos(B);if(N+V/2<0||N-V/2>nt)continue;let pe=-Mt.roll+Ee*.1-(J?.roll||0);J?.flash>0&&Le(N,te,V,re,pe,J.flash,A===0),ue(u[A],N,te,V,re,pe,d[A],null,1,L,B),h[A]=[N,te,V,re,void 0,pe]}}else if(s==="shop"){let{columns:yt,pitch:Mt}=ae,A=Math.min(nt/ae.width,et/ae.height);Me.update(De,le);for(let H=0;H<ae.rows;H++){let J=Dd(H,d.length,yt,Mt),q=J.width*A,N=et/2-(J.y-Ve)*A;if(!(N<-A||N>et+A)){i.save(),i.translate(nt/2,N),i.rotate(-Math.atan(Ag)),Je([[-q/2+.14*A,-.22*A],[q/2-.14*A,-.22*A],[q/2,.12*A],[q/2-.14*A,.25*A],[-q/2+.14*A,.25*A],[-q/2,.12*A]],"#302441");for(let te=0;te<J.size;te++){let L=(te-(J.size-1)/2)*2.04*A;i.save(),i.translate(L+.07*A,0),i.scale(.96*A,.18*A);let B=i.createRadialGradient(0,0,.05,0,0,1);B.addColorStop(0,"#100c1eb0"),B.addColorStop(.4,"#100c1e60"),B.addColorStop(1,"#100c1e00"),i.fillStyle=B,i.fillRect(-1,-1,2,2),i.restore()}Je([[-q/2+.14*A,.25*A],[q/2-.14*A,.25*A],[q/2-.14*A,.37*A],[-q/2+.14*A,.37*A]],Lt),i.fillStyle="#fff000",i.fillRect(-q/2+.14*A,.25*A,q-.28*A,.018*A);for(let te=0;te<J.size;te++){let{amount:L,pulse:B}=Me.entries[H*yt+te],V=.61*(1+.24*B);i.globalAlpha=Math.max(L,B),i.fillRect(((te-(J.size-1)/2)*2.04-V)*A,.265*A,2*V*A,.09*A)}i.restore()}}u.forEach((H,J)=>{let q=Hg(J,-1,d.length,yt,Mt),N=Me.entries[J],{lift:te,scale:L,rimScale:B,rimOpacity:V}=Cg(ae,N),re=nt/2+q.x*A,pe=et/2-(q.y+te-Ve)*A,he=2.55*L/.81*A;if(pe<-he/2||pe>et+he/2)return;let Oe=he*2/3,Ie=.085;if(V>0){let qe=Math.max(2,.06*A),ft=(Oe+.23*A)*B,pt=(he+.23*A)*B;i.save(),je(re,pe,Ie),i.globalAlpha=V,i.fillStyle="#fff000",i.fillRect(-ft/2,-pt/2,ft,pt),i.globalAlpha=N.amount,i.fillStyle=Lt,i.fillRect(-Oe/2-qe,-he/2-qe,Oe+2*qe,he+2*qe),i.restore()}ue(H,re,pe,Oe,he,Ie),h[J]=[re,pe,Oe,he,void 0,Ie]})}else if(s==="inspect"){l+=(f-l)*(le?1:1-Math.exp(-De*13));let yt=d[0].sealed||d[0].sealBrokenAt!=null?ao:ke?os:null,Mt=(l+Ee)*(Qe?.flip??1)+(Qe?.yaw??0)+C(D.get(0)),A=c+He,H=(yt?Math.min(nt/yt.width,et/yt.height)*2.17:Math.min(et*.87,nt*1.25))*Math.cos(He),J=H*(1024/1434),q=Math.cos(Mt),N=vp(d[0],le),te=Sp(d[0],le);N<1&&!Ze&&i1(i,nt,et,Mt,te,N,!1),i.save();let L=b&&!le?Zt(kt(a/.32,0,1)):1;if(i.translate(b?b[0]+(nt*.5-b[0])*L:nt*.5,b?b[1]+(et*.5-b[1])*L:et*.5),b){let ft=b[2]/J+(1-b[2]/J)*L;i.scale(ft,ft)}if(Qe){let ft=1-Qe.travel;i.translate(Qe.direction*J*.87*ft,0),i.rotate(-Qe.direction*.065*ft),i.scale(1-.05*ft,1-.05*ft)}let B=y[0]??1,V=!le&&B>0&&B<.32?Math.sin(B*59)*(.32-B)*.075:0;i.rotate(c*.035+Ee*.1+V);let re=Math.max(3,J*Math.abs(q)),{a:pe,b:he,e:Oe,f:Ie}=i.getTransform(),qe=Math.hypot(pe,he)/xt;if(h[0]=[Oe/xt,Ie/xt,re*qe,H*qe,void 0,Math.atan2(he,pe)],N<1&&Yg(i,J,Mt,N,o,!1),q>.01&&u[0].drawPaper)i.save(),i.translate(-re/2,-H/2),i.scale(re/640,H/896),u[0].drawPaper(i,Math.sin(Mt),A,o,B,D.get(0)),i.restore();else{let ft=u[q>=0?0:1];ue(ft,0,0,re,H)}if(q<-.01&&(I0(i,re,H,d[0].mystery?0:cn(d[0]),Math.sin(Mt),A*.4,o,d[0].isFoil?B:0),!d[0].mystery&&d[0].isFoil&&we(re,H,cn(d[0]),B,!1,Math.sin(Mt))),N<1&&Yg(i,J,Mt,N,o,!0),q>.01&&d[0].newBadge&&hg(i,re,H,o),i.restore(),N<1&&!Ze&&i1(i,nt,et,Mt,te,N,!0),T&&Qe&&Qe.travel<1){let ft=Qe.direction*Qe.travel;i.save(),i.translate(nt/2-ft*(nt*.55+J*.72),et/2),i.scale(1-.12*Qe.travel,1-.03*Qe.travel),i.drawImage(T,-nt/2,-et/2,nt,et),i.restore()}else T=null}else if(s==="pack"){if(Ce?.exit===1)return;let{pw:yt,ph:Mt}=ze(nt,et),A=Ce?.exit??0,{x:H,y:J,pw:q,ph:N,angle:te}=_e(nt,et),L=Yc(A,le);if(i.save(),i.translate(H,J+L.y*N),i.scale(L.scale,L.scale),i.translate(-H,-J),i.globalAlpha=L.opacity,u.length>1){let{pitch:V,yaw:re}=G;i.save(),i.globalAlpha=L.pileOpacity,i.translate(H,J),i.rotate(te),i.scale(Math.cos(re),Math.cos(V));for(let pe=u.length-1;pe>0;pe--){let he=pe%2===1?-1:1,Oe=Math.floor((pe-1)/2);ue(u[pe],he*yt*(.32+Oe*.12),Mt*(-.025-Oe*.04),yt,Mt,he*(.21+Oe*.12)+j)}i.restore()}let B=vl(A);if(Ce?.progress&&Ce.strength&&B){de??=Ud(n.matches),de.paint(Ce,a,le);let V=(wt-.5)*N,re=q*(la(Ce.rank).burst?.spread??Dr);i.save(),je(H,J,te),i.globalAlpha*=B,i.drawImage(de.canvas,-re/2,V-si*q,re,(si+vs)*q),i.restore()}Ce?.progress>0&&Ce.strength>0?me(u[0].canvas,H,J,q,N,te,Ce,le):ue(u[0],H,J,q,N,te),i.restore()}else if(s==="reveal"){let yt=nt/et<1.1,Mt=Math.min(d.length,yt?3:5),A=Math.min(nt/os.width,et/os.height),H=Math.min(nt/(Mt+.6),et/(yt&&d.length>Mt?3.6:1.98)),J=H*1.5,q=le?1:Zt(kt(a/.56,0,1));Pe&&Se.update(De,le),I=d.map((N,te)=>({index:te,...Pe?Se.slot(te):{}})),Pe&&I.sort((N,te)=>N.z-te.z);for(let N of I){let te=N.index,L=d[te],B=yt&&te>2?1:0,V=B?d.length-3:Math.min(Mt,d.length),re=Pe?A*1.55*N.scale:H,pe=Pe?A*2.17*N.scale:J,he=Pe?0:(te%Mt-(V-1)/2)*H*1.1,Oe=nt/2+(Pe?N.x*A:he*q),Ie=et/2+(Pe?-N.y*A:(yt&&d.length>Mt?(B-.5)*J*1.1*q:0)+J*.1*(1-q));if(Oe+re/2<0||Oe-re/2>nt)continue;let qe=a-(S[te]??-1),ft=le||qe>=.3?1:Zt(kt(qe/.3,0,1)),pt=ye.has(te),Ye=pt&&ft>=.5,Ct=D.get(te),bt=1+(Ct?.depth??0)*(Pe||d.length>1?.094:.16)+(Ct?.push??0)*.48,fn=pt?Math.max(2,re*bt*Math.abs(Math.cos(ft*Math.PI))*Math.cos(C(Ct))):re,An=y[te]??1,bn=!le&&An>0&&An<.32?Math.sin(An*59)*(.32-An)*.072:0,Vn=(Ct?.lift??0)*pe/2.17,Ge=(Ct?.shake??0)*Math.sin(a*103)*re*.36;Ct?.pillar&&YA(i,Oe,Ie+pe*.55,re,Ct.t,Ct.pillar,L.isMaxBreakNow,Ct.compact||Ct.multiCard,Ct.phase==="ascend");let _t=(Pe?-N.roll:yt?0:(te-2)*.032)+bn;ue(u[Ye?te:te+d.length],Oe+Ge,Ie-Vn,fn,pe*bt,_t,Ye?L:null,Ye?null:L,An,C(Ct),0,Ct),Ct&&KA(i,Oe+Ge,Ie-Vn,re,cn(L),Ct),Ye&&ha(L)&&(i.save(),i.translate(Oe+Ge,Ie-Vn),i.rotate(_t),hg(i,fn,pe*bt,o),i.restore());let Xe={x:nt/2+he,bottom:Pe?et/2+A*1.085:Ie+J/2,width:Pe?A*1.55:H};h[te]=[Oe+Ge,Ie-Vn,re*bt,pe*bt,Xe,_t]}}else if(s==="arena"){let fn=function(Ge,_t,Xe,$t){return pp(dp.map(([ut,Bn])=>{let Z=ut*_t/2,Q=Bn*Xe/2;return[(Ge.a*Z+Ge.c*Q+Ge.e)/xt-(r?.left??0),(Ge.b*Z+Ge.d*Q+Ge.f)/xt-(r?.top??0)]}),$t)};Ue.clear(),ne.clear();let yt=K&&!ge?matchMedia("(orientation: portrait)").matches:nt/et<.86;K&&(!K.seats||K.portrait!==yt)&&(K.portrait=yt,K.seats=mp(x,K.pair,yt,!ge));let Mt=K?.seats||x,A=op(a,le);A===1&&(Te=null);let H=(X?.seats(Mt)??Mt).map(Ge=>{if(!Te)return Ge;let _t=Te.slots.find(Xe=>Xe.f.id===Ge.f.id&&Ge.f.side==="player");return _t?{...Ge,...Object.fromEntries(["x","y","z","scale","yaw","roll"].map(Xe=>[Xe,_t[Xe]+(Ge[Xe]-_t[Xe])*A]))}:{...Ge,scale:Ge.scale*(.88+.12*A)}}),J=R?fp(H.length,z):K?up(H.length,yt,!ge):{width:9.3,height:5.32},q=Math.min(nt/J.width,et/J.height),N=g?.clock.frame,te=g?.event,L=N?.t??1,B=Yd(nt,et,q,r),V=H.find(Ge=>Ge.f.key===te?.actor),re=H.find(Ge=>Ge.f.key===te?.target),pe=g?.clock.impacted&&!te.quiet&&!te.quietDamage&&te.type!=="dodge",he={},Oe={},Ie={},qe=[],ft=Ge=>({x:nt/2+Ge.x*q,y:et/2-Ge.y*q,scale:Ge.scale,roll:-Ge.roll}),pt=re&&ft(re),Ye=H[0]?.grounded;if(i.save(),pe&&!le){let Ge=re.x-V.x,_t=re.y-V.y,Xe=Math.hypot(Ge,_t)||1,$t=q*N.recoil*(te.heavy||te.ko?.085:.025);if(i.translate(Ge/Xe*$t,-_t/Xe*$t),N.burst&&i.translate(q*N.burst.kickX,-q*N.burst.kickY),te.heavy||te.ko||te.type==="burst"){let ut=.035*(1-N.recovery);i.translate(-nt*ut/2,-et*ut/2),i.scale(1+ut,1+ut)}}if(ie){let Ge=pf(x,fe),_t=Te?Te.y+(Ge-Te.y)*A:Ge,Xe=Te?{...fe,width:Te.layout.width+(fe.width-Te.layout.width)*A}:fe,$t=et/2-(_t+cr.top*Math.cos(.2))*q,ut=([xe,oe])=>[nt/2+xe*q,$t+oe*Math.sin(.2)*q],Bn=df(0,Xe).map(ut),Z=cr.thickness*q;Je([...Bn.slice(3,7),...Bn.slice(3,7).reverse().map(([xe,oe])=>[xe,oe+Z])],ci);let Q=xe=>i.drawImage(xe,nt/2-Xe.width*q/2,$t-Xe.depth*Math.sin(.2)*q/2,Xe.width*q,Xe.depth*Math.sin(.2)*q);Q(ie),Te&&(i.save(),i.globalAlpha=1-A,Q(Te.print),i.restore()),i.save(),i.beginPath(),Bn.forEach(([xe,oe],O)=>O?i.lineTo(xe,oe):i.moveTo(xe,oe)),i.closePath(),i.clip();for(let xe of H){if(v.has(xe.f.key)||xe===re&&te?.ko&&N.recovery>0)continue;let oe=te?.casts?.find(zt=>zt.actor===xe.f.key),O=te?cf(xe,V,re,te,N,g?!1:le,B,oe):xe,Ae=yl(O.x,O.z),Ne=Math.max(0,O.y-O.scale*(1.085*Math.abs(Math.cos(O.roll))+.775*Math.abs(Math.sin(O.roll)))-lp(_t,O.z)),Be=O.scale*(1+Math.min(Ne,2)*.17),[Dt,lt]=ut([Ae.x,Ae.z]);i.save(),i.translate(Dt,lt),i.scale(.95*Be*q,.31*Be*Math.sin(.2)*q);let Pt=i.createRadialGradient(0,0,0,0,0,1);Pt.addColorStop(0,"rgba(0,0,0,.9)"),Pt.addColorStop(.59,"rgba(0,0,0,.6)"),Pt.addColorStop(1,"transparent"),i.globalAlpha=.48/(1+Ne*.8),i.fillStyle=Pt,i.fillRect(-1,-1,2,2),i.restore()}i.restore()}else if(Ye){let Ge=4.9*Ye.widthScale*q,_t=et/2-lf(Ye,-1.8)*q,Xe=et/2-lf(Ye,1.8)*q,$t=nt/2-Ge,ut=nt/2+Ge;Je([[$t+Ge*.1,_t],[ut-Ge*.1,_t],[ut,Xe],[$t,Xe]],Xa,Lt),Je([[$t,Xe],[ut,Xe],[ut,Xe+.18*q],[$t,Xe+.18*q]],ci)}else!K&&!R&&dt(nt,et);if(ge&&!K&&!R&&!ie)for(let Ge of H){i.save();let _t=Ye?et/2-lf(Ye,Ge.z)*q:et*(.81-.025*Ge.x/4);i.translate(nt/2+Ge.x*q,_t),i.scale(q*Ge.scale*1.12,q*Ge.scale*.11);let Xe=i.createRadialGradient(0,0,0,0,0,1);Xe.addColorStop(0,"rgba(0,0,0,.25)"),Xe.addColorStop(.55,"rgba(0,0,0,.11)"),Xe.addColorStop(1,"transparent"),i.fillStyle=Xe,i.fillRect(-1,-1,2,2),i.restore()}let Ct=!ge&&(H.length>2||K&&yt),bt=Ct&&i.getTransform(),An=Ye||X||R||ie?[...H.entries()].sort((Ge,_t)=>Ge[1].z-_t[1].z):H.entries(),bn=g?!1:le,Vn=0;for(let[Ge,_t]of An){Vn++;let{f:Xe}=_t,$t=te?.casts?.find(Nt=>Nt.actor===Xe.key),ut=te?cf(_t,V,re,te,N,bn,B,$t):_t,Bn=ge&&!R?ie?le?0:.025*Math.sin(a*1.55+Ge*2.3):cp(a,Ge,le):0,Z=!bn&&$t&&Qa(N,$t),Q=_t===re&&te?.ko&&N.recovery>0,xe=Q?0:(ut.z-_t.z)*.12,oe=ut.scale*(1+xe*.38),O=nt/2+q*ut.x,Ae=et/2-q*(ut.y+Bn+xe),Ne=q*oe*1.55*(ut.width??1),Be=q*oe*2.17,Dt=te?.type==="burst"?(te.members||[]).indexOf(Xe.key):-1,lt=Dt>=0&&g.clock.elapsed>=0&&L<1&&!bn;if(lt){let Nt=Math.sin(Math.PI*N.motionTime),Nn=te.type==="burst"?Dt-1:_t.x<0?-1:1;O+=(nt/2+Nn*q*(yt?.83:1.55)-O)*Nt,Ae+=(et/2-q*.4-Ae)*Nt,Ne+=(q*(yt?.8:1.32)-Ne)*Nt,Be=Ne*1.4,qe[Dt]={x:O,y:Ae,scale:Ne/(1.55*q)}}if(_t===V&&Object.assign(he,{x:O,y:Ae,scale:ut.scale}),Ct)if(Q||lt&&te.compactPresentation||!lt&&v.has(Xe.key))ne.set(Xe.key,{..._l(_t,_t.roll,_t.scale,q,nt,et),width:_t.scale*1.55*q,depth:Vn});else{let Nt=Math.abs(Math.cos(ut.roll)),Nn=Math.abs(Math.sin(ut.roll)),ei=Ae+(Be*Nt+Ne*Nn)/2;ne.set(Xe.key,{x:(bt.a*O+bt.e)/xt-(r?.left??0),y:(bt.d*ei+bt.f)/xt-(r?.top??0),width:(Ne*Nt+Be*Nn)*bt.a/xt,depth:Vn})}if(_t===re&&(Object.assign(Oe,Q?pt:{x:O,y:Ae}),Q&&Object.assign(Ie,{x:O,y:Ae})),!lt&&v.has(Xe.key))continue;if(ge||Ue.set(Xe.key,_l(_t,_t.roll,_t.scale,q,nt,et)),i.save(),Q){let Nt=Math.cos(ut.yaw),Nn=Math.cos(ut.pitch),ei=Nt*Nn<0;i.translate(O,Ae),i.transform(Nt,-Math.sin(ut.pitch)*Math.sin(ut.yaw),0,Nn,0,0),i.rotate(-ut.roll),ei&&i.scale(-1,1),Ct&&(ne.get(Xe.key).silhouette=fn(i.getTransform(),Ne,Be,Vn)),ue(ei?g.backs.get(Xe.key):u[Ge],0,0,Ne,Be,0,ei?null:Xe,ei?Xe:null),!le&&!ei&&N.recovery<.31&&nf(hr(i,0,0,q*oe),N.after,N.recovery),i.restore();continue}let Pt=Math.cos(ut.yaw||0),zt=$t?.gamble&&Pt<0,Sn=!zt&&cn(Xe)===4&&Z?.lift>0&&u[Ge]?.layers?.hasSubject?{image:u[Ge].layers.subject,pose:Z.portraitLift}:null;if(Ne*=Math.max(.016,Math.abs(Pt)),Be*=Math.cos(ut.pitch||0),Ct){let Nt=bt.translate(O,Ae).rotate(-ut.roll*180/Math.PI);ne.get(Xe.key).silhouette=fn(Nt,Ne,Be,Vn)}if(ue(zt?g.backs.get(Xe.key):u[Ge],O,Ae,Ne,Be,-ut.roll,zt?null:Xe,zt?Xe:null,1,ut.yaw,ut.pitch),Sn){let Nt=Sn.pose;i.save(),i.translate(O,Ae-Be*(.04+.1*Nt)),i.rotate(-ut.roll),i.globalAlpha*=Math.min(1,.48+.52*Nt),i.shadowColor="#b8f4ff",i.shadowBlur=q*(.025+.035*Nt),i.drawImage(Sn.image,-Ne*(.5+.06*Nt),-Be*(.5+.06*Nt),Ne*(1+.12*Nt),Be*(1+.12*Nt)),i.restore()}ge&&h.push([O,Ae,Ne,Be,Xe.mystery?-1:Ge,-ut.roll]);let It=k.get(Xe.key),Vt=g?.clock.impacted,St=Vt&&_t===re,Tt=Vt&&te.shieldBreaks?.has(Xe.key),sn=Tt?0:St?te.shield:Vt&&_t===V?te.actorShield:It?.shield,Dn=St?te.hp:It?.hp;i.save(),i.translate(O,Ae),i.rotate(-ut.roll);let Ki=St&&te.absorbed>0&&!te.shieldBroken;if(sn>0||!le&&(Tt||St&&te.shieldBroken)&&N.after<.11){let Nt=sn>0?Math.max(rf(a,le),Ki?1-N.after*3:0):Math.max(0,1-N.after/.11);i.save(),i.scale(Ne/1.55,Be/2.17);let Nn=hr(i,0,0,1);Nn(xl,"#4c6576",.04,Nt*.64),Nn(xl,rn,.02,Nt);for(let ei of sf)Nn(ei,kr,.032,Nt);!le&&Ki&&N.after<.27&&Gd(Nn,N.after),i.restore()}!le&&Tt&&N.after<1&&af(hr(i,0,0,q*oe*.8),N.after),pe&&_t===re&&(i.fillStyle="#fff",i.globalAlpha=te.ko?(le?.07:.3)*Math.max(0,1-N.after*12)**2:(le?.09:.52)*(1-N.after)**4,i.fillRect(-Ne/2,-Be/2,Ne,Be),i.globalAlpha=1,!le&&te.ko&&nf(hr(i,0,0,q*oe),N.after,0)),Dn>0&&Dn<Xe.hp*.32&&(i.globalAlpha=.4+(St?.6*(1-N.after)**3:0),i.strokeStyle="#ff989e",i.lineWidth=Math.max(1,q*.022),i.beginPath(),i.moveTo(Ne*.47,-Be*.45),i.lineTo(Ne*.27,-Be*.31),i.lineTo(Ne*.3,-Be*.23),i.lineTo(Ne*.13,-Be*.1),i.stroke()),i.restore();let ri=a-(P.get(Xe.key)??-1),Ai=Z&&Z.lift>0;!zt&&(Ai||lt||!le&&ri<.46)&&(i.save(),i.translate(O,Ae),i.rotate(-ut.roll),i.translate(-Ne/2,-Be/2),i.beginPath(),i.rect(0,0,Ne,Be),i.clip(),i.globalAlpha*=Ai?(.6+.32*Z.progress)*Z.weight:.43,el(i,Ne,Be,Ai?Z.sweep:lt?L:ri/.46),i.restore()),Ai&&Nd(hr(i,O,Ae,q*oe,ut.roll),Z,te.type==="burst"?"burst":Xe.rarity,$t,te.tint,Xe.classId);let Wn=E.get(Xe.key);if(te&&!zt){let Nt=$d(Xe,te,N,Z,g.clock.impacted),Nn=g.clock.impacted&&N.after<1&&te.statusEffects?.some(ei=>ei.target===Xe.key&&ei.kind==="buff");i.save(),i.translate(O,Ae),i.rotate(-ut.roll),Nt>0&&(a1(i,"curse",N.after,le,Ne,Be,Nt*(le?.52:1),a),le||(i.save(),i.scale(Ne/1.55,Be/2.17),Hd(hr(i,0,0,1),a,Nt),i.restore())),Nn&&a1(i,"buff",N.after,le,Ne,Be),i.restore()}Wn&&MM(i,Wn,O,Ae+Be/2+q*sp,q),i.restore()}if(!K&&!R){let Ge=et/2-(Ye?1.83:H.length>6?Vg:0)*q,_t=w.top,Xe=q*(Ye?.8:H.length>6?.67:1);i.textAlign="center",i.fillStyle=ci,i.fillRect(nt/2-Xe*.8,Ge-Xe*.38,Xe*1.6,Xe*.7),i.fillStyle=Lt,i.fillRect(nt/2-Xe*.8,Ge-Xe*.38,Xe*1.6,Xe*.035),i.fillStyle=w.active?ln:$a,i.font="italic 900 "+Xe*(_t==="VS"?.55:.28)+"px Arial,sans-serif",i.fillText(_t,nt/2,Ge+.02*Xe,Xe*1.5),i.fillStyle=ln,i.font="700 "+Math.max(9,Xe*.15)+"px Arial,sans-serif",i.fillText(w.bottom,nt/2,Ge+Xe*.22,Xe*1.5)}if(g){let Ge=te.type==="dodge"?ft(of(V,re,te)):Oe;XA(i,he,Ge,pt,Ie,qe,r?.top||0,te,N,q,!1,{...re.f,scale:re.scale}),N.burst?.opacity>0&&s_(i,nt/2+q*(V.x+re.x)/2,et/2-q*(V.y+re.y)/2,q*N.burst.width,N.burst.opacity),L>=1&&(mn(te),g=null)}i.restore()}}return{clear(){ee(),s="",d=[],i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,t.width,t.height)},positionShelf(se){Ve=se},showBinder:st,cardFoot:se=>Ue.get(se),healthAnchor:se=>X?.coversHealth(se)?null:ne.get(se),plinthPosition(se,be){let De=uf(d.length),le=Math.min(se/De.width,be/De.height);return[se/2+eo.x*le,be/2-eo.y*le]},showCarousel:tt,selectCarousel:se=>Se.select(se),dragCarousel:se=>Se.drag(se),setTilt(se,be){it=se,$=be},captureInspectionOrigin:mt,showInspect:jt,showPack:Et,packSeal:Re,posePack(se){G=se},showShop:rt,revealPack:pn,showArena:Qn,needsContinuousDraw(se){return s==="shop"?!!(m||Me?.isAnimating()):!!s},attack:Xs,applySnapshot:mn,showMatchup:dr,draw:di,turnSlot(se,be){u[se]??=Xt(d[se]),S[se]=be?a-.31:a,ye.add(se),Pe&&Se.select(se)},location(se){let be=h[se];if(!be)return null;let[De,le,Ce,Qe,Ze,xt]=be;return{x:De,y:le,width:Ce,roll:xt,statAnchor:Ze??{x:De,bottom:le+Qe/2,width:Ce}}},revealFrame(se,be){y[se]=be?.sweep??1,be?D.set(se,be):D.delete(se)},setFoilSweep(se,be){y[se]=be},flip(){return f=Math.round(f/Math.PI)*Math.PI+Math.PI,Math.cos(f)<0},drag(se,be){if(s==="pack"){ce=kt(ce+se*.0012+be*7e-4,-.22,.22);return}f+=se*.014,c=kt(c+be*.012,-1,1)},pick(se,be){let De=Ce=>Ce&&Math.abs(se-Ce[0])<Ce[2]/2&&Math.abs(be-Ce[1])<Ce[3]/2,le=Ce=>{if(!Ce)return!1;let[Qe,Ze,xt,nt,,et]=Ce,nn=se-Qe,yt=be-Ze,Mt=nn*Math.cos(et)+yt*Math.sin(et),A=yt*Math.cos(et)-nn*Math.sin(et);return Math.abs(Mt)<=xt/2&&Math.abs(A)<=nt/2};if(s==="arena")return h.findLast(le)?.[4]??-1;if(s==="binder"){for(let Ce=I.length-1;Ce>=0;Ce--){let{index:Qe}=I[Ce];if(le(h[Qe]))return Qe}return-1}if(s==="carousel"||s==="reveal"&&Pe){for(let Ce=I.length-1;Ce>=0;Ce--){let{index:Qe}=I[Ce];if(De(h[Qe]))return Qe}return-1}return h.findIndex(s==="inspect"?le:De)},hover(se,be){return M=this.pick(se,be),M},dispose:ee,resize(se,be,De,le,Ce=null){r=Ce,t.width=Math.max(1,(Ce?.width??se)*De),t.height=Math.max(1,(Ce?.height??be)*De)}}}function u_(t,e,n,i,s){let r=null,a=()=>new Promise(f=>setTimeout(f,16));function o(f){f.root.removeFromParent(),Ui(f.root),f.cards=[]}function l(){let f=r;r=null,f&&(f.cancelled=!0,clearTimeout(f.timer),f.resolve(!1),f.compiling||o(f))}async function c(f,h){try{for(let u of h){if(await a(),f.cancelled)return;let d=Wg(i,u,!0);if(f.root.add(d),f.cards.push(d),await d.userData.printReady,f.cancelled||(wd(d,i.anisotropy),await a(),f.cancelled))return;let p=t.getRenderTarget(),g;f.compiling=!0;try{t.setRenderTarget(s()),g=t.compileAsync(d,n,e)}finally{t.setRenderTarget(p)}try{await g}finally{f.compiling=!1}if(f.cancelled)return;let v=new Set;d.traverse(m=>{for(let _ of[].concat(m.material||[]))for(let M of[...Object.values(_),...Object.values(_.uniforms||{}).map(x=>x.value)])M?.isTexture&&!M.isRenderTargetTexture&&v.add(M)});for(let m of v){if(await a(),f.cancelled)return;t.initTexture(m)}}f.complete=!0,f.resolve(!0)}catch(u){f.cancelled||console.warn("[\u95EA\u5361\u5BF9\u51B3] \u644A\u724C\u9884\u5907\u672A\u5B8C\u6210",u),r===f&&(r=null),f.cancelled=!0,f.resolve(!1)}finally{f.cancelled&&o(f)}}return{clear:l,ready:f=>!!(r?.key===f&&r.complete),prepare(f,h,u){if(r?.key!==h){l();let d,p=new Promise(v=>{d=v}),g=r={key:h,root:new Ft,cards:[],ready:p,resolve:d,complete:!1,cancelled:!1,compiling:!1,started:!1,timer:0};g.start=()=>{g.started||g.cancelled||(clearTimeout(g.timer),g.started=!0,c(g,f))},g.timer=setTimeout(g.start,850)}return u&&r.start(),r.ready},take(f){if(!this.ready(f))return l(),[];let h=r;return r=null,h.root.clear(),h.cards}}}function co(t,e){return new Bt({defines:{[t]:1},uniforms:{alpha:{value:1},phase:e},transparent:!0,depthWrite:!1,side:on,forceSinglePass:!0,toneMapped:!1,vertexShader:`
      varying vec3 cut, eye, facet;
      #ifdef OPAL
        varying vec4 clip;
        varying vec2 focal;
      #endif
      void main() {
        cut = position;
        vec4 local = vec4(position, 1.);
        vec3 n = normal;
        #ifdef USE_INSTANCING
          local = instanceMatrix * local;
          n = mat3(instanceMatrix) * (n / vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),
            dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz)));
        #endif
        vec4 view = modelViewMatrix * local;
        eye = -view.xyz;
        facet = normalMatrix * n;
        gl_Position = projectionMatrix * view;
        #ifdef OPAL
          clip = gl_Position;
          focal = .5 * vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
        #endif
      }`,fragmentShader:`
      varying vec3 cut, eye, facet;
      uniform float alpha, phase;
      #ifdef OPAL
        ${nl}
        uniform sampler2D backdrop;
        varying vec4 clip;
        varying vec2 focal;
        vec4 behind(vec2 uv) {
          vec2 margin = min(uv, 1.-uv);
          return texture2D(backdrop, clamp(uv, 0., 1.)) * smoothstep(0., .008, min(margin.x,margin.y));
        }
      #endif
      #if defined(STAR_ORBIT) || defined(ORBIT_HALO) || defined(ORBIT_STAR)
        uniform float nearRing;
      #endif
      float hash(vec2 p) {return fract(sin(dot(p,vec2(127.1,311.7)))*43758.55);}
      float vapor(vec2 p) {
        vec2 id=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash(id),hash(id+vec2(1.,0.)),f.x),
                   mix(hash(id+vec2(0.,1.)),hash(id+1.),f.x),f.y);
      }
      float lobe(float x, float width) {return exp(-x*x/(width*width));}
      void main() {
        vec3 view=normalize(eye), n=normalize(facet);
        if(dot(n,view)<0.) n=-n;
        float rim=pow(1.-abs(dot(n,view)),2.);
        vec3 ray=reflect(-view,n);
        vec2 p=cut.xy;
        // A broad studio softbox and its narrow rim give the bevel two different highlight widths.
        float incidence=dot(ray,normalize(vec3(.72,.49,.36))) +
                        dot(p,vec2(.46,-.27))-.28-.46*phase;
        float satin=lobe(incidence,.37), line=lobe(incidence+.09,.055);
        vec2 inner=p + ray.xy*(.045+cut.z*.2);
        float cloud=vapor(inner*4.7)*.68 + vapor(inner*13.1+3.)*.32;
        vec3 color;
        float coverage;
        #ifdef AMETHYST
          float strata=inner.y*10.+inner.x*3.+cloud*2.7;
          float vein=lobe(sin(strata),.095)*smoothstep(.22,.72,cloud);
          float etch=lobe(sin((p.y+.22*cos(p.x*8.))*38.),.15);
          float depth=clamp(.18+cloud*.59+cut.z*.74,0.,1.);
          color=mix(vec3(.016,.005,.028),vec3(.22,.048,.24),depth);
          color+=vec3(.13,.073,.19)*satin + vec3(.45,.33,.42)*line;
          color+=vec3(.41,.24,.27)*(vein*.52 + .13*etch*satin) + vec3(.26,.18,.28)*rim;
          coverage=.54+.23*depth+.13*satin+.10*rim;
        #elif defined(ENGRAVED_LINER)
          float a=atan(p.y,p.x+.00001);
          float relief=length(p*vec2(1.26,.92))+.062*cos(6.*a);
          float grooves=.5+.5*cos(relief*82.);
          float ribbon=lobe(sin(relief*11.),.27);
          float tracing=ribbon*grooves;
          color=mix(vec3(.13,.046,.17),vec3(.79,.54,.23),tracing);
          color+=vec3(.39,.28,.20)*satin*grooves;
          coverage=.16+.52*tracing+.13*satin;
        #elif defined(OPAL)
          vec3 through=refract(-view,n,1./1.46);
          float thickness=.085+max(cut.z,0.);
          vec2 slope=through.xy/max(.24,-through.z);
          vec2 uv=clip.xy/clip.w*.5+.5;
          // Relax the distortion as the facets clear so the card image settles back in place.
          vec2 offset=(slope+view.xy/max(.24,view.z))*thickness*focal/eye.z*smoothstep(.04,.90,alpha);
          vec4 transmitted=behind(uv+offset);
          vec4 red=behind(uv+offset*1.08), blue=behind(uv+offset*.92);
          // The backdrop is transparent outside the rendered card and star orbits.
          vec3 sceneColor=vec3(red.r,transmitted.g,blue.b)/max(vec3(.025),vec3(red.a,transmitted.a,blue.a));
          vec2 deep=p+slope*thickness;
          float strata=vapor(deep*12.+3.) + .33*vapor(deep*29.);
          float shallow=vapor((p+.024*slope)*18.);
          float flash=lobe(strata-.72,.125)*smoothstep(.23,.77,shallow);
          float pearl=dot(deep,vec2(.94,.56))+.36*strata+.28*ray.x-.32*phase;
          vec3 fire=opalSpectrum(pearl);
          float lip=abs(p.x)/.82+abs(p.y)/1.08;
          float edges=lobe(lip-.985,.012)+.65*lobe(lip-.834,.013);
          vec3 body=mix(vec3(.072,.092,.17),vec3(.65,.75,.82),.18+.5*satin+.22*shallow);
          color=mix(body,sceneColor*vec3(.92,.97,1.),transmitted.a*.92);
          color=mix(color,fire,.08+.65*flash+.13*rim);
          color+=vec3(.64,.60,.55)*line+.38*edges*mix(vec3(.8),fire,.45);
          coverage=.30+.62*transmitted.a+.40*flash+.22*satin+.26*edges+.14*rim;
          float edgeLight=clamp(.75*edges+.45*line+.35*flash,0.,1.);
          coverage*=mix(.26+.74*edgeLight,1.,alpha);
          vec2 margin=min(uv,1.-uv);
          coverage*=smoothstep(0.,.14,min(margin.x,margin.y));
        #elif defined(STAR_ORBIT) || defined(ORBIT_HALO) || defined(ORBIT_STAR)
          float a=atan(p.y,p.x+.00001);
          float arc=.5+.5*cos(2.*a+nearRing*1.6-phase*(2.+nearRing));
          float crest=pow(arc,5.);
          vec3 tint=mix(vec3(.080,.13,.34),vec3(.31,.135,.085),nearRing);
          vec3 pearl=mix(vec3(.51,.74,.94),vec3(.99,.85,.68),nearRing);
          float spec=pow(max(0.,dot(ray,normalize(vec3(-.4,.64,.65)))),8.);
          #ifdef ORBIT_HALO
            color=pearl;
            coverage=(.05+.36*crest)*pow(max(0.,dot(n,view)),3.);
          #elif defined(ORBIT_STAR)
            color=mix(tint,pearl,.16+.55*abs(n.y))+.68*spec;
            coverage=.52+.34*abs(n.x)+.12*nearRing;
          #else
            color=mix(tint,pearl,.18+.68*crest)+.75*spec;
            coverage=.28+.30*crest+.35*spec+.24*nearRing;
          #endif
          // As the wire fades, light lingers along the grazing arcs. The far orbit recedes first.
          float arcLight=crest;
          #ifdef ORBIT_STAR
            arcLight=abs(n.y)*(.35+.65*spec);
          #endif
          coverage*=mix((.23+.77*arcLight)*(.58+.42*nearRing),1.,alpha);
        #else
          float grooves=(p.y+p.x*.31)*490.;
          float brush=cos(grooves)*(1.-smoothstep(.6,3.14,fwidth(grooves)));
          color=mix(vec3(.20,.122,.065),vec3(.83,.66,.42),.17+.72*satin+.065*brush);
          color+=vec3(.64,.57,.43)*line + vec3(.21,.17,.11)*rim;
          coverage=.81+.17*satin;
        #endif
        gl_FragColor=vec4(color,alpha*clamp(coverage,0.,1.));
        #include <colorspace_fragment>
      }`})}var ZA=t=>Zt(kt(t,0,1));function d_(t,e){let s=Zc/7,r=jc/9,a=new cs(s*.966,r*.967,.02),o=[];for(let m=0;m<9;m++)for(let _=0;_<7;_++)o.push(_,m);a.setAttribute("cellIndex",new ba(new Float32Array(o),2));let l={value:0},c={value:1},f={value:new ht},h=document.createElement("canvas");h.width=h.height=96;let u=new Cn(h),d=new yc,p;u.addEventListener("dispose",()=>{p=null});let g=new Bt({uniforms:{portrait:e.portrait,classStamp:{value:u},progress:l,direction:c,portraitTint:f,alpha:{value:1}},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      attribute vec2 cellIndex;
      uniform float progress,direction;
      varying vec2 cellUv,filmUv;
      varying float face,light,amount;
      void main(){
        const vec2 counts=vec2(7.,9.);
        vec2 grid=cellIndex-.5*(counts-1.);
        vec2 timing=grid/(counts-1.)*vec2(8.,6.);
        float delay=abs(timing.x)*.024+abs(timing.y)*.008+max(-timing.x,0.)*.018;
        float unfold=smoothstep(-.23+delay,.17+delay,progress);
        float fold=smoothstep(.36+(timing.x+4.)*.044,.63+(timing.x+4.)*.044,progress);
        float angle=(1.-unfold)*2.25-fold*1.64;
        float co=cos(angle), si=sin(angle);
        vec3 local=position;
        local.yz=mat2(co,si,-si,co)*local.yz;
        local.xy+=grid*vec2(${s},${r});
        local.z+=.10*sin(angle);
        vec3 n=normal;
        n.yz=mat2(co,si,-si,co)*n.yz;
        light=dot(normalize(normalMatrix*n),normalize(vec3(-.35,.65,.68)));
        cellUv=uv;
        filmUv=(cellIndex+uv)/counts;
        if(direction<0.)filmUv.x=1.-filmUv.x;
        face=normal.z;
        amount=smoothstep(-.14+delay,.04+delay,progress)*(1.-fold);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(local,1.);
      }`,fragmentShader:`
      uniform sampler2D portrait,classStamp;
      uniform vec3 portraitTint;
      uniform float alpha,progress;
      varying vec2 cellUv,filmUv;
      varying float face,light,amount;
      void main(){
        vec2 margin=min(cellUv,1.-cellUv);
        float bevel=1.-smoothstep(.012,.060,min(margin.x,margin.y));
        vec4 actor=texture2D(portrait,filmUv);
        float luminance=dot(actor.rgb,vec3(.2126,.7152,.0722))/max(actor.a,1./255.);
        float ground=.24+.12*filmUv.y+.14*filmUv.x;
        float density=1.-smoothstep(.035,.91,mix(ground,luminance,actor.a));
        float wash=exp(-36.*abs(filmUv.x+.40*filmUv.y-.05-1.50*progress));
        vec3 print=mix(vec3(.013,.031,.058),vec3(.82,.92,.97),density);
        float tintLuma=dot(portraitTint,vec3(.2126,.7152,.0722));
        vec3 chroma=(portraitTint-tintLuma)/max(.12,max(max(portraitTint.r,portraitTint.g),portraitTint.b));
        float midtones=4.*density*(1.-density);
        float dyedArea=(1.-bevel)*(1.-wash);
        print*=1.+chroma*(.08+.80*midtones)*dyedArea;
        // Across the corner tiles the original card's class badge becomes a silver maker's mark.
        vec2 badgeUv=(filmUv-vec2(.045,.055))/vec2(.20,${.2*Zc/jc});
        vec2 badgeMargin=min(badgeUv,1.-badgeUv);
        float badgeEdge=min(badgeMargin.x,badgeMargin.y);
        if(badgeEdge>0.){
          vec4 badge=texture2D(classStamp,badgeUv);
          float engraving=dot(badge.rgb,vec3(.2126,.7152,.0722))*badge.a;
          vec3 stamp=mix(vec3(.036,.055,.084),vec3(.85,.91,.94),engraving);
          stamp+=.35*exp(-54.*abs(badgeEdge-.035));
          print=mix(print,stamp,smoothstep(0.,.025,badgeEdge));
        }
        vec3 nickel=mix(vec3(.033,.066,.10),vec3(.69,.82,.91),smoothstep(.12,.88,light));
        vec3 ink=face>.5 ? mix(print,nickel,.08+.52*bevel) : face<-.5 ? nickel*.42 : nickel;
        ink+=vec3(.42,.55,.62)*(bevel*.43+wash*.87);
        gl_FragColor=vec4(ink,alpha*amount*.97);
        #include <colorspace_fragment>
      }`}),v=new Ls(a,g,63);return v.frustumCulled=!1,t.add(v),(m,_,M,x)=>{if(!x?.userData.surface?.accent)return;let E=x.userData.card,w=Object.hasOwn(Wi,E?.classId)?E.classId:"ex";if(p!==w){p=w;let y=h.getContext("2d");y.clearRect(0,0,96,96),y.fillStyle="white",y.font="bold 30px sans-serif",y.textAlign="center",y.fillText(Wi[w],48,58),u.needsUpdate=!0,d.load("./assets/street/"+w+".png",S=>{if(p!==w)return;let P=96/Math.max(S.width,S.height),k=S.width*P,F=S.height*P;y.clearRect(0,0,96,96),y.drawImage(S,(96-k)/2,(96-F)/2,k,F),u.needsUpdate=!0})}M&&(c.value=M.direction),l.value=m,f.value.copy(x.userData.surface.accent.value);let b=ZA((m-.36)/.64),T=M?.flip??1;v.position.set(.045*b,x.position.y,.17+.66*(1-T)),v.rotation.set(x.rotation.x,(x.rotation.y-(M?.yaw??0))*c.value,x.rotation.z*c.value)}}var p_=t=>kt(t,0,1),jA="varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";function m_(t,e,n,i,s){return dn(t,new Wt(e,n),new Bt({uniforms:{phase:i,alpha:{value:1}},vertexShader:jA,fragmentShader:`varying vec2 vUv;uniform float phase,alpha;void main(){${s}
      #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,side:on,toneMapped:!1}))}function JA(){let t=[[0,.61,0],[.24,.15,0],[.15,-.4,0],[-.16,-.3,0],[-.23,.17,0]],e=[.035,.09,.16],n=[-.025,.04,-.11],i=[];for(let r=0;r<t.length;r++){let a=t[r],o=t[(r+1)%t.length];i.push(...a,...o,...e,...o,...a,...n)}let s=new Ot;return s.setAttribute("position",new At(i,3)),s.computeVertexNormals(),s}function g_(t){let e={value:0},n=new Bt({uniforms:{phase:e,alpha:{value:1}},vertexShader:`varying vec3 nEye,eye,point;void main(){
      vec4 p=modelViewMatrix*vec4(position,1.);
      nEye=normalMatrix*normal;eye=-p.xyz;point=position;
      gl_Position=projectionMatrix*p;
    }`,fragmentShader:`uniform float phase,alpha;varying vec3 nEye,eye,point;void main(){
      vec3 n=normalize(nEye),v=normalize(eye);
      float face=abs(dot(n,v));
      float light=max(0.,dot(n,normalize(vec3(-.45,.65,.85))));
      float spec=pow(max(0.,dot(reflect(-normalize(vec3(-.45,.65,.85)),n),v)),24.);
      float flash=exp(-max(phase,0.)*17.);
      float vein=exp(-abs(point.x*.8+point.y*.23)*75.);
      vec3 deep=mix(vec3(.025,.075,.24),vec3(.19,.09,.46),smoothstep(-.3,.4,point.y));
      vec3 color=mix(deep,vec3(.30,.67,.95),light*.72);
      color+=vec3(.58,.85,1.)*(spec*.94+pow(1.-face,3.)*.37+vein*(.08+.38*flash));
      color+=vec3(.38,.68,.96)*flash*.35;
      gl_FragColor=vec4(color,alpha*.93);
      #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,side:on,toneMapped:!1}),i=JA(),s=new ic(i,12),r=new fs({color:12119551,opacity:.65,transparent:!0,depthWrite:!1,toneMapped:!1}),a=[];for(let c=0;c<4;c++){let f=c%2?1:-1,h=c<2?1:-1,u=new Ft;t.add(u),dn(u,i,n),u.add(new wa(s,r)),a.push({group:u,sx:f,sy:h,index:c})}let o=m_(t,5.8,1.8,e,`
    vec2 p=(vUv-.5)*2.;float r=length(p);
    float t=max(phase,0.);
    float radius=.08+.84*(1.-pow(1.-clamp(t/.76,0.,1.),2.));
    float ring=exp(-pow((r-radius)/.023,2.));
    float haze=exp(-pow((r-radius)/.075,2.));
    float gate=step(0.,phase)*(1.-smoothstep(.42,.82,t));
    float side=.28+.72*abs(p.x)/max(r,.001);
    gl_FragColor=vec4(mix(vec3(.14,.36,.98),vec3(.76,.94,1.),ring),
      alpha*gate*side*(ring*.72+haze*.19));
  `);o.position.z=-.12;let l=[];for(let c=0;c<4;c++){let f=m_(t,1.05,.23,e,`
      float t=max(phase,0.);float x=vUv.x;
      float knot=floor(x*7.);float f=fract(x*7.);
      float a=sin(knot*9.7+${c+1}.0*4.1),b=sin((knot+1.)*9.7+${c+1}.0*4.1);
      float zig=mix(a,b,f)*.20*sin(x*3.14159);
      float d=abs(vUv.y-.5-zig);
      float aa=max(fwidth(d),.003);
      float core=1.-smoothstep(.012,.012+aa,d);
      float glow=exp(-d*28.);
      float gate=step(0.,phase)*(1.-smoothstep(.36,.66,t));
      float pulse=.55+.45*pow(sin(t*39.+${c+1}.0),2.);
      gl_FragColor=vec4(mix(vec3(.20,.42,1.),vec3(.88,.97,1.),core),
        alpha*gate*pulse*sin(x*3.14159)*(core*.9+glow*.30));
    `);l.push(f)}return c=>{e.value=c;let f=Zt(p_((c+.195)/.195)),h=1-(1-p_(c))**3;for(let{group:u,sx:d,sy:p,index:g}of a){let v=c<0?.19*(1-f):h;u.position.set(d*(.31+v*.99),p*(.43+v*.81),.2+h*(.48+g*.035)),u.rotation.set(p*(.11+h*.98),d*(.15+h*1.24),-d*p*(.62+h*(.64+g*.09)));let m=l[g];m.position.set(d*(.24+h*.49),p*(.29+h*.43),.3),m.rotation.z=Math.atan2(p*.81,d*.99),m.scale.x=.54+h*.56}}}var x_=.2,QA=.05,p1=.36,ua=.16,El=.035,v_=x_+QA,Ti=t=>kt(t,0,1),v1=t=>t>=-1e-6;function y_(t,e,n){let i=t.elapsed,s=i===null?0:i+Math.min(e,.08),r=v_+ua;i<r&&s>=r+El&&(s=r),t.elapsed=s;let a=n?1:Zt(Ti(s/x_)),o=n?p1:Math.max(0,s-v_),l=s-r,c=Zt(Ti((o-ua-El)/(p1-ua-El))),f;return o<=.085?f=Math.PI+.15*Zt(o/.085):o<ua?f=tn(Math.PI+.15,Math.PI/2,Zt((o-.085)/(ua-.085))):o<=ua+El?f=Math.PI/2:o<.305?f=tn(Math.PI/2,-.12,1-(1-Ti((o-ua-El)/(.305-ua-El)))**2):f=tn(-.12,0,Zt(Ti((o-.305)/(p1-.305)))),{direction:t.direction,travel:a,flip:c,edgeAge:l,yaw:t.direction*(f+.23*(1-a)),light:n?0:(1-c)*Ti(s/.07)}}function m1(t,e,n,i=0){let s=[],r=[],a=n.map(l=>new ht(l));t.forEach((l,c)=>{let f=t[(c+1)%t.length];s.push(...l,0,...f,0,...e);for(let h=0;h<3;h++)r.push(...a[c%a.length].toArray());if(i){s.push(...f,0,...l,0,...l,-i,...l,-i,...f,-i,...f,0);for(let h=0;h<6;h++)r.push(...a[c%a.length].toArray())}});let o=new Ot;return o.setAttribute("position",new At(s,3)),o.setAttribute("color",new At(r,3)),o.computeVertexNormals(),o}var eE="varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";function Ip(t,e,n,i,s,r){let a=new Bt({vertexShader:eE,fragmentShader:`varying vec2 vUv;uniform vec3 dye;uniform float alpha;uniform float phase;
      void main(){${i}
      #include <colorspace_fragment>
      }`,uniforms:{dye:{value:new ht(s)},alpha:{value:1},phase:r??{value:0}},transparent:!0,depthWrite:!1,side:on,toneMapped:!1});return dn(t,new Wt(e,n),a)}function tE(t){let e=`
    vec2 p=abs(vUv-.5)*vec2(1.,1.4);
    float edge=max(max(p.x-.485,p.y-.684),(p.x+p.y-1.13)*.707);
    float line=1.-smoothstep(.005,.013,min(abs(edge),abs(edge+.030)));
    float dotDist=length(fract(vUv*vec2(41.,57.))-.5);
    float dots=(1.-smoothstep(.15,.26,dotDist))*(1.-smoothstep(.0,.16,-edge));
    gl_FragColor=vec4(dye,alpha*max(line,dots*.85)*(1.-smoothstep(0.,.014,edge)));`,n=Ip(t,1.55,2.17,e,1644830),i=Ip(t,1.55,2.17,e,16382194);return s=>{let r=.39*(1-Zt(Ti(s/.76)));n.position.set(-r,r*.2,-.1),i.position.set(r,-r*.2,-.06),n.rotation.z=r*.1,i.rotation.z=-n.rotation.z}}function nE(t,e){let n=Ip(t,3.6,3.6,`
    vec2 p=(vUv-.5)*2.;
    float r=length(p), a=atan(p.y,p.x+.00001);
    float aa=max(.002,fwidth(r));
    float rim=1.-smoothstep(.002,.002+aa,abs(r-.64));
    float tickBand=1.-smoothstep(.014,.014+aa,abs(r-.612));
    float ticks=smoothstep(.78,1.,cos(a*72.))*tickBand;
    float roseRadius=.49+.037*cos(a*8.);
    float rose=1.-smoothstep(.002,.002+aa,abs(abs(r-roseRadius)-.008));
    float sweep=.5+.5*cos(a*2.-phase*4.+.7);
    float haze=exp(-22.*(r-.55)*(r-.55))*(.35+.65*sweep);
    float glow=exp(-20.*abs(abs(p.x)-.15*r))*exp(-4.*r);
    float marks=(rim+ticks+rose)*(.36+.60*pow(sweep,3.));
    float band=smoothstep(.535,.55,r)*(1.-smoothstep(.624,.64,r));
    float brushing=.5+.5*cos(r*480.);
    float lightAxis=cos(a-phase*2.+.5);
    float reflection=exp(-14.*lightAxis*lightAxis);
    vec3 alloy=mix(vec3(.15,.075,.082),dye,.21+.49*sweep+.23*reflection+.06*brushing);
    vec3 pigment=mix(vec3(.19,.071,.21),alloy,clamp(band+marks,0.,1.));
    gl_FragColor=vec4(pigment,alpha*min(.94,marks+.38*band+.19*haze+.28*glow));`,16308139,e);return n.material.userData.afterglow=!0,n.position.z=-.51,n}function iE(t,e){let i=new Ls(new Qs(1),co("CHAMPAGNE",e),24),s=new Fn;return i.instanceMatrix.setUsage(Vi),i.frustumCulled=!1,i.position.z=.32,t.add(i),r=>{for(let a=0;a<24;a++){let o=a%2?1:-1,l=(a*47+11)%101/101,c=(a*31+7)%97/97,f=Ti((r-l*.15)/(.72+c*.22)),h=1-(1-f)**2,u=.001+(.024+.037*l)*Math.sin(Math.PI*f)**.65;s.position.set(o*(.11+l*.29+h*(.57+l*1.2)),(c-.5)*(1.25+h*1.62)-.2*f*f,-.21+h*(.4+c*.75)),s.rotation.set(l*5+f*3,c*8-f*4,-o*(.62+l+f)),s.scale.set(u*.48,u*(1.1+l),u*.3),s.updateMatrix(),i.setMatrixAt(a,s.matrix)}i.instanceMatrix.needsUpdate=!0}}function sE(t){let e=[[[0,.94],[.59,.83],[.75,.52],[.14,.34],[-.06,.48]],[[-.06,.48],[.14,.34],[.75,.52],[.67,-.1],[.09,-.16]],[[.09,-.16],[.67,-.1],[.48,-.58],[-.045,-.42]],[[-.045,-.42],[.48,-.58],[0,-1.01],[.055,-.71]]],n={value:0},i=nE(t,n),s=iE(t,n),r=[],a=co("AMETHYST",n),o=co("CHAMPAGNE",n),l=co("ENGRAVED_LINER",n),c=new fs({color:16768931,transparent:!0,opacity:.42,depthWrite:!1});for(let f of[-1,1]){let h=new Ft,u=new Ft;t.add(u,h);for(let[v,m]of e.entries()){let _=m.map(([T,y])=>[T>.2?f*T:T,y]),M=[f*(v===3?.14:.29),[.67,.14,-.36,-.72][v],.14],E=m1(_,M,[3479364,8603015,5056606,12159910,2693174],.085);dn(h,E,a),dn(u,E,l);let w=_.map(([T,y])=>new W(T,y,.012)),b=new Ql(new Ot().setFromPoints(w),c);h.add(b)}let d=[[0,.94],[.59,.83],[.75,.52],[.67,-.1],[.48,-.58],[0,-1.01]];for(let v=1;v<d.length;v++){let[m,_]=[d[v-1],d[v]].map(([x,E])=>[f*x,E]),M=([x,E])=>[x*.92,E*.94];dn(h,m1([m,_,M(_),M(m)],[(m[0]+_[0])*.482,(m[1]+_[1])*.485,.045],[16773067,12294503,16771270,14859659]),o,0,0,.075)}let p=[[0,.94],[-.06,.48],[.14,.34],[.09,-.16],[-.045,-.42],[.055,-.71],[0,-1.01]],g=new es(p.map(([v,m])=>new Fe(v,m)));for(let[v,m]of p.slice().reverse())g.lineTo(v+f*.028,m);dn(h,new pc(g),o,0,0,.115),r.push({wing:h,liner:u,side:f})}return(f,h)=>{n.value=f+.2*h,i.scale.setScalar(.91+.29*Zt(f)),i.rotation.z=f*.24+h*.08,s(f);let u=1-(1-f)**3;for(let{wing:d,liner:p,side:g}of r){d.position.set(g*(.075+1.5*u),.1*u,-.18+.5*u),d.rotation.set(.08*u,g*(.08+.99*u),-g*.18*u),d.scale.setScalar(1.08+.2*u);let v=Zt(Ti((f-.05)/.82));p.position.set(g*(.07+1.32*v),-.06*v,-.35-.24*v),p.rotation.set(-.13*v,g*(.08+.73*v),g*.12*v),p.scale.setScalar(1.02+.18*v)}}}function rE(t,e){let n=new Ft,i=[];t.add(n);let s={value:0},r=co("OPAL",s);e.jewel=n,r.uniforms.backdrop=e.backdrop;let a=[[0,1.08],[.82,0],[0,-1.08],[-.82,0]],o=[16754136,8975610,16770212,12297215];a.forEach((l,c)=>{let f=a[(c+1)%4],h=([u,d])=>[u*.82,d*.82];dn(n,m1([l,f,h(f),h(l)],[(l[0]+f[0])*.455,(l[1]+f[1])*.455,.13],[o[c],16776433,o[(c+1)%4],15329275],.065),r)});for(let l=0;l<2;l++){let c=new Ft;t.add(c);let f=.88-l*.12,[h,u,d]=["STAR_ORBIT","ORBIT_HALO","ORBIT_STAR"].map(g=>{let v=co(g,s);return v.uniforms.nearRing={value:l},v.userData.afterglow=!0,v.side=Cs,v});dn(c,new qr(f,.015,12,80),h),dn(c,new qr(f,.034,12,80),u);let p=new Qs(.062);for(let g=0;g<8;g++){let v=Xi*g/8,m=dn(c,p,d,Math.cos(v)*f,Math.sin(v)*f);m.scale.set(.68,1.65,.6),m.rotation.z=v-Math.PI/2}i.push(c)}return(l,c)=>{s.value=l+.2*c;let f=1-(1-l)**2;n.position.z=.26+9.6*f,n.scale.setScalar(.87+.39*f),n.rotation.set(.16*(1-f),-.26*(1-f),.1*f),i[0].position.set(-.075*f,.04*f,-.44-.88*f),i[1].position.set(.095*f,-.035*f,.12+1.58*f),i[0].rotation.set(.17+.54*l,.19+.5*l,1.7*l+.24*c),i[1].rotation.set(-.45-.4*l,1.12-.63*l,-1.85*l-.3*c);for(let h of i)h.scale.setScalar(1.05+.53*f)}}var aE=[tE,g_,d_,sE,rE],g1=1.2,oE=[.17,.36,.44/g1,.395,.4];function M_(t){let e=new Map,n={jewel:null,backdrop:{value:null},portrait:{value:null}},i=new Fe,s=null,r=null,a=null,o=0,l=0;function c(h){r&&(r.root.visible=!1),n.portrait.value=null,r=h,r&&r.root.position.set(0,0,0),a=null,o=0,l=-1/0}let f=()=>c(null);return{select(h){if(!e.has(h)){let d=new Ft,p=new Ft;d.add(p);let g=aE[h](p,n),v=new Map;p.traverse(S=>{S.material&&v.set(S.material,S.material.opacity)});let m=Ip(d,.24,2.52,`
          vec2 d=abs(vUv-.5)*2.;
          float glow=exp(-d.x*5.)*(1.-smoothstep(.60,1.,d.y));
          gl_FragColor=vec4(mix(dye,vec3(1.),exp(-d.x*17.)),alpha*glow);`,[16250348,10214911,13817850,16768938,12057343][h]);m.material.opacity=h===1?.86:1,d.visible=!1,t.add(d);let _=oE[h],M=h>=3,x=h===4,E=h===2,w=h===1,b=w?.07:E?.065/g1:0,T=x?.16:E?.1/g1:b?.1:0,y=x?.78:h===3?.42:w?.3:_/2;e.set(h,{root:d,burst:p,blade:m,pose:g,materials:v,motionTime:_,fadeTime:y,highTier:M,opal:x,flipScreen:E,thunder:w,leadTime:b,handoffTime:T})}let u=e.get(h);r?.handoffTime&&r.root.visible&&r.burst.visible?a=u:c(u)},draw(h,u,d,p,g){if(!r)return;if(d){f();return}let v=1;a&&(o+=Math.min(u,.05),o>=r.handoffTime||!h||h.edgeAge>=-.075?c(a):(v=1-Zt(o/r.handoffTime),r.leadTime&&p&&r.root.position.copy(p.position),h=null));let{root:m,burst:_,blade:M,pose:x,materials:E,motionTime:w,fadeTime:b,highTier:T,opal:y,flipScreen:S,thunder:P,leadTime:k}=r;l=h?h.edgeAge:l+(T||P?Math.min(u,.05):u);let F=Ti((l-w/2)/b);if(F===1||!h&&l<0){c(a);return}if(m.visible=l>=-.075,!m.visible)return;h&&(m.scale.x=h.direction);let I=(y||P)&&F>0?1-.5*(1-F)**(2*b/w):Ti(l/w);if(_.visible=v1(l+k),_.visible){S&&(a?p?.userData.surface?.subject?.value!==n.portrait.value&&(n.portrait.value=null):n.portrait.value=g?.userData.surface?.subject?.value??null,_.visible=!!n.portrait.value),(!a||y)&&x(l<0?l/w:I,Zt(F),h,g);let Y=1-Zt(F),ce=y?1-Zt(Ti((l-.08)/.38)):T?1-Zt(Ti(F/.8)):Y;n.jewel?.parent===_&&(n.jewel.visible=ce>0);let G=k&&l<0?Zt(Ti(1+l/k)):1;for(let[de,Me]of E){let ae=G*v*(de.userData.afterglow?Y:ce);de.isShaderMaterial?de.uniforms.alpha.value=ae:de.opacity=Me*ae}}let U=h?h.yaw*h.direction:0;return M.position.set(l<0?-.76*Math.cos(U):0,0,.85),M.scale.set(.22+.96*(1-Ti(Math.abs(l)/.075)),1,1),M.material.uniforms.alpha.value=M.material.opacity*v*(l<0?Ti(1+l/.075):1-Ti(l/.083)),M.visible=M.material.uniforms.alpha.value>0,!0},captureRefraction(h,u,d){if(!r?.root.visible||!r.burst.visible||!n.jewel?.visible||n.jewel.parent!==r.burst)return;h.getDrawingBufferSize(i);let p=Math.min(.5,1024/Math.max(i.x,i.y)),g=Math.max(1,Math.round(i.x*p)),v=Math.max(1,Math.round(i.y*p));s?s.setSize(g,v):(s=new Zn(g,v,{colorSpace:br}),n.backdrop.value=s.texture);let m=h.getRenderTarget(),_=h.shadowMap.autoUpdate;n.jewel.visible=!1;try{h.shadowMap.autoUpdate=!1,h.setRenderTarget(s),h.render(u,d)}finally{h.setRenderTarget(m),h.shadowMap.autoUpdate=_,n.jewel.visible=!0}},dispose(){f(),n.backdrop.value=null,s?.dispose();for(let{root:h}of e.values())h.removeFromParent(),Ui(h);e.clear()},stop:f}}var b_=`varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,da=t=>Math.min(1,Math.max(0,t)),x1=[16730298,12827903,16767849,11497983,16514303],S_=[ln,16774607,16768666,16777202,12888063],zn=new Fn,__=[16770637,13434624,16054015,9395455];function lE(t,e){let n=20+e*3,i=t(new Qs(1),new Gt({transparent:!0,depthWrite:!1}),n);for(let r=0;r<n;r++)i.setColorAt(r,new ht(__[r%__.length]));let s=t(new Wt(1.72,2.4),new Bt({vertexShader:b_,uniforms:{progress:{value:0}},transparent:!0,depthWrite:!1,fragmentShader:`varying vec2 vUv;uniform float progress;
    void main(){
      vec2 p=abs(vUv-.5);
      float chamfer=max(max(p.x,p.y),.57*(p.x+p.y));
      float ink=1.-smoothstep(.003,.013,abs(chamfer-.443));
      float violet=1.-smoothstep(.003,.011,abs(chamfer-.474));
      float screen=1.-smoothstep(.11,.25,length(fract(vUv*vec2(41.,57.))-.5));
      float halo=screen*(1.-smoothstep(.38,.69,length(p)))*.40;
      gl_FragColor=vec4(mix(vec3(1.,.9,.23),vec3(.56,.36,1.),violet),
        (ink+violet*.82+halo)*(1.-progress));
    }`}));return s.position.z=-.1,(r,a,o,l)=>{let c=da((r-.05)/.5);s.visible=c>0&&c<1,s.scale.setScalar(l?.87+.08*Math.sqrt(c):.96+.61*Math.sqrt(c)),s.material.uniforms.progress.value=c;let f=da((r-.035)/.65);i.visible=f>0&&f<1,i.material.opacity=Math.sin(f*Math.PI)**.65;for(let h=0;i.visible&&h<n;h++){let u=h*2.39996,d=h*37%101/101,p=.64+Math.sqrt(f)*(.43+d*.72),g=l?.39+.37*Math.sqrt(f)*(.65+.35*d):p;zn.position.set(Math.cos(u)*g,Math.sin(u)*g*1.3,.1+d*.52*f);let v=.028+d*.042;zn.scale.set(v,v*(h%3===0?2.8:1.2),v),zn.rotation.set(u,u+f*4,u+f*3),zn.updateMatrix(),i.setMatrixAt(h,zn.matrix)}i.instanceMatrix.needsUpdate=i.visible}}function cE(t,e){let n=l1(t,e,{smoke:!1}),i=24,s=t(new Qs(.055),new Gt({transparent:!0,depthWrite:!1}),i);for(let r=0;r<i;r++)s.setColorAt(r,new ht((r%2?x1:S_)[r%5]));return(r,a,o,l)=>{let c=.28*da(r/.92);n.draw(c,Cp(c,e),o,l),s.material.opacity=da(r/.19)*da((.92-r)/.14);for(let f=0;f<i;f++){let h=f/i,u=h*Math.PI*6+r*8,d=(.62+h*.65)*(1-.46*r);zn.position.set(d*Math.cos(u)*(l?.55:1),oo+h*(1.7+r),d*Math.sin(u)),zn.rotation.set(u,h,u),zn.scale.setScalar(.6+h),zn.updateMatrix(),s.setMatrixAt(f,zn.matrix)}s.instanceMatrix.needsUpdate=!0}}var fE=`varying vec2 vUv;uniform float burst;
void main(){
  vec2 p=vUv-.5; float r=length(p),a=atan(p.y,p.x);
  float wave=exp(-abs(r-mix(.04,.48,burst))*73.);
  float fresnel=pow(abs(cos(a*2.+burst*3.)),4.);
  float cross=pow(abs(cos(2.*(a-.12))),26.)*exp(-r*6.);
  float pin=exp(-r*26.);
  vec3 ink=.64+.36*cos(vec3(0.,2.1,4.2)+a*1.55+r*14.+burst*3.);
  float aOut=(wave*(.48+.52*fresnel)+.84*cross+.5*pin)*sin(3.14159*burst);
  gl_FragColor=vec4(mix(ink,vec3(1.,.98,1.),clamp(cross+pin,0.,1.))*1.32,aOut);
}`;function Lp(t,e,n,{smoke:i=!0}={}){if(t==="double"){let m=new Ft,_=Lp("ascend",e,n,{smoke:!1}),M=Lp("foil",!1,n);return m.add(_.root,M.root),{root:m,draw(x,E,w,b){_.draw(x,E,w,b),M.draw(x+.15,E,w,b)},dispose(){_.dispose(),M.dispose(),m.removeFromParent()}}}let s=new Ft,r=[];function a(m,_,M){let x=M?new Ls(m,_,M):new Ut(m,_);return x.frustumCulled=!1,s.add(x),r.push(()=>{M&&x.dispose(),m.dispose(),_.dispose()}),x}let o=m=>({root:s,draw:m,dispose(){s.removeFromParent();for(let _ of r)_();s.clear()}});if(t==="new")return o(lE(a,n));if(t==="cutin")return o(cE(a,e));let l=t==="foil",c=l?32:e?30:26,f=l?x1:S_,h=a(l?new Qs(1):new nc(1,2,3),new Ri({metalness:l?.78:.24,roughness:.21,emissive:l?4469317:6837777,transparent:!0,depthWrite:!1}),c);for(let m=0;m<c;m++)h.setColorAt(m,new ht(f[m%f.length]).multiplyScalar(1.45));let u=l?[]:[16767570,9395455].map(m=>a(new dc(.959,1,4),new Gt({color:m,transparent:!0,depthWrite:!1,side:on}))),d,p,g;if(l){g=a(new Wt(3.42,3.42),new Bt({vertexShader:b_,fragmentShader:fE,uniforms:{burst:{value:0}},transparent:!0,depthWrite:!1})),g.position.z=.28;let m=new Oo([new W(-.5,-.46,0),new W(-.22,-.08,.14),new W(.24,.14,.03),new W(.59,.53,-.04)]);p=a(new mc(m,14,.014,3,!1),new Gt({transparent:!0,depthWrite:!1}),6);for(let _=0;_<6;_++)p.setColorAt(_,new ht(x1[_%5]).multiplyScalar(1.8))}else d=l1(a,e,{smoke:i});function v(m,_,M,x){let E=da(l?(m-.22)/1.34:(m-.31)/.64);h.visible=E>0&&E<1,h.material.opacity=Math.min(1,E*12,(1-E)*5);for(let w=0;h.visible&&w<c;w++){let b=w*2.39996,T=w*37%101/101,y=w%2?1:-1;if(l){let P=y*(.24+T*.84)*E;zn.position.set(Math.cos(b)*(.34+E*(.34+T*.28))+P,Math.sin(b)*(.49+E*(.4+T*.3))+P,.16+E*(.21+.43*T))}else{let P=(T+E*(1.46+.57*T))%1,k=(x?.54:1)*(.74+.38*T+.13*P);zn.position.set(y*k+.045*Math.sin(b+E*10),oo+P*M*_.head,-.16+.2*Math.cos(b))}x&&l&&(zn.position.x*=.36,zn.position.y*=.6);let S=(.035+T*.054)*(x?.72:1);zn.scale.set(S*(l?1:.52),S*(l?1.7:2.3+3.2*T),S*.58),zn.rotation.set(l?b+E*4:0,b+E*6,l?b+E*2:0),zn.updateMatrix(),h.setMatrixAt(w,zn.matrix)}if(h.instanceMatrix.needsUpdate=h.visible,l){let w=da((m-.48)/.52);g.visible=w>0&&w<1,g.scale.setScalar(x?.45:1),g.material.uniforms.burst.value=w,p.visible=h.visible,p.scale.set(x?.42:1,x?.65:1,1),p.material.opacity=.82*Math.sin(E*Math.PI);for(let b=0;b<6;b++){let T=b*1.047;zn.position.set(Math.cos(T)*(.6+E*.56),Math.sin(T)*(.86+E*.63),.22),zn.rotation.set(0,T*.5,-.27+T*.16),zn.scale.setScalar(.18+.83*E),zn.updateMatrix(),p.setMatrixAt(b,zn.matrix)}p.instanceMatrix.needsUpdate=!0}else u.forEach((w,b)=>{let T=da((m-.285-b*.035)/.43);w.visible=T>0&&T<1,w.position.z=.21-b*.04,w.scale.set((1.54+b*.22)*Math.sqrt(T)+.06,(1.83+b*.25)*Math.sqrt(T)+.08,1),x&&w.scale.multiplyScalar(.42),w.material.opacity=(1-T)*.94}),d.draw(m,_,M,x)}return o(v)}var w_=t=>Math.min(1,Math.max(0,t)),hE=t=>1-(1-w_(t))**3,T_=["#fff6ab","#ffcd43","#b56d17","#fffbea"],A_=["#fff1ff","#c3bcff","#9957ec","#ff83cc"];function pa(t,e,n){t.beginPath(),t.moveTo(n[0],n[1]);for(let i=2;i<n.length;i+=2)t.lineTo(n[i],n[i+1]);t.closePath(),t.fillStyle=e,t.fill()}function uE(t,e){let n=t.createLinearGradient(0,-.72,.56,.69);n.addColorStop(0,e[3]),n.addColorStop(.26,e[1]),n.addColorStop(.5,e[2]),n.addColorStop(.83,e[0]),n.addColorStop(1,e[2]),pa(t,n,[0,-1,.83,-.12,0,1]);let i=t.createLinearGradient(0,-1,.83,-.12);i.addColorStop(0,e[2]),i.addColorStop(.54,e[0]),i.addColorStop(1,e[1]),pa(t,i,[0,-1,.83,-.12,.24,.05]),pa(t,e[3],[0,-1,.24,.05,0,-.12]),pa(t,e[0],[0,-.12,.24,.05,0,1]),pa(t,e[1],[.24,.05,.83,-.12,.44,.23]),pa(t,e[3],[.24,.05,.83,-.12,.31,.065]),pa(t,e[2],[0,1,.24,.05,.13,.53])}function dE(t,e,n,i,s){t.save(),t.globalAlpha=i;for(let r=0;r<s;r++){t.save(),t.rotate(r*2.39996);let a=e*(.32+n*(.78+r%5*.14)),o=e*(.12+r%4*.1),l=e*(r%3===0?.024:.008);pa(t,(r%2?T_:A_)[r%4],[a,0,a+o,-l,a+o*1.24,0]),t.restore()}t.restore()}function E_(t,e){let n=e.compact||e.multiCard,i=document.createElement("div");i.className="double-reveal"+(n?" batch":""),i.setAttribute("aria-hidden","true");let s=document.createElement("canvas");i.append(s),t.append(i);let r=s.width=n?320:720,a=s.height=n?448:r,o=s.getContext("2d");function l(c,f){let h=w_((c-.32)/1.03),u=f?Math.min(f.x,t.clientWidth-f.x,r/a*f.y,r/a*(t.clientHeight-f.y)):0,d=f?Math.min(e.multiCard?f.statAnchor.width:f.width*(n?1.55:2.75),2*(u-3)):0;if(i.hidden=d<=0||h===0||h===1,i.hidden)return;i.style.left=f.x+"px",i.style.top=f.y+"px",i.style.width=d+"px",i.style.opacity=String(Math.sin(h*Math.PI)),o.clearRect(0,0,r,a),o.save(),o.translate(r*.5,a*.5);let p=Math.min(r,a)*.225,g=hE(Math.min(1,h*2.2));dE(o,p,g,1-h,n?16:36);for(let v of[-1,1]){o.save(),o.scale(v,1),o.translate(p*(.32+.38*g),p*.05);for(let m=0;m<4;m++)o.save(),o.rotate(.34+g*.44+m*.26),o.translate(p*(.08+m*.085)*g,-p*(.04+m*.085)*g),o.scale(p*(.29-m*.049),p*(.87-m*.16)),uE(o,v<0?T_:A_),o.restore();o.restore()}o.restore()}return{paint:l,remove:()=>i.remove()}}var C_=t=>Math.max(0,Math.min(1,t)),Yi=(t,e,n)=>C_((t-e)/(n-e)),ur=new Path2D;ur.moveTo(0,134);ur.arcTo(-94,134,-94,127,7);ur.arcTo(-94,-134,-87,-134,7);ur.arcTo(94,-134,94,-127,7);ur.arcTo(94,134,87,134,7);ur.closePath();var Dp=2*456-56+2*Math.PI*7,Cl=new Path2D("M0 -1 L.16 -.19 L1 0 L.16 .19 L0 1 L-.16 .19 L-1 0 L-.16 -.19 Z"),pE=new Path2D("M-91 -97 Q-90 -121 -69 -127 L-53 -130 M-86 -130 Q-76 -127 -81 -118 Q-90 -114 -90 -104 M-88 -125 L-82 -128 L-84 -121 L-90 -119 Z M-78 -123 Q-69 -124 -63 -128"),mE=new Path2D("M-41 -132 Q-21 -133 -10 -127 L0 -134 L10 -127 Q21 -133 41 -132 M-22 -128 L-10 -125 L0 -119 L10 -125 L22 -128 M0 -132 L5 -127 L0 -122 L-5 -127 Z"),R_=.04,M1=R_+.26/(1.25*1.25),ho=.3,_1=.06,P_=M1+ho+_1,I_=.045,b1=[-52,-26,0,26,52],kp=P_+I_*(b1.length-1)+.06,L_=kp+.14,y1=new Path2D("M0 -6 L5 0 L0 6 L-5 0 Z");function D_(t){let e=(t-P_)/I_,n=Yi(t,kp,L_);return{charge:e,lit:Math.min(b1.length,Math.max(0,1+Math.floor(e))),burst:n,flash:Math.sin(Math.PI*n),released:t>=kp}}var fo;function gE(){if(fo)return fo;fo=document.createElement("canvas"),fo.width=448,fo.height=616;let t=fo.getContext("2d");t.setTransform(2,0,0,2,224,308);let e=t.createLinearGradient(-80,-134,67,134);e.addColorStop(0,"#ffcc5921"),e.addColorStop(.47,"#ffdc8010"),e.addColorStop(1,"#ffc3441c"),t.fillStyle=e,t.fill(ur),t.strokeStyle="#ffb93491",t.shadowColor="#ffae25",t.shadowBlur=17,t.lineWidth=3.4,t.stroke(ur);let n=t.createLinearGradient(-94,-134,94,134);n.addColorStop(0,"#fffad8"),n.addColorStop(.32,"#ffe491bb"),n.addColorStop(.62,"#fffbe6"),n.addColorStop(1,"#ffe996"),t.strokeStyle=n,t.shadowColor="#ffdf76",t.shadowBlur=6,t.lineWidth=1.45,t.stroke(ur),t.lineCap="round",t.lineJoin="round";for(let i of[-1,1]){t.save(),t.scale(1,i),t.strokeStyle="#ffe596df",t.lineWidth=1.1,t.stroke(mE);for(let s of[-1,1])t.save(),t.scale(s,1),t.strokeStyle="#fff2b3",t.lineWidth=1.45,t.stroke(pE),t.translate(-83,-123),t.scale(3,5.5),t.fillStyle="#fffbe7",t.fill(Cl),t.restore();t.restore()}return fo}function k_(t){let e=document.createElement("canvas");e.className="break-drop-frame",e.setAttribute("aria-hidden","true"),e.width=448,e.height=960;let n=e.getContext("2d");n.scale(2,2);function i(c,f){n.strokeStyle=c,n.lineWidth=f,n.stroke(ur)}function s(c,f,h){let u=h*(1-Yi(f,0,.09)),d=18+108*c*c;n.save();for(let p of[.48,.22])n.save(),n.translate(0,-p*d),n.globalAlpha=u*(p>.3?.2:.4),i(p>.3?"#dbb5ff":"#ffe09a",p>.3?1.3:2.3),n.restore();n.globalAlpha=u;for(let p of[-119,123]){let g=n.createLinearGradient(0,p-d,0,p);g.addColorStop(0,"#edb5ff00"),g.addColorStop(.3,"#ffbf6530"),g.addColorStop(.78,"#ffc75bcb"),g.addColorStop(1,"#fff9cb"),n.fillStyle=g;for(let v of[-1,1])n.save(),n.scale(v,1),n.beginPath(),n.moveTo(90,p),n.quadraticCurveTo(96,p-d*.62,91,p-d),n.quadraticCurveTo(91,p-d*.43,85,p),n.fill(),n.fillRect(82,p-d*.71,1.4,d*.71),n.fillRect(96,p-d*.91,1,d*.91),n.restore()}n.restore()}function r(c,f){if(c>ho+_1)return;let u=Dp*Yi(c,0,ho),d=1-Yi(c,ho,ho+_1);n.save(),n.lineCap="round",n.globalAlpha=f*(1-Yi(c,0,.065))*.6,i("#fff4b8",3.8),n.globalAlpha=f*d;for(let[v,m,_]of[[154,7,"#ffb73966"],[92,4.4,"#ffcf66"],[37,2.8,"#fff6bc"],[12,2,"#ffffff"]]){let M=Math.min(u,v*d);M<=0||(n.setLineDash([M,Dp-M]),n.lineDashOffset=M-u,i(_,m))}let p=Math.PI*7/2,g=87+p/2;for(let[v,m,_]of[[-91,131,254],[-91,-131,174],[91,-131,254],[91,131,174]]){let M=Math.sin(Math.PI*Yi(c,ho*g/Dp,ho*g/Dp+.07));M>.001&&(n.save(),n.translate(v,m),n.scale(9*M,14*M),n.fillStyle="#fffbe5",n.fill(Cl),n.restore()),g+=_+p}n.restore()}function a(c){let f=Yi(c,0,.31),h=Math.sin(Math.PI*f)**.65;if(h<=.001)return;let u=127-263*(1-(1-f)**1.7),d=134-203*f**2,p=(u+d)*.5,g=n.createLinearGradient(0,u,0,d);g.addColorStop(0,"#ffffff"),g.addColorStop(.16,"#fff3a3"),g.addColorStop(.42,"#ffd451"),g.addColorStop(.76,"#e9842bc9"),g.addColorStop(1,"#bb642300");for(let v of[-1,1])n.save(),n.scale(v,1),n.globalAlpha=h,n.fillStyle=g,n.beginPath(),n.moveTo(89,d),n.bezierCurveTo(57,p+31,86,p+4,82,u),n.bezierCurveTo(100,p-2,76,p+17,91,d),n.fill(),n.strokeStyle="#fff4ba",n.lineWidth=1.7,n.beginPath(),n.moveTo(91,d),n.bezierCurveTo(64,p+24,93,p,82,u),n.stroke(),n.translate(82,u),n.scale(7+7*h,21*h),n.fillStyle="#fffbda",n.fill(Cl),n.restore()}function o(c){b1.forEach((f,h)=>{n.save(),n.translate(f,134);let u=h<c.lit,d=Math.sin(Math.PI*C_(c.charge-h));n.strokeStyle=u?"#fff2af":"#ce9bff",n.fillStyle=u?"#ffc04d":"#553579",n.lineWidth=1.35,n.fill(y1),n.stroke(y1),n.beginPath(),n.moveTo(0,-4.7),n.lineTo(3.9,0),n.lineTo(0,3.8),n.fillStyle=u?"#fffadc":"#ad82cf",n.fill(),c.flash>.001&&(n.save(),n.globalAlpha*=c.flash,n.scale(1+2.6*c.burst,1+1.65*c.burst),n.lineWidth=1.2,n.strokeStyle="#cf8cff",n.shadowColor="#a944ff",n.shadowBlur=6,n.stroke(y1),n.restore());let p=Math.max(d,c.flash);p>.001&&(n.scale(3+11*p,4+12*p),n.fillStyle="#fff8c9",n.shadowColor="#ffbe31",n.shadowBlur=7*p,n.fill(Cl)),n.restore()})}function l(c,f=0,h){let u=Yi(c,R_,M1),d=c-M1,p=Yi(d,0,.22),g=h?1-Yi(c,kp+.055,L_):1-Yi(d,.22,.46);if(e.hidden=c<=0||g<=0,e.hidden)return;n.clearRect(0,0,224,480),n.save();let v=-145*(1-u**2.6);n.translate(112,322+v-4*Math.sin(Math.PI*p)),n.rotate(f);let m=Yi(c,0,.075)*g;if(u>0&&d<.09&&s(u,d,m),n.globalAlpha=m,n.drawImage(gE(),-112,-154,224,308),h&&o(h),d>=0){a(d),r(d,g);for(let _ of[-1,1]){let M=t?15:10;for(let E=0;E<M;E++){let w=(E*37+11)%97/97,b=Yi(d,w*.045,.21+w*.22);b===0||b===1||(n.save(),n.globalAlpha=g*Math.sin(Math.PI*b)**.55,n.translate(_*(88-(9+w*22)*Math.sin(b*Math.PI)),121-(35+w*115)*b*(2-b)+18*b*b),n.rotate(_*(w*3+b*5)),n.scale(2+2.4*w,4+6*w),n.fillStyle=E%4===0?"#c293ff":E%2?"#fff6c1":"#ffb330",n.fill(Cl),n.restore())}let x=Math.sin(Math.PI*Yi(d,0,.17));n.save(),n.globalAlpha=x,n.translate(_*81,126),n.scale(17*x,34*x),n.fillStyle="#fffbe3",n.fill(Cl),n.restore()}}n.restore()}return{canvas:e,paint:l}}var ui=t=>Math.min(1,Math.max(0,t)),Kt=(t,e)=>{let n=document.createElement("div");return n.className=t,e&&(n.textContent=e),n};function F_(t,e,n,i){let s=Kt("stat-counter"),r=Kt("stat-caption",e);i>n&&r.append(Kt("stat-gain","+"+(i-n)));let a=Kt("stat-wheels"),o=String(i).length,l=Array.from({length:o},(c,f)=>{let h=Kt("stat-digit"),u=Kt("stat-strip");return h.append(u),a.append(h),{place:10**(o-1-f),strip:u,current:null}});return s.append(r,a),t.append(s),c=>{for(let f of l){let{current:h,next:u,offset:d}=fd(c,f.place);f.current!==h&&(f.strip.textContent=(h||"\xA0")+`
`+u,f.current=h),f.strip.style.transform="translateY("+-d+"em)"}}}function xE(t,e){let n=t.isMaxBreakNow,i=Kt("double-cutin"),s=["upper","lower"].map(a=>{let o=Kt("double-cutin-half "+a),l=Kt("double-cutin-panel"),c=Kt("double-cutin-portrait"),f=document.createElement("img"),h="./assets/series-"+t.seriesId+".webp";f.alt="",f.src=e?.(t)||h,f.addEventListener("error",()=>{f.src=h},{once:!0}),c.append(f);let u=Kt("double-cutin-copy");return u.append(Kt("double-cutin-tag",n?"JACKPOT // MAX BREAK \xD7 KIRA":"JACKPOT // DOUBLE TRIGGER"),Kt("double-cutin-title","LIMIT BREAK \xD7 KIRA FOIL"),Kt("double-cutin-subtitle",n?"\u6EE1\u7834\u8FBE\u6210 \xD7 \u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834 \xD7 \u9540\u5F69\u95EA\u5361"),Kt("double-cutin-card",t.name),Kt("double-cutin-level","\u25C6 "+t.prevBreakLevel+" \u2192 "+t.newBreakLevel+" \u25C6")),l.append(c,u),o.append(l),i.append(o),o});function r(a,o){let c=1-(1-ui(a/.19))**3,f=ui((a-o+.3)/.3),h=1+.045*ui(a/o);i.style.opacity=String(1-f**2),i.style.setProperty("--entry-x",-120*(1-c)+"%"),i.style.setProperty("--push",String(h)),s.forEach((u,d)=>{let p=d===0?-1:1;u.style.transform="translate("+p*105*f+"%, "+p*35*f+"%)"})}return{root:i,paint:r}}function U_(t,e){let n=new Map;function i(){let o;for(let l of n.values())l.spot?.opacity>(o?.opacity??0)&&(o=l.spot);t.classList.toggle("is-lit",!!o),o&&(t.style.setProperty("--spot-x",o.box.x+"px"),t.style.setProperty("--spot-y",o.box.y+"px"),t.style.setProperty("--spot-size",o.box.width*.82+"px"),t.style.setProperty("--spot-opacity",String(o.opacity)),t.style.setProperty("--spot-ink",o.foil?"#57478c":"#675131"))}function s(o){let l=n.get(o);l?.root?.remove(),l?.statAnchor?.remove(),l?.doubleEffect?.remove(),n.delete(o),i()}function r(o,l){let c=o.card,f=l==="double";if(s(o.index),l==="cutin"){let U=xE(c,e);o.multiCard&&U.root.classList.add("slot-cutin"),U.root.dataset.slot=o.index,t.append(U.root),n.set(o.index,U);return}if(l==="new"){let U=Kt("new-reveal"+(o.multiCard||o.compact?" batch":""));U.dataset.slot=o.index,U.hidden=!0;let Y=Kt("new-seal"),ce=Kt("new-impact"),G=Kt("new-register");for(let Me=0;Me<16;Me++){let ae=Kt("new-ray");ae.style.setProperty("--angle",Me*22.5+9+"deg"),ce.append(ae)}for(let Me=0;Me<4;Me++)G.append(Kt("new-corner"));let de=Kt("new-caption","// \u9996\u6B21\u6536\u5F55");de.append(Kt("new-rank",c.rarity)),Y.append(Kt("new-word","NEW!"),de),U.append(ce,G,Y),t.append(U),n.set(o.index,{root:U,seal:Y,rays:ce,frame:G});return}let h=l==="foil"||f,u=l==="ascend"||f,d=f?E_(t,o):null,p=l+(o.compact||o.multiCard?" batch":""),g=Kt("reveal-card-fx "+p),v=Kt("reveal-stat-anchor "+p);g.dataset.slot=v.dataset.slot=o.index,g.hidden=!0;let m=Kt("reveal-slug"),_=Kt("reveal-title",f?"LIMIT BREAK \xD7 KIRA":h?c.didFoilUpgrade?"\u2726 FOIL UPGRADE":"\u2726 KIRA FOIL":"LIMIT BREAK"),M=Kt("reveal-subtitle",f?c.isMaxBreakNow?"\u6EE1\u7834\u8FBE\u6210 \xD7 \u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834 \xD7 \u9540\u5F69\u95EA\u5361":h?c.didFoilUpgrade?"\u95EA\u5361\u5347\u683C":"\u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834");m.append(_,M);let x=Kt("reveal-stat-jump"),E=Kt("reveal-register"),w=[],b=Kt("max-break-seal","\u2605 MAX LIMIT BREAK \u2605");b.hidden=!0,x.append(Kt("jump-mult",f?"\u7A81\u7834 "+c.prevBreakLevel+"\u2192"+c.newBreakLevel+" \xB7 \u95EA\u5361 \xD71.1":h?"\xD71.1":"\u5F53\u524D\u500D\u7387 \xD7"+(1+.05*c.newBreakLevel).toFixed(2)));let{fromAtk:T,fromHp:y,toAtk:S,toHp:P}=u1(c,l),k={};if(S>T||P>y){x.classList.add("has-gains");let U=Kt("stat-pair");k.atk=F_(U,"ATK",T,S),k.hp=F_(U,"HP",y,P),x.append(U)}let F=u?k_(c.isMaxBreakNow):null;if(u){E.append(Kt("break-counter",c.prevBreakLevel+" \u2192 "+c.newBreakLevel));for(let U=1;U<=5;U++){let Y=Kt("break-gem");E.append(Y),w.push(Y)}m.append(b,E),g.append(F.canvas,Kt("ascend-trails"))}g.append(m),t.append(g),v.append(x),t.append(v);let I=t.getBoundingClientRect();n.set(o.index,{layerWidth:I.width,root:g,heading:m,stats:x,statAnchor:v,crown:b,chain:w,counters:k,doubleEffect:d,dropFrame:F})}function a(o,l,c){let f=n.get(o.index);if(!f)return;let{phase:h,t:u,length:d}=l,p=h==="double",g=h==="foil"||p,v=h==="ascend"||p;if(h==="cutin"){if(o.multiCard){if(f.root.hidden=!c,!c)return;f.root.style.left=c.x+"px",f.root.style.top=c.y+"px",f.root.style.width=Math.min(c.width,c.statAnchor.width)+"px"}f.paint(u,d);return}if(!f.root||!c)return;f.root.hidden=u>=d,f.doubleEffect?.paint(u,c);let{root:m,seal:_,rays:M,heading:x,stats:E,crown:w,chain:b,counters:T,statAnchor:y}=f,S=c.width,P=S*1.4;m.style.left=c.x+"px",m.style.top=c.y+"px",m.style.width=S+"px";let k=ui((d-u)/(g?.24:.17)),F=h==="new"&&["SR","SSR","UR"].includes(o.card.rarity);if(o.multiCard||(f.spot=!p&&(g||v)||F?{box:c,foil:g,opacity:ui(u/.14)*k*(F?.49:o.compact?.72:.93)}:null,i()),_){let G=ui(u/.16),de=ui((u-.16)/.16),Me=ui((u-.54)/.28)**2,ae=1+.58*(1-G)**2+.09*Math.sin(de*Math.PI)-.76*Me;_.style.left=50+(100*.11-50)*Me+"%",_.style.top=56+(100*-.005-56)*Me+"%",_.style.transform="translate(-50%,-50%) rotate("+(-16+9*G+-10*Me)+"deg) scale("+ae+")",_.style.setProperty("--register-offset",(1-G)*.09+.018*Math.sin(de*Math.PI)+"em"),_.style.setProperty("--new-glint",150-200*ui((u-.16)/.38)+"%"),f.frame.style.transform="rotate("+(-7+7*G)+"deg) scale("+(1.19-.19*G+.035*Math.sin(de*Math.PI))+")",m.style.opacity=String(ui(u/.035)*k);let Ve=ui((u-.1)/.53);M.style.transform="scale("+(.54+.75*(1-(1-Ve)**3))+")",M.style.opacity=String(ui(u/.1)*(1-Ve*Ve));return}m.style.setProperty("--head-inset",Math.max(10,115+P/2-c.y)+"px");let I=v&&o.card.isMaxBreakNow?D_(u):null;m.style.opacity=String(I?ui((d-u)/.085):k);let U=ui((u-(p?.15:g?.49:.2))/.105);if(x.style.opacity=String(U),x.style.transform="translateX(-50%) skewX(-10deg) rotate(-3deg) translateX("+(1-U)*-22+"px)",v){if(f.dropFrame.paint(u,c.roll,I),!p&&!o.multiCard&&!o.compact&&S>185&&f.layerWidth>560){let de=c.x+S*.72+100<f.layerWidth?1:-1,Me=Math.max(110,Math.min(f.layerWidth-110,c.x+de*S*.67));x.style.left=S/2+Me-c.x+"px"}m.style.setProperty("--rise",-P*.48*l.pillar.head+"px"),m.style.setProperty("--rise-alpha",String(Math.sin(Math.PI*ui((u-.3)/.65)))),b.forEach((de,Me)=>{let ae=!I&&Me===o.card.newBreakLevel-1&&l.level<o.card.newBreakLevel,Ve=I?Math.max(I.flash,Math.sin(Math.PI*ui(I.charge-Me))):Me===l.level-1?Math.sin(Math.PI*ui((u-.49)/.19)):0;de.classList.toggle("lit",Me<(I?I.lit:l.level)),de.classList.toggle("pending",ae),de.style.setProperty("--pending",String(.42+.58*Math.abs(Math.sin(u*17)))),de.style.setProperty("--burst",String(Ve))});let G=!!I?.released;w.hidden=!G,m.classList.toggle("maxed",G),G&&w.style.setProperty("--slam",String(1+.16*I.flash))}let Y=c.statAnchor;y.style.left=Y.x+"px",y.style.width=Y.width+"px",y.style.setProperty("--slot-bottom",Y.bottom+"px"),l.statRoll&&T.atk&&(T.atk(l.statRoll.atk),T.hp(l.statRoll.hp),E.classList.toggle("landed",l.statRoll.progress===1));let ce=ui((u-(g&&!p?.37:.13))/.13);y.style.opacity=String(ce*l.statOpacity)}return{mount:r,paint:a,clear:s}}var S1=class extends gl{setSize(e,n){super.setSize(Math.max(1,Math.round(e/2)),Math.max(1,Math.round(n/2)))}};function yE(t,e,n,i,s){let r=new Jo({canvas:t,context:n,alpha:!0,antialias:!0,powerPreference:"high-performance"});r.setClearColor(0,0),r.toneMapping=ks;let a=r.capabilities.getMaxAnisotropy();e.touchStage=s,e.anisotropy=Math.min(s.matches?4:16,a);let o=qy(e,e.anisotropy);e.cardBacks=o,r.shadowMap.enabled=!i,r.shadowMap.type=Ih;let l=new wr,c=new ti(26,1,.1,60);c.position.set(0,0,14),c.lookAt(0,0,0);let f=Td(r);l.environment=f.texture,l.environmentIntensity=1.05;let h=new Ar(16054527,2.12);h.position.set(...Ug),h.castShadow=!i;let u=s.matches?1024:2048;h.shadow.mapSize.set(u,u),Object.assign(h.shadow.camera,{left:-6,right:6,top:5,bottom:-5}),h.shadow.bias=-7e-4,h.shadow.normalBias=.008,l.add(h);let d=new Ar(14478591,1);d.position.set(4,-1,4),l.add(d);let p=new Ar(16777215,1.4);p.position.set(2.5,4,-3),l.add(p);let g=new Mc(15528954,5069156,.77);l.add(g);let v=new Ft,m=new Ft,_=new Ft;l.add(v);let M=null;v.add(m,_);let x=EM(_),E=M_(v),w,b,T,y,P=!i&&!s.matches&&r.extensions.has("EXT_color_buffer_float")?[...n.getInternalformatParameter(n.RENDERBUFFER,n.RGBA16F,n.SAMPLES)].filter(Z=>Z>=2&&Z<=8):[];if(P.length){let Z=new Zn(1,1,{type:Oi});w=new Pd(r,Z),y=new Id(l,c),w.addPass(y),b=new S1(new Fe(1,1),.21,.2,1.03),Object.assign(b.blendMaterial,{blending:Lh,blendSrc:Ho,blendDst:Ho,blendEquation:Ps,blendSrcAlpha:Dh,blendDstAlpha:Ho,blendEquationAlpha:Ps}),w.addPass(b),T=new Ld,T.uniforms.packOutput={value:!1},T.material.fragmentShader=T.material.fragmentShader.replace("uniform sampler2D tDiffuse;",`uniform sampler2D tDiffuse;
uniform bool packOutput;`).replace("gl_FragColor = sRGBTransferOETF( gl_FragColor );",`
        float coverage = packOutput ? gl_FragColor.a : 1.0;
        gl_FragColor.rgb = coverage * sRGBTransferOETF(vec4(gl_FragColor.rgb / max(coverage, 1e-5), 1.0)).rgb;
      `),T.needsSwap=!1,w.addPass(T)}let k=1,F=1,I=1,U=!0,Y=null,ce=1,G="",de=0,Me=0,ae=5,Ve=4,Ue=0,ne=0,Se=0,ke=0,Ee=0,He=0,it=null,$=null,Pe=null,K=null,ge=null,R=[],z=null,X=null,ie=0,fe=0,Te=-1,ye=9,D=null,C=null,ee=null,ve=null,we=null,ue=null,je=0,me=[],Je=null,dt=null,Le=0,We=0,at=!1,st=[],tt=0,vt=new Fe,Et=new bc,wt=new Fe,j=Gn(),ze=Gn(),_e=Pp(),Re=u_(r,l,c,e,()=>w&&U?w.readBuffer:null),rt=Gn(),Ke=!1,mt=null,jt=0,pn=0,Xt=0,Qn=0;function mn(Z){Z&&(Z.removeFromParent(),Ui(Z))}function dr(){Xs(),D&&mn(D.outgoing);let Z=new Ft;Z.add(...m.children),we={mode:G,root:Z,book:it,picks:st,key:ve}}function Xs(){mn(we?.root),we=null}function Un(Z,Q){if(we?.mode!==Z||Z==="carousel"&&we.key!==Q)return null;let xe=we;return we=null,De(Z),m.add(...xe.root.children),it=xe.book,st=xe.picks,xe}let di=new Map,se=new Set;function be(){for(let Z of di.values())Z.dispose();di.clear()}function De(Z,Q=!1){mn(M),M=null,Re.clear(),Q||(E.stop(),t.classList.remove("inspection-strike")),(G==="binder"&&Z!=="binder"&&Z!=="carousel"||G==="carousel"&&Z==="inspect")&&dr(),(Z==="binder"||Z==="carousel"||Z!=="inspect"&&we?.mode==="carousel")&&Xs(),Pe?.root.removeFromParent(),be(),se.clear(),Ui(m),ge=null,x.reset(),t.style.cursor="";let Ae=Z==="pack"||Z==="shop",Ne=Z==="binder";h.color.set(Ne?16775406:16054527),h.intensity=Ne?2.25:Ae?1.26:2.12,d.intensity=Ne?.38:1,p.intensity=Ne?.32:1.4,g.intensity=Ne?.64:.77,l.environmentIntensity=Ne?.78:Ae?.82:1.05,c.position.set(0,0,14),c.zoom=1,c.lookAt(0,0,0),G=Z,T&&(T.uniforms.packOutput.value=Z==="pack"),Me=0,tt=0,it=$=Pe=K=z=X=D=C=null,R=[],st=[],rt.set(0,0,0),Le=We=0,Te=-1,ie=fe=Se=ke=0,Z!=="inspect"&&(Je=null)}function le(Z,Q){ae=Z,Ve=Q,Ce()}function Ce(){c.aspect=k/F;let Z=Qe()*(F/I);if(c.fov=2*Math.atan(Z/28)*180/Math.PI,Y){let{left:Q,top:xe,width:oe,height:O}=Y;c.setViewOffset(k,I,-Q,-xe,oe,O)}else c.clearViewOffset()}function Qe(){return Math.max(Ve,ae*I/k)}function Ze(Z,Q,xe,oe=0,O=null,Ae=!0){if(k=Z,I=Q,F=Q+2*oe,Y=O,U=Ae,ce=xe,r.setDrawingBufferSize(O?.width??k,O?.height??F,ce),w&&Ae){r.getDrawingBufferSize(wt);let{x:Ne,y:Be}=wt,Dt=Ne*Be<=175e4?8:4,lt=Math.max(Math.min(...P),...P.filter(zt=>zt<=Dt)),Pt=w.readBuffer;Pt.samples!==lt&&(Pt.dispose(),Pt.samples=lt),w.setSize(Ne,Be)}G==="reveal"?N():G==="arena"&&mt&&mt.portrait!==Oe()?Ie():Ce()}function xt(Z,Q,xe){let oe=Z.children.map(Ne=>Ne.userData.card),O=Al(oe,xe?0:Math.floor(oe.length/2)),Ae=Z.children.map((Ne,Be)=>({model:Ne,position:Ne.position.clone(),roll:Ne.rotation.z,track:O[Be]}));return{outgoing:Z,departing:Ae,compact:xe,elapsed:0,tracks:Al(Q,xe?0:Math.floor(Q.length/2))}}function nt(Z,Q=0,xe){let oe=G==="binder",O=oe?Math.sign(Q-je):0,Ae=oe?ve:Un("binder",xe)?.key;if(!it)De("binder"),it=TM(e,Z.slice(0,5)),m.add(it.root);else if(O||Ae!==xe){D&&mn(D.outgoing);let Be=!O&&Ae?.width===xe.width?xe.slots.map(lt=>Ae.slots.indexOf(lt)):[],Dt=it.refill(Z.slice(0,5),Be,Re.take(JSON.stringify(xe)));O?D=xt(Dt,Z,!1):(mn(Dt),D=null)}ve=xe,je=Q,Te=-1,st=[...it.cards];let Ne=uf(it.cards.length);le(Ne.width,Ne.height)}function et(Z,Q,xe=0,oe){if(!Un("carousel",oe)){if(xe&&G==="carousel"){D&&mn(D.outgoing);let O=new Ft;m.add(O),O.add(...st),D=xt(O,Z,!0)}else De("carousel");st=Z.map((O,Ae)=>{let Ne=s.matches,Be=Za(e,O,{printWidth:e.tableWidth,fullBack:!1,flatFront:Ne,deferFront:Ne,compactEffects:Ne?"display":void 0});return Be.userData.index=Ae,m.add(Be),Be})}ve=oe,_e.open(Q,0),le(os.width,os.height)}function nn(Z=1,Q=[],xe=!1){De("pack"),Ue=ne=0;let oe=new Ft,O=new Ft,Ae=pl(e,Z,s.matches);for(let[It,Vt]of Q.entries()){let St=pl(e,Vt,s.matches),Tt=It%2?1:-1,sn=Math.floor(It/2);St.pack.rotation.set(-.1,Tt*-.23,Tt*(-.21-sn*.12)),St.pack.position.set(Tt*(.69+sn*.29),sn*.13,-.35-It*.08),O.add(St.pack)}oe.position.z=.24,O.position.z=-oe.position.z;let Ne=[],Be=new Set;for(let[It,Vt]of[[Ae.lower,"body"],[Ae.strip,"strip"],[O,"pile"]])It.traverse(St=>{St.material&&(Be.add(St.material),St.material=St.material.clone(),Ne.push({material:St.material,opacity:St.material.opacity,part:Vt}))});for(let It of Be)It.dispose();let Dt=Ud(s.matches),lt=new Cn(Dt.canvas);lt.colorSpace=an,lt.generateMipmaps=!1,lt.minFilter=oi;let Pt=new Ut(new Wt(fi*Dr,fi*(si+vs)),new Gt({map:lt,transparent:!0,depthWrite:!1,toneMapped:!1}));Pt.visible=!1;let zt=new Go(16777215,0,1.25),Sn=new Go(15936511,0,1.25);Pt.position.set(0,ud+fi*(si-vs)/2,-.09),Ae.lower.add(Pt,zt,Sn),oe.add(O,Ae.pack),$={group:oe,background:O,...Ae,fades:Ne,radiance:Dt,mist:Pt,bounce:zt,prismBounce:Sn,deformSeal:Yy(Ae.strip)},m.add(oe),le(xe?Q.length?3.8:2.9:Q.length?4.42:3.96,xe?4:4.22)}function yt({pitch:Z,yaw:Q,roll:xe,bob:oe,inspection:O,free:Ae}){$.group.rotation.set(Z+ne*Ae,Q+Ue*Ae,xe,"YXZ"),$.group.position.y=oe,$.pack.scale.setScalar(1+O*.14)}function Mt(Z,Q,xe){let oe=JSON.stringify([xe.mobile,xe.short,Q.map(({id:O,price:Ae,coverRevision:Ne})=>[O,Ae,Ne])]);if(Pe?.key!==oe){if(De("shop"),ue?.key!==oe){mn(ue?.root);let O=new Ft,Ae=wM(O,Q,Z,xe),Ne=Q.map(({id:Be},Dt)=>{let{pack:lt}=pl(e,Be,xe.mobile);return lt.rotation.set(-.03,-.22,-.09),lt.userData.index=Dt,O.add(lt),lt});ue={key:oe,root:O,items:Ne,...Ae}}Pe=ue,st=Pe.items,m.add(Pe.root),le(xe.width,xe.height)}Pe.select(Z),Pe.placeItems(st)}function A(){if(G!=="pack"||!$)return null;let Z=$y.map(Q=>(j.fromArray(Q),H($.pack,j)));return dd(...Z,Z[1][2]/Z[0][2])}function H(Z,Q){Z.localToWorld(Q).applyMatrix4(c.matrixWorldInverse);let xe=-Q.z;return Q.applyMatrix4(c.projectionMatrix),[(1+Q.x)*k/2,(1-Q.y)*F/2,xe]}function J(Z,Q){let xe=Q===void 0?st.find(Ne=>Ne.userData.card?.id===Z):R[Q];if(ee=null,!xe||!["binder","carousel","reveal"].includes(G))return;let oe=t.getBoundingClientRect(),O=xe.getWorldPosition(Gn()).project(c),Ae=xe.localToWorld(Gn(.775,0,0)).project(c);ee={x:oe.left+(O.x+1)*oe.width/2,y:oe.top+(1-O.y)*oe.height/2,width:Math.abs(Ae.x-O.x)*oe.width}}function q(Z,Q=1,xe=!1,oe=!1,O){let Ae=G==="inspect"&&Z.id===Je,Ne=Ae&&dt==="pending",Be=Ae&&Z.isFoil&&!me[0]?.isFoil&&Q===0,Dt=ee;ee=null;let lt=oe&&G==="inspect"?K:null;if(lt?.removeFromParent(),De("inspect",oe||Ae&&Q!==0),oe&&E.select(Z.mystery?0:cn(Z)),lt&&(ge={model:lt,position:lt.position.clone(),yaw:lt.rotation.y,light:lt.userData.inspectionLight??0},m.add(lt),tt=1),!Ae||oe){ke=Se=0;let Pt=Z.mystery||cn(Z)===2;Ue=Pt?-.12:0,ne=Pt?-.06:0,He=oe?Ue:-.39,Ee=oe?ne:-.12}if(Be&&(Ue=He=Math.round(He/Xi)*Xi,ne=Ee=0),Je=Z.id,dt=Z.artStatus,me=[Z],K=Za(e,Z,{sweep:Q,frontSheet:O}),K.userData.index=0,m.add(K),st=[K],Z.sealed||Z.sealBrokenAt!=null?le(ao.width,ao.height):xe?le(os.width,os.height):le(2.12,2.79),Dt){let Pt=t.parentElement.getBoundingClientRect(),zt=Qe()/I;C={source:Gn((Dt.x-Pt.left-Pt.width/2)*zt,(Pt.top+Pt.height/2-Dt.y)*zt,0),scale:Dt.width*zt/1.55}}if(Ne&&Z.artStatus==="ready"){let Pt=Gn(0,.08,.25),zt=hd[cn(Z)];x.shock(Pt,zt,2.8),x.burst(Pt,zt,88,1.35)}}function N(){Ke?le(os.width,os.height):R.length>3&&k/I<1.12?le(5.85,5.47):le(Math.max(3.9,R.length*1.83),3.58)}function te(Z){let Q=k/I<1.12,xe=Q?3:5,oe=Math.floor(Z/xe),O=Math.min(xe,R.length-oe*xe),Ae=Z%xe-(O-1)/2;return{x:Ae*(Q?1.63:1.64),y:Q&&R.length>xe?(.5-oe)*2.38:Math.cos(Ae*.68)*.21,z:.06+Z*.014,roll:Ae*-.052}}function L(Z,Q,xe=[],oe=!1,O=Q.at(-1)??0){let Ae=G==="reveal"&&Z.length===me.length&&Z.every((Be,Dt)=>Be.id===me[Dt]?.id),Ne=Ae?R.map(Be=>Be.rotation.y):null;De("reveal"),me=Z;for(let Be of Q)se.add(Be);Ke=oe,oe&&_e.open(O,0),Ae&&(Me=1.1),R=Z.map((Be,Dt)=>{let lt=Za(e,Be.didLimitBreak?{...Be,revealInk:!0}:Be,{printWidth:e.tableWidth,backFacing:!0,sweep:xe[Dt]??1,deferFront:s.matches&&oe&&!se.has(Dt),fullBack:!s.matches,flatFront:s.matches,compactEffects:s.matches?"reveal":void 0,foilCue:fr(Be)&&Be.foilRevealMode==="direct",newBadge:ha(Be)});return lt.userData.index=Dt,lt.rotation.y=Ne?.[Dt]??(se.has(Dt)?0:Math.PI),lt.userData.flipAngle=lt.rotation.y,m.add(lt),lt}),st=R,N()}function B(Z,Q,xe){let oe=R[Z];if(oe?.userData.mountFront?.(),oe&&delete oe.userData.mountFront,!Q&&xe&&!at&&!se.has(Z)){let O=cn(me[Z]),Ae=R[Z].position;O>1&&x.shock(Ae,hd[O],2.29),x.burst(Ae,hd[O],O>1?47:18,O>1?.8:.56)}se.add(Z),Q&&R[Z]&&(R[Z].userData.flipAngle=0),Ke&&_e.select(Z)}function V(Z,Q){let xe=G==="inspect"?K:R[Z];if(!xe)return;let oe=xe.userData,O=oe.surface,Ae=Q?.phase==="waiting"?null:Q?.phase;if(!O)return;if((oe.reveal?.phase!==Q?.phase||!Q)&&(di.get(Z)?.dispose(),di.delete(Z),Ae)){let Pt=Lp(Ae,oe.card.isMaxBreakNow,cn(oe.card));_.add(Pt.root),di.set(Z,Pt)}oe.reveal=Q;let Ne=(Q?.impact??0)*(Q?.multiCard?.52:1);O.flash.value=Ne,O.uFusionFlash.value=Ne**2;let Be=Q?.phase==="foil"||Q?.phase==="double",Dt=Q?.statRoll?.progress??0;O.uStatPulse.value=Math.sin(Math.PI*Dt)*(Be?-1:1),O.uAscendProgress.value=Q?.ascend??0,O.uNewPulse.value=Q?.newPulse??0,O.uFoilSweep.value=Q?.sweep??1,oe.paintFoil?.(O.uFoilSweep.value,Q)}function re(Z){let Q=G==="inspect"?K:R[Z];if(!Q)return null;let xe=Q.getWorldPosition(j).project(c),oe=Q.localToWorld(ze.set(.775,0,0)).project(c),O=G==="reveal"&&!Ke?te(Z):{x:0,y:0,z:0},Ae=I/Qe()*c.position.z/(c.position.z-O.z),Ne=Y?.width??k,Be=Y?.height??F;return{x:(1+xe.x)*Ne/2-(Y?.left??0),y:(1-xe.y)*Be/2-(Y?.top??(F-I)/2),width:Math.max(1.1*I/Qe(),Math.abs(oe.x-xe.x)*Ne),roll:-Q.rotation.z,statAnchor:{x:k/2+O.x*Ae,bottom:I/2+(1.085-O.y)*Ae,width:1.55*Ae}}}function pe(Z,Q){let xe=G==="inspect"?K:R[Z],oe=xe?.userData.surface;oe?.uIsFoil.value&&(!at&&oe.uFoilSweep.value===0&&Q>0&&Q<1&&(G==="inspect"&&(We=Math.max(We,.022)),x.burst(xe.position,rn,19,.62,.46)),Sg(xe,Q))}function he(Z,Q={}){let xe=z?.groundState;if(De("arena"),z=AM(e,Z,Q),z.relay=Q.relayFormation,z.seats=z.slots,m.add(z.root),mt=Q.compact?{battle:!Q.preview,pair:["player","enemy"].map(oe=>Z.find(O=>O.side===oe)?.key),portrait:null}:null,mt)Ie();else if(Q.homePreview){let oe=fp(z.slots.length,Q.portraitPreview);le(oe.width,oe.height)}else le(9.3,5.32),z.relay&&qe();if(st=[...z.entries.values()].map(oe=>oe.card),!Q.preview)for(let oe of hp(Z,Q.mode))ft(z.entries.get(oe.key));z.beginGroundTransition(xe)}function Oe(){return mt.battle?matchMedia("(orientation: portrait)").matches:k/I<.86}function Ie(){mt.portrait=Oe();let Z=up(z.slots.length,mt.portrait,mt.battle);le(Z.width,Z.height),z.seats=mp(z.slots,mt.pair,mt.portrait,mt.battle);let Q=z.seats[0]?.grounded;z.floor&&(z.floor.visible=!!Q),Q&&(z.floor.scale.x=Q.widthScale,z.floor.rotation.x=Q.pitch,z.floor.position.y=Q.y),qe()}function qe(){let Z=z.relay?.seats(z.seats)??z.seats;z.relayProgress=z.relay?.progress;for(let{f:Q,x:xe,y:oe,z:O,roll:Ae,scale:Ne,yaw:Be,grounded:Dt}of Z){let lt=z.entries.get(Q.key);lt.grounded=Dt,lt.home.set(xe,oe,O),lt.scale=Ne,lt.angle=Ae,lt.yaw=Be,lt.card.position.copy(lt.home),lt.card.scale.setScalar(Ne),lt.card.rotation.set(-.018,Be+(Q.mystery?Math.PI:0),Ae),z.relay&&lt.shadow&&!z.updateGroundShadows&&(lt.shadow.position.set(xe,-1.73+O*.11,O),lt.shadow.scale.setScalar(Ne/lt.slot.scale))}}function ft({card:Z,slot:Q}){Q.f.mystery||!Q.f.isFoil||Z.userData.foilEntered||(Z.userData.foilArrival=Me,Z.userData.foilEntered=!0)}function pt(Z){for(let[Q,xe,oe]of[[Z.actor,Z.actorHp,Z.actorShield],[Z.target,Z.hp,Z.shield]]){let O=z.entries.get(Q);O&&(O.hp=xe??O.hp,O.ward.visible=oe>0,O.cracks.visible=O.hp>0&&O.hp/O.totalHp<.32)}for(let Q of Z.shieldBreaks?.keys()??[])z.entries.get(Q).ward.visible=!1;if(Z.ko){let Q=z.entries.get(Z.target);Q.card.visible=!1,Q.shadow&&(Q.shadow.visible=!1)}}function Ye(Z){mt&&!z.relay&&Z.some(Q=>!mt.pair.includes(Q))&&(mt.pair=Z,Ie()),z.matchup?.(...Z.map(Q=>z.entries.get(Q).slot))}function Ct(Z,Q){let xe=z.entries.get(Z.actor),oe=z.entries.get(Z.target);Ye(Z.matchupPair),Z.shieldBefore!==void 0&&(oe.ward.visible=Z.shieldBefore>0);for(let Be of Z.shieldBreaks?.keys()??[])z.entries.get(Be).ward.visible=!0;ft(xe),ft(oe);let O=(Z.type==="burst"?Z.members||[]:[]).map(Be=>z.entries.get(Be)).filter(Boolean).map(Be=>({entry:Be,visible:Be.card.visible})),Ae=new Map;for(let Be of Z.casts||[]){let Dt=z.entries.get(Be.actor);Dt&&!Ae.has(Dt)&&Ae.set(Dt,Be)}let Ne=new Set([xe,oe,...Ae.keys()]);for(let Be of Z.statusEffects||[]){let Dt=z.entries.get(Be.target);Dt&&Ne.add(Dt)}X={a:xe,b:oe,e:Z,clock:Q,burstMembers:O,casters:Ae,afflicted:Ne,moving:new Set([xe,oe,...Ae.keys()])}}function bt(Z,Q){if(!X)return;let{a:xe,b:oe,e:O,clock:Ae,burstMembers:Ne,casters:Be,afflicted:Dt,moving:lt}=X,Pt=Ae.frame,{t:zt,after:Sn,recoil:It,recovery:Vt,flight:St}=Pt,Tt=Rt=>({...Rt.home,f:Rt.slot.f,roll:Rt.angle,scale:Rt.scale,grounded:Rt.grounded??Rt.slot.grounded}),sn=Tt(xe),Dn=Tt(oe),Ki=Yd(k,I,I/Qe(),Y);for(let Rt of lt){let Jt=Be.get(Rt),Pn=cf(Rt===xe?sn:Rt===oe?Dn:Tt(Rt),sn,Dn,O,Pt,Q,Ki,Jt);if(Jt){let Mn=Qa(Pt,Jt),wn=Rt.card.userData.surface;wn.uSkillSweep.value=Q?0:Mn.sweep,wn.uSkillWeight.value=Mn.weight,wn.uUrCharge&&(wn.uUrCharge.value=!Q&&wn.uSeparateSubject.value?Mn.portraitLift:0)}Rt.card.position.set(Pn.x,Pn.y,Pn.z),Rt.card.rotation.z=Pn.roll,Rt.card.rotation.y=Rt.yaw+Pn.yaw,Rt.card.rotation.x=-.018+Pn.pitch,Rt===oe&&O.ko&&Rt.shadow&&Vt>0&&!Q&&(Rt.shadow.visible=!1),Rt.card.scale.set(Pn.scale*Pn.width,Pn.scale,Pn.scale)}if(Ne.length&&Ae.elapsed>=0){let Rt=Q?0:Math.sin(Math.PI*Pt.motionTime);Ne.forEach(({entry:Jt,visible:Pn},Mn)=>{let wn=Jt.card;wn.visible=!Q&&zt<1||Pn;let Ll=mt?.portrait?.83:1.55,N_=(Mn-1)*Ll;lt.has(Jt)||(wn.position.copy(Jt.home),wn.scale.setScalar(Jt.scale),wn.rotation.z=Jt.angle),wn.position.set(tn(wn.position.x,N_,Rt),tn(wn.position.y,.4,Rt),wn.position.z+Rt*1.1),wn.scale.setScalar(tn(wn.scale.y,mt?.portrait?.52:.85,Rt)),wn.rotation.z*=1-Rt,Sg(wn,Q?1:zt)})}z.board.updateWorldMatrix(!0,!0),_.worldToLocal(xe.card.getWorldPosition(j)),_.worldToLocal(oe.card.getWorldPosition(ze));let ri=Gn(Dn.x-sn.x,Dn.y-sn.y,0).normalize(),Ai=O.type==="dodge",Wn=O.cue==="melee"&&O.actorClass==="shielder",Nt=Rt=>_.worldToLocal(z.board.localToWorld(Gn(Rt.x,Rt.y,Rt.z))),Nn=Ai&&Nt(of(sn,Dn,O)),ei=Nn||ze,Rl=Nt(Dn);Rl.scale=oe.scale;let Pl=Ki.top*(c.position.z-Rl.z-.4)/c.position.z-.06,ws=O.quietDamage?ze:Xd(j,ei,xe.scale,O.cue,Rl,Pl),w1=Math.atan2(ei.y-ws.y,ei.x-ws.x),Il=j;if(!Q){for(let[Jt,Pn]of Be){let Mn=Qa(Pt,Pn);Mn.lift>0&&Nd(x.inkAt(null,1,0,Jt.card),Mn,O.type==="burst"?"burst":Jt.slot.f.rarity,Pn,O.tint,Jt.slot.f.classId)}if(!X.curseCharged&&xe.slot.f.classId==="ex"&&Be.has(xe)&&Pt.castProgress>=.68&&(X.curseCharged=!0,x.shock(j,Lt,1.65*xe.scale,"diamond"),x.burst(j,Lt,20,.95,1.05),x.burst(j,Xn,14,.82,.85)),Ne.length&&Ae.elapsed>=0&&zt<.7){let Jt=Ne.map(({entry:Mn})=>_.worldToLocal(Mn.card.getWorldPosition(Gn())));Il=Jt.reduce((Mn,wn)=>Mn.add(wn),Gn()).multiplyScalar(1/Jt.length),Il.y+=.28;let Pn=Math.sin(Math.PI*Math.min(1,zt/.7));Jt.forEach((Mn,wn)=>{let Ll=Math.max(.55,Ne[wn].entry.card.scale.y);Wd(x.inkAt(Mn,Ll),(Il.x-Mn.x)/Ll,(Il.y-Mn.y)/Ll,zt,Pn,wn)})}let Rt=Wn?"shield":O.type!=="burst"&&["magic","phase","reflect"].includes(O.cue)&&O.cue;if(!O.quietDamage&&Rt&&(zt<yn||Rt==="phase"&&Sn<.32)){let Jt=0;if(Rt==="phase"){let wn=Be.has(xe)&&Pt.castProgress>=.42?Math.sin(Math.PI/2*Math.min(1,(Pt.castProgress-.42)/.58))*.72:0;Jt=zt<yn?Math.max(wn,kt((zt-.02)/(vi-.02),0,1))*(1-St*.32):(1-Sn/.32)*.68}else Jt=(Wn?kt((zt-vi)*12,0,1):.38*Pt.castProgress+.62*Pt.brace)*(1-St*.58);let Pn=O.cue==="phase"?Math.max(.62*oe.scale,Math.min(oe.scale*1.15,(Pl-ws.y)*2.35)):xe.scale,Mn=Wn?-.18*ri.x:O.cue==="magic"?w1:0;Jt>.01&&Od(x.inkAt(ws,Pn,Mn),Rt,Math.max(Pt.castDrift,Math.min(1,zt/vi)),Jt)}!O.quietDamage&&O.type!=="burst"&&["ranged","magic","phase","reflect"].includes(O.cue)&&zt<=yn&&x.projectile(ws,ei,O.cue,St,O.heavy,O.cue==="phase"?oe.scale:xe.scale),!O.quietDamage&&!X.launched&&zt>=vi&&(X.launched=!0,O.cue==="ranged"&&x.shock(ws,lr,.75),O.cue==="phase"&&(x.afterimage(j,xe.scale,xe.angle,Lt,!0),x.shock(ws,Xn,1.35*oe.scale,"diamond"),x.burst(ws,Lt,16,.88,-.95)),O.cue==="reflect"&&x.shock(ws,ln,1.15,"diamond")),Ai&&!X.evaded&&zt>=.18&&(X.evaded=!0,x.afterimage(Nt(Dn),oe.scale,oe.angle,"#d4beff",!0))}if(Ae.contact&&(!O.quietDamage||O.ko&&(O.dotType||O.echoSegment))){let Rt=Q?.9:O.ko?3.1:O.heavy?2.55:1.8,Jt=O.quiet&&!O.quietDamage&&!(O.type==="assist"&&O.ward)?j:ze,Pn=O.cue==="status"&&O.statusEffects?.some(Mn=>Mn.kind==="debuff");if(O.awakening)x.shock(j,O.tint,Q?1.55:4.6),Q||(x.shock(j,O.edgeTint,3.2),x.burst(j,O.tint,40,1.45,1.25),O.shieldBroken&&x.shock(ze,kr,2.1,"diamond"));else if(O.quiet)Pn?(x.shock(ze,Lt,1.65*oe.scale,"diamond"),Q||(x.burst(ze,Xn,18,.92,1.25),x.burst(ze,Lt,18,1.05,1.45))):(O.cue!=="status"||!O.statusEffects?.length)&&x.shock(Jt,O.tint,Rt*.78),O.cue==="heal"&&x.burst(j,ln,Q?5:20,.29,1.65);else if(Ai)!Q&&O.cue==="melee"&&(Wn?x.shock(Nn,rn,.93,"ground"):x.slash(Nn,Math.atan2(ri.y,ri.x)+.54,rn,.72)),x.sparks(Nn,ri,rn,Q?3:9,.62);else if(!Q&&O.cue==="melee"&&!Wn&&(x.slash(ze,Math.atan2(ri.y,ri.x)+.54,O.tint,O.heavy?1.34:1),O.heavy&&x.slash(ze,Math.atan2(ri.y,ri.x)-.65,O.edgeTint,1.12)),!Q&&O.type==="burst"&&(x.beam(Il,ze,xs,.69,.27),x.burst(ze,Bi,36,1.6,.73)),x.shock(ze,O.tint,Rt*(O.cue==="ranged"||O.cue==="melee"&&!Wn?.74:1),Wn?"ground":O.cue==="phase"||O.cue==="reflect"?"diamond":"ring"),O.cue==="phase")x.burst(ze,Lt,Q?5:22,1.05,1.25),x.burst(ze,Xn,Q?4:18,.95,1.55);else if(O.cue==="dot"||Wn||O.cue==="magic"){let Mn=O.dotType==="burn";x.burst(ze,O.tint,Q?5:Wn||O.dotType==="mine"?42:27,Wn?1.35:.86,Mn?2.9:.55)}else{let Mn=Math.atan2(ri.y,ri.x)+(O.cue==="melee"?.48:0),wn={x:Math.cos(Mn),y:Math.sin(Mn),spread:O.cue==="ranged"?.3:.75};x.sparks(ze,wn,O.tint,Q?5:O.heavy?29:24,O.cue==="ranged"||O.heavy?1.7:1.2),!Q&&O.heavy&&x.sparks(ze,wn,O.edgeTint,11,1.82)}}if(Ae.impacted){for(let Rt of O.statusEffects||[]){let Jt=z.entries.get(Rt.target);Jt&&Rt.kind==="buff"&&o1(Jt.card,"buff",Sn,Q)}xe.ward.visible=O.actorShield>0,oe.ward.visible=O.shield>0||!Q&&O.shieldBroken&&Sn<.11,oe.ward.material.opacity=O.shieldBroken&&!O.shield?.96*Math.max(0,1-Sn/.11):Math.max(rf(Me,Q),O.absorbed>0&&!O.shieldBroken?1-Sn*3:0),oe.cracks.visible=O.hp>0&&O.hp/oe.totalHp<.32;for(let Rt of O.shieldBreaks?.keys()??[]){let Jt=z.entries.get(Rt);if(Jt.ward.visible=!Q&&Sn<.11,Jt.ward.material.opacity=.96*Math.max(0,1-Sn/.11),!Q&&Sn<1){let Pn=_.worldToLocal(Jt.card.getWorldPosition(Gn()));af(x.inkAt(Pn,.8*Jt.scale),Sn)}}}for(let Rt of Dt){let Jt=Be.get(Rt),Pn=!Q&&Jt&&Qa(Pt,Jt),Mn=O.ko&&Rt===oe&&Ae.koReleased?0:$d(Rt.slot.f,O,Pt,Pn,Ae.impacted);(Mn>0||Rt.card.userData.statusInk?.curse)&&(o1(Rt.card,"curse",Sn,Q,Mn*(Q?.52:1),Me),!Q&&Mn>0&&Hd(x.inkAt(null,1,0,Rt.card),Me,Mn))}let wf=Ae.impacted&&!O.quiet&&!O.quietDamage&&O.type!=="dodge",T1=wf?(1-Sn)**4:0;oe.card.userData.surface.flash.value=O.ko?(Q?.08:.45)*Math.max(0,1-Sn*12)**2*Number(wf):T1*(Q?.1:O.blocked?.28:.7),oe.cracks.material.opacity=.4+.59*T1,!Q&&wf&&Sn<1&&((!O.ko||!Ae.koReleased)&&qd(x.inkAt(ze,oe.scale),O,Sn,w1),O.absorbed>0&&!O.shieldBroken&&Sn<.27&&Gd(x.inkAt(null,1,0,oe.card),Sn),O.ko&&Vt<.31&&nf(x.inkAt(null,1,0,oe.card),Sn,Vt),O.ko&&Ae.koReleased&&!X.shattered&&(X.shattered=!0,x.shatter(ze,oe.slot.f),x.shock(ze,kr,1.42)),O.ko&&Vt>0&&Vt<.7&&(X.trail=(X.trail??.05)+Z,X.trail>=.042&&(X.trail%=.042,x.burst(ze,Bd,4,.54,-.28))));let A1=!Q&&(wf||O.awakening&&Ae.impacted),B_=A1?It*(Wn||O.awakening?.13:O.heavy||O.ko?.085:.025):0;if(rt.set(Dn.x-sn.x,Dn.y-sn.y,0).normalize().multiplyScalar(B_),O.ko){let Rt=Pt.burst;r_(z,(sn.x+Dn.x)/2,(sn.y+Dn.y)/2,Math.max(sn.z,Dn.z)+.4,Rt?.width||0,Rt?.opacity||0),Rt&&(rt.x+=Rt.kickX,rt.y+=Rt.kickY)}Le=A1&&(O.heavy||O.ko||O.type==="burst")?.035*(1-Vt):0,zt>=1&&(pt(O),X=null)}function fn(Z,Q){if(!D)return;if(D.elapsed+=Z,Q||D.elapsed>=(D.compact?Sf:Qd)){mn(D.outgoing),D=null;return}let{outgoing:xe,elapsed:oe}=D;if(xe.visible=oe<(D.compact?bf:Jd),!xe.visible)return;let O=Qe();for(let{model:Ae,position:Ne,roll:Be,track:Dt}of D.departing){if(!D.compact){let Pt=tp(oe,{...Ne,roll:Be},Ae.userData.index);Ae.position.set(Pt.x,Pt.y,Ne.z),Ae.rotation.z=Pt.roll,ip(Ae,Ae.userData.deskShadow,0);continue}let lt=Ap(oe,Dt);Ae.position.set(Ne.x+lt.x*O,Ne.y+lt.y*O,Ne.z),Ae.rotation.z=Be+lt.roll}}function An(Z,Q){ye+=Z,c.position.set(0,0,14),c.lookAt(0,0,0);let xe=Q?null:D;for(let oe of it.cards){let O=oe.userData,Ae=O.slot,Ne=xe?np(xe.elapsed,Ae,O.index,it.cards.length):Ae;oe.visible=Ne.visible??!0;let Be=O.index===Te&&!xe?1:0;O.focus=tn(O.focus,Be,Q?1:1-Math.exp(-Z*13));let Dt=Q?0:O.focus;O.surface.flash.value=O.focus*.12;let lt=ep({...Ae,...Ne},Dt,Se,ke);oe.position.set(lt.x,lt.y,lt.z),oe.rotation.set(lt.pitch,lt.yaw,lt.roll),oe.scale.setScalar(lt.scale),ip(oe,O.deskShadow,Dt)}}function bn(Z,Q,xe,oe,O=null,Ae=null){G==="arena"&&X&&(oe=!1),de+=xe,Me+=xe,at=oe;let Ne=oe?1:1-Math.exp(-xe*12);if(jt=tn(jt,oe?0:Xt,Ne),pn=tn(pn,oe?0:Qn,Ne),tt=kt(tt+xe/.3,0,1),G==="pack"&&$){$.group.visible=O?.exit!==1;let It=Yc(O?.exit,oe);$.group.position.y-=It.y*is,$.group.scale.setScalar(It.scale);for(let St of $.fades){let Tt=St.part==="pile"?It.pileOpacity:It.opacity*(St.part==="strip"?1-It.strip:1);Tt<1&&!St.material.transparent&&(St.material.transparent=!0,St.material.needsUpdate=!0),St.material.opacity=St.opacity*Tt}let Vt=O?vl(O.exit):0;if($.mist.visible=!!(O?.strength&&O.progress&&Vt),$.bounce.intensity=0,$.prismBounce.intensity=0,$.mist.visible){$.radiance.paint(O,de,oe)&&($.mist.material.map.needsUpdate=!0),$.mist.material.opacity=Vt;let St=la(O.rank);$.mist.scale.x=(St.burst?.spread??Dr)/Dr;let Tt=O.direction*(O.progress-.5);$.bounce.position.set((Tt-O.direction*Math.min(.1,O.progress/2))*fi,ud+.05,.29),$.bounce.color.set(St.rim),$.bounce.intensity=(.42+1.7*Fd(O,oe))*St.power*O.strength*Math.min(1,O.progress*8)*Vt;let sn=kd(O,oe);if(sn){let Dn=sn.offset*fi,Ki=ud-sn.drop*fi;$.bounce.color.set(1367295),$.bounce.position.set(-Dn,Ki,.38),$.prismBounce.position.set(Dn,Ki,.38),$.bounce.intensity=$.prismBounce.intensity=sn.power*3.2}}O?($.deformSeal(O),$.strip.position.set(O.direction*It.strip*fi*.75,It.strip*fi*1.2,It.strip*fi*.45),$.strip.rotation.z=0,$.lower.position.y=0,$.lower.rotation.z=0,$.background.position.y=0):($.deformSeal({progress:0,direction:0,strength:0}),$.strip.position.set(0,0,0),$.strip.rotation.z=0,$.lower.position.set(0,0,0),$.lower.rotation.z=0,$.background.position.y=0)}if(G==="inspect"&&K){let It=oe?1:1-Math.exp(-xe*15),Vt=!me[0]?.mystery&&cn(me[0])>=3,St=Vt&&!oe?1:0;Ee=tn(Ee,ne+Se+pn+St*.021*Math.sin(de*.54),It),He=tn(He,Ue+ke+jt+St*.038*Math.sin(de*.43),It);let Tt=Ae?.flip??1,sn=He*Tt+(Ae?.yaw??0);K.rotation.set(Ee*Tt,sn,Vt||cn(me[0])<2||Math.cos(sn)<0?0:.015*Tt),C||K.scale.setScalar(1);let Dn=C&&!oe?Zt(kt(Me/.32,0,1)):1,Ki=cn(me[0])===0||cn(me[0])===1&&!me[0]?.isFoil,ri=oe||Ki||me[0]?.rarity==="SSR"||Math.cos(sn)<0?0:Math.sin(de*.8)*.013;if(C?(K.position.copy(C.source).multiplyScalar(1-Dn),K.position.y+=ri,K.scale.setScalar(tn(C.scale,1,Dn)),Dn===1&&(C=null)):K.position.set(0,ri*Tt,0),K.userData.inspectionLight=Ae?.light??0,Ae){let Nt=1-Ae.travel;K.position.x=Ae.direction*1.35*Nt,K.position.z=-.72*Nt,K.rotation.z+=Ae.direction*.065*Nt}let Ai=me[0],Wn=vp(Ai,oe);if(zM(K,Wn,oe?0:de),Wn<1?(M||(M=t_(e.anisotropy),l.add(M)),n_(M,Sp(Ai,oe),Wn)):M&&(mn(M),M=null),ge){let{model:Nt,position:Nn,yaw:ei,light:Rl}=ge;if(Ae&&Ae.travel<1){let Pl=Ae.direction*Ae.travel,ws=Qe()*k/I*.55+1.1;Nt.position.copy(Nn),Nt.position.x-=Pl*ws,Nt.position.z-=Ae.travel*.35,Nt.rotation.y=ei+Pl*.4,Nt.userData.inspectionLight=Rl*(1-Ae.travel)}else mn(Nt),ge=null}t.classList.toggle("inspection-strike",!!E.draw(Ae,xe,oe,ge?.model,K))}if(fn(xe,oe),G==="binder"&&it&&An(xe,oe),Pe?.update(xe,oe),G==="carousel"&&(_e.update(xe,oe),st.forEach((It,Vt)=>{let St=_e.slot(Vt),Tt=D&&Ep(D.elapsed,D.tracks[Vt]);It.position.set(St.x+(Tt?.x||0),St.y+(Tt?.y||0),St.z).addScaledVector(Ml,Tt?.distance||0),It.visible=(Tt?.visible??!0)&&(!!D||Math.abs(St.x)<Qe()*k/I/2+.79),It.visible&&It.userData.mountFront&&(It.userData.mountFront(),delete It.userData.mountFront),It.rotation.set(pn+(Tt?.pitch||0),St.yaw+jt+(Tt?.yaw||0),St.roll+(Tt?.roll||0)),It.userData.surface&&(It.userData.surface.flash.value=(Tt?.flash||0)*(Vt===0?.48:.2)),Vt===0&&Tt?.landed&&!D.flashed&&(D.flashed=!0,We=Math.max(We,.037)),It.scale.setScalar(St.scale)})),G==="reveal"&&(Ke&&_e.update(xe,oe),R.forEach((It,Vt)=>{if(Ke){let Tt=_e.slot(Vt);It.visible=Math.abs(Tt.x)<Qe()*k/I/2+.79,It.position.set(Tt.x,Tt.y,Tt.z),It.rotation.z=Tt.roll,It.scale.setScalar(Tt.scale)}else{let Tt=te(Vt),sn=oe?1:Zt(kt((Me-Vt*.045)/.6,0,1));It.position.set(Tt.x*sn,tn(-.26,Tt.y,sn),Tt.z+.4*Math.sin(sn*Math.PI)),It.rotation.z=tn(-.18,Tt.roll,sn)}let St=se.has(Vt)?0:Math.PI;It.userData.flipAngle=tn(It.userData.flipAngle,St,oe?1:1-Math.exp(-xe*13)),It.rotation.y=It.userData.flipAngle,It.rotation.x=0,Ke||It.scale.setScalar(1)})),G==="arena"){z.relay&&z.relayProgress!==z.relay.progress&&qe(),z.floatPreview?.(Me,oe);for(let{card:It,ward:Vt}of z.entries.values()){Vt.visible&&(Vt.material.opacity=rf(Me,oe));let St=It.userData.foilArrival;if(St==null)continue;let Tt=oe?1:kt((Me-St)/.46,0,1);It.userData.surface.uKiraArrival.value=Tt,Tt===1&&delete It.userData.foilArrival}bt(xe,oe),z.updateGroundTransition(Me,oe),z.updateGroundShadows?.()}Le*=Math.exp(-xe*5),We*=Math.exp(-xe*9);let Be=0,Dt=0,lt=0,Pt=0;for(let[It,Vt]of di){let St=G==="inspect"?K:R[It],Tt=St.userData.reveal,{phase:sn,t:Dn,compact:Ki,pillar:ri}=Tt,Ai=G==="inspect"?1:Ki||R.length>1?.58:.8;Vt.root.position.copy(St.position);let Wn=Tt.multiCard?0:Tt.push*Ai;Wn>Be&&(Be=Wn,Dt=St.position.x,lt=St.position.y),Tt.multiCard||(Pt=Math.max(Pt,Tt.shake*Ai)),St.position.y+=Tt.lift*St.scale.y,St.position.z+=Tt.depth*Ai,St.rotation.y+=Tt.rock,St.rotation.x-=.08*Tt.charge+.12*Tt.rock,(sn==="foil"||sn==="new")&&Vt.root.position.copy(St.position),Vt.root.scale.copy(St.scale);let Nt=Qe()*F/I*.56,Nn=Math.max(3.8,1.32+(Nt-Vt.root.position.y)/St.scale.y);Vt.draw(Dn,ri,Tt.multiCard?3.22:Nn,Ki||Tt.multiCard)}(G==="inspect"||G==="reveal")&&(c.position.x=Dt*Be/(1+Be),c.position.y=Be?lt*Be/(1+Be):lt),c.zoom=1+Le+Be,c.updateProjectionMatrix(),v.position.x=G==="arena"?rt.x:Math.sin(de*74)*(We+Pt),v.position.y=G==="arena"?rt.y:Math.cos(de*69)*(We+Pt)*.52,m.scale.setScalar(oe?1:.979+.021*Zt(tt)),o.time.value=oe?0:de,Xy(m,o.time.value,c);let Sn=!oe&&X?.e.ko&&X.clock.impacted?.35+.65*Math.min(1,X.clock.frame.recovery*2):1;x.update(xe*Sn,ce),E.captureRefraction(r,l,c),r.shadowMap.enabled=!i&&U,w&&U&&G!=="shop"?w.render():r.render(l,c)}function Vn(Z){return tt<1?!0:G==="shop"?!!Pe?.isAnimating?.():!!G}function Ge(Z,Q){if(Y){let{left:O,top:Ae,width:Ne,height:Be}=Y;vt.set((Z+O)/Ne*2-1,1-(Q+Ae)/Be*2)}else vt.set(Z/k*2-1,1-Q/F*2);Et.setFromCamera(vt,c);let oe=Et.intersectObjects(st.filter(O=>O.visible),!0)[0]?.object;for(;oe&&oe.userData.index==null;)oe=oe.parent;return oe?.userData.index??-1}function _t(Z,Q){let xe=me[0];if(Z===void 0||!xe||xe.mystery||!xe.isFoil&&cn(xe)===2&&Math.cos(He)>=0){ke=Se=0;return}let oe=I/Qe(),O=(Z-k/2)/oe,Ae=(Q-F/2)/oe,Ne=O/(O<0?1.6:1.8),Be=Ae/(Ae<0?1.87:1.55),Dt=Math.abs(Ne)<=1&&Math.abs(Be)<=1;ke=Dt?Ne*.28:0,Se=Dt?Be*.2:0}function Xe(Z,Q){if(G!=="binder")return;ie=Z<0?0:Z/k*2-1,fe=Q<0?0:Q/F*2-1;let xe=Z<0||Q<0?-1:Ge(Z,Q);if(xe>=0){let oe=it.cards[xe].getWorldPosition(j).project(c);ke=kt((ie-oe.x)*1.7,-.18,.18),Se=kt((fe+oe.y)*.55,-.11,.11)}return t.style.cursor=xe>=0||xe===-2?"pointer":"",xe!==Te&&(Te=xe,ye=0),xe}function $t(Z,Q){G==="inspect"&&(ke=Se=0,Ue+=Z*.015,ne=kt(ne+Q*.011,-1.16,1.16)),G==="pack"&&(Ue=kt(Ue+Z*.007,-.37,.37),ne=kt(ne+Q*.004,-.2,.2))}function ut(){mn(M),Re.clear(),E.dispose(),be(),Xs(),mn(ue?.root),Ui(m),o.dispose(),Ui(_),h.shadow.map?.dispose(),b?.dispose(),T?.dispose(),y?.dispose(),w?.dispose(),l.environment=null,f.dispose(),l.clear();let Z=n.isContextLost();r.dispose(),Z||r.forceContextLoss()}function Bn(Z){return(...Q)=>{Z(...Q),wd(m,e.anisotropy)}}return{showPack:Bn(nn),showShop:Bn(Mt),positionShelf(Z){c.position.y=Z,c.updateMatrixWorld()},packSeal:A,posePack:yt,clear(){De(""),r.clear()},showBinder:Bn(nt),prepareBinder:(Z,Q,xe)=>Re.prepare(Z,Q,xe),binderPrepared:Z=>Re.ready(Z),cancelBinderPreparation:()=>Re.clear(),cardFoot(Z){let Q=z.entries.get(Z);if(!Q?.card.visible)return null;let xe=c.position.z,oe=I/Qe()*xe/(xe-Q.home.z);return _l(Q.home,Q.angle,Q.scale,oe,k,I)},healthAnchor(Z){if(z.relay?.coversHealth(Z))return null;let Q=z.entries.get(Z),xe=Q.card,oe=Y,O=xe.matrixWorld,Ae=xe.visible?pp(dp.map(([zt,Sn])=>{let It=O.elements[10]<0?-.05:.05,Vt=j.set(zt*.775,Sn*1.085,It).applyMatrix4(O).project(c);return[(1+Vt.x)*(oe?.width??k)/2-(oe?.left??0),(1-Vt.y)*(oe?.height??I)/2-(oe?.top??0)]}),O.elements[14]):null,Ne=X?.e.compactPresentation&&X.burstMembers.some(zt=>zt.entry===Q);if(Ne||!xe.visible||X?.e.ko&&X.b===Q&&X.clock.frame.recovery>0){let zt=I/Qe()*14/(14-Q.home.z);return{..._l(Q.home,Q.angle,Q.scale,zt,k,I),width:1.55*zt*Q.scale,depth:Q.home.z,silhouette:Ne?null:Ae}}let{left:Be,right:Dt,bottom:lt,depth:Pt}=Ae;return{x:(Be+Dt)/2,y:lt,width:Dt-Be,depth:Pt,silhouette:Ae}},plinthPosition(){let Z=it.root.localToWorld(j.set(eo.x,eo.y,eo.z)).project(c);return[(1+Z.x)*k/2,(1-Z.y)*F/2]},showCarousel:Bn(et),selectCarousel:Z=>_e.select(Z),dragCarousel:Z=>_e.drag(Z),setTilt(Z,Q){Xt=Z,Qn=Q},captureInspectionOrigin:J,showInspect:Bn(q),revealPack:Bn(L),turnSlot:B,revealFrame:V,location:re,setFoilSweep:pe,showArena:Bn(he),attack:Ct,applySnapshot:pt,showMatchup:Ye,resize:Ze,draw:bn,pick:Ge,hover:Xe,hoverInspect:_t,needsContinuousDraw:Vn,drag:$t,dispose:ut,flip(){return Ue=Math.round(Ue/Math.PI)*Math.PI+Math.PI,ne=-.04,Math.cos(Ue)<0}}}function ME(t,{onCard:e,onTear:n,canTear:i,onTearStart:s,onTearMotion:r,onFlip:a,onCase:o,onHoverCard:l,onPlinthPosition:c,onArenaFrame:f,onSwipe:h,onRevealSwipe:u,onRevealSlot:d,onRevealSweep:p,touchStage:g=matchMedia("(pointer: coarse), (max-width: 700px)"),embeddedInspection:v=!1,shopScroller:m}={}){let _=Sd(),M=new AbortController,x=new Map,E=matchMedia("(max-width: 700px)"),w=matchMedia("(orientation: landscape)"),b,T=0,y=-1/0,S=null,P=-1,k=new IntersectionObserver(L=>{for(let B of L){let V=x.get(B.target);V&&(V.intersecting=B.isIntersecting,V.visible=V.active&&B.isIntersecting)}be()}),F,I,U=null,Y=0,ce=!1,G=0,de=0,Me=0,ae="",Ve=[],Ue=0,ne=0,Se=!1,ke=null,Ee=!1,He=0,it=1,$=[],Pe=!1,K={},ge=!1,R=!0,z=!document.hidden,X=0,ie=0,fe=0,Te=1,ye=1,D=0,C=null,ee=null,ve=!0,we=!1,ue=!1,je=null,me=null,Je=!1,dt=1/0,Le=2048,We=[],at=null,st=null,tt=[],vt=-1;function Et(){let L=document.createElement("canvas");L.style.cssText="touch-action:none;outline-offset:-3px;",L.setAttribute("role","img"),L.setAttribute("aria-label","\u95EA\u5361\u6536\u85CF\u9986\u4E09\u7EF4\u821E\u53F0"),F?.replaceWith(L),L.isConnected||t.append(L),F=L}Et();try{let L=F.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(L){let B=L.getExtension("WEBGL_debug_renderer_info"),V=B?L.getParameter(B.UNMASKED_RENDERER_WEBGL):"",re=L.getParameter(L.MAX_TEXTURE_SIZE),pe=/swiftshader|llvmpipe|software|microsoft basic render/i.test(V)||re<8192;I=yE(F,_,L,pe,g),dt=Math.min(re,L.getParameter(L.MAX_RENDERBUFFER_SIZE)),Le=Math.min(pe?2048:3072,Math.floor(re/1.4)),Je=!0}}catch(L){console.warn("[\u95EA\u5361\u5BF9\u51B3] \u4E09\u7EF4\u821E\u53F0\u4F7F\u7528\u5370\u5237\u6A21\u5F0F",L.message)}I||(Et(),I=d1(F,_,g));let wt=new Set,j=new Map,ze=["id","name","characterName","formPrefix","rarity","seriesId","number","classId","skillName","skillEffect","atk","hp","breaks","isFoil","artLayout","artStatus","artProgress","artUrl","cutoutUrl","sceneSubjectUrl","fallbackPortrait","previewUrl","mystery","revealInk"];function _e(){let L=Ve.map(B=>{let V=ze.map(re=>B[re]);return je?.slots.find(re=>V.every((pe,he)=>pe===re[he]))??V});return(je?.width!==_.tableWidth||L.length!==je.slots.length||L.some((B,V)=>B!==je.slots[V]))&&(je={width:_.tableWidth,slots:L}),je}function Re(L){return JSON.stringify({width:_.tableWidth,slots:L.map(B=>ze.map(V=>B[V]))})}function rt(L,B=0,V){let re=L==="showShop"?[it,Ve,b]:L==="showPack"?[it,$,Pe]:L==="showArena"?[Ve,K]:L==="showInspect"?[Ve[0],tt[0],Se,!!(B&&ke),V]:L==="showCarousel"?[Ve,ne,B,_e()]:L==="showBinder"?[Ve,Ue,_e()]:L==="revealPack"?[Ve,[...wt],tt,Ee,ne]:[Ve];if(I[L](...re),ve=!0,be(),L==="showShop"){let pe=()=>{ge||ae!=="showShop"||(ve=!0,be())};_.ready().then(pe,pe)}}function Ke(){if(ae){rt(ae),ae==="showPack"&&di(0);for(let[L,B]of j)I.revealFrame(L,B);if(ae==="showArena"){for(let L of We)I.applySnapshot(L);at?I.attack(at.e,at):We.length&&I.showMatchup(We.at(-1).matchupPair)}}}function mt(L=!1){ke?.release(),ke?.strike(L),ke=null}function jt(){U?.released&&(U.done=!0,U.resolve?.(),U.resolve=null)}function pn(){jt(),U=null}function Xt(){U?.released?jt():ae==="showPack"&&(yt(),pn())}function Qn(){return g.matches||ke!==null||F.classList.contains("inspection-strike")}function mn(L=!1){if(!b||!Te||!ye)return;if(!m){I.positionShelf(0);return}let{unit:B,top:V,overflow:re}=tM(b,Te,ye),pe=b.mobile?0:b.pitch*B,he=T,Oe=m.scrollTop;T=pe;let Ie=re+"px";if(m.style.getPropertyValue("--shop-shelf-overflow")!==Ie&&m.style.setProperty("--shop-shelf-overflow",Ie),pe&&he&&pe!==he&&!S&&(m.scrollTop=Oe/he*pe),L&&re){S=null;let qe=Ve.findIndex(ft=>ft.id===it);if(qe>=0){let ft=Math.floor(qe/b.columns),pt=((b.rows-1)/2-ft)*b.pitch,Ye=ye/2+(V-pt)*B,Ct=B*b.pitch/2,bt=m.scrollTop;Ye-Ct<bt?m.scrollTop=Ye-Ct:Ye+Ct>bt+ye&&(m.scrollTop=Ye+Ct-ye)}}I.positionShelf(V-m.scrollTop/B),ve=!0,be()}function dr(L){if(!T||!b||b.mobile||b.rows<2||L.ctrlKey||L.metaKey||Math.abs(L.deltaY)<=Math.abs(L.deltaX))return;L.preventDefault();let B=performance.now(),V=B-y>=150;if(y=B,!V||S)return;let re=m.scrollTop/T,pe=Math.sign(L.deltaY),he=Math.round(re),Oe=Math.abs(re-he)*T<1?he+pe:pe>0?Math.ceil(re):Math.floor(re),Ie=kt(Oe,0,b.rows-1);Math.abs(Ie-re)*T<1||(m.scrollTop=Ie*T,mn())}function Xs(L){if(!S)return;let{from:B,to:V,started:re}=S,pe=kt((L-re)/800,0,1),he=1-(1-pe)**3;m.scrollTop=tn(B,V,he)*T,pe===1&&(S=null),mn()}function Un(L=!0){let B=!!(m&&E.matches&&ae==="showShop"),V=B&&w.matches,re=!!b?.mobile!==B||!!b?.short!==V;b=ae==="showShop"?eM(Ve.length,B,V):null,(!b||B)&&(T=0,y=-1/0,S=null),m?.classList.toggle("shop-shelf-scroll",ae==="showShop"),F.style.touchAction=B?"pan-y":"none";let pe=t.getBoundingClientRect();if(Te=pe.width,ye=pe.height,Te<=0||ye<=0){Xt();return}let he=Je&&(ae==="showPack"||ae==="revealPack"&&!Ee),Oe=ae==="showInspect"&&(v||t.closest("#game")?.dataset.view==="inspect"),Ie=Je&&Oe&&!v&&Qn(),qe=ae==="showArena"&&!K.preview;if(Ie||qe){let ut=(t.closest("#game")||document.documentElement).getBoundingClientRect();C={left:pe.left-ut.left,top:pe.top-ut.top,width:ut.width,height:ut.height}}else C=null;F.classList.toggle("battle-viewport",qe),F.classList.toggle("inspection-viewport",Ie);for(let ut of["left","top","width","height"])if(C){let Bn=C[ut]*(ut==="left"||ut==="top"?-1:1);F.style.setProperty(ut,Bn+"px")}else F.style.removeProperty(ut);D=he?Math.round(kt(ye*.14,56,104)):0,F.style.setProperty("--stage-light-outset",`${D}px`);let ft=C?.width??Te,pt=C?.height??ye+2*D,Ye=!g.matches||Oe,Ct=ae==="showCarousel"||ae==="revealPack"&&Ee,bt=Ct||ae==="showArena"&&K.preview,fn=Math.min(Math.max(1.6,(devicePixelRatio||1)*1.2),Ye?g.matches?2.25:3.5:bt||qe?2.25:1.5,Math.max(1,Math.sqrt(5e6/(ft*pt))),dt/Math.max(ft,pt)),An=Math.min(Te*.9,ye*.66)*fn,bn=Se?An:Math.min(Te*.8,ye*.65)*fn,Vn=Ct?An:Math.min(Te*.34,ye*.42)*fn,Ge=Ye?kt(Math.ceil(bn*1.8/256)*256,1024,Le):512,_t=Ye?kt(Math.ceil(Vn*1.5/128)*128,768,Math.min(1024,Le)):bt?Ct?1280:1024:qe?1024:384,Xe=ae==="showInspect"?Ge>_.detailWidth:_t>_.tableWidth;_.detailWidth=Ge,_.tableWidth=_t;let $t=[Te,ye,fn,D,C?.left,C?.top,C?.width,C?.height,Ye];(!ee||$t.some((ut,Bn)=>ut!==ee[Bn]))&&(ee=$t,I.resize(Te,ye,fn,D,C,Ye),ve=!0,be()),L&&((Xe||re)&&ae&&ae!=="showPack"&&Ke(),mn(re))}function di(L){Me+=L;let B=+!!(U&&U.returningAt===void 0),V=(he,Oe)=>kt(he+(Oe?1:-1)*L/.3,0,1);de=V(de,B),U||(G=V(G,Number(ce)));let re=1-Zt(de),pe=Zt(G);I.posePack({...Ed(Me,re*(1-pe)),inspection:pe,free:re})}function se(){return we&&!ve&&!U&&ae!=="revealPack"&&(ae!=="showArena"||K.preview)}function be(){if(ge||X||!z)return;let L=!ue&&[...x.values()].some(B=>B.visible);!R||Te<1||ye<1||!ae||!L&&(se()||ve===!1&&I.needsContinuousDraw?.(!1)===!1)||(X=requestAnimationFrame(De))}function De(L){if(X=0,ge)return;if(be(),z&&!ue&&x.size){let Ie=L/1e3;if(Ie<P||Ie-P>=1/24){for(let qe of x.values())qe.visible&&qe.paint(Ie);P=Ie}}if(!z||!R||Te<1||ye<1||!ae||se()){fe=0;return}if(g.matches){if(fe&&L+1<ie)return;ie=fe?Math.max(ie+1e3/60,L):L+1e3/60}let B=fe?Math.min(.2,(L-fe)/1e3):.016;fe=L,Xs(L);let V=U,re=V?.released&&!V.done?Math.min(B,.055):B;ae==="showPack"&&(di(B),me&&V?.pose.direction&&(V.pose=Y0(V.pose,V.origin,me.lastX,me.lastY,I.packSeal(Te,ye))));let pe=V?.pose??null;if(V?.released){let Ie=V.unzipMs?kt((L-V.releasedAt)/V.unzipMs,0,1):1,qe=la(V.rank??Y).burst;Ie===1&&(V.burstAge=(V.burstAge??0)+re),Ie===1&&V.confirmedAt!==void 0&&(!qe||V.burstAge>=qe.hold)&&(V.exitAge=(V.exitAge??0)+re);let pt=V.done?1:kt((V.exitAge??0)/$0,0,1);pe={...V.pose,progress:tn(V.pose.progress,1,Zt(Ie)),strength:tn(V.pose.strength,1,Zt(Ie)),burstAge:V.burstAge,exit:pt}}else if(V?.returningAt!==void 0){let qe=(1-kt((L-V.returningAt)/300,0,1))**3;pe={...V.pose,progress:V.pose.progress*qe,strength:V.pose.strength*qe}}else V?.sounding&&L-V.lastMotion>70&&(r?.(0,V.pose.progress),V.sounding=!1);let he=at;if(st){let Ie=K.relayFormation;Ie.progress=Math.min(1,Ie.progress+re/st.seconds)}if(he){let Ie=he.contactTime,qe=Math.min(he.duration,he.elapsed+re*1e3);if(he.contact=!he.impacted&&qe>=Ie,he.elapsed=he.contact?Ie:qe,he.frame=Ig(he.elapsed,he.duration,he.stop,he.timing,Ie),he.e.awakening&&he.elapsed>=he.timing.leapTime&&K.relayFormation){let ft=K.relayFormation;he.entered||(he.entered=!0,he.e.entryFrom&&ft.retire(he.e.entryFrom)),ft.progress=he.frame.awakeningMotion}he.e.ko&&(he.frame.burst=dM(he.frame.recovery)),!he.launched&&he.elapsed>=he.launchTime&&(he.launched=!0,he.onLaunch?.()),he.contact&&(he.impacted=!0,he.onImpact()),he.e.ko&&!he.koReleased&&he.frame.recovery>0&&(he.koReleased=!0,he.onKnockoutRelease?.())}ae==="showInspect"&&C&&!Qn()&&Un(!1);let Oe=null;if(ke&&(Oe=y_(ke,B,!1)),pe&&(pe={...pe,rank:V.rank??Y}),I.draw(Te,ye,re,!1,pe,Oe),Oe?.travel===1&&ke.release(),Oe&&v1(Oe.edgeAge)&&ke.strike(!0),Oe?.flip===1&&mt(!0),ve=!1,ae==="showArena"&&!K.preview&&f?.(I.cardFoot,I.healthAnchor,Te,ye),st&&K.relayFormation.progress===1){let{complete:Ie}=st;st=null,Ie()}if(he&&he===at&&((he.e.awakening||he.prelude&&!he.stripDone)&&(he.onCastFrame?.(he.frame,I.cardFoot),he.stripDone=he.frame.castExit===1),he.contact=!1,he.frame.t===1&&(We.push(he.e),at=null,he.e.ko&&!he.e.awakeningEntry&&K.relayFormation?.retire(he.e.target)?(st={complete:he.onComplete,seconds:he.relaySeconds},he.onRelay?.()):he.onComplete())),ae==="showBinder"&&c){let[Ie,qe]=I.plinthPosition(Te,ye);c(Math.round(Ie),Math.round(qe))}pe?.exit===1&&!V.done?jt():V?.returningAt!==void 0&&!pe.strength&&pn(),ae==="revealPack"&&(Ve.length===1||Ee)&&!wt.size&&d&&(He+=Math.min(B,.055),He>=.3&&d(0)),ve=!!(U||ke||at||st||S||ue||I.needsContinuousDraw?.(!1)||[...x.values()].some(Ie=>Ie.visible))}let le=M.signal;function Ce(L){let B=(ae==="showInspect"&&C?t:F).getBoundingClientRect();return[L.clientX-B.left,L.clientY-B.top]}function Qe(L,B){if(ae==="showPack"){let re=!U&&L>=0&&B>=0?I.packSeal(Te,ye):null;Ze()&&md(re,L,B)?F.style.cursor="grab":F.style.cursor=pd(re,L,B)?"pointer":"";return}if(ae==="revealPack"||ae==="showArena"&&K.preview){F.style.cursor=L>=0&&B>=0&&I.pick(L,B)>=0?"pointer":"";return}let V=I.hover?.(L,B)??-1;I.needsContinuousDraw?.(!1)&&(ve=!0,be()),V!==vt&&(vt=V,(ae==="showBinder"||ae==="showCarousel")&&V>=0&&l?.(V))}function Ze(){return n&&(i?.()??!0)}function xt(L,B){if(!U&&!Ze())return;let V=I.packSeal(Te,ye);if(!U){let qe=md(V,L,B,me.lastX,me.lastY);if(!qe)return;U={origin:qe,pose:{progress:0,direction:0,strength:0,exit:0},lastMotion:performance.now()},F.style.cursor="grabbing",s?.()}let re=U.pose;U.pose=Y0(U.pose,U.origin,L,B,V);let{progress:pe}=U.pose,he=re.direction&&U.pose.strength?pe-re.progress:0,Oe=performance.now(),Ie=he*260/Math.max(8,Oe-U.lastMotion);r?.(Ie,pe),U.sounding=Ie>.02,U.lastMotion=Oe}async function nt(L){r?.(0,1),L.released=!0,L.releasedAt=performance.now(),L.unzipMs=340*(1-L.pose.progress),L.pose.direction||=1,F.style.cursor="",(!R||!z)&&jt();try{await n()}finally{if(U===L)if(!L.done&&!L.confirmedAt){let B=L.unzipMs?Zt(kt((performance.now()-L.releasedAt)/L.unzipMs,0,1)):1;L.pose.progress=tn(L.pose.progress,1,B),L.pose.strength=tn(L.pose.strength,1,B),L.released=!1,nn()}else pn()}}function et(L,B){let{id:V,max:re}=me,{origin:pe,pose:he}=U,Oe=re<=8&&!he.direction&&md(pe.seal,L,B);me=null,F.hasPointerCapture(V)&&F.releasePointerCapture(V),Ze()&&(Oe||he.strength>0&&he.progress===1)?nt(U):nn()}function nn(){r?.(0,0),F.style.cursor="",!U?.pose.strength||!R||!z?pn():U.returningAt=performance.now()}function yt(){let L=me;L&&(me=null,F.hasPointerCapture(L.id)&&F.releasePointerCapture(L.id),L.sweeping&&p?.(!1),ae==="showCarousel"&&I.selectCarousel(ne),ae==="showPack"&&U&&!U.released&&nn())}function Mt(L,B,V){let re=B-L.lastX,pe=V-L.lastY,he=Math.max(1,Math.ceil(Math.hypot(re,pe)/Math.max(12,Te/30)));for(let Oe=1;Oe<=he;Oe++){let Ie=L.lastX+re*Oe/he,qe=L.lastY+pe*Oe/he;if(Ie<0||Ie>=Te||qe<D||qe>=ye+D)continue;let ft=I.pick(Ie,qe);ft>=0&&!wt.has(ft)&&d?.(ft)&&(L.flipped=!0)}}function A(L){if(L.button!==0||me||U||ke)return;let[B,V]=Ce(L);V<D||V>=D+ye||(me={id:L.pointerId,x:B,y:V,lastX:B,lastY:V,max:0},ae==="showInspect"&&(me.onInspectCard=I.pick(B,V)===0),F.setPointerCapture(L.pointerId),me.sweeping=ae==="revealPack"&&!Ee&&L.pointerType==="mouse",me.sweeping&&(p?.(!0),Mt(me,B,V)),ae==="showPack"&&(xt(B,V),me.packBody=!U&&pd(I.packSeal(Te,ye),B,V)))}t.addEventListener("pointerdown",L=>{L.target===t&&F.classList.contains("inspection-viewport")&&A(L)},{signal:le});function H(){F.addEventListener("pointerdown",A,{signal:le}),F.addEventListener("pointermove",B=>{if(!me&&ae==="showInspect")return;let[V,re]=Ce(B);if(!me){Qe(V,re);return}if(me.id===B.pointerId){if(me.max=Math.max(me.max,Math.hypot(V-me.x,re-me.y)),me.sweeping)Mt(me,V,re);else if(ae==="showPack")(V!==me.lastX||re!==me.lastY)&&xt(V,re),!U&&me.packBody&&me.max>6&&I.drag(V-me.lastX,re-me.lastY);else if(ae==="showCarousel"){let pe=V-me.x;if(Math.abs(pe)>Math.abs(re-me.y)){let he=pe>0?ne===0:ne===Ve.length-1;I.dragCarousel(kt(pe/(Te*.42),-1,1)*(he?.45:1))}}else ae==="revealPack"&&Ee||I.drag(V-me.lastX,re-me.lastY);me.lastX=V,me.lastY=re}},{signal:le}),F.addEventListener("pointerup",B=>{if(!me||B.pointerId!==me.id)return;let[V,re]=Ce(B),pe=me;if(ae==="showPack"&&(V!==pe.lastX||re!==pe.lastY)&&xt(V,re),ae==="showPack"&&U){pe.max=Math.max(pe.max,Math.hypot(V-pe.x,re-pe.y)),et(V,re);return}if(pe.sweeping&&(Mt(pe,V,re),p?.(!1)),me=null,F.hasPointerCapture(B.pointerId)&&F.releasePointerCapture(B.pointerId),ae==="showPack"){pe.packBody&&Math.max(pe.max,Math.hypot(V-pe.x,re-pe.y))<=8&&pd(I.packSeal(Te,ye),V,re)&&(ce=!ce);return}if(pe.flipped)return;let he=Math.abs(V-pe.x),Oe=Math.abs(re-pe.y),Ie=he>=Math.max(30,Te*.08)&&he>Oe*1.25;if(ae==="showCarousel"){if(I.selectCarousel(ne),Ie){h?.(V<pe.x?1:-1);return}}else if(ae==="revealPack"&&Ee&&Ie){u?.(V<pe.x?1:-1);return}if(Math.max(pe.max,Math.hypot(he,Oe))<=10){if(ae==="showInspect"){!ke&&!j.size&&pe.onInspectCard&&I.pick(V,re)===0&&a?.(I.flip());return}let qe=I.pick(V,re);qe>=0?e?.(qe):qe===-2&&ae==="showBinder"&&o?.()}},{signal:le}),F.addEventListener("pointerleave",()=>{U||Qe(-1,-1)},{signal:le});let L=B=>{me?.id===B.pointerId&&yt()};F.addEventListener("lostpointercapture",L,{signal:le}),F.addEventListener("pointercancel",L,{signal:le}),F.addEventListener("webglcontextlost",B=>{ge||!Je||(B.preventDefault(),yt(),jt(),Je=!1,dt=1/0,Le=2048,I.dispose(),Et(),I=d1(F,_,g),ee=null,Un(),Ke(),H())},{signal:le})}H(),m?.addEventListener("wheel",dr,{signal:le,passive:!1}),m?.addEventListener("scroll",()=>{b&&mn()},{signal:le,passive:!0});let J=t.closest("#game")??t;J.addEventListener("pointermove",L=>{ae!=="showInspect"||!I.hoverInspect||me||L.pointerType==="touch"||(L.buttons||L.target.closest("dialog[open]")?I.hoverInspect():I.hoverInspect(...Ce(L)))},{signal:le,passive:!0}),J.addEventListener("pointerleave",()=>{ae==="showInspect"&&I.hoverInspect?.()},{signal:le}),window.addEventListener("pointerup",L=>{if(L.target===F||me?.id!==L.pointerId||!U)return;let[B,V]=Ce(L);(B!==me.lastX||V!==me.lastY)&&xt(B,V),me.max=Math.max(me.max,Math.hypot(B-me.x,V-me.y)),et(B,V)},{signal:le,capture:!0});let q=new ResizeObserver(()=>Un());q.observe(t);let N=new IntersectionObserver(L=>{R=L.some(B=>B.isIntersecting),R||Xt(),fe=0,be()});N.observe(t),document.addEventListener("visibilitychange",()=>{z=!document.hidden,fe=0,z||Xt(),z?be():(cancelAnimationFrame(X),X=0)},{signal:le}),Un(),be();function te(L,B,V,re=0,pe){if(ge)return;ve=!0;let he=L==="showShop"&&(ae===L?it!==V:E.matches);if((ae!==L||Ve!==B)&&(He=0),(L!==ae||ae==="showPack"||L==="showInspect"&&re)&&yt(),pn(),ce=!1,G=de=Me=0,wt.clear(),j.clear(),L!==ae&&(fe=0),(L!=="showInspect"||L!==ae||re||Ve[0]?.id!==B[0]?.id||V===0)&&mt(),L==="showInspect"){if(tt=[V],re){let Oe,Ie,qe=new Promise(pt=>{Oe=pt}),ft=new Promise(pt=>{Ie=pt});ke={direction:re,elapsed:null,centered:qe,release:Oe,impact:ft,strike:Ie}}}else if(L==="revealPack"){let Oe=L===ae&&Ve.length===B.length&&Ve.every((Ie,qe)=>Ie.id===B[qe]?.id);for(let Ie of V)wt.add(Ie);Oe||(tt=B.map((Ie,qe)=>!wt.has(qe)&&fr(Ie)&&Ie.foilRevealMode==="reversal"?0:1))}else tt=[];L!==ae&&(vt=-1),ae=L,Ve=g.matches&&["showArena","showCarousel","revealPack"].includes(L)?B.map(Oe=>({...Oe,compactArtwork:"display",previewUrl:void 0})):B,(L==="showPack"||L==="showShop")&&(it=V),L==="showBinder"&&(Ue=V),L==="showCarousel"&&(ne=V),at=st=null,L==="showArena"&&(We=[]),Un(!1),rt(L,re,pe),mn(he),L==="showPack"&&di(0),!Je&&Te>0&&ye>0&&!ke&&I.draw(Te,ye,0,!1)}return{get renderer(){return Je?"webgl":"canvas"},ready:()=>_.ready(),setCatalogOverlay(L,B=!1){we=L,ue=B,ve=!!(L||B),fe=0,be()},thumbnail(L,B,V){let re=cn(L);if(L.mystery||re===0||re<3&&!L.isFoil)return _.sheet("front",L,B,void 0,V);let pe=ms(L.id),he=!1,Oe=!0,Ie=_.sheet("front",L,B,()=>pt(performance.now()/1e3,!0),V),qe=$n(Ie.canvas.width,Ie.canvas.height),ft=qe.getContext("2d",{alpha:!1});ft.scale(qe.width/640,qe.height/896);function pt(bt,fn=!1){if(!Oe)return;let An=re>=3||ku(bt,pe)>=0;!An&&!he&&!fn||(Ie.drawPaper(ft,0,0,bt),he=An)}function Ye(){k.unobserve(qe),x.delete(qe),Ie.dispose()}pt(performance.now()/1e3,!0);let Ct={active:!0,intersecting:!1,visible:!1,paint:pt,release:Ye};return x.set(qe,Ct),k.observe(qe),{canvas:qe,snapshot:Ie.snapshot,dispose:Ye,setActive(bt){Oe=Ct.active=bt,Ct.visible=bt&&Ct.intersecting,bt&&(k.unobserve(qe),k.observe(qe),be())}}},captureInspectionOrigin(L,B){I.captureInspectionOrigin(L,B)},showBinder:(L=[],B=0)=>te("showBinder",L,B),prepareBinder(L,B=!1){return ge||ae!=="showBinder"?Promise.resolve(!1):I.prepareBinder?.(L,Re(L),B)??Promise.resolve(!0)},binderPrepared(L){return!ge&&(I.binderPrepared?.(Re(L))??!0)},cancelBinderPreparation(){I.cancelBinderPreparation?.()},showCarousel:(L,B,V)=>te("showCarousel",L,B,V),selectCarousel(L){ae==="showCarousel"&&(ne=L,I.selectCarousel(L))},prepareInspect(L){let B=Je?"webgl":"canvas",V=Je?cn(L)>=2?"layers":"webgl-front":"inspect-front",re=_.sheet(V,L,_.detailWidth);return{renderer:B,sheet:re,ready:re.ready?.()}},inspectionCentered(){return ke?.centered},inspectionImpact(){return ke?.impact},showInspect(L,B=1,V=!1,re=0,pe){Se=V,te("showInspect",[L],B,re,pe)},setTilt(L,B){I.setTilt(L,B)},showPack(L=1,B=1,V=0,re=!1){Y=V,Pe=re,$=Array.isArray(B)?B.map(Number).filter(pe=>Number.isInteger(pe)&&pe>=1&&pe<=4).slice(0,4):Array(kt(Math.trunc(Number(B)||1),1,5)-1).fill(L),te("showPack",[],L)},showShop:(L,B)=>te("showShop",B,L),openSeal(){if(!(ae!=="showPack"||me||U||!Ze()))return U={pose:{progress:0,direction:1,strength:0,exit:0}},nt(U)},tearPack(L){let B=U;return!B?.released||B.done?Promise.resolve():(B.rank=Math.max(0,...L.map(cn)),B.confirmedAt=performance.now(),new Promise(V=>{B.resolve=V}))},clear(){mt(),!ge&&(yt(),pn(),wt.clear(),j.clear(),ae="",Ve=[],We=[],at=null,tt=[],vt=-1,(D||C||b)&&Un(!1),I.clear())},revealPack(L,B=[],V=!1,re=B.at(-1)??0){Ee=V,ne=re??0,te("revealPack",L,B)},selectReveal(L){ae!=="revealPack"||!Ee||!wt.has(L)||(ne=L,I.selectCarousel(L))},turnSlot(L,B=!1,V=!1){wt.add(L),Ee&&(ne=L),I.turnSlot(L,B,V)},location(L){return I.location(L)},revealFrame(L,B){B?j.set(L,B):j.delete(L),tt[L]=B?.sweep??1,I.revealFrame(L,B)},setFoilSweep(L,B){if(ge||ae!=="showInspect"&&ae!=="revealPack"||!Ve[L]?.isFoil)return;let V=kt(B,0,1);tt[L]=V,I.setFoilSweep(L,V)},flip(){if(!ke){let L=I.flip();a?.(L)}},showArena(L,B={}){K=!B.preview&&ja(B.mode)?{...B,relayFormation:hM(L)}:B,te("showArena",L)},setArenaCompact(L){ae!=="showArena"||K.compact===L||(K={...K,compact:L},Un(!1),Ke())},attack(L,{duration:B,speed:V=1,onCastFrame:re,onLaunch:pe,onImpact:he,onKnockoutRelease:Oe,onRelay:Ie,onComplete:qe}){if(K.compact){let bn=t.getBoundingClientRect();(Te!==bn.width||ye!==bn.height)&&Un(!1)}let ft=L.stop/V,pt=L.awakening&&cM(V,!1);B=pt?.duration??B;let Ye=pt?.contactTime??(L.ko?310/V:B*yn),Ct=pt?.launchTime??Ye*vi/yn,bt=L.type==="assist"?.3/V:.3;if(L.type==="assist"){let bn=B-Ye,Vn=L.ko?bt*1e3:0,Ge=Math.min(bn,L.readTime/V-Vn);ft*=Ge/bn,B=Ye+Ge}let fn=pt||fM(L,V),An=pt?0:Math.max(0,fn.release-Ct);pt||(fn.prelude=An),at={e:L,duration:B,stop:ft,contactTime:Ye,launchTime:Ct,prelude:An,timing:fn,relaySeconds:bt,elapsed:-An,frame:Ig(-An,B,ft,fn,Ye),onCastFrame:re,onLaunch:pe,impacted:!1,contact:!1,koReleased:!1,onImpact:he,onKnockoutRelease:Oe,onRelay:Ie,onComplete:qe},I.attack(L,at)},dispose(){if(mt(),!ge){ge=!0,yt(),pn(),M.abort(),cancelAnimationFrame(X),q.disconnect(),N.disconnect();for(let L of x.values())L.release();k.disconnect(),I.dispose(),_.dispose(),F.remove()}}}}return W_(_E);})();

HoloStage.catalogPrintRevision="960627d836868937ff4bd1f783e0e3d84e8df6558ba70a74a1cf2303992e060c";

/*! 嘶啦！闪卡对决 | Three.js r176 | see scene-LICENSE.txt | rebuild with npm ci && npm run build in scene/ */
var HoloStage=(()=>{var Rp=Object.defineProperty;var D_=Object.getOwnPropertyDescriptor;var k_=Object.getOwnPropertyNames;var F_=Object.prototype.hasOwnProperty;var U_=(t,e)=>{for(var n in e)Rp(t,n,{get:e[n],enumerable:!0})},B_=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of k_(e))!F_.call(t,s)&&s!==n&&Rp(t,s,{get:()=>e[s],enumerable:!(i=D_(e,s))||i.enumerable});return t};var N_=t=>B_(Rp({},"__esModule",{value:!0}),t);var pE={};U_(pE,{PackRevealChoreographer:()=>Sp,arenaSlots:()=>df,battleCasts:()=>wg,battlePresentation:()=>aM,casterDescription:()=>F2,casterSpecialistDescription:()=>U2,classNames:()=>Gi,configureSeries:()=>_1,createPackPreview:()=>Hy,createRevealOverlay:()=>P_,createStage:()=>dE,curseDescription:()=>N2,curseSpecialistWeaken:()=>B2,isDoubleReveal:()=>r1,isFoilReveal:()=>ar,isNewReveal:()=>la,isTeamMode:()=>$a,matchup:()=>yl,rollFoilStat:()=>ka,runeBreakMs:()=>zg,smallArtwork:()=>J0,teamBondProgress:()=>xg,teamBonds:()=>qy});var Pp=new Map;function _1(t=[]){Pp.clear();for(let e of t)Pp.set(Number(e.id),e)}function b1(t){return Pp.get(Number(t))||{id:t,name:["\u65E5\u5E38\u4E0E\u5FAE\u5149","\u534E\u5F69\u793C\u88C5","\u5F02\u754C\u6B66\u88C5","\u4E56\u79BB\u4E0E\u79D8\u85CF"][(t-1)%4],accent:["#f5b800","#e6324b","#2b66ff","#e62e8a"][(t-1)%4],coverUrl:`./assets/street/series-${(t-1)%4+1}.png`}}var rv=0,xm=1,av=2;var ym=1,Eh=2,js=3,Ts=0,Ci=1,ln=2,Ps=0,As=1,vi=2,Mm=3,_m=4,Ch=5,Es=100,ov=101,lv=102,cv=103,fv=104,Rh=200,zo=201,hv=202,uv=203,jf=204,Jf=205,dv=206,pv=207,mv=208,gv=209,vv=210,xv=211,yv=212,Mv=213,_v=214,Ph=0,Ih=1,Lh=2,va=3,Dh=4,kh=5,Fh=6,Uh=7,bm=0,bv=1,Sv=2,Is=0,Bh=1,Nh=2,Oh=3,zh=4,Vh=5,Gh=6,Hh=7;var Sm=300,Ta=301,Aa=302,Wh=303,qh=304,Mc=306,gr=1e3,Vr=1001,Qf=1002,Ui=1003,wv=1004;var _c=1005;var si=1006,Xh=1007;var ls=1008;var Ls=1009,wm=1010,Tm=1011,Vo=1012,$h=1013,qr=1014,Ds=1015,Bi=1016,Yh=1017,Kh=1018,Go=1020,Am=35902,Em=1021,Cm=1022,Ni=1023,Ao=1026,Ho=1027,Zh=1028,jh=1029,Rm=1030,Jh=1031;var Qh=1033,bc=33776,Sc=33777,wc=33778,Tc=33779,eu=35840,tu=35841,nu=35842,iu=35843,su=36196,ru=37492,au=37496,ou=37808,lu=37809,cu=37810,fu=37811,hu=37812,uu=37813,du=37814,pu=37815,mu=37816,gu=37817,vu=37818,xu=37819,yu=37820,Mu=37821,Ac=36492,_u=36494,bu=36495,Pm=36283,Su=36284,wu=36285,Tu=36286;var Gl=2300,eh=2301,Zf=2302,sm=2400,rm=2401,am=2402;var Tv=3200,Av=3201;var Im=0,Ev=1,ks="",on="srgb",vr="srgb-linear",Hl="linear",pn="srgb";var ga=7680;var om=519,Cv=512,Rv=513,Pv=514,Lm=515,Iv=516,Lv=517,Dv=518,kv=519,lm=35044,Oi=35048;var Dm="300 es",Ws=2e3,Wl=2001;var xr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],S1=1234567,wo=Math.PI/180,Eo=180/Math.PI;function Ea(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mi[t&255]+mi[t>>8&255]+mi[t>>16&255]+mi[t>>24&255]+"-"+mi[e&255]+mi[e>>8&255]+"-"+mi[e>>16&15|64]+mi[e>>24&255]+"-"+mi[n&63|128]+mi[n>>8&255]+"-"+mi[n>>16&255]+mi[n>>24&255]+mi[i&255]+mi[i>>8&255]+mi[i>>16&255]+mi[i>>24&255]).toLowerCase()}function Xt(t,e,n){return Math.max(e,Math.min(n,t))}function km(t,e){return(t%e+e)%e}function O_(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function z_(t,e,n){return t!==e?(n-t)/(e-t):0}function Ol(t,e,n){return(1-n)*t+n*e}function V_(t,e,n,i){return Ol(t,e,1-Math.exp(-n*i))}function G_(t,e=1){return e-Math.abs(km(t,e*2)-e)}function H_(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function W_(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function q_(t,e){return t+Math.floor(Math.random()*(e-t+1))}function X_(t,e){return t+Math.random()*(e-t)}function $_(t){return t*(.5-Math.random())}function Y_(t){t!==void 0&&(S1=t);let e=S1+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function K_(t){return t*wo}function Z_(t){return t*Eo}function j_(t){return(t&t-1)===0&&t!==0}function J_(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Q_(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function eb(t,e,n,i,s){let r=Math.cos,a=Math.sin,o=r(n/2),l=a(n/2),c=r((e+i)/2),f=a((e+i)/2),h=r((e-i)/2),u=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":t.set(o*f,l*h,l*u,o*c);break;case"YZY":t.set(l*u,o*f,l*h,o*c);break;case"ZXZ":t.set(l*h,l*u,o*f,o*c);break;case"XZX":t.set(o*f,l*p,l*d,o*c);break;case"YXY":t.set(l*d,o*f,l*p,o*c);break;case"ZYZ":t.set(l*p,l*d,o*f,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function So(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Ti(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Wo={DEG2RAD:wo,RAD2DEG:Eo,generateUUID:Ea,clamp:Xt,euclideanModulo:km,mapLinear:O_,inverseLerp:z_,lerp:Ol,damp:V_,pingpong:G_,smoothstep:H_,smootherstep:W_,randInt:q_,randFloat:X_,randFloatSpread:$_,seededRandom:Y_,degToRad:K_,radToDeg:Z_,isPowerOfTwo:j_,ceilPowerOfTwo:J_,floorPowerOfTwo:Q_,setQuaternionFromProperEuler:eb,normalize:Ti,denormalize:So},Ue=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Xt(this.x,e.x,n.x),this.y=Xt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Xt(this.x,e,n),this.y=Xt(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class t{constructor(e,n,i,s,r,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=n,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],d=i[5],p=i[8],m=s[0],v=s[3],g=s[6],_=s[1],y=s[4],x=s[7],A=s[2],w=s[5],b=s[8];return r[0]=a*m+o*_+l*A,r[3]=a*v+o*y+l*w,r[6]=a*g+o*x+l*b,r[1]=c*m+f*_+h*A,r[4]=c*v+f*y+h*w,r[7]=c*g+f*x+h*b,r[2]=u*m+d*_+p*A,r[5]=u*v+d*y+p*w,r[8]=u*g+d*x+p*b,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return n*a*f-n*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=f*a-o*c,u=o*l-f*r,d=c*r-a*l,p=n*h+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=h*m,e[1]=(s*c-f*i)*m,e[2]=(o*i-s*a)*m,e[3]=u*m,e[4]=(f*n-s*l)*m,e[5]=(s*r-o*n)*m,e[6]=d*m,e[7]=(i*l-c*n)*m,e[8]=(a*n-i*r)*m,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Ip.makeScale(e,n)),this}rotate(e){return this.premultiply(Ip.makeRotation(-e)),this}translate(e,n){return this.premultiply(Ip.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ip=new Ht;function Fm(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Co(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Fv(){let t=Co("canvas");return t.style.display="block",t}var w1={};function Ec(t){t in w1||(w1[t]=!0,console.warn(t))}function Uv(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function Bv(t){let e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Nv(t){let e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var T1=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),A1=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tb(){let t={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pn&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pn&&(s.r=To(s.r),s.g=To(s.g),s.b=To(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ks?Hl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[vr]:{primaries:e,whitePoint:i,transfer:Hl,toXYZ:T1,fromXYZ:A1,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:i,transfer:pn,toXYZ:T1,fromXYZ:A1,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),t}var jt=tb();function mr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function To(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var co,th=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{co===void 0&&(co=Co("canvas")),co.width=e.width,co.height=e.height;let s=co.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=co}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Co("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mr(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(mr(n[i]/255)*255):n[i]=mr(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nb=0,Ro=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nb++}),this.uuid=Ea(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lp(s[a].image)):r.push(Lp(s[a]))}else r=Lp(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function Lp(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?th.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ib=0,Ai=class t extends xr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Vr,s=Vr,r=si,a=ls,o=Ni,l=Ls,c=t.DEFAULT_ANISOTROPY,f=ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ib++}),this.uuid=Ea(),this.name="",this.source=new Ro(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isTextureArray=e.isTextureArray,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gr:e.x=e.x-Math.floor(e.x);break;case Vr:e.x=e.x<0?0:1;break;case Qf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gr:e.y=e.y-Math.floor(e.y);break;case Vr:e.y=e.y<0?0:1;break;case Qf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ai.DEFAULT_IMAGE=null;Ai.DEFAULT_MAPPING=Sm;Ai.DEFAULT_ANISOTROPY=1;var hn=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],p=l[9],m=l[2],v=l[6],g=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-m)<.01&&Math.abs(p-v)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+m)<.1&&Math.abs(p+v)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(c+1)/2,x=(d+1)/2,A=(g+1)/2,w=(f+u)/4,b=(h+m)/4,T=(p+v)/4;return y>x&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=b/i):x>A?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=T/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=b/r,s=T/r),this.set(i,s,r,n),this}let _=Math.sqrt((v-p)*(v-p)+(h-m)*(h-m)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(v-p)/_,this.y=(h-m)/_,this.z=(u-f)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Xt(this.x,e.x,n.x),this.y=Xt(this.y,e.y,n.y),this.z=Xt(this.z,e.z,n.z),this.w=Xt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Xt(this.x,e,n),this.y=Xt(this.y,e,n),this.z=Xt(this.z,e,n),this.w=Xt(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nh=class extends xr{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth?i.depth:1,this.scissor=new hn(0,0,e,n),this.scissorTest=!1,this.viewport=new hn(0,0,e,n);let s={width:e,height:n,depth:this.depth};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},i);let r=new Ai(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new Ro(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends nh{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},ql=class extends Ai{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Ui,this.minFilter=Ui,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ih=class extends Ai{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Ui,this.minFilter=Ui,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cs=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],u=r[a+0],d=r[a+1],p=r[a+2],m=r[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=f,e[n+3]=h;return}if(o===1){e[n+0]=u,e[n+1]=d,e[n+2]=p,e[n+3]=m;return}if(h!==m||l!==u||c!==d||f!==p){let v=1-o,g=l*u+c*d+f*p+h*m,_=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let A=Math.sqrt(y),w=Math.atan2(A,g*_);v=Math.sin(v*w)/A,o=Math.sin(o*w)/A}let x=o*_;if(l=l*v+u*x,c=c*v+d*x,f=f*v+p*x,h=h*v+m*x,v===1-o){let A=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=A,c*=A,f*=A,h*=A}}e[n]=l,e[n+1]=c,e[n+2]=f,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[n]=o*p+f*h+l*d-c*u,e[n+1]=l*p+f*u+c*h-o*d,e[n+2]=c*p+f*d+o*u-l*h,e[n+3]=f*p-o*h-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),h=o(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"YZX":this._x=u*f*h+c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h-u*d*p;break;case"XZY":this._x=u*f*h-c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],f=n[6],h=n[10],u=i+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-n;return this._w=d*a+n*this._w,this._x=d*i+n*this._x,this._y=d*s+n*this._y,this._z=d*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),h=Math.sin((1-n)*f)/c,u=Math.sin(n*f)/c;return this._w=a*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(E1.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(E1.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*n-r*s),h=2*(r*i-a*n);return this.x=n+l*c+a*h-o*f,this.y=i+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Xt(this.x,e.x,n.x),this.y=Xt(this.y,e.y,n.y),this.z=Xt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Xt(this.x,e,n),this.y=Xt(this.y,e,n),this.z=Xt(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Dp.copy(this).projectOnVector(e),this.sub(Dp)}reflect(e){return this.sub(Dp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dp=new G,E1=new Cs,Xs=class{constructor(e=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(bs.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(bs.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=bs.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bs):bs.fromBufferAttribute(r,a),bs.applyMatrix4(e.matrixWorld),this.expandByPoint(bs);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_f.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_f.copy(i.boundingBox)),_f.applyMatrix4(e.matrixWorld),this.union(_f)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bs),bs.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pl),bf.subVectors(this.max,Pl),fo.subVectors(e.a,Pl),ho.subVectors(e.b,Pl),uo.subVectors(e.c,Pl),Fr.subVectors(ho,fo),Ur.subVectors(uo,ho),ua.subVectors(fo,uo);let n=[0,-Fr.z,Fr.y,0,-Ur.z,Ur.y,0,-ua.z,ua.y,Fr.z,0,-Fr.x,Ur.z,0,-Ur.x,ua.z,0,-ua.x,-Fr.y,Fr.x,0,-Ur.y,Ur.x,0,-ua.y,ua.x,0];return!kp(n,fo,ho,uo,bf)||(n=[1,0,0,0,1,0,0,0,1],!kp(n,fo,ho,uo,bf))?!1:(Sf.crossVectors(Fr,Ur),n=[Sf.x,Sf.y,Sf.z],kp(n,fo,ho,uo,bf))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},cr=[new G,new G,new G,new G,new G,new G,new G,new G],bs=new G,_f=new Xs,fo=new G,ho=new G,uo=new G,Fr=new G,Ur=new G,ua=new G,Pl=new G,bf=new G,Sf=new G,da=new G;function kp(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){da.fromArray(t,r);let o=s.x*Math.abs(da.x)+s.y*Math.abs(da.y)+s.z*Math.abs(da.z),l=e.dot(da),c=n.dot(da),f=i.dot(da);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var sb=new Xs,Il=new G,Fp=new G,$s=class{constructor(e=new G,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):sb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Il.subVectors(e,this.center);let n=Il.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Il,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Il.copy(e.center).add(Fp)),this.expandByPoint(Il.copy(e.center).sub(Fp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fr=new G,Up=new G,wf=new G,Br=new G,Bp=new G,Tf=new G,Np=new G,xa=class{constructor(e=new G,n=new G(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=fr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,n),fr.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Up.copy(e).add(n).multiplyScalar(.5),wf.copy(n).sub(e).normalize(),Br.copy(this.origin).sub(Up);let r=e.distanceTo(n)*.5,a=-this.direction.dot(wf),o=Br.dot(this.direction),l=-Br.dot(wf),c=Br.lengthSq(),f=Math.abs(1-a*a),h,u,d,p;if(f>0)if(h=a*l-o,u=a*o-l,p=r*f,h>=0)if(u>=-p)if(u<=p){let m=1/f;h*=m,u*=m,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-p?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=p?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Up).addScaledVector(wf,u),d}intersectSphere(e,n){fr.subVectors(e.center,this.origin);let i=fr.dot(this.direction),s=fr.dot(fr)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,n,i,s,r){Bp.subVectors(n,e),Tf.subVectors(i,e),Np.crossVectors(Bp,Tf);let a=this.direction.dot(Np),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Br.subVectors(this.origin,e);let l=o*this.direction.dot(Tf.crossVectors(Br,Tf));if(l<0)return null;let c=o*this.direction.dot(Bp.cross(Br));if(c<0||l+c>a)return null;let f=-o*Br.dot(Np);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class t{constructor(e,n,i,s,r,a,o,l,c,f,h,u,d,p,m,v){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,f,h,u,d,p,m,v)}set(e,n,i,s,r,a,o,l,c,f,h,u,d,p,m,v){let g=this.elements;return g[0]=e,g[4]=n,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=h,g[14]=u,g[3]=d,g[7]=p,g[11]=m,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/po.setFromMatrixColumn(e,0).length(),r=1/po.setFromMatrixColumn(e,1).length(),a=1/po.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*f,d=a*h,p=o*f,m=o*h;n[0]=l*f,n[4]=-l*h,n[8]=c,n[1]=d+p*c,n[5]=u-m*c,n[9]=-o*l,n[2]=m-u*c,n[6]=p+d*c,n[10]=a*l}else if(e.order==="YXZ"){let u=l*f,d=l*h,p=c*f,m=c*h;n[0]=u+m*o,n[4]=p*o-d,n[8]=a*c,n[1]=a*h,n[5]=a*f,n[9]=-o,n[2]=d*o-p,n[6]=m+u*o,n[10]=a*l}else if(e.order==="ZXY"){let u=l*f,d=l*h,p=c*f,m=c*h;n[0]=u-m*o,n[4]=-a*h,n[8]=p+d*o,n[1]=d+p*o,n[5]=a*f,n[9]=m-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let u=a*f,d=a*h,p=o*f,m=o*h;n[0]=l*f,n[4]=p*c-d,n[8]=u*c+m,n[1]=l*h,n[5]=m*c+u,n[9]=d*c-p,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,m=o*c;n[0]=l*f,n[4]=m-u*h,n[8]=p*h+d,n[1]=h,n[5]=a*f,n[9]=-o*f,n[2]=-c*f,n[6]=d*h+p,n[10]=u-m*h}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,m=o*c;n[0]=l*f,n[4]=-h,n[8]=c*f,n[1]=u*h+m,n[5]=a*f,n[9]=d*h-p,n[2]=p*h-d,n[6]=o*f,n[10]=m*h+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rb,e,ab)}lookAt(e,n,i){let s=this.elements;return $i.subVectors(e,n),$i.lengthSq()===0&&($i.z=1),$i.normalize(),Nr.crossVectors(i,$i),Nr.lengthSq()===0&&(Math.abs(i.z)===1?$i.x+=1e-4:$i.z+=1e-4,$i.normalize(),Nr.crossVectors(i,$i)),Nr.normalize(),Af.crossVectors($i,Nr),s[0]=Nr.x,s[4]=Af.x,s[8]=$i.x,s[1]=Nr.y,s[5]=Af.y,s[9]=$i.y,s[2]=Nr.z,s[6]=Af.z,s[10]=$i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],d=i[13],p=i[2],m=i[6],v=i[10],g=i[14],_=i[3],y=i[7],x=i[11],A=i[15],w=s[0],b=s[4],T=s[8],M=s[12],S=s[1],R=s[5],k=s[9],F=s[13],D=s[2],U=s[6],O=s[10],j=s[14],q=s[3],fe=s[7],Me=s[11],De=s[15];return r[0]=a*w+o*S+l*D+c*q,r[4]=a*b+o*R+l*U+c*fe,r[8]=a*T+o*k+l*O+c*Me,r[12]=a*M+o*F+l*j+c*De,r[1]=f*w+h*S+u*D+d*q,r[5]=f*b+h*R+u*U+d*fe,r[9]=f*T+h*k+u*O+d*Me,r[13]=f*M+h*F+u*j+d*De,r[2]=p*w+m*S+v*D+g*q,r[6]=p*b+m*R+v*U+g*fe,r[10]=p*T+m*k+v*O+g*Me,r[14]=p*M+m*F+v*j+g*De,r[3]=_*w+y*S+x*D+A*q,r[7]=_*b+y*R+x*U+A*fe,r[11]=_*T+y*k+x*O+A*Me,r[15]=_*M+y*F+x*j+A*De,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],h=e[6],u=e[10],d=e[14],p=e[3],m=e[7],v=e[11],g=e[15];return p*(+r*l*h-s*c*h-r*o*u+i*c*u+s*o*d-i*l*d)+m*(+n*l*d-n*c*u+r*a*u-s*a*d+s*c*f-r*l*f)+v*(+n*c*h-n*o*d-r*a*h+i*a*d+r*o*f-i*c*f)+g*(-s*o*f-n*l*h+n*o*u+s*a*h-i*a*u+i*l*f)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],h=e[9],u=e[10],d=e[11],p=e[12],m=e[13],v=e[14],g=e[15],_=h*v*c-m*u*c+m*l*d-o*v*d-h*l*g+o*u*g,y=p*u*c-f*v*c-p*l*d+a*v*d+f*l*g-a*u*g,x=f*m*c-p*h*c+p*o*d-a*m*d-f*o*g+a*h*g,A=p*h*l-f*m*l-p*o*u+a*m*u+f*o*v-a*h*v,w=n*_+i*y+s*x+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/w;return e[0]=_*b,e[1]=(m*u*r-h*v*r-m*s*d+i*v*d+h*s*g-i*u*g)*b,e[2]=(o*v*r-m*l*r+m*s*c-i*v*c-o*s*g+i*l*g)*b,e[3]=(h*l*r-o*u*r-h*s*c+i*u*c+o*s*d-i*l*d)*b,e[4]=y*b,e[5]=(f*v*r-p*u*r+p*s*d-n*v*d-f*s*g+n*u*g)*b,e[6]=(p*l*r-a*v*r-p*s*c+n*v*c+a*s*g-n*l*g)*b,e[7]=(a*u*r-f*l*r+f*s*c-n*u*c-a*s*d+n*l*d)*b,e[8]=x*b,e[9]=(p*h*r-f*m*r-p*i*d+n*m*d+f*i*g-n*h*g)*b,e[10]=(a*m*r-p*o*r+p*i*c-n*m*c-a*i*g+n*o*g)*b,e[11]=(f*o*r-a*h*r-f*i*c+n*h*c+a*i*d-n*o*d)*b,e[12]=A*b,e[13]=(f*m*s-p*h*s+p*i*u-n*m*u-f*i*v+n*h*v)*b,e[14]=(p*o*s-a*m*s-p*i*l+n*m*l+a*i*v-n*o*v)*b,e[15]=(a*h*s-f*o*s+f*i*l-n*h*l-a*i*u+n*o*u)*b,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,f=a+a,h=o+o,u=r*c,d=r*f,p=r*h,m=a*f,v=a*h,g=o*h,_=l*c,y=l*f,x=l*h,A=i.x,w=i.y,b=i.z;return s[0]=(1-(m+g))*A,s[1]=(d+x)*A,s[2]=(p-y)*A,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(u+g))*w,s[6]=(v+_)*w,s[7]=0,s[8]=(p+y)*b,s[9]=(v-_)*b,s[10]=(1-(u+m))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=po.set(s[0],s[1],s[2]).length(),a=po.set(s[4],s[5],s[6]).length(),o=po.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ss.copy(this);let c=1/r,f=1/a,h=1/o;return Ss.elements[0]*=c,Ss.elements[1]*=c,Ss.elements[2]*=c,Ss.elements[4]*=f,Ss.elements[5]*=f,Ss.elements[6]*=f,Ss.elements[8]*=h,Ss.elements[9]*=h,Ss.elements[10]*=h,n.setFromRotationMatrix(Ss),i.x=r,i.y=a,i.z=o,this}makePerspective(e,n,i,s,r,a,o=Ws){let l=this.elements,c=2*r/(n-e),f=2*r/(i-s),h=(n+e)/(n-e),u=(i+s)/(i-s),d,p;if(o===Ws)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===Wl)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=Ws){let l=this.elements,c=1/(n-e),f=1/(i-s),h=1/(a-r),u=(n+e)*c,d=(i+s)*f,p,m;if(o===Ws)p=(a+r)*h,m=-2*h;else if(o===Wl)p=r*h,m=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=m,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},po=new G,Ss=new un,rb=new G(0,0,0),ab=new G(1,1,1),Nr=new G,Af=new G,$i=new G,C1=new un,R1=new Cs,Ki=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return C1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(C1,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return R1.setFromEuler(this),this.setFromQuaternion(R1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var Po=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ob=0,P1=new G,mo=new Cs,hr=new un,Ef=new G,Ll=new G,lb=new G,cb=new Cs,I1=new G(1,0,0),L1=new G(0,1,0),D1=new G(0,0,1),k1={type:"added"},fb={type:"removed"},go={type:"childadded",child:null},Op={type:"childremoved",child:null},Un=class t extends xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=Ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new G,n=new Ki,i=new Cs,s=new G(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new un},normalMatrix:{value:new Ht}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return mo.setFromAxisAngle(e,n),this.quaternion.multiply(mo),this}rotateOnWorldAxis(e,n){return mo.setFromAxisAngle(e,n),this.quaternion.premultiply(mo),this}rotateX(e){return this.rotateOnAxis(I1,e)}rotateY(e){return this.rotateOnAxis(L1,e)}rotateZ(e){return this.rotateOnAxis(D1,e)}translateOnAxis(e,n){return P1.copy(e).applyQuaternion(this.quaternion),this.position.add(P1.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(I1,e)}translateY(e){return this.translateOnAxis(L1,e)}translateZ(e){return this.translateOnAxis(D1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ef.copy(e):Ef.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ll.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(Ll,Ef,this.up):hr.lookAt(Ef,Ll,this.up),this.quaternion.setFromRotationMatrix(hr),s&&(hr.extractRotation(s.matrixWorld),mo.setFromRotationMatrix(hr),this.quaternion.premultiply(mo.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(k1),go.child=e,this.dispatchEvent(go),go.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(fb),Op.child=e,this.dispatchEvent(Op),Op.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(k1),go.child=e,this.dispatchEvent(go),go.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ll,e,lb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ll,cb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?{min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}:void 0,boundingSphere:o.boundingSphere?{radius:o.boundingSphere.radius,center:o.boundingSphere.center.toArray()}:void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),h=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Un.DEFAULT_UP=new G(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ws=new G,ur=new G,zp=new G,dr=new G,vo=new G,xo=new G,F1=new G,Vp=new G,Gp=new G,Hp=new G,Wp=new hn,qp=new hn,Xp=new hn,pr=class t{constructor(e=new G,n=new G,i=new G){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),ws.subVectors(e,n),s.cross(ws);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){ws.subVectors(s,n),ur.subVectors(i,n),zp.subVectors(e,n);let a=ws.dot(ws),o=ws.dot(ur),l=ws.dot(zp),c=ur.dot(ur),f=ur.dot(zp),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-o*f)*u,p=(a*f-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,dr)===null?!1:dr.x>=0&&dr.y>=0&&dr.x+dr.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,dr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,dr.x),l.addScaledVector(a,dr.y),l.addScaledVector(o,dr.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return Wp.setScalar(0),qp.setScalar(0),Xp.setScalar(0),Wp.fromBufferAttribute(e,n),qp.fromBufferAttribute(e,i),Xp.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wp,r.x),a.addScaledVector(qp,r.y),a.addScaledVector(Xp,r.z),a}static isFrontFacing(e,n,i,s){return ws.subVectors(i,n),ur.subVectors(e,n),ws.cross(ur).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ws.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),ws.cross(ur).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;vo.subVectors(s,i),xo.subVectors(r,i),Vp.subVectors(e,i);let l=vo.dot(Vp),c=xo.dot(Vp);if(l<=0&&c<=0)return n.copy(i);Gp.subVectors(e,s);let f=vo.dot(Gp),h=xo.dot(Gp);if(f>=0&&h<=f)return n.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),n.copy(i).addScaledVector(vo,a);Hp.subVectors(e,r);let d=vo.dot(Hp),p=xo.dot(Hp);if(p>=0&&d<=p)return n.copy(r);let m=d*c-l*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),n.copy(i).addScaledVector(xo,o);let v=f*p-d*h;if(v<=0&&h-f>=0&&d-p>=0)return F1.subVectors(r,s),o=(h-f)/(h-f+(d-p)),n.copy(s).addScaledVector(F1,o);let g=1/(v+m+u);return a=m*g,o=u*g,n.copy(i).addScaledVector(vo,a).addScaledVector(xo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ov={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Or={h:0,s:0,l:0},Cf={h:0,s:0,l:0};function $p(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var dt=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,jt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,s=jt.workingColorSpace){return this.r=e,this.g=n,this.b=i,jt.toWorkingColorSpace(this,s),this}setHSL(e,n,i,s=jt.workingColorSpace){if(e=km(e,1),n=Xt(n,0,1),i=Xt(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=$p(a,r,e+1/3),this.g=$p(a,r,e),this.b=$p(a,r,e-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(e,n=on){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=on){let i=Ov[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=To(e.r),this.g=To(e.g),this.b=To(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return jt.fromWorkingColorSpace(gi.copy(this),e),Math.round(Xt(gi.r*255,0,255))*65536+Math.round(Xt(gi.g*255,0,255))*256+Math.round(Xt(gi.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=jt.workingColorSpace){jt.fromWorkingColorSpace(gi.copy(this),n);let i=gi.r,s=gi.g,r=gi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,n=jt.workingColorSpace){return jt.fromWorkingColorSpace(gi.copy(this),n),e.r=gi.r,e.g=gi.g,e.b=gi.b,e}getStyle(e=on){jt.fromWorkingColorSpace(gi.copy(this),e);let n=gi.r,i=gi.g,s=gi.b;return e!==on?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Or),this.setHSL(Or.h+e,Or.s+n,Or.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Or),e.getHSL(Cf);let i=Ol(Or.h,Cf.h,n),s=Ol(Or.s,Cf.s,n),r=Ol(Or.l,Cf.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new dt;dt.NAMES=Ov;var hb=0,Ys=class extends xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=Ea(),this.name="",this.type="Material",this.blending=As,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jf,this.blendDst=Jf,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=om,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(i.blending=this.blending),this.side!==Ts&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jf&&(i.blendSrc=this.blendSrc),this.blendDst!==Jf&&(i.blendDst=this.blendDst),this.blendEquation!==Es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==va&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==om&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ga&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ga&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ga&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vt=class extends Ys{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=bm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Yn=new G,Rf=new Ue,ub=0,Fn=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ub++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=lm,this.updateRanges=[],this.gpuType=Ds,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Rf.fromBufferAttribute(this,n),Rf.applyMatrix3(e),this.setXY(n,Rf.x,Rf.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Yn.fromBufferAttribute(this,n),Yn.applyMatrix3(e),this.setXYZ(n,Yn.x,Yn.y,Yn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Yn.fromBufferAttribute(this,n),Yn.applyMatrix4(e),this.setXYZ(n,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Yn.fromBufferAttribute(this,n),Yn.applyNormalMatrix(e),this.setXYZ(n,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Yn.fromBufferAttribute(this,n),Yn.transformDirection(e),this.setXYZ(n,Yn.x,Yn.y,Yn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=So(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Ti(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=So(n,this.array)),n}setX(e,n){return this.normalized&&(n=Ti(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=So(n,this.array)),n}setY(e,n){return this.normalized&&(n=Ti(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=So(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Ti(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=So(n,this.array)),n}setW(e,n){return this.normalized&&(n=Ti(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Ti(n,this.array),i=Ti(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=Ti(n,this.array),i=Ti(i,this.array),s=Ti(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=Ti(n,this.array),i=Ti(i,this.array),s=Ti(s,this.array),r=Ti(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lm&&(e.usage=this.usage),e}};var Xl=class extends Fn{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var $l=class extends Fn{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Tt=class extends Fn{constructor(e,n,i){super(new Float32Array(e),n,i)}},db=0,rs=new un,Yp=new Un,yo=new G,Yi=new Xs,Dl=new Xs,ii=new G,Ot=class t extends xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:db++}),this.uuid=Ea(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fm(e)?$l:Xl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rs.makeRotationFromQuaternion(e),this.applyMatrix4(rs),this}rotateX(e){return rs.makeRotationX(e),this.applyMatrix4(rs),this}rotateY(e){return rs.makeRotationY(e),this.applyMatrix4(rs),this}rotateZ(e){return rs.makeRotationZ(e),this.applyMatrix4(rs),this}translate(e,n,i){return rs.makeTranslation(e,n,i),this.applyMatrix4(rs),this}scale(e,n,i){return rs.makeScale(e,n,i),this.applyMatrix4(rs),this}lookAt(e){return Yp.lookAt(e),Yp.updateMatrix(),this.applyMatrix4(Yp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xs);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Yi.setFromBufferAttribute(r),this.morphTargetsRelative?(ii.addVectors(this.boundingBox.min,Yi.min),this.boundingBox.expandByPoint(ii),ii.addVectors(this.boundingBox.max,Yi.max),this.boundingBox.expandByPoint(ii)):(this.boundingBox.expandByPoint(Yi.min),this.boundingBox.expandByPoint(Yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(Yi.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];Dl.setFromBufferAttribute(o),this.morphTargetsRelative?(ii.addVectors(Yi.min,Dl.min),Yi.expandByPoint(ii),ii.addVectors(Yi.max,Dl.max),Yi.expandByPoint(ii)):(Yi.expandByPoint(Dl.min),Yi.expandByPoint(Dl.max))}Yi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ii.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ii));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ii.fromBufferAttribute(o,c),l&&(yo.fromBufferAttribute(e,c),ii.add(yo)),s=Math.max(s,i.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<i.count;T++)o[T]=new G,l[T]=new G;let c=new G,f=new G,h=new G,u=new Ue,d=new Ue,p=new Ue,m=new G,v=new G;function g(T,M,S){c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,M),h.fromBufferAttribute(i,S),u.fromBufferAttribute(r,T),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,S),f.sub(c),h.sub(c),d.sub(u),p.sub(u);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(R),v.copy(h).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(R),o[T].add(m),o[M].add(m),o[S].add(m),l[T].add(v),l[M].add(v),l[S].add(v))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,M=_.length;T<M;++T){let S=_[T],R=S.start,k=S.count;for(let F=R,D=R+k;F<D;F+=3)g(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new G,x=new G,A=new G,w=new G;function b(T){A.fromBufferAttribute(s,T),w.copy(A);let M=o[T];y.copy(M),y.sub(A.multiplyScalar(A.dot(M))).normalize(),x.crossVectors(w,M);let R=x.dot(l[T])<0?-1:1;a.setXYZW(T,y.x,y.y,y.z,R)}for(let T=0,M=_.length;T<M;++T){let S=_[T],R=S.start,k=S.count;for(let F=R,D=R+k;F<D;F+=3)b(e.getX(F+0)),b(e.getX(F+1)),b(e.getX(F+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Fn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,f=new G,h=new G;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),m=e.getX(u+1),v=e.getX(u+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,m),a.fromBufferAttribute(n,v),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),o.add(f),l.add(f),c.add(f),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)ii.fromBufferAttribute(e,n),ii.normalize(),e.setXYZ(n,ii.x,ii.y,ii.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),d=0,p=0;for(let m=0,v=l.length;m<v;m++){o.isInterleavedBufferAttribute?d=l[m]*o.data.stride+o.offset:d=l[m]*f;for(let g=0;g<f;g++)u[p++]=c[d++]}return new Fn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=e(u,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let r=e.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},U1=new un,pa=new xa,Pf=new $s,B1=new G,If=new G,Lf=new G,Df=new G,Kp=new G,kf=new G,N1=new G,Ff=new G,Ut=class extends Un{constructor(e=new Ot,n=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){kf.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],h=r[l];f!==0&&(Kp.fromBufferAttribute(h,e),a?kf.addScaledVector(Kp,f):kf.addScaledVector(Kp.sub(n),f))}n.add(kf)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pf.copy(i.boundingSphere),Pf.applyMatrix4(r),pa.copy(e.ray).recast(e.near),!(Pf.containsPoint(pa.origin)===!1&&(pa.intersectSphere(Pf,B1)===null||pa.origin.distanceToSquared(B1)>(e.far-e.near)**2))&&(U1.copy(r).invert(),pa.copy(e.ray).applyMatrix4(U1),!(i.boundingBox!==null&&pa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,pa)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,m=u.length;p<m;p++){let v=u[p],g=a[v.materialIndex],_=Math.max(v.start,d.start),y=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let x=_,A=y;x<A;x+=3){let w=o.getX(x),b=o.getX(x+1),T=o.getX(x+2);s=Uf(this,g,e,i,c,f,h,w,b,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let v=p,g=m;v<g;v+=3){let _=o.getX(v),y=o.getX(v+1),x=o.getX(v+2);s=Uf(this,a,e,i,c,f,h,_,y,x),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,m=u.length;p<m;p++){let v=u[p],g=a[v.materialIndex],_=Math.max(v.start,d.start),y=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let x=_,A=y;x<A;x+=3){let w=x,b=x+1,T=x+2;s=Uf(this,g,e,i,c,f,h,w,b,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let v=p,g=m;v<g;v+=3){let _=v,y=v+1,x=v+2;s=Uf(this,a,e,i,c,f,h,_,y,x),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}}};function pb(t,e,n,i,s,r,a,o){let l;if(e.side===Ci?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ts,o),l===null)return null;Ff.copy(o),Ff.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Ff);return c<n.near||c>n.far?null:{distance:c,point:Ff.clone(),object:t}}function Uf(t,e,n,i,s,r,a,o,l,c){t.getVertexPosition(o,If),t.getVertexPosition(l,Lf),t.getVertexPosition(c,Df);let f=pb(t,e,n,i,If,Lf,Df,N1);if(f){let h=new G;pr.getBarycoord(N1,If,Lf,Df,h),s&&(f.uv=pr.getInterpolatedAttribute(s,o,l,c,h,new Ue)),r&&(f.uv1=pr.getInterpolatedAttribute(r,o,l,c,h,new Ue)),a&&(f.normal=pr.getInterpolatedAttribute(a,o,l,c,h,new G),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};pr.getNormal(If,Lf,Df,u.normal),f.face=u,f.barycoord=h}return f}var as=class t extends Ot{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,d=0;p("z","y","x",-1,-1,i,n,e,a,r,0),p("z","y","x",1,-1,i,n,-e,a,r,1),p("x","z","y",1,1,e,i,n,s,a,2),p("x","z","y",1,-1,e,i,-n,s,a,3),p("x","y","z",1,-1,e,n,i,s,r,4),p("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(f,3)),this.setAttribute("uv",new Tt(h,2));function p(m,v,g,_,y,x,A,w,b,T,M){let S=x/b,R=A/T,k=x/2,F=A/2,D=w/2,U=b+1,O=T+1,j=0,q=0,fe=new G;for(let Me=0;Me<O;Me++){let De=Me*R-F;for(let pe=0;pe<U;pe++){let Ie=pe*S-k;fe[m]=Ie*_,fe[v]=De*y,fe[g]=D,c.push(fe.x,fe.y,fe.z),fe[m]=0,fe[v]=0,fe[g]=w>0?1:-1,f.push(fe.x,fe.y,fe.z),h.push(pe/b),h.push(1-Me/T),j+=1}}for(let Me=0;Me<T;Me++)for(let De=0;De<b;De++){let pe=u+De+U*Me,Ie=u+De+U*(Me+1),ae=u+(De+1)+U*(Me+1),ye=u+(De+1)+U*Me;l.push(pe,Ie,ye),l.push(Ie,ae,ye),q+=6}o.addGroup(d,q,M),d+=q,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ca(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function xi(t){let e={};for(let n=0;n<t.length;n++){let i=Ca(t[n]);for(let s in i)e[s]=i[s]}return e}function mb(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Um(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:jt.workingColorSpace}var br={clone:Ca,merge:xi},gb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bt=class extends Ys{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gb,this.fragmentShader=vb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ca(e.uniforms),this.uniformsGroups=mb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Yl=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=Ws}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zr=new G,O1=new Ue,z1=new Ue,Jn=class extends Yl{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Eo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,n){return this.getViewBounds(e,O1,z1),n.subVectors(z1,O1)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(wo*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Mo=-90,_o=1,sh=class extends Un{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jn(Mo,_o,e,n);s.layers=this.layers,this.add(s);let r=new Jn(Mo,_o,e,n);r.layers=this.layers,this.add(r);let a=new Jn(Mo,_o,e,n);a.layers=this.layers,this.add(a);let o=new Jn(Mo,_o,e,n);o.layers=this.layers,this.add(o);let l=new Jn(Mo,_o,e,n);l.layers=this.layers,this.add(l);let c=new Jn(Mo,_o,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(e===Ws)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,a),e.setRenderTarget(i,2,s),e.render(n,o),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=m,e.setRenderTarget(i,5,s),e.render(n,f),e.setRenderTarget(h,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Kl=class extends Ai{constructor(e=[],n=Ta,i,s,r,a,o,l,c,f){super(e,n,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rh=class extends Kn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Kl(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:si}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new as(5,5,5),r=new Bt({name:"CubemapFromEquirect",uniforms:Ca(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ci,blending:Ps});r.uniforms.tEquirect.value=n;let a=new Ut(s,r),o=n.minFilter;return n.minFilter===ls&&(n.minFilter=si),new sh(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},Ft=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},xb={type:"move"},Io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let m of e.hand.values()){let v=n.getJointPose(m,i),g=this._getHandJoint(c,m);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xb)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}};var yr=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Lo=class extends Ai{constructor(e=null,n=1,i=1,s,r,a,o,l,c=Ui,f=Ui,h,u){super(null,a,o,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ya=class extends Fn{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bo=new un,V1=new un,Bf=[],G1=new Xs,yb=new un,kl=new Ut,Fl=new $s,Rs=class extends Ut{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new ya(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,yb)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Xs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,bo),G1.copy(e.boundingBox).applyMatrix4(bo),this.boundingBox.union(G1)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,bo),Fl.copy(e.boundingSphere).applyMatrix4(bo),this.boundingSphere.union(Fl)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,n){let i=this.matrixWorld,s=this.count;if(kl.geometry=this.geometry,kl.material=this.material,kl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fl.copy(this.boundingSphere),Fl.applyMatrix4(i),e.ray.intersectsSphere(Fl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bo),V1.multiplyMatrices(i,bo),kl.matrixWorld=V1,kl.raycast(e,Bf);for(let a=0,o=Bf.length;a<o;a++){let l=Bf[a];l.instanceId=r,l.object=this,n.push(l)}Bf.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lo(new Float32Array(s*this.count),s,this.count,Zh,Ds));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zp=new G,Mb=new G,_b=new Ht,Hs=class{constructor(e=new G(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=Zp.subVectors(i,n).cross(Mb.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(Zp),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||_b.getNormalMatrix(e),s=this.coplanarPoint(Zp).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ma=new $s,Nf=new G,Do=class{constructor(e=new Hs,n=new Hs,i=new Hs,s=new Hs,r=new Hs,a=new Hs){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ws){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],f=s[5],h=s[6],u=s[7],d=s[8],p=s[9],m=s[10],v=s[11],g=s[12],_=s[13],y=s[14],x=s[15];if(i[0].setComponents(l-r,u-c,v-d,x-g).normalize(),i[1].setComponents(l+r,u+c,v+d,x+g).normalize(),i[2].setComponents(l+a,u+f,v+p,x+_).normalize(),i[3].setComponents(l-a,u-f,v-p,x-_).normalize(),i[4].setComponents(l-o,u-h,v-m,x-y).normalize(),n===Ws)i[5].setComponents(l+o,u+h,v+m,x+y).normalize();else if(n===Wl)i[5].setComponents(o,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ma.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ma)}intersectsSprite(e){return ma.center.set(0,0,0),ma.radius=.7071067811865476,ma.applyMatrix4(e.matrixWorld),this.intersectsSphere(ma)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Nf.x=s.normal.x>0?e.max.x:e.min.x,Nf.y=s.normal.y>0?e.max.y:e.min.y,Nf.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nf)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var os=class extends Ys{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ah=new G,oh=new G,H1=new un,Ul=new xa,Of=new $s,jp=new G,W1=new G,Ma=class extends Un{constructor(e=new Ot,n=new os){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)ah.fromBufferAttribute(n,s-1),oh.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=ah.distanceTo(oh);e.setAttribute("lineDistance",new Tt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Of.copy(i.boundingSphere),Of.applyMatrix4(s),Of.radius+=r,e.ray.intersectsSphere(Of)===!1)return;H1.copy(s).invert(),Ul.copy(e.ray).applyMatrix4(H1);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let m=d,v=p-1;m<v;m+=c){let g=f.getX(m),_=f.getX(m+1),y=zf(this,e,Ul,l,g,_,m);y&&n.push(y)}if(this.isLineLoop){let m=f.getX(p-1),v=f.getX(d),g=zf(this,e,Ul,l,m,v,p-1);g&&n.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,v=p-1;m<v;m+=c){let g=zf(this,e,Ul,l,m,m+1,m);g&&n.push(g)}if(this.isLineLoop){let m=zf(this,e,Ul,l,p-1,d,p-1);m&&n.push(m)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zf(t,e,n,i,s,r,a){let o=t.geometry.attributes.position;if(ah.fromBufferAttribute(o,s),oh.fromBufferAttribute(o,r),n.distanceSqToSegment(ah,oh,jp,W1)>i)return;jp.applyMatrix4(t.matrixWorld);let c=e.ray.origin.distanceTo(jp);if(!(c<e.near||c>e.far))return{distance:c,point:W1.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}var q1=new G,X1=new G,_a=class extends Ma{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[];for(let s=0,r=n.count;s<r;s+=2)q1.fromBufferAttribute(n,s),X1.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+q1.distanceTo(X1);e.setAttribute("lineDistance",new Tt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Zl=class extends Ma{constructor(e,n){super(e,n),this.isLineLoop=!0,this.type="LineLoop"}},lh=class extends Ys{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$1=new un,cm=new xa,Vf=new $s,Gf=new G,jl=class extends Un{constructor(e=new Ot,n=new lh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vf.copy(i.boundingSphere),Vf.applyMatrix4(s),Vf.radius+=r,e.ray.intersectsSphere(Vf)===!1)return;$1.copy(s).invert(),cm.copy(e.ray).applyMatrix4($1);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,m=d;p<m;p++){let v=c.getX(p);Gf.fromBufferAttribute(h,v),Y1(Gf,v,l,s,e,n,this)}}else{let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let p=u,m=d;p<m;p++)Gf.fromBufferAttribute(h,p),Y1(Gf,p,l,s,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Y1(t,e,n,i,s,r,a){let o=cm.distanceSqToPoint(t);if(o<n){let l=new G;cm.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Pn=class extends Ai{constructor(e,n,i,s,r,a,o,l,c){super(e,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jl=class extends Ai{constructor(e,n,i=qr,s,r,a,o=Ui,l=Ui,c,f=Ao){if(f!==Ao&&f!==Ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}};var ko=class t extends Ot{constructor(e=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],p=0,m=[],v=i/2,g=0;_(),a===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new Tt(h,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(d,2));function _(){let x=new G,A=new G,w=0,b=(n-e)/i;for(let T=0;T<=r;T++){let M=[],S=T/r,R=S*(n-e)+e;for(let k=0;k<=s;k++){let F=k/s,D=F*l+o,U=Math.sin(D),O=Math.cos(D);A.x=R*U,A.y=-S*i+v,A.z=R*O,h.push(A.x,A.y,A.z),x.set(U,b,O).normalize(),u.push(x.x,x.y,x.z),d.push(F,1-S),M.push(p++)}m.push(M)}for(let T=0;T<s;T++)for(let M=0;M<r;M++){let S=m[M][T],R=m[M+1][T],k=m[M+1][T+1],F=m[M][T+1];(e>0||M!==0)&&(f.push(S,R,F),w+=3),(n>0||M!==r-1)&&(f.push(R,k,F),w+=3)}c.addGroup(g,w,0),g+=w}function y(x){let A=p,w=new Ue,b=new G,T=0,M=x===!0?e:n,S=x===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,v*S,0),u.push(0,S,0),d.push(.5,.5),p++;let R=p;for(let k=0;k<=s;k++){let D=k/s*l+o,U=Math.cos(D),O=Math.sin(D);b.x=M*O,b.y=v*S,b.z=M*U,h.push(b.x,b.y,b.z),u.push(0,S,0),w.x=U*.5+.5,w.y=O*.5*S+.5,d.push(w.x,w.y),p++}for(let k=0;k<s;k++){let F=A+k,D=R+k;x===!0?f.push(D,D+1,F):f.push(D+1,D,F),T+=3}c.addGroup(g,T,x===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ql=class t extends ko{constructor(e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,n,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ch=class t extends Ot{constructor(e=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new Tt(r,3)),this.setAttribute("normal",new Tt(r.slice(),3)),this.setAttribute("uv",new Tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new G,x=new G,A=new G;for(let w=0;w<n.length;w+=3)d(n[w+0],y),d(n[w+1],x),d(n[w+2],A),l(y,x,A,_)}function l(_,y,x,A){let w=A+1,b=[];for(let T=0;T<=w;T++){b[T]=[];let M=_.clone().lerp(x,T/w),S=y.clone().lerp(x,T/w),R=w-T;for(let k=0;k<=R;k++)k===0&&T===w?b[T][k]=M:b[T][k]=M.clone().lerp(S,k/R)}for(let T=0;T<w;T++)for(let M=0;M<2*(w-T)-1;M++){let S=Math.floor(M/2);M%2===0?(u(b[T][S+1]),u(b[T+1][S]),u(b[T][S])):(u(b[T][S+1]),u(b[T+1][S+1]),u(b[T+1][S]))}}function c(_){let y=new G;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function f(){let _=new G;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let x=v(_)/2/Math.PI+.5,A=g(_)/Math.PI+.5;a.push(x,1-A)}p(),h()}function h(){for(let _=0;_<a.length;_+=6){let y=a[_+0],x=a[_+2],A=a[_+4],w=Math.max(y,x,A),b=Math.min(y,x,A);w>.9&&b<.1&&(y<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,y){let x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function p(){let _=new G,y=new G,x=new G,A=new G,w=new Ue,b=new Ue,T=new Ue;for(let M=0,S=0;M<r.length;M+=9,S+=6){_.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),w.set(a[S+0],a[S+1]),b.set(a[S+2],a[S+3]),T.set(a[S+4],a[S+5]),A.copy(_).add(y).add(x).divideScalar(3);let R=v(A);m(w,S+0,_,R),m(b,S+2,y,R),m(T,S+4,x,R)}}function m(_,y,x,A){A<0&&_.x===1&&(a[y]=_.x-1),x.x===0&&x.z===0&&(a[y]=A/2/Math.PI+.5)}function v(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var Hf=new G,Wf=new G,Jp=new G,qf=new pr,ec=class extends Ot{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){let s=Math.pow(10,4),r=Math.cos(wo*n),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],f=["a","b","c"],h=new Array(3),u={},d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:m,b:v,c:g}=qf;if(m.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),qf.getNormal(Jp),h[0]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,h[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let _=0;_<3;_++){let y=(_+1)%3,x=h[_],A=h[y],w=qf[f[_]],b=qf[f[y]],T=`${x}_${A}`,M=`${A}_${x}`;M in u&&u[M]?(Jp.dot(u[M].normal)<=r&&(d.push(w.x,w.y,w.z),d.push(b.x,b.y,b.z)),u[M]=null):T in u||(u[T]={index0:c[_],index1:c[y],normal:Jp.clone()})}}for(let p in u)if(u[p]){let{index0:m,index1:v}=u[p];Hf.fromBufferAttribute(o,m),Wf.fromBufferAttribute(o,v),d.push(Hf.x,Hf.y,Hf.z),d.push(Wf.x,Wf.y,Wf.z)}this.setAttribute("position",new Tt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Zi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],u=i[s+1]-f,d=(a-f)/u;return(s+d)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=n||(a.isVector2?new Ue:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new G,s=[],r=[],a=[],o=new G,l=new un;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Xt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(n===!0){let d=Math.acos(Xt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fo=class extends Zi{constructor(e=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new Ue){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*f-d*h+this.aX,c=u*h+d*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fh=class extends Fo{constructor(e,n,i,s,r,a){super(e,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bm(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+h)+(l-o)/h;u*=f,d*=f,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var Xf=new G,Qp=new Bm,em=new Bm,tm=new Bm,Uo=class extends Zi{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new G){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Xf.subVectors(s[0],s[1]).add(s[0]),c=Xf);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Xf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Xf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d);m<1e-4&&(m=1),p<1e-4&&(p=m),v<1e-4&&(v=m),Qp.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,p,m,v),em.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,p,m,v),tm.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,p,m,v)}else this.curveType==="catmullrom"&&(Qp.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),em.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),tm.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return i.set(Qp.calc(l),em.calc(l),tm.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function K1(t,e,n,i,s){let r=(i-e)*.5,a=(s-n)*.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function bb(t,e){let n=1-t;return n*n*e}function Sb(t,e){return 2*(1-t)*t*e}function wb(t,e){return t*t*e}function zl(t,e,n,i){return bb(t,e)+Sb(t,n)+wb(t,i)}function Tb(t,e){let n=1-t;return n*n*n*e}function Ab(t,e){let n=1-t;return 3*n*n*t*e}function Eb(t,e){return 3*(1-t)*t*t*e}function Cb(t,e){return t*t*t*e}function Vl(t,e,n,i,s){return Tb(t,e)+Ab(t,n)+Eb(t,i)+Cb(t,s)}var tc=class extends Zi{constructor(e=new Ue,n=new Ue,i=new Ue,s=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new Ue){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Vl(e,s.x,r.x,a.x,o.x),Vl(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hh=class extends Zi{constructor(e=new G,n=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=s}getPoint(e,n=new G){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Vl(e,s.x,r.x,a.x,o.x),Vl(e,s.y,r.y,a.y,o.y),Vl(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nc=class extends Zi{constructor(e=new Ue,n=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Ue){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Ue){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uh=class extends Zi{constructor(e=new G,n=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new G){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new G){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends Zi{constructor(e=new Ue,n=new Ue,i=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Ue){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(zl(e,s.x,r.x,a.x),zl(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends Zi{constructor(e=new G,n=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new G){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(zl(e,s.x,r.x,a.x),zl(e,s.y,r.y,a.y),zl(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rc=class extends Zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Ue){let i=n,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(K1(o,l.x,c.x,f.x,h.x),K1(o,l.y,c.y,f.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let s=e.points[n];this.points.push(new Ue().fromArray(s))}return this}},dh=Object.freeze({__proto__:null,ArcCurve:fh,CatmullRomCurve3:Uo,CubicBezierCurve:tc,CubicBezierCurve3:hh,EllipseCurve:Fo,LineCurve:nc,LineCurve3:uh,QuadraticBezierCurve:ic,QuadraticBezierCurve3:sc,SplineCurve:rc}),ph=class extends Zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dh[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(n.push(f),i=f)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let s=e.curves[n];this.curves.push(new dh[s.type]().fromJSON(s))}return this}},ac=class extends ph{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new nc(this.currentPoint.clone(),new Ue(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,s){let r=new ic(this.currentPoint.clone(),new Ue(e,n),new Ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,n,i,s,r,a){let o=new tc(this.currentPoint.clone(),new Ue(e,n),new Ue(i,s),new Ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new rc(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,s,r,a),this}absarc(e,n,i,s,r,a){return this.absellipse(e,n,i,i,s,r,a),this}ellipse(e,n,i,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,n+f,i,s,r,a,o,l),this}absellipse(e,n,i,s,r,a,o,l){let c=new Fo(e,n,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ji=class extends ac{constructor(e){super(e),this.uuid=Ea(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let s=e.holes[n];this.holes.push(new ac().fromJSON(s))}return this}};function Rb(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=zv(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=kb(t,e,r,n)),t.length>80*n){o=1/0,l=1/0;let f=-1/0,h=-1/0;for(let u=n;u<s;u+=n){let d=t[u],p=t[u+1];d<o&&(o=d),p<l&&(l=p),d>f&&(f=d),p>h&&(h=p)}c=Math.max(f-o,h-l),c=c!==0?32767/c:0}return oc(r,a,n,o,l,c,0),a}function zv(t,e,n,i,s){let r;if(s===qb(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=Z1(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=Z1(a/i|0,t[a],t[a+1],r);return r&&Bo(r,r.next)&&(cc(r),r=r.next),r}function ba(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(Bo(n,n.next)||On(n.prev,n,n.next)===0)){if(cc(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function oc(t,e,n,i,s,r,a){if(!t)return;!a&&r&&Ob(t,i,s,r);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(r?Ib(t,i,s,r):Pb(t)){e.push(l.i,t.i,c.i),cc(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=Lb(ba(t),e),oc(t,e,n,i,s,r,2)):a===2&&Db(t,e,n,i,s,r):oc(ba(t),e,n,i,s,r,1);break}}}function Pb(t){let e=t.prev,n=t,i=t.next;if(On(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,c=i.y,f=Math.min(s,r,a),h=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=f&&p.x<=u&&p.y>=h&&p.y<=d&&Nl(s,o,r,l,a,c,p.x,p.y)&&On(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ib(t,e,n,i){let s=t.prev,r=t,a=t.next;if(On(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,h=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(f,h,u),m=Math.max(o,l,c),v=Math.max(f,h,u),g=fm(d,p,e,n,i),_=fm(m,v,e,n,i),y=t.prevZ,x=t.nextZ;for(;y&&y.z>=g&&x&&x.z<=_;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=v&&y!==s&&y!==a&&Nl(o,f,l,h,c,u,y.x,y.y)&&On(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=m&&x.y>=p&&x.y<=v&&x!==s&&x!==a&&Nl(o,f,l,h,c,u,x.x,x.y)&&On(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=v&&y!==s&&y!==a&&Nl(o,f,l,h,c,u,y.x,y.y)&&On(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=m&&x.y>=p&&x.y<=v&&x!==s&&x!==a&&Nl(o,f,l,h,c,u,x.x,x.y)&&On(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Lb(t,e){let n=t;do{let i=n.prev,s=n.next.next;!Bo(i,s)&&Gv(i,n,n.next,s)&&lc(i,s)&&lc(s,i)&&(e.push(i.i,n.i,s.i),cc(n),cc(n.next),n=t=s),n=n.next}while(n!==t);return ba(n)}function Db(t,e,n,i,s,r){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gb(a,o)){let l=Hv(a,o);a=ba(a,a.next),l=ba(l,l.next),oc(a,e,n,i,s,r,0),oc(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function kb(t,e,n,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,c=zv(t,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Vb(c))}s.sort(Fb);for(let r=0;r<s.length;r++)n=Ub(s[r],n);return n}function Fb(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}return n}function Ub(t,e){let n=Bb(t,e);if(!n)return e;let i=Hv(n,t);return ba(i,i.next),ba(n,n.next)}function Bb(t,e){let n=e,i=t.x,s=t.y,r=-1/0,a;if(Bo(t,n))return n;do{if(Bo(t,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let h=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>r&&(r=h,a=n.x<n.next.x?n:n.next,h===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Vv(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let h=Math.abs(s-n.y)/(i-n.x);lc(n,t)&&(h<f||h===f&&(n.x>a.x||n.x===a.x&&Nb(a,n)))&&(a=n,f=h)}n=n.next}while(n!==o);return a}function Nb(t,e){return On(t.prev,t,e.prev)<0&&On(e.next,t,t.next)<0}function Ob(t,e,n,i){let s=t;do s.z===0&&(s.z=fm(s.x,s.y,e,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,zb(s)}function zb(t){let e,n=1;do{let i=t,s;t=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:t=s,s.prevZ=r,r=s;i=a}r.nextZ=null,n*=2}while(e>1);return t}function fm(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Vb(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Vv(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Nl(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&Vv(t,e,n,i,s,r,a,o)}function Gb(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Hb(t,e)&&(lc(t,e)&&lc(e,t)&&Wb(t,e)&&(On(t.prev,t,e.prev)||On(t,e.prev,e))||Bo(t,e)&&On(t.prev,t,t.next)>0&&On(e.prev,e,e.next)>0)}function On(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Bo(t,e){return t.x===e.x&&t.y===e.y}function Gv(t,e,n,i){let s=Yf(On(t,e,n)),r=Yf(On(t,e,i)),a=Yf(On(n,i,t)),o=Yf(On(n,i,e));return!!(s!==r&&a!==o||s===0&&$f(t,n,e)||r===0&&$f(t,i,e)||a===0&&$f(n,t,i)||o===0&&$f(n,e,i))}function $f(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Yf(t){return t>0?1:t<0?-1:0}function Hb(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Gv(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function lc(t,e){return On(t.prev,t,t.next)<0?On(t,e,t.next)>=0&&On(t,t.prev,e)>=0:On(t,e,t.prev)<0||On(t,t.next,e)<0}function Wb(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Hv(t,e){let n=hm(t.i,t.x,t.y),i=hm(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Z1(t,e,n,i){let s=hm(t,e,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function cc(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function hm(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qb(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}var um=class{static triangulate(e,n,i=2){return Rb(e,n,i)}},qs=class t{static area(e){let n=e.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],s=[],r=[];j1(e),J1(i,e);let a=e.length;n.forEach(j1);for(let l=0;l<n.length;l++)s.push(a),a+=n[l].length,J1(i,n[l]);let o=um.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function j1(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function J1(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var Mr=class t extends Ot{constructor(e=new ji([new Ue(.5,.5),new Ue(-.5,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Tt(s,3)),this.setAttribute("uv",new Tt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,f=n.steps!==void 0?n.steps:1,h=n.depth!==void 0?n.depth:1,u=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:d-.1,m=n.bevelOffset!==void 0?n.bevelOffset:0,v=n.bevelSegments!==void 0?n.bevelSegments:3,g=n.extrudePath,_=n.UVGenerator!==void 0?n.UVGenerator:Xb,y,x=!1,A,w,b,T;g&&(y=g.getSpacedPoints(f),x=!0,u=!1,A=g.computeFrenetFrames(f,!1),w=new G,b=new G,T=new G),u||(v=0,d=0,p=0,m=0);let M=o.extractPoints(c),S=M.shape,R=M.holes;if(!qs.isClockWise(S)){S=S.reverse();for(let C=0,X=R.length;C<X;C++){let J=R[C];qs.isClockWise(J)&&(R[C]=J.reverse())}}function F(C){let J=10000000000000001e-36,te=C[0];for(let he=1;he<=C.length;he++){let Fe=he%C.length,le=C[Fe],I=le.x-te.x,P=le.y-te.y,Z=I*I+P*P,xe=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(te.x),Math.abs(te.y)),Te=J*xe*xe;if(Z<=Te){C.splice(Fe,1),he--;continue}te=le}}F(S),R.forEach(F);let D=R.length,U=S;for(let C=0;C<D;C++){let X=R[C];S=S.concat(X)}function O(C,X,J){return X||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(X,J)}let j=S.length;function q(C,X,J){let te,he,Fe,le=C.x-X.x,I=C.y-X.y,P=J.x-C.x,Z=J.y-C.y,xe=le*le+I*I,Te=le*Z-I*P;if(Math.abs(Te)>Number.EPSILON){let ue=Math.sqrt(xe),He=Math.sqrt(P*P+Z*Z),ze=X.x-I/ue,Re=X.y+le/ue,ot=J.x-Z/He,ke=J.y+P/He,nt=((ot-ze)*Z-(ke-Re)*P)/(le*Z-I*P);te=ze+le*nt-C.x,he=Re+I*nt-C.y;let Je=te*te+he*he;if(Je<=2)return new Ue(te,he);Fe=Math.sqrt(Je/2)}else{let ue=!1;le>Number.EPSILON?P>Number.EPSILON&&(ue=!0):le<-Number.EPSILON?P<-Number.EPSILON&&(ue=!0):Math.sign(I)===Math.sign(Z)&&(ue=!0),ue?(te=-I,he=le,Fe=Math.sqrt(xe)):(te=le,he=I,Fe=Math.sqrt(xe/2))}return new Ue(te/Fe,he/Fe)}let fe=[];for(let C=0,X=U.length,J=X-1,te=C+1;C<X;C++,J++,te++)J===X&&(J=0),te===X&&(te=0),fe[C]=q(U[C],U[J],U[te]);let Me=[],De,pe=fe.concat();for(let C=0,X=D;C<X;C++){let J=R[C];De=[];for(let te=0,he=J.length,Fe=he-1,le=te+1;te<he;te++,Fe++,le++)Fe===he&&(Fe=0),le===he&&(le=0),De[te]=q(J[te],J[Fe],J[le]);Me.push(De),pe=pe.concat(De)}let Ie;if(v===0)Ie=qs.triangulateShape(U,R);else{let C=[],X=[];for(let J=0;J<v;J++){let te=J/v,he=d*Math.cos(te*Math.PI/2),Fe=p*Math.sin(te*Math.PI/2)+m;for(let le=0,I=U.length;le<I;le++){let P=O(U[le],fe[le],Fe);Be(P.x,P.y,-he),te===0&&C.push(P)}for(let le=0,I=D;le<I;le++){let P=R[le];De=Me[le];let Z=[];for(let xe=0,Te=P.length;xe<Te;xe++){let ue=O(P[xe],De[xe],Fe);Be(ue.x,ue.y,-he),te===0&&Z.push(ue)}te===0&&X.push(Z)}}Ie=qs.triangulateShape(C,X)}let ae=Ie.length,ye=p+m;for(let C=0;C<j;C++){let X=u?O(S[C],pe[C],ye):S[C];x?(b.copy(A.normals[0]).multiplyScalar(X.x),w.copy(A.binormals[0]).multiplyScalar(X.y),T.copy(y[0]).add(b).add(w),Be(T.x,T.y,T.z)):Be(X.x,X.y,0)}for(let C=1;C<=f;C++)for(let X=0;X<j;X++){let J=u?O(S[X],pe[X],ye):S[X];x?(b.copy(A.normals[C]).multiplyScalar(J.x),w.copy(A.binormals[C]).multiplyScalar(J.y),T.copy(y[C]).add(b).add(w),Be(T.x,T.y,T.z)):Be(J.x,J.y,h/f*C)}for(let C=v-1;C>=0;C--){let X=C/v,J=d*Math.cos(X*Math.PI/2),te=p*Math.sin(X*Math.PI/2)+m;for(let he=0,Fe=U.length;he<Fe;he++){let le=O(U[he],fe[he],te);Be(le.x,le.y,h+J)}for(let he=0,Fe=R.length;he<Fe;he++){let le=R[he];De=Me[he];for(let I=0,P=le.length;I<P;I++){let Z=O(le[I],De[I],te);x?Be(Z.x,Z.y+y[f-1].y,y[f-1].x+J):Be(Z.x,Z.y,h+J)}}}Ye(),Ae();function Ye(){let C=s.length/3;if(u){let X=0,J=j*X;for(let te=0;te<ae;te++){let he=Ie[te];ee(he[2]+J,he[1]+J,he[0]+J)}X=f+v*2,J=j*X;for(let te=0;te<ae;te++){let he=Ie[te];ee(he[0]+J,he[1]+J,he[2]+J)}}else{for(let X=0;X<ae;X++){let J=Ie[X];ee(J[2],J[1],J[0])}for(let X=0;X<ae;X++){let J=Ie[X];ee(J[0]+j*f,J[1]+j*f,J[2]+j*f)}}i.addGroup(C,s.length/3-C,0)}function Ae(){let C=s.length/3,X=0;Ne(U,X),X+=U.length;for(let J=0,te=R.length;J<te;J++){let he=R[J];Ne(he,X),X+=he.length}i.addGroup(C,s.length/3-C,1)}function Ne(C,X){let J=C.length;for(;--J>=0;){let te=J,he=J-1;he<0&&(he=C.length-1);for(let Fe=0,le=f+v*2;Fe<le;Fe++){let I=j*Fe,P=j*(Fe+1),Z=X+te+I,xe=X+he+I,Te=X+he+P,ue=X+te+P;Ee(Z,xe,Te,ue)}}}function Be(C,X,J){l.push(C),l.push(X),l.push(J)}function ee(C,X,J){ie(C),ie(X),ie(J);let te=s.length/3,he=_.generateTopUV(i,s,te-3,te-2,te-1);oe(he[0]),oe(he[1]),oe(he[2])}function Ee(C,X,J,te){ie(C),ie(X),ie(te),ie(X),ie(J),ie(te);let he=s.length/3,Fe=_.generateSideWallUV(i,s,he-6,he-3,he-2,he-1);oe(Fe[0]),oe(Fe[1]),oe(Fe[3]),oe(Fe[1]),oe(Fe[2]),oe(Fe[3])}function ie(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function oe(C){r.push(C.x),r.push(C.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return $b(n,i,e)}static fromJSON(e,n){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=n[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new dh[s.type]().fromJSON(s)),new t(i,e.options)}},Xb={generateTopUV:function(t,e,n,i,s){let r=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new Ue(r,a),new Ue(o,l),new Ue(c,f)]},generateSideWallUV:function(t,e,n,i,s,r){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],f=e[i*3+1],h=e[i*3+2],u=e[s*3],d=e[s*3+1],p=e[s*3+2],m=e[r*3],v=e[r*3+1],g=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new Ue(a,1-l),new Ue(c,1-h),new Ue(u,1-p),new Ue(m,1-g)]:[new Ue(o,1-l),new Ue(f,1-h),new Ue(d,1-p),new Ue(v,1-g)]}};function $b(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}var Ks=class t extends ch{constructor(e=1,n=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Wt=class t extends Ot{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,h=e/o,u=n/l,d=[],p=[],m=[],v=[];for(let g=0;g<f;g++){let _=g*u-a;for(let y=0;y<c;y++){let x=y*h-r;p.push(x,-_,0),m.push(0,0,1),v.push(y/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let y=_+c*g,x=_+c*(g+1),A=_+1+c*(g+1),w=_+1+c*g;d.push(y,x,w),d.push(x,A,w)}this.setIndex(d),this.setAttribute("position",new Tt(p,3)),this.setAttribute("normal",new Tt(m,3)),this.setAttribute("uv",new Tt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},fc=class t extends Ot{constructor(e=.5,n=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],f=[],h=e,u=(n-e)/s,d=new G,p=new Ue;for(let m=0;m<=s;m++){for(let v=0;v<=i;v++){let g=r+v/i*a;d.x=h*Math.cos(g),d.y=h*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/n+1)/2,p.y=(d.y/n+1)/2,f.push(p.x,p.y)}h+=u}for(let m=0;m<s;m++){let v=m*(i+1);for(let g=0;g<i;g++){let _=g+v,y=_,x=_+i+1,A=_+i+2,w=_+1;o.push(y,x,w),o.push(x,A,w)}}this.setIndex(o),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},hc=class t extends Ot{constructor(e=new ji([new Ue(0,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let f=0;f<e.length;f++)c(e[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Tt(s,3)),this.setAttribute("normal",new Tt(r,3)),this.setAttribute("uv",new Tt(a,2));function c(f){let h=s.length/3,u=f.extractPoints(n),d=u.shape,p=u.holes;qs.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,g=p.length;v<g;v++){let _=p[v];qs.isClockWise(_)===!0&&(p[v]=_.reverse())}let m=qs.triangulateShape(d,p);for(let v=0,g=p.length;v<g;v++){let _=p[v];d=d.concat(_)}for(let v=0,g=d.length;v<g;v++){let _=d[v];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let v=0,g=m.length;v<g;v++){let _=m[v],y=_[0]+h,x=_[1]+h,A=_[2]+h;i.push(y,x,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes;return Yb(n,e)}static fromJSON(e,n){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=n[e.shapes[s]];i.push(a)}return new t(i,e.curveSegments)}};function Yb(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){let s=t[n];e.shapes.push(s.uuid)}else e.shapes.push(t.uuid);return e}var Gr=class t extends Ot{constructor(e=1,n=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],f=new G,h=new G,u=new G;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let m=p/s*r,v=d/i*Math.PI*2;h.x=(e+n*Math.cos(v))*Math.cos(m),h.y=(e+n*Math.cos(v))*Math.sin(m),h.z=n*Math.sin(v),o.push(h.x,h.y,h.z),f.x=e*Math.cos(m),f.y=e*Math.sin(m),u.subVectors(h,f).normalize(),l.push(u.x,u.y,u.z),c.push(p/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let m=(s+1)*d+p-1,v=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,_=(s+1)*d+p;a.push(m,v,_),a.push(v,g,_)}this.setIndex(a),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var uc=class t extends Ot{constructor(e=new sc(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(n,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,l=new G,c=new Ue,f=new G,h=[],u=[],d=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new Tt(h,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(d,2));function m(){for(let y=0;y<n;y++)v(y);v(r===!1?n:0),_(),g()}function v(y){f=e.getPointAt(y/n,f);let x=a.normals[y],A=a.binormals[y];for(let w=0;w<=s;w++){let b=w/s*Math.PI*2,T=Math.sin(b),M=-Math.cos(b);l.x=M*x.x+T*A.x,l.y=M*x.y+T*A.y,l.z=M*x.z+T*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,h.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){let A=(s+1)*(y-1)+(x-1),w=(s+1)*y+(x-1),b=(s+1)*y+x,T=(s+1)*(y-1)+x;p.push(A,w,T),p.push(w,b,T)}}function _(){for(let y=0;y<=n;y++)for(let x=0;x<=s;x++)c.x=y/n,c.y=x/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new dh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var dc=class extends Bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ei=class extends Ys{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Im,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zs=class extends Ei{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var mh=class extends Ys{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gh=class extends Ys{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Kf(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Kb(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var Sa=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break e}a=n.length;break t}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vh=class extends Sa{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sm,endingEnd:sm}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case rm:r=e,o=2*n-i;break;case am:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case rm:a=e,l=2*i-n;break;case am:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-n)/(s-n),m=p*p,v=m*p,g=-u*v+2*u*m-u*p,_=(1+u)*v+(-1.5-2*u)*m+(-.5+u)*p+1,y=(-1-d)*v+(1.5+d)*m+.5*p,x=d*v-d*m;for(let A=0;A!==o;++A)r[A]=g*a[f+A]+_*a[c+A]+y*a[l+A]+x*a[h+A];return r}},xh=class extends Sa{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-n)/(s-n),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},yh=class extends Sa{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ji=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kf(n,this.TimeBufferType),this.values=Kf(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Kf(e.times,Array),values:Kf(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Gl:n=this.InterpolantFactoryMethodDiscrete;break;case eh:n=this.InterpolantFactoryMethodLinear;break;case Zf:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gl;case this.InterpolantFactoryMethodLinear:return eh;case this.InterpolantFactoryMethodSmooth:return Zf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Kb(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Zf,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=n[h+p];if(m!==n[u+p]||m!==n[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)n[u+d]=n[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};Ji.prototype.ValueTypeName="";Ji.prototype.TimeBufferType=Float32Array;Ji.prototype.ValueBufferType=Float32Array;Ji.prototype.DefaultInterpolation=eh;var Hr=class extends Ji{constructor(e,n,i){super(e,n,i)}};Hr.prototype.ValueTypeName="bool";Hr.prototype.ValueBufferType=Array;Hr.prototype.DefaultInterpolation=Gl;Hr.prototype.InterpolantFactoryMethodLinear=void 0;Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mh=class extends Ji{constructor(e,n,i,s){super(e,n,i,s)}};Mh.prototype.ValueTypeName="color";var _h=class extends Ji{constructor(e,n,i,s){super(e,n,i,s)}};_h.prototype.ValueTypeName="number";var bh=class extends Sa{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=e*o;for(let f=c+o;c!==f;c+=4)Cs.slerpFlat(r,0,a,c-o,a,c,l);return r}},pc=class extends Ji{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new bh(this.times,this.values,this.getValueSize(),e)}};pc.prototype.ValueTypeName="quaternion";pc.prototype.InterpolantFactoryMethodSmooth=void 0;var Wr=class extends Ji{constructor(e,n,i){super(e,n,i)}};Wr.prototype.ValueTypeName="string";Wr.prototype.ValueBufferType=Array;Wr.prototype.DefaultInterpolation=Gl;Wr.prototype.InterpolantFactoryMethodLinear=void 0;Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var Sh=class extends Ji{constructor(e,n,i,s){super(e,n,i,s)}};Sh.prototype.ValueTypeName="vector";var dm={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(this.files[t]=e)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}},wh=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null}}},Wv=new wh,mc=class{constructor(e){this.manager=e!==void 0?e:Wv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var gc=class extends mc{constructor(e){super(e)}load(e,n,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=dm.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){n&&n(a),r.manager.itemEnd(e)},0),a;let o=Co("img");function l(){f(),dm.add(e,this),n&&n(this),r.manager.itemEnd(e)}function c(h){f(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var No=class extends Un{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},vc=class extends No{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}},nm=new un,Q1=new G,ev=new G,Th=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=Ls,this.map=null,this.mapPass=null,this.matrix=new un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Do,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new hn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,i=this.matrix;Q1.setFromMatrixPosition(e.matrixWorld),n.position.copy(Q1),ev.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(ev),n.updateMatrixWorld(),nm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nm),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(nm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var tv=new un,Bl=new G,im=new G,pm=class extends Th{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ue(4,2),this._viewportCount=6,this._viewports=[new hn(2,1,1,1),new hn(0,1,1,1),new hn(3,1,1,1),new hn(1,1,1,1),new hn(3,0,1,1),new hn(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,n=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Bl.setFromMatrixPosition(e.matrixWorld),i.position.copy(Bl),im.copy(i.position),im.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(im),i.updateMatrixWorld(),s.makeTranslation(-Bl.x,-Bl.y,-Bl.z),tv.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tv)}},Oo=class extends No{constructor(e,n,i=0,s=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new pm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wa=class extends Yl{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},mm=class extends Th{constructor(){super(new wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_r=class extends No{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new mm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ah=class extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},xc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=nv(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=nv();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}};function nv(){return performance.now()}var Nm="\\[\\]\\.:\\/",Zb=new RegExp("["+Nm+"]","g"),Om="[^"+Nm+"]",jb="[^"+Nm.replace("\\.","")+"]",Jb=/((?:WC+[\/:])*)/.source.replace("WC",Om),Qb=/(WCOD+)?/.source.replace("WCOD",jb),eS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Om),tS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Om),nS=new RegExp("^"+Jb+Qb+eS+tS+"$"),iS=["material","materials","bones","map"],gm=class{constructor(e,n,i){let s=i||Ln.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Ln=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zb,"")}static parseTrackName(e){let n=nS.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);iS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ln.Composite=gm;Ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ln.prototype.GetterByBindingType=[Ln.prototype._getValue_direct,Ln.prototype._getValue_array,Ln.prototype._getValue_arrayElement,Ln.prototype._getValue_toArray];Ln.prototype.SetterByBindingTypeAndVersioning=[[Ln.prototype._setValue_direct,Ln.prototype._setValue_direct_setNeedsUpdate,Ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ln.prototype._setValue_array,Ln.prototype._setValue_array_setNeedsUpdate,Ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ln.prototype._setValue_arrayElement,Ln.prototype._setValue_arrayElement_setNeedsUpdate,Ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ln.prototype._setValue_fromArray,Ln.prototype._setValue_fromArray_setNeedsUpdate,Ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vE=new Float32Array(1);var iv=new un,yc=class{constructor(e,n,i=0,s=1/0){this.ray=new xa(e,n),this.near=i,this.far=s,this.camera=null,this.layers=new Po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return iv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(iv),this}intersectObject(e,n=!0,i=[]){return vm(e,this,i,n),i.sort(sv),i}intersectObjects(e,n=!0,i=[]){for(let s=0,r=e.length;s<r;s++)vm(e[s],this,i,n);return i.sort(sv),i}};function sv(t,e){return t.distance-e.distance}function vm(t,e,n,i){let s=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(s=!1),s===!0&&i===!0){let r=t.children;for(let a=0,o=r.length;a<o;a++)vm(r[a],e,n,!0)}}function zm(t,e,n,i){let s=sS(i);switch(n){case Em:return t*e;case Zh:return t*e/s.components*s.byteLength;case jh:return t*e/s.components*s.byteLength;case Rm:return t*e*2/s.components*s.byteLength;case Jh:return t*e*2/s.components*s.byteLength;case Cm:return t*e*3/s.components*s.byteLength;case Ni:return t*e*4/s.components*s.byteLength;case Qh:return t*e*4/s.components*s.byteLength;case bc:case Sc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case wc:case Tc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case tu:case iu:return Math.max(t,16)*Math.max(e,8)/4;case eu:case nu:return Math.max(t,8)*Math.max(e,8)/2;case su:case ru:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case au:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case lu:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case cu:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case fu:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case hu:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case uu:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case du:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case pu:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case mu:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case gu:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case vu:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case xu:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case yu:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Mu:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Ac:case _u:case bu:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Pm:case Su:return Math.ceil(t/4)*Math.ceil(e/4)*8;case wu:case Tu:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function sS(t){switch(t){case Ls:case wm:return{byteLength:1,components:1};case Vo:case Tm:case Bi:return{byteLength:2,components:1};case Yh:case Kh:return{byteLength:2,components:4};case qr:case $h:case Ds:return{byteLength:4,components:1};case Am:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"176"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="176");function p2(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function aS(t){let e=new WeakMap;function n(o,l){let c=o.array,f=o.usage,h=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=t.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=t.HALF_FLOAT:d=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=t.SHORT;else if(c instanceof Uint32Array)d=t.UNSIGNED_INT;else if(c instanceof Int32Array)d=t.INT;else if(c instanceof Int8Array)d=t.BYTE;else if(c instanceof Uint8Array)d=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let f=l.array,h=l.updateRanges;if(t.bindBuffer(c,o),h.length===0)t.bufferSubData(c,0,f);else{h.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<h.length;d++){let p=h[u],m=h[d];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++u,h[u]=m)}h.length=u+1;for(let d=0,p=h.length;d<p;d++){let m=h[d];t.bufferSubData(c,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var oS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lS=`#ifdef USE_ALPHAHASH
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
#endif`,cS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dS=`#ifdef USE_AOMAP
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
#endif`,pS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mS=`#ifdef USE_BATCHING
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
#endif`,gS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,MS=`#ifdef USE_IRIDESCENCE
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
#endif`,_S=`#ifdef USE_BUMPMAP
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
#endif`,bS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,SS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,TS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,AS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ES=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,CS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,RS=`#if defined( USE_COLOR_ALPHA )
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
#endif`,PS=`#define PI 3.141592653589793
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
} // validated`,IS=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,LS=`vec3 transformedNormal = objectNormal;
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
#endif`,DS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,FS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,US=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,BS="gl_FragColor = linearToOutputTexel( gl_FragColor );",NS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,OS=`#ifdef USE_ENVMAP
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
#endif`,zS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,VS=`#ifdef USE_ENVMAP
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
#endif`,GS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HS=`#ifdef USE_ENVMAP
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
#endif`,WS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,XS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$S=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,YS=`#ifdef USE_GRADIENTMAP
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
}`,KS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ZS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,JS=`uniform bool receiveShadow;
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
#endif`,QS=`#ifdef USE_ENVMAP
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
#endif`,e3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s3=`PhysicalMaterial material;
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
#endif`,r3=`struct PhysicalMaterial {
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
}`,a3=`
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
#endif`,o3=`#if defined( RE_IndirectDiffuse )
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
#endif`,l3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c3=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f3=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h3=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u3=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g3=`#if defined( USE_POINTS_UV )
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
#endif`,v3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b3=`#ifdef USE_MORPHTARGETS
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
#endif`,S3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R3=`#ifdef USE_NORMALMAP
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
#endif`,P3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q3=`float getShadowMask() {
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
}`,X3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$3=`#ifdef USE_SKINNING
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
#endif`,Y3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K3=`#ifdef USE_SKINNING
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
#endif`,Z3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ew=`#ifdef USE_TRANSMISSION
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
#endif`,tw=`#ifdef USE_TRANSMISSION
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
#endif`,nw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,aw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ow=`uniform sampler2D t2D;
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
}`,lw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uw=`#include <common>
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
}`,dw=`#if DEPTH_PACKING == 3200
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
}`,pw=`#define DISTANCE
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
}`,mw=`#define DISTANCE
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
}`,gw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xw=`uniform float scale;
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
}`,yw=`uniform vec3 diffuse;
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
}`,Mw=`#include <common>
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
}`,_w=`uniform vec3 diffuse;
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
}`,bw=`#define LAMBERT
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
}`,Sw=`#define LAMBERT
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
}`,ww=`#define MATCAP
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
}`,Tw=`#define MATCAP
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
}`,Aw=`#define NORMAL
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
}`,Ew=`#define NORMAL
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
}`,Cw=`#define PHONG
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
}`,Rw=`#define PHONG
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
}`,Pw=`#define STANDARD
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
}`,Iw=`#define STANDARD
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
}`,Lw=`#define TOON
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
}`,Dw=`#define TOON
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
}`,kw=`uniform float size;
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
}`,Fw=`uniform vec3 diffuse;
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
}`,Uw=`#include <common>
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
}`,Bw=`uniform vec3 color;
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
}`,Nw=`uniform float rotation;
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
}`,Ow=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:oS,alphahash_pars_fragment:lS,alphamap_fragment:cS,alphamap_pars_fragment:fS,alphatest_fragment:hS,alphatest_pars_fragment:uS,aomap_fragment:dS,aomap_pars_fragment:pS,batching_pars_vertex:mS,batching_vertex:gS,begin_vertex:vS,beginnormal_vertex:xS,bsdfs:yS,iridescence_fragment:MS,bumpmap_pars_fragment:_S,clipping_planes_fragment:bS,clipping_planes_pars_fragment:SS,clipping_planes_pars_vertex:wS,clipping_planes_vertex:TS,color_fragment:AS,color_pars_fragment:ES,color_pars_vertex:CS,color_vertex:RS,common:PS,cube_uv_reflection_fragment:IS,defaultnormal_vertex:LS,displacementmap_pars_vertex:DS,displacementmap_vertex:kS,emissivemap_fragment:FS,emissivemap_pars_fragment:US,colorspace_fragment:BS,colorspace_pars_fragment:NS,envmap_fragment:OS,envmap_common_pars_fragment:zS,envmap_pars_fragment:VS,envmap_pars_vertex:GS,envmap_physical_pars_fragment:QS,envmap_vertex:HS,fog_vertex:WS,fog_pars_vertex:qS,fog_fragment:XS,fog_pars_fragment:$S,gradientmap_pars_fragment:YS,lightmap_pars_fragment:KS,lights_lambert_fragment:ZS,lights_lambert_pars_fragment:jS,lights_pars_begin:JS,lights_toon_fragment:e3,lights_toon_pars_fragment:t3,lights_phong_fragment:n3,lights_phong_pars_fragment:i3,lights_physical_fragment:s3,lights_physical_pars_fragment:r3,lights_fragment_begin:a3,lights_fragment_maps:o3,lights_fragment_end:l3,logdepthbuf_fragment:c3,logdepthbuf_pars_fragment:f3,logdepthbuf_pars_vertex:h3,logdepthbuf_vertex:u3,map_fragment:d3,map_pars_fragment:p3,map_particle_fragment:m3,map_particle_pars_fragment:g3,metalnessmap_fragment:v3,metalnessmap_pars_fragment:x3,morphinstance_vertex:y3,morphcolor_vertex:M3,morphnormal_vertex:_3,morphtarget_pars_vertex:b3,morphtarget_vertex:S3,normal_fragment_begin:w3,normal_fragment_maps:T3,normal_pars_fragment:A3,normal_pars_vertex:E3,normal_vertex:C3,normalmap_pars_fragment:R3,clearcoat_normal_fragment_begin:P3,clearcoat_normal_fragment_maps:I3,clearcoat_pars_fragment:L3,iridescence_pars_fragment:D3,opaque_fragment:k3,packing:F3,premultiplied_alpha_fragment:U3,project_vertex:B3,dithering_fragment:N3,dithering_pars_fragment:O3,roughnessmap_fragment:z3,roughnessmap_pars_fragment:V3,shadowmap_pars_fragment:G3,shadowmap_pars_vertex:H3,shadowmap_vertex:W3,shadowmask_pars_fragment:q3,skinbase_vertex:X3,skinning_pars_vertex:$3,skinning_vertex:Y3,skinnormal_vertex:K3,specularmap_fragment:Z3,specularmap_pars_fragment:j3,tonemapping_fragment:J3,tonemapping_pars_fragment:Q3,transmission_fragment:ew,transmission_pars_fragment:tw,uv_pars_fragment:nw,uv_pars_vertex:iw,uv_vertex:sw,worldpos_vertex:rw,background_vert:aw,background_frag:ow,backgroundCube_vert:lw,backgroundCube_frag:cw,cube_vert:fw,cube_frag:hw,depth_vert:uw,depth_frag:dw,distanceRGBA_vert:pw,distanceRGBA_frag:mw,equirect_vert:gw,equirect_frag:vw,linedashed_vert:xw,linedashed_frag:yw,meshbasic_vert:Mw,meshbasic_frag:_w,meshlambert_vert:bw,meshlambert_frag:Sw,meshmatcap_vert:ww,meshmatcap_frag:Tw,meshnormal_vert:Aw,meshnormal_frag:Ew,meshphong_vert:Cw,meshphong_frag:Rw,meshphysical_vert:Pw,meshphysical_frag:Iw,meshtoon_vert:Lw,meshtoon_frag:Dw,points_vert:kw,points_frag:Fw,shadow_vert:Uw,shadow_frag:Bw,sprite_vert:Nw,sprite_frag:Ow},ct={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Js={basic:{uniforms:xi([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:xi([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new dt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:xi([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:xi([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:xi([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new dt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:xi([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:xi([ct.points,ct.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:xi([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:xi([ct.common,ct.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:xi([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:xi([ct.sprite,ct.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:xi([ct.common,ct.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:xi([ct.lights,ct.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Js.physical={uniforms:xi([Js.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Au={r:0,b:0,g:0},Ra=new Ki,zw=new un;function Vw(t,e,n,i,s,r,a){let o=new dt(0),l=r===!0?0:1,c,f,h=null,u=0,d=null;function p(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?n:e).get(x)),x}function m(y){let x=!1,A=p(y);A===null?g(o,l):A&&A.isColor&&(g(A,1),x=!0);let w=t.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(y,x){let A=p(x);A&&(A.isCubeTexture||A.mapping===Mc)?(f===void 0&&(f=new Ut(new as(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:Ca(Js.backgroundCube.uniforms),vertexShader:Js.backgroundCube.vertexShader,fragmentShader:Js.backgroundCube.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Ra.copy(x.backgroundRotation),Ra.x*=-1,Ra.y*=-1,Ra.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ra.y*=-1,Ra.z*=-1),f.material.uniforms.envMap.value=A,f.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(zw.makeRotationFromEuler(Ra)),f.material.toneMapped=jt.getTransfer(A.colorSpace)!==pn,(h!==A||u!==A.version||d!==t.toneMapping)&&(f.material.needsUpdate=!0,h=A,u=A.version,d=t.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Ut(new Wt(2,2),new Bt({name:"BackgroundMaterial",uniforms:Ca(Js.background.uniforms),vertexShader:Js.background.vertexShader,fragmentShader:Js.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=jt.getTransfer(A.colorSpace)!==pn,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||u!==A.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,h=A,u=A.version,d=t.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,x){y.getRGB(Au,Um(t)),i.buffers.color.setClear(Au.r,Au.g,Au.b,x,a)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,g(o,l)},render:m,addToRenderList:v,dispose:_}}function Gw(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(S,R,k,F,D){let U=!1,O=h(F,k,R);r!==O&&(r=O,c(r.object)),U=d(S,F,k,D),U&&p(S,F,k,D),D!==null&&e.update(D,t.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,x(S,R,k,F),D!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return t.createVertexArray()}function c(S){return t.bindVertexArray(S)}function f(S){return t.deleteVertexArray(S)}function h(S,R,k){let F=k.wireframe===!0,D=i[S.id];D===void 0&&(D={},i[S.id]=D);let U=D[R.id];U===void 0&&(U={},D[R.id]=U);let O=U[F];return O===void 0&&(O=u(l()),U[F]=O),O}function u(S){let R=[],k=[],F=[];for(let D=0;D<n;D++)R[D]=0,k[D]=0,F[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:F,object:S,attributes:{},index:null}}function d(S,R,k,F){let D=r.attributes,U=R.attributes,O=0,j=k.getAttributes();for(let q in j)if(j[q].location>=0){let Me=D[q],De=U[q];if(De===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(De=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(De=S.instanceColor)),Me===void 0||Me.attribute!==De||De&&Me.data!==De.data)return!0;O++}return r.attributesNum!==O||r.index!==F}function p(S,R,k,F){let D={},U=R.attributes,O=0,j=k.getAttributes();for(let q in j)if(j[q].location>=0){let Me=U[q];Me===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(Me=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(Me=S.instanceColor));let De={};De.attribute=Me,Me&&Me.data&&(De.data=Me.data),D[q]=De,O++}r.attributes=D,r.attributesNum=O,r.index=F}function m(){let S=r.newAttributes;for(let R=0,k=S.length;R<k;R++)S[R]=0}function v(S){g(S,0)}function g(S,R){let k=r.newAttributes,F=r.enabledAttributes,D=r.attributeDivisors;k[S]=1,F[S]===0&&(t.enableVertexAttribArray(S),F[S]=1),D[S]!==R&&(t.vertexAttribDivisor(S,R),D[S]=R)}function _(){let S=r.newAttributes,R=r.enabledAttributes;for(let k=0,F=R.length;k<F;k++)R[k]!==S[k]&&(t.disableVertexAttribArray(k),R[k]=0)}function y(S,R,k,F,D,U,O){O===!0?t.vertexAttribIPointer(S,R,k,D,U):t.vertexAttribPointer(S,R,k,F,D,U)}function x(S,R,k,F){m();let D=F.attributes,U=k.getAttributes(),O=R.defaultAttributeValues;for(let j in U){let q=U[j];if(q.location>=0){let fe=D[j];if(fe===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor)),fe!==void 0){let Me=fe.normalized,De=fe.itemSize,pe=e.get(fe);if(pe===void 0)continue;let Ie=pe.buffer,ae=pe.type,ye=pe.bytesPerElement,Ye=ae===t.INT||ae===t.UNSIGNED_INT||fe.gpuType===$h;if(fe.isInterleavedBufferAttribute){let Ae=fe.data,Ne=Ae.stride,Be=fe.offset;if(Ae.isInstancedInterleavedBuffer){for(let ee=0;ee<q.locationSize;ee++)g(q.location+ee,Ae.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let ee=0;ee<q.locationSize;ee++)v(q.location+ee);t.bindBuffer(t.ARRAY_BUFFER,Ie);for(let ee=0;ee<q.locationSize;ee++)y(q.location+ee,De/q.locationSize,ae,Me,Ne*ye,(Be+De/q.locationSize*ee)*ye,Ye)}else{if(fe.isInstancedBufferAttribute){for(let Ae=0;Ae<q.locationSize;Ae++)g(q.location+Ae,fe.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ae=0;Ae<q.locationSize;Ae++)v(q.location+Ae);t.bindBuffer(t.ARRAY_BUFFER,Ie);for(let Ae=0;Ae<q.locationSize;Ae++)y(q.location+Ae,De/q.locationSize,ae,Me,De*ye,De/q.locationSize*Ae*ye,Ye)}}else if(O!==void 0){let Me=O[j];if(Me!==void 0)switch(Me.length){case 2:t.vertexAttrib2fv(q.location,Me);break;case 3:t.vertexAttrib3fv(q.location,Me);break;case 4:t.vertexAttrib4fv(q.location,Me);break;default:t.vertexAttrib1fv(q.location,Me)}}}}_()}function A(){T();for(let S in i){let R=i[S];for(let k in R){let F=R[k];for(let D in F)f(F[D].object),delete F[D];delete R[k]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;let R=i[S.id];for(let k in R){let F=R[k];for(let D in F)f(F[D].object),delete F[D];delete R[k]}delete i[S.id]}function b(S){for(let R in i){let k=i[R];if(k[S.id]===void 0)continue;let F=k[S.id];for(let D in F)f(F[D].object),delete F[D];delete k[S.id]}}function T(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:b,initAttributes:m,enableAttribute:v,disableUnusedAttributes:_}}function Hw(t,e,n){let i;function s(c){i=c}function r(c,f){t.drawArrays(i,c,f),n.update(f,i,1)}function a(c,f,h){h!==0&&(t.drawArraysInstanced(i,c,f,h),n.update(f,i,h))}function o(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let d=0;for(let p=0;p<h;p++)d+=f[p];n.update(d,i,1)}function l(c,f,h,u){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],f[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let p=0;for(let m=0;m<h;m++)p+=f[m]*u[m];n.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ww(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Ni&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let T=b===Bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Ls&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Ds&&!T)}function l(b){if(b==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=n.logarithmicDepthBuffer===!0,u=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),g=t.getParameter(t.MAX_VERTEX_ATTRIBS),_=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=p>0,w=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:A,maxSamples:w}}function qw(t){let e=this,n=null,i=0,s=!1,r=!1,a=new Hs,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){n=f(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,g=t.get(h);if(!s||p===null||p.length===0||r&&!v)r?f(null):c();else{let _=r?0:i,y=_*4,x=g.clippingState||null;l.value=x,x=f(p,u,y,d);for(let A=0;A!==y;++A)x[A]=n[A];g.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(h,u,d,p){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=l.value,p!==!0||v===null){let g=d+m*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(v===null||v.length<g)&&(v=new Float32Array(g));for(let y=0,x=d;y!==m;++y,x+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(v,x),v[x+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}}function Xw(t){let e=new WeakMap;function n(a,o){return o===Wh?a.mapping=Ta:o===qh&&(a.mapping=Aa),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wh||o===qh)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new rh(l.height);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Xo=4,qv=[.125,.215,.35,.446,.526,.582],La=20,Vm=new wa,Xv=new dt,Gm=null,Hm=0,Wm=0,qm=!1,Ia=(1+Math.sqrt(5))/2,qo=1/Ia,$v=[new G(-Ia,qo,0),new G(Ia,qo,0),new G(-qo,0,Ia),new G(qo,0,Ia),new G(0,Ia,-qo),new G(0,Ia,qo),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],$w=new G,Yo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=$w}=r;Gm=this._renderer.getRenderTarget(),Hm=this._renderer.getActiveCubeFace(),Wm=this._renderer.getActiveMipmapLevel(),qm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gm,Hm,Wm),this._renderer.xr.enabled=qm,e.scissorTest=!1,Eu(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Ta||e.mapping===Aa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gm=this._renderer.getRenderTarget(),Hm=this._renderer.getActiveCubeFace(),Wm=this._renderer.getActiveMipmapLevel(),qm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:Bi,format:Ni,colorSpace:vr,depthBuffer:!1},s=Yv(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yv(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yw(r)),this._blurMaterial=Kw(r,e,n)}return s}_compileMaterial(e){let n=new Ut(this._lodPlanes[0],e);this._renderer.compile(n,Vm)}_sceneToCubeUV(e,n,i,s,r){let l=new Jn(90,1,n,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Xv),h.toneMapping=Is,h.autoClear=!1;let p=new Vt({name:"PMREM.Background",side:Ci,depthWrite:!1,depthTest:!1}),m=new Ut(new as,p),v=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,v=!0):(p.color.copy(Xv),v=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+f[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+f[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+f[_]));let x=this._cubeSize;Eu(s,y*x,_>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===Ta||e.mapping===Aa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kv());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ut(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Eu(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,Vm)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=$v[(s-r-1)%$v.length];this._blur(e,r-1,r,a,o)}n.autoClear=i}_blur(e,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,h=new Ut(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*La-1),m=r/p,v=isFinite(r)?1+Math.floor(f*m):La;v>La&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${La}`);let g=[],_=0;for(let b=0;b<La;++b){let T=b/m,M=Math.exp(-T*T/2);g.push(M),b===0?_+=M:b<v&&(_+=2*M)}for(let b=0;b<g.length;b++)g[b]=g[b]/_;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=g,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-i;let x=this._sizeLods[s],A=3*x*(s>y-Xo?s-y+Xo:0),w=4*(this._cubeSize-x);Eu(n,A,w,3*x,2*x),l.setRenderTarget(n),l.render(h,Vm)}};function Yw(t){let e=[],n=[],i=[],s=t,r=t-Xo+1+qv.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;a>t-Xo?l=qv[a-t+Xo-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,p=6,m=3,v=2,g=1,_=new Float32Array(m*p*d),y=new Float32Array(v*p*d),x=new Float32Array(g*p*d);for(let w=0;w<d;w++){let b=w%3*2/3-1,T=w>2?0:-1,M=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];_.set(M,m*p*w),y.set(u,v*p*w);let S=[w,w,w,w,w,w];x.set(S,g*p*w)}let A=new Ot;A.setAttribute("position",new Fn(_,m)),A.setAttribute("uv",new Fn(y,v)),A.setAttribute("faceIndex",new Fn(x,g)),e.push(A),s>Xo&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Yv(t,e,n){let i=new Kn(t,e,n);return i.texture.mapping=Mc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Eu(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function Kw(t,e,n){let i=new Float32Array(La),s=new G(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:La,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:t0(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function Kv(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:t0(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function Zv(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:t0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function t0(){return`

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
	`}function Zw(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Wh||l===qh,f=l===Ta||l===Aa;if(c||f){let h=e.get(o),u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return n===null&&(n=new Yo(t)),h=c?n.fromEquirectangular(o,h):n.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let d=o.image;return c&&d&&d.height>0||f&&d&&s(d)?(n===null&&(n=new Yo(t)),h=c?n.fromEquirectangular(o):n.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function jw(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Ec("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Jw(t,e,n,i){let s={},r=new WeakMap;function a(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let p in u.attributes)e.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++),u}function l(h){let u=h.attributes;for(let d in u)e.update(u[d],t.ARRAY_BUFFER)}function c(h){let u=[],d=h.index,p=h.attributes.position,m=0;if(d!==null){let _=d.array;m=d.version;for(let y=0,x=_.length;y<x;y+=3){let A=_[y+0],w=_[y+1],b=_[y+2];u.push(A,w,w,b,b,A)}}else if(p!==void 0){let _=p.array;m=p.version;for(let y=0,x=_.length/3-1;y<x;y+=3){let A=y+0,w=y+1,b=y+2;u.push(A,w,w,b,b,A)}}else return;let v=new(Fm(u)?$l:Xl)(u,1);v.version=m;let g=r.get(h);g&&e.remove(g),r.set(h,v)}function f(h){let u=r.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:f}}function Qw(t,e,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){t.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,p){p!==0&&(t.drawElementsInstanced(i,d,r,u*a,p),n.update(d,i,p))}function f(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let v=0;for(let g=0;g<p;g++)v+=d[g];n.update(v,i,1)}function h(u,d,p,m){if(p===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<u.length;g++)c(u[g]/a,d[g],m[g]);else{v.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,m,0,p);let g=0;for(let _=0;_<p;_++)g+=d[_]*m[_];n.update(g,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function eT(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function tT(t,e,n){let i=new WeakMap,s=new hn;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==h){let M=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),m===!0&&(y=3);let x=o.attributes.position.count*y,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*A*4*h),b=new ql(w,x,A,h);b.type=Ds,b.needsUpdate=!0;let T=y*4;for(let S=0;S<h;S++){let R=v[S],k=g[S],F=_[S],D=x*A*4*S;for(let U=0;U<R.count;U++){let O=U*T;d===!0&&(s.fromBufferAttribute(R,U),w[D+O+0]=s.x,w[D+O+1]=s.y,w[D+O+2]=s.z,w[D+O+3]=0),p===!0&&(s.fromBufferAttribute(k,U),w[D+O+4]=s.x,w[D+O+5]=s.y,w[D+O+6]=s.z,w[D+O+7]=0),m===!0&&(s.fromBufferAttribute(F,U),w[D+O+8]=s.x,w[D+O+9]=s.y,w[D+O+10]=s.z,w[D+O+11]=F.itemSize===4?s.w:1)}}u={count:h,texture:b,size:new Ue(x,A)},i.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(t,"morphTargetBaseInfluence",p),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function nT(t,e,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:a}}var m2=new Ai,jv=new Jl(1,1),g2=new ql,v2=new ih,x2=new Kl,Jv=[],Qv=[],e2=new Float32Array(16),t2=new Float32Array(9),n2=new Float32Array(4);function Zo(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Jv[s];if(r===void 0&&(r=new Float32Array(s),Jv[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function Qn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function ei(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Ru(t,e){let n=Qv[e];n===void 0&&(n=new Int32Array(e),Qv[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function iT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function sT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qn(n,e))return;t.uniform2fv(this.addr,e),ei(n,e)}}function rT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Qn(n,e))return;t.uniform3fv(this.addr,e),ei(n,e)}}function aT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qn(n,e))return;t.uniform4fv(this.addr,e),ei(n,e)}}function oT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Qn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),ei(n,e)}else{if(Qn(n,i))return;n2.set(i),t.uniformMatrix2fv(this.addr,!1,n2),ei(n,i)}}function lT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Qn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),ei(n,e)}else{if(Qn(n,i))return;t2.set(i),t.uniformMatrix3fv(this.addr,!1,t2),ei(n,i)}}function cT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Qn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),ei(n,e)}else{if(Qn(n,i))return;e2.set(i),t.uniformMatrix4fv(this.addr,!1,e2),ei(n,i)}}function fT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function hT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qn(n,e))return;t.uniform2iv(this.addr,e),ei(n,e)}}function uT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qn(n,e))return;t.uniform3iv(this.addr,e),ei(n,e)}}function dT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qn(n,e))return;t.uniform4iv(this.addr,e),ei(n,e)}}function pT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function mT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qn(n,e))return;t.uniform2uiv(this.addr,e),ei(n,e)}}function gT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qn(n,e))return;t.uniform3uiv(this.addr,e),ei(n,e)}}function vT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qn(n,e))return;t.uniform4uiv(this.addr,e),ei(n,e)}}function xT(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(jv.compareFunction=Lm,r=jv):r=m2,n.setTexture2D(e||r,s)}function yT(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||v2,s)}function MT(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||x2,s)}function _T(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||g2,s)}function bT(t){switch(t){case 5126:return iT;case 35664:return sT;case 35665:return rT;case 35666:return aT;case 35674:return oT;case 35675:return lT;case 35676:return cT;case 5124:case 35670:return fT;case 35667:case 35671:return hT;case 35668:case 35672:return uT;case 35669:case 35673:return dT;case 5125:return pT;case 36294:return mT;case 36295:return gT;case 36296:return vT;case 35678:case 36198:case 36298:case 36306:case 35682:return xT;case 35679:case 36299:case 36307:return yT;case 35680:case 36300:case 36308:case 36293:return MT;case 36289:case 36303:case 36311:case 36292:return _T}}function ST(t,e){t.uniform1fv(this.addr,e)}function wT(t,e){let n=Zo(e,this.size,2);t.uniform2fv(this.addr,n)}function TT(t,e){let n=Zo(e,this.size,3);t.uniform3fv(this.addr,n)}function AT(t,e){let n=Zo(e,this.size,4);t.uniform4fv(this.addr,n)}function ET(t,e){let n=Zo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function CT(t,e){let n=Zo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function RT(t,e){let n=Zo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function PT(t,e){t.uniform1iv(this.addr,e)}function IT(t,e){t.uniform2iv(this.addr,e)}function LT(t,e){t.uniform3iv(this.addr,e)}function DT(t,e){t.uniform4iv(this.addr,e)}function kT(t,e){t.uniform1uiv(this.addr,e)}function FT(t,e){t.uniform2uiv(this.addr,e)}function UT(t,e){t.uniform3uiv(this.addr,e)}function BT(t,e){t.uniform4uiv(this.addr,e)}function NT(t,e,n){let i=this.cache,s=e.length,r=Ru(n,s);Qn(i,r)||(t.uniform1iv(this.addr,r),ei(i,r));for(let a=0;a!==s;++a)n.setTexture2D(e[a]||m2,r[a])}function OT(t,e,n){let i=this.cache,s=e.length,r=Ru(n,s);Qn(i,r)||(t.uniform1iv(this.addr,r),ei(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||v2,r[a])}function zT(t,e,n){let i=this.cache,s=e.length,r=Ru(n,s);Qn(i,r)||(t.uniform1iv(this.addr,r),ei(i,r));for(let a=0;a!==s;++a)n.setTextureCube(e[a]||x2,r[a])}function VT(t,e,n){let i=this.cache,s=e.length,r=Ru(n,s);Qn(i,r)||(t.uniform1iv(this.addr,r),ei(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||g2,r[a])}function GT(t){switch(t){case 5126:return ST;case 35664:return wT;case 35665:return TT;case 35666:return AT;case 35674:return ET;case 35675:return CT;case 35676:return RT;case 5124:case 35670:return PT;case 35667:case 35671:return IT;case 35668:case 35672:return LT;case 35669:case 35673:return DT;case 5125:return kT;case 36294:return FT;case 36295:return UT;case 36296:return BT;case 35678:case 36198:case 36298:case 36306:case 35682:return NT;case 35679:case 36299:case 36307:return OT;case 35680:case 36300:case 36308:case 36293:return zT;case 36289:case 36303:case 36311:case 36292:return VT}}var $m=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=bT(n.type)}},Ym=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=GT(n.type)}},Km=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},Xm=/(\w+)(\])?(\[|\.)?/g;function i2(t,e){t.seq.push(e),t.map[e.id]=e}function HT(t,e,n){let i=t.name,s=i.length;for(Xm.lastIndex=0;;){let r=Xm.exec(i),a=Xm.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){i2(n,c===void 0?new $m(o,t,e):new Ym(o,t,e));break}else{let h=n.map[o];h===void 0&&(h=new Km(o),i2(n,h)),n=h}}}var $o=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),a=e.getUniformLocation(n,r.name);HT(r,a,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function s2(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var WT=37297,qT=0;function XT(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var r2=new Ht;function $T(t){jt._getMatrix(r2,jt.workingColorSpace,t);let e=`mat3( ${r2.elements.map(n=>n.toFixed(4))} )`;switch(jt.getTransfer(t)){case Hl:return[e,"LinearTransferOETF"];case pn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function a2(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=t.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+XT(t.getShaderSource(e),a)}else return s}function YT(t,e){let n=$T(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function KT(t,e){let n;switch(e){case Bh:n="Linear";break;case Nh:n="Reinhard";break;case Oh:n="Cineon";break;case zh:n="ACESFilmic";break;case Gh:n="AgX";break;case Hh:n="Neutral";break;case Vh:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Cu=new G;function ZT(){jt.getLuminanceCoefficients(Cu);let t=Cu.x.toFixed(4),e=Cu.y.toFixed(4),n=Cu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jT(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cc).join(`
`)}function JT(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function QT(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Cc(t){return t!==""}function o2(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function l2(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e5=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zm(t){return t.replace(e5,n5)}var t5=new Map;function n5(t,e){let n=qt[e];if(n===void 0){let i=t5.get(e);if(i!==void 0)n=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Zm(n)}var i5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c2(t){return t.replace(i5,s5)}function s5(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function f2(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function r5(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===ym?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Eh?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===js&&(e="SHADOWMAP_TYPE_VSM"),e}function a5(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Ta:case Aa:e="ENVMAP_TYPE_CUBE";break;case Mc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function o5(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Aa:e="ENVMAP_MODE_REFRACTION";break}return e}function l5(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case bm:e="ENVMAP_BLENDING_MULTIPLY";break;case bv:e="ENVMAP_BLENDING_MIX";break;case Sv:e="ENVMAP_BLENDING_ADD";break}return e}function c5(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function f5(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=r5(n),c=a5(n),f=o5(n),h=l5(n),u=c5(n),d=jT(n),p=JT(r),m=s.createProgram(),v,g,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Cc).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Cc).join(`
`),g.length>0&&(g+=`
`)):(v=[f2(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cc).join(`
`),g=[f2(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Is?"#define TONE_MAPPING":"",n.toneMapping!==Is?qt.tonemapping_pars_fragment:"",n.toneMapping!==Is?KT("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,YT("linearToOutputTexel",n.outputColorSpace),ZT(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Cc).join(`
`)),a=Zm(a),a=o2(a,n),a=l2(a,n),o=Zm(o),o=o2(o,n),o=l2(o,n),a=c2(a),o=c2(o),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",n.glslVersion===Dm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Dm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=_+v+a,x=_+g+o,A=s2(s,s.VERTEX_SHADER,y),w=s2(s,s.FRAGMENT_SHADER,x);s.attachShader(m,A),s.attachShader(m,w),n.index0AttributeName!==void 0?s.bindAttribLocation(m,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(R){if(t.debug.checkShaderErrors){let k=s.getProgramInfoLog(m).trim(),F=s.getShaderInfoLog(A).trim(),D=s.getShaderInfoLog(w).trim(),U=!0,O=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,m,A,w);else{let j=a2(s,A,"vertex"),q=a2(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+j+`
`+q)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||D==="")&&(O=!1);O&&(R.diagnostics={runnable:U,programLog:k,vertexShader:{log:F,prefix:v},fragmentShader:{log:D,prefix:g}})}s.deleteShader(A),s.deleteShader(w),T=new $o(s,m),M=QT(s,m)}let T;this.getUniforms=function(){return T===void 0&&b(this),T};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(m,WT)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=qT++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=w,this}var h5=0,jm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Jm(e),n.set(e,i)),i}},Jm=class{constructor(e){this.id=h5++,this.code=e,this.usedTimes=0}};function u5(t,e,n,i,s,r,a){let o=new Po,l=new jm,c=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return c.add(M),M===0?"uv":`uv${M}`}function v(M,S,R,k,F){let D=k.fog,U=F.geometry,O=M.isMeshStandardMaterial?k.environment:null,j=(M.isMeshStandardMaterial?n:e).get(M.envMap||O),q=j&&j.mapping===Mc?j.image.height:null,fe=p[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let Me=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,De=Me!==void 0?Me.length:0,pe=0;U.morphAttributes.position!==void 0&&(pe=1),U.morphAttributes.normal!==void 0&&(pe=2),U.morphAttributes.color!==void 0&&(pe=3);let Ie,ae,ye,Ye;if(fe){let zt=Js[fe];Ie=zt.vertexShader,ae=zt.fragmentShader}else Ie=M.vertexShader,ae=M.fragmentShader,l.update(M),ye=l.getVertexShaderID(M),Ye=l.getFragmentShaderID(M);let Ae=t.getRenderTarget(),Ne=t.state.buffers.depth.getReversed(),Be=F.isInstancedMesh===!0,ee=F.isBatchedMesh===!0,Ee=!!M.map,ie=!!M.matcap,oe=!!j,C=!!M.aoMap,X=!!M.lightMap,J=!!M.bumpMap,te=!!M.normalMap,he=!!M.displacementMap,Fe=!!M.emissiveMap,le=!!M.metalnessMap,I=!!M.roughnessMap,P=M.anisotropy>0,Z=M.clearcoat>0,xe=M.dispersion>0,Te=M.iridescence>0,ue=M.sheen>0,He=M.transmission>0,ze=P&&!!M.anisotropyMap,Re=Z&&!!M.clearcoatMap,ot=Z&&!!M.clearcoatNormalMap,ke=Z&&!!M.clearcoatRoughnessMap,nt=Te&&!!M.iridescenceMap,Je=Te&&!!M.iridescenceThicknessMap,lt=ue&&!!M.sheenColorMap,st=ue&&!!M.sheenRoughnessMap,gt=!!M.specularMap,wt=!!M.specularColorMap,mt=!!M.specularIntensityMap,$=He&&!!M.transmissionMap,$e=He&&!!M.thicknessMap,_e=!!M.gradientMap,Le=!!M.alphaMap,it=M.alphaTest>0,We=!!M.alphaHash,Dt=!!M.extensions,en=Is;M.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(en=t.toneMapping);let Cn={shaderID:fe,shaderType:M.type,shaderName:M.name,vertexShader:Ie,fragmentShader:ae,defines:M.defines,customVertexShaderID:ye,customFragmentShaderID:Ye,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ee,batchingColor:ee&&F._colorsTexture!==null,instancing:Be,instancingColor:Be&&F.instanceColor!==null,instancingMorph:Be&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Ae===null?t.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:vr,alphaToCoverage:!!M.alphaToCoverage,map:Ee,matcap:ie,envMap:oe,envMapMode:oe&&j.mapping,envMapCubeUVHeight:q,aoMap:C,lightMap:X,bumpMap:J,normalMap:te,displacementMap:u&&he,emissiveMap:Fe,normalMapObjectSpace:te&&M.normalMapType===Ev,normalMapTangentSpace:te&&M.normalMapType===Im,metalnessMap:le,roughnessMap:I,anisotropy:P,anisotropyMap:ze,clearcoat:Z,clearcoatMap:Re,clearcoatNormalMap:ot,clearcoatRoughnessMap:ke,dispersion:xe,iridescence:Te,iridescenceMap:nt,iridescenceThicknessMap:Je,sheen:ue,sheenColorMap:lt,sheenRoughnessMap:st,specularMap:gt,specularColorMap:wt,specularIntensityMap:mt,transmission:He,transmissionMap:$,thicknessMap:$e,gradientMap:_e,opaque:M.transparent===!1&&M.blending===As&&M.alphaToCoverage===!1,alphaMap:Le,alphaTest:it,alphaHash:We,combine:M.combine,mapUv:Ee&&m(M.map.channel),aoMapUv:C&&m(M.aoMap.channel),lightMapUv:X&&m(M.lightMap.channel),bumpMapUv:J&&m(M.bumpMap.channel),normalMapUv:te&&m(M.normalMap.channel),displacementMapUv:he&&m(M.displacementMap.channel),emissiveMapUv:Fe&&m(M.emissiveMap.channel),metalnessMapUv:le&&m(M.metalnessMap.channel),roughnessMapUv:I&&m(M.roughnessMap.channel),anisotropyMapUv:ze&&m(M.anisotropyMap.channel),clearcoatMapUv:Re&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:ot&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:nt&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:st&&m(M.sheenRoughnessMap.channel),specularMapUv:gt&&m(M.specularMap.channel),specularColorMapUv:wt&&m(M.specularColorMap.channel),specularIntensityMapUv:mt&&m(M.specularIntensityMap.channel),transmissionMapUv:$&&m(M.transmissionMap.channel),thicknessMapUv:$e&&m(M.thicknessMap.channel),alphaMapUv:Le&&m(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(te||P),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(Ee||Le),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ne,skinning:F.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:pe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:en,decodeVideoTexture:Ee&&M.map.isVideoTexture===!0&&jt.getTransfer(M.map.colorSpace)===pn,decodeVideoTextureEmissive:Fe&&M.emissiveMap.isVideoTexture===!0&&jt.getTransfer(M.emissiveMap.colorSpace)===pn,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ln,flipSided:M.side===Ci,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Dt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&M.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Cn.vertexUv1s=c.has(1),Cn.vertexUv2s=c.has(2),Cn.vertexUv3s=c.has(3),c.clear(),Cn}function g(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)S.push(R),S.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(_(S,M),y(S,M),S.push(t.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function _(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let S=p[M.type],R;if(S){let k=Js[S];R=br.clone(k.uniforms)}else R=M.uniforms;return R}function A(M,S){let R;for(let k=0,F=f.length;k<F;k++){let D=f[k];if(D.cacheKey===S){R=D,++R.usedTimes;break}}return R===void 0&&(R=new f5(t,S,M,r),f.push(R)),R}function w(M){if(--M.usedTimes===0){let S=f.indexOf(M);f[S]=f[f.length-1],f.pop(),M.destroy()}}function b(M){l.remove(M)}function T(){l.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:x,acquireProgram:A,releaseProgram:w,releaseShaderCache:b,programs:f,dispose:T}}function d5(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function p5(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function h2(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function u2(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(h,u,d,p,m,v){let g=t[e];return g===void 0?(g={id:h.id,object:h,geometry:u,material:d,groupOrder:p,renderOrder:h.renderOrder,z:m,group:v},t[e]=g):(g.id=h.id,g.object=h,g.geometry=u,g.material=d,g.groupOrder=p,g.renderOrder=h.renderOrder,g.z=m,g.group=v),e++,g}function o(h,u,d,p,m,v){let g=a(h,u,d,p,m,v);d.transmission>0?i.push(g):d.transparent===!0?s.push(g):n.push(g)}function l(h,u,d,p,m,v){let g=a(h,u,d,p,m,v);d.transmission>0?i.unshift(g):d.transparent===!0?s.unshift(g):n.unshift(g)}function c(h,u){n.length>1&&n.sort(h||p5),i.length>1&&i.sort(u||h2),s.length>1&&s.sort(u||h2)}function f(){for(let h=e,u=t.length;h<u;h++){let d=t[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:f,sort:c}}function m5(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new u2,t.set(i,[a])):s>=r.length?(a=new u2,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function g5(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new G,color:new dt};break;case"SpotLight":n={position:new G,direction:new G,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new dt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":n={color:new dt,position:new G,halfWidth:new G,halfHeight:new G};break}return t[e.id]=n,n}}}function v5(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var x5=0;function y5(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function M5(t){let e=new g5,n=v5(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let s=new G,r=new un,a=new un;function o(c){let f=0,h=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,p=0,m=0,v=0,g=0,_=0,y=0,x=0,A=0,w=0,b=0;c.sort(y5);for(let M=0,S=c.length;M<S;M++){let R=c[M],k=R.color,F=R.intensity,D=R.distance,U=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)f+=k.r*F,h+=k.g*F,u+=k.b*F;else if(R.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(R.sh.coefficients[O],F);b++}else if(R.isDirectionalLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,q=n.get(R);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,i.directionalShadow[d]=q,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=R.shadow.matrix,_++}i.directional[d]=O,d++}else if(R.isSpotLight){let O=e.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(k).multiplyScalar(F),O.distance=D,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,i.spot[m]=O;let j=R.shadow;if(R.map&&(i.spotLightMap[A]=R.map,A++,j.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[m]=j.matrix,R.castShadow){let q=n.get(R);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,i.spotShadow[m]=q,i.spotShadowMap[m]=U,x++}m++}else if(R.isRectAreaLight){let O=e.get(R);O.color.copy(k).multiplyScalar(F),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),i.rectArea[v]=O,v++}else if(R.isPointLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let j=R.shadow,q=n.get(R);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,i.pointShadow[p]=q,i.pointShadowMap[p]=U,i.pointShadowMatrix[p]=R.shadow.matrix,y++}i.point[p]=O,p++}else if(R.isHemisphereLight){let O=e.get(R);O.skyColor.copy(R.color).multiplyScalar(F),O.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[g]=O,g++}}v>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let T=i.hash;(T.directionalLength!==d||T.pointLength!==p||T.spotLength!==m||T.rectAreaLength!==v||T.hemiLength!==g||T.numDirectionalShadows!==_||T.numPointShadows!==y||T.numSpotShadows!==x||T.numSpotMaps!==A||T.numLightProbes!==b)&&(i.directional.length=d,i.spot.length=m,i.rectArea.length=v,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=b,T.directionalLength=d,T.pointLength=p,T.spotLength=m,T.rectAreaLength=v,T.hemiLength=g,T.numDirectionalShadows=_,T.numPointShadows=y,T.numSpotShadows=x,T.numSpotMaps=A,T.numLightProbes=b,i.version=x5++)}function l(c,f){let h=0,u=0,d=0,p=0,m=0,v=f.matrixWorldInverse;for(let g=0,_=c.length;g<_;g++){let y=c[g];if(y.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(v),h++}else if(y.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(v),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(v),d++}else if(y.isRectAreaLight){let x=i.rectArea[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(v),a.identity(),r.copy(y.matrixWorld),r.premultiply(v),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(y.isPointLight){let x=i.point[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(v),u++}else if(y.isHemisphereLight){let x=i.hemi[m];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(v),m++}}}return{setup:o,setupView:l,state:i}}function d2(t){let e=new M5(t),n=[],i=[];function s(f){c.camera=f,n.length=0,i.length=0}function r(f){n.push(f)}function a(f){i.push(f)}function o(){e.setup(n)}function l(f){e.setupView(n,f)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function _5(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;return a===void 0?(o=new d2(t),e.set(s,[o])):r>=a.length?(o=new d2(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var b5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S5=`uniform sampler2D shadow_pass;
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
}`;function w5(t,e,n){let i=new Do,s=new Ue,r=new Ue,a=new hn,o=new mh({depthPacking:Av}),l=new gh,c={},f=n.maxTextureSize,h={[Ts]:Ci,[Ci]:Ts,[ln]:ln},u=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:b5,fragmentShader:S5}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ot;p.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Ut(p,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ym;let g=this.type;this.render=function(w,b,T){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;let M=t.getRenderTarget(),S=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),k=t.state;k.setBlending(Ps),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=g!==js&&this.type===js,D=g===js&&this.type!==js;for(let U=0,O=w.length;U<O;U++){let j=w[U],q=j.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let fe=q.getFrameExtents();if(s.multiply(fe),r.copy(q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/fe.x),s.x=r.x*fe.x,q.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/fe.y),s.y=r.y*fe.y,q.mapSize.y=r.y)),q.map===null||F===!0||D===!0){let De=this.type!==js?{minFilter:Ui,magFilter:Ui}:{};q.map!==null&&q.map.dispose(),q.map=new Kn(s.x,s.y,De),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}t.setRenderTarget(q.map),t.clear();let Me=q.getViewportCount();for(let De=0;De<Me;De++){let pe=q.getViewport(De);a.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),k.viewport(a),q.updateMatrices(j,De),i=q.getFrustum(),x(b,T,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===js&&_(q,T),q.needsUpdate=!1}g=this.type,v.needsUpdate=!1,t.setRenderTarget(M,S,R)};function _(w,b){let T=e.update(m);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Kn(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(b,null,T,u,m,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(b,null,T,d,m,null)}function y(w,b,T,M){let S=null,R=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)S=R;else if(S=T.isPointLight===!0?l:o,t.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let k=S.uuid,F=b.uuid,D=c[k];D===void 0&&(D={},c[k]=D);let U=D[F];U===void 0&&(U=S.clone(),D[F]=U,b.addEventListener("dispose",A)),S=U}if(S.visible=b.visible,S.wireframe=b.wireframe,M===js?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:h[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let k=t.properties.get(S);k.light=T}return S}function x(w,b,T,M,S){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===js)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let F=e.update(w),D=w.material;if(Array.isArray(D)){let U=F.groups;for(let O=0,j=U.length;O<j;O++){let q=U[O],fe=D[q.materialIndex];if(fe&&fe.visible){let Me=y(w,fe,M,S);w.onBeforeShadow(t,w,b,T,F,Me,q),t.renderBufferDirect(T,null,F,Me,w,q),w.onAfterShadow(t,w,b,T,F,Me,q)}}}else if(D.visible){let U=y(w,D,M,S);w.onBeforeShadow(t,w,b,T,F,U,null),t.renderBufferDirect(T,null,F,U,w,null),w.onAfterShadow(t,w,b,T,F,U,null)}}let k=w.children;for(let F=0,D=k.length;F<D;F++)x(k[F],b,T,M,S)}function A(w){w.target.removeEventListener("dispose",A);for(let T in c){let M=c[T],S=w.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var T5={[Ph]:Ih,[Lh]:Fh,[Dh]:Uh,[va]:kh,[Ih]:Ph,[Fh]:Lh,[Uh]:Dh,[kh]:va};function A5(t,e){function n(){let $=!1,$e=new hn,_e=null,Le=new hn(0,0,0,0);return{setMask:function(it){_e!==it&&!$&&(t.colorMask(it,it,it,it),_e=it)},setLocked:function(it){$=it},setClear:function(it,We,Dt,en,Cn){Cn===!0&&(it*=en,We*=en,Dt*=en),$e.set(it,We,Dt,en),Le.equals($e)===!1&&(t.clearColor(it,We,Dt,en),Le.copy($e))},reset:function(){$=!1,_e=null,Le.set(-1,0,0,0)}}}function i(){let $=!1,$e=!1,_e=null,Le=null,it=null;return{setReversed:function(We){if($e!==We){let Dt=e.get("EXT_clip_control");We?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),$e=We;let en=it;it=null,this.setClear(en)}},getReversed:function(){return $e},setTest:function(We){We?Ae(t.DEPTH_TEST):Ne(t.DEPTH_TEST)},setMask:function(We){_e!==We&&!$&&(t.depthMask(We),_e=We)},setFunc:function(We){if($e&&(We=T5[We]),Le!==We){switch(We){case Ph:t.depthFunc(t.NEVER);break;case Ih:t.depthFunc(t.ALWAYS);break;case Lh:t.depthFunc(t.LESS);break;case va:t.depthFunc(t.LEQUAL);break;case Dh:t.depthFunc(t.EQUAL);break;case kh:t.depthFunc(t.GEQUAL);break;case Fh:t.depthFunc(t.GREATER);break;case Uh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Le=We}},setLocked:function(We){$=We},setClear:function(We){it!==We&&($e&&(We=1-We),t.clearDepth(We),it=We)},reset:function(){$=!1,_e=null,Le=null,it=null,$e=!1}}}function s(){let $=!1,$e=null,_e=null,Le=null,it=null,We=null,Dt=null,en=null,Cn=null;return{setTest:function(zt){$||(zt?Ae(t.STENCIL_TEST):Ne(t.STENCIL_TEST))},setMask:function(zt){$e!==zt&&!$&&(t.stencilMask(zt),$e=zt)},setFunc:function(zt,xn,fi){(_e!==zt||Le!==xn||it!==fi)&&(t.stencilFunc(zt,xn,fi),_e=zt,Le=xn,it=fi)},setOp:function(zt,xn,fi){(We!==zt||Dt!==xn||en!==fi)&&(t.stencilOp(zt,xn,fi),We=zt,Dt=xn,en=fi)},setLocked:function(zt){$=zt},setClear:function(zt){Cn!==zt&&(t.clearStencil(zt),Cn=zt)},reset:function(){$=!1,$e=null,_e=null,Le=null,it=null,We=null,Dt=null,en=null,Cn=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},h={},u=new WeakMap,d=[],p=null,m=!1,v=null,g=null,_=null,y=null,x=null,A=null,w=null,b=new dt(0,0,0),T=0,M=!1,S=null,R=null,k=null,F=null,D=null,U=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,j=0,q=t.getParameter(t.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=j>=2);let fe=null,Me={},De=t.getParameter(t.SCISSOR_BOX),pe=t.getParameter(t.VIEWPORT),Ie=new hn().fromArray(De),ae=new hn().fromArray(pe);function ye($,$e,_e,Le){let it=new Uint8Array(4),We=t.createTexture();t.bindTexture($,We),t.texParameteri($,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri($,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Dt=0;Dt<_e;Dt++)$===t.TEXTURE_3D||$===t.TEXTURE_2D_ARRAY?t.texImage3D($e,0,t.RGBA,1,1,Le,0,t.RGBA,t.UNSIGNED_BYTE,it):t.texImage2D($e+Dt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,it);return We}let Ye={};Ye[t.TEXTURE_2D]=ye(t.TEXTURE_2D,t.TEXTURE_2D,1),Ye[t.TEXTURE_CUBE_MAP]=ye(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ye[t.TEXTURE_2D_ARRAY]=ye(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ye[t.TEXTURE_3D]=ye(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ae(t.DEPTH_TEST),a.setFunc(va),J(!1),te(xm),Ae(t.CULL_FACE),C(Ps);function Ae($){f[$]!==!0&&(t.enable($),f[$]=!0)}function Ne($){f[$]!==!1&&(t.disable($),f[$]=!1)}function Be($,$e){return h[$]!==$e?(t.bindFramebuffer($,$e),h[$]=$e,$===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=$e),$===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=$e),!0):!1}function ee($,$e){let _e=d,Le=!1;if($){_e=u.get($e),_e===void 0&&(_e=[],u.set($e,_e));let it=$.textures;if(_e.length!==it.length||_e[0]!==t.COLOR_ATTACHMENT0){for(let We=0,Dt=it.length;We<Dt;We++)_e[We]=t.COLOR_ATTACHMENT0+We;_e.length=it.length,Le=!0}}else _e[0]!==t.BACK&&(_e[0]=t.BACK,Le=!0);Le&&t.drawBuffers(_e)}function Ee($){return p!==$?(t.useProgram($),p=$,!0):!1}let ie={[Es]:t.FUNC_ADD,[ov]:t.FUNC_SUBTRACT,[lv]:t.FUNC_REVERSE_SUBTRACT};ie[cv]=t.MIN,ie[fv]=t.MAX;let oe={[Rh]:t.ZERO,[zo]:t.ONE,[hv]:t.SRC_COLOR,[jf]:t.SRC_ALPHA,[vv]:t.SRC_ALPHA_SATURATE,[mv]:t.DST_COLOR,[dv]:t.DST_ALPHA,[uv]:t.ONE_MINUS_SRC_COLOR,[Jf]:t.ONE_MINUS_SRC_ALPHA,[gv]:t.ONE_MINUS_DST_COLOR,[pv]:t.ONE_MINUS_DST_ALPHA,[xv]:t.CONSTANT_COLOR,[yv]:t.ONE_MINUS_CONSTANT_COLOR,[Mv]:t.CONSTANT_ALPHA,[_v]:t.ONE_MINUS_CONSTANT_ALPHA};function C($,$e,_e,Le,it,We,Dt,en,Cn,zt){if($===Ps){m===!0&&(Ne(t.BLEND),m=!1);return}if(m===!1&&(Ae(t.BLEND),m=!0),$!==Ch){if($!==v||zt!==M){if((g!==Es||x!==Es)&&(t.blendEquation(t.FUNC_ADD),g=Es,x=Es),zt)switch($){case As:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case vi:t.blendFunc(t.ONE,t.ONE);break;case Mm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case _m:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case As:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case vi:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Mm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case _m:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}_=null,y=null,A=null,w=null,b.set(0,0,0),T=0,v=$,M=zt}return}it=it||$e,We=We||_e,Dt=Dt||Le,($e!==g||it!==x)&&(t.blendEquationSeparate(ie[$e],ie[it]),g=$e,x=it),(_e!==_||Le!==y||We!==A||Dt!==w)&&(t.blendFuncSeparate(oe[_e],oe[Le],oe[We],oe[Dt]),_=_e,y=Le,A=We,w=Dt),(en.equals(b)===!1||Cn!==T)&&(t.blendColor(en.r,en.g,en.b,Cn),b.copy(en),T=Cn),v=$,M=!1}function X($,$e){$.side===ln?Ne(t.CULL_FACE):Ae(t.CULL_FACE);let _e=$.side===Ci;$e&&(_e=!_e),J(_e),$.blending===As&&$.transparent===!1?C(Ps):C($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),r.setMask($.colorWrite);let Le=$.stencilWrite;o.setTest(Le),Le&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Fe($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Ae(t.SAMPLE_ALPHA_TO_COVERAGE):Ne(t.SAMPLE_ALPHA_TO_COVERAGE)}function J($){S!==$&&($?t.frontFace(t.CW):t.frontFace(t.CCW),S=$)}function te($){$!==rv?(Ae(t.CULL_FACE),$!==R&&($===xm?t.cullFace(t.BACK):$===av?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ne(t.CULL_FACE),R=$}function he($){$!==k&&(O&&t.lineWidth($),k=$)}function Fe($,$e,_e){$?(Ae(t.POLYGON_OFFSET_FILL),(F!==$e||D!==_e)&&(t.polygonOffset($e,_e),F=$e,D=_e)):Ne(t.POLYGON_OFFSET_FILL)}function le($){$?Ae(t.SCISSOR_TEST):Ne(t.SCISSOR_TEST)}function I($){$===void 0&&($=t.TEXTURE0+U-1),fe!==$&&(t.activeTexture($),fe=$)}function P($,$e,_e){_e===void 0&&(fe===null?_e=t.TEXTURE0+U-1:_e=fe);let Le=Me[_e];Le===void 0&&(Le={type:void 0,texture:void 0},Me[_e]=Le),(Le.type!==$||Le.texture!==$e)&&(fe!==_e&&(t.activeTexture(_e),fe=_e),t.bindTexture($,$e||Ye[$]),Le.type=$,Le.texture=$e)}function Z(){let $=Me[fe];$!==void 0&&$.type!==void 0&&(t.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function xe(){try{t.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Te(){try{t.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ue(){try{t.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function He(){try{t.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ze(){try{t.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Re(){try{t.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ot(){try{t.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ke(){try{t.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function nt(){try{t.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Je(){try{t.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function lt($){Ie.equals($)===!1&&(t.scissor($.x,$.y,$.z,$.w),Ie.copy($))}function st($){ae.equals($)===!1&&(t.viewport($.x,$.y,$.z,$.w),ae.copy($))}function gt($,$e){let _e=c.get($e);_e===void 0&&(_e=new WeakMap,c.set($e,_e));let Le=_e.get($);Le===void 0&&(Le=t.getUniformBlockIndex($e,$.name),_e.set($,Le))}function wt($,$e){let Le=c.get($e).get($);l.get($e)!==Le&&(t.uniformBlockBinding($e,Le,$.__bindingPointIndex),l.set($e,Le))}function mt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},fe=null,Me={},h={},u=new WeakMap,d=[],p=null,m=!1,v=null,g=null,_=null,y=null,x=null,A=null,w=null,b=new dt(0,0,0),T=0,M=!1,S=null,R=null,k=null,F=null,D=null,Ie.set(0,0,t.canvas.width,t.canvas.height),ae.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ae,disable:Ne,bindFramebuffer:Be,drawBuffers:ee,useProgram:Ee,setBlending:C,setMaterial:X,setFlipSided:J,setCullFace:te,setLineWidth:he,setPolygonOffset:Fe,setScissorTest:le,activeTexture:I,bindTexture:P,unbindTexture:Z,compressedTexImage2D:xe,compressedTexImage3D:Te,texImage2D:nt,texImage3D:Je,updateUBOMapping:gt,uniformBlockBinding:wt,texStorage2D:ot,texStorage3D:ke,texSubImage2D:ue,texSubImage3D:He,compressedTexSubImage2D:ze,compressedTexSubImage3D:Re,scissor:lt,viewport:st,reset:mt}}function E5(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,f=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,P){return d?new OffscreenCanvas(I,P):Co("canvas")}function m(I,P,Z){let xe=1,Te=le(I);if((Te.width>Z||Te.height>Z)&&(xe=Z/Math.max(Te.width,Te.height)),xe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ue=Math.floor(xe*Te.width),He=Math.floor(xe*Te.height);h===void 0&&(h=p(ue,He));let ze=P?p(ue,He):h;return ze.width=ue,ze.height=He,ze.getContext("2d").drawImage(I,0,0,ue,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Te.width+"x"+Te.height+") to ("+ue+"x"+He+")."),ze}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Te.width+"x"+Te.height+")."),I;return I}function v(I){return I.generateMipmaps}function g(I){t.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?t.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function y(I,P,Z,xe,Te=!1){if(I!==null){if(t[I]!==void 0)return t[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ue=P;if(P===t.RED&&(Z===t.FLOAT&&(ue=t.R32F),Z===t.HALF_FLOAT&&(ue=t.R16F),Z===t.UNSIGNED_BYTE&&(ue=t.R8)),P===t.RED_INTEGER&&(Z===t.UNSIGNED_BYTE&&(ue=t.R8UI),Z===t.UNSIGNED_SHORT&&(ue=t.R16UI),Z===t.UNSIGNED_INT&&(ue=t.R32UI),Z===t.BYTE&&(ue=t.R8I),Z===t.SHORT&&(ue=t.R16I),Z===t.INT&&(ue=t.R32I)),P===t.RG&&(Z===t.FLOAT&&(ue=t.RG32F),Z===t.HALF_FLOAT&&(ue=t.RG16F),Z===t.UNSIGNED_BYTE&&(ue=t.RG8)),P===t.RG_INTEGER&&(Z===t.UNSIGNED_BYTE&&(ue=t.RG8UI),Z===t.UNSIGNED_SHORT&&(ue=t.RG16UI),Z===t.UNSIGNED_INT&&(ue=t.RG32UI),Z===t.BYTE&&(ue=t.RG8I),Z===t.SHORT&&(ue=t.RG16I),Z===t.INT&&(ue=t.RG32I)),P===t.RGB_INTEGER&&(Z===t.UNSIGNED_BYTE&&(ue=t.RGB8UI),Z===t.UNSIGNED_SHORT&&(ue=t.RGB16UI),Z===t.UNSIGNED_INT&&(ue=t.RGB32UI),Z===t.BYTE&&(ue=t.RGB8I),Z===t.SHORT&&(ue=t.RGB16I),Z===t.INT&&(ue=t.RGB32I)),P===t.RGBA_INTEGER&&(Z===t.UNSIGNED_BYTE&&(ue=t.RGBA8UI),Z===t.UNSIGNED_SHORT&&(ue=t.RGBA16UI),Z===t.UNSIGNED_INT&&(ue=t.RGBA32UI),Z===t.BYTE&&(ue=t.RGBA8I),Z===t.SHORT&&(ue=t.RGBA16I),Z===t.INT&&(ue=t.RGBA32I)),P===t.RGB&&Z===t.UNSIGNED_INT_5_9_9_9_REV&&(ue=t.RGB9_E5),P===t.RGBA){let He=Te?Hl:jt.getTransfer(xe);Z===t.FLOAT&&(ue=t.RGBA32F),Z===t.HALF_FLOAT&&(ue=t.RGBA16F),Z===t.UNSIGNED_BYTE&&(ue=He===pn?t.SRGB8_ALPHA8:t.RGBA8),Z===t.UNSIGNED_SHORT_4_4_4_4&&(ue=t.RGBA4),Z===t.UNSIGNED_SHORT_5_5_5_1&&(ue=t.RGB5_A1)}return(ue===t.R16F||ue===t.R32F||ue===t.RG16F||ue===t.RG32F||ue===t.RGBA16F||ue===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function x(I,P){let Z;return I?P===null||P===qr||P===Go?Z=t.DEPTH24_STENCIL8:P===Ds?Z=t.DEPTH32F_STENCIL8:P===Vo&&(Z=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===qr||P===Go?Z=t.DEPTH_COMPONENT24:P===Ds?Z=t.DEPTH_COMPONENT32F:P===Vo&&(Z=t.DEPTH_COMPONENT16),Z}function A(I,P){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ui&&I.minFilter!==si?Math.log2(Math.max(P.width,P.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?P.mipmaps.length:1}function w(I){let P=I.target;P.removeEventListener("dispose",w),T(P),P.isVideoTexture&&f.delete(P)}function b(I){let P=I.target;P.removeEventListener("dispose",b),S(P)}function T(I){let P=i.get(I);if(P.__webglInit===void 0)return;let Z=I.source,xe=u.get(Z);if(xe){let Te=xe[P.__cacheKey];Te.usedTimes--,Te.usedTimes===0&&M(I),Object.keys(xe).length===0&&u.delete(Z)}i.remove(I)}function M(I){let P=i.get(I);t.deleteTexture(P.__webglTexture);let Z=I.source,xe=u.get(Z);delete xe[P.__cacheKey],a.memory.textures--}function S(I){let P=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(P.__webglFramebuffer[xe]))for(let Te=0;Te<P.__webglFramebuffer[xe].length;Te++)t.deleteFramebuffer(P.__webglFramebuffer[xe][Te]);else t.deleteFramebuffer(P.__webglFramebuffer[xe]);P.__webglDepthbuffer&&t.deleteRenderbuffer(P.__webglDepthbuffer[xe])}else{if(Array.isArray(P.__webglFramebuffer))for(let xe=0;xe<P.__webglFramebuffer.length;xe++)t.deleteFramebuffer(P.__webglFramebuffer[xe]);else t.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&t.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&t.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let xe=0;xe<P.__webglColorRenderbuffer.length;xe++)P.__webglColorRenderbuffer[xe]&&t.deleteRenderbuffer(P.__webglColorRenderbuffer[xe]);P.__webglDepthRenderbuffer&&t.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let Z=I.textures;for(let xe=0,Te=Z.length;xe<Te;xe++){let ue=i.get(Z[xe]);ue.__webglTexture&&(t.deleteTexture(ue.__webglTexture),a.memory.textures--),i.remove(Z[xe])}i.remove(I)}let R=0;function k(){R=0}function F(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function D(I){let P=[];return P.push(I.wrapS),P.push(I.wrapT),P.push(I.wrapR||0),P.push(I.magFilter),P.push(I.minFilter),P.push(I.anisotropy),P.push(I.internalFormat),P.push(I.format),P.push(I.type),P.push(I.generateMipmaps),P.push(I.premultiplyAlpha),P.push(I.flipY),P.push(I.unpackAlignment),P.push(I.colorSpace),P.join()}function U(I,P){let Z=i.get(I);if(I.isVideoTexture&&he(I),I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){let xe=I.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(Z,I,P);return}}n.bindTexture(t.TEXTURE_2D,Z.__webglTexture,t.TEXTURE0+P)}function O(I,P){let Z=i.get(I);if(I.version>0&&Z.__version!==I.version){ae(Z,I,P);return}n.bindTexture(t.TEXTURE_2D_ARRAY,Z.__webglTexture,t.TEXTURE0+P)}function j(I,P){let Z=i.get(I);if(I.version>0&&Z.__version!==I.version){ae(Z,I,P);return}n.bindTexture(t.TEXTURE_3D,Z.__webglTexture,t.TEXTURE0+P)}function q(I,P){let Z=i.get(I);if(I.version>0&&Z.__version!==I.version){ye(Z,I,P);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Z.__webglTexture,t.TEXTURE0+P)}let fe={[gr]:t.REPEAT,[Vr]:t.CLAMP_TO_EDGE,[Qf]:t.MIRRORED_REPEAT},Me={[Ui]:t.NEAREST,[wv]:t.NEAREST_MIPMAP_NEAREST,[_c]:t.NEAREST_MIPMAP_LINEAR,[si]:t.LINEAR,[Xh]:t.LINEAR_MIPMAP_NEAREST,[ls]:t.LINEAR_MIPMAP_LINEAR},De={[Cv]:t.NEVER,[kv]:t.ALWAYS,[Rv]:t.LESS,[Lm]:t.LEQUAL,[Pv]:t.EQUAL,[Dv]:t.GEQUAL,[Iv]:t.GREATER,[Lv]:t.NOTEQUAL};function pe(I,P){if(P.type===Ds&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===si||P.magFilter===Xh||P.magFilter===_c||P.magFilter===ls||P.minFilter===si||P.minFilter===Xh||P.minFilter===_c||P.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(I,t.TEXTURE_WRAP_S,fe[P.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,fe[P.wrapT]),(I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)&&t.texParameteri(I,t.TEXTURE_WRAP_R,fe[P.wrapR]),t.texParameteri(I,t.TEXTURE_MAG_FILTER,Me[P.magFilter]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,Me[P.minFilter]),P.compareFunction&&(t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,De[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Ui||P.minFilter!==_c&&P.minFilter!==ls||P.type===Ds&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");t.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Ie(I,P){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,P.addEventListener("dispose",w));let xe=P.source,Te=u.get(xe);Te===void 0&&(Te={},u.set(xe,Te));let ue=D(P);if(ue!==I.__cacheKey){Te[ue]===void 0&&(Te[ue]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),Te[ue].usedTimes++;let He=Te[I.__cacheKey];He!==void 0&&(Te[I.__cacheKey].usedTimes--,He.usedTimes===0&&M(P)),I.__cacheKey=ue,I.__webglTexture=Te[ue].texture}return Z}function ae(I,P,Z){let xe=t.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(xe=t.TEXTURE_2D_ARRAY),P.isData3DTexture&&(xe=t.TEXTURE_3D);let Te=Ie(I,P),ue=P.source;n.bindTexture(xe,I.__webglTexture,t.TEXTURE0+Z);let He=i.get(ue);if(ue.version!==He.__version||Te===!0){n.activeTexture(t.TEXTURE0+Z);let ze=jt.getPrimaries(jt.workingColorSpace),Re=P.colorSpace===ks?null:jt.getPrimaries(P.colorSpace),ot=P.colorSpace===ks||ze===Re?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let ke=m(P.image,!1,s.maxTextureSize);ke=Fe(P,ke);let nt=r.convert(P.format,P.colorSpace),Je=r.convert(P.type),lt=y(P.internalFormat,nt,Je,P.colorSpace,P.isVideoTexture);pe(xe,P);let st,gt=P.mipmaps,wt=P.isVideoTexture!==!0,mt=He.__version===void 0||Te===!0,$=ue.dataReady,$e=A(P,ke);if(P.isDepthTexture)lt=x(P.format===Ho,P.type),mt&&(wt?n.texStorage2D(t.TEXTURE_2D,1,lt,ke.width,ke.height):n.texImage2D(t.TEXTURE_2D,0,lt,ke.width,ke.height,0,nt,Je,null));else if(P.isDataTexture)if(gt.length>0){wt&&mt&&n.texStorage2D(t.TEXTURE_2D,$e,lt,gt[0].width,gt[0].height);for(let _e=0,Le=gt.length;_e<Le;_e++)st=gt[_e],wt?$&&n.texSubImage2D(t.TEXTURE_2D,_e,0,0,st.width,st.height,nt,Je,st.data):n.texImage2D(t.TEXTURE_2D,_e,lt,st.width,st.height,0,nt,Je,st.data);P.generateMipmaps=!1}else wt?(mt&&n.texStorage2D(t.TEXTURE_2D,$e,lt,ke.width,ke.height),$&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ke.width,ke.height,nt,Je,ke.data)):n.texImage2D(t.TEXTURE_2D,0,lt,ke.width,ke.height,0,nt,Je,ke.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){wt&&mt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,$e,lt,gt[0].width,gt[0].height,ke.depth);for(let _e=0,Le=gt.length;_e<Le;_e++)if(st=gt[_e],P.format!==Ni)if(nt!==null)if(wt){if($)if(P.layerUpdates.size>0){let it=zm(st.width,st.height,P.format,P.type);for(let We of P.layerUpdates){let Dt=st.data.subarray(We*it/st.data.BYTES_PER_ELEMENT,(We+1)*it/st.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_e,0,0,We,st.width,st.height,1,nt,Dt)}P.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,_e,0,0,0,st.width,st.height,ke.depth,nt,st.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,_e,lt,st.width,st.height,ke.depth,0,st.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?$&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,_e,0,0,0,st.width,st.height,ke.depth,nt,Je,st.data):n.texImage3D(t.TEXTURE_2D_ARRAY,_e,lt,st.width,st.height,ke.depth,0,nt,Je,st.data)}else{wt&&mt&&n.texStorage2D(t.TEXTURE_2D,$e,lt,gt[0].width,gt[0].height);for(let _e=0,Le=gt.length;_e<Le;_e++)st=gt[_e],P.format!==Ni?nt!==null?wt?$&&n.compressedTexSubImage2D(t.TEXTURE_2D,_e,0,0,st.width,st.height,nt,st.data):n.compressedTexImage2D(t.TEXTURE_2D,_e,lt,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?$&&n.texSubImage2D(t.TEXTURE_2D,_e,0,0,st.width,st.height,nt,Je,st.data):n.texImage2D(t.TEXTURE_2D,_e,lt,st.width,st.height,0,nt,Je,st.data)}else if(P.isDataArrayTexture)if(wt){if(mt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,$e,lt,ke.width,ke.height,ke.depth),$)if(P.layerUpdates.size>0){let _e=zm(ke.width,ke.height,P.format,P.type);for(let Le of P.layerUpdates){let it=ke.data.subarray(Le*_e/ke.data.BYTES_PER_ELEMENT,(Le+1)*_e/ke.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Le,ke.width,ke.height,1,nt,Je,it)}P.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ke.width,ke.height,ke.depth,nt,Je,ke.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,lt,ke.width,ke.height,ke.depth,0,nt,Je,ke.data);else if(P.isData3DTexture)wt?(mt&&n.texStorage3D(t.TEXTURE_3D,$e,lt,ke.width,ke.height,ke.depth),$&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ke.width,ke.height,ke.depth,nt,Je,ke.data)):n.texImage3D(t.TEXTURE_3D,0,lt,ke.width,ke.height,ke.depth,0,nt,Je,ke.data);else if(P.isFramebufferTexture){if(mt)if(wt)n.texStorage2D(t.TEXTURE_2D,$e,lt,ke.width,ke.height);else{let _e=ke.width,Le=ke.height;for(let it=0;it<$e;it++)n.texImage2D(t.TEXTURE_2D,it,lt,_e,Le,0,nt,Je,null),_e>>=1,Le>>=1}}else if(gt.length>0){if(wt&&mt){let _e=le(gt[0]);n.texStorage2D(t.TEXTURE_2D,$e,lt,_e.width,_e.height)}for(let _e=0,Le=gt.length;_e<Le;_e++)st=gt[_e],wt?$&&n.texSubImage2D(t.TEXTURE_2D,_e,0,0,nt,Je,st):n.texImage2D(t.TEXTURE_2D,_e,lt,nt,Je,st);P.generateMipmaps=!1}else if(wt){if(mt){let _e=le(ke);n.texStorage2D(t.TEXTURE_2D,$e,lt,_e.width,_e.height)}$&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,nt,Je,ke)}else n.texImage2D(t.TEXTURE_2D,0,lt,nt,Je,ke);v(P)&&g(xe),He.__version=ue.version,P.onUpdate&&P.onUpdate(P)}I.__version=P.version}function ye(I,P,Z){if(P.image.length!==6)return;let xe=Ie(I,P),Te=P.source;n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+Z);let ue=i.get(Te);if(Te.version!==ue.__version||xe===!0){n.activeTexture(t.TEXTURE0+Z);let He=jt.getPrimaries(jt.workingColorSpace),ze=P.colorSpace===ks?null:jt.getPrimaries(P.colorSpace),Re=P.colorSpace===ks||He===ze?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let ot=P.isCompressedTexture||P.image[0].isCompressedTexture,ke=P.image[0]&&P.image[0].isDataTexture,nt=[];for(let Le=0;Le<6;Le++)!ot&&!ke?nt[Le]=m(P.image[Le],!0,s.maxCubemapSize):nt[Le]=ke?P.image[Le].image:P.image[Le],nt[Le]=Fe(P,nt[Le]);let Je=nt[0],lt=r.convert(P.format,P.colorSpace),st=r.convert(P.type),gt=y(P.internalFormat,lt,st,P.colorSpace),wt=P.isVideoTexture!==!0,mt=ue.__version===void 0||xe===!0,$=Te.dataReady,$e=A(P,Je);pe(t.TEXTURE_CUBE_MAP,P);let _e;if(ot){wt&&mt&&n.texStorage2D(t.TEXTURE_CUBE_MAP,$e,gt,Je.width,Je.height);for(let Le=0;Le<6;Le++){_e=nt[Le].mipmaps;for(let it=0;it<_e.length;it++){let We=_e[it];P.format!==Ni?lt!==null?wt?$&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,it,0,0,We.width,We.height,lt,We.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,it,gt,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,it,0,0,We.width,We.height,lt,st,We.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,it,gt,We.width,We.height,0,lt,st,We.data)}}}else{if(_e=P.mipmaps,wt&&mt){_e.length>0&&$e++;let Le=le(nt[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,$e,gt,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(ke){wt?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,nt[Le].width,nt[Le].height,lt,st,nt[Le].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,gt,nt[Le].width,nt[Le].height,0,lt,st,nt[Le].data);for(let it=0;it<_e.length;it++){let Dt=_e[it].image[Le].image;wt?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,it+1,0,0,Dt.width,Dt.height,lt,st,Dt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,it+1,gt,Dt.width,Dt.height,0,lt,st,Dt.data)}}else{wt?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,lt,st,nt[Le]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,gt,lt,st,nt[Le]);for(let it=0;it<_e.length;it++){let We=_e[it];wt?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,it+1,0,0,lt,st,We.image[Le]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,it+1,gt,lt,st,We.image[Le])}}}v(P)&&g(t.TEXTURE_CUBE_MAP),ue.__version=Te.version,P.onUpdate&&P.onUpdate(P)}I.__version=P.version}function Ye(I,P,Z,xe,Te,ue){let He=r.convert(Z.format,Z.colorSpace),ze=r.convert(Z.type),Re=y(Z.internalFormat,He,ze,Z.colorSpace),ot=i.get(P),ke=i.get(Z);if(ke.__renderTarget=P,!ot.__hasExternalTextures){let nt=Math.max(1,P.width>>ue),Je=Math.max(1,P.height>>ue);Te===t.TEXTURE_3D||Te===t.TEXTURE_2D_ARRAY?n.texImage3D(Te,ue,Re,nt,Je,P.depth,0,He,ze,null):n.texImage2D(Te,ue,Re,nt,Je,0,He,ze,null)}n.bindFramebuffer(t.FRAMEBUFFER,I),te(P)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xe,Te,ke.__webglTexture,0,J(P)):(Te===t.TEXTURE_2D||Te>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Te<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,xe,Te,ke.__webglTexture,ue),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ae(I,P,Z){if(t.bindRenderbuffer(t.RENDERBUFFER,I),P.depthBuffer){let xe=P.depthTexture,Te=xe&&xe.isDepthTexture?xe.type:null,ue=x(P.stencilBuffer,Te),He=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ze=J(P);te(P)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ze,ue,P.width,P.height):Z?t.renderbufferStorageMultisample(t.RENDERBUFFER,ze,ue,P.width,P.height):t.renderbufferStorage(t.RENDERBUFFER,ue,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,He,t.RENDERBUFFER,I)}else{let xe=P.textures;for(let Te=0;Te<xe.length;Te++){let ue=xe[Te],He=r.convert(ue.format,ue.colorSpace),ze=r.convert(ue.type),Re=y(ue.internalFormat,He,ze,ue.colorSpace),ot=J(P);Z&&te(P)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,ot,Re,P.width,P.height):te(P)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ot,Re,P.width,P.height):t.renderbufferStorage(t.RENDERBUFFER,Re,P.width,P.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ne(I,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,I),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let xe=i.get(P.depthTexture);xe.__renderTarget=P,(!xe.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),U(P.depthTexture,0);let Te=xe.__webglTexture,ue=J(P);if(P.depthTexture.format===Ao)te(P)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Te,0,ue):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Te,0);else if(P.depthTexture.format===Ho)te(P)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Te,0,ue):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Te,0);else throw new Error("Unknown depthTexture format")}function Be(I){let P=i.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==I.depthTexture){let xe=I.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),xe){let Te=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,xe.removeEventListener("dispose",Te)};xe.addEventListener("dispose",Te),P.__depthDisposeCallback=Te}P.__boundDepthTexture=xe}if(I.depthTexture&&!P.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let xe=I.texture.mipmaps;xe&&xe.length>0?Ne(P.__webglFramebuffer[0],I):Ne(P.__webglFramebuffer,I)}else if(Z){P.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(n.bindFramebuffer(t.FRAMEBUFFER,P.__webglFramebuffer[xe]),P.__webglDepthbuffer[xe]===void 0)P.__webglDepthbuffer[xe]=t.createRenderbuffer(),Ae(P.__webglDepthbuffer[xe],I,!1);else{let Te=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=P.__webglDepthbuffer[xe];t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,Te,t.RENDERBUFFER,ue)}}else{let xe=I.texture.mipmaps;if(xe&&xe.length>0?n.bindFramebuffer(t.FRAMEBUFFER,P.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=t.createRenderbuffer(),Ae(P.__webglDepthbuffer,I,!1);else{let Te=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=P.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,Te,t.RENDERBUFFER,ue)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ee(I,P,Z){let xe=i.get(I);P!==void 0&&Ye(xe.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Z!==void 0&&Be(I)}function Ee(I){let P=I.texture,Z=i.get(I),xe=i.get(P);I.addEventListener("dispose",b);let Te=I.textures,ue=I.isWebGLCubeRenderTarget===!0,He=Te.length>1;if(He||(xe.__webglTexture===void 0&&(xe.__webglTexture=t.createTexture()),xe.__version=P.version,a.memory.textures++),ue){Z.__webglFramebuffer=[];for(let ze=0;ze<6;ze++)if(P.mipmaps&&P.mipmaps.length>0){Z.__webglFramebuffer[ze]=[];for(let Re=0;Re<P.mipmaps.length;Re++)Z.__webglFramebuffer[ze][Re]=t.createFramebuffer()}else Z.__webglFramebuffer[ze]=t.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ze=0;ze<P.mipmaps.length;ze++)Z.__webglFramebuffer[ze]=t.createFramebuffer()}else Z.__webglFramebuffer=t.createFramebuffer();if(He)for(let ze=0,Re=Te.length;ze<Re;ze++){let ot=i.get(Te[ze]);ot.__webglTexture===void 0&&(ot.__webglTexture=t.createTexture(),a.memory.textures++)}if(I.samples>0&&te(I)===!1){Z.__webglMultisampledFramebuffer=t.createFramebuffer(),Z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ze=0;ze<Te.length;ze++){let Re=Te[ze];Z.__webglColorRenderbuffer[ze]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Z.__webglColorRenderbuffer[ze]);let ot=r.convert(Re.format,Re.colorSpace),ke=r.convert(Re.type),nt=y(Re.internalFormat,ot,ke,Re.colorSpace,I.isXRRenderTarget===!0),Je=J(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,Je,nt,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ze,t.RENDERBUFFER,Z.__webglColorRenderbuffer[ze])}t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=t.createRenderbuffer(),Ae(Z.__webglDepthRenderbuffer,I,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ue){n.bindTexture(t.TEXTURE_CUBE_MAP,xe.__webglTexture),pe(t.TEXTURE_CUBE_MAP,P);for(let ze=0;ze<6;ze++)if(P.mipmaps&&P.mipmaps.length>0)for(let Re=0;Re<P.mipmaps.length;Re++)Ye(Z.__webglFramebuffer[ze][Re],I,P,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Re);else Ye(Z.__webglFramebuffer[ze],I,P,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0);v(P)&&g(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(He){for(let ze=0,Re=Te.length;ze<Re;ze++){let ot=Te[ze],ke=i.get(ot);n.bindTexture(t.TEXTURE_2D,ke.__webglTexture),pe(t.TEXTURE_2D,ot),Ye(Z.__webglFramebuffer,I,ot,t.COLOR_ATTACHMENT0+ze,t.TEXTURE_2D,0),v(ot)&&g(t.TEXTURE_2D)}n.unbindTexture()}else{let ze=t.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ze=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ze,xe.__webglTexture),pe(ze,P),P.mipmaps&&P.mipmaps.length>0)for(let Re=0;Re<P.mipmaps.length;Re++)Ye(Z.__webglFramebuffer[Re],I,P,t.COLOR_ATTACHMENT0,ze,Re);else Ye(Z.__webglFramebuffer,I,P,t.COLOR_ATTACHMENT0,ze,0);v(P)&&g(ze),n.unbindTexture()}I.depthBuffer&&Be(I)}function ie(I){let P=I.textures;for(let Z=0,xe=P.length;Z<xe;Z++){let Te=P[Z];if(v(Te)){let ue=_(I),He=i.get(Te).__webglTexture;n.bindTexture(ue,He),g(ue),n.unbindTexture()}}}let oe=[],C=[];function X(I){if(I.samples>0){if(te(I)===!1){let P=I.textures,Z=I.width,xe=I.height,Te=t.COLOR_BUFFER_BIT,ue=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,He=i.get(I),ze=P.length>1;if(ze)for(let ot=0;ot<P.length;ot++)n.bindFramebuffer(t.FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ot,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,He.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ot,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer);let Re=I.texture.mipmaps;Re&&Re.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,He.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let ot=0;ot<P.length;ot++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Te|=t.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Te|=t.STENCIL_BUFFER_BIT)),ze){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,He.__webglColorRenderbuffer[ot]);let ke=i.get(P[ot]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ke,0)}t.blitFramebuffer(0,0,Z,xe,0,0,Z,xe,Te,t.NEAREST),l===!0&&(oe.length=0,C.length=0,oe.push(t.COLOR_ATTACHMENT0+ot),I.depthBuffer&&I.resolveDepthBuffer===!1&&(oe.push(ue),C.push(ue),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,C)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,oe))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ze)for(let ot=0;ot<P.length;ot++){n.bindFramebuffer(t.FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ot,t.RENDERBUFFER,He.__webglColorRenderbuffer[ot]);let ke=i.get(P[ot]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,He.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ot,t.TEXTURE_2D,ke,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let P=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[P])}}}function J(I){return Math.min(s.maxSamples,I.samples)}function te(I){let P=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function he(I){let P=a.render.frame;f.get(I)!==P&&(f.set(I,P),I.update())}function Fe(I,P){let Z=I.colorSpace,xe=I.format,Te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==vr&&Z!==ks&&(jt.getTransfer(Z)===pn?(xe!==Ni||Te!==Ls)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),P}function le(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=j,this.setTextureCube=q,this.rebindTextures=ee,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=te}function C5(t,e){function n(i,s=ks){let r,a=jt.getTransfer(s);if(i===Ls)return t.UNSIGNED_BYTE;if(i===Yh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Kh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Am)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===wm)return t.BYTE;if(i===Tm)return t.SHORT;if(i===Vo)return t.UNSIGNED_SHORT;if(i===$h)return t.INT;if(i===qr)return t.UNSIGNED_INT;if(i===Ds)return t.FLOAT;if(i===Bi)return t.HALF_FLOAT;if(i===Em)return t.ALPHA;if(i===Cm)return t.RGB;if(i===Ni)return t.RGBA;if(i===Ao)return t.DEPTH_COMPONENT;if(i===Ho)return t.DEPTH_STENCIL;if(i===Zh)return t.RED;if(i===jh)return t.RED_INTEGER;if(i===Rm)return t.RG;if(i===Jh)return t.RG_INTEGER;if(i===Qh)return t.RGBA_INTEGER;if(i===bc||i===Sc||i===wc||i===Tc)if(a===pn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===bc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===bc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eu||i===tu||i===nu||i===iu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===iu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===su||i===ru||i===au)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===su||i===ru)return a===pn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===au)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ou||i===lu||i===cu||i===fu||i===hu||i===uu||i===du||i===pu||i===mu||i===gu||i===vu||i===xu||i===yu||i===Mu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ou)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lu)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cu)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fu)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hu)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uu)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===du)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pu)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mu)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gu)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vu)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xu)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yu)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mu)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ac||i===_u||i===bu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ac)return a===pn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_u)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pm||i===Su||i===wu||i===Tu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Go?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var R5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P5=`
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

}`,Qm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){let s=new Ai,r=e.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!==i.depthNear||n.depthFar!==i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new Bt({vertexShader:R5,fragmentShader:P5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ut(new Wt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},e0=class extends xr{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,p=null,m=new Qm,v=n.getContextAttributes(),g=null,_=null,y=[],x=[],A=new Ue,w=null,b=new Jn;b.viewport=new hn;let T=new Jn;T.viewport=new hn;let M=[b,T],S=new Ah,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let ye=y[ae];return ye===void 0&&(ye=new Io,y[ae]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(ae){let ye=y[ae];return ye===void 0&&(ye=new Io,y[ae]=ye),ye.getGripSpace()},this.getHand=function(ae){let ye=y[ae];return ye===void 0&&(ye=new Io,y[ae]=ye),ye.getHandSpace()};function F(ae){let ye=x.indexOf(ae.inputSource);if(ye===-1)return;let Ye=y[ye];Ye!==void 0&&(Ye.update(ae.inputSource,ae.frame,c||a),Ye.dispatchEvent({type:ae.type,data:ae.inputSource}))}function D(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",U);for(let ae=0;ae<y.length;ae++){let ye=x[ae];ye!==null&&(x[ae]=null,y[ae].disconnect(ye))}R=null,k=null,m.reset(),e.setRenderTarget(g),d=null,u=null,h=null,s=null,_=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",D),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ye=null,Ae=null,Ne=null;v.depth&&(Ne=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ye=v.stencil?Ho:Ao,Ae=v.stencil?Go:qr);let Be={colorFormat:n.RGBA8,depthFormat:Ne,scaleFactor:r};h=new XRWebGLBinding(s,n),u=h.createProjectionLayer(Be),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Kn(u.textureWidth,u.textureHeight,{format:Ni,type:Ls,depthTexture:new Jl(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,Ye),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Ye={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,n,Ye),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Kn(d.framebufferWidth,d.framebufferHeight,{format:Ni,type:Ls,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ie.setContext(s),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(ae){for(let ye=0;ye<ae.removed.length;ye++){let Ye=ae.removed[ye],Ae=x.indexOf(Ye);Ae>=0&&(x[Ae]=null,y[Ae].disconnect(Ye))}for(let ye=0;ye<ae.added.length;ye++){let Ye=ae.added[ye],Ae=x.indexOf(Ye);if(Ae===-1){for(let Be=0;Be<y.length;Be++)if(Be>=x.length){x.push(Ye),Ae=Be;break}else if(x[Be]===null){x[Be]=Ye,Ae=Be;break}if(Ae===-1)break}let Ne=y[Ae];Ne&&Ne.connect(Ye)}}let O=new G,j=new G;function q(ae,ye,Ye){O.setFromMatrixPosition(ye.matrixWorld),j.setFromMatrixPosition(Ye.matrixWorld);let Ae=O.distanceTo(j),Ne=ye.projectionMatrix.elements,Be=Ye.projectionMatrix.elements,ee=Ne[14]/(Ne[10]-1),Ee=Ne[14]/(Ne[10]+1),ie=(Ne[9]+1)/Ne[5],oe=(Ne[9]-1)/Ne[5],C=(Ne[8]-1)/Ne[0],X=(Be[8]+1)/Be[0],J=ee*C,te=ee*X,he=Ae/(-C+X),Fe=he*-C;if(ye.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(Fe),ae.translateZ(he),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),Ne[10]===-1)ae.projectionMatrix.copy(ye.projectionMatrix),ae.projectionMatrixInverse.copy(ye.projectionMatrixInverse);else{let le=ee+he,I=Ee+he,P=J-Fe,Z=te+(Ae-Fe),xe=ie*Ee/I*le,Te=oe*Ee/I*le;ae.projectionMatrix.makePerspective(P,Z,xe,Te,le,I),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function fe(ae,ye){ye===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(ye.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let ye=ae.near,Ye=ae.far;m.texture!==null&&(m.depthNear>0&&(ye=m.depthNear),m.depthFar>0&&(Ye=m.depthFar)),S.near=T.near=b.near=ye,S.far=T.far=b.far=Ye,(R!==S.near||k!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,k=S.far),b.layers.mask=ae.layers.mask|2,T.layers.mask=ae.layers.mask|4,S.layers.mask=b.layers.mask|T.layers.mask;let Ae=ae.parent,Ne=S.cameras;fe(S,Ae);for(let Be=0;Be<Ne.length;Be++)fe(Ne[Be],Ae);Ne.length===2?q(S,b,T):S.projectionMatrix.copy(b.projectionMatrix),Me(ae,S,Ae)};function Me(ae,ye,Ye){Ye===null?ae.matrix.copy(ye.matrixWorld):(ae.matrix.copy(Ye.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(ye.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(ye.projectionMatrix),ae.projectionMatrixInverse.copy(ye.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Eo*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(ae){l=ae,u!==null&&(u.fixedFoveation=ae),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ae)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(S)};let De=null;function pe(ae,ye){if(f=ye.getViewerPose(c||a),p=ye,f!==null){let Ye=f.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ae=!1;Ye.length!==S.cameras.length&&(S.cameras.length=0,Ae=!0);for(let ee=0;ee<Ye.length;ee++){let Ee=Ye[ee],ie=null;if(d!==null)ie=d.getViewport(Ee);else{let C=h.getViewSubImage(u,Ee);ie=C.viewport,ee===0&&(e.setRenderTargetTextures(_,C.colorTexture,C.depthStencilTexture),e.setRenderTarget(_))}let oe=M[ee];oe===void 0&&(oe=new Jn,oe.layers.enable(ee),oe.viewport=new hn,M[ee]=oe),oe.matrix.fromArray(Ee.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Ee.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ie.x,ie.y,ie.width,ie.height),ee===0&&(S.matrix.copy(oe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Ae===!0&&S.cameras.push(oe)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let ee=h.getDepthInformation(Ye[0]);ee&&ee.isValid&&ee.texture&&m.init(e,ee,s.renderState)}}for(let Ye=0;Ye<y.length;Ye++){let Ae=x[Ye],Ne=y[Ye];Ae!==null&&Ne!==void 0&&Ne.update(Ae,ye,c||a)}De&&De(ae,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),p=null}let Ie=new p2;Ie.setAnimationLoop(pe),this.setAnimationLoop=function(ae){De=ae},this.dispose=function(){}}},Pa=new Ki,I5=new un;function L5(t,e){function n(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function i(v,g){g.color.getRGB(v.fogColor.value,Um(t)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,_,y,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(v,g):g.isMeshToonMaterial?(r(v,g),h(v,g)):g.isMeshPhongMaterial?(r(v,g),f(v,g)):g.isMeshStandardMaterial?(r(v,g),u(v,g),g.isMeshPhysicalMaterial&&d(v,g,x)):g.isMeshMatcapMaterial?(r(v,g),p(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),m(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?l(v,g,_,y):g.isSpriteMaterial?c(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,n(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,n(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,n(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===Ci&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,n(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===Ci&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,n(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,n(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let _=e.get(g),y=_.envMap,x=_.envMapRotation;y&&(v.envMap.value=y,Pa.copy(x),Pa.x*=-1,Pa.y*=-1,Pa.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Pa.y*=-1,Pa.z*=-1),v.envMapRotation.value.setFromMatrix4(I5.makeRotationFromEuler(Pa)),v.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,n(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,_,y){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*_,v.scale.value=y*.5,g.map&&(v.map.value=g.map,n(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,n(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,n(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,n(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function f(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function h(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function u(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function d(v,g,_){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ci&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=_.texture,v.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,g){g.matcap&&(v.matcap.value=g.matcap)}function m(v,g){let _=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(_.matrixWorld),v.nearDistance.value=_.shadow.camera.near,v.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function D5(t,e,n,i){let s={},r={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let x=y.program;i.uniformBlockBinding(_,x)}function c(_,y){let x=s[_.id];x===void 0&&(p(_),x=f(_),s[_.id]=x,_.addEventListener("dispose",v));let A=y.program;i.updateUBOMapping(_,A);let w=e.render.frame;r[_.id]!==w&&(u(_),r[_.id]=w)}function f(_){let y=h();_.__bindingPointIndex=y;let x=t.createBuffer(),A=_.__size,w=_.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,A,w),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,y,x),x}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let y=s[_.id],x=_.uniforms,A=_.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let w=0,b=x.length;w<b;w++){let T=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,S=T.length;M<S;M++){let R=T[M];if(d(R,w,M,A)===!0){let k=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],D=0;for(let U=0;U<F.length;U++){let O=F[U],j=m(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,t.bufferSubData(t.UNIFORM_BUFFER,k+D,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,D),D+=j.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,k,R.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(_,y,x,A){let w=_.value,b=y+"_"+x;if(A[b]===void 0)return typeof w=="number"||typeof w=="boolean"?A[b]=w:A[b]=w.clone(),!0;{let T=A[b];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return A[b]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function p(_){let y=_.uniforms,x=0,A=16;for(let b=0,T=y.length;b<T;b++){let M=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,R=M.length;S<R;S++){let k=M[S],F=Array.isArray(k.value)?k.value:[k.value];for(let D=0,U=F.length;D<U;D++){let O=F[D],j=m(O),q=x%A,fe=q%j.boundary,Me=q+fe;x+=fe,Me!==0&&A-Me<j.storage&&(x+=A-Me),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=j.storage}}}let w=x%A;return w>0&&(x+=A-w),_.__size=x,_.__cache={},this}function m(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function v(_){let y=_.target;y.removeEventListener("dispose",v);let x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),t.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let _ in s)t.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:g}}var Ko=class{constructor(e={}){let{canvas:n=Fv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),m=new Int32Array(4),v=null,g=null,_=[],y=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=on;let w=0,b=0,T=null,M=-1,S=null,R=new hn,k=new hn,F=null,D=new dt(0),U=0,O=n.width,j=n.height,q=1,fe=null,Me=null,De=new hn(0,0,O,j),pe=new hn(0,0,O,j),Ie=!1,ae=new Do,ye=!1,Ye=!1,Ae=new un,Ne=new un,Be=new G,ee=new hn,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function oe(){return T===null?q:1}let C=i;function X(E,V){return n.getContext(E,V)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"176"}`),n.addEventListener("webglcontextlost",Le,!1),n.addEventListener("webglcontextrestored",it,!1),n.addEventListener("webglcontextcreationerror",We,!1),C===null){let V="webgl2";if(C=X(V,E),C===null)throw X(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let J,te,he,Fe,le,I,P,Z,xe,Te,ue,He,ze,Re,ot,ke,nt,Je,lt,st,gt,wt,mt,$;function $e(){J=new jw(C),J.init(),wt=new C5(C,J),te=new Ww(C,J,e,wt),he=new A5(C,J),te.reverseDepthBuffer&&u&&he.buffers.depth.setReversed(!0),Fe=new eT(C),le=new d5,I=new E5(C,J,he,le,te,wt,Fe),P=new Xw(x),Z=new Zw(x),xe=new aS(C),mt=new Gw(C,xe),Te=new Jw(C,xe,Fe,mt),ue=new nT(C,Te,xe,Fe),lt=new tT(C,te,I),ke=new qw(le),He=new u5(x,P,Z,J,te,mt,ke),ze=new L5(x,le),Re=new m5,ot=new _5(J),Je=new Vw(x,P,Z,he,ue,d,l),nt=new w5(x,ue,te),$=new D5(C,Fe,te,he),st=new Hw(C,J,Fe),gt=new Qw(C,J,Fe),Fe.programs=He.programs,x.capabilities=te,x.extensions=J,x.properties=le,x.renderLists=Re,x.shadowMap=nt,x.state=he,x.info=Fe}$e();let _e=new e0(x,C);this.xr=_e,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let E=J.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=J.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(O,j,!1))},this.getSize=function(E){return E.set(O,j)},this.setSize=function(E,V,Q=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=E,j=V,n.width=Math.floor(E*q),n.height=Math.floor(V*q),Q===!0&&(n.style.width=E+"px",n.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(O*q,j*q).floor()},this.setDrawingBufferSize=function(E,V,Q){O=E,j=V,q=Q,n.width=Math.floor(E*Q),n.height=Math.floor(V*Q),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(De)},this.setViewport=function(E,V,Q,H){E.isVector4?De.set(E.x,E.y,E.z,E.w):De.set(E,V,Q,H),he.viewport(R.copy(De).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy(pe)},this.setScissor=function(E,V,Q,H){E.isVector4?pe.set(E.x,E.y,E.z,E.w):pe.set(E,V,Q,H),he.scissor(k.copy(pe).multiplyScalar(q).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(E){he.setScissorTest(Ie=E)},this.setOpaqueSort=function(E){fe=E},this.setTransparentSort=function(E){Me=E},this.getClearColor=function(E){return E.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,Q=!0){let H=0;if(E){let B=!1;if(T!==null){let se=T.texture.format;B=se===Qh||se===Jh||se===jh}if(B){let se=T.texture.type,Ce=se===Ls||se===qr||se===Vo||se===Go||se===Yh||se===Kh,L=Je.getClearColor(),N=Je.getClearAlpha(),z=L.r,ce=L.g,ve=L.b;Ce?(p[0]=z,p[1]=ce,p[2]=ve,p[3]=N,C.clearBufferuiv(C.COLOR,0,p)):(m[0]=z,m[1]=ce,m[2]=ve,m[3]=N,C.clearBufferiv(C.COLOR,0,m))}else H|=C.COLOR_BUFFER_BIT}V&&(H|=C.DEPTH_BUFFER_BIT),Q&&(H|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Le,!1),n.removeEventListener("webglcontextrestored",it,!1),n.removeEventListener("webglcontextcreationerror",We,!1),Je.dispose(),Re.dispose(),ot.dispose(),le.dispose(),P.dispose(),Z.dispose(),ue.dispose(),mt.dispose(),$.dispose(),He.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Si),_e.removeEventListener("sessionend",lr),$n.stop()};function Le(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function it(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=Fe.autoReset,V=nt.enabled,Q=nt.autoUpdate,H=nt.needsUpdate,B=nt.type;$e(),Fe.autoReset=E,nt.enabled=V,nt.autoUpdate=Q,nt.needsUpdate=H,nt.type=B}function We(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Dt(E){let V=E.target;V.removeEventListener("dispose",Dt),en(V)}function en(E){Cn(E),le.remove(E)}function Cn(E){let V=le.get(E).programs;V!==void 0&&(V.forEach(function(Q){He.releaseProgram(Q)}),E.isShaderMaterial&&He.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,Q,H,B,se){V===null&&(V=Ee);let Ce=B.isMesh&&B.matrixWorld.determinant()<0,L=bt(E,V,Q,H,B);he.setMaterial(H,Ce);let N=Q.index,z=1;if(H.wireframe===!0){if(N=Te.getWireframeAttribute(Q),N===void 0)return;z=2}let ce=Q.drawRange,ve=Q.attributes.position,me=ce.start*z,qe=(ce.start+ce.count)*z;se!==null&&(me=Math.max(me,se.start*z),qe=Math.min(qe,(se.start+se.count)*z)),N!==null?(me=Math.max(me,0),qe=Math.min(qe,N.count)):ve!=null&&(me=Math.max(me,0),qe=Math.min(qe,ve.count));let Ve=qe-me;if(Ve<0||Ve===1/0)return;mt.setup(B,H,L,Q,N);let Ge,vt=st;if(N!==null&&(Ge=xe.get(N),vt=gt,vt.setIndex(Ge)),B.isMesh)H.wireframe===!0?(he.setLineWidth(H.wireframeLinewidth*oe()),vt.setMode(C.LINES)):vt.setMode(C.TRIANGLES);else if(B.isLine){let Ze=H.linewidth;Ze===void 0&&(Ze=1),he.setLineWidth(Ze*oe()),B.isLineSegments?vt.setMode(C.LINES):B.isLineLoop?vt.setMode(C.LINE_LOOP):vt.setMode(C.LINE_STRIP)}else B.isPoints?vt.setMode(C.POINTS):B.isSprite&&vt.setMode(C.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Ec("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))vt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ze=B._multiDrawStarts,At=B._multiDrawCounts,_t=B._multiDrawCount,Kt=N?xe.get(N).bytesPerElement:1,Sn=le.get(H).currentProgram.getUniforms();for(let rn=0;rn<_t;rn++)Sn.setValue(C,"_gl_DrawID",rn),vt.render(Ze[rn]/Kt,At[rn])}else if(B.isInstancedMesh)vt.renderInstances(me,Ve,B.count);else if(Q.isInstancedBufferGeometry){let Ze=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,At=Math.min(Q.instanceCount,Ze);vt.renderInstances(me,Ve,At)}else vt.render(me,Ve)};function zt(E,V,Q){E.transparent===!0&&E.side===ln&&E.forceSinglePass===!1?(E.side=Ci,E.needsUpdate=!0,be(E,V,Q),E.side=Ts,E.needsUpdate=!0,be(E,V,Q),E.side=ln):be(E,V,Q)}this.compile=function(E,V,Q=null){Q===null&&(Q=E),g=ot.get(Q),g.init(V),y.push(g),Q.traverseVisible(function(B){B.isLight&&B.layers.test(V.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))}),E!==Q&&E.traverseVisible(function(B){B.isLight&&B.layers.test(V.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))}),g.setupLights();let H=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let se=B.material;if(se)if(Array.isArray(se))for(let Ce=0;Ce<se.length;Ce++){let L=se[Ce];zt(L,Q,B),H.add(L)}else zt(se,Q,B),H.add(se)}),g=y.pop(),H},this.compileAsync=function(E,V,Q=null){let H=this.compile(E,V,Q);return new Promise(B=>{function se(){if(H.forEach(function(Ce){le.get(Ce).currentProgram.isReady()&&H.delete(Ce)}),H.size===0){B(E);return}setTimeout(se,10)}J.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let xn=null;function fi(E){xn&&xn(E)}function Si(){$n.stop()}function lr(){$n.start()}let $n=new p2;$n.setAnimationLoop(fi),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(E){xn=E,_e.setAnimationLoop(E),E===null?$n.stop():$n.start()},_e.addEventListener("sessionstart",Si),_e.addEventListener("sessionend",lr),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(V),V=_e.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,V,T),g=ot.get(E,y.length),g.init(V),y.push(g),Ne.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ae.setFromProjectionMatrix(Ne),Ye=this.localClippingEnabled,ye=ke.init(this.clippingPlanes,Ye),v=Re.get(E,_.length),v.init(),_.push(v),_e.enabled===!0&&_e.isPresenting===!0){let se=x.xr.getDepthSensingMesh();se!==null&&Bn(se,V,-1/0,x.sortObjects)}Bn(E,V,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(fe,Me),ie=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,ie&&Je.addToRenderList(v,E),this.info.render.frame++,ye===!0&&ke.beginShadows();let Q=g.state.shadowsArray;nt.render(Q,E,V),ye===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=v.opaque,B=v.transmissive;if(g.setupLights(),V.isArrayCamera){let se=V.cameras;if(B.length>0)for(let Ce=0,L=se.length;Ce<L;Ce++){let N=se[Ce];we(H,B,E,N)}ie&&Je.render(E);for(let Ce=0,L=se.length;Ce<L;Ce++){let N=se[Ce];re(v,E,N,N.viewport)}}else B.length>0&&we(H,B,E,V),ie&&Je.render(E),re(v,E,V);T!==null&&b===0&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(x,E,V),mt.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(g=y[y.length-1],ye===!0&&ke.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,_.pop(),_.length>0?v=_[_.length-1]:v=null};function Bn(E,V,Q,H){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ae.intersectsSprite(E)){H&&ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ne);let Ce=ue.update(E),L=E.material;L.visible&&v.push(E,Ce,L,Q,ee.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ae.intersectsObject(E))){let Ce=ue.update(E),L=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ee.copy(E.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ee.copy(Ce.boundingSphere.center)),ee.applyMatrix4(E.matrixWorld).applyMatrix4(Ne)),Array.isArray(L)){let N=Ce.groups;for(let z=0,ce=N.length;z<ce;z++){let ve=N[z],me=L[ve.materialIndex];me&&me.visible&&v.push(E,Ce,me,Q,ee.z,ve)}}else L.visible&&v.push(E,Ce,L,Q,ee.z,null)}}let se=E.children;for(let Ce=0,L=se.length;Ce<L;Ce++)Bn(se[Ce],V,Q,H)}function re(E,V,Q,H){let B=E.opaque,se=E.transmissive,Ce=E.transparent;g.setupLightsView(Q),ye===!0&&ke.setGlobalState(x.clippingPlanes,Q),H&&he.viewport(R.copy(H)),B.length>0&&Pe(B,V,Q),se.length>0&&Pe(se,V,Q),Ce.length>0&&Pe(Ce,V,Q),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function we(E,V,Q,H){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[H.id]===void 0&&(g.state.transmissionRenderTarget[H.id]=new Kn(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Bi:Ls,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let se=g.state.transmissionRenderTarget[H.id],Ce=H.viewport||R;se.setSize(Ce.z*x.transmissionResolutionScale,Ce.w*x.transmissionResolutionScale);let L=x.getRenderTarget();x.setRenderTarget(se),x.getClearColor(D),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),ie&&Je.render(Q);let N=x.toneMapping;x.toneMapping=Is;let z=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),g.setupLightsView(H),ye===!0&&ke.setGlobalState(x.clippingPlanes,H),Pe(E,Q,H),I.updateMultisampleRenderTarget(se),I.updateRenderTargetMipmap(se),J.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let ve=0,me=V.length;ve<me;ve++){let qe=V[ve],Ve=qe.object,Ge=qe.geometry,vt=qe.material,Ze=qe.group;if(vt.side===ln&&Ve.layers.test(H.layers)){let At=vt.side;vt.side=Ci,vt.needsUpdate=!0,ge(Ve,Q,H,Ge,vt,Ze),vt.side=At,vt.needsUpdate=!0,ce=!0}}ce===!0&&(I.updateMultisampleRenderTarget(se),I.updateRenderTargetMipmap(se))}x.setRenderTarget(L),x.setClearColor(D,U),z!==void 0&&(H.viewport=z),x.toneMapping=N}function Pe(E,V,Q){let H=V.isScene===!0?V.overrideMaterial:null;for(let B=0,se=E.length;B<se;B++){let Ce=E[B],L=Ce.object,N=Ce.geometry,z=Ce.group,ce=Ce.material;ce.allowOverride===!0&&H!==null&&(ce=H),L.layers.test(Q.layers)&&ge(L,V,Q,N,ce,z)}}function ge(E,V,Q,H,B,se){E.onBeforeRender(x,V,Q,H,B,se),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(x,V,Q,H,E,se),B.transparent===!0&&B.side===ln&&B.forceSinglePass===!1?(B.side=Ci,B.needsUpdate=!0,x.renderBufferDirect(Q,V,H,B,E,se),B.side=Ts,B.needsUpdate=!0,x.renderBufferDirect(Q,V,H,B,E,se),B.side=ln):x.renderBufferDirect(Q,V,H,B,E,se),E.onAfterRender(x,V,Q,H,B,se)}function be(E,V,Q){V.isScene!==!0&&(V=Ee);let H=le.get(E),B=g.state.lights,se=g.state.shadowsArray,Ce=B.state.version,L=He.getParameters(E,B.state,se,V,Q),N=He.getProgramCacheKey(L),z=H.programs;H.environment=E.isMeshStandardMaterial?V.environment:null,H.fog=V.fog,H.envMap=(E.isMeshStandardMaterial?Z:P).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,z===void 0&&(E.addEventListener("dispose",Dt),z=new Map,H.programs=z);let ce=z.get(N);if(ce!==void 0){if(H.currentProgram===ce&&H.lightsStateVersion===Ce)return et(E,L),ce}else L.uniforms=He.getUniforms(E),E.onBeforeCompile(L,x),ce=He.acquireProgram(L,N),z.set(N,ce),H.uniforms=L.uniforms;let ve=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ve.clippingPlanes=ke.uniform),et(E,L),H.needsLights=tt(E),H.lightsStateVersion=Ce,H.needsLights&&(ve.ambientLightColor.value=B.state.ambient,ve.lightProbe.value=B.state.probe,ve.directionalLights.value=B.state.directional,ve.directionalLightShadows.value=B.state.directionalShadow,ve.spotLights.value=B.state.spot,ve.spotLightShadows.value=B.state.spotShadow,ve.rectAreaLights.value=B.state.rectArea,ve.ltc_1.value=B.state.rectAreaLTC1,ve.ltc_2.value=B.state.rectAreaLTC2,ve.pointLights.value=B.state.point,ve.pointLightShadows.value=B.state.pointShadow,ve.hemisphereLights.value=B.state.hemi,ve.directionalShadowMap.value=B.state.directionalShadowMap,ve.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ve.spotShadowMap.value=B.state.spotShadowMap,ve.spotLightMatrix.value=B.state.spotLightMatrix,ve.spotLightMap.value=B.state.spotLightMap,ve.pointShadowMap.value=B.state.pointShadowMap,ve.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=ce,H.uniformsList=null,ce}function rt(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=$o.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function et(E,V){let Q=le.get(E);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function bt(E,V,Q,H,B){V.isScene!==!0&&(V=Ee),I.resetTextureUnits();let se=V.fog,Ce=H.isMeshStandardMaterial?V.environment:null,L=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:vr,N=(H.isMeshStandardMaterial?Z:P).get(H.envMap||Ce),z=H.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ce=!!Q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ve=!!Q.morphAttributes.position,me=!!Q.morphAttributes.normal,qe=!!Q.morphAttributes.color,Ve=Is;H.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ve=x.toneMapping);let Ge=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,vt=Ge!==void 0?Ge.length:0,Ze=le.get(H),At=g.state.lights;if(ye===!0&&(Ye===!0||E!==S)){let yt=E===S&&H.id===M;ke.setState(H,E,yt)}let _t=!1;H.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==At.state.version||Ze.outputColorSpace!==L||B.isBatchedMesh&&Ze.batching===!1||!B.isBatchedMesh&&Ze.batching===!0||B.isBatchedMesh&&Ze.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ze.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ze.instancing===!1||!B.isInstancedMesh&&Ze.instancing===!0||B.isSkinnedMesh&&Ze.skinning===!1||!B.isSkinnedMesh&&Ze.skinning===!0||B.isInstancedMesh&&Ze.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ze.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ze.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ze.instancingMorph===!1&&B.morphTexture!==null||Ze.envMap!==N||H.fog===!0&&Ze.fog!==se||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ke.numPlanes||Ze.numIntersection!==ke.numIntersection)||Ze.vertexAlphas!==z||Ze.vertexTangents!==ce||Ze.morphTargets!==ve||Ze.morphNormals!==me||Ze.morphColors!==qe||Ze.toneMapping!==Ve||Ze.morphTargetsCount!==vt)&&(_t=!0):(_t=!0,Ze.__version=H.version);let Kt=Ze.currentProgram;_t===!0&&(Kt=be(H,V,B));let Sn=!1,rn=!1,pt=!1,ft=Kt.getUniforms(),Ke=Ze.uniforms;if(he.useProgram(Kt.program)&&(Sn=!0,rn=!0,pt=!0),H.id!==M&&(M=H.id,rn=!0),Sn||S!==E){he.buffers.depth.getReversed()?(Ae.copy(E.projectionMatrix),Bv(Ae),Nv(Ae),ft.setValue(C,"projectionMatrix",Ae)):ft.setValue(C,"projectionMatrix",E.projectionMatrix),ft.setValue(C,"viewMatrix",E.matrixWorldInverse);let K=ft.map.cameraPosition;K!==void 0&&K.setValue(C,Be.setFromMatrixPosition(E.matrixWorld)),te.logarithmicDepthBuffer&&ft.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ft.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,rn=!0,pt=!0)}if(B.isSkinnedMesh){ft.setOptional(C,B,"bindMatrix"),ft.setOptional(C,B,"bindMatrixInverse");let yt=B.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),ft.setValue(C,"boneTexture",yt.boneTexture,I))}B.isBatchedMesh&&(ft.setOptional(C,B,"batchingTexture"),ft.setValue(C,"batchingTexture",B._matricesTexture,I),ft.setOptional(C,B,"batchingIdTexture"),ft.setValue(C,"batchingIdTexture",B._indirectTexture,I),ft.setOptional(C,B,"batchingColorTexture"),B._colorsTexture!==null&&ft.setValue(C,"batchingColorTexture",B._colorsTexture,I));let $t=Q.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&lt.update(B,Q,Kt),(rn||Ze.receiveShadow!==B.receiveShadow)&&(Ze.receiveShadow=B.receiveShadow,ft.setValue(C,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ke.envMap.value=N,Ke.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&V.environment!==null&&(Ke.envMapIntensity.value=V.environmentIntensity),rn&&(ft.setValue(C,"toneMappingExposure",x.toneMappingExposure),Ze.needsLights&&Qe(Ke,pt),se&&H.fog===!0&&ze.refreshFogUniforms(Ke,se),ze.refreshMaterialUniforms(Ke,H,q,j,g.state.transmissionRenderTarget[E.id]),$o.upload(C,rt(Ze),Ke,I)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&($o.upload(C,rt(Ze),Ke,I),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ft.setValue(C,"center",B.center),ft.setValue(C,"modelViewMatrix",B.modelViewMatrix),ft.setValue(C,"normalMatrix",B.normalMatrix),ft.setValue(C,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let yt=H.uniformsGroups;for(let K=0,Y=yt.length;K<Y;K++){let de=yt[K];$.update(de,Kt),$.bind(de,Kt)}}return Kt}function Qe(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function tt(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,V,Q){let H=le.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),le.get(E.texture).__webglTexture=V,le.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let Q=le.get(E);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0};let sn=C.createFramebuffer();this.setRenderTarget=function(E,V=0,Q=0){T=E,w=V,b=Q;let H=!0,B=null,se=!1,Ce=!1;if(E){let N=le.get(E);if(N.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(C.FRAMEBUFFER,null),H=!1;else if(N.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(N.__hasExternalTextures)I.rebindTextures(E,le.get(E.texture).__webglTexture,le.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ve=E.depthTexture;if(N.__boundDepthTexture!==ve){if(ve!==null&&le.has(ve)&&(E.width!==ve.image.width||E.height!==ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}let z=E.texture;(z.isData3DTexture||z.isDataArrayTexture||z.isCompressedArrayTexture)&&(Ce=!0);let ce=le.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ce[V])?B=ce[V][Q]:B=ce[V],se=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?B=le.get(E).__webglMultisampledFramebuffer:Array.isArray(ce)?B=ce[Q]:B=ce,R.copy(E.viewport),k.copy(E.scissor),F=E.scissorTest}else R.copy(De).multiplyScalar(q).floor(),k.copy(pe).multiplyScalar(q).floor(),F=Ie;if(Q!==0&&(B=sn),he.bindFramebuffer(C.FRAMEBUFFER,B)&&H&&he.drawBuffers(E,B),he.viewport(R),he.scissor(k),he.setScissorTest(F),se){let N=le.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+V,N.__webglTexture,Q)}else if(Ce){let N=le.get(E.texture),z=V;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,N.__webglTexture,Q,z)}else if(E!==null&&Q!==0){let N=le.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,N.__webglTexture,Q)}M=-1},this.readRenderTargetPixels=function(E,V,Q,H,B,se,Ce){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let L=le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(L=L[Ce]),L){he.bindFramebuffer(C.FRAMEBUFFER,L);try{let N=E.texture,z=N.format,ce=N.type;if(!te.textureFormatReadable(z)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-H&&Q>=0&&Q<=E.height-B&&C.readPixels(V,Q,H,B,wt.convert(z),wt.convert(ce),se)}finally{let N=T!==null?le.get(T).__webglFramebuffer:null;he.bindFramebuffer(C.FRAMEBUFFER,N)}}},this.readRenderTargetPixelsAsync=async function(E,V,Q,H,B,se,Ce){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let L=le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(L=L[Ce]),L)if(V>=0&&V<=E.width-H&&Q>=0&&Q<=E.height-B){he.bindFramebuffer(C.FRAMEBUFFER,L);let N=E.texture,z=N.format,ce=N.type;if(!te.textureFormatReadable(z))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ve),C.bufferData(C.PIXEL_PACK_BUFFER,se.byteLength,C.STREAM_READ),C.readPixels(V,Q,H,B,wt.convert(z),wt.convert(ce),0);let me=T!==null?le.get(T).__webglFramebuffer:null;he.bindFramebuffer(C.FRAMEBUFFER,me);let qe=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Uv(C,qe,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ve),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,se),C.deleteBuffer(ve),C.deleteSync(qe),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,Q=0){let H=Math.pow(2,-Q),B=Math.floor(E.image.width*H),se=Math.floor(E.image.height*H),Ce=V!==null?V.x:0,L=V!==null?V.y:0;I.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,Q,0,0,Ce,L,B,se),he.unbindTexture()};let St=C.createFramebuffer(),xt=C.createFramebuffer();this.copyTextureToTexture=function(E,V,Q=null,H=null,B=0,se=null){se===null&&(B!==0?(Ec("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=B,B=0):se=0);let Ce,L,N,z,ce,ve,me,qe,Ve,Ge=E.isCompressedTexture?E.mipmaps[se]:E.image;if(Q!==null)Ce=Q.max.x-Q.min.x,L=Q.max.y-Q.min.y,N=Q.isBox3?Q.max.z-Q.min.z:1,z=Q.min.x,ce=Q.min.y,ve=Q.isBox3?Q.min.z:0;else{let $t=Math.pow(2,-B);Ce=Math.floor(Ge.width*$t),L=Math.floor(Ge.height*$t),E.isDataArrayTexture?N=Ge.depth:E.isData3DTexture?N=Math.floor(Ge.depth*$t):N=1,z=0,ce=0,ve=0}H!==null?(me=H.x,qe=H.y,Ve=H.z):(me=0,qe=0,Ve=0);let vt=wt.convert(V.format),Ze=wt.convert(V.type),At;V.isData3DTexture?(I.setTexture3D(V,0),At=C.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(I.setTexture2DArray(V,0),At=C.TEXTURE_2D_ARRAY):(I.setTexture2D(V,0),At=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,V.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,V.unpackAlignment);let _t=C.getParameter(C.UNPACK_ROW_LENGTH),Kt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Sn=C.getParameter(C.UNPACK_SKIP_PIXELS),rn=C.getParameter(C.UNPACK_SKIP_ROWS),pt=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ge.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ge.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,z),C.pixelStorei(C.UNPACK_SKIP_ROWS,ce),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ve);let ft=E.isDataArrayTexture||E.isData3DTexture,Ke=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let $t=le.get(E),yt=le.get(V),K=le.get($t.__renderTarget),Y=le.get(yt.__renderTarget);he.bindFramebuffer(C.READ_FRAMEBUFFER,K.__webglFramebuffer),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let de=0;de<N;de++)ft&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,le.get(E).__webglTexture,B,ve+de),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,le.get(V).__webglTexture,se,Ve+de)),C.blitFramebuffer(z,ce,Ce,L,me,qe,Ce,L,C.DEPTH_BUFFER_BIT,C.NEAREST);he.bindFramebuffer(C.READ_FRAMEBUFFER,null),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||le.has(E)){let $t=le.get(E),yt=le.get(V);he.bindFramebuffer(C.READ_FRAMEBUFFER,St),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,xt);for(let K=0;K<N;K++)ft?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,$t.__webglTexture,B,ve+K):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,$t.__webglTexture,B),Ke?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,yt.__webglTexture,se,Ve+K):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,yt.__webglTexture,se),B!==0?C.blitFramebuffer(z,ce,Ce,L,me,qe,Ce,L,C.COLOR_BUFFER_BIT,C.NEAREST):Ke?C.copyTexSubImage3D(At,se,me,qe,Ve+K,z,ce,Ce,L):C.copyTexSubImage2D(At,se,me,qe,z,ce,Ce,L);he.bindFramebuffer(C.READ_FRAMEBUFFER,null),he.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Ke?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(At,se,me,qe,Ve,Ce,L,N,vt,Ze,Ge.data):V.isCompressedArrayTexture?C.compressedTexSubImage3D(At,se,me,qe,Ve,Ce,L,N,vt,Ge.data):C.texSubImage3D(At,se,me,qe,Ve,Ce,L,N,vt,Ze,Ge):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,se,me,qe,Ce,L,vt,Ze,Ge.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,se,me,qe,Ge.width,Ge.height,vt,Ge.data):C.texSubImage2D(C.TEXTURE_2D,se,me,qe,Ce,L,vt,Ze,Ge);C.pixelStorei(C.UNPACK_ROW_LENGTH,_t),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Kt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Sn),C.pixelStorei(C.UNPACK_SKIP_ROWS,rn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,pt),se===0&&V.generateMipmaps&&C.generateMipmap(At),he.unbindTexture()},this.copyTextureToTexture3D=function(E,V,Q=null,H=null,B=0){return Ec('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,V,Q,H,B)},this.initRenderTarget=function(E){le.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),he.unbindTexture()},this.resetState=function(){w=0,b=0,T=null,he.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ws}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(e),n.unpackColorSpace=jt._getUnpackColorSpace()}};var Da=`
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
`;function Fs(t){let e=t<2?[[68,116],[776,896]]:[[68,116],[747,896]],n=8,i=0,s=e.map(([l,c])=>{let f=l-i;return i+=c-l+n,{start:l,end:c,offset:f}}),r=t<2?596:730,a=t<2?686:813,o={start:r,end:a,offset:r-i};return{height:i+a-r,hudHeight:i-n,strips:s,nameStrip:o}}var M2=4.8,_2=1.15;function Pu(t,e){if(t<=0)return-1;let n=(t+e%113*.031)%M2/_2;return n<=1?n:-1}function y2(t){let{height:e,strips:n}=Fs(t);return n.map(({start:i,end:s,offset:r})=>`if(row>=${i}. && row<${s}.) ink=texture2D(kiraPrint,vec2(p.x,1.-(row-${r}.)/${e}.));`).join(`
  `)}var b2=(t=!1)=>`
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
  ${y2(0)}
#else
  ${y2(2)}
#endif
  ink.rgb=clamp(ink.rgb/max(ink.a,1./255.),0.,1.);
  ink=sRGBTransferEOTF(ink);
  float pulse=pow(.5+.5*cos(6.2831853*(p.x*.74+p.y*.39+dot(uTilt,vec2(.87,-.48))-uTime*.17)),8.);
  float faint=step(.89,uFoilSweep)*(.26+.74*pulse)${t?"*step(.5,uIsFoil)":""};
  // The printed lettering and counters keep their contrast under the prism.
  ink.rgb=kiraScreen(ink.rgb,ink.rgb*kiraPrism(p.x*1.3+p.y*.4+uTilt.x)*faint*.58);
  if(uIsFoil>.5 && uFoilSweep>=.96 && uTime>0.) {
    float pass=mod(uTime+seed*.031,${M2})/${_2};
#if CARD_RANK < 2
    const float top=${Fs(0).nameStrip.start}., bottom=${Fs(0).nameStrip.end}.;
    const float offset=${Fs(0).nameStrip.offset}., height=${Fs(0).height}.;
#else
    const float top=${Fs(2).nameStrip.start}., bottom=${Fs(2).nameStrip.end}.;
    const float offset=${Fs(2).nameStrip.offset}., height=${Fs(2).height}.;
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
`,S2=b2(),n0=b2(!0);function ka(t,e,n){let i=t[e]??0,s=t[e==="atk"?"normalAtk":"normalHp"]??i,r=Math.max(0,Math.min(1,(n-.35)/.65));return Math.round(s+(i-s)*r*r*(3-2*r))}function yi(t,e,n,i){let s=-.1+1.2*i,r=a=>(s-(1-a)*.35)/.65*e;t.beginPath(),t.moveTo(0,0),t.lineTo(r(0),0),t.lineTo(r(1),n),t.lineTo(0,n),t.closePath(),t.clip()}function jo(t,e,n,i){if(i<=0||i>=1)return;let s=-.1+1.2*i,r=o=>(s-(1-o)*.35)/.65*e,a=t.createLinearGradient(r(0),0,r(1),n);for(let[o,l]of[[0,"#f9d6ff"],[.24,"#e5ffff"],[.53,"#fff8d9"],[.78,"#d0e4ff"],[1,"#f9deff"]])a.addColorStop(o,l);t.save(),t.shadowColor="#e3d4ff",t.shadowBlur=12,t.globalAlpha*=Math.min(1,i*12,(1-i)*12),t.strokeStyle=a,t.lineWidth=e*.15,t.beginPath(),t.moveTo(r(0),0),t.lineTo(r(1),n),t.stroke(),t.lineWidth=e*.017,t.strokeStyle="#fffafa",t.stroke(),t.restore()}function cs(t,e,n,i,s){t.beginPath(),t.moveTo(e,n-i),t.quadraticCurveTo(e+i*.16,n-i*.16,e+i*.75,n),t.quadraticCurveTo(e+i*.16,n+i*.16,e,n+i),t.quadraticCurveTo(e-i*.16,n+i*.16,e-i*.75,n),t.quadraticCurveTo(e-i*.16,n-i*.16,e,n-i),t.fillStyle=s,t.fill()}var zi=640,Vi=896,E2=.73,C2=.27,Xr=.3,Lu=.055,i0=.17,R2=.48,s0=.49,Fa=[[2.2,-3.3],[3.6,-5.3]],P2=.65,Du=.82,k5=["#52e6ff","#5cffdb","#ffe86e","#ff70c8","#ad88ff"],F5=["#ffe08a","#fff6dc","#c684ff","#8f52e8"],U5,B5,N5,O5;function w2(t,e,n,i,s){t.beginPath(),t.moveTo(e,n-i*1.15),t.lineTo(e+i*.48,n),t.lineTo(e,n+i*1.15),t.lineTo(e-i*.48,n),t.closePath(),t.fillStyle=s,t.fill()}function z5(t,e,n,i,s,r,a,o=!1){let l=a[r],c=a[(r+2)%a.length];if(t.save(),t.translate(e,n),t.scale(s0,s0),t.rotate(s),i>9){let h=t.createRadialGradient(0,0,0,0,0,i);h.addColorStop(0,l+"e2"),h.addColorStop(.28,l+"86"),h.addColorStop(.66,c+"28"),h.addColorStop(1,c+"00"),t.fillStyle=h,t.fillRect(-i,-i,i*2,i*2),o||(t.save(),t.rotate(Math.PI/4),cs(t,0,0,i*.64,c),t.restore())}let f=t.createLinearGradient(-i*.36,-i*.65,i*.36,i*.65);f.addColorStop(0,l),f.addColorStop(.42,l),f.addColorStop(.54,"#fff8eb"),f.addColorStop(.68,c),f.addColorStop(1,c),o&&r%2===1?(w2(t,0,0,i*.92,f),w2(t,0,0,i*.38,"#fffaf0")):(cs(t,0,0,i,f),cs(t,0,0,i*.42,"#fffaff")),t.restore()}function I2(t,e=!1){let n=Fa.map(()=>{let o=document.createElement("canvas");return o.width=zi,o.height=Vi,o}),i=n.map(o=>o.getContext("2d")),s=e?5419:3917;function r(){return s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296}let a=e?[[9,13,6.2,20],[18,25,1.8,4.5]]:[[9,13,7.6,25],[18,25,2,5.5]];for(let[o,l,c,f]of a)for(let h=0;h<l;h++)for(let u=0;u<o;u++){let d=(u+r())*zi/o,p=(h+r())*Vi/l,m=c+f*r()**2,v=i[(u+h)%2],g=(r()-.5)*.95,_=Math.floor(r()*t.length),y=m*s0+1,x=[d],A=[p];d<y&&x.push(d+zi),d>zi-y&&x.push(d-zi),p<y&&A.push(p+Vi),p>Vi-y&&A.push(p-Vi);for(let w of x)for(let b of A)z5(v,w,b,m,g,_,t,e)}return n}function r0(){return U5??=I2(k5,!1)}function a0(){return B5??=I2(F5,!0)}var L2=`
varying vec2 ssrView;
uniform sampler2D ssrFirstStars, ssrSecondStars;
uniform sampler2D ssrGildedFirst, ssrGildedSecond;
float ssrStarReflection(float distance,float phase) {
  float lobe=1.-smoothstep(0.,${Xr},abs(distance));
  float glint=.76+.24*cos(phase+distance*21.);
  return lobe*glint;
}
vec3 ssrStarFinish(vec3 color,vec2 p) {
  float tilt=-ssrView.x+.30*ssrView.y, angle=abs(tilt);
  float baseVis=1.-smoothstep(${P2},${Du},angle);
  if(baseVis<=0.) return color;
  float signedTravel=clamp(tilt/${Du},-1.,1.);
  float center=.5+.42*signedTravel+.10*sin(uTime*.62+seed*.17);
  float position=p.x*${E2}+(1.-p.y)*${C2};
  float d=position-center;
  vec2 travelUV=uTime/vec2(${zi}.,-${Vi}.);
  float phase=uTime*2.65+signedTravel*18.;
  float a=ssrStarReflection(d-${Lu},phase);
  float b=ssrStarReflection(d+${Lu},phase+2.6);
  float veil=1.-smoothstep(0.,${Xr},abs(d));

  // Normal SSR: gilded champagne-amethyst foil flakes & velvet silk sweep (non-rainbow).
  float normalVis=baseVis*mix(.56,1.,smoothstep(0.,.18,angle));
  vec4 gFirst=decodeInk(texture2D(ssrGildedFirst,p-travelUV*vec2(${Fa[0].join(",")})));
  vec4 gSecond=decodeInk(texture2D(ssrGildedSecond,p-travelUV*vec2(${Fa[1].join(",")})));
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
  vec4 fFirst=decodeInk(texture2D(ssrFirstStars,p-travelUV*vec2(${Fa[0].join(",")})));
  vec4 fSecond=decodeInk(texture2D(ssrSecondStars,p-travelUV*vec2(${Fa[1].join(",")})));
  vec3 foilColor=mix(color,fFirst.rgb,fFirst.a*foilVis*${i0});
  foilColor=mix(foilColor,fSecond.rgb,fSecond.a*foilVis*${i0});
  vec3 spectral=kiraPrism(d*1.85+p.x*.32+uTime*.08);
  vec3 fReflected=fFirst.a*a*(fFirst.rgb*1.06+.18*spectral)+fSecond.a*b*(fSecond.rgb*1.06+.18*spectral);
  foilColor+=foilVis*(fReflected*${R2}+.075*veil*veil*spectral);
  return mix(normalColor,foilColor,foilMask);
}
`;function Rc(t,e,n){let i=Math.min(1,Math.max(0,(n-t)/(e-t)));return i*i*(3-2*i)}function T2(t,e,n){let i=n*E2/zi,s=n*C2/Vi,r=i*i+s*s,a=n>0?0:1,o=(e-Xr-a)/r,l=(e+Xr-a)/r;return t.createLinearGradient(o*i,o*s,l*i,l*s)}var Jo;function A2(t,e,n,i){let s=i?N5??=r0().map(o=>t.createPattern(o,"repeat")):O5??=a0().map(o=>t.createPattern(o,"repeat")),r=Fa[e][0]*n%zi,a=Fa[e][1]*n%Vi;t.save(),t.translate(r,a),t.fillStyle=s[e],t.fillRect(-r,-a,zi,Vi),t.restore()}function Iu(t,e,n,i,s){let r=e+.3*n,a=Math.abs(r),o=1-Rc(P2,Du,a);if(o<=0)return;let l=o*(s?.68+.32*Rc(0,.18,a):.56+.44*Rc(0,.18,a)),c=Math.max(-1,Math.min(1,r/Du)),f=.5+.42*c+.1*Math.sin(i*.62),h=1,u=i*2.65+c*18;Jo||(Jo=document.createElement("canvas"),Jo.width=zi,Jo.height=Vi);let d=Jo.getContext("2d");t.save(),t.globalAlpha*=l,t.save(),t.globalAlpha*=s?i0:.22;for(let m=0;m<2;m++)A2(t,m,i,s);t.restore(),t.globalCompositeOperation="screen";let p=T2(t,f,h);for(let m=0;m<=12;m++){let v=m/12,g=(2*v-1)*Xr,_=1-Rc(0,Xr,Math.abs(g));if(s){let y=[0,2.094,4.188].map(x=>Math.round(255*(.08+.92*Math.pow(.5+.5*Math.cos(g*13+i*.5+x),1.18))));p.addColorStop(v,`rgba(${y.join(",")},${.14*_*_})`)}else{let y=Math.pow(_,1.4),x=[Math.round(61+194*y),Math.round(15+194*y),Math.round(107-5*y)];p.addColorStop(v,`rgba(${x.join(",")},${.2*_})`)}}t.fillStyle=p,t.fillRect(0,0,zi,Vi),t.globalAlpha*=s?R2:.72;for(let m=0;m<2;m++){d.clearRect(0,0,zi,Vi),A2(d,m,i,s),d.save(),d.globalCompositeOperation="destination-in";let v=T2(d,f+(m===0?Lu:-Lu),h);for(let g=0;g<=12;g++){let _=g/12,y=(2*_-1)*Xr,x=1-Rc(0,Xr,Math.abs(y)),A=.76+.24*Math.cos(u+2.6*m+y*21);v.addColorStop(_,`rgba(255,255,255,${x*A})`)}d.fillStyle=v,d.fillRect(0,0,zi,Vi),d.restore(),t.drawImage(Jo,0,0)}t.restore()}function D2(t,e,n,i,s=0){if(s<=0){Iu(t,e,n,i,!1);return}if(s<1){Iu(t,e,n,i,!1),t.save(),yi(t,zi,Vi,s),Iu(t,e,n,i,!0),t.restore();return}Iu(t,e,n,i,!0)}var Gi={saber:"\u7834\u950B",caster:"\u9B54\u5BFC",shielder:"\u91CD\u88C5",ranger:"\u6E38\u4FA0",ex:"\u5384\u5492"},V5={saber:"shielder",shielder:"ranger",ranger:"saber",caster:"ex",ex:"caster"};function ku(t,e){return V5[t]===e?1.25:1}var k2=4,G5=16,H5=24,F2=`\u6BCF\u6B21\u51FA\u624B\u524D\uFF0C\u653B\u51FB\u529B\u63D0\u9AD8 ${k2}%\uFF0C\u6700\u591A\u7D2F\u8BA1\u63D0\u9AD8 ${G5}%\u3002`,U2=`\u5168\u961F\u5171\u4EAB\u53E0\u653B\u8FDB\u5EA6\uFF0C\u6BCF\u6B21\u51FA\u624B\u524D\u653B\u51FB\u529B\u63D0\u9AD8 ${k2}%\uFF0C\u6700\u591A\u7D2F\u8BA1\u63D0\u9AD8 ${H5}%\u3002`,W5=20,B2=30,N2=`\u7B2C 1\u30013\u30015\u2026\u6B21\u51FA\u624B\u547D\u4E2D\u65F6\uFF0C\u4F7F\u76EE\u6807\u4E0B\u56DE\u5408\u653B\u51FB\u964D\u4F4E ${W5}%\u3002\u53EF\u51C0\u5316\uFF0C\u4E0E\u666E\u901A\u8870\u5F31\u53D6\u8F83\u5F3A\u503C\u3002`;var Pc=[[255,111,216],[56,242,255],[255,225,90],[185,124,255]],Yr=1.5;function O2(t,e,n){let i=(e+n)*.5*1.5,s=(n-e)*.5*1.3;return{center:t,inner:i-s,outer:i+s}}var o0=[O2(-.041,.035,.145),O2(.229,.019,.093)],q5=o0.map(({center:t,inner:e,outer:n})=>`vec3(${t.toFixed(5)}, ${e.toFixed(5)}, ${n.toFixed(5)})`);function Ri(t,e=1){let n=(t-Math.floor(t))*Pc.length,i=Math.floor(n),s=n-i,r=s*s*(3-2*s);return`rgba(${Pc[i].map((o,l)=>Math.round(o+r*(Pc[(i+1)%Pc.length][l]-o))).join(",")},${e})`}var $r=Pc.map(t=>"vec3("+t.map(e=>(e/255).toFixed(5)).join(",")+")"),Qo=`
vec3 opalSpectrum(float phase) {
  float x = fract(phase) * 4.;
  float f = smoothstep(0.,1.,fract(x));
  vec3 stone = x < 1. ? mix(${$r[0]},${$r[1]},f)
             : x < 2. ? mix(${$r[1]},${$r[2]},f)
             : x < 3. ? mix(${$r[2]},${$r[3]},f)
                      : mix(${$r[3]},${$r[0]},f);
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
  return opalBands(uv,tilt,frameTime,${q5.join(", ")});
}
`;var l0=[[320,95,16],[320,785,15],[92,417,12],[548,417,13],[132,268,8],[508,268,8],[340.3,384.5,6.5],[396.4,427,8]],X5=l0.map(([t,e,n])=>`jewelPin(pixel, vec2(${t.toFixed(2)},${e.toFixed(2)}), ${n.toFixed(1)}, aa)`).join(" + "),z2=`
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
  return ${X5};
}
`,V2=`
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
`;var el=640,tl=896,$5={mirror:[.18,"#c9d1dd"],groove:[.38,"#4e586b"],rail:[.34,"#b6c1d0"],satin:[.48,"#c1cad7"],pearl:[.92,"#dae1ec"],facet:[.24,"#e3e8f1"],trace:[.055,"#eef3fb"],recess:[.52,"#79869a"],etch:[.64,"#66758b"]};function c0(t,e){let n=t,i=t+e;return new Path2D(`M${i} ${n}H${el-i}L${el-n} ${i}V${tl-i}L${el-i} ${tl-n}H${i}L${n} ${tl-i}V${i}Z`)}var Y5="M19 37L37 19H104L116 31L99 48H81L48 81V99L31 116L19 104Z",K5="M23 38L38 23H102L109 30L95 44H79L44 79V96L30 109L23 102Z",Z5="M38 129L129 38H202L169 71H143L71 143V228L38 261Z",j5="M174 75L207 42H307V68L278 97H202Z",J5="M38 278L75 241V163L108 130H141L96 175V268L58 306V365L38 385Z";function Q5(){return[0,1,2].map(t=>{let e=t*8;return new Path2D(`M${50+e} ${75-e}L${104+e} ${129-e}V${167-e}L${154+e} ${217-e}H${185+e}L${218+e} ${250-e}V${300-e}`)})}function f0(t,e,n){t.translate(e<0?el:0,n<0?tl:0),t.scale(e,n)}function Ua(t,e,n){let i=new Path2D;return i.arc(t,e,n,0,Math.PI*2),i}var Fu;function G2(){if(Fu)return Fu;let t=new Path2D(Y5),e=new Path2D("M0 0H640V896H0Z M320 95L548 417L320 785L92 417Z");for(let n of[1,-1])for(let i of[1,-1])e.addPath(t,new DOMMatrix([n,0,0,i,n<0?el:0,i<0?tl:0]));return Fu={clasps:t,cap:new Path2D(K5),exposed:e,lip:c0(8,14),rail:c0(29,31),traces:Q5(),plates:[[new Path2D(Z5),45],[new Path2D(j5),0],[new Path2D(J5),-45]]},Fu}function h0(t,e=!1){t.save(),t.lineJoin="round";let n=(l,c,f=0)=>{let[h,u]=$5[l],d=f==="contour"?255:Math.round((f+180)%180*254/180);return e?`rgb(${Math.round(c*255)},${d},${Math.round(h*255)})`:u};function i(l,c,f,h){t.fillStyle=n(c,f,h),t.fill(l)}function s(l,c,f,h,u){t.strokeStyle=n(f,h,u),t.lineWidth=c,t.stroke(l)}let r=G2(),a=new Path2D;a.rect(0,0,el,tl),i(a,"mirror",.37,"contour");for(let[l,c,f,h]of[[2,14,"facet",.52],[4,14,"mirror",.68],[7,14,"mirror",.78],[12,14,"facet",.73],[14,15,"recess",.43],[15.5,16,"groove",.17],[20.5,18,"recess",.31],[22.5,22,"facet",.58],[25,27,"rail",.65],[33,35,"mirror",.59],[35,36,"groove",.25],[37,37,"pearl",.42]])i(c0(l,c),f,h,"contour");s(r.rail,4.2,"recess",.32,"contour"),s(r.rail,2.3,"trace",.61,"contour");for(let l of[1,-1])for(let c of[1,-1]){t.save(),f0(t,l,c);let f=l*c*45;for(let[m,v]of r.plates){let g=v*l*c;s(m,3.4,"recess",.28,g),s(m,1.9,"facet",.52,g),i(m,"satin",.47,g)}let h=new Path2D("M39 388L62 365V326L109 279V192L145 156H185L239 102H282L303 81");s(h,1.8,"recess",.3,f),s(h,.65,"facet",.41,f);for(let[m,v]of r.traces.entries()){let g=m===0?6.1:4.5;s(v,g,"recess",.24,f),s(v,g-1.65,"mirror",.53,f),s(v,g-2.65,"trace",.68,f);let _=m*8,y=Ua(218+_,300-_,3.5-m*.45);i(y,"recess",.3),s(y,1.6,"trace",.62,f)}let u=new Path2D;for(let m=0;m<23;m++){let v=138+m*9,g=m%5===0?6:3;u.moveTo(25,v),u.lineTo(25+g,v)}for(let m=0;m<17;m++){let v=140+m*8;u.moveTo(v,25),u.lineTo(v,m%4===0?31:28)}s(u,1.2,"etch",.39),s(r.clasps,4.8,"groove",.19,f),i(r.clasps,"mirror",.58,f),s(r.cap,3.4,"facet",.76,f),i(r.cap,"satin",.82,-f);let d=Ua(44,44,13.5);i(d,"groove",.16),s(d,1.8,"facet",.78),i(Ua(44,44,10.5),"rail",.56,f),s(Ua(44,44,7),1.4,"recess",.25);let p=new Path2D("M32 44H40 M48 44H56 M44 32V40 M44 48V56");s(p,1.55,"etch",.19),i(Ua(44,44,1.85),"facet",.8);for(let[m,v]of[[86,32],[32,86]])i(Ua(m,v,5.2),"groove",.18),i(Ua(m-.3,v-.5,3.4),"mirror",.62,f),s(new Path2D(`M${m-1.8} ${v+1.8}l3.6 -3.6`),1.45,"groove",.19);t.restore()}let o=new Path2D("M187 836L194 829H446L453 836L446 843H194Z");s(o,2.8,"recess",.28),i(o,"satin",.49),t.font='600 8px Consolas, "Liberation Mono", monospace',t.textAlign="center",t.textBaseline="middle",t.letterSpacing=".60px",t.fillStyle=n("etch",.24),t.fillText("UR // OPAL PRISM FOIL \xB7 LIMITED ARCHIVE",320,836.5),t.restore()}function H2(t,e,n,i,s=!1){let r=G2();t.save();let a=t.createConicGradient(i*.24+e*2.4+n,320,448),o=[[0,"#cbd4e0"],[.12,"#73839b"],[.15,"#f5f8fc"],[.19,"#bcc9dc"],[.34,"#dae0e8"],[.65,"#78869b"],[.69,"#f8fbff"],[.73,"#c5d0e0"],[1,"#cbd4e0"]];for(let[l,c]of o)a.addColorStop(l,c);t.lineWidth=6,t.strokeStyle=a,t.stroke(r.lip),t.globalCompositeOperation="soft-light";for(let l of[1,-1])for(let c of[1,-1]){t.save(),f0(t,l,c);for(let[f,h]of[...r.plates,[r.cap,-45]]){let u=h/45,d=60+l*e*190+c*n*60,p=t.createLinearGradient(d-54,78-u*54,d+54,78+u*54);for(let[m,v]of[[0,"#f7faff00"],[.33,"#64738a95"],[.48,"#d0dbe5a8"],[.54,"#ffffffed"],[1,"#fafcff18"]])p.addColorStop(m,v);if(t.fillStyle=p,t.fill(f),s){let m=t.createLinearGradient(d-54,78-u*54,d+54,78+u*54),v=e*.9-n*.6+u*.2+i*.13;m.addColorStop(.42,Ri(v,0)),m.addColorStop(.5,Ri(v,.18)),m.addColorStop(.54,Ri(v+.14,.43)),m.addColorStop(.6,Ri(v+.34,.19)),m.addColorStop(.67,Ri(v+.34,0)),t.save(),t.globalCompositeOperation="source-over",t.fillStyle=m,t.fill(f),t.restore()}}t.restore()}t.globalCompositeOperation="source-over",t.clip(r.exposed,"evenodd"),t.strokeStyle="#eef3fa",t.lineWidth=2,t.setLineDash([36,560]),t.lineDashOffset=-i*115,t.stroke(r.rail);for(let l of[1,-1])for(let c of[1,-1]){t.save(),f0(t,l,c),t.strokeStyle=l===c?"#c5d6ea":"#dbe4f2",t.lineWidth=2.6,t.setLineDash([33,410]),t.lineDashOffset=28-i*100;for(let f of r.traces)t.stroke(f);t.restore()}t.restore()}var u0=new Map,Kr={start:48,span:480,stagger:.21,silverRate:.26,goldRate:.2},mn={valley:"#6d6354",face:"#ddd3c0",peak:"#fffdf7"},e4={pit:[.92,"#101010","#100e18"],etch:[.86,"#292929","#332e40"],plate:[.76,"#363636","#161321"],wing:[.64,"#484848","#201b2c"],satin:[.43,"#888888","#241f33"],lip:[.25,"#dddddd",mn.face],edge:[.18,"#eeeeee",mn.peak],trace:[.06,"#c3c3c3",mn.face]};function Ic(t,e,n,i,s){return new Path2D(`M${t+s} ${e}h${n-2*s}l${s} ${s}v${i-2*s}l-${s} ${s}h-${n-2*s}l-${s} -${s}v-${i-2*s}Z`)}function nl(t,e,n){let i=new Path2D;return i.arc(t,e,n,0,Math.PI*2),i}function t4(t){if(u0.has(t))return u0.get(t);let e=t===3,n=[],i=new DOMMatrix,s=1;function r(f,h,u,d=0,p=0){let m=new Path2D;m.addPath(typeof f=="string"?new Path2D(f):f,i);let v=d==="rim"?255:Math.round((d*s+180)%180*254/180),[g,_,y]=e4[h],x=+(i.a<0)+2*+(i.d<0);n.push({path:m,width:p,finish:h,ink:e?y:_,axis:v,corner:x,data:`rgb(${Math.round(u*255)},${v},${Math.round(g*255)})`})}function a(f,h,u,d,p){r(Ic(f,f,640-f*2,896-f*2,h),d,p,"rim",u)}a(11,15,23,"pit",.16),a(8,15,14,"satin",.52),a(8,15,e?4:9,"lip",.75),a(4.5,15,1.8,"edge",.65),a(16,16,3.2,"etch",.27),a(e?27:23,24,e?15:10,"pit",.14),a(e?27:23,24,e?10:6.8,"satin",.48),a(e?27:23,24,e?3:4.2,e?"lip":"wing",.62),e&&(a(39,28,7.2,"pit",.2),a(39,28,4.3,"satin",.51),a(38,28,1.35,"edge",.66));function o(f,h,u,d){r(f,"pit",.17,d,5.4),r(f,"satin",u-.12,d,2.5),r(f,h,u,d)}function l(f,h,u){r(nl(f,h,u+1.6),"pit",.14),r(nl(f,h,u),"lip",.63),r(nl(f,h,u*.75),"satin",.55,45),r(`M${f-u*.39} ${h}l${u*.2} -${u*.33}h${u*.38}l${u*.2} ${u*.33}l-${u*.2} ${u*.33}h-${u*.38}Z`,"pit",.19)}for(let f of[1,-1])for(let h of[1,-1]){if(s=f*h,i=new DOMMatrix([f,0,0,h,f<0?640:0,h<0?896:0]),e)o("M47 186V140L139 47H291L257 77H164L116 123H109Z","wing",.45,38),o("M47 267L76 228V168L106 140L91 207V276L71 299V356L47 382Z","plate",.42,-58),o("M45 389L72 361V292L90 273V342L80 378V411L64 431H45Z","wing",.46,67),r("M46 391L70 367V386L53 409H46Z","satin",.57,-54),r("M49 418L65 400V379","etch",.29,62,1.8),o("M177 99L203 82H256L287 51H316V80L279 118H199Z","satin",.57,14),r("M201 107H273L302 78","etch",.3,14,1.6),r("M56 161L148 69H190","lip",.6,45,1.4);else{o("M32 153V112L112 32H268L238 61H159L83 138V183L54 212V151Z","plate",.47,43),o("M33 231L89 175V146L143 92H207L183 117H156L114 159V206L70 250V320L33 358Z","wing",.44,-53),r("M34 233L88 179V186L40 236V347L34 354Z","satin",.51,-53),o("M33 371L72 331V282L89 265V325L72 349V404L55 424H33Z","plate",.45,70),r("M35 374L69 339V350L42 380V415H35Z","wing",.54,-70),r("M43 402L62 383 M43 393L62 374 M43 384L62 365","etch",.32,-45,2.4),o("M153 80L190 44H254L266 32H316V67L274 107H180Z","plate",.43,0),r("M157 80L191 46H250L244 52H194L165 82Z","wing",.5,-44);for(let d=0;d<5;d++){let p=212+d*11;r(`M${p} 87l9 -9`,"etch",.32,45,2.2)}r("M35 367L78 324V255L118 215","etch",.23,-53,2)}for(let d=0;d<2;d++){let p=d*11,m=e?`M${66+p} ${60-p}L${122+p} ${116-p}V${151-p}L${162+p} ${191-p}H${190+p}L${212+p} ${213-p}`:`M${55+p} 82V${120-p}L${101+p} ${166-p}V${195-p}L${144+p} ${238-p}H${177+p}L${194+p} ${255-p}`;r(m,"pit",.17,45,e?6.8:8),r(m,"satin",.43,45,e?4.85:5.7),r(m,"trace",.7,45,e?2.65:3.1);let v=(e?212:194)+p,g=(e?213:255)-p;r(nl(v,g,4.8),"pit",.19),r(nl(v,g,3.25),"trace",.62),r(nl(v,g,1.35),"etch",.26)}let u=new Path2D;for(let d=0;d<(e?18:5);d++){let p=(e?144:147)+d*(e?6:12);u.moveTo(p,e?25:20),u.lineTo(p+(e?2:4),e?29:26)}r(u,"pit",.23,45,e?1.2:2.5),e?(o("M15 45L45 15H113L126 29L106 49L85 53L53 85L49 106L29 126L15 113Z","satin",.71,38),r("M18 108V46L46 18H111","lip",.82,-45,2.1),r("M34 96L46 80L81 45L98 33L108 33L90 47L49 89L39 107Z","wing",.51,65),r("M72 35L90 31 M35 72L31 90","edge",.81,45,1.6),l(52,52,6.5),r("M62 42L75 29 M42 62L29 75","pit",.23,-45,2)):(o("M15 37L37 15H95L108 27L86 49H67L49 67V86L27 108L15 95Z","satin",.69,45),r("M19 39L39 19H91L85 25H43L25 43V83L19 90Z","lip",.79,-45),r("M59 33H83 M33 59V83","etch",.29,0,3.3),l(40,40,10.2))}if(i=new DOMMatrix,s=1,e)r("M144 832H198 M442 832H496","etch",.27,0,1.6),r("M159 832H197 M443 832H481","edge",.4,0,.9);else{let f=Ic(157,817,326,38,8);o(f,"satin",.56,0),r(Ic(161,820,318,32,6),"lip",.65),r("M178 845H280 M360 845H462","etch",.33,0,1.05),l(168,836,3.5),l(472,836,3.5)}let c={cuts:n,title:e?"SSR // IMPERIAL RELIEF FOIL":"SR // OPTICAL DISC EDITION"};return u0.set(t,c),c}function Uu(t,e,n,i){n?(t.strokeStyle=i,t.lineWidth=n,t.stroke(e)):(t.fillStyle=i,t.fill(e))}function Bu(t,e,n=!1,i=null){let{cuts:s,title:r}=t4(e);t.save(),t.lineJoin="round";for(let a of s)Uu(t,a.path,a.width,n?a.data:a.ink),i&&i(a);t.font='600 12px Consolas, "Liberation Mono", monospace',t.textAlign="center",t.textBaseline="middle",t.letterSpacing="1.0px",t.fillStyle=n?"rgb(160,0,230)":e===2?"#292929":mn.face,t.fillText(r,320,832),t.restore()}function W2(t,e,n,i,s){let r=e===2,a=n*2.2-i*1.3+.08*Math.sin(s*.65),o=t.createConicGradient(a,320,448);for(let[v,g,_]of[[0,"#484848",mn.valley],[.13,"#dddddd",mn.face],[.18,"#ffffff",mn.peak],[.27,"#535353",mn.valley],[.54,"#acacac",mn.face],[.66,"#ffffff",mn.peak],[.82,"#454545",mn.valley],[1,"#484848",mn.valley]])o.addColorStop(v,r?g:_);let{start:l,span:c,stagger:f,silverRate:h,goldRate:u}=Kr,d=Array.from({length:4},(v,g)=>{let _=(s*(r?h:u)+g*f)%1,y=l+c*(r?_:1-_),x=r?1:-1,A=(y-62*x)/2,w=(y+34*x)/2,b=g%2===1,T=g>=2,M=t.createLinearGradient(b?640-A:A,T?896-A:A,b?640-w:w,T?896-w:w);return M.addColorStop(0,"transparent"),M.addColorStop(.39,r?"#d8d8d84d":"#ddd3c069"),M.addColorStop(.65,r?"#ffffff":mn.peak),M.addColorStop(1,"transparent"),M}),p=new Map,m=t.globalAlpha;Bu(t,e,!1,v=>{if(v.finish==="lip"||v.finish==="trace"||v.finish==="edge")t.globalAlpha=.56*m,Uu(t,v.path,v.width,o),v.finish==="trace"&&(t.globalAlpha=.91*m,Uu(t,v.path,v.width,d[v.corner]));else if(["plate","wing","satin"].includes(v.finish)){if(!p.has(v.axis)){let g=v.axis*Math.PI/254,_=Math.cos(g)*208,y=Math.sin(g)*208,x=t.createLinearGradient(320+(a-1)*_,448+(a-1)*y,320+(a+1)*_,448+(a+1)*y);for(let[A,w]of[[0,"#00000028"],[.29,"#00000052"],[.48,"#ffffff4d"],[.57,"#ffffff12"],[1,"#00000026"]])x.addColorStop(A,w);p.set(v.axis,x)}r||(t.globalAlpha=.31*m),Uu(t,v.path,v.width,p.get(v.axis))}t.globalAlpha=m})}function q2(t,e,n){t.strokeStyle=n,t.lineWidth=1.8,t.stroke(Ic(8,8,624,880,15)),e===2&&t.stroke(Ic(158,818,324,36,8))}var fs=320,Qi=434,Ba=44,Us=199,X2=4.25,Nu=2*Math.PI,Lc;function d0(){if(!Lc){Lc=new Path2D;for(let t=Ba;t<=Us;t+=X2)Lc.moveTo(fs+t,Qi),Lc.arc(fs,Qi,t,0,Nu)}return Lc}function $2(t){t.save(),t.globalAlpha*=.79;let e=t.createRadialGradient(fs,Qi,Ba,fs,Qi,Us);e.addColorStop(0,"#15181e"),e.addColorStop(.86,"#21262e"),e.addColorStop(1,"#12151a"),t.beginPath(),t.arc(fs,Qi,Us,0,Nu),t.fillStyle=e,t.fill(),t.strokeStyle="#69707c",t.lineWidth=1,t.stroke(),t.strokeStyle="#424853",t.lineWidth=.8,t.stroke(d0()),t.restore(),t.save();let n=t.createLinearGradient(122,465,218,607);n.addColorStop(0,"#8c9bad00"),n.addColorStop(.38,"#b3becb"),n.addColorStop(.6,"#81909d"),n.addColorStop(1,"#8c9bad00"),t.strokeStyle=n,t.lineWidth=2.8,t.beginPath(),t.arc(fs,Qi,Us,.65*Math.PI,.96*Math.PI),t.stroke(),t.restore()}function Y2(t,e,n,i,s){let r=.37+e*2.4-n*1.65+.17*i;t.save(),t.beginPath(),t.arc(fs,Qi,Us,0,Nu),t.moveTo(fs+Ba,Qi),t.arc(fs,Qi,Ba,0,Nu),t.clip("evenodd");let a=t.globalAlpha;t.globalAlpha=a*.46;let o=t.createConicGradient(-r,fs,Qi);for(let l of[0,.5])for(let[c,f]of[[0,"#e4e8ef86"],[.022,"#d3d7dd48"],[.09,"#ffffff00"],[.41,"#ffffff00"],[.478,"#d3d7dd48"],[.5,"#e4e8ef86"]])o.addColorStop(l+c,f);if(t.fillStyle=o,t.fillRect(fs-Us,Qi-Us,Us*2,Us*2),t.strokeStyle=o,t.lineWidth=1.3,t.stroke(d0()),s>0){yi(t,640,896,s);let l=t.createConicGradient(-r,fs,Qi);for(let c of[0,.5])for(let[f,h]of[[0,"#ffffff00"],[.018,"#ffcbe6"],[.04,"#9de5eb"],[.055,"#f7deb1"],[.076,"#c6b3ee"],[.1,"#ffffff00"],[.4,"#ffffff00"],[.424,"#c6b3ee"],[.445,"#f7deb1"],[.46,"#9de5eb"],[.482,"#ffcbe6"],[.5,"#ffffff00"]])l.addColorStop(c+f,h);t.strokeStyle=l,t.globalAlpha=a*.56,t.stroke(d0())}t.restore()}var K2=`
// q is in card widths, centered on the disc. The logo mask excludes the raised silver ink.
vec3 srBackFinish(vec3 ink, vec4 m, vec2 uv, float rake, float brush, float relief) {
  vec2 q=(uv-vec2(.5,${1-Qi/896}))*vec2(1.,1.4);
  float r=length(q), px=r*640.;
  vec2 radial=q/max(r,.00001);
  float axis=.37+dot(uTilt,vec2(2.4,-1.65))+.17*uTime;
  float incidence=abs(dot(radial,vec2(cos(axis),sin(axis))));
  float fan=pow(incidence,10.), peak=pow(incidence,66.);
  float trackPhase=(px-${Ba}.)*TAU/${X2};
  float groove=.5+.5*cos(trackPhase)*(1.-smoothstep(1.,3.14,fwidth(trackPhase)));
  float disc=smoothstep(${Ba-1}.,${Ba+2}.,px)*(1.-smoothstep(${Us-2}.,${Us}.,px))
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
`;var p0=new WeakMap,Dc=new WeakMap,j2=5;function Z2(t){return t?"#"+t.slice(1,4).map(e=>Math.round(e/t[4]).toString(16).padStart(2,"0")).join(""):""}function n4(t){if(Dc.has(t))return Dc.get(t);let e=document.createElement("canvas"),n=Math.min(1,1024/Math.max(t.width,t.height)),i=e.width=Math.max(1,Math.round(t.width*n)),s=e.height=Math.max(1,Math.round(t.height*n)),r=e.getContext("2d",{willReadFrequently:!0});r.drawImage(t,0,0,i,s);let a=r.getImageData(0,0,i,s),o=a.data,l=new Int32Array(i*s),c=0,f=0,h=0;function u(p){let m=p*4;o[m+3]!==255||Math.min(o[m],o[m+1],o[m+2])<232||(o[m+3]=0,l[c++]=p)}function d(p){f++,o[p*4+3]<255?h++:u(p)}for(let p=0;p<i;p++)d(p),s>1&&d((s-1)*i+p);for(let p=1;p<s-1;p++)d(p*i),i>1&&d(p*i+i-1);if(h||c*2<f)return Dc.set(t,t),t;for(let p=0;p<c;p++){let m=l[p],v=m%i;v>0&&u(m-1),v+1<i&&u(m+1),m>=i&&u(m-i),m+i<i*s&&u(m+i)}return c===l.length?(Dc.set(t,t),t):(r.putImageData(a,0,0),Dc.set(t,e),e)}function kc(t,e=!1){if(!t?.width)return null;if(e&&(t=n4(t)),p0.has(t))return p0.get(t);let n=Math.min(1,320/Math.max(t.width,t.height)),i=document.createElement("canvas"),s=i.width=Math.max(1,Math.round(t.width*n)),r=i.height=Math.max(1,Math.round(t.height*n)),a=i.getContext("2d",{willReadFrequently:!0});a.drawImage(t,0,0,s,r);let l=a.getImageData(0,0,s,r).data,c=0;for(let b=3;b<l.length;b+=52)l[b]<48&&c++;let f=c>s*r/13*.015,h=s,u=-1,d=r,p=-1,m=new Map;for(let b=0;b<r;b++)for(let T=0;T<s;T++){let M=(b*s+T)*4;if(l[M+3]<110)continue;h=Math.min(h,T),u=Math.max(u,T),d=Math.min(d,b),p=Math.max(p,b);let S=l[M],R=l[M+1],k=l[M+2],F=Math.max(S,R,k)-Math.min(S,R,k);if(F<28||Math.max(S,R,k)<55)continue;let D=(S>>5)*64+(R>>5)*8+(k>>5),U=m.get(D)||[0,0,0,0,0];U[0]+=F*F,U[1]+=S,U[2]+=R,U[3]+=k,U[4]++,m.set(D,U)}let v=[...m.values()].sort((b,T)=>T[0]-b[0])[0],g,_=0;for(let b of m.values()){let[T,M,S,R,k]=b,F=M/k,D=S/k,U=R/k,O=F-Math.max(D,U),j=F-Math.min(D,U),q=O>0&&O<F*.58&&U>=D-j*.72&&U<=D+j*.4,fe=T*(q?.27:1);fe>_&&(_=fe,g=b)}let y=!1;if(f&&d===0){a.clearRect(0,0,s,1),a.drawImage(t,0,0,t.width,1,0,0,s,1);let b=a.getImageData(0,0,s,1).data,T=0;for(let M=3;M<b.length;M+=4)b[M]>=110&&T++;y=T>=Math.max(2,Math.ceil(s*.02))}let x=Math.floor(Math.max(0,h-1)*t.width/s),A=Math.floor(Math.max(0,d-1)*t.height/r),w=u<0?null:{image:t,transparent:f,accent:Z2(v),discAccent:Z2(g),croppedTop:y,x,y:A,w:Math.ceil(Math.min(s,u+2)*t.width/s)-x,h:Math.ceil(Math.min(r,p+2)*t.height/r)-A};return p0.set(t,w),w}function m0(t,e,n,i,s,r,a,o,l,c){t.imageSmoothingQuality="high",t.drawImage(e.image,n,i,s,r,a,o,l,c)}function Fc(t,e,n,i,s,r,a=i){let o=e.image,l=Math.max(s/o.width,r/o.height),c=s/l,f=r/l,h=Math.max(0,(o.height-f)*.035),u=e.transparent?Math.min(h,e.y):h,d=i;if(e.transparent){let m=i+(u-h)*l-j2;d=e.croppedTop?a:Math.max(a,m)}let p=Math.min(o.height-u,(i+r-d)/l);m0(t,e,Math.max(0,(o.width-c)/2),u,c,p,n,d,s,p*l)}function J2(t,e,n,i,s,r){let a=Math.min(Math.max(s/e.w,r/e.h),s*1.17/e.w),o=e.w*a;m0(t,e,e.x,e.y,e.w,e.h,n+(s-o)/2,i,o,e.h*a)}function g0(t,e,n,i,s,r,a){if(!e)return;let o=e.transparent?Math.min(e.h,e.w*1.86):e.h,l=Math.min(s/e.w,r/o),c=e.w*l,f=o*l,h=i+Math.min(r*.11,(r-f)/2),u=a!==void 0&&e.transparent,d=u?e.croppedTop?a:Math.max(a,h-j2):h,p=u?e.h:o;m0(t,e,e.x,e.y,e.w,p,n+(s-c)/2,d,c,p*l)}var y0="#8ed2ff",nx="M12 597H167L210 568H535L565 543H628",ix=18,Ou=new Path2D(`M314.2 ${ix}H486L456 112H622V543H565L535 568H210L167 597H18V72H290Z`),M0=new Path2D("M0 0H640V896H0Z");M0.addPath(Ou);var i4=new Path2D("M2 2H638V894H2Z M44 12H608L628 32V852L596 884H44L12 852V44Z"),s4=new Path2D("M12 72H18V595H12Z M314 12H488L486 18H312Z M622 112H628V543H622Z"),r4="M17 77V570L29 585 M316 17H485 M622 115V528L610 539 M44 12L12 44 M12 852L44 884 M596 884L628 852",a4=new Path2D(nx+"V884H12Z"),o4=new Path2D("M12 594H166L209 565H534L564 540H628V546H566L536 571H211L168 600H12Z"),l4=new Path2D("M14 14H316L290 72H14Z"),c4=new Path2D("M488 12H628V112H456Z"),f4=new Path2D("M506 17H621L605 70H490Z"),h4=new Path2D("M12 791H36L46 797H594L604 791H628V805H605L595 802H45L35 805H12Z"),u4=new Path2D("M300 821H336L340 825V853L336 857H304L300 853Z M304 825H336V853H304Z"),x0=new Path2D("M60 88H580L590 98V546L580 556H60L50 546V98Z"),Q2=new Path2D("M46 104V94L56 84H84L80 91H60L53 98V104Z M556 84H584L594 94V104H587V98L580 91H560Z M46 540H53V546L60 553H80L84 560H56L46 550Z M587 540H594V550L584 560H556L560 553H580L587 546Z"),sx=[[18,23],[627,13],[18,875],[622,875]],d4=[[0,"#596679"],[.29,"#8e9eaf"],[.49,"#c8d4e0"],[.56,"#9aa8ba"],[.74,"#728194"],[1,"#536073"]],p4=[[0,"#596679"],[.25,"#b6c5d4"],[.45,"#edf4fb"],[.51,"#c2cfdd"],[.76,"#8e9eaf"],[1,"#c8d4e0"]],m4=[[0,"#a8b6c8"],[.28,"#dde5ef"],[.56,"#bac6d6"],[.73,"#d5e0ec"],[1,"#95a5b9"]],ex={saber:"M-112 85L71 -100L112 -118L96 -74L-85 110ZM-90 50L-49 91",caster:"M0 -120L69 -24L0 33L-69 -24ZM0 33V116M-97 11L-72 60L-27 78M97 11L72 60L27 78",shielder:"M0 -116L102 -76L84 27L48 83L0 119L-48 83L-84 27L-102 -76ZM0 -84V81",ranger:"M-104 -76Q72 -85 89 101L8 5ZM-75 89L90 -77M42 -73L96 -84L85 -32",ex:"M0 -118L112 -13L0 119L-112 -13ZM-112 -13H112M0 -118L-38 -13L0 119L38 -13Z"};function Zn(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.stroke(new Path2D(e))}function Pi(t,e,n,i,s,r){let a=t.createLinearGradient(e,n,i,s);for(let[o,l]of r)a.addColorStop(o,l);return a}function Bs(t,e,n,i="nonzero"){t.fillStyle=n,t.fill(e,i)}var v0=new Map;function rx(t,e,n,i=2.4){if(!v0.has(i)){let a=[new Path2D,new Path2D],o=71243;for(let l=0;l<955;l+=i)o=Math.imul(o,1664525)+1013904223>>>0,a[o>>>8&1].rect((o>>>18)%930-270,l,65+(o>>>6)%520,.78);v0.set(i,a)}let[s,r]=v0.get(i);t.save(),t.transform(1,-.09,0,1,0,0),Bs(t,s,n),Bs(t,r,e),t.restore()}function tx(t,e,n,i,s="nonzero"){t.save(),t.clip(e,s),t.fillStyle=n,t.fillRect(0,0,640,896),t.globalAlpha=i,rx(t,"#e2f0ff","#182230"),t.restore()}function ax(t,e,n,i,s){t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.strokeStyle=s,t.lineWidth=1.05,t.stroke()}function zu(t){let e=document.createElement("canvas");e.width=e.height=96;let n=e.getContext("2d"),i=n.createImageData(96,96),s=314159;for(let r=0;r<96;r++)for(let a=0;a<96;a++){s=Math.imul(s,1664525)+1013904223>>>0;let o=(r*96+a)*4,l=s>>>31?255:0;i.data[o]=i.data[o+1]=i.data[o+2]=l,i.data[o+3]=2+(s>>>26)*.19+((a+r)%8<2?3:0)}return n.putImageData(i,0,0),t.createPattern(e,"repeat")}function Vu(t,e,n,i,s){t.fillStyle=s,t.beginPath();for(let r=0;r<i;r+=7)for(let a=r%14?3.5:0;a<=640;a+=7){let o=1-Math.abs(r+.71*a-e)/n;if(o<=.04)continue;let l=2.1*Math.sqrt(o);t.moveTo(a+l,r),t.arc(a,r,l,0,Math.PI*2)}t.fill()}function g4(t,e,n){t.fillStyle="#2f333d",t.fill(new Path2D("M0 380L190 245H230L0 408Z M640 106L548 170H495L640 69Z")),Vu(t,518,95,608,"#626872"),Zn(t,"M32 134V463L51 482 M607 128V189 M607 405V485L587 505 M40 477L120 420 M533 177L601 129","#636a76",1),t.beginPath();for(let i=0;i<34;i++){let s=151+i*9;t.moveTo(32,s),t.lineTo(32+(i%5===0?12:4),s)}t.stroke(),t.save(),t.translate(607,204),t.rotate(Math.PI/2),t.font="600 13px Consolas, monospace",t.textAlign="left",t.fillStyle="#a2a8b1",t.fillText("ARCHIVE // UNIT-"+String(e.seriesId||1).padStart(2,"0"),0,0),t.restore();for(let[i,s]of[[32,120],[603,505],[100,500]])Zn(t,`M${i-7} ${s}h14 M${i} ${s-7}v14`,"#9298a3",1);t.globalAlpha=.58,t.fillStyle=n,t.fillRect(0,0,640,612)}function ox(t){t.save(),t.strokeStyle="#424751",t.lineWidth=1,t.strokeRect(3.5,3.5,633,889),t.strokeRect(6.5,6.5,627,883),Zn(t,"M259 39l9 -13 M267 39l9 -13 M275 39l9 -13","#454953",2.3),t.setLineDash([2,5]),Zn(t,"M18 606H165L210 576H533L565 552H622","#a2a6ad",1.2),t.restore()}function lx(t,e,n,i){if(n===1){t.fillStyle="#0c1016",t.fillRect(0,0,640,896),t.save(),Zr(t),t.fillStyle=Pi(t,45,24,565,595,[[0,"#1c2531"],[1,"#10151d"]]),t.fillRect(0,0,640,600),t.fillStyle=Pi(t,155,145,380,570,[[0,"#738eab00"],[.42,"#738eab2b"],[.53,"#9ebbd834"],[1,"#738eab00"]]),t.fillRect(0,0,640,600),rx(t,"#bad1eb11","#05091037",3.6),t.save(),t.translate(247,284),t.scale(2.06,2.06),t.lineJoin="bevel";let r=ex[e.classId]||ex.ex;Zn(t,r,"#060a11a6",8),t.translate(-1,-1),Zn(t,r,"#a4bfd73d",6),t.restore(),Zn(t,"M35 116V93H57 M583 128H605V151 M35 558V580H57 M583 526H604V504","#8ca7bf9c",1.2),t.restore();return}let s=t.createLinearGradient(42,0,555,612);s.addColorStop(0,"#23262d"),s.addColorStop(1,"#16181e"),t.fillStyle=s,t.fillRect(0,0,640,896),t.save(),t.beginPath(),t.rect(0,0,640,601),t.clip(),g4(t,e,i),t.restore()}var v4="M0 601H167L210 572H535L565 547H640V805H0Z";function _0(t,e){if(e===0){Bs(t,new Path2D(v4),"#0b0b0c");return}t.save(),t.clip(a4),t.fillStyle=Pi(t,130,560,425,885,[[0,"#1a222d"],[.31,"#121720"],[1,"#0d1118"]]),t.fillRect(12,543,616,341),t.fillStyle="#05091035";for(let n=31;n<628;n+=37)t.fillRect(n,543,8,341);t.beginPath();for(let n=-190;n<850;n+=5)t.moveTo(n,543),t.lineTo(n-211,884);t.lineWidth=.8,t.strokeStyle="#bfcfe01a",t.stroke(),t.restore()}function Zr(t){t.clip(Ou)}function cx(t){t.save(),Zr(t),t.lineJoin="bevel",t.strokeStyle="#05080dc0",t.lineWidth=4,t.stroke(Ou),t.strokeStyle="#05080d58",t.lineWidth=12,t.stroke(Ou),t.restore()}function Gu(t,e,n){let i=n||Pi(t,20,0,606,865,d4),s=[[i4,i,"evenodd"],[o4,i],[h4,i],[u4,i,"evenodd"],[l4,n||Pi(t,21,19,304,65,m4)],[f4,n||Pi(t,490,67,621,16,p4)]];for(let[r,a,o]of s)n?Bs(t,r,a,o):tx(t,r,a,.16,o);e&&(t.save(),Zr(t),n?Bs(t,Q2,n):tx(t,Q2,i,.16),t.restore())}function fx(t,e){t.save(),Bs(t,s4,Pi(t,12,0,628,375,[[0,"#435063"],[.11,"#111923"],[.48,"#566579"],[1,"#1b2431"]])),Bs(t,c4,Pi(t,480,14,606,112,[[0,"#394453"],[.42,"#101821"],[1,"#0b111a"]])),Zn(t,nx,"#070b10",11),Gu(t,e),Zn(t,"M44 12H608L628 32V852L596 884H44L12 852V44Z","#101720",1.6),Zn(t,"M3.5 23V873L23 892.5H617L636.5 873V23L617 3.5H23Z","#dbebfc66",1),Bs(t,new Path2D("M488 77H626V93H482Z"),"#080c12"),Zn(t,"M483 93H626","#778697",1),Zn(t,"M478 72L493 29M482 72L493 41","#647388",1.1),Zn(t,"M513 23h21m-24 4h9 M586 63h14","#3d4c60",1.25),Zn(t,"M19 69H160m6 0h13",y0,2.4),t.font="900 46px Bahnschrift, Arial, sans-serif",t.textAlign="center",t.textBaseline="alphabetic",t.fillStyle="#f2f7fd",t.fillText("R",556.8,60),t.fillStyle="#10151d",t.fillText("R",556,59);for(let[n,i]of sx)ax(t,n,i,3.8,"#3b4858"),Bs(t,new Path2D(`M${n-2.3} ${i-1.3}l2.3 -1.4 2.3 1.4v2.6l-2.3 1.4-2.3-1.4Z`),"#161e2a");Zn(t,"M279 889H361 M302 887V891 M311 887V891 M320 886V892 M329 887V891 M338 887V891","#364456",1.25),t.restore()}function Uc(t,e){t.save(),t.lineJoin="bevel",Zn(t,r4,e,1.5),Zn(t,"M22 14H316L290 72 M490 70L506 17H621 M605 70H568 M37 608H111L100 671H25Z",e,1.5),Zn(t,"M19 594H166L209 565H534L564 540H621 M37 792L46 797H594L603 792 M304 821H336L340 825",e,1.35),Zn(t,"M75 683.5H608 M320 810V819 M320 858V868 M289 891H351",e,1);for(let[n,i]of sx)ax(t,n,i,3.2,e);for(let n=0;n<8;n++){let i=537+n*8;Zn(t,`M${i} 678l-3 ${n%3?5:9}`,e,1.4)}t.restore()}function Bc(t,e,n=0){if(n===1){t.save(),Zr(t),e.transparent?Fc(t,e,18,22,604,575,ix+2):(t.clip(x0),Fc(t,e,50,88,540,468)),t.restore();return}e.transparent?Fc(t,e,0,19,640,597,10):Fc(t,e,58,92,524,490)}function hx(t){t.save(),Zr(t),t.lineJoin="bevel",t.strokeStyle="#0a0f17",t.lineWidth=6,t.stroke(x0),t.strokeStyle="#7f90a4",t.lineWidth=1.2,t.stroke(x0),t.restore()}function ux(t,e,n){let i=t.getContext("2d");i.save(),i.scale(t.width/640,t.height/896),i.clearRect(0,0,640,896),i.fillStyle="#fff",n||(i.fill(new Path2D("M0 66H286L311 0H493L461 99H640V539H564L537 563H209L166 592H0Z")),i.globalCompositeOperation="destination-out",e?Bc(i,e):i.fillRect(166,230,304,177),i.globalCompositeOperation="source-over"),i.strokeStyle="#fff",i.lineWidth=7,i.strokeRect(3.5,3.5,633,889),i.restore()}function x4(t,e,n){!e||n||(Bc(t,e,1),t.globalCompositeOperation="source-in",t.fillStyle="#000",t.fillRect(0,0,640,896),t.globalCompositeOperation="source-over")}function b0(t,e,n,i=!1){let s=t.getContext("2d");s.save(),s.scale(t.width/640,t.height/896),s.clearRect(0,0,640,896);let r=!!(e&&!e.transparent);x4(s,e,n),i&&(s.globalCompositeOperation="destination-out"),Bs(s,M0,"#0000ff","evenodd"),Gu(s,r,"#ff0000"),Uc(s,"#00ff00"),s.restore()}function dx(t,e,n,i){let s=580+n,r=e.getContext("2d");r.save(),r.setTransform(e.width/640,0,0,e.height/896,0,0),r.clearRect(0,0,640,896),r.drawImage(t,0,0,640,896),r.globalCompositeOperation="source-in";let a=Pi(r,s-92,315,s+90,223,[[0,"#eaf5ff00"],[.35,"#eaf5ff0a"],[.5,"#eff8ff3b"],[.57,"#eaf5ff18"],[1,"#eaf5ff00"]]);r.fillStyle=a,r.fillRect(0,0,640,896),r.globalCompositeOperation="source-over";let o=Pi(r,s-400,640,s+100,480,[[0,"#b8d7ff00"],[.53,"#b8d7ff08"],[1,"#b8d7ff00"]]);Bs(r,M0,o,"evenodd");let l=Pi(r,s-385,310,s+82,170,[[0,"#dcf0ff00"],[.3,"#dcf0ff13"],[.52,"#eff8ff3d"],[.63,"#d6edff2a"],[1,"#dcf0ff00"]]);Gu(r,i,l);let c=Pi(r,s-380,310,s+20,108,[[0,"#65748719"],[.31,"#99a8bb44"],[.48,"#f4f8ffe6"],[.54,"#ccd6e175"],[.78,"#58647633"],[1,"#95a3b719"]]);Uc(r,c),r.restore()}var Na;function px(t,e,n,i=0,s=0,r=0){let a=!!(e&&!e.transparent),o=Math.round(i*320-s*190),l=.2+.8*Math.min(1,Math.hypot(i,s)/.32);if(!n){Na??=document.createElement("canvas"),(Na.width!==640||Na.height!==896)&&(Na.width=640,Na.height=896);let h=Na.getContext("2d");h.setTransform(1,0,0,1,0,0),h.clearRect(0,0,640,896),h.save(),Zr(h),h.globalAlpha=l;let u=Pi(h,60+o,20,580+o,590,[[0,"#44ebff00"],[.22,"#66dcff12"],[.43,"#9b6bff25"],[.58,"#ff6ec72b"],[.74,"#ffe79b18"],[1,"#44ebff00"]]);if(h.fillStyle=u,h.fillRect(0,0,640,610),h.restore(),e){h.save(),h.globalCompositeOperation="destination-out",h.globalAlpha=.65,Bc(h,e,1),h.globalAlpha=1;let d=h.createRadialGradient(320,225,25,320,225,125);d.addColorStop(0,"#000000d9"),d.addColorStop(1,"#00000000"),h.fillStyle=d,h.fillRect(160,60,320,330),h.restore()}t.save(),t.globalCompositeOperation="screen",t.drawImage(Na,0,0,640,896),t.restore()}t.save(),t.globalCompositeOperation="screen",t.globalAlpha=l;let c=Pi(t,30+o,20,610+o,870,[[0,"#4be9ff00"],[.24,"#63cfff22"],[.44,"#9e75ff46"],[.59,"#ff81ca4a"],[.74,"#ffe6a02c"],[1,"#58f2ff00"]]);Gu(t,a,c);let f=Pi(t,40+o*.7,860,600+o*.7,40,[[0,"#62f5ff44"],[.33,"#ff77cf44"],[.66,"#ffe97d44"],[1,"#9d74ff44"]]);Uc(t,f),t.restore()}var y4=25.6.toFixed(1),Hu=`
vec3 archiveFoil(vec3 ink, vec2 uv, vec2 tilt, float coverage, float strength) {
  vec2 paper = uv * vec2(1.,1.4);
  vec2 grid = vec2(paper.x + paper.y, paper.x - paper.y) * ${y4};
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
`;function Wu(t,e,n,i=!1){t.save();let s=320+(e*.93-n*.46)*640/.81,r=[[0,"#ff66c44c"],[.2,"#ffe45e50"],[.42,"#5effcb50"],[.64,"#48d9ff50"],[.84,"#ad75ff50"],[1,"#ff66c44c"]],a=t.createLinearGradient(s-260,720,s+260,180);for(let[f,h]of r)a.addColorStop(f,h.slice(0,7)+(i?"0e":"16"));t.fillStyle=a,t.fillRect(0,0,640,896);let o=t.createLinearGradient(s-210,610,s+210,270);for(let[f,h]of r)o.addColorStop(f,h);t.globalAlpha*=i?.45:.82,t.strokeStyle=o,t.lineWidth=1.5,t.beginPath();for(let f=-900;f<1550;f+=25)t.moveTo(f,0),t.lineTo(f+896,896);t.stroke();let l=t.createLinearGradient(s+210,610,s-210,270);for(let[f,h]of r)l.addColorStop(f,h);t.strokeStyle=l,t.beginPath();for(let f=-900;f<1550;f+=25)t.moveTo(f,0),t.lineTo(f-896,896);t.stroke();let c=["#ff77d6","#ffe768","#5ff5ff","#c28fff"];for(let f=0;f<55;f++){let h=(f*281+37)%640,u=(f*157+f*f*3+19)%896,d=(h/640-.5)*.81+(.5-u/896)*.62-e*.93+n*.46,p=Math.exp(-d*d/.09);if(p<.08)continue;t.save(),t.globalAlpha*=.18+.34*p,t.fillStyle=c[f%c.length];let m=1.5+f%5*.48;t.beginPath(),t.moveTo(h,u-m*1.6),t.lineTo(h+m*.3,u-m*.3),t.lineTo(h+m,u),t.lineTo(h+m*.3,u+m*.3),t.lineTo(h,u+m*1.6),t.lineTo(h-m*.3,u+m*.3),t.lineTo(h-m,u),t.lineTo(h-m*.3,u-m*.3),t.closePath(),t.fill(),t.restore()}t.restore()}var _n=640,Rn=896,jr=[[126,446,234,307,372,307,344,342,253,342,180,436,232,436,300,350,350,350,264,460,140,460],[285,516,375,400,501,400,516,416,407,557,269,557,296,522,387,522,463,424,409,424,336,516],[198,490,212,472,427,374,414,392]],Yu=[38,94,94,38,525,38,602,115,602,790,535,858,116,858,38,780];function Jt(t,e,n,i,s=1){t.beginPath(),t.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)t.lineTo(e[r],e[r+1]);t.closePath(),n&&(t.fillStyle=n,t.fill()),i&&(t.strokeStyle=i,t.lineWidth=s,t.stroke())}function Ii(t,e,n,i=1){if(n){t.beginPath(),t.moveTo(e[0],e[1]);for(let s=2;s<e.length;s+=2)t.lineTo(e[s],e[s+1]);t.lineWidth=i,t.strokeStyle=n,t.stroke()}}function vx(t,e){t.save();for(let[n,i]of[[44,45],[596,45],[44,851],[596,851]])t.strokeStyle=e,t.lineWidth=1.5,t.beginPath(),t.arc(n,i,7,0,2*Math.PI),t.stroke(),Ii(t,[n-13,i,n+13,i],e),Ii(t,[n,i-13,n,i+13],e);t.restore()}function M4(t){return[58+t,308,58+t,202+t,135+t,125+t,301+t,125+t,329+t,97+t]}var Hi=[["#20262b","#2c343b","#424a50","#586269"],["#29323b","#43515b","#667480","#96a7b1"],["#5b6575","#9da5b2","#dce3ee","#ffffff"],["#100d18",mn.valley,mn.face,mn.peak],["#6d7892","#adb7c9","#e2e6ed","#fffdf6"]],_4=[["#30363d","#151a20","#222930","#101419"],["#202020","#1b1b1b","#161616","#101010"],["#1a122b","#0d0916","#181124","#100c18"],["#dfe5ef","#dbe1ec","#cdd5e4","#bcc7da"]],mx=[.8,.84,.6,.49,.39];function Jr(t,e){t.translate(320,434),t.scale(mx[e],mx[e]),t.translate(-320,-434)}function Qr(t,e,n){if(e===2)return;let[i,s,r,a]=n;if(e===3){for(let o of[-1,1]){t.save(),t.translate(320,0),t.scale(o,1),Jt(t,[10,178,174,231,238,303,204,408,181,355,207,308,152,255,10,208],s,r,2),Jt(t,[15,180,175,232,235,302,218,305,164,249,15,198],r),Jt(t,[175,240,222,294,203,295,164,250],a),Jt(t,[220,438,195,560,135,618,8,707,36,649,149,557,181,494],s,r,2),Jt(t,[195,554,188,573,12,707,73,638],r),Ii(t,[228,434,206,560,135,631,13,716],a,2.5);for(let l=0;l<4;l++){let c=125+10*l,f=270+l*4;Ii(t,[c,f,c+7,f+11],a,2)}t.restore()}return}for(let o of[-1,1]){t.save(),t.translate(320,0),t.scale(o,1),Jt(t,[0,95,107,263,62,333,0,257],o>0?r:s,r,2),Jt(t,[0,95,63,333,0,257],o>0?s:i),Jt(t,[117,258,228,417,146,502,97,414,65,338],o>0?i:s,r,2),Jt(t,[117,258,227,417,188,430,158,361],r),Jt(t,[193,445,232,425,104,633,67,599],s,r,2),Jt(t,[98,639,0,785,0,598,56,560],o>0?s:r,r,2),Jt(t,[65,607,0,785,6,660],o>0?i:s),Jt(t,[188,268,273,379,247,396,218,329],s,r,2),Jt(t,[231,525,253,495,210,595,175,627],s,r,1.5),Ii(t,[0,95,106,263,164,340],a,3),Ii(t,[228,431,103,636,0,785],a,2);for(let l=1;l<8;l++){let c=10*l;Ii(t,[1,111+c*1.5,c*.65,212+c],r,1.1)}t.restore()}}function xx(t,e=0,n=0){let i=t.createRadialGradient(320-e*48,434-n*48,12,320,434,300);i.addColorStop(0,"#b2bdd4"),i.addColorStop(1,"#cbd4e4"),Ku(t,4,i),t.save(),t.clip();for(let[s,r]of[[21,"#4351720b"],[12,"#43517213"],[5,"#43517220"]])t.strokeStyle=r,t.lineWidth=s,t.stroke();t.restore()}function w0(t,e,n=0,i=0){Jt(t,Yu,null,e||"#606875",2.4),t.save(),t.translate(320,448),t.scale(.974,.981),t.translate(-320,-448),Jt(t,Yu,null,e||"#424955",1.4),t.restore(),vx(t,e||"#8a929d"),t.save(),Jr(t,0);for(let[s,r]of jr.entries())e||(t.save(),t.translate(-1.1+n*1.6,-1.8-i*1.6),Jt(t,r,"#0d1015","#14171c",2),t.restore()),Jt(t,r,e||["#838d9c","#78828f","#8a93a2"][s]);t.restore(),t.textAlign="center",t.textBaseline="alphabetic",t.font="600 17px Consolas, monospace",t.fillStyle=e||"#a1a8b3",t.fillText("N // STANDARD ARCHIVE",320,788);for(let s=0;s<29;s++)t.fillRect(265+s*3.8,801,s%3===0?2.2:1.1,s%5===0?12:8)}function il(t,e,n){if(!e)return w0(t,n);Jt(t,Yu,null,n,e?2.5:2),vx(t,n),t.save(),Jr(t,e);for(let i of jr)Jt(t,i,n);t.restore(),t.textAlign="center",t.textBaseline="alphabetic",t.font="600 15px Consolas, monospace",t.fillStyle=n,t.fillText("R // TITANIUM EDITION",320,806)}function b4(t,e){if(!e){t.fillStyle="#1b1e24",t.fillRect(0,0,_n,Rn),Jt(t,[0,0,478,0,0,335],"#262a33"),Jt(t,[640,466,640,896,68,896],"#262a33"),Vu(t,321,42,338,"#464d58"),Vu(t,924,46,896,"#383e49");for(let s=0;s<5;s++){let r=109+s*11;Ii(t,[r,78,r+10,63],"#737c89",3),Ii(t,[665-r,764,655-r,779],"#737c89",3)}t.save(),t.globalAlpha=.58,t.fillStyle=zu(t),t.fillRect(0,0,_n,Rn),t.restore(),w0(t);return}let n=t.createLinearGradient(32,32,586,850);if(n.addColorStop(0,"#232a35"),n.addColorStop(1,"#151a22"),t.fillStyle=n,t.fillRect(0,0,_n,Rn),e){t.save(),t.transform(1,-.09,0,1,0,0);let s=71243;for(let r=0;r<960;r+=1.7){s=Math.imul(s,1664525)+1013904223>>>0;let a=(s>>>18)%930-270;t.fillStyle=s&256?"#d0e0f415":"#03060b4d",t.fillRect(a,r,65+(s>>>6)%520,.78)}t.restore()}t.save(),t.translate(.8,1.1),il(t,e,"#090e14"),t.translate(-1.6,-2.2),il(t,e,"#4f5d6e"),t.restore();let i=t.createLinearGradient(142,190,498,640);for(let[s,r]of[[0,"#596679"],[.37,"#8e9eaf"],[.5,"#c1ccd8"],[.64,"#728194"],[1,"#536073"]])i.addColorStop(s,r);il(t,e,i)}function yx(t,e){if(t.save(),e<2){b4(t,e),t.restore();return}let n=e===2||e===4?t.createRadialGradient(320,420,16,320,448,547):t.createLinearGradient(30,0,585,Rn),i=_4[Math.max(0,e-1)];n.addColorStop(0,i[0]),n.addColorStop(.28,i[1]),n.addColorStop(.65,i[2]),n.addColorStop(1,i[3]),t.fillStyle=n,t.fillRect(0,0,_n,Rn),t.save(),e===4?h0(t):(Bu(t,e),e===2&&$2(t)),t.restore(),Qr(t,e,Hi[e]),e===4&&xx(t),S0(t,e),t.restore()}function S0(t,e){let n=e>=2;t.save(),Jr(t,e);let i=t.createLinearGradient(110,270,477,578);i.addColorStop(0,n?Hi[e][2]:"#56606a"),i.addColorStop(.35,n?Hi[e][0]:"#323b44"),i.addColorStop(.52,n?Hi[e][3]:Hi[e][2]),i.addColorStop(.7,n?Hi[e][1]:"#38414b"),i.addColorStop(1,n?Hi[e][0]:"#252d35");for(let r of jr)t.save(),t.translate(1.5,4),Jt(t,r,n?Hi[e][0]:"#090c10",n?Hi[e][0]:"#0e1318",2),t.restore(),Jt(t,r,i,Hi[e][2],1.7);let s=n?Hi[e][3]:e===1?"#798590":"#565f69";Ii(t,[126,446,234,307,370,307],s,2.5),Ii(t,[516,416,407,557,271,557],s,2),e>=2&&(Ii(t,[218,326,234,307,279,307],e===2?Hi[2][3]:e===4?"#efdfc9":mn.peak,2),Ii(t,[449,502,407,557,375,557],e===2?Hi[2][2]:e===4?"#c8d8e8":mn.face,1.5)),t.restore()}function Ku(t,e,n){e===3?Jt(t,[320,207,466,259,522,315,492,493,463,555,320,662,177,555,148,493,118,315,174,259],n):e===4&&Jt(t,[320,137,523,434,320,731,117,434],n)}function Mx(t){let e=t===3?1536:768,n=Math.round(e*Rn/_n),i=document.createElement("canvas");i.width=e,i.height=n;let s=i.getContext("2d",{willReadFrequently:!0,alpha:!1});s.scale(e/_n,n/Rn);let r=new Uint8Array(e*n*4);function a(o,l){s.fillStyle="#000",s.fillRect(0,0,_n,Rn),l();let c=s.getImageData(0,0,e,n).data;for(let f=0;f<c.length;f+=4)r[f+o]=c[f]}return a(0,()=>{if(t<2)return il(s,t,"#fff");t!==2&&t!==3&&Jt(s,Yu,null,"#767676",3),Qr(s,t,["#383838","#666666","#979797","#b4b4b4"]),s.save(),Jr(s,t);for(let o of jr)Jt(s,o,"#fff","#eee",1.7);s.restore()}),t===4&&(a(1,()=>Ii(s,M4(0),"#fff",1.3)),a(2,()=>{s.save(),Jr(s,4);for(let o of jr)Jt(s,o,"#fff");s.restore()})),t===3&&a(2,()=>{let o=s.createLinearGradient(30,200,610,695);for(let[l,c]of[[0,"#acacac"],[.42,"#565656"],[.67,"#484848"],[1,"#a0a0a0"]])o.addColorStop(l,c);s.fillStyle=o,s.fillRect(0,0,_n,Rn),Qr(s,t,["#666","#888","#bdbdbd","#aaa"])}),t>=3&&a(3,()=>Ku(s,t,"#fff")),{data:r,width:e,height:n}}function _x(t){let e=document.createElement("canvas");e.width=t===3?1280:960,e.height=e.width*Rn/_n;let n=e.getContext("2d",{willReadFrequently:!0});n.scale(e.width/_n,e.height/Rn),Bu(n,t,!0),n.globalCompositeOperation="destination-out",Qr(n,t,["#fff","#fff","#fff","#fff"]),t===3?Ku(n,t,"#fff"):(n.beginPath(),n.arc(320,434,199,0,2*Math.PI),n.fillStyle="#fff",n.fill());let{data:i,width:s,height:r}=n.getImageData(0,0,e.width,e.height);return{data:new Uint8Array(i.buffer),width:s,height:r}}function bx(){let t=document.createElement("canvas");t.width=960,t.height=1344;let e=t.getContext("2d",{willReadFrequently:!0});e.scale(t.width/_n,t.height/Rn),h0(e,!0),e.globalCompositeOperation="destination-out",Qr(e,4,["#fff","#fff","#fff","#fff"]),Jt(e,[320,124,533,434,320,744,107,434],"#fff");let{data:n,width:i,height:s}=e.getImageData(0,0,t.width,t.height);return{data:new Uint8Array(n.buffer),width:i,height:s}}var qu,Xu;function S4(t,e,n,i){if(!qu){qu=new Path2D,Xu=new Path2D;let c=293,f=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<Rn;h+=6)for(let u=0;u<_n;u+=6){if(f()<.4)continue;let d=u+f()*5,p=h+f()*5;qu.rect(d,p,.48+f()*.42,.65)}for(let h=-_n;h<Rn+_n;h+=3.4)Xu.moveTo(0,h),Xu.lineTo(_n,h+_n*.66)}t.save(),t.beginPath(),t.rect(0,0,_n,Rn),t.moveTo(320,95),t.lineTo(548,417),t.lineTo(320,785),t.lineTo(92,417),t.closePath(),t.clip("evenodd");let s=.72/_n,r=-.68/Rn,a=s*s+r*r,o=.02+.85*e-.38*n+.1*Math.sin(i*.65),l=t.createLinearGradient((o-.54)*s/a,(o-.54)*r/a,(o+.54)*s/a,(o+.54)*r/a);for(let c=0;c<=24;c++){let f=(c/24-.5)*1.08,h=.1*Math.exp(-((f/.22)**2))+.08*Math.exp(-(((f+.027)/.085)**2));l.addColorStop(c/24,"rgba("+(f<0?"210,219,235":"184,196,216")+","+h+")")}t.fillStyle=l,t.fillRect(0,0,_n,Rn),t.strokeStyle=l,t.lineWidth=.5,t.stroke(Xu),t.fill(qu),t.restore()}function w4(t,e,n,i){t.save();for(let[s,r,a]of l0){let o=.71*(s/_n-r/Rn),l=o-.76*e+.43*n-.085*Math.sin(i*.57),c=o-.86*e+.46*n-.065*Math.sin(i*.51),h=Math.max(Math.exp(-((c/.088)**2)),Math.exp(-(((l+.037)/.095)**2)),.79*Math.exp(-(((l-.208)/.059)**2)))**3*(.44+.56*Math.min(1,Math.hypot(e,n)*3));if(!(h<.02)){t.save(),t.translate(s,r);for(let[u,d,p]of[[0,a,h],[Math.PI/4,a*.42,h*.45]])t.save(),t.rotate(u),t.globalAlpha=p,Jt(t,[0,-d,.65,-.65,d,0,.65,.65,0,d,-.65,.65,-d,0,-.65,-.65],"#fffffc"),t.restore();t.restore()}}t.restore()}var Nc,gx=["#5d5082","#4a6375","#725277"];function T4(t,e,n,i,s=!1){if(!Nc){Nc=Array.from({length:16},()=>new Path2D);let o=21973,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,c=Array.from({length:17},(f,h)=>Array.from({length:13},(u,d)=>[(d-1+l()*.63)*64,(h-1+l()*.63)*64]));for(let f=1;f<c.length;f++)for(let h=1;h<c[f].length;h++){let u=Nc[Math.floor(l()*Nc.length)];u.moveTo(...c[f-1][h-1]),u.lineTo(...c[f-1][h]),u.lineTo(...c[f][h]),u.lineTo(...c[f][h-1]),u.closePath()}}let r=Math.min(1,Math.hypot(e,n)*3),a=.5+.5*Math.cos(i*.59);t.save();for(let[o,l]of Nc.entries()){let c=.5+.5*Math.cos(o*Math.PI/8+e*4.8+n*3.2+(s?i*.35:0));s?(t.fillStyle=gx[o%gx.length],t.globalAlpha=.032+.055*c+(.04*a+.18*r)*c**6):(t.fillStyle="#4a257a",t.globalAlpha=.018+.038*c+(.06*a+.57*r)*c**15),t.fill(l)}t.restore()}function $u(t,e,n,i,s,r,a){let o=i*.9+s*.45,l=2*Math.PI;if(n===4)S4(t,i,s,r),H2(t,i,s,r,a);else if(n>=2){if(n===3&&(T4(t,i,s,r,a),a)){let c=t.createLinearGradient(0,0,_n,Rn);c.addColorStop(0,"rgba(170,225,255,0)"),c.addColorStop(.45,"rgba(205,190,255,.045)"),c.addColorStop(.6,"rgba(245,215,190,.045)"),c.addColorStop(1,"rgba(170,225,255,0)"),t.save(),t.globalCompositeOperation="screen",t.fillStyle=c,t.fillRect(0,0,_n,Rn),t.restore()}if(W2(t,n,i,s,r),n===3){let c=o*410+16*Math.sin(r*.56),f=t.createLinearGradient(90+c,315,423+c,531);for(let[h,u]of[[0,mn.valley],[.35,mn.face],[.49,mn.peak],[.66,mn.valley],[1,mn.face]])f.addColorStop(h,u);if(Qr(t,n,[Hi[n][0],f,mn.face,mn.peak]),a){t.save(),t.globalCompositeOperation="screen";let h=t.createLinearGradient(90+c,315,423+c,531);for(let[u,d]of[[0,"rgba(180,235,255,.09)"],[.5,"rgba(235,205,255,.11)"],[1,"rgba(255,230,190,.08)"]])h.addColorStop(u,d);Qr(t,n,[null,h,h,h]),t.restore()}}if(n===2){Y2(t,i,s,r,a?1:0),S0(t,n);let c=320+i*440-s*210,f=t.createLinearGradient(c-85,445,c+85,484);f.addColorStop(0,"transparent"),f.addColorStop(.48,"#f5f7fb9c"),f.addColorStop(1,"transparent"),t.save(),Jr(t,n);for(let h of jr)Jt(t,h,f);t.restore()}}if(n>=3){if(n===4){let c=i*105+s*70+38*Math.sin(r*.39),f=t.createLinearGradient(248+c,486,391+c,385);f.addColorStop(0,Ri(0,0)),f.addColorStop(.4,Ri(.14+i*.9,.87)),f.addColorStop(.62,Ri(.47+i*.9,.7)),f.addColorStop(1,Ri(0,0)),Qr(t,n,[null,f,f,f])}if(t.save(),n===4?xx(t,i,s):Ku(t,n,"#15101e"),t.clip(),n===3&&a){t.save(),t.globalCompositeOperation="screen";let c=t.createRadialGradient(320-i*32,434-s*32,20,320,434,205);c.addColorStop(0,"rgba(160,220,255,.065)"),c.addColorStop(.55,"rgba(195,155,255,.075)"),c.addColorStop(1,"rgba(245,215,180,0)"),t.fillStyle=c,t.fillRect(90,190,460,490),t.restore();let f=t.createLinearGradient(117,137,523,731);f.addColorStop(0,"rgba(170,225,255,.14)"),f.addColorStop(.5,"rgba(205,175,255,.16)"),f.addColorStop(1,"rgba(245,220,180,.14)"),t.strokeStyle=f,t.lineWidth=5,t.stroke()}if(t.translate(320,434),n===4)for(let c=0;c<4;c++){let f=(c/4+r*.2)%1,h=28+f*257;t.save(),t.translate(-i*(1-f)*54,-s*(1-f)*54),t.globalAlpha=.84*Math.sin(Math.PI*f);let u=f>.55?"#ffffff":"#ebd8ff";Jt(t,[0,-h,h*.69,0,0,h,-h*.69,0],null,u,1.8),t.restore()}for(let[c,f,h]of[[134,.29,n===3?mn.face:"#f8fbff"],[103,-.37,n===3?"#57455e":"#fffaf3"]]){t.save(),t.translate(-i*c*.13,-s*c*.13),t.rotate(r*f),n===4&&(t.globalAlpha=.88),t.strokeStyle=h,t.lineWidth=n===4?1.35:.95,t.setLineDash([9,6]),t.beginPath(),t.arc(0,0,c,0,l),t.stroke(),t.setLineDash([]);for(let u=0;u<48;u++)Ii(t,[0,c+6,0,c+(u%4===0?15:10)],h,n===3?1.15:1.9),t.rotate(l/48);(n===4||a)&&(n===4?t.strokeStyle=c>110?"#b4f4ff":"#e1ccff":t.strokeStyle=c>110?"#66f0ff":"#ff92dd",t.lineWidth=n===4?2.3:2.6,t.beginPath(),t.arc(0,0,c,r*.55+c,r*.55+c+.45),t.stroke()),t.restore()}if(n===4){t.save(),t.filter="blur("+Math.max(.7,e/_n*3.6)+"px)",t.translate(-320+2.5-i*42,-421+s*42),Jr(t,4);for(let c of jr)Jt(t,c,"#44547155");t.restore()}if(t.restore(),S0(t,n),n===4){let c=i*115+36*Math.sin(r*.57),f=t.createLinearGradient(230+c,474,394+c,389),h=Ri(0,0);f.addColorStop(0,h),f.addColorStop(.45,Ri(r*.1+i,.76)),f.addColorStop(1,h),t.save(),Jr(t,n);for(let u of jr)Jt(t,u,f);t.restore(),w4(t,i,s,r)}}}function T0(t,e,n,i,s,r,a=0,o=0){t.save(),t.translate(-e/2,-n/2),t.scale(e/_n,n/Rn),t.beginPath(),t.rect(0,0,_n,Rn),t.clip();let l=s*.9+r*.45;if(i<2){if(i===0)o>0&&(t.save(),yi(t,_n,Rn,o),Wu(t,-s,r,!0),t.restore()),w0(t,null,s,r);else{let c=395+l*640,f=t.createLinearGradient(300,c-202,328,c+198);for(let[u,d]of[[0,"#afc6e000"],[.5,"#afc6e020"],[1,"#afc6e000"]])f.addColorStop(u,d);t.fillStyle=f,t.fillRect(0,0,_n,Rn);let h=t.createLinearGradient(94+l*490,364,542+l*490,203);for(let[u,d]of[[0,"#607186"],[.27,"#8f9fb0"],[.48,"#f4f8ff"],[.57,"#cbd7e3"],[.81,"#66778b"],[1,"#8594a4"]])h.addColorStop(u,d);if(il(t,i,h),o>0){t.save(),yi(t,_n,Rn,o),t.globalCompositeOperation="screen";let u=.2+.8*Math.min(1,Math.hypot(s,r)/.32),d=l*490,p=t.createLinearGradient(65+d,90,575+d,790);for(let[m,v]of[[0,"#62dfff00"],[.22,"#62dfff24"],[.43,"#a27bff38"],[.59,"#ff91cf3b"],[.76,"#ffe9ab24"],[1,"#62dfff00"]])p.addColorStop(m,v);t.globalAlpha=u*.48,t.fillStyle=p,t.fillRect(0,0,_n,Rn),t.globalAlpha=u,il(t,i,p),t.restore()}}t.restore();return}o<=0?$u(t,e,i,s,r,a,!1):o>=1?$u(t,e,i,s,r,a,!0):($u(t,e,i,s,r,a,!1),t.save(),yi(t,_n,Rn,o),$u(t,e,i,s,r,a,!0),t.restore()),t.restore()}var I0=.785,wx=.412,Qs=.568,sl=.126,Tx=.17,Zu=86,rl=.69,ju=-.18,Oc=.08,Ns=640,Oa=896,C0=6,Ju=14,Sr=20,za="#38eadc",Ax=Ju+2,Ex=`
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
  vec2 corner = (.5 - abs(p - .5)) * vec2(${Ns}.0,${Oa}.0);
  // Distances to the two sides and their miter, in master-print pixels.
  float miter = (corner.x + corner.y - ${Sr}.0) * .5;
  float edge = min(min(corner.x, corner.y), miter);
  float outerRail = engravedLine((edge - ${C0}.0) / ${Ns}.0,.00135);
  float innerRail = engravedLine((edge - ${Ju}.0) / ${Ns}.0,.00085);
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
  vec2 hub = vec2(${I0},1.0 - ${wx});
  vec2 q = (uv - hub) * vec2(1.0, 1.4);
  q.x -= q.y * ${Tx};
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
  float stripCoord = uv.x - uv.y * ${rl};
  float swath = smoothstep(${ju}, ${ju+.008}, stripCoord) * (1.0 - smoothstep(${Oc-.008}, ${Oc}, stripCoord));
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
  float die = 1.0 - smoothstep(${Qs-.004}, ${Qs}, r);
  float cutTrack = smoothstep(${sl}, ${sl+.004}, r) * die;
  float groove = grooveLine(r * ${Zu}.0 + 0.10 * sin(a * 4.0 + registerPhase), 0.12);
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
  float labelEdge = engravedLine(r - ${sl}, 0.0017) + engravedLine(r - 0.113, 0.0009);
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
    float foundation=cutTrack*diffraction*(.31+.47*groove)*(1.-smoothstep(.52,${Qs},r));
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
`;function Cx(t,e,n){t.translate(e*I0,n*wx),t.transform(1,0,-Tx,1,0,0),t.scale(e,-e)}function A0(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.beginPath(),t.arc(0,0,e,0,Math.PI*2),t.stroke()}function R0(t,e,n,i){t.moveTo((i+rl)*e,0),t.lineTo(i*e,n)}function P0(t,e,n){t.beginPath(),R0(t,e,n,ju),t.lineTo(Oc*e,n),t.lineTo((Oc+rl)*e,0),t.closePath()}function A4(t,e,n){let i=e*(1-I0),s=e/Ns;t.strokeStyle="#c3d6e575",t.lineWidth=s,t.beginPath();for(let r of[n*.27,n*.7]){t.moveTo(i-8*s,r),t.lineTo(i+8*s,r),t.moveTo(i,r-8*s),t.lineTo(i,r+8*s);for(let a of[-28,-22,-16,16,22,28])t.moveTo(i-3*s,r+a*s),t.lineTo(i+3*s,r+a*s)}t.stroke()}function Rx(t){let e=t.slice(1).match(/../g).map(i=>parseInt(i,16)),n=220/Math.max(96,...e);return"#"+e.map(i=>Math.round(i*n).toString(16).padStart(2,"0")).join("")}function Px(t,e,n,i,s){let r=s%113,a=r%11*.27,o=e/Ns,l=Rx(i);t.save();let c=t.createLinearGradient(e*.9,0,0,n);c.addColorStop(0,"#262e39"),c.addColorStop(1,"#181e27"),t.fillStyle=c,t.fillRect(0,0,e,n),t.strokeStyle="#d8edff18",t.lineWidth=.65*o,t.beginPath();for(let h=-e*.14;h<n;h+=3.2*o)t.moveTo(0,h),t.lineTo(e,h+e*.14);t.stroke(),P0(t,e,n),t.fillStyle=l+"4d",t.fill(),t.save(),t.clip(),t.strokeStyle="#e8f3fa2f",t.lineWidth=1.2*o,t.beginPath();for(let h=0;h<n+e;h+=22*o)t.moveTo(0,h),t.lineTo(e,h-e*.92);t.stroke(),t.restore();for(let[h,u,d]of[[.006,"#e8f3fa7a",1.7],[-.002,l+"86",1.2]])t.strokeStyle=u,t.lineWidth=d*o,t.beginPath(),R0(t,e,n,ju+h),R0(t,e,n,Oc-h),t.stroke();A4(t,e,n),Cx(t,e,n);let f=t.createLinearGradient(-Qs,-Qs,Qs,Qs);f.addColorStop(0,"#3b4654"),f.addColorStop(.47,"#596978"),f.addColorStop(1,"#343e4b"),t.fillStyle=f,t.beginPath(),t.arc(0,0,Qs,0,Math.PI*2),t.fill(),t.fillStyle=l+"78",t.fill();for(let h=Math.ceil(sl*Zu);h<Qs*Zu;h++)A0(t,h/Zu,h%5===0?"#d5e5ed41":l+"4c",.0018);A0(t,.0715,"#9fb2c466",.027);for(let[h,u]of[[.058,.0027],[.085,.0018],[.113,.0017],[sl,.0028],[.539,.0025],[.552,.002]])A0(t,h,"#e8f3fa92",u);for(let h of[-1,1]){t.beginPath();for(let u=0;u<=360;u++){let d=Math.PI*u/180,p=.477+.008*Math.sin(d*5+a)+h*.021*Math.sin(d*16+a+(h>0?0:.34)),m=p*Math.cos(d),v=p*Math.sin(d);u===0?t.moveTo(m,v):t.lineTo(m,v)}t.strokeStyle=h>0?"#e8f3faaa":za+"82",t.lineWidth=.002,t.stroke()}t.beginPath();for(let h=0;h<96;h++){if((h/32+a*.17)%1<.33)continue;let u=Math.PI*2*h/96-Math.PI,d=h%8===0?.596:.587;t.moveTo(Math.cos(u)*.577,Math.sin(u)*.577),t.lineTo(Math.cos(u)*d,Math.sin(u)*d)}t.strokeStyle="#dae4e5a6",t.lineWidth=.0025,t.stroke(),t.restore()}function L0(t,e,n,i,s,r,a,o=!1){let l=s%113,c=Rx(i);if(o){t.save(),P0(t,e,n),t.clip();let h=t.createLinearGradient(0,n,e,0);h.addColorStop(0,"#4beeff2e"),h.addColorStop(.32,"#aa75ff36"),h.addColorStop(.66,"#ff6bc938"),h.addColorStop(1,"#ffe66d30"),t.fillStyle=h,t.fillRect(0,0,e,n),t.restore()}else{let h=-.05+Math.max(-.1,Math.min(.1,r*.34-a*.2)),u=[1/e,rl/n],d=u[0]**2+u[1]**2,p=(h+rl-.078)/d,m=(h+rl+.078)/d,v=t.createLinearGradient(p*u[0],p*u[1],m*u[0],m*u[1]);v.addColorStop(0,c+"00"),v.addColorStop(.32,c+"29"),v.addColorStop(.5,"#e8f3fa44"),v.addColorStop(.68,c+"29"),v.addColorStop(1,c+"00"),t.save(),P0(t,e,n),t.clip(),t.fillStyle=v,t.globalAlpha*=.46+.54*Math.min(1,Math.hypot(r,a)),t.fillRect(0,0,e,n),t.restore()}t.save(),Cx(t,e,n);let f=.67+l%11*.27*.19+r*1.48-a*.97;if(t.beginPath(),t.arc(0,0,Qs,0,Math.PI*2),t.arc(0,0,sl,0,Math.PI*2,!0),o){let h=t.createConicGradient(f-.54,0,0),u=[[0,"#cb84ff00"],[.035,"#d592fdc2"],[.07,"#5ef4ffdc"],[.11,"#a6ffb8c8"],[.15,"#ffe36ec8"],[.19,"#ff72c9b8"],[.235,"#fd9ad300"]];for(let d of[0,.5])for(let[p,m]of u)h.addColorStop(d+p,m);h.addColorStop(1,"#cb84ff00"),t.fillStyle=h}else{let h=t.createConicGradient(f,0,0);for(let u of[0,.5])for(let[d,p]of[[0,"#e8f3fa91"],[.024,"#c3d9ea66"],[.075,c+"76"],[.14,c+"2a"],[.25,c+"00"],[.36,c+"2a"],[.425,c+"76"],[.476,"#c3d9ea66"]])h.addColorStop(u+d,p);h.addColorStop(1,"#e8f3fa91"),t.fillStyle=h}t.fill("evenodd"),t.restore()}function E0(t){let e=new Path2D,n=t,i=Ns-t,s=t,r=Oa-t;return e.moveTo(n+Sr,s),e.lineTo(i-Sr,s),e.lineTo(i,s+Sr),e.lineTo(i,r-Sr),e.lineTo(i-Sr,r),e.lineTo(n+Sr,r),e.lineTo(n,r-Sr),e.lineTo(n,s+Sr),e.closePath(),e}var Sx;function Ix(t,e,n,i=0,s=0,r=0,a=!1,o=1){Sx??=[E0(C0),E0((C0+Ju)/2),E0(Ju)];let[l,c,f]=Sx;t.save(),t.scale(e/Ns,n/Oa),t.lineJoin="round",t.strokeStyle="#111821cc",t.lineWidth=8,t.stroke(c);let h=.38+Math.max(-.25,Math.min(.25,i*.37-s*.22)),u=t.createLinearGradient(0,Oa,Ns,0);u.addColorStop(0,"#8094a6"),u.addColorStop(h,"#e8f3fa"),u.addColorStop(1,"#9fb2c4"),t.strokeStyle=u,t.lineWidth=1.7,t.stroke(l),t.lineWidth=1.1,t.stroke(f);let d=new Path2D;for(let p of[1,-1])for(let m of[1,-1]){let v=p<0?Ns:0,g=m<0?Oa:0;d.moveTo(v+p*31,g+m*12),d.lineTo(v+p*12,g+m*31),t.save(),t.translate(v,g),t.scale(p,m),t.beginPath(),t.moveTo(32,7),t.lineTo(27,7),t.lineTo(7,27),t.lineTo(7,32),t.lineTo(13,32),t.lineTo(32,13),t.closePath();let _=t.createLinearGradient(5,5,26,26);_.addColorStop(0,"#e8f3fa"),_.addColorStop(.48,"#8197a9"),_.addColorStop(1,"#414e5d"),t.fillStyle=_,t.fill(),t.strokeStyle="#263543",t.lineWidth=1,t.beginPath(),t.moveTo(23,15),t.lineTo(27,11),t.moveTo(28,14),t.lineTo(31,11),t.moveTo(15,23),t.lineTo(11,27),t.moveTo(14,28),t.lineTo(11,31),t.stroke(),t.fillStyle="#d5e6ef",t.beginPath(),t.arc(17,17,1.65,0,Math.PI*2),t.fill();let y=.48+.24*Math.sin(r*.72+p*1.5-m*2+i*p*2+s*m);t.globalAlpha*=y,t.strokeStyle=za,t.lineWidth=1.6,t.beginPath(),t.moveTo(6,32),t.lineTo(6,26),t.lineTo(26,6),t.lineTo(32,6),t.stroke(),t.restore()}if(a&&o>0){yi(t,Ns,Oa,o);let p=t.createLinearGradient(0,Oa,Ns,0);p.addColorStop(0,"#85e9ff18"),p.addColorStop(h*.7,"#a1aafd86"),p.addColorStop(h,"#cbfaffbd"),p.addColorStop((h+1)/2,"#93f9e07d"),p.addColorStop(1,"#d0b7ff2b"),t.strokeStyle=p,t.lineWidth=2.3,t.stroke(l),t.lineWidth=1.3,t.stroke(f),t.stroke(d)}t.restore()}var wr=t=>Math.min(1,Math.max(0,t));function Lx(){let t=document.createElement("canvas");return t.width=160,t.height=224,t}function Dx(t,e,n){let i=Fx(t,e,n),s;do s=i.next();while(!s.done);return s.value}async function kx(t,e,n,i){let s=Fx(t,e,n);for(;i();){let r=s.next();if(r.done)return r.value;await new Promise(a=>setTimeout(a,16))}return s.return(),null}function*Fx(t,e,n){let i=t.width,s=t.height,r=t.getContext("2d",{willReadFrequently:!0});r.clearRect(0,0,i,s),r.drawImage(e,0,0,i,s),yield;let a=r.getImageData(0,0,i,s),o=a.data;yield;let l=i*s,c=new Float32Array(l),f=new Float32Array((i+1)*(s+1));for(let b=0;b<s;b++){let T=0;for(let M=0;M<i;M++){let S=b*i+M,R=S*4,k=o[R],F=o[R+1],D=o[R+2];c[S]=wr((k-F-2)/16)*wr((k-D+1)/16)*wr((F-D+29)/26)*wr((k-65)/70)*wr((115-k+F)/45)*o[R+3]/255,T+=c[S],f[(b+1)*(i+1)+M+1]=f[b*(i+1)+M+1]+T}}yield;let h=.5,u=.245,d=.13,p=8,m=7,v=i+1;for(let b=15;b<s*.59;b+=2)for(let T=18;T<i-18;T+=2){let M=(b-m)*v,S=(b+m)*v,k=(f[S+T+p]-f[M+T+p]-f[S+T-p]+f[M+T-p])/(4*p*m)*(.44+.56*Math.exp(-((T/i-.5)**2/.1+(b/s-.23)**2/.065)));k>d&&(d=k,h=T/i,u=b/s)}yield;let g=new Float32Array(l),_=new Float32Array(l),y=new Float32Array(l),x=new Float32Array(l),A=new Float32Array(l);function w(b,T){return 1+31*(Math.max(Math.abs(o[b]-o[T]),Math.abs(o[b+1]-o[T+1]),Math.abs(o[b+2]-o[T+2]))/255)}for(let b=0;b<s;b++)for(let T=0;T<i;T++){let M=b*i+T,S=T/i-h,R=b/s-u,k=Math.hypot(S/.146,(R+.012)/.108);if(A[M]=wr((1.37-k)*3.4),n)continue;let F=R<-.06?.15:.22+.07*Math.sin(Math.PI*wr(R/.72)),D=Math.hypot(S/F,(R-.15)/.57);g[M]=k<.63||R>0&&R<.62&&Math.abs(S)<.046?0:1e4,_[M]=D>1.7||T<3||T>=i-3||b>=s-2?0:1e4,T&&(y[M]=w(M*4,(M-1)*4)),b&&(x[M]=w(M*4,(M-i)*4))}if(yield,!n)for(let b of[g,_])for(let T=0;T<3;T++){for(let M=0;M<l;M++)M%i&&(b[M]=Math.min(b[M],b[M-1]+y[M])),M>=i&&(b[M]=Math.min(b[M],b[M-i]+x[M]));for(let M=l-1;M>=0;M--)M%i<i-1&&(b[M]=Math.min(b[M],b[M+1]+y[M+1])),M<l-i&&(b[M]=Math.min(b[M],b[M+i]+x[M+i]));yield}for(let b=0;b<l;b++){let T=b*4;o[T]=n?o[T+3]:255*wr(.5+(_[b]-g[b])/37),o[T+1]=255*Math.max(A[b],wr(c[b]*1.65)),o[T+2]=0,o[T+3]=255}return r.putImageData(a,0,0),{x:h,y:u}}function Qu(t,e,n,i,s){let r=new Path2D;return r.moveTo(t+s,e),r.lineTo(t+n-s,e),r.lineTo(t+n,e+s),r.lineTo(t+n,e+i-s),r.lineTo(t+n-s,e+i),r.lineTo(t+s,e+i),r.lineTo(t,e+i-s),r.lineTo(t,e+s),r.closePath(),r}var ed,zc;function Ux(){zc||(ed=Qu(24,24,592,848,23),zc=Qu(0,0,640,896,11),zc.addPath(ed))}function Bx(t,e,n,i,s=!1){Ux(),t.save();let r=54*Math.sin(i*.37)+e*102+n*63,a=t.createLinearGradient(0,r-60,570,870+r);for(let[o,l]of[[0,"#673792"],[.15,"#edc879"],[.26,"#705380"],[.45,"#442263"],[.58,"#ffdf91"],[.74,"#9862b7"],[.9,"#d5ae68"],[1,"#44234f"]])a.addColorStop(o,l);if(t.fillStyle=a,t.fill(zc,"evenodd"),t.save(),t.clip(zc,"evenodd"),s){let o=t.createLinearGradient(0,r-40,640,896+r);for(let[c,f]of[[0,"#46ecff52"],[.22,"#a473ff54"],[.46,"#ff6bc458"],[.7,"#ffe56d56"],[1,"#46ecff52"]])o.addColorStop(c,f);t.fillStyle=o,t.fillRect(0,0,640,896);let l=["#54f4ff4c","#ff77cf4c","#ffe9704c","#b788ff4c"];for(let c=0;c<32;c++){let f=c*137%640,h=c*211%896,u=36+c%4*16;t.fillStyle=l[c+Math.round(e*5)&3],t.beginPath(),t.moveTo(f,h-u),t.lineTo(f+u*.9,h),t.lineTo(f,h+u),t.lineTo(f-u*.9,h),t.closePath(),t.fill()}}t.strokeStyle=s?"#ffffff9e":"#ffdf9f77",t.lineWidth=1;for(let o=-896;o<640;o+=13)t.beginPath(),t.moveTo(o,0),t.lineTo(o+896,896),t.stroke();t.restore(),t.strokeStyle=s?"#a8f6ff":"#f8d484",t.lineWidth=2.2,t.stroke(ed),t.strokeStyle="#351b47",t.lineWidth=2.6,t.stroke(Qu(19,19,602,858,25)),t.strokeStyle=s?"#ff9de0":"#ffdf9c",t.lineWidth=1.3,t.stroke(Qu(4,4,632,888,16)),t.restore()}function Nx(t,e,n){let l=t.createLinearGradient(510,27,618,63),c=.5+.2*Math.sin(e*.55+n*4);l.addColorStop(0,"#9366b4"),l.addColorStop(c,"#ffdf92"),l.addColorStop(1,"#bf8f58"),t.save(),t.fillStyle=l,t.beginPath(),t.moveTo(537,27),t.lineTo(612,27),t.lineTo(599,73),t.lineTo(524,73),t.closePath(),t.fill(),t.fillStyle=l,t.fillRect(34,724,182,1.5),t.restore()}function Ox(t,e,n,i,s,r=!1){if(Ux(),t.save(),t.clip(ed),s){let o=new Path2D;o.rect(0,0,640,896),o.moveTo(s.x*640+99,s.y*896),o.ellipse(s.x*640,s.y*896,99,112,0,0,2*Math.PI),t.clip(o,"evenodd")}t.globalCompositeOperation="screen";for(let o=0;o<3;o++){let l=90+o*207+32*Math.sin(e*.38+o)+n*16,c=t.createLinearGradient(l,0,l+114,65);if(r){let f=o===0?"#4beeff1e":o===1?"#ff70cc1e":"#ffe6681e";c.addColorStop(0,"#ffffff00"),c.addColorStop(.49,f),c.addColorStop(1,"#ffffff00")}else c.addColorStop(0,"#ffe08a00"),c.addColorStop(.49,o===1?"#bf86ff26":"#ffe08a2c"),c.addColorStop(1,"#ffe08a00");t.fillStyle=c,t.beginPath(),t.moveTo(l,0),t.lineTo(l+104,0),t.lineTo(l-125,685),t.lineTo(l-325,685),t.fill()}let a=r?["#5ef5ff6e","#ff7bd06e","#ffe8706e","#b788ff58"]:["#ffe39dad","#b967ff48"];for(let o=0;o<22;o++){let l=(o*97+55*Math.sin(o))%600+12+n*(o%3?18:38),c=856-(o*193+e*(8+o%9)+i*18)%844;t.fillStyle=r?a[o%a.length]:o%3?a[0]:a[1],t.beginPath(),t.ellipse(l,c,o%3?2.8:6,o%3?1.3:6,e*.35+o,0,2*Math.PI),t.fill()}t.restore()}var al=Math.PI*2,ol=640,ea=896,Tr=.71/ol,Ar=-.71/ea;function D0(t,e,n){return-.76*t+.43*e+.085*Math.sin(n*.57)}function k0(t,e,n,i,s,r=-.037,a=.95,o=s*.24){let l=D0(e,n,i)+r,c=Tr*Tr+Ar*Ar,f=(l-s)/c,h=(l+s)/c,u=t.createLinearGradient(f*Tr,f*Ar,h*Tr,h*Ar);for(let d=0;d<=16;d++){let p=d/16,m=Math.abs(2*p-1)*s,v=Math.min(1,Math.max(0,(m-o)/(s-o)));u.addColorStop(p,Ri(p*.66-e*1.21+n*.78+.12*Math.sin(i*.57)+r,a*(1-v*v*(3-2*v))))}return u}function zx(t,e,n,i,s,r=-.037,a=.45,o=s*.24){let l=D0(e,n,i)+r,c=Tr*Tr+Ar*Ar,f=(l-s)/c,h=(l+s)/c,u=t.createLinearGradient(f*Tr,f*Ar,h*Tr,h*Ar);for(let d=0;d<=16;d++){let p=d/16,m=Math.abs(2*p-1)*s,v=Math.min(1,Math.max(0,(m-o)/(s-o))),g=d%2===0?[182,200,226]:[224,228,236];u.addColorStop(p,`rgba(${g.join(",")},${a*(1-v*v*(3-2*v))})`)}return u}var Vc;function Vx(t,e="rgba(72,75,89,.045)"){if(!Vc){Vc=new Path2D;for(let n=-ea;n<ol;n+=3.6)Vc.moveTo(n,0),Vc.lineTo(n+ea,ea)}t.strokeStyle=e,t.lineWidth=.65,t.stroke(Vc)}function ri(t,e){let n=Math.sin(t*12.9898+e*78.233)*43758.5453;return n-Math.floor(n)}var Gx=[];for(let[t,e,n]of[[14,20,3],[24,33,17]])for(let i=0;i<e;i++)for(let s=-1;s<t;s++)ri(s+n,i+2)<.48||Gx.push({x:(s+i%2*.43+.19)*ol/t,y:(i+.16)*ea/e,w:(.28+.22*ri(s+n,i+21))*ol/t,h:(.28+.21*ri(s,i+n))*ea/e,phase:ri(s+n,i),threshold:.61+.2*ri(i+n,s),strength:t===14?.45:.32});var Hx=[];for(let t=0;t<13;t++)for(let e=0;e<9;e++)ri(e+5,t)<.42||Hx.push({x:(e+.18+.59*ri(e,t+2))*ol/9,y:(t+.22+.55*ri(e,t+3))*ea/13,nx:(ri(e+3,t)-.5)*1.1,ny:(ri(e+9,t)-.5)*1.1,size:4.5+5*ri(e+1,t+1)});var td=["#5ff5ff","#ff77cf","#ffe873","#c18bff"];function Wx(t,e,n,i,s,r=!1){for(let[a,o]of Hx.entries()){let l=o.nx+e*.57+.09-.06*Math.sin(i*.53),c=o.ny-n*.57-.15,f=(.29+.71*Math.exp(-11*(l*l+c*c)))*s*(.57+.43*Math.sin(i*.94+o.nx*16));if(f<.14)continue;let h=o.size*Math.sqrt(f)*(r?1.18:1);t.save(),r?(t.globalAlpha*=Math.min(1,f),t.fillStyle=td[a%td.length]):t.fillStyle="rgba(255,250,255,"+Math.min(1,f)+")",t.beginPath(),t.moveTo(o.x,o.y-h),t.quadraticCurveTo(o.x,o.y,o.x+h*.76,o.y),t.quadraticCurveTo(o.x,o.y,o.x,o.y+h),t.quadraticCurveTo(o.x,o.y,o.x-h*.76,o.y),t.quadraticCurveTo(o.x,o.y,o.x,o.y-h),t.fill(),t.restore()}}function qx(t,e,n,i){let s=-1.18*e-.84*n+.1*Math.sin(i*.5);for(let r of Gx){let a=.5+.5*Math.cos(al*(r.phase-s)),o=r.threshold-.1;if(a<=o)continue;let l=Math.abs(Tr*r.x+Ar*r.y-D0(e,n,i)),c=l>=.52?.35:.35+.65*(1-l/.52),f=Math.min(1,(a-o)/(.9-o))*r.strength*c*.7,h=r.phase>.5;t.fillStyle=h?`rgba(224,228,236,${f})`:`rgba(174,194,224,${f})`,t.fillRect(r.x,r.y,r.w,r.h)}}function Xx(t,e,n,i=!1){for(let s=0;s<225;s++){let r=ri(s,71),a=ri(s,12)*ol+3*Math.sin(e*.37+r*al)+n*9,o=ea*(1-(ri(s,61)+e*(.002+.004*r))%1),l=.2+.48*(.5+.5*Math.cos(e*.87+r*al))**2;t.fillStyle=i?td[s%td.length]+Math.round(Math.min(1,l*1.35)*255).toString(16).padStart(2,"0"):"rgba(223,235,249,"+l+")",t.beginPath(),t.arc(a,o,(i?.9:.7)+1.1*r,0,al),t.fill()}}var $x=[];for(let t=0;t<58;t++)for(let e=0;e<42;e++){if(ri(e+7,t)<.78)continue;let n=ri(e,t+33);$x.push({x:(e+.23+.54*ri(e+51,t))/42,y:(t+.23+.54*ri(e,t+82))/58,pick:n,color:["#88edff","#ff95ce","#ffdc96","#f5faff"][Math.floor(n*4)]})}function F0(t,e,n,i,s,r,a){for(let o of $x){let l=Math.hypot((o.x-i.x)/i.rx,(o.y-i.y)/i.ry),c=.15+.85*Math.min(1,Math.max(0,(l-.62)/.52)),f=.5+.5*Math.cos(o.pick*al-s*14+r*10+a*2.2);t.globalAlpha=c*(.14+.86*f**3);let h=e*(.074+.052*o.pick)/42;t.fillStyle=o.color,t.beginPath(),t.arc(o.x*e,o.y*n,h,0,al),t.fill()}}var Gc=.11520000000000001,Er=.085,Va=1/1.18;var nd=t=>Math.min(1,Math.max(0,t)),Yx=(t,e,n)=>.213*t+.715*e+.072*n;function U0(t){let e=document.createElement("canvas"),n=160,i=224;e.width=n,e.height=i;let s=e.getContext("2d",{willReadFrequently:!0});s.drawImage(t,0,0,n,i);let r=s.getImageData(0,0,n,i).data,a=new Uint8Array(n*i),o=new Int32Array(n*i),l=null;for(let c of[184,102]){for(let f=0;f<a.length;f++){let h=f*4,u=r[h],d=r[h+1],p=r[h+2],m=u-d,v=d-p;a[f]=r[h+3]>180&&u>c&&m>9&&m<90&&u-p>16&&v<.7*m+1&&v>-5}for(let f=0;f<a.length;f++){if(!a[f])continue;let h=n,u=0,d=i,p=0,m=1,v=0,g=0;o[0]=f,a[f]=0;let _=T=>{a[T]&&(a[T]=0,o[m++]=T)};for(let T=0;T<m;T++){let M=o[T],S=M%n,R=Math.floor(M/n);v+=S,g+=R,h=Math.min(h,S),u=Math.max(u,S),d=Math.min(d,R),p=Math.max(p,R),S>0&&_(M-1),S+1<n&&_(M+1),R>0&&_(M-n),R+1<i&&_(M+n)}let y=v/m/n,x=g/m/i;if(m<60||y<.15||y>.85||x<.1||x>.57||p-d>i*.4)continue;let A=Math.sqrt(m)*Math.exp(-((y-.48)**2/.13+(x-.32)**2/.12));if(l&&A<=l.score)continue;let w=Math.max(.057,Math.min(.205,(u-h+10)/(2*n))),b=Math.max(.044,Math.min(.12,(p-d+10)/(2*i)));l={x:(h+u)*.5/n,y:(d+.4*(p-d))/i,rx:w,ry:b,score:A}}if(l)break}return l||{x:.5,y:.31,rx:.082,ry:.057}}function Kx(t,e){let n=t.width,i=t.height,s=t.getContext("2d",{willReadFrequently:!0});s.clearRect(0,0,n,i),s.drawImage(e,0,0,n,i);let r=s.getImageData(0,0,n,i),a=r.data,o=U0(e),l=document.createElement("canvas");l.width=Math.min(32,n),l.height=Math.round(l.width*i/n),l.getContext("2d").drawImage(t,0,0,l.width,l.height),s.clearRect(0,0,n,i),s.drawImage(l,0,0,n,i);let c=s.getImageData(0,0,n,i).data,f=new Float32Array(n*i);for(let u=0;u<i;u++)for(let d=0;d<n;d++){let p=u*n+d,m=4*p,v=d/n,g=u/i,_=Yx(c[m],c[m+1],c[m+2])/255;f[p]=1.3*Math.sin(5.7*v+1.35*Math.sin(4.6*g))+.97*Math.cos(5.2*g-2*v)+.49*_}let h=.064;for(let u=0;u<i;u++)for(let d=0;d<n;d++){let p=u*n+d,m=p*4,v=a[m+3];if(v===0)continue;let g=a[m],_=a[m+1],y=a[m+2],x=Yx(g,_,y),A=d/n,w=u/i,b=f[p],T=b-Math.floor(b)-.5,M=Math.round(T/h+1.5);if(a[m+3]=0,M<0||M>3)continue;let S=f[u*n+Math.min(n-1,d+1)]-f[u*n+Math.max(0,d-1)],R=f[Math.min(i-1,u+1)*n+d]-f[Math.max(0,u-1)*n+d],k=Math.max(.0034,.5*Math.hypot(S,R*i/n)),F=(T-(M-1.5)*h)/k,D=n/640,U=nd(1.08-Math.abs(F-.52*D)/(1.05*D+.42)),O=nd(1.04-Math.abs(F+.89*D)/(.87*D+.42)),j=Math.max(U,O);if(!j)continue;let q=nd((.4+.48*Math.sin(12.1*A-8.4*w+.8*Math.sin(6.2*w)+Math.floor(b)*1.27)-.08*Math.abs(M-1.5))*2.1),fe=Math.hypot((A-o.x)/o.rx,(w-o.y)/o.ry),Me=q*(.15+.85*nd((fe-.62)/.52));if(Me<.018)continue;let De=(U*(15+.17*Math.min(x,255-x))-O*(13+.2*x))/j,pe=.5+.5*Math.sin(5.4*A+3.5*w+.48*M),Ie=-40+80*pe,ae=48-18*pe,ye=-(.213*Ie+.072*ae)/.715,Ye=.38+.53*U/j;a[m]=g+De+Ye*Ie,a[m+1]=_+De+Ye*ye,a[m+2]=y+De+Ye*ae,a[m+3]=v*Me*j}return s.putImageData(r,0,0),o}var Li=640,Di=896;function jx(t,e,n,i,s,r){let a=1/Va;if(t.save(),t.translate(Li*((1-a)/2-e*Er*a),Di*((1-a)/2-n*Er*a)),t.scale(a,a),!s&&r){t.save(),t.beginPath(),t.ellipse(r.x*Li,(r.y+.18)*Di,Li*.24,Di*.46,0,0,Math.PI*2),t.clip(),F0(t,Li,Di,r,e,n,i),t.restore();let l=new Path2D;l.rect(0,0,Li,Di),l.moveTo((r.x+r.rx)*Li,r.y*Di),l.ellipse(r.x*Li,r.y*Di,r.rx*Li,r.ry*Di,0,0,Math.PI*2),t.clip(l,"evenodd")}t.globalCompositeOperation="screen";let o=t.createLinearGradient(0,0,Li,Di*.73);o.addColorStop(0,"rgba(176,196,226,.12)"),o.addColorStop(.5,"rgba(222,226,236,.16)"),o.addColorStop(1,"rgba(172,190,220,.12)"),t.fillStyle=o,t.fillRect(0,0,Li,Di),qx(t,e,n,i),t.globalAlpha*=.19,Vx(t,zx(t,e,n,i,.26)),t.restore()}function Jx(t,e,n){let i=Kx(e,t);if(!n)return{face:i};let s=document.createElement("canvas");s.width=e.width,s.height=e.height,s.getContext("2d").drawImage(t,0,0,e.width,e.height);let r=document.createElement("canvas");r.width=e.width,r.height=e.height;let a=document.createElement("canvas");a.width=160,a.height=224;let o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,160,224);let l=o.getImageData(0,0,160,224),c=l.data,f=new Uint8ClampedArray(35840);for(let u=0;u<f.length;u++)f[u]=c[u*4+3];let h=(u,d)=>f[Math.min(223,Math.max(0,d))*160+Math.min(159,Math.max(0,u))];for(let u=0;u<224;u++)for(let d=0;d<160;d++){let p=(u*160+d)*4,m=h(d,u),v=Math.max(h(d-6,u-6),h(d+6,u-6),h(d-6,u+6),h(d+6,u+6)),g=Math.min(h(d-3,u),h(d+3,u),h(d,u-3),h(d,u+3)),_=Math.hypot((d/160-i.x)/i.rx,(u/224-i.y)/i.ry),y=.15+.85*Math.min(1,Math.max(0,(_-.62)/.52));c[p+3]=Math.max(v*(1-m/255),Math.max(0,m-g))*y}return o.putImageData(l,0,0),{face:i,mask:e,silhouette:s,reflection:r,starMask:a,ctx:r.getContext("2d")}}function Zx(t,e,n,i,s){let{silhouette:r,reflection:a,ctx:o}=e,l=r.width,c=r.height;o.globalCompositeOperation="copy",o.drawImage(r,n*.35,i*.35),o.globalCompositeOperation="destination-out",o.drawImage(r,-n*.65,-i*.65),o.globalCompositeOperation="source-in",o.fillStyle=s,o.fillRect(0,0,l,c),t.drawImage(a,0,0,Li,Di)}function Qx(t,e,n,i,s,r=!1){let{mask:a,reflection:o,ctx:l}=e,c=a.width,f=a.height,h=.84+.64*n+.34*i+.23*Math.sin(s*.45),u=1.1/c,d=.62/f,p=u*u+d*d,m=(h-.49)/p,v=(h+.49)/p,g=l.createLinearGradient(m*u,m*d,v*u,v*d);g.addColorStop(0,"rgba(0,0,0,.15)"),g.addColorStop(.36/.98,"#000"),g.addColorStop(.62/.98,"#000"),g.addColorStop(1,"rgba(0,0,0,.15)"),l.globalCompositeOperation="copy",l.drawImage(a,0,0),l.globalCompositeOperation="destination-in",l.fillStyle=g,l.fillRect(0,0,c,f),t.save(),t.globalAlpha*=.36,t.drawImage(o,0,0,Li,Di),t.restore();let _=-1.97-s*.33+n*2.6+i*1.7,y=Math.max(1,c*.0033),x=Math.cos(_)*y,A=Math.sin(_)*y;Zx(t,e,x,A,r?"#5df5ff9e":"#e5edf67a"),Zx(t,e,-x,-A,r?"#ff79d380":"#eadcdb4f"),l.clearRect(0,0,c,f),l.save(),l.globalCompositeOperation="source-over",F0(l,c,f,e.face,n,i,s),l.restore(),l.globalCompositeOperation="destination-in",l.drawImage(e.silhouette,0,0),t.drawImage(o,0,0,Li,Di),l.clearRect(0,0,c,f),l.save(),l.globalCompositeOperation="source-over",l.scale(c/Li,f/Di),Xx(l,s,n,r),Wx(l,n,i,s,r?1.5:1.05,r),l.restore(),l.globalCompositeOperation="destination-in",l.drawImage(e.starMask,0,0,c,f),t.drawImage(o,0,0,Li,Di)}var er=640,tr=896,ey="M51 71H147Q153 71 158 67L182 48Q186 45 192 45H509L528 61H585Q608 61 608 84V780Q608 795 596 804L568 825H488L468 846H66Q32 846 32 811V104Q32 89 42 79Z",ta,Hc;function B0(t,e,n,i,s,r){let a=t.createLinearGradient(e,n,i,s);for(let[o,l]of r)a.addColorStop(o,l);return a}function id(t,e,n,i){t.strokeStyle=n,t.lineWidth=i,t.stroke(e)}function N0(){if(ta)return ta;ta=document.createElement("canvas"),ta.width=er*2,ta.height=tr*2;let t=ta.getContext("2d");t.scale(2,2);let e=new Path2D(ey);Hc=new Path2D(e),Hc.rect(0,0,er,tr),t.save(),t.clip(Hc,"evenodd"),t.fillStyle=B0(t,0,0,er*.94,tr*.67,[[0,"#d2e8ed"],[.21,"#f2f6f6"],[.44,"#d7e2ed"],[.64,"#edf3f6"],[.81,"#ccdee4"],[1,"#f0f5f4"]]),t.fillRect(0,0,er,tr),t.fillStyle=B0(t,0,0,er,tr,[[0,"#ffffffd9"],[.5,"#9db7c461"],[1,"#e6f6f9aa"]]),t.fill(new Path2D("M0 0H198L174 10H37L9 36V323L0 339Z M640 896H440L461 886H600L630 859V609L640 588Z"));let n=B0(t,0,0,er,tr*.74,[[0,"#8299a7"],[.28,"#b7cbd2"],[.48,"#f5faf9"],[.69,"#91a6b8"],[1,"#b6cbd1"]]);return id(t,e,n,9),id(t,e,"#f4fafb",4),id(t,e,"#5b7384",1.6),t.restore(),ta}function ty(t,e,n,i,s=!1){N0(),t.save(),t.clip(Hc,"evenodd"),t.drawImage(ta,0,0,er,tr);let r=i*Yr;for(let[a,o]of o0.entries()){let l=a===0?.95:.79+.16*Math.abs(e);t.fillStyle=k0(t,e,n,r,o.outer,o.center,l,o.inner),t.fillRect(0,0,er,tr)}s&&(t.globalCompositeOperation="screen",t.globalAlpha*=.36,t.fillStyle=k0(t,e,n,r*1.25,.42,.05,.85,.1),t.fillRect(0,0,er,tr)),t.restore(),t.save(),t.clip(Hc,"evenodd"),id(t,new Path2D(ey),s?"#bdf7ffd4":"#f4f6ffb0",s?3.5:3),t.strokeStyle=s?"#ff9ee0cc":"#fff9",t.lineWidth=s?2.4:1.8,t.strokeRect(.9,.9,er-1.8,tr-1.8),t.restore()}function sd(t,e){let n=Math.floor(t),i=Math.floor(n/e),s=(n+1)%e===0?t-n:0;return{current:i||e===1?String(i%10):"",next:String((i+1)%10),offset:s}}var ai="#120e20",Ga="#251e3d",Ha="#f2f0f7",nn="#d6d2e6",cn="#ffc800",ll="#fff000",It="#6d38ff",Hn="#e62e8a",E4=["#f5b800","#e6324b","#2b66ff",Hn],rd=[nn,"#c8baf1","#8a5cff","#d0a6ff",cn],q8={hit:"#ffb800",dodge:It,skill:Hn,critical:cn,burn:E4[1]};var $8=Math.PI/180,Y8=180/Math.PI;function O0(t,e,n){return Math.max(e,Math.min(n,t))}function ny(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}var Mi=.894,oi=2.18,es=3.31,ad=(Mi-.5)*es,Wc=34,V0=.5;function z0(t){let e=0,n=1;for(let s=0;s<16;s++){let r=(e+n)/2;1.5*(1-r)**2*r+2.7*(1-r)*r*r+r**3<t?e=r:n=r}let i=(e+n)/2;return t<=0?0:t>=1?1:1.2*(1-i)*i*i+i**3}function qc(t=0,e=!1){let n=O0(t,0,1),i=z0((n-.35)/.65),s=z0(n/.35);return{y:e?0:n<.35?-.02*s:-.02+.295*i,scale:e?1:n<.35?1+.04*s:1.04-.22*i,opacity:1-z0(n),strip:e?0:Math.min(1,(n*V0/.43)**1.4),pileOpacity:1-Math.min(1,n*2)}}function od(t,e,n,i,s=1){let r=Math.hypot(e[0]-t[0],e[1]-t[1]),a=(e[0]-t[0])/r,o=(e[1]-t[1])/r,l=(n[0]-t[0])*o-(n[1]-t[1])*a,c=(i[1]-t[1])*a-(i[0]-t[0])*o;return{left:t,width:r,height:l,bodyDepth:c,ux:a,uy:o,depthRatio:s}}function ld(t,e,n){if(!t?.width)return!1;let{left:i,width:s,bodyDepth:r,ux:a,uy:o}=t,l=e-i[0],c=n-i[1],f=l*a+c*o,h=c*a-l*o;return f>=0&&f<=s&&h>0&&h<=r}function cd(t,e,n,i=e,s=n){if(!t?.width)return null;let{left:r,width:a,height:o,ux:l,uy:c}=t,f=i-r[0],h=s-r[1],u=e-i,d=n-s,p=5,m=0,v=1;for(let[_,y,x,A]of[[f*l+h*c,u*l+d*c,-p,a+p],[f*c-h*l,u*c-d*l,-p,o+p]]){if(!y){if(_<x||_>A)return null;continue}let w=(x-_)/y,b=(A-_)/y;if(m=Math.max(m,Math.min(w,b)),v=Math.min(v,Math.max(w,b)),m>v)return null}let g=(f+u*m)*l+(h+d*m)*c;return{width:a,ux:l,uy:c,left:r,along:g,seal:t}}function G0(t,e,n,i,s){let{left:r,width:a,ux:o,uy:l,along:c}=e,f=n-r[0]-c*o,h=i-r[1]-c*l,u=f*o+h*l,d=t.direction||(Math.abs(u)>=5&&Math.abs(u)>=Math.abs(h*o-f*l)*.6?Math.sign(u):0);if(!d)return t;let p=O0((n-s.left[0])/(s.width*s.ux),0,1),m=p/(p+(1-p)*s.depthRatio);return{progress:d>0?m:1-m,direction:d,strength:ny(d*u,2,a*.15),exit:0}}function fd(t,{progress:e,direction:n,strength:i}){let s=e-(n>0?t:1-t);if(s<=0||!i)return{offset:0,rise:0,depth:0,sin:0,cos:1};let r=.2/i,a=Math.min(s/r,3),o=Math.sin(a),l=Math.cos(a),c=s-a*r;return{offset:n*(s-r*o-c*l),rise:r*(1-l)+c*o,depth:s*i*.13,sin:n*o,cos:l}}var C4=["N","R","SR","SSR","UR"],R4=["#cbd1dc",y0,za,"#cf9bff","#e1fa51"];var P4=["#caff18","#ff6f8c","#35efff","#c39aff"],je=640,Mt=896,Wa={x:38,y:27,width:158,height:41},oy=[Wa.x/je,1-(Wa.y+Wa.height)/Mt,Wa.width/je,Wa.height/Mt],hi="#0a0c10",Z0="#191d24",H0="#cfd6e2",ns="#f4f6fa",W0="#ccff00",I4="#00f0ff",ly='"Deck Display","Bahnschrift","Arial","Microsoft YaHei","PingFang SC",system-ui,sans-serif',j0='"Cascadia Mono","Consolas","SFMono-Regular",monospace';function dd(t){let e=String(t.name||"\u95EA\u5361"),n=t.formPrefix||e.match(/^([^·]+型)·/)?.[1]||"",i=n&&e.startsWith(n)?e.slice(n.length).replace(/^·/,""):"";return{prefix:n,name:t.characterName||i||e}}function bn(t){return Math.max(0,C4.indexOf(t?.rarity))}function us(t){let e=2166136261;for(let n of String(t))e=Math.imul(e^n.charCodeAt(0),16777619);return e>>>0}function Os(t=871){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Wn(t,e){let n=document.createElement("canvas");return n.width=t,n.height=e,n}function J0(t,e=!1){return t?.startsWith("/")||/^\.\/assets\/series-[1-4]\.webp$/.test(t)?"/api/games/holo-card-arena/ext/thumbnail-art?source="+encodeURIComponent(t)+(e?"&display=hd":""):""}function na(t,e,n){return t.get(e.compactArtwork?J0(n,e.compactArtwork==="display")||(/^\.\/assets\/street\//.test(n)?n:""):n)}function En(t,e,n,i,s,r){t.fillStyle=e,t.fillRect(n,i,s,r)}function ui(t,e,n){t.fillStyle=n,t.beginPath(),t.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)t.lineTo(e[i],e[i+1]);t.closePath(),t.fill()}function hs(t,e,n,i,s,r,a=12){ui(t,[e+a,n,e+i,n,e+i-a,n+s,e,n+s],r)}function fl(t,e,n=700,i=ly){t.font=n+" "+e+"px "+i}function Dn(t,e,n,i,s,r=ns,a={}){fl(t,s,a.weight??800,a.mono?j0:ly),t.fillStyle=r,t.textAlign=a.align??"left",t.textBaseline="alphabetic",a.width?t.fillText(String(e??""),n,i,a.width):t.fillText(String(e??""),n,i)}function sy(t,e,n){let i=[],s="";for(let r of String(e??""))(r===`
`||s&&t.measureText(s+r).width>n&&!/[，。！？、；：”’）]/u.test(r))&&(i.push(s),s="",r===`
`)||(s+=r);return s&&i.push(s),i}function cy(t,e,n,i,s,r){let a,o;do{if(fl(t,s,r),a=sy(t,e,n),o=s*1.27,a.length*o<=i||s<=12)break;s--}while(s>0);if(a.length===2&&!String(e).includes(`
`)&&t.measureText(a[1]).width<n*.32){let l=t.measureText(String(e)).width,c=sy(t,e,Math.min(n,l*.59));c.length===2&&(a=c)}return{lines:a,step:Math.min(o,i/Math.max(1,a.length))}}function fy(t,{lines:e,step:n},i,s,r,a){t.fillStyle=a,t.textAlign="left",t.textBaseline="top",e.forEach((o,l)=>t.fillText(o,i,s+l*n,r)),t.textBaseline="alphabetic"}function hy(t,e,n,i,s,r,a,o,l=500){fy(t,cy(t,e,s,r,a,l),n,i,s,o)}function Xc(t,e,n,i,s,r,a){let o=Os(r),l=[],c=0;for(let f=0;f<32;f++){let h=1+Math.floor(o()*4),u=1+Math.floor(o()*2);l.push([c,h]),c+=h+u}t.fillStyle=a;for(let[f,h]of l)t.fillRect(e+f*i/c,n,h*i/c,s)}function L4(t,e,n,i,s,r,a=17){t.save(),t.beginPath(),t.rect(e,n,i,s),t.clip();for(let o=-s;o<i+s;o+=a)hs(t,e+o,n,a*.52+s*.36,s,r,s*.36);t.restore()}function uy(t,e,n,i,s,r,a=13){t.fillStyle=r;for(let o=0;o*a<s;o++)for(let l=0;l*a<i;l++){let c=l*a+o%2*a*.5,f=.8+2.3*(1-c/i);t.beginPath(),t.arc(e+c,n+o*a,Math.max(.6,f),0,Math.PI*2),t.fill()}}function q0(t,e,n,i,s){let r=t.createLinearGradient(e,n,e+i,n+s);for(let[a,o]of[[0,"#666e7a"],[.21,"#f0f4fb"],[.34,"#a3acb9"],[.48,"#737b87"],[.51,"#d9dfe7"],[.73,"#f4f6fa"],[1,"#79828f"]])r.addColorStop(a,o);return r}function D4(t,e,n){En(t,Z0,0,0,je,Mt),ui(t,[0,40,368,0,150,678,0,724],"#292f38"),ui(t,[640,190,640,850,251,896],"#101317");let i=Os(e);for(let s=0;s<64;s++){let r=i()*je;En(t,"rgba(226,233,246,.055)",r,0,.7,Mt)}uy(t,13,89,208,459,"#e1e8f51a",16),hs(t,35,462,111,9,n,4)}function dy(t,e,n,i,s,r=!0){t.save(),t.translate(e,n),t.scale(i,i);let a=[0,62,51,0,226,0,175,62,113,62,148,20,118,20,84,62],o=[41,152,92,89,151,89,117,132,147,132,181,89,267,89,215,152];r&&(t.translate(5,7),ui(t,a,hi),ui(t,o,hi),t.translate(-5,-7)),ui(t,a,s),ui(t,o,s),ui(t,[23,89,40,69,236,69,219,89],W0),t.restore()}function X0(t,e,n,i,s,r,a=.24){if(!e?.width||!e.height)return;let o=Math.max(s/e.width,r/e.height),l=s/o,c=r/o;t.drawImage(e,(e.width-l)*.5,(e.height-c)*a,l,c,n,i,s,r)}function k4(t,e,n,i,s,r){let a=Math.min(s/e.width,r/e.height),o=e.width*a,l=e.height*a;t.drawImage(e,n+(s-o)/2,i+(r-l)/2,o,l)}function py(t,e,n,i,s,r,a,o,l="left"){if(n==null||Number.isInteger(n)){Dn(t,e,i,s,r,a,{mono:!0,width:o,align:l});return}let c=String(Math.ceil(n)).length;fl(t,r,800,j0);let f=Math.min(t.measureText("0").width,o/c),h=l==="right"?i-c*f:i;t.save(),t.beginPath(),t.rect(h,s-r*.82,c*f,r),t.clip(),t.fillStyle=a,t.textAlign="center",t.textBaseline="alphabetic";for(let u=0;u<c;u++){let{current:d,next:p,offset:m}=sd(n,10**(c-u-1)),v=h+(u+.5)*f,g=s-m*r;t.fillText(d,v,g,f),m&&t.fillText(p,v,g+r,f)}t.restore()}function ud(t,e,n,i,s,r=!1,a){let o=String(a==null?n??0:Math.ceil(a));fl(t,48,800,j0);let l=Math.min(132,t.measureText(o).width),c=49,f=11,h=i-(c+f+l)/2;hs(t,h,s-28,c,29,Z0,5),Dn(t,e,h+c/2,s-7,16,ns,{mono:!0,align:"center"}),py(t,n??0,a,h+c+f,s+2,48,r?Q0(t,h,s):ns,l)}function ry(t,e,n,i){i===0?(En(t,"#5c636d",0,797,je,99),En(t,"#0b0b0c",0,800,je,85),En(t,"#929ba7",319,812,2,56),En(t,"#171a1f",309,823,22,33)):En(t,"#080c12",302,823,36,32),Xc(t,303,831,34,15,878,"#747b87"),n||(ud(t,"ATK",e.atk,161,853),ud(t,"HP",e.hp,479,853)),i===0&&En(t,hi,0,885,je,11)}function Q0(t,e,n){let i=t.createLinearGradient(e,n-28,e+92,n+6);for(let[s,r]of[[0,"#88f5ff"],[.24,"#ffffff"],[.48,"#ffe88f"],[.72,"#ebb0ff"],[.88,"#ff93cf"],[1,"#ffe6be"]])i.addColorStop(s,r);return i}function pd(t,e,n,i=!1){let s=Math.min(5,Math.max(0,Number(e.breaks)||0)),r=n<2?617:je-(n===4?45:31),a=n<2?85:86,o=n<2?31:16,l=n<2?8:5.8,c=n<2?7:5.8;t.save();for(let f=0;f<5;f++){let h=r-(4-f)*o;t.beginPath(),t.moveTo(h,a-c),t.lineTo(h+l,a),t.lineTo(h,a+c),t.lineTo(h-l,a),t.closePath(),f<s?(t.fillStyle=i?Q0(t,h-28,a):n>=3?"#ffe1a8":"#e2edf9",s===5&&(t.shadowColor=i?"#daa6ff":n>=3?"#ffe1a8":"#b8d4ef",t.shadowBlur=Math.max(2,3*Math.abs(t.getTransform().a))),t.fill(),t.strokeStyle=i?"#fcf5ff":"#ffffffaa",t.lineWidth=.8):(t.strokeStyle="#abbacd99",t.lineWidth=1.45),t.stroke()}t.restore()}function my(t,e,n,i){let s=n<2,r=n===4?45:32,a=s?123:r,o=s?666:798,l=s?53:44,c=s?479:je-r*2-180;fl(t,l,900);let f=t.measureText(e).width,u=s&&(f>580||i&&e.includes(`
`))?cy(t,e,c,65,40,850):null,d=u?Math.max(...u.lines.map(p=>t.measureText(p).width)):f;return{x:a,y:o,size:l,width:c,wrapped:u,inkWidth:Math.min(d,c)}}function md(t,e,n,i,s=ns,r=my(t,e,n,i)){let{x:a,y:o,size:l,width:c,wrapped:f}=r;return f?fy(t,f,a,613,c,s):Dn(t,e,a,o,l,s,{weight:900,width:c}),r}function eg(t,e,n,i,s){if(n===0||!e.isFoil||s<.96)return;let r=Pu(i,us(e.id));if(r<0)return;let a=dd(e).name,o=my(t,a,n,!0);if(!o.inkWidth)return;let l=o.x+(1.84*r-.42)*o.inkWidth,c=o.inkWidth*.34,f=n<2?641:771.5,h=t.createLinearGradient(l-c,f-c*.24,l+c,f+c*.24);for(let[u,d]of[[0,"#66efff00"],[.22,"#66efff"],[.38,"#fff5c4"],[.52,"#c280ff"],[.76,"#ff87c7"],[1,"#ff87c700"]])h.addColorStop(u,d);md(t,a,n,!0,h,o)}function $0(t,e,n){return(i,s,r,a,o=1)=>{i.drawImage(t,0,0,je,Mt),eg(i,e,n,a,o)}}function Y0(t,e,n,i,s=!1,r){py(t,e??0,r,n,i+2,29,s?Q0(t,n-76,i):ns,100,"right")}function F4(t,e,n,i,s,r){let[a,o]=s,l=i>=.48;if(i>=.96&&e.breaks>=5&&pd(t,e,n,!0),n<2)ud(t,"ATK",a,161,853,l,r?.atk),ud(t,"HP",o,479,853,l,r?.hp);else{let c=je-(n===4?45:32);Y0(t,a,c,803,l,r?.atk),Y0(t,o,c,840,l,r?.hp)}}function gd(t,e,n,i,s){let r=s?.level??e.breaks,a=s?[s.atk,s.hp]:[ka(e,"atk",i),ka(e,"hp",i)],o={...e,breaks:r};F4(t,o,n,e.isFoil?i:0,a,s?.statRoll),e.revealInk&&!(e.isFoil&&i>=.96&&r===5)&&pd(t,o,n)}function gy(t,e,n,i,s,r=null,a=0,o=0){if(!(i<=0)){if(t.save(),yi(t,je,Mt,i),n===1){px(t,r,e.artStatus==="pending",a,o,s);let l=t.createLinearGradient(0,0,je,Mt*.76);l.addColorStop(0,"#5ef4ff44"),l.addColorStop(.32+.19*Math.sin(s*.63),"#ff78d248"),l.addColorStop(.68,"#ffe77044"),l.addColorStop(1,"#9d74ff38"),t.strokeStyle=l,t.lineWidth=3,t.strokeRect(1.5,1.5,je-3,Mt-3)}if(n===2){let l=Os(us(e.id)%541+62),c=["#5cf4ff","#ff75cf","#ffe870","#b68aff"];for(let f=0;f<18;f++){let h=je*(.048+.135*l()),u=f%2===0?h:je-h,d=118+580*l(),p=1.6+1.5*l();t.globalAlpha=.34+.42*(.5+.5*Math.sin(f*3.4+s*.95)),cs(t,u,d,p,c[f%c.length])}}else if(n===3){let l=Os(us(e.id)%541+62),c=["#5ff5ff","#ff73ce","#ffe86e","#b88aff"];for(let f=0;f<22;f++){let h=je*(.04+.92*l()),u=l(),d=1.6+2.6*l(),p=114+(u+s*.016)%1*570;h>182&&h<452&&p<435||(t.globalAlpha=.36+.56*(.5+.5*Math.sin(f*3.4+s)),cs(t,h,p,d,c[f%c.length]))}}t.restore(),jo(t,je,Mt,i)}}function vy(t,e,n,i){let s=Math.min(1.6,n/je),{height:r,hudHeight:a,strips:o,nameStrip:l}=Fs(e),c=Wn(Math.round(je*s),Math.round(r*s)),f=c.getContext("2d"),h=[0,1],u=Math.round(a*c.height/r);if(t.isFoil){f.save(),f.scale(c.width/je,c.height/r),f.translate(0,-l.offset);let{x:m,inkWidth:v}=md(f,dd(t).name,e,!0);h=[m,v],f.restore()}let d;function p(m,v){let g=v?[v.atk,v.hp]:[ka(t,"atk",m),ka(t,"hp",m)],_=v?.level??t.breaks,y=v?.statRoll,x=[_,...g,y&&Math.round(y.atk*16),y&&Math.round(y.hp*16),m>=.48,m>=.96].join(":");if(d===x)return!1;d=x,f.resetTransform(),f.clearRect(0,0,c.width,u);for(let{start:A,end:w,offset:b}of o)f.save(),f.setTransform(c.width/je,0,0,c.height/r,0,0),f.beginPath(),f.rect(0,A-b,je,w-A),f.clip(),f.translate(0,-b),gd(f,t,e,m,v),f.restore();return!0}return p(i),{canvas:c,paint:p,nameSpan:h}}function U4(t,e,n){n===0&&(t.strokeStyle="#fafafa",t.lineWidth=9,t.strokeRect(4.5,4.5,je-9,Mt-9),ox(t)),e.revealInk||pd(t,e,n)}function B4(t,e,n,i,s,r){let a=bn(e),o=us(e.id||e.name),l=R4[a],c=Number(e.seriesId)||1,f=s||e.revealInk,h=!!(n&&!n.transparent);if(lx(t,e,a,r),n?Bc(t,n,a):a===0&&dy(t,172,234,1.1,"#667079"),a===1&&h&&hx(t),e.artStatus==="pending"){t.save(),a===1&&Zr(t),En(t,e.previewUrl?"#08323d40":"#071b28bb",0,0,je,608);for(let v=110;v<572;v+=11)En(t,"rgba(19,236,246,.15)",0,v,je,1);let p=Math.round(Math.max(0,Math.min(1,Number(e.artProgress)||0))*100),m=442-p*2.8;En(t,"#11e8ff65",0,m-10,je,10),En(t,"#b5ffff",0,m,je,2),hs(t,30,454,250,59,hi),Xc(t,56,466,96,22,o,W0),Dn(t,p+"%",253,489,27,I4,{mono:!0,align:"right"}),Dn(t,"\u663E\u5F71\u4E2D",59,506,12,ns),t.restore()}a===1?(cx(t),_0(t,a),ry(t,e,f,a),fx(t,h)):ui(t,[0,0,311,0,286,66,0,66],ns),Xc(t,a===1?25:20,a===1?25:14,75,33,o,hi),Dn(t,"SERIES "+String(c).padStart(2,"0"),a===1?111:106,a===1?33:27,13,Z0,{mono:!0}),Dn(t,e.number||"\u2014",a===1?110:105,a===1?58:52,24,hi,{mono:!0,width:154}),a===0&&(ui(t,[493,0,640,0,640,99,461,99],hi),hs(t,493,11,132,62,"#e7e7e7",17),Dn(t,"N",558,59,46,hi,{align:"center",weight:900}),_0(t,a),ui(t,[0,592,166,592,209,563,537,563,564,539,640,539,640,545,568,545,540,569,212,569,169,598,0,598],l));let{prefix:u,name:d}=dd(e);if(hs(t,24,607,88,65,"#2a303a",11),i?k4(t,i,27,594,82,82):Dn(t,Gi[e.classId]||"\u7279\u6B8A",69,646,25,ns,{align:"center"}),u){fl(t,17,800);let p=Math.min(190,Math.max(69,t.measureText(u).width+22));hs(t,126,587,p,25,l,6),Dn(t,u,137,605,16,hi,{width:p-21})}md(t,d,a,e.isFoil),En(t,"#424a56",31,683,577,2),a===1?ui(t,[31,683,75,683,72,687,31,687],l):En(t,W0,31,683,43,3),Dn(t,"SKILL",33,716,15,H0,{mono:!0}),Dn(t,e.skillName||"\u2014",106,719,29,ns,{width:489,weight:850}),hy(t,e.skillEffect,32,735,576,55,22,"#e0e5ec"),a===1?Uc(t,q0(t,0,Mt,je,-Mt)):ry(t,e,f,a),U4(t,e,a)}function N4(t,{id:e,accent:n,name:i},s){D4(t,93+e,n),En(t,q0(t,-94,-70,940,990),0,0,je,Mt),ui(t,[0,47,543,47,380,739,0,837],hi),s?X0(t,s,9,89,622,720,0):dy(t,94,281,1.68,q0(t,0,0,311,182)),ui(t,[0,681,179,681,211,652,640,652,640,864,0,864],hi),hs(t,24,687,132,25,n,7),Dn(t,"SERIES "+String(e).padStart(2,"0"),39,706,18,hi,{mono:!0}),Dn(t,i,26,771,59,ns,{width:529,weight:900}),Dn(t,"01 CARD",33,810,21,H0,{mono:!0}),Xc(t,425,786,179,28,e*79,H0),En(t,ll,0,0,je,91),t.strokeStyle="#391498",t.lineWidth=5,t.strokeRect(2.5,2.5,je-5,86),En(t,hi,0,86,je,5),L4(t,14,18,83,36,hi,15),Dn(t,"\u6495\u5F00",117,53,30,hi),Dn(t,"TEAR   >>>",602,52,24,hi,{mono:!0,align:"right"});for(let r=0;r<Wc;r++)En(t,hi,(r+.5)*je/Wc-4.5,72,9,4);En(t,"#acb4bf",0,827,je,69);for(let r=2;r<je;r+=7)En(t,r%2?"#7d8794":"#d4dce5",r,832,2,61)}var K0=class{constructor(e){this.images=new Map,this.displayImages=new Map,this.loadImage=e,this.pending=new Set,this.failed=new Set}get(e){if(!e)return Promise.resolve(null);let n=e.endsWith("&display=hd"),i=n?this.displayImages:this.images;if(i.has(e))return i.get(e);let s;if(this.loadImage)s=Promise.resolve().then(()=>this.loadImage(e)).catch(()=>null);else{let r=new Image;r.crossOrigin="anonymous",r.decoding="async",s=new Promise(a=>{let o=()=>{i.get(e)===s&&i.delete(e),a(null)};r.onload=()=>r.decode().then(()=>a(r),o),r.onerror=o}),r.src=e}return i.set(e,s),this.pending.add(s),s.then(r=>{this.pending.delete(s),r?this.failed.delete(e):this.failed.add(e)}),i.size>(n?8:48)&&i.delete(i.keys().next().value),s}async ready(){for(;this.pending.size;)await Promise.all([...this.pending]);if(this.failed.size)throw new Error("\u5361\u9762\u7D20\u6750\u672A\u80FD\u5B8C\u6574\u52A0\u8F7D\uFF0C\u8BF7\u68C0\u67E5\u8FDE\u63A5\u540E\u91CD\u8BD5\u3002")}dispose(){this.images.clear(),this.displayImages.clear(),this.failed.clear()}};function O4(t,e){let n=1.2432432432432432;t.save(),t.translate(e-45*n,27),t.scale(n,n),t.transform(1,0,-Math.tan(Math.PI/18),1,0,0);let i=t.createLinearGradient(-3.1,6.6,48.1,30.4);i.addColorStop(0,"#8cf2e7"),i.addColorStop(.5,"#e7b7ff"),i.addColorStop(1,"#f0ff79"),En(t,i,0,0,45,37);let s=new Path2D("M11.1 11.5H13.6V21.2Q13.6 24.1 16.1 24.1Q18.6 24.1 18.6 21.2V11.5H21.1V21.4Q21.1 26.7 16.1 26.7Q11.1 26.7 11.1 21.4Z M24.1 11.5H29.5Q34.6 11.5 34.6 16.1Q34.6 19 31.7 20.2L34.8 26.4H32.0L29 20.8H26.6V26.4H24.1Z M26.6 13.8V18.3H29.4Q32 18.3 32 16.1Q32 13.8 29.4 13.8Z");for(let[r,a]of[[-.68,"#397bd2"],[.68,"#c96643"],[0,"#161a1e"]])t.save(),t.translate(r,0),t.fillStyle=a,t.fill(s,"evenodd"),t.restore();t.restore()}var cl;function z4(){if(cl)return cl;cl=Wn(je,Math.ceil(Mt*.22));let t=cl.getContext("2d"),e=cl.height,n=t.createLinearGradient(0,0,0,e);for(let[s,r]of[[0,0],[.32,.48],[.86,.88],[.91,.84],[.99,0]])n.addColorStop(s,`rgba(10,12,15,${r})`);t.fillStyle=n,t.fillRect(0,0,je,e);let i=t.createLinearGradient(0,0,je,0);for(let[s,r]of[[.018,0],[.061,1],[.939,1],[.982,0]])i.addColorStop(s,`rgba(0,0,0,${r})`);return t.globalCompositeOperation="destination-in",t.fillStyle=i,t.fillRect(0,0,je,e),cl}function V4(t,e){let n=e-84,i=t.createLinearGradient(n,23,n+69,78);for(let[s,r]of[[0,"#e8f3fa"],[.37,"#a4b9c9"],[.56,"#879bab"],[.81,"#c1d9e6"],[1,"#b1f1ed"]])i.addColorStop(s,r);hs(t,n,27,88,46,i,13),t.strokeStyle="#bdf9f2",t.lineWidth=1.5,t.stroke(),t.save(),t.clip(),t.strokeStyle="#e8f3fa48",t.lineWidth=.8,t.beginPath();for(let s=25;s<75;s+=2.6)t.moveTo(n,s),t.lineTo(n+88,s-3);t.stroke(),En(t,za,n,71,88,1.6),t.restore(),Dn(t,"SR",e-38,61,30,"#edf9ff",{align:"center",weight:900,mono:!0}),Dn(t,"SR",e-38,60,30,"#121b22",{align:"center",weight:900,mono:!0})}function G4(t,e,n){let i=t.createLinearGradient(0,726,0,876);i.addColorStop(0,"#313d4d8a"),i.addColorStop(1,"#171f2bb9"),ui(t,[34,726,616,726,616,866,606,876,24,876,24,736],i),t.lineWidth=1,t.strokeStyle="#9fb2c43e",t.stroke(),En(t,"#a3b8c7a6",e+4,727,n-e-7,1),En(t,za,e+4,726,50,2);for(let s=n-3;s>n-33;s-=6)En(t,"#c0d7e799",s,729,1,4);for(let s of[803,840])hs(t,n-152,s-15,42,20,"#17202ad9",4),t.strokeStyle="#89a1b25e",t.lineWidth=1,t.stroke()}function xy(t,e,n,i){hs(t,i-5,29,154,37,n===2?"#17202ad9":"#0a0c10b8",8),n===2&&(t.lineWidth=1.15,t.strokeStyle="#9fb2c4b8",t.stroke(),t.strokeStyle=za,t.beginPath(),t.moveTo(i-3,53),t.lineTo(i+3,29),t.lineTo(i+39,29),t.stroke()),Xc(t,i+8,41,36,12,us(e.id||e.name),"#e9edf2"),Dn(t,e.number||"\u2014",i+53,55,17,ns,{mono:!0,width:85})}function H4(t,e){let{x:n,y:i,width:s,height:r}=Wa,a=Wn(Math.ceil(e*s/je),Math.ceil(e*r/je)),o=a.getContext("2d");return o.scale(a.width/s,a.height/r),o.translate(-n,-i),xy(o,t,4,45),a}function ay(t,e,n){let i=n===4?45:32,s=je-i,r="#e5ff00";if(n===4)t.drawImage(z4(),0,Mt*.78,je,Mt*.22);else{let l=t.createLinearGradient(0,Mt*.78,0,Mt);l.addColorStop(0,"rgba(10,12,15,0)"),l.addColorStop(.32,n===2?"#151d2852":"rgba(10,12,15,.48)"),l.addColorStop(1,n===2?"#101823bf":"rgba(10,12,15,.88)"),En(t,l,0,Mt*.78,je,Mt*.22),xy(t,e,n,i)}n===4?O4(t,s+4):n===3?Dn(t,"SSR",s-38,60,30,"#23152b",{align:"center",weight:900,mono:!0}):V4(t,s),e.revealInk||pd(t,e,n),n===2?G4(t,i,s):n===3&&hs(t,i-11,724,s-i+22,140,"#bcd7d916",12),t.save(),t.shadowColor="#040509",t.shadowBlur=5;let{prefix:a,name:o}=dd(e);Dn(t,[a,Gi[e.classId]].filter(Boolean).join("  /  "),i,751,16,r,{width:295}),md(t,o,n,e.isFoil),Dn(t,e.skillName||"",i,831,23,ns,{width:s-i-176}),hy(t,e.skillEffect||"",i,843,s-i-174,31,16,"#ebeff4",600);for(let[l,[c,f]]of[["ATK",e.atk],["HP",e.hp]].entries()){let h=803+l*37;Dn(t,c,s-145,h,15,r,{mono:!0}),!e.isFoil&&!e.revealInk&&Y0(t,f,s,h)}e.artStatus==="pending"&&Dn(t,"\u663E\u5F71 "+Math.round(100*(e.artProgress||0))+"%",i,93,17,ns,{mono:!0}),t.restore()}function W4(t,e){En(t,"#0e141c",0,0,je,Mt);let n=t.createRadialGradient(402,302,9,402,302,640);n.addColorStop(0,e+"a3"),n.addColorStop(1,e+"03"),En(t,n,0,0,je,Mt),t.lineWidth=1,t.strokeStyle="#dff4fc2e",t.beginPath();for(let i=-680;i<=je;i+=49)t.moveTo(i,0),t.lineTo(i+670,Mt);for(let i=55;i<Mt;i+=55)t.moveTo(0,i),t.lineTo(je,i);t.stroke(),ui(t,[0,107,130,0,308,0,0,374],e+"42"),ui(t,[0,513,483,0,506,0,0,560],"#caf9fa26"),uy(t,6,248,145,410,"#e5f6ff51",11)}function hd(t){let e=t.getContext("2d");return e.imageSmoothingQuality="high",e.setTransform(t.width/je,0,0,t.height/Mt,0,0),e}function q4(t,e,n,i,s,r,{deferRegistration:a=!1}={}){let o=bn(e),l=Math.max(1,Number(e.seriesId)||1),c=(ee=n)=>Wn(ee,Math.ceil(ee*Mt/je)),f=i==="layers",h=i==="inspect-front",u=i==="flat-reveal-front",d=i==="flat-front"||u,p=e.seriesArt||"./assets/series-"+((l-1)%4+1)+".webp",m=e.artUrl||"",v=!e.artLayout&&(e.artStatus==="ready"||m.includes("/game-media/")),g=e.artLayout==="scene"||v||o===3&&e.previewUrl&&e.artLayout!=="layered",_=o===2||!g,y=m===p?"":m,x=_?e.sceneSubjectUrl||e.cutoutUrl||(!e.artLayout||o===2?y:""):"",A=o===2?"":!e.compactArtwork&&e.previewUrl||(e.artLayout||g?m:p),w=o===2?"#657785":e.seriesAccent||P4[(l-1)%4],b=Math.min(n,2048),T=o===4?Math.min(Math.max(2048,n),Math.ceil(b*(1+2*.216)/(1+2*.06))):b,M=r?{...r.images,featureCenter:r.meta.featureCenter}:!d&&(f||h||o>=3)?{hud:c(),subject:x?c(T):Wn(1,1),subjectFoil:o===4?x?c(Math.min(640,b)):Wn(1,1):null,ssrGuide:o===3?Lx():null,scene:o>2||h?c(b):null,accentColor:w}:null,S=r||f?M.hud:c(),R=o===4?H4(e,n):null;M&&R&&(M.numberPlate=R),M&&!r&&ay(hd(M.hud),e,o);let k=!0,F=null,D=null,U=null,O=null,j=null,q=null,fe={x:.5,y:.25},Me=us(e.id);function De(ee){o===4&&D&&!D.transparent?X0(ee,D.image,0,0,je,Mt,.12):o===2?Px(ee,je,Mt,w,Me):F?X0(ee,F,0,0,je,Mt,.12):W4(ee,w),o===3&&D&&!D.transparent&&g0(ee,D,35,30,je-70,Mt*1.02)}function pe(ee){if(!D||o===3&&!D.transparent)return;if(o===4){if(D.transparent){let ie=.06,oe=Mt*.03;J2(ee,D,-je*ie,oe,je*(1+2*ie),Mt*(1+ie)-oe)}return}let Ee=D.transparent?0:35;g0(ee,D,Ee,30,je-2*Ee,Mt*1.02,o===2?Ax:void 0)}function Ie(ee,Ee=0,ie=0,oe=0,C=1,X){if(o===4){let J=(1-Va)/(2*Er);Ee=Math.max(-J,Math.min(J,Ee)),ie=Math.max(-J,Math.min(J,ie))}if(ee.save(),ee.beginPath(),ee.rect(0,0,je,Mt),ee.clip(),M?.scene)if(o===4){let J=1/Va;ee.drawImage(M.scene,je*((1-J)/2-Ee*Er*J),Mt*((1-J)/2-ie*Er*J),je*J,Mt*J)}else if(o===3&&D?.transparent){let J=Math.min(.04,Math.max(-.04,Ee*.04)),te=Math.min(.04,Math.max(-.04,ie*.04));ee.drawImage(M.scene,je*J,Mt*te,je,Mt)}else{let J=o===2?7:0;ee.drawImage(M.scene,-J*(1+Ee),-J*(1+ie),je+2*J,Mt+2*J)}else De(ee);if(o===2)L0(ee,je,Mt,w,Me,Ee,ie),e.isFoil&&C>0&&(ee.save(),yi(ee,je,Mt,C),L0(ee,je,Mt,w,Me,Ee,ie,!0),ee.restore()),Ix(ee,je,Mt,Ee,ie,oe,e.isFoil,C);else if(o===4){let J=e.isFoil?C:0;d||jx(ee,Ee,ie,oe,D?.transparent,M.featureCenter),ty(ee,Ee,ie,oe,J>0);let{x:te,y:he,width:Fe,height:le}=Wa;ee.drawImage(R,te,he,Fe,le)}else{let J=!!(e.isFoil&&C>0);d||Ox(ee,oe,Ee,ie,fe,J),Bx(ee,Ee,ie,oe,J)}if(ee.save(),o===2&&D?.transparent){let J=ee.getTransform().a;ee.shadowColor="#080e19a6",ee.shadowOffsetX=-(6+5*Ee)*J,ee.shadowOffsetY=-(4-5*ie)*J,ee.shadowBlur=11*J}D&&(d?pe(ee):o===4?(ee.translate(je*(Gc*Ee-.216),Mt*(Gc*ie-.216)),ee.scale(1+2*.216,1+2*.216),ee.save(),ee.shadowColor="rgba(41,43,66,.24)",ee.shadowBlur=M.subject.width*.009,ee.shadowOffsetX=(.007-Ee*.024)*ee.canvas.width,ee.shadowOffsetY=(.009-ie*.024)*ee.canvas.height,ee.drawImage(M.subject,0,0,je,Mt),ee.restore(),U&&Qx(ee,U,Ee,ie,oe,!!(e.isFoil&&C>0))):o===3&&D.transparent?(ee.shadowColor="#ddbb7f",ee.shadowBlur=2,ee.drawImage(M.subject,-je*Ee*.02,-Mt*ie*.02,je,Mt)):M?ee.drawImage(M.subject,0,0,je,Mt):pe(ee)),ee.restore(),o===3&&Nx(ee,oe,Ee),M?ee.drawImage(M.hud,0,0,je,Mt):ay(ee,e,o),!u&&e.isFoil&&gy(ee,e,o,C,oe),!u&&(e.isFoil||e.revealInk)&&gd(ee,e,o,C,X),eg(ee,e,o,oe,C),o===3&&!d&&D2(ee,Ee,ie,oe,e.isFoil?C:0),ee.restore()}function ae(){if(M){if(M.accentColor=w,M.hasSubject=!!D?.transparent,M.scene&&De(hd(M.scene)),D){let ee=hd(M.subject);if(ee.clearRect(0,0,je,Mt),ee.save(),o===4){let Ee=1/(1+2*.216);ee.scale(Ee,Ee),ee.translate(je*.216,Mt*.216)}pe(ee),o===4&&D.transparent&&O!==D&&(U=Jx(M.subject,M.subjectFoil,!f),M.featureCenter=U.face,O=D),ee.restore()}if(o===4&&!M.hasSubject&&(!x||D)&&(D||F)&&j!==(D||F)&&(M.featureCenter=U0(M.scene),j=D||F),o===3&&!a){let ee=D||F,Ee=D?.transparent?null:F;ee&&(ee!==j||Ee!==q)&&(fe=Dx(M.ssrGuide,D?.transparent?M.subject:M.scene,!!D?.transparent),j=ee,q=Ee)}}f||Ie(hd(S))}if(r){if(D=r.meta.hasFigure?{transparent:r.meta.transparent}:null,fe=r.meta.faceCenter,M.mask){let ee=Wn(M.mask.width,M.mask.height);U={...M,face:M.featureCenter,reflection:ee,ctx:ee.getContext("2d")}}return{canvas:S,drawPaper:Ie,dispose(){}}}let ye=[];ae(),x&&ye.push(na(t,e,x).then(async ee=>{if(!k)return;let Ee=kc(ee,x===e.fallbackPortrait);if(!Ee&&o===2&&y&&y!==x&&(Ee=kc(await na(t,e,y),y===e.fallbackPortrait)),o>=3&&!Ee?.transparent&&e.cutoutUrl&&e.cutoutUrl!==x){let ie=kc(await na(t,e,e.cutoutUrl),e.cutoutUrl===e.fallbackPortrait);ie?.transparent&&(Ee=ie)}if(!(!k||!Ee))return D=Ee,w=(o===2?D.discAccent:D.accent)||w,ae(),s(),!!ee})),o>2&&ye.push(na(t,e,A||p).then(async ee=>{let Ee=!!ee;if(!ee&&k&&e.previewUrl&&m&&(ee=await na(t,e,m)),!ee&&k&&A!==p&&(ee=await na(t,e,p)),!(!k||!ee))return F=ee,ae(),s(),Ee}));let Ye=u?yy(S,e,o):!d&&(h||o>=3&&!f)?Ie:i==="front"&&e.isFoil?$0(S,e,o):null,Ae=a&&o===3?Promise.all(ye).then(async ee=>(k&&(D||F)&&(fe=await kx(M.ssrGuide,D?.transparent?M.subject:M.scene,!!D?.transparent,()=>k),k&&s()),ee)):null,Ne=()=>Ae??Promise.all(ye);async function Be(){if(!(await Ne()).every(Boolean)||!k)return null;if(d||o<3)return{images:{face:S}};let ee={scene:M.scene,hud:M.hud};return D&&(ee.subject=M.subject),U&&Object.assign(ee,{mask:U.mask,silhouette:U.silhouette,starMask:U.starMask}),{images:ee,meta:{hasFigure:!!D,transparent:!!D?.transparent,faceCenter:fe,featureCenter:M.featureCenter}}}return{canvas:S,layers:M,drawPaper:Ye,ready:Ne,snapshot:Be,dispose(){k=!1}}}function yy(t,e,n){return(i,s,r,a,o=1,l)=>{i.drawImage(t,0,0,je,Mt),e.isFoil&&o>0&&o<1&&jo(i,je,Mt,o),gd(i,e,n,o,l)}}function vd({loadImage:t}={}){let e=new K0(t),n,i=new Map,s=new Map;return{anisotropy:1,ready:()=>e.ready(),detailWidth:1024,tableWidth:512,backMask(r){return i.has(r)||i.set(r,Mx(r)),i.get(r)},sheet(r,a={},o=1024,l=()=>{},c,f){let h=["front","flat-front","flat-reveal-front","layers","inspect-front","webgl-front"].includes(r),u=Math.max(128,Math.round(o));if(c?.images.face){let Ie=c.images.face,ae=Wn(Ie.width,Ie.height);return ae.getContext("2d").drawImage(Ie,0,0),{canvas:ae,drawPaper:$0(ae,a,bn(a)),dispose(){}}}if(h&&!a.mystery&&bn(a)>=2)return q4(e,a,u,r,l,c,f);let d=bn(a),p=!!(h&&!a.mystery&&a.isFoil),m=r==="inspect-front",v=r==="flat-reveal-front",g=d===0&&p&&r!=="flat-front"&&!v,_=r==="webgl-front"&&(d===1||g)&&!a.mystery,y=p&&(m||r==="webgl-front"||v);if(h&&(r=a.mystery?"hidden":"front"),r==="back"||r==="hidden"){let Ie=r==="hidden"||a.mystery?0:bn(a),ae=s.get(Ie);if(!ae||ae.width<u){ae=Wn(u,Math.ceil(u*Mt/je));let ye=ae.getContext("2d",{alpha:!1});ye.scale(ae.width/je,ae.height/Mt),yx(ye,Ie),s.set(Ie,ae)}return{canvas:ae,dispose(){}}}let x=Wn(u,Math.ceil(u*Mt/je)),A=x.getContext("2d",{alpha:!1});a.compactArtwork==="display"&&(A.imageSmoothingQuality="high");let w=Math.min(u,1024),b=()=>Wn(w,Math.round(w*Mt/je)),T=_||g?b():null,M=null,S=null,R=!0,k=null,F=null,D=null,U=Math.max(1,Number(a.seriesId)||1),O=r==="pack"?a.packSeries||b1(U):null;function j(Ie,ae,ye,Ye,Ae=0,Ne=0){if(g&&ye>0){let Be=Math.round((Ae*.93-Ne*.46)*640);if(S!==Be){M??=b();let ee=M.getContext("2d");ee.setTransform(M.width/je,0,0,M.height/Mt,0,0),ee.clearRect(0,0,je,Mt),Wu(ee,Ae,Ne),ee.globalCompositeOperation="destination-in",ee.drawImage(T,0,0,je,Mt),ee.globalCompositeOperation="source-over",S=Be}Ie.save(),yi(Ie,je,Mt,ye),Ie.drawImage(M,0,0,je,Mt),Ie.restore()}p&&gy(Ie,a,d,ye,ae,F,Ae,Ne),gd(Ie,a,d,ye,Ye)}let q=()=>{R&&(A.setTransform(x.width/je,0,0,x.height/Mt,0,0),O?N4(A,O,k):(d===0&&(n??=zu(A)),B4(A,a,F,D,p,n),T&&(g?ux(T,F,a.artStatus==="pending"):b0(T,F,a.artStatus==="pending",m),S=null),p&&!y&&j(A,0,1)))};q();let fe=[];if(r==="pack"||r==="front"){let Ie="./assets/series-"+U+".webp",ae=a.artUrl!==Ie?a.artUrl:"",ye=O?O.coverUrl:a.cutoutUrl||ae,Ye=()=>{R&&(q(),l())};fe.push(na(e,a,ye).then(async Ae=>{let Ne=!ye||!!Ae,Be=!Ae&&R&&r==="front"&&ae?ae:ye;return Be!==ye&&(Ae=await na(e,a,Be)),R&&Ae&&(r==="pack"?k=Ae:F=kc(Ae,Be===a.fallbackPortrait),Ye()),Ne})),r==="front"&&Gi[a.classId]&&fe.push(e.get("./assets/street/"+a.classId+".png").then(Ae=>(R&&Ae&&(D=Ae,Ye()),!!Ae)))}let Me=v?yy(x,a,d):m&&(d===1||p||a.revealInk)?(Ie,ae,ye,Ye,Ae=1,Ne)=>{if(Ie.drawImage(x,0,0,je,Mt),d===1){T||(T=b(),M=b(),b0(T,F,a.artStatus==="pending",!0));let Be=Math.round(-ae*474+ye*245);Be!==S&&(dx(T,M,Be,!!(F&&!F.transparent)),S=Be),Ie.drawImage(M,0,0,je,Mt)}(p||a.revealInk)&&j(Ie,Ye,Ae,Ne,ae,ye),eg(Ie,a,d,Ye,Ae)}:p&&!y?$0(x,a,d):null,De=()=>Promise.all(fe);async function pe(){return(await De()).every(Boolean)&&R?{images:{face:x}}:null}return{canvas:x,spotPlate:_?T:null,drawPaper:Me,ready:De,snapshot:pe,dispose(){R=!1,T=M=null}}},dispose(){s.clear(),i.clear(),e.dispose(),n=null}}}var X4=12963029,qn=(t=0,e=0,n=0)=>new G(t,e,n),kt=Wo.clamp,Qt=Wo.lerp,Zt=t=>t*t*(3-2*t),Wi=Math.PI*2;function My(t,e,n){let i=new ji,s=-t/2,r=-e/2;return i.moveTo(s+n,r),i.lineTo(s+t-n,r),i.quadraticCurveTo(s+t,r,s+t,r+n),i.lineTo(s+t,r+e-n),i.quadraticCurveTo(s+t,r+e,s+t-n,r+e),i.lineTo(s+n,r+e),i.quadraticCurveTo(s,r+e,s,r+e-n),i.lineTo(s,r+n),i.quadraticCurveTo(s,r,s+n,r),i}function xd(t,e){t.traverse(n=>{for(let i of[].concat(n.material||[]))for(let s of[...Object.values(i),...Object.values(i.uniforms||{}).map(r=>r.value)])s?.userData?.sharedCardBack||s?.isTexture&&!s.isRenderTargetTexture&&s.anisotropy!==e&&(s.anisotropy=e,s.needsUpdate=!0)})}function _y(t=X4,e=.28){return new Ei({color:t,metalness:.78,roughness:e})}function dn(t,e,n,i=0,s=0,r=0){let a=new Ut(e,n);return a.position.set(i,s,r),t.add(a),a}function tg(t,e,n,i,s,r,a=0,o=0,l=0,c=.025,{curveSegments:f=7,bevelSegments:h=3}={}){let u=new Mr(My(e,n,s),{depth:i,bevelEnabled:c>0,bevelSegments:h,steps:1,bevelSize:c,bevelThickness:c,curveSegments:f});u.translate(0,0,-i*.5);let d=dn(t,u,r,a,o,l);return d.castShadow=!0,d.receiveShadow=!0,d}function ia(t,e,n,i=1){let s=[];for(let l of e)for(let c=1;c<l.length;c++)s.push(...l[c-1],...l[c]);let r=new Ot;r.setAttribute("position",new Tt(s,3));let a=new os({color:n,transparent:i<1,opacity:i,depthWrite:!1}),o=new _a(r,a);return t.add(o),o}function ng(t,e,n,i,s=0,r=0){return My(t,e,n).getPoints(10).map(a=>[a.x+s,a.y+r,i])}function ki(t){let e=new Set,n=new Set,i=new Set;t.traverse(s=>{if(s.geometry&&e.add(s.geometry),s.material)for(let r of[].concat(s.material))n.add(r);s.userData.cancelPrint?.(),s.userData.disposeTarget?.(),s.isInstancedMesh&&s.dispose()});for(let s of n)if(!s.userData.sharedCardBack){for(let r of Object.values(s))r?.isTexture&&i.add(r);for(let r of Object.values(s.uniforms||{}))r?.value?.isTexture&&i.add(r.value);s.dispose()}for(let s of e)s.dispose();for(let s of i)s.userData.sharedCardBack||s.dispose();t.clear()}function yd(t){let e=new yr;e.background=new dt(5923436);let n=[[-5,2,4,5,8,1,16777215,3.8],[4,2,3,1.4,7,1,14086143,3.7],[2,-4,4,7,.7,.7,13953018,1.7],[-2,6,-2,6,2,3,15069183,1.9],[0,0,-5,8,8,1,4607576,.8]];for(let[r,a,o,l,c,f,h,u]of n)dn(e,new as(l,c,f),new Vt({color:new dt(h).multiplyScalar(u)}),r,a,o);let i=new Yo(t),s=i.fromScene(e,.025,.1,35);return i.dispose(),ki(e),s}var $c=1.55,Yc=2.17;function by(t,e,n,i){let a=i?8:24,o=i?2:8,l=n-.012,c=[[t/2-n,e/2-n],[-t/2+n,e/2-n],[-t/2+n,-e/2+n],[t/2-n,-e/2+n]],f=[];c.forEach(([x,A],w)=>{for(let b=0;b<=a;b++){let T=(w+b/a)*Math.PI/2;f.push([x,A,Math.cos(T),Math.sin(T)])}});let h=[0,0,.02],u=[.5,.5],d=[];for(let[x,[A,w,b,T]]of f.entries()){let M=A+l*b,S=w+l*T;h.push(M,S,.02),u.push(.5+M/(t-2*.012),.5+S/(e-2*.012)),d.push(0,x+1,(x+1)%f.length+1)}let p=new Ot;p.setAttribute("position",new Tt(h,3)),p.setAttribute("uv",new Tt(u,2)),p.setIndex(d),p.computeVertexNormals();let m=[],v=[],g=[];function _(x,A){let w=A/o*Math.PI/2,b=A===o?0:Math.cos(w),T=Math.sin(w),M=l+.012*b,S=x*(.02-.012*(1-T)),R=m.length/3;for(let[k,[F,D,U,O]]of f.entries()){if(m.push(F+M*U,D+M*O,S),v.push(b*U,b*O,T*x),R===0)continue;let j=R-f.length+k,q=R-f.length+(k+1)%f.length;g.push(j,q,j+f.length,q,q+f.length,j+f.length)}}for(let x=o;x>=0;x--)_(-1,x);for(let x=0;x<=o;x++)_(1,x);let y=new Ot;return y.setAttribute("position",new Tt(m,3)),y.setAttribute("normal",new Tt(v,3)),y.setIndex(g),{face:p,rim:y}}var qa;function ig(t){let e=(t%2.6-.48)/1.02;return e>0&&e<1?Math.floor(e*20)+1:0}function sg(){if(qa)return qa;qa=document.createElement("canvas"),qa.width=2016,qa.height=64;let t=qa.getContext("2d"),e=new Path2D("M0 0h1v5H0zM4 0h1v5H4zM1 1h1v1H1zM2 2h1v1H2zM3 3h1v1H3zM6 0h5v1H7v1h3v1H7v1h4v1H6zM12 0h1v4h1V3h1V2h1v1h1v1h1V0h1v5h-3V4h-1v1h-3zM20 0h1.5v3.25H20zM20 4h1.5v1H20z"),n=new Path2D("M-44 -8 L-37 -9 L-39 -16 L-17 -13 L-12 -17 L14 -13 L34 -16 L32 -11 L44 -12 L40 1 L44 2 L36 12 L14 12 L9 16 L-14 13 L-36 16 L-35 10 L-44 11 L-40 1 Z");for(let i=0;i<21;i++){if(t.save(),t.translate((i+.5)*96,64/2),t.rotate(-17*Math.PI/180),t.translate(1,2),t.fillStyle="#7e50dd",t.fill(n),t.translate(-1,-2),t.fillStyle="#171125",t.fill(n),t.strokeStyle="#fff09a",t.lineWidth=1.4,t.stroke(n),t.translate(-33.325,-8),t.scale(3.1,3.2),t.fillStyle="#fff000",i){let s=-10+i*33/20,r=t.createLinearGradient(s,1,s+8,4);for(let[a,o]of[[0,"#fff000"],[.2,"#ff86e9"],[.38,"#b899ff"],[.52,"#fff"],[.65,"#85f6ff"],[.81,"#a7ff9d"],[1,"#fff000"]])r.addColorStop(a,o);t.fillStyle=r}t.fill(e),t.restore()}return qa}function rg(t,e,n,i){let s=e*.32,r=n/1.4*.32/ag;t.drawImage(sg(),ig(i)*96,0,96,64,e*(.11-.5)-s/2,n*(-.005-.5)-r/2,s,r)}var ag=96/64;var Sy=`
${Qo}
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
  float frameTime=uTime*${Yr};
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
`;var wy=`
${L2}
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
`;var Ty=`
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
  breathTime *= ${Yr};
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
  float extraHeight=uv.y*.20*uUrCharge;
  trimUV.y+=extraHeight;
  printUV.y+=extraHeight;
  platePosition.y+=extraHeight*2.146;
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
`,lg=`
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
`,Ay=`
varying vec2 printUV;
varying vec2 uTilt;
void main() {
  printUV = uv;
  vec3 eye = normalize(-modelViewMatrix[3].xyz);
  uTilt = vec2(dot(eye, normalize(modelViewMatrix[0].xyz)),
              dot(eye, normalize(modelViewMatrix[1].xyz)));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}
`,Ey=lg+Da+n0+`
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
`,Cy=lg+Da+n0+`
uniform sampler2D face;
uniform sampler2D spotPlate;
#if CARD_RANK == 0
${Hu}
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
`,Ry=lg+Da+S2+`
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
${Ex}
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
${wy}
#elif CARD_RANK == 4
${Sy}
#endif

#if CARD_RANK == 4
vec2 subjectUV() {
  // Every pass samples the same moving silhouette, including shadow and outer glints.
  vec2 shift=clamp(subjectProjection*${3.6.toFixed(1)}+uTilt*${Gc},-${.216},${.216});
  vec2 portraitPoint=trimUV-vec2(0.,.135*uUrCharge);
  return (portraitPoint+shift+${.216})/(1.+2.*${.216});
}
vec4 urLayer(vec2 p) {
#if UR_LAYER == 0
  // Limit travel, not the sampled UV: an edge-on view never repeats the outer texel row.
  const float crop=${Va}, bleed=(1.-crop)*.5;
  vec2 travel=clamp((p-trimUV)*crop-uTilt*${Er},-bleed,bleed);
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
`;function cg(t){return"vec3("+t.slice(1).match(/../g).map(n=>{let i=parseInt(n,16)/255;return(i<=.04045?i/12.92:((i+.055)/1.055)**2.4).toFixed(6)}).join(",")+")"}var Py=`
uniform sampler2D machiningMap;
#if BACK_LEVEL == 3
const vec3 champagneValley=${cg(mn.valley)};
const vec3 champagneFace=${cg(mn.face)};
const vec3 champagnePeak=${cg(mn.peak)};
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
  float run=(corner.x+corner.y-${Kr.start.toFixed(1)})/${Kr.span.toFixed(1)};
#if BACK_LEVEL == 2
  float flowPhase=run-uTime*${Kr.silverRate}-quadrant*${Kr.stagger};
#else
  float flowPhase=1.-run-uTime*${Kr.goldRate}-quadrant*${Kr.stagger};
#endif
  float head=studioStrip(flowPhase,.036), tail=studioStrip(flowPhase+.044,.062);
  metal+=rail*(flash*.82*head+face*.28*tail)*(.55+.45*float(BACK_DETAIL));
  return mix(original,metal,tool.a);
}
`;var Iy=`
${Qo}
float perimeterGlint(vec2 centered, float t) {
  float turns = atan(centered.y,centered.x+.000001)/6.2831853;
  return pow(abs(cos(6.2831853*(turns-t*.135))),19.);
}
`,Ly=`
vec3 titaniumFoilHue(float angle) {
  vec3 spectral=.5+.5*cos(6.2831853*(angle+vec3(.0,.33,.67)));
  return mix(vec3(.72,.80,.94),spectral,.68);
}
`,Y4=`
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
`,K4=`
uniform sampler2D baseMap, backMaskMap;
uniform float uFoilCue;
#if BACK_DETAIL == 1
varying float vInspectionStrip;
uniform float uInspectionLight;
#endif
uniform float uTime, uRarityLevel;
varying vec2 printUV, uTilt;
${Da}
#if BACK_LEVEL == 1
${Ly}
#endif
#if BACK_LEVEL == 0
${Hu}
#endif
const float TAU = 6.28318530718;
#if BACK_LEVEL == 4
${Iy}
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
${K2}
#endif
#if BACK_LEVEL == 2 || BACK_LEVEL == 3
${Py}
#endif
#if BACK_LEVEL == 4
${z2}
${V2}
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
`;function fg(t,e){let n=new Lo(t.data,t.width,t.height,Ni);return n.flipY=!0,n.minFilter=ls,n.magFilter=si,n.generateMipmaps=!0,n.anisotropy=e,n.needsUpdate=!0,n}function Dy(t,e,n,i,s,r){return new Bt({name:"CardBackHoloShader",defines:{BACK_LEVEL:n,BACK_DETAIL:Number(s)},uniforms:{baseMap:t,backMaskMap:{value:e},...r&&{machiningMap:{value:r}},uRarityLevel:{value:n},uTime:i,uIsFoil:{value:0},uFoilSweep:{value:1},uFoilCue:{value:0},uInspectionLight:{value:0}},vertexShader:Y4,fragmentShader:K4,toneMapped:!1})}function ky(t,e,n,i,s){t.onBeforeCompile=r=>{r.uniforms.uBackTime=e.uTime,r.uniforms.uIsFoil=e.uIsFoil,r.uniforms.uFoilSweep=e.uFoilSweep,r.uniforms.uBackSize={value:new Ue(i,s)},r.vertexShader=`varying vec2 vBackCoord; varying vec3 vBackView; uniform vec2 uBackSize;
`+r.vertexShader,r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vBackCoord=vec2(-position.x,position.y)/uBackSize;
      vec3 e=normalize(-modelViewMatrix[3].xyz);
      vBackView=vec3(-dot(e,normalize(modelViewMatrix[0].xyz)),dot(e,normalize(modelViewMatrix[1].xyz)),-dot(e,normalize(modelViewMatrix[2].xyz)));`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vBackCoord; varying vec3 vBackView; uniform float uBackTime;
      #define KIRA_CLOCK uBackTime
      #define KIRA_UR ${+(n===4)}
      ${Da}
      ${n===1?Ly:""}
      ${n===4?Iy:""}`),r.fragmentShader=r.fragmentShader.replace("#include <metalnessmap_fragment>",`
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
      float edgeTime=uBackTime*mix(${Yr},1.,back);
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
      #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"card-kira-bevel-"+n}function nr(t,e,n=!1){let i=new Pn(t);return i.colorSpace=n?ks:on,i.premultiplyAlpha=n,i.anisotropy=e.anisotropy||1,i.minFilter=ls,i.magFilter=si,i}function Md(t,e){let n=t.userData.cancelPrint;t.userData.cancelPrint=()=>{n?.(),e.dispose()},t.userData.printReady=Promise.all([t.userData.printReady,e.ready?.()])}function j4(t,e,n,i,s=1024){let r,a=e.sheet(n,i,s,()=>{r&&(r.needsUpdate=!0)});return Md(t,a),r=nr(a.canvas,e),r}function Oy(t,e){let n=new Map,i={value:0};return{time:i,material(s,r,a){let o=s.mystery?0:bn(s),{canvas:l}=t.sheet("back",s,o>=3?r:Math.min(r,2048)),c=n.get(o);if(c?.baseMap.value.image!==l){let u=nr(l,t);if(o>=3&&(u.anisotropy=e),u.userData.sharedCardBack=!0,c)c.baseMap.value.dispose(),c.baseMap.value=u;else{let d=o===4?bx():o>=2?_x(o):null;c={baseMap:{value:u},mask:fg(t.backMask(o),u.anisotropy),machining:d?fg(d,u.anisotropy):null,materials:[]},o===3&&(c.mask.userData.sharedCardBack=!0,c.machining.userData.sharedCardBack=!0),n.set(o,c)}}let f=Number(a),h=c.materials[f];return h||(h=Dy(c.baseMap,c.mask,o,i,f,c.machining),h.userData.sharedCardBack=!0,c.materials[f]=h),h},dispose(){for(let{baseMap:s,mask:r,machining:a,materials:o}of n.values()){for(let l of o)l?.dispose();s.value.dispose(),r.dispose(),a?.dispose()}n.clear()}}}var hg,ug,Uy;function J4(t,e,n,i,s,r,a,o,l,c){let f={uTime:{value:0},uRarityLevel:{value:i},flash:{value:0},uSkillSweep:{value:0},uSkillWeight:{value:1},seed:{value:us(n.id)%113},uIsFoil:{value:+(!n.mystery&&!!n.isFoil)},uFoilSweep:{value:r},uStatPulse:{value:0},uFusionFlash:{value:0},uAscendProgress:{value:0},uMaxArrival:{value:+!!n.isMaxBreakNow},uRevealInk:{value:+!!n.revealInk},uNameSpan:{value:new Ue(0,1)},uKiraArrival:{value:0},uNewPulse:{value:0},kiraPrint:{value:null}},h=!n.mystery&&(n.revealInk||l==="reveal"&&n.isFoil);if(!o&&f.uIsFoil.value||h){let u=vy(n,i,s,r);f.uNameSpan.value.fromArray(u.nameSpan);let d=nr(u.canvas,e,!0);f.kiraPrint.value=d,t.userData.paintFoil=(p,m)=>{u.paint(p,m)&&(d.needsUpdate=!0)}}if(o){let u=e.sheet(h?"flat-reveal-front":"flat-front",n,s,()=>{d.needsUpdate=!0});Md(t,u);let d=nr(u.canvas,e);if(!l){let m=new Vt({map:d,toneMapped:!1});return m.uniforms=f,m}f.face={value:d};let p={CARD_RANK:i};return h&&(p.COMPACT_REVEAL_INK=1),l==="display"&&(p.COMPACT_DISPLAY=1),new Bt({defines:p,uniforms:f,vertexShader:Ay,fragmentShader:Ey})}if(i<2)if(n.mystery)f.face=e.cardBacks.material(n,s,!1).uniforms.baseMap;else{let u=a??e.sheet("webgl-front",n,s,()=>{f.face.value.needsUpdate=!0,f.spotPlate&&(f.spotPlate.value.needsUpdate=!0)});Md(t,u),f.face={value:nr(u.canvas,e)},u.spotPlate&&(f.spotPlate={value:nr(u.spotPlate,e,!0)})}else{let u=[],d=new dt,p=a??e.sheet("layers",n,s,()=>{for(let v of u)v.needsUpdate=!0;if(d.set(p.layers.accentColor),i===4&&p.layers.featureCenter){let{x:v,y:g,rx:_,ry:y}=p.layers.featureCenter;f.uFeatureCenter.value.set(v,1-g,_,y)}i>=3&&(f.uSeparateSubject.value=Number(p.layers.hasSubject))},void 0,{deferRegistration:c});Md(t,p);let m=(v,g,_)=>{let y=nr(g,e,_);u.push(y),f[v]={value:y}};if(d.set(p.layers.accentColor),f.accent={value:d},m("hud",p.layers.hud,!0),m("subject",p.layers.subject,!0),i>=3&&(m("scenePrint",p.layers.scene),f.uSeparateSubject={value:Number(p.layers.hasSubject)}),i===3){m("ssrRegistration",p.layers.ssrGuide,!0);let v=g=>g.map(_=>{let y=nr(_,e,!0);return y.wrapS=y.wrapT=gr,y});hg??=v(r0()),ug??=v(a0()),f.ssrFirstStars={value:hg[0].clone()},f.ssrSecondStars={value:hg[1].clone()},f.ssrGildedFirst={value:ug[0].clone()},f.ssrGildedSecond={value:ug[1].clone()}}if(i===4){f.uUrCharge={value:0};let v=p.layers.featureCenter||{x:.5,y:.3,rx:.082,ry:.057};f.uFeatureCenter={value:new hn(v.x,1-v.y,v.rx,v.ry)},m("subjectFoil",p.layers.subjectFoil,!0),f.numberPrint={value:nr(p.layers.numberPlate,e,!0)},f.uNumberUv={value:new hn().fromArray(oy)},Uy??=nr(N0(),e,!0),f.bezelPrint={value:Uy.clone()}}}return new Bt({name:["Printed Card","Printed Card","Printed Card","Champagne Violet Relief","Holographic Diffraction Foil"][i],defines:{CARD_RANK:i},uniforms:f,vertexShader:Ty,fragmentShader:i<2?Cy:Ry})}function Xa(t,e={},{printWidth:n=t.detailWidth,backFacing:i=!1,fullBack:s=!0,sweep:r=1,foilCue:a=!1,frontSheet:o,newBadge:l=e.newBadge,deferFront:c=!1,flatFront:f=!1,compactEffects:h,deferRegistration:u=!1}={}){let d=new Ft,p=$c,m=Yc,v=.065,g=e.mystery?0:bn(e),_=g===0?{color:2434860,metalness:0,roughness:.93}:g===1?{color:7964310,metalness:.76,roughness:.46}:{color:14278375,metalness:.83,roughness:.37},y=new Zs({..._,clearcoat:g===0?0:.33,clearcoatRoughness:.32,iridescence:g===3?.56:0,iridescenceIOR:1.42,iridescenceThicknessRange:[150,465]}),{face:x,rim:A}=by(p,m,v,t.touchStage.matches);dn(d,A,y).castShadow=!0;let w;function b(){if(w)return;w=J4(d,t,e,g,n,r,o,f,h,u);let{uIsFoil:S}=w.uniforms;if(!f&&(g>=2||S.value)&&ky(y,w.uniforms,g,p,m),!f&&g===4){let R=[-.045,0,.028,.042],k=["Scene","Bezel","Character Glints","Foreground and HUD"];R.forEach((F,D)=>{let U=D===0?w:new Bt({vertexShader:w.vertexShader,fragmentShader:w.fragmentShader,uniforms:w.uniforms,transparent:!0,depthWrite:!1});U.name="UR "+k[D],U.defines={CARD_RANK:4,UR_LAYER:D,UR_DEPTH:F.toFixed(3)},dn(d,x,U,0,0,F).castShadow=D===1})}else dn(d,x,w).castShadow=!0;if(l){let R=new Pn(sg());R.colorSpace=on,R.minFilter=R.magFilter=si,R.generateMipmaps=!1,R.repeat.x=1/21;let k=p*.32,F=k/ag,D=dn(d,new Wt(k,F),new Vt({map:R,alphaTest:.5}),p*(.11-.5),m*(.5- -.005),g===4?.065:.023);D.onBeforeRender=()=>{R.offset.x=ig(t.cardBacks.time.value)/21}}d.userData.surface=w.uniforms}c?d.userData.mountFront=b:b();let T=dn(d,x,y);T.quaternion.set(0,1,0,0),T.castShadow=!0;function M(){T.material=t.cardBacks.material(e,n,s),T.onBeforeRender=()=>{let S=T.material;S.uniforms.uIsFoil.value=w?.uniforms.uIsFoil.value??+(!e.mystery&&!!e.isFoil),S.uniforms.uFoilSweep.value=w?.uniforms.uFoilSweep.value??r,S.uniforms.uFoilCue.value=Number(a),S.uniforms.uInspectionLight.value=d.userData.inspectionLight??0,S.uniformsNeedUpdate=!0}}return!s&&!i&&!e.mystery?d.userData.mountBack=M:M(),d.userData.card=e,d}function vg(t,e){let n=t?.userData.surface.uFoilSweep;!n||n.value===e||(n.value=e,t.userData.paintFoil?.(e))}var By=new G,Q4=new G;function zy(t,e,n){n.getWorldPosition(By),t.traverseVisible(i=>{let s=i.userData;if(s.surface){let r=s.surface,a=r.uRarityLevel.value===0&&r.uIsFoil.value<.5&&r.uFoilSweep.value>=1&&!(r.uKiraArrival.value>0&&r.uKiraArrival.value<1);r.uTime.value=a?0:e}s.mountBack&&i.worldToLocal(Q4.copy(By)).z<0&&(s.mountBack(),delete s.mountBack)})}function dg(t,e){return 1-Math.abs(t*e%1*2-1)}function ir(t,e,n){let i=t*2-1,s=e*2-1,r=Math.max(0,1-Math.abs(e-Mi)/.014),a=i*(oi*.5-.021*(1-s*s)-r*.048),o=Math.min(e,1-e),l=e===1?dg(t,43)*.045:e===0?-dg(t,43)*.032:0,c=Math.max(0,1-Math.abs(e-Mi)/.012)*(dg(t,28)*.023+Math.sin(t*14)*.01),f=s*es*.5+l+c,h=Math.pow(Math.max(0,Math.sin(Math.PI*t)*Math.sin(Math.PI*e)),.57),u=1-Math.min(1,Math.exp(-o*27)),d=Math.exp(-Math.pow((Math.abs(i)-.76-.092*Math.sin(9*e+n))*14,2))*.044,p=Math.exp(-Math.pow((Math.abs(i)-.48-.38*Math.cos(5*e))*19,2))*.028,m=Math.sin(e*58+Math.cos(i*19))*Math.pow(Math.abs(i),2.7)*.018,v=Math.max(0,1-o/.084),g=.008*Math.cos(t*Math.PI*108),_=.025+v*g+(1-v)*(h*.201-(d+p-m)*u);return[a,f,n*Math.max(.012,_)]}var Vy=[ir(0,Mi,1),ir(1,Mi,1),ir(.5,1,1),ir(.5,0,1)];function Ny(t,e,n,i){let s=i?68:129,r=Math.max(6,Math.round((e-t)*(i?32:94))),a=[],o=[],l=[];for(let f=0;f<=r;f++)for(let h=0;h<=s;h++){let u=h/s,d=t+(e-t)*f/r;a.push(...ir(u,d,n)),o.push(n>0?u:1-u,d)}for(let f=0;f<r;f++)for(let h=0;h<s;h++){let u=f*(s+1)+h,d=u+1,p=u+s+1,m=p+1;n>0?l.push(u,d,p,d,m,p):l.push(u,p,d,d,p,m)}let c=new Ot;return c.setAttribute("position",new Tt(a,3)),c.setAttribute("uv",new Tt(o,2)),c.setIndex(l),c.computeVertexNormals(),c}function eA(t,e){let n=[],i=[],s=[];function r(l){let c=n.length/3;for(let[f,h]of l)n.push(...ir(f,h,1),...ir(f,h,-1)),t===Mi&&s.push(f,f);for(let f=0;f+1<l.length;f++){let h=c+f*2;i.push(h,h+1,h+2,h+1,h+3,h+2)}}for(let l of[0,1])r(Array.from({length:65},(c,f)=>[l,t+(e-t)*f/64]));for(let l of[t,e])l!==Mi&&r(Array.from({length:130},(c,f)=>[f/129,l]));let a=e===Mi?-1:1;for(let l of[1,-1]){let c=n.length/3;for(let f=0;f<=129;f++){let[h,u,d]=ir(f/129,Mi,l);if(n.push(h,u,d,h,u+a*.045,d*.83),t===Mi&&s.push(f/129,f/129),f<129){let p=c+f*2;i.push(p,p+1,p+2,p+1,p+3,p+2)}}}let o=new Ot;return o.setAttribute("position",new Tt(n,3)),o.setIndex(i),o.computeVertexNormals(),s.length&&(o.userData.sealColumns=s),o}function Gy(t){let e=(Mi-.5)*es,n=new Map,i=t.children.map(({geometry:o})=>{let l=o.getAttribute("position"),c=o.getAttribute("uv"),f=l.array.slice(),h=o.userData.sealColumns??Float32Array.from({length:l.count},(u,d)=>c?l.getZ(d)>0?c.getX(d):1-c.getX(d):l.getX(d)/oi+.5);for(let u of h)n.set(u,null);return l.setUsage(Oi),{geometry:o,position:l,base:f,columns:h}}),s=0,r=0,a=0;return o=>{if(!(o.progress===s&&o.direction===r&&o.strength===a)){s=o.progress,r=o.direction,a=o.strength;for(let l of n.keys())n.set(l,fd(l,o));for(let{geometry:l,position:c,base:f,columns:h}of i){for(let u=0;u<c.count;u++){let{offset:d,rise:p,depth:m,sin:v,cos:g}=n.get(h[u]),_=u*3,y=f[_+1]-e;c.setXYZ(u,f[_]+d*oi+y*v,e+p*oi+y*g,f[_+2]+m*oi)}c.needsUpdate=!0,l.getAttribute("normal")&&l.computeVertexNormals()}}}}var pg=new Map;function hl(t,e,n=!1,i){let s=new Ft,r=new Ft,a=new Ft;s.add(r,a);let o=j4(s,t,"pack",{seriesId:e,packSeries:i},n?512:1024),l=new Zs({map:o,color:16777215,metalness:.47,roughness:.31,clearcoat:.79,clearcoatRoughness:.22,iridescence:.28,iridescenceIOR:1.48,iridescenceThicknessRange:[170,455]}),c=new Zs({map:o,color:16777215,metalness:.27,roughness:.34,clearcoat:.46,emissive:2760192,emissiveIntensity:.42}),f=new Zs({color:12897495,metalness:.89,roughness:.31,clearcoat:.3,side:ln}),h=new Ei({color:2567217,metalness:.74,roughness:.3});pg.has(n)||pg.set(n,[[0,Mi],[Mi,1]].map(([u,d])=>({front:Ny(u,d,1,n),back:Ny(u,d,-1,n),edge:eA(u,d)})));for(let[u,[d,p]]of[[r,l],[a,c]].entries()){let{front:m,back:v,edge:g}=pg.get(n)[u],_=dn(d,m.clone(),p);_.castShadow=!0,dn(d,v.clone(),f),dn(d,g.clone(),f)}tg(r,1.93,.026,.16,.011,h,0,1.18,0,.003);for(let u of[.033,.963]){let d=[];for(let m=0;m<54;m++){let v=(m+.5)/54,g=ir(v,u-.026,1),_=ir(v,u+.025,1);g[2]+=.002,_[2]+=.002,d.push([g,_])}let p=ia(u>.5?a:r,d,u>.5?13933312:6910850,.44);u>.5&&(p.geometry.userData.sealColumns=d.flatMap((m,v)=>Array(2).fill((v+.5)/d.length)))}return tg(r,.145,2.55,.018,.015,h,.17,-.09,-.206,.006),{pack:s,lower:r,strip:a}}function _d(t,e=1){let n=t*.75,i=.5*e;return{yaw:Math.sin(n*.85)*.56*i,pitch:(Math.cos(n*.6)*.09-.03)*i,roll:(.055+Math.sin(n*.69)*.035)*i,bob:Math.sin(n*.81)*.045*i}}function Hy(t){let e=document.createElement("canvas");e.setAttribute("aria-label","\u5361\u5305\u9884\u89C8"),e.setAttribute("role","img");let n=e.getContext("webgl2",{alpha:!0,antialias:!0}),i=n?new Ko({canvas:e,context:n,alpha:!0,antialias:!0}):null,s=new yr,r=new Ft,a=new Jn(26,1,.1,30),o=vd(),l=i&&yd(i),c=matchMedia("(prefers-reduced-motion: reduce)"),f=0,h,u=0,d=null,p=0,m=!1,v=0,g=0;if(i){i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),s.environment=l.texture;let b=new _r(16054527,2.12);b.position.set(-3,4,5),s.add(r,b),t.replaceChildren(e)}function _(){if(!v||!g)return;let{yaw:b,pitch:T,roll:M,bob:S}=_d(p,c.matches?0:1);if(i)r.rotation.set(T,b,M,"YXZ"),r.position.y=S,i.render(s,a);else if(h){let R=-S*g*.85/es;h.canvas.style.transform=`translateY(${R}px) rotate(${-M}rad) scale(${Math.cos(b)}, ${Math.cos(T)})`}}let y=new ResizeObserver(()=>{if(v=t.clientWidth,g=t.clientHeight,i&&v&&g){let b=Math.max(es*.59,1.3*g/v);a.aspect=v/g,a.position.z=b/Math.tan(Wo.degToRad(a.fov/2)),a.updateProjectionMatrix(),i.setSize(v,g,!1)}_()});y.observe(t);function x(b){d!==null&&(p+=Math.min(.2,(b-d)/1e3)),d=b,_(),u=requestAnimationFrame(x)}function A(){m&&!document.hidden&&!c.matches?u||(u=requestAnimationFrame(x)):(cancelAnimationFrame(u),u=0,d=null,m&&!document.hidden&&_())}let w=new IntersectionObserver(([b])=>{m=b.isIntersecting,A()});return w.observe(t),c.addEventListener("change",A),document.addEventListener("visibilitychange",A),{async show(b){let T=++f,M;if(i){ki(r);let{pack:R}=hl(o,b.id,!0,b);r.add(R),M=R.userData.printReady.then(([,k])=>k.every(Boolean))}else h?.dispose(),h=o.sheet("pack",{seriesId:b.id,packSeries:b},512),h.canvas.className="paper-pack-preview",h.canvas.setAttribute("role","img"),h.canvas.setAttribute("aria-label","\u5361\u5305\u9884\u89C8"),t.replaceChildren(h.canvas),M=h.ready().then(R=>R.every(Boolean));let S=await M;if(T===f&&(_(),!S))throw new Error("\u5C01\u9762\u9884\u89C8\u52A0\u8F7D\u5931\u8D25")},dispose(){f++,cancelAnimationFrame(u),y.disconnect(),w.disconnect(),c.removeEventListener("change",A),document.removeEventListener("visibilitychange",A),ki(r),h?.dispose(),o.dispose(),l?.dispose(),i?.dispose(),i?.forceContextLoss(),t.replaceChildren()}}}var $a=t=>t==="relay",tA=t=>t.rarity==="N"||t.rarity==="R",nA=t=>t.rarity==="SSR"||t.rarity==="UR";var Wy={daily:"\u65E5\u5E38\u7684\u9006\u88AD",festival:"\u76DB\u5178\u4F59\u97F5",armored:"\u706B\u529B\u538B\u5236",awakened:"\u4E56\u79BB\u9886\u57DF"};function xg(t){let e=[];function n(a,o,l,c=l.length,f=2,h=""){c&&e.push({id:a,name:o,members:l.map(u=>u.id),level:c,required:f,detail:h,active:c>=f})}for(let[a,o]of Object.entries(Wy))n(a,o,t.filter(l=>l.lineage===a));if(t.length<=3){let a=new Set(t.map(f=>f.classId));n("balanced","\u4E09\u8272\u5747\u8861",t,a.size,3);let o=[];for(let f of a){let h=t.filter(u=>u.classId===f);h.length>o.length&&(o=h)}n("specialist","\u540C\u9636\u7279\u5316",o,o.length,3,o[0]?.classId);let l=Math.min(2,t.filter(tA).length),c=Number(t.some(nA));n("ace","\u738B\u724C\u5E26\u5947\u5175",t,l+c,3,`N/R ${l}/2 \xB7 SSR/UR ${c}/1`)}for(let a of new Set(t.map(o=>o.characterId))){let o=t.filter(l=>l.characterId===a);n("parallel","\u5E73\u884C\u81EA\u6211",o,new Set(o.map(l=>l.formPrefix)).size,2,o[0].characterName)}let i=new Set,s=0,r="";for(let a of new Set(t.flatMap(o=>o.characterTraits||[]))){let o=t.filter(c=>c.characterTraits?.includes(a)),l=new Set(o.map(c=>c.characterId)).size;if(l>s&&(s=l,r=a),l>=2)for(let c of o)i.add(c)}return n("partners","\u9ED8\u5951\u642D\u6863",[...i],s,2,r),e}function qy(t){let e=xg(t).filter(i=>i.active).map(({id:i,name:s,level:r,members:a})=>({id:i,name:s,level:r,members:a})),n=e.find(i=>i.level===3&&(i.id in Wy||i.id==="parallel"));return{bonds:e,bonusPercent:Math.min(3,e.length)*15,burst:n?.id||null}}var ul={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var is=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iA=new wa(-1,1,1,-1,0,1),yg=class extends Ot{constructor(){super(),this.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Tt([0,2,0,0,2,0],2))}},sA=new yg,sa=class{constructor(e){this._mesh=new Ut(sA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var bd=class extends is{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=br.clone(e.uniforms),this.material=new Bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new sa(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Kc=class extends is{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Sd=class extends is{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var wd=class{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){let i=e.getSize(new Ue);this._width=i.width,this._height=i.height,n=new Kn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Bi}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bd(ul),this.copyPass.material.blending=Ps,this.clock=new xc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let n=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Kc!==void 0&&(a instanceof Kc?i=!0:a instanceof Sd&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){let n=this.renderer.getSize(new Ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Td=class extends is{constructor(e,n,i=null,s=null,r=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new dt}render(e,n,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Xy={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new dt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var dl=class t extends is{constructor(e,n=1,i,s){super(),this.strength=n,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ue(e.x,e.y):new Ue(256,256),this.clearColor=new dt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Kn(r,a,{type:Bi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let h=new Kn(r,a,{type:Bi});h.texture.name="UnrealBloomPass.h"+f,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let u=new Kn(r,a,{type:Bi});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Xy;this.highPassUniforms=br.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Bt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Ue(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=br.clone(ul.uniforms),this.blendMaterial=new Bt({uniforms:this.copyUniforms,vertexShader:ul.vertexShader,fragmentShader:ul.fragmentShader,blending:vi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new dt,this._oldClearAlpha=1,this._basic=new Vt,this._fsQuad=new sa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ue(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,n,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Bt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ue(.5,.5)},direction:{value:new Ue(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}};dl.BlurDirectionX=new Ue(1,0);dl.BlurDirectionY=new Ue(0,1);var Zc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ad=class extends is{constructor(){super(),this.uniforms=br.clone(Zc.uniforms),this.material=new dc({name:Zc.name,uniforms:this.uniforms,vertexShader:Zc.vertexShader,fragmentShader:Zc.fragmentShader}),this._fsQuad=new sa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===pn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Nh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Oh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Gh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Hh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Vh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Mg=.21/2.04,$y=3;function Yy(t,e=!1,n=!1){let i=e?3:4,s=Math.ceil(t/i),r=e?3.65:3.9;return{mobile:e,short:n,columns:i,rows:s,pitch:r,scale:e?.87:.81,lift:e?.08:0,width:e?6.66:9.26,height:n?5.8:e?4.22+($y-1)*r:6.05}}function Ky(t,e,n){let i=Math.min(e/t.width,n/t.height),s=t.mobile&&!t.short?Math.max(0,t.rows-$y)*t.pitch:Math.max(0,4.22+(t.rows-1)*t.pitch-n/i),r=t.mobile?s:Math.max(0,t.rows-1)*t.pitch;return{unit:i,top:s/2,overflow:Math.ceil(r*i)}}function _g(t,e){let n=.3,i=t.map(({id:s})=>({id:s,amount:+(s===e),from:0,pulse:0}));return{entries:i,select(s){if(s!==e){e=s,n=0;for(let r of i)r.from=r.amount}},update(s,r){if(n===.3)return!1;n=r?.3:Math.min(.3,n+s);let a=n/.3;for(let o of i){let l=o.id===e;o.amount=Qt(o.from,Number(l),Zt(a)),o.pulse=l&&a<1?Math.sin(Math.PI*a):0}return!0}}}function bg(t,{amount:e,pulse:n}){return{lift:t.lift+.2*e+.12*n,scale:t.scale+.04*e+.02*n,rimScale:1+.08*n,rimOpacity:Math.max(e,n*.82)}}function Ed(t,e,n,i=3.9){let s=Math.min(n,e-t*n);return{size:s,width:s*2.04+.1,y:((Math.ceil(e/n)-1)/2-t)*i-1.42}}function rA(t,e,n,i,s){let r=Ed(e,n,i,s),a=r.width,o=.9,l=.14,c=Wn(1024,256),f=c.getContext("2d");f.fillStyle="#302441",f.fillRect(0,0,1024,192),f.fillStyle=It,f.fillRect(0,192,1024,64),f.fillStyle=ll,f.fillRect(0,192,1024,8),f.fillStyle=ai,f.fillRect(0,238,1024,18);for(let y=0;y<r.size;y++){let x=(.5+(y-(r.size-1)/2)*2.04/a)*1024;f.save(),f.translate(x+8,104),f.scale(1024/a*.96,63);let A=f.createRadialGradient(0,0,.05,0,0,1);A.addColorStop(0,"#100c1eb0"),A.addColorStop(.4,"#100c1e60"),A.addColorStop(1,"#100c1e00"),f.fillStyle=A,f.fillRect(-1,-1,2,2),f.restore()}let h=new Pn(c);h.colorSpace=on;let u=[[-a/2+l,-o/2],[a/2-l,-o/2],[a/2,-o/2+l],[a/2,o/2-l],[a/2-l,o/2],[-a/2+l,o/2],[-a/2,o/2-l],[-a/2,-o/2+l]],d=[],p=[],m=(y,x,A,w,b)=>{d.push(y,x,A),p.push(w,b)},v=([y,x])=>m(y,0,x,y/a+.5,.25+(.5-x/o)*.75);for(let y=0;y<8;y++){let x=u[y],A=u[(y+1)%8];v([0,0]),v(A),v(x);for(let[w,b,T]of[[x,0,.25],[A,0,.25],[x,-.12,0],[A,0,.25],[A,-.12,0],[x,-.12,0]])m(w[0],b,w[1],w[0]/a+.5,T)}let g=new Ot;g.setAttribute("position",new Tt(d,3)),g.setAttribute("uv",new Tt(p,2));let _=new Ut(g,new Vt({map:h,side:ln,toneMapped:!1}));return _.position.y=r.y,_.rotation.set(.35,0,Math.atan(Mg)),t.add(_),_}function Zy(t,e,n,i,s){let{columns:r,pitch:a}=i,o=_g(e,n),l=Array.from({length:i.rows},(u,d)=>rA(t,d,e.length,r,a)),c=e.map((u,d)=>{let p=Math.floor(d/r),m=Ed(p,e.length,r).size,v=new Vt({color:ll,transparent:!0,opacity:+(u.id===n),depthWrite:!1,toneMapped:!1}),g=new Ut(new Wt(1.22,.09),v);return g.position.set((d%r-(m-1)/2)*2.04,-.055,.456),l[p].add(g),{mark:g}}),f=[];function h(){f.forEach((u,d)=>{let p=s(d,-1,e.length,r,a),{amount:m,pulse:v}=o.entries[d],{lift:g,scale:_,rimScale:y,rimOpacity:x}=bg(i,o.entries[d]),{mark:A,outline:w,rim:b}=c[d];u.position.set(p.x,p.y+g,-.08),u.scale.setScalar(_),A.material.opacity=Math.max(m,v),A.scale.x=1+.24*v,w.visible=m>0,w.material.opacity=m,b.visible=x>0,b.material.opacity=x,b.scale.setScalar(y)})}return{placeItems(u){f!==u&&(f=u,f.forEach((d,p)=>{for(let[m,v,g,_]of[["outline",It,.14,-.06],["rim",ll,.24,-.075]]){let y=new Vt({color:v,transparent:!0,depthWrite:!1,toneMapped:!1}),x=new Ut(new Wt(oi+g,es+g),y);x.position.z=_,x.raycast=()=>{},d.add(x),c[p][m]=x}})),h()},select:o.select,update(u,d){o.update(u,d)&&h()}}}var Cr=1.9,ti=.84,ps=.055,zs=512,ds=3,jy=[{colors:[[194,208,232]],reach:.06,power:.68,dust:3,rim:"#dee9ff"},{colors:[[89,166,253]],reach:.105,power:.92,dust:8,rim:"#8bc7ff"},{colors:[[156,99,250],[207,145,255]],reach:.16,power:1.13,dust:16,rim:"#bf8aff"},{colors:[[255,168,51],[255,209,103]],reach:.235,power:1.42,dust:28,rim:"#ffba50",burst:{hold:.26,duration:.42,colors:[[255,158,24],[255,221,132],[255,178,44]],angles:[-.22,.03,.24]}},{colors:[[99,221,244],[178,126,254],[251,144,187],[255,194,104]],reach:.3,power:1.65,dust:41,rim:"#ffe1c0",burst:{hold:.62,duration:.8,spread:2.7,colors:[[0,199,255],[255,240,211],[224,21,247]],angles:[-1.27,.02,1.18]}}],ra=t=>jy[t]??jy[0],Vn=t=>Math.min(1,Math.max(0,t)),pl=t=>(1-Vn(t/.28))**2;function Cd(t,e){if(e||t?.rank!==4||!t.burstAge)return null;let n=(t.burstAge-.065)/.53;return n<=0||n>=1?null:{offset:.04+.47*n,drop:.035+.44*n,power:Vn(n*11)*(1-n)*pl(t.exit)}}function aA(t,e,n){let i=new Float32Array(e*n);for(let s=0;s<n;s++){let r=ti-(s+.5)/n*(ti+ps);for(let a=0;a<e;a++){let o=((a+.5)/e-.5)*t,l=Math.abs(o),c=Vn((t/2-l)/.22)*Math.exp(-l*1.1),f=r-.051-o*.038,h=Math.exp(-Math.abs(f)/(.009+l*.006)),u=Math.exp(-Math.abs(f)/.046-l*1.4),d=.052+l*(.09+.18*l)+.018*Math.sin(o*8),p=(r-d)/(.015+l*.058),m=Math.exp(-p*p)*(.32+.68*Math.cos(4.2*p+4*o)**4);i[s*e+a]=c*(3.6*h+.48*u+1.8*m)*Vn((r+ps)/.034)}}return i}function Jy(t,e,n,i){let s=t-e*(i?.39:.32)-(i?Math.abs(n-1)*.13:0);return s>0?Vn(s/.085)*Math.exp(-s*(i&&n===1?8:4.8))*Vn((1-t)*8):0}function Rd(t,e){let n=!e&&ra(t.rank).burst;return!n||!t.burstAge||t.burstAge>=n.duration?0:Jy(t.burstAge/n.duration,0,1,t.rank===4)}function oA(t,e,n){let i=t.burst?.spread??Cr,s=Os(7193),r=Array.from({length:27},()=>({x:s(),radius:.003+s()**2*.051,transmission:.16+s()**2*1.2})),a=new Float32Array(zs);for(let p=0;p<zs;p++){let m=p/(zs-1),v=.09;for(let g of r)v+=g.transmission*Math.exp(-(((m-g.x)/g.radius)**2));a[p]=v}let o=e*n,l=new Uint16Array(o*ds),c=new Float32Array(o*ds),f=t.burst?new Float32Array(o*ds):null,h=new Float32Array(n),u=Float32Array.from({length:zs},(p,m)=>{let v=m/(zs-1);return Vn((v-.016)/.045)*Vn((.48-v)/.18)*(.5+.5*Math.cos(113*v+Math.sin(21*v)))**4});for(let p=0;p<n;p++){let m=ti-(p+.5)/n*(ti+ps);h[p]=Math.exp(-Math.abs(m)/.019);for(let v=0;v<ds;v++){let g=Math.max(0,m),_=1+g*(.58+.42*v),y=g*(v-.85)*.19,x=Math.exp(-g/(t.reach*(.76+v*.2)))*Math.exp(Math.min(0,m)/.009)*Vn((ti-m)/.14);for(let A=0;A<e;A++){let w=((A+.5)/e-.5)*i;if(f){let R=t.burst.angles[v],k=(v-1)*.155,F=.088+g*(v===1?.13:.23),D=(w-k-R*g)/F,U=Math.cos(D*10+v)*.5+.5,O=Vn((i/2-Math.abs(w))/.13);f[(p*e+A)*ds+v]=Math.exp(-D*D-g*2.6)*(.6+U**3)*O*Vn((ti-m)/.16)*Math.exp(Math.min(0,m)/.009)}let b=.5+(w-y)/_;if(b<=0||b>=1)continue;let T=Math.round(b*(zs-1)),M=(p*e+A)*ds+v;l[M]=T;let S=Vn(Math.min(b,1-b)/.018);c[M]=x*S*(.19+a[T]*(.62-v*.12))}}}let d=t.burst?.spread?aA(i,e,n):null;return{origins:l,energy:c,core:h,plumes:f,flare:d,filaments:u}}function lA(){let t=Os(1231),e=Float32Array.from({length:256},()=>t()),n=new Float32Array(16384);function i(s,r,a){let o=Math.floor(s),l=Math.floor(r),c=s-o,f=r-l,h=c*c*(3-2*c),u=f*f*(3-2*f),d=(p,m)=>e[(p&a)+(m&15)*16];return(d(o,l)*(1-h)+d(o+1,l)*h)*(1-u)+(d(o,l+1)*(1-h)+d(o+1,l+1)*h)*u}for(let s=0;s<128;s++)for(let r=0;r<128;r++)n[s*128+r]=.45+i(r/16,s/8,7)*.62+i(r/4,s/4,15)*.21;return n}function Pd(t=!1){let e=t?176:352,n=Math.round(e*(ti+ps)/Cr),i=Wn(e,n),s=i.getContext("2d"),r=s.createImageData(e,n),a=new Float32Array(zs),o=lA(),l=Os(923),c=Array.from({length:41},()=>({u:l(),phase:l(),speed:.3+l()*.48,size:.45+l()**2*1.1,drift:(l()-.5)*.12,rise:.12+l()*.88})),f=new Float32Array(ds),h=new Float32Array(ds),u=new Float32Array(e),d,p,m,v,g,_,y,x;function A(w,b,T){let M=ra(w.rank),{progress:S,direction:R,strength:k,exit:F}=w,D=!T&&M.burst&&w.burstAge>0&&w.burstAge<M.burst.duration?w.burstAge/M.burst.duration:0,U=M.burst?.spread??Cr,O=T?-1:Math.floor(b*30);if(M===d&&O===m&&S===v&&F===_&&k===g&&R===y&&D===x)return!1;M!==d&&(p=oA(M,e,n)),d=M,m=O,v=S,_=F,g=k,y=R,x=D;for(let ee=0;ee<zs;ee++){let Ee=ee/(zs-1),ie=S-(R>0?Ee:1-Ee),oe=M.burst&&!T?1+.34*Math.sin(b*5.1-R*Ee*16)+.18*Math.sin(b*3.8+Ee*31):1;a[ee]=Vn(ie/.045)*k*oe}let{origins:j,energy:q,core:fe,plumes:Me,flare:De,filaments:pe}=p,{colors:Ie}=M,ae=r.data,ye=Math.max(0,O)/30,Ye=Math.floor(ye*4),Ae=Math.floor(ye*12),Ne=M.power,Be=T?0:1-Vn((w.burstAge??0)/.16);if(De&&D)for(let ee=0;ee<e;ee++){let Ee=Math.abs((ee+.5)/e-.5)*2,ie=D-.09-Ee*.34;u[ee]=ie>0?28*Vn(ie/.055)*Math.exp(-5.2*ie)*Vn((1-D)*7):0}for(let ee=0,Ee=0;ee<n;ee++){let ie=fe[ee],oe=T?Ne*ie:Ne,C=(ee+Ae&127)*128,X=Math.max(0,ti-(ee+.5)/n*(ti+ps)),J=Be*Vn((X-.015)/.09);for(let te=0;te<ds;te++){let he=.5+.5*Math.cos(ye*4.1-X*12.5+te*.85);h[te]=.58*J*he*he}if(D)for(let te=0;te<ds;te++)f[te]=24*Jy(D,X,te,w.rank===4);for(let te=0;te<e;te++,Ee++){let he=Ee*ds,Fe=0,le=0;for(let gt=0;gt<ds;gt++){let wt=j[he+gt],mt=q[he+gt]*a[wt]*(1+pe[wt]*h[gt]);Fe+=mt,le+=wt*mt}let I=Ee*4,P=D?f[0]*Me[he]:0,Z=D?f[1]*Me[he+1]:0,xe=D?f[2]*Me[he+2]:0,Te=De&&D?De[Ee]*u[te]:0,ue=P+Z+xe+Te;if(Fe+ue<.002||oe<.002){ae[I+3]=0;continue}let He=le/Math.max(1e-6,Fe)/(zs-1)*(Ie.length-1),ze=Math.min(Ie.length-1,Math.floor(He)),Re=Ie[ze],ot=Ie[Math.min(Ie.length-1,ze+1)],ke=He-ze,nt=o[C+(te+Ye&127)],Je=Fe*oe*(nt+ie*.48),lt=Je+ue,st=Vn((Je*.4+ie*.74)*Math.min(1,Fe)+ie*ue*.19);for(let gt=0;gt<3;gt++){let wt=Re[gt]+(ot[gt]-Re[gt])*ke;if(ue){let mt=M.burst.colors,$=te<e/2?mt[0]:mt[2],$e=Math.min(.95,Te*.022),_e=$[gt]+(255-$[gt])*$e;wt=(wt*Je+mt[0][gt]*P+mt[1][gt]*Z+mt[2][gt]*xe+_e*Te)/lt}ae[I+gt]=wt+(255-wt)*st}ae[I+3]=255*(lt/(1+lt))}}if(s.putImageData(r,0,0),!T){s.fillStyle=M.rim,s.shadowColor=M.rim,s.shadowBlur=2;for(let ee=0;ee<M.dust;ee++){let Ee=c[ee],ie=(Ee.phase+ye*Ee.speed)%1,oe=a[Math.round(Ee.u*(zs-1))];if(!oe)continue;let C=(.5+(Ee.u-.5+Ee.drift*ie)/U)*e,X=ie*Ee.rise*M.reach*(1.4+F),J=(ti-X)/(ti+ps)*n;s.globalAlpha=Vn(oe*Math.sin(Math.PI*ie)**2*.85),s.beginPath(),s.arc(C,J,Ee.size,0,2*Math.PI),s.fill()}if(D){let ee=w.rank===4,Ee=e/U,ie=n/(ti+ps);s.lineCap="round";for(let oe=0;oe<M.dust;oe++){let C=c[oe],X=D-.2*C.phase;if(X<=0)continue;let J=C.u-.5,te=J*(ee?3.6:.56)+C.drift,he=.28+C.rise*(ee?.86:.72),Fe=e/2+(J*.83+te*X)*Ee,le=(ti-X*he+.16*X*X)*ie;if(s.strokeStyle=ee?J<0?"#64f6ff":"#ff8eff":"#ffcb63",s.globalAlpha=Vn(X*24)*(1-D)*Vn(le/8)*Vn(Math.min(Fe,e-Fe)/8),s.lineWidth=C.size,s.beginPath(),s.moveTo(Fe-te*Ee*.025,le+he*ie*.025),s.lineTo(Fe,le),s.stroke(),ee&&oe%3===0){let I=Math.sin(X*16+C.phase*5)**6;s.save(),s.translate(Fe,le),s.rotate(C.phase*4+X*(5+C.speed*9)),s.fillStyle=I>.5?"#fff6ce":s.strokeStyle,s.shadowColor=s.fillStyle,s.shadowBlur=2+I*4,s.beginPath(),s.ellipse(0,0,1+C.size*1.8,.3+I,0,0,2*Math.PI),s.fill(),s.restore()}}}s.globalAlpha=1,s.shadowBlur=0}return!0}return{canvas:i,paint:A}}var cA={saber:"melee",shielder:"melee",ranger:"ranged",caster:"magic",ex:"phase"};function Sg(t){return t.type==="reflect"?"reflect":t.cue?t.cue:["heal","relay","skip"].includes(t.type)?t.type:["burn","mine","poison"].includes(t.type)||t.type==="skill"&&t.text?.includes("\u5EF6\u65F6\u96F7\u5F15\u7206")?"dot":t.type==="overheat"||!(t.damage||t.absorbed||t.type==="dodge")?"status":t.actor===t.target?"dot":t.type==="burst"?"magic":cA[t.actorClass]||"melee"}var eM="#eef4ff",Pr="#ffb830",sr="#4be8c8",Fi="#49d2ff",ms="#ffd24c",li="#fff6d6",Rr="#bcefff",Id="#eaf8ff",aa=Math.PI*2,In=(t,e,n=1)=>[t*Math.cos(e),t*Math.sin(e)*n],gn=(t,e=32,n=0,i=1)=>Array.from({length:e+1},(s,r)=>In(t,n+r/e*aa,i)),Vs=(t,e,n=4,i=.31)=>Array.from({length:2*n+1},(s,r)=>In(r%2?t*i:t,e+r*Math.PI/n)),ht=(t,e,n,i,s,r=!1)=>t(e,n,i,s,r,!0),di="#e62e8a",oa="#150628";function Ld(t,e,n,i,s,r=""){let a=i.role==="secondary",o=r==="ex",l=!a&&(n==="SSR"||n==="UR"||n==="burst"),c=o?It:i.castStyle==="support"?cn:i.castStyle==="trick"?Hn:s,f=o?di:Hn,{progress:h,lift:u,weight:d,gesture:p}=e,m=u*d,v=1+(a?.18:.46)*(1-h),g=Math.max(0,(h-.84)/.16)**2;for(let y=0;y<(l||o?2:1);y++){let x=y?-p*.23:l||o?.16*(1-h):0,A=v+.13*y,w=([b,T])=>[b*Math.cos(x)-T*Math.sin(x),b*Math.sin(x)+T*Math.cos(x)];for(let b of[-1,1])for(let T of[-1,1]){let M=b*.83*A,S=T*1.15*A,R=[[M-b*.3,S],[M,S],[M,S-T*.28]].map(w);t(R,y?f:c,.065,m*.46),ht(t,R,o&&y?"#f0c6ff":nn,.018,m*(.48+.39*g))}}let _=.13+.14*(1-h);if(ht(t,[[-_,0],[_,0]],nn,.013,m*(.19+.57*g)),ht(t,[[0,-_],[0,_]],nn,.013,m*(.19+.57*g)),o){let y=.92+.26*(1-h),x=h*1.15,A=gn(y,4,x).map(([w,b])=>[w*.86+b*.14,b*1.12]);t(A,oa,.085,m*.58),ht(t,A,It,.024,m*(.62+.35*g)),ht(t,gn(y*.84,4,-x*.8).map(([w,b])=>[w*.86-b*.12,b*1.08]),di,.018,m*(.54+.38*g)),ht(t,gn(.92+.18*(1-h),36,-h*2.4,.92),It,.016,m*(.42+.45*g));for(let w=0;w<4;w++){let b=w*aa/4+x*.5,T=y*1.14,M=y*.82;ht(t,[In(T,b),In(M,b)],w%2?di:"#e3b8ff",.022,m*(.45+.5*g))}}if(l&&!o&&ht(t,gn(.83+.24*(1-h),36,-h*3,.86),c,.018,m*(.27+.5*g)),l||o||i.castStyle==="support"){let y=o?l?12:8:l?10:5;for(let x=0;x<y;x++){let A=(h*(o?2.4:2.1)+x*.38197)%1,w=Math.cos(x*2.4+h)*(.64+A*.38),b=-1.07+A*2.24,T=o?gn(.052+.026*g,4,A*5).map(([M,S])=>[w+M,b+S]):Vs(.043+.032*g,A*7).map(([M,S])=>[w+M,b+S]);ht(t,T,o?x%2?di:"#d29dff":x%2?cn:c,.015,m*Math.sin(A*Math.PI))}}}function Dd(t,e,n,i){if(e==="magic"){let s=o=>o.map(([l,c])=>[l*.47,c+l*.15]),r=n*.72,a=Math.max(0,1-Math.abs(1-n)*5);t(s(gn(.71,40)),"#10476b",0,i*.26,!0),ht(t,s(gn(.73,40)),Fi,.025,i),ht(t,s(gn(.53,36)),ms,.016,i*.8),ht(t,s(Vs(.5,r,8,.71)),li,.016,i*.82);for(let o=0;o<24;o++){let l=o*aa/24+r;ht(t,s([In(.62,l),In(o%3?.66:.7,l)]),o%3?Fi:li,.014,i)}ht(t,s(Vs(.24,-r)),li,.018,i,!0),ht(t,s(gn(.78+.07*a,40)),li,.022,i*a)}else if(e==="phase"){let s=(l,c)=>l.map(([f,h])=>[f*c+h*.26,h*.5]),r=Math.min(1,.35+n*.75),a=Math.max(0,1-Math.abs(1-n)*4),o=s(gn(.84*r,4,n*.42),1.24);t(o,oa,0,i*.94,!0),t(s(gn(.94*r,4,n*.42),1.28),"#260a47",.082,i*.65),ht(t,o,It,.054,i),ht(t,s(gn(.67*r,4,-n*.36),1.08),di,.034,i),ht(t,s(gn(.44*r,4,n*.65),.92),"#f2d8ff",.018,i*(.75+.25*a)),ht(t,s(Vs(.62*r,n*.9,4,.28),1.15),It,.022,i*.86),ht(t,[[-.44*r,.14],[-.15,-.07],[.08,.06],[.42*r,-.15]],"#f0b8ff",.022,i*.88);for(let l of[-1,0,1]){let c=l*.26*r;ht(t,[[c,-.12],[c*.55,-.42-.16*a],[0,-.58-.18*a]],l===0?"#ffe0ff":di,l===0?.024:.016,i*.84)}a>.01&&ht(t,s(gn(.92+.14*a,4,n*.42),1.28),"#ffe6ff",.026,i*a)}else{let s=[[-.52,.6],[.38,.6],[.62,.34],[.49,-.32],[0,-.71],[-.49,-.32],[-.62,.34],[-.52,.6]];t(s,It,0,i*.26,!0),ht(t,s,Pr,.042,i*.74),ht(t,s.map(([r,a])=>[r*.88,a*.88]),nn,.022,i),ht(t,[[-.25,0],[0,.23],[.25,0],[0,-.23],[-.25,0]],nn,.023,i)}}function kd(t,e,n,i,s=1.2){if(e==="ranged"){let r=(a,o)=>{let l=c=>c.map(([f,h])=>[f-a,h]);t(l([[-.79,0],[.1,0]]),"#176b62",.074,.72*o),ht(t,l([[-.76,0],[.07,0]]),sr,.037,o),ht(t,l([[-.14,0],[-.01,.071],[.135,0],[-.01,-.071]]),li,0,o,!0);for(let c of[-1,1])ht(t,l([[-.82,c*.08],[-.63,c*.064],[-.52,0]]),sr,.02,.82*o)};i&&n>.26&&r(.32,.32),r(0,1);return}if(e==="reflect"){for(let r of[0,.23,.46])ht(t,gn(.21,4).map(([a,o])=>[a-r,o*1.47]),Pr,.04,1-r),ht(t,gn(.16,4).map(([a,o])=>[a-r,o*1.47]),nn,.02,1-r);return}if(e==="phase"){let r=Math.max(.75,n*s);t([[-r,0],[.22,0]],oa,.22,.88),ht(t,[[-r,0],[.26,0]],It,.105,.86),ht(t,[[-r*.92,0],[.3,0]],"#f6d8ff",.034,.98);let a=[[-.82,.03],[-.38,.22],[-.06,.24],[.36,0],[-.06,-.24],[-.38,-.22],[-.82,.03]];t(a,oa,0,.96,!0),ht(t,a,It,.046,.95),ht(t,[[-.56,0],[-.2,.11],[.22,0],[-.2,-.11],[-.56,0]],di,.03,.94);for(let o of[.26,.64]){let l=-r*o;ht(t,gn(.26*(1-o*.3),4,o*2+n*4).map(([c,f])=>[l+c*.35,f*1.45]),o<.5?di:It,.026,.84)}for(let o of[-1,1]){let l=Array.from({length:10},(c,f)=>[-f*r/9,o*(.24-f*.014)+.046*Math.sin(f*4.7+n*24)]);ht(t,l,o<0?di:It,.028,.86);for(let c=1;c<5;c++){let f=-c*r*.22,h=o*(.26+.06*Math.sin(c*4+n*10));ht(t,[[f,h],[f-.09,h-.04]],"#dcb0ff",.016,1-c*.16)}}return}t([[-.88,0],[-.3,.15],[.16,.095],[.29,0],[.16,-.095],[-.3,-.15]],"#176e9d",0,.78,!0),ht(t,[[-.76,0],[-.28,.081],[.24,0],[-.28,-.081]],Fi,0,.82,!0),ht(t,[[-.5,0],[.015,.043],[.28,0],[.015,-.043]],li,0,.99,!0),ht(t,Vs(.19,n*5),ms,.018,.86);for(let r of[-1,1]){ht(t,[[-.24,r*.14],[-.7,r*.14],[-.94,r*.23]],Fi,.018,.77),ht(t,[[-.36,r*.21],[-.59,r*.21]],ms,.013,.63);for(let a=0;a<3;a++){let o=-.43-a*.25,l=r*(.19+a*.045);ht(t,Vs(.043-a*.007,0).map(([c,f])=>[o+c,l+f]),li,.011,.79-a*.17)}}}var fA=Array.from({length:11},(t,e)=>{let n=(e+.19*Math.sin(e*712))*aa/11,[i,s]=In(1,n),r=.96/Math.max(Math.abs(i)/.775,Math.abs(s)/1.085),a=In(r,n),o=In(r*.43,n+Math.sin(e*9)*.25),l=In(r*.71,n-.09);return[[[0,0],o,l,a],[o,In(r*.72,n+.23),In(r*.89,n+.31)],[l,In(r*.88,n-.25)]]}).flat(),jc=[[[-.91,-.43],[1,-.27],[-.27,.84]],[[-.85,-.58],[.53,-.43],[.91,.69],[-.49,.36]],[[-.73,-.35],[.89,-.76],[.26,.88]]],Qy=["#ffffff","#e4f6ff","#b8e8ff"];function Fd(t,e){if(t.isFoil||t.rarity==="SSR"||t.rarity==="UR"){if(e%13===0)return"#fff1cc";if(e%11===0)return"#b8eff8"}return Qy[e%Qy.length]}var Jc=t=>Math.abs(Math.cos(t))**6;function Qc(t,e,n){let i=Math.max(0,1-n/.31),s=Math.min(1,.43+e*15);for(let r of fA){let a=r.map(([o,l])=>[o*s,l*s]);t(a,"#28344a",.024,i*.58),ht(t,a,Rr,.02,i*.67),ht(t,a,"#ffffff",.011,i*.89)}for(let r=0;r<5;r++){let a=r*2.4;ht(t,[In(.028,a),In(.16*s,a+.12),In(.09*s,a+.52)],r%2?Rr:"#ffffff",0,i*.63,!0)}}var ml=[[-.6,1.09],[.6,1.09],[.79,.89],[.79,-.89],[.6,-1.09],[-.6,-1.09],[-.79,-.89],[-.79,.89],[-.6,1.09]],ef=[-1,1].flatMap(t=>[-1,1].map(e=>[[.4*t,1.04*e],[.58*t,1.04*e],[.74*t,.87*e],[.74*t,.72*e]])),tf=(t,e)=>e?.78:.78+.1*Math.sin(t*1.9);function Ud(t,e){let n=Math.min(1,e*3.8),i=(1-n)**2;ht(t,ml.map(([s,r])=>[s*(1+n*.43),r*(1+n*.3)]),Rr,.026,i*.78);for(let s of ef)ht(t,s,"#ffffff",.027,i)}function Bd(t,e,n){for(let s=0;s<3;s++){let r=(s-1)*.22,a=e*1.45+s*2.1,o=Array.from({length:9},(l,c)=>{let f=c/8;return[(f-.5)*1.62,-.92+.14*Math.sin(f*5+a)+r*.32]});t(o,oa,.135,n*.64),ht(t,o,s===1?di:"#9e62ff",.022,n*.68)}let i=e*.85;ht(t,gn(.74,24,i,.26).map(([s,r])=>[s,r-.88]),It,.018,n*.74),ht(t,gn(.54,4,-i*1.2,.3).map(([s,r])=>[s,r-.88]),di,.016,n*.68);for(let s=0;s<6;s++){let r=s%2?-1:1,a=(e*.48+s*.167)%1,o=Math.sin(a*Math.PI)*n,l=Array.from({length:9},(h,u)=>{let d=u/8;return[r*(.68+.11*Math.sin(d*4.5+a*4.2+s)+.05*d),-.96+a*1.65+(d-.4)*.54]});t(l,oa,.084,o*.72),ht(t,l,s%3===0?di:"#a66bff",.019,o*.84);let[c,f]=l[6];ht(t,gn(.055,4,a*4+s).map(([h,u])=>[c+h,f+u]),s%2?"#e9b8ff":di,.016,o*.88)}}function Nd(t,e,n,i,s,r){let a=[Fi,ms,It][r%3],o=i*(r%2?-1.4:1.4),l=.52+.13*i;ht(t,gn(l,24,o,.79),a,.021,s),ht(t,Vs(l*.86,o,6,.72),li,.014,.74*s);let c=Math.hypot(e,n)||1,f=(r-1)*.22;ht(t,[[0,0],[e*.62-n/c*f,n*.62+e/c*f],[e,n]],a,.032,.92*s),ht(t,[[e*.65,n*.65],[e,n]],li,.013,.82*s)}function Od(t,e,n,i){let{cue:s,dotType:r,tint:a}=e,o=(1-n)**1.5;if((e.critical||e.advantage>1)&&ht(t,Vs(.38+n*.54,i,6,.47),e.edgeTint,.021,o**2),e.type==="burst"){let l=.71+n*2.18;for(let[c,f]of[ms,Fi,It].entries()){let h=l*(1-c*.15);ht(t,Vs(h,n*(c%2?-4:4)+c*.16,8,.74),f,.035,o)}for(let c=0;c<12;c++){let f=c*aa/12+n*.84;ht(t,[In(l*.66,f),In(l*(1.12+c%3*.14),f+.12)],c%3?Fi:li,.022,o)}return}if(e.shieldBroken){t(gn(.6+n*2.18,6,n*3),nn,.034,o);for(let l=0;l<9;l++){let c=l*aa/9,[f,h]=In(.52+n*(1.7+l%4*.3),c);t(gn(.15,6,c+n*7).map(([u,d])=>[f+u,h+d]),l%3?nn:It,.023,o)}}if(s==="dot"&&r==="burn")for(let l=0;l<13;l++){let c=(n*2.2+l*.38197)%1,f=.7*Math.sin(l*11+c*4),h=-.9+c*1.95;t([[f-.04,h-.09],[f,h],[f+.027,h+.11]],l%3?a:"#ffb749",.031,o*Math.sin(c*Math.PI))}else if(s==="dot"&&r==="mine"){let l=.38+n*1.77;t(gn(l,24,0,.74),cn,.075,o);for(let c of[0,Math.PI/2])t([In(-.57,c),In(.57,c)],"#fff6cd",.044,Math.max(0,1-n*10))}else if(s==="phase"){if(n<.24){let c=1-n/.24;t(gn(.62+n*2.1,4,n*3).map(([f,h])=>[f*1.05,h*1.25]),oa,0,c*.78,!0)}ht(t,gn(.52+n*1.92,4,n*5.2),It,.048,o),ht(t,gn(.38+n*1.54,4,-n*3.8),di,.032,o);let l=1.05-Math.min(.22,n*.8);for(let c of[-1,1])for(let f of[-1,1]){let h=c*.58*l,u=f*.78*l;ht(t,[[h-c*.26,u],[h,u],[h,u-f*.26]],c===f?It:di,.028,o*.9)}if(n<.58){let c=(1-n/.58)**.75;ht(t,gn(.42,4,.18).map(([f,h])=>[f*.9+h*.16,h*1.15]),"#f0c8ff",.022,c*.85),ht(t,[[-.32,-.38],[.32,.38]],di,.02,c*.82),ht(t,[[-.32,.38],[.32,-.38]],It,.02,c*.82)}for(let c=0;c<8;c++){let f=c*aa/8+.2,h=.44+n*1.75,u=[In(h,f),In(h+.18,f+.13),In(h+.22,f-.07),In(h+.38,f+.03)];t(u,oa,.052,o*.65),ht(t,u,c%2?di:It,.022,o)}}else if(s==="magic"&&e.type!=="burst"){ht(t,Vs(.71+n*1.35,n*1.3,8,.8),Fi,.028,o),ht(t,gn(.43+n*1.2,32),li,.023,o);for(let l=0;l<8;l++){let[c,f]=In(.53+n*(1.25+l%2*.27),l*aa/8);ht(t,Vs(.095,l+n*4,8,.4).map(([h,u])=>[c+h,f+u]),l%2?li:ms,.014,o)}}else if(s==="melee"&&e.actorClass==="shielder")for(let l of[.42,.64])ht(t,gn(l+n*1.63,18,0,.33).map(([c,f])=>[c,f-.58]),l<.5?nn:Pr,.035,o);else s==="ranged"&&ht(t,gn(.26+n*.76,20,i,.85),sr,.025,o)}var vn=.36,pi=.17,jn=t=>Math.max(0,Math.min(1,t)),Ya=t=>{let e=jn(t);return e*e*(3-2*e)},hA=new Set(["status","heal","relay","skip"]),uA=new Set(["defend","struck","low","lethal"]),tM=/防反|反击|反震|装死|锁血|掀桌|猜拳|硬币|赌命|不死|绝境|返照|互换|契约|轮盘|左轮|传花|换血|盲盒/,dA={saber:eM,shielder:nn,ranger:sr,caster:Fi,ex:It},nM={saber:cn,shielder:Pr,ranger:li,caster:ms,ex:Hn},pA={saber:"#ff724c",caster:Fi,shielder:Pr,ranger:sr,ex:"#dc62ff"};function iM(t,e){return e?{duration:900/t,launchTime:0,leapTime:0,contactTime:470/t,entrance:1,release:800/t,exit:90/t,prelude:0}:{duration:2200/t,launchTime:250/t,leapTime:1e3/t,contactTime:1720/t,entrance:190/t,release:1310/t,exit:280/t,prelude:-250/t}}function wg(t){return(t.casts||[]).map(e=>{let n=e.gambleWon!==void 0||t.gambleWon!==void 0&&e.actor===t.actor,i=n||uA.has(e.timing)||t.type==="reflect"||e.actor!==t.actor||tM.test(e.title||"")||!e.timing&&tM.test(t.text||""),s=!t.damage&&(e.timing==="opening"||t.ward||t.cue==="heal"||t.cue==="status"&&!t.statusEffects?.some(a=>a.kind==="debuff")),r=t.type==="burst"?"offensive":i?"trick":s?"support":"offensive";return{...e,castStyle:r,gamble:n,role:e.actor===t.actor?"primary":"secondary"}})}function sM(t,e=1){let n=t.casts||[];if(t.portraitPresentation&&(n.length||t.type==="assist")){let a=1/(1+Math.max(0,e-1)*.35),o=n.some(c=>c.castStyle!=="support"),l=t.type==="burst"?2400:o?2200:2e3;return{entrance:300*a,release:l*a,exit:190*a}}if(t.compactPresentation&&t.type!=="burst"&&(n.length||t.type==="assist")){let a=1/(1+Math.max(0,e-1)*.6);return{entrance:100*a,release:620*a,exit:120*a}}if(t.type==="assist"&&!n.length)return{entrance:300/e,release:500/e,exit:300/e};let i=1/(1+Math.max(0,e-1)*.72),s=n.some(a=>a.castStyle!=="support"),r=t.type==="burst"?1500:s?1400:790;return{entrance:140*i,release:n.length?r*i:0,exit:175*i}}function nf(t,e,n){let i=e.x-t.x,s=e.y-t.y,r=Math.hypot(i,s)||1,a=n.type==="dodge"&&/马枪炮/.test(n.text||"");return{x:e.x+(i*.32+s*.48)/r,y:e.y+(s*.32-i*.48)/r-(a?.38:0),z:e.z}}function zd(t,e,n,i,s,r){if(i==="phase"){let f=Math.max(0,r-s.y),h=Math.min(1.36*s.scale,Math.max(.72*s.scale,f-.46*s.scale));return{x:s.x,y:s.y+h,z:s.z}}let a=e.x-t.x,o=e.y-t.y,l=Math.hypot(a,o)||1,c=n*(i==="magic"?.56:.42);return{x:t.x+a/l*c,y:t.y+o/l*c,z:t.z}}function rM(t){let e=new Map(t.map(({key:s})=>[s,{from:s,to:s}])),n=new Set,i=new Set;return{progress:1,coversHealth:s=>i.has(s),retire(s){if(n.has(s))return!1;n.add(s);let r=t.find(f=>f.key===s).side,a=t.filter(f=>f.side===r),o=a.filter(f=>!n.has(f.key)),l=new Set;for(let f of e.values())f.from=f.to;let c=!1;for(let[f,h]of o.entries()){let u=e.get(h.key);u.to=a[f].key,l.add(u.to),c||=u.from!==u.to}for(let f of a)n.has(f.key)&&l.has(e.get(f.key).to)&&i.add(f.key);return this.progress=c?0:1,c},seats(s){let r=new Map(s.map(l=>[l.f.key,l])),a=this.progress*this.progress*(3-2*this.progress),o=(l,c)=>l+(c-l)*a;return s.map(({f:l})=>{let c=e.get(l.key),f=r.get(c.to);if(a===1||c.from===c.to)return{...f,f:l};let h=r.get(c.from);return{...f,f:l,x:o(h.x,f.x),y:o(h.y,f.y),z:o(h.z,f.z),roll:o(h.roll,f.roll),yaw:o(h.yaw,f.yaw),scale:o(h.scale,f.scale)}})}}}function aM(t,e,n,i,s,r=0){let a={...t,actorClass:t.actorClass??e.classId,targetClass:t.targetClass??n.classId};a.absorbed===void 0&&!a.cue&&["hit","critical","combo","skill","assist","burst","reflect"].includes(a.type)&&(a.absorbed=Math.max(0,r-(a.shield??r)),a.blocked=!a.damage&&a.absorbed>0,a.shieldBroken=a.absorbed>0&&!a.shield),a.cue=Sg(a),a.ward??=a.cue==="status"&&(a.type==="assist"||a.actor===a.target&&a.actorShield>0),a.quiet=hA.has(a.cue)||a.type==="skip";let o=a.cue==="status"&&a.actor===a.target&&a.damage>0;a.ko=!!a.dead&&a.type!=="dodge"&&(!a.quiet||o),a.critical=!!a.critical||a.type==="critical",a.heavy=a.critical||a.advantage>1||a.shieldBroken||!a.quiet&&a.type==="skill";let l=a.ko||a.type==="burst";if(a.duration=a.ko?2450:l?1200:a.quiet?400:a.heavy?850:620,a.statusEffects?.length&&(a.duration=Math.max(850,a.duration)),a.readTime=l?2100:a.heavy?1650:a.quiet?1400:1250,!l&&!a.quiet){let c=a.duration*(1-vn),f=a.type==="hit"||a.type==="critical",h=a.advantage>1&&a.damage>0&&!a.shieldBroken;a.type==="hit"&&!a.heavy&&(a.readTime=c+350),f&&(a.critical||h)&&(a.impactAnimationReadTime=a.readTime,a.readTime=c+500),a.type==="skill"&&a.damage>0&&a.cue!=="dot"&&(a.readTime=c+500)}return a.stop=a.quiet||a.type==="dodge"?0:a.ko?480:a.type==="burst"?110:a.cue==="melee"&&a.actorClass==="shielder"?a.heavy?85:56:a.cue==="melee"&&a.actorClass==="saber"?a.heavy?72:26:a.heavy?55:30,a.followIn=a.cue==="ranged"&&a.type==="combo"&&i?.actor===a.actor&&i?.target===a.target&&Sg({...i,actorClass:a.actorClass})==="ranged"&&!i.dead,a.followOut=a.cue==="ranged"&&s?.type==="combo"&&s.actor===a.actor&&s.target===a.target,a.dotType??=a.cue==="dot"?/延时雷/.test(a.text||"")?"mine":a.type:void 0,a.tint=a.cue==="dot"?{burn:"#ff543e",mine:"#ffab33"}[a.dotType]||Hn:a.type==="overheat"?"#ef684a":a.cue==="heal"||a.type==="burst"?ms:a.ward||a.cue==="reflect"?nn:dA[a.actorClass]||nn,a.edgeTint=a.type==="burst"?li:a.cue==="reflect"?Pr:a.critical?"#ffffff":a.advantage>1?ms:nM[a.actorClass]||li,a.casts=t.casts===void 0?void 0:wg(a),a.awakening&&(a.quiet=!(a.damage||a.shieldBroken),a.heavy=!0,a.duration=2200,a.readTime=350,a.stop=105,a.tint=pA[a.actorClass],a.edgeTint=nM[a.actorClass],a.casts=[{actor:a.actor,castStyle:"offensive",role:"primary",awakening:!0}]),a}function Tg(t,e,n,i,s=e*vn){let r=jn((t-s)/(e-s)),a=t<s?vn*jn(t/s):vn+(1-vn)*r,o=jn((t-s-n)/(e-s-n)),l=jn(a/.24),c=jn((a-.24)/(vn-.24)),f=a<vn?c**4:(1-o)**3,h=t-s,u=Math.min(n,110),d=h>0&&h<u?Math.sin(h*.25)*.009*(1-h/u):0,p=a<vn?a:vn+o*(1-vn),m=i.release?i.prelude+t:0,v=i.release?jn(m/i.entrance):0,g=i.release?jn((m-i.entrance)/(i.release-i.entrance)):0,_=i.release?jn((m-i.release)/i.exit):1,y=i.release?jn(m/i.release):0,x=i.leapTime===void 0?0:jn((t-i.leapTime)/Math.max(1,s-i.leapTime));return{t:a,recovery:o,motionTime:p,tremor:d,castExit:_,castEnter:v,castDrift:g,castProgress:y,awakeningMotion:x,flight:jn((a-pi)/(vn-pi)),drive:f,brace:(1-(1-l)**2)*(1-c),after:r,recoil:a<vn?0:Math.exp(-7*o)*Math.cos(8*o)*(1-o)}}function Ka(t,e){let n=e.role==="secondary",i=n?.18:0,s=jn((t.castProgress-i)/(1-i)),r=e.awakening?1.4*Math.sin(Math.PI*t.awakeningMotion):Ya(s/.3)*(1-Ya(t.castExit)),a=Ya((s-.3)/.7),o=Ya(s/.32)*(1-Ya((s-.56)/.38));return{progress:s,lift:r,gesture:a,portraitLift:o,weight:n?.62:1,sweep:t.castExit<1?.82*s+.18*t.castExit:0}}function Vd(t,e,n,i,s){let r=n.t<vn?Math.sin(Math.PI*jn(n.t/vn))*.88:0,a=t.classId==="ex"&&(i?Math.min(1,Math.max(i.lift*i.weight,r)):e.cue==="phase"?r:0),l=s&&(e.cue==="phase"&&e.type!=="dodge"&&e.target===t.key||e.statusEffects?.some(c=>c.kind==="debuff"&&c.target===t.key))?Math.min(1,.8+n.after*5)*(1-n.after)**1.05:0;return Math.max(a,l)}function oM(t){let e=jn(t/.25),n=Math.min(1,e/.12)*(1-e)**2;return{opacity:n,width:1.6+2.8*(1-(1-e)**3),kickX:.13*Math.sin(e*16)*n,kickY:.085*Math.sin(e*23+.6)*n}}function Gd(t,e,n,i){let s=(i?.left||0)+t/2;return{left:-s/n,right:((i?.width??t)-s)/n,top:((i?.top||0)+e/2)/n}}var Hd={y:-1.06,pitch:.2,widthScale:.86},Ag={y:-.7,pitch:.7,widthScale:.4};function sf(t,e){return t.y+.145/Math.cos(t.pitch)-e*Math.tan(t.pitch)}function Wd(t,e,n,i){return sf(t,e)+i*(1.085*Math.abs(Math.cos(n))+.775*Math.abs(Math.sin(n)))+.06}function rf(t,e,n,i,s,r,a,o=i.casts?.find(l=>l.actor===t.f.key)){let{drive:l,brace:c,recovery:f,recoil:h,t:u}=s,d=t.x,p=t.y,m=t.z,v=t.roll,g=t.scale,_=1,y=0,x=0,w=i.type==="dodge"&&t.f.key===i.actor?nf(e,n,i):n,b=w.x-e.x,T=w.y-e.y,M=Math.hypot(b,T)||1,S=b/M,R=T/M,k=r?.12:1,F=!r&&o&&Ka(s,o);if(F&&F.lift>0){let{lift:D,gesture:U,weight:O}=F,j=o.castStyle==="support",q=o.castStyle==="trick",fe=D*O,Me=(Math.sign(S)||(t.f.side==="player"?1:-1))*(o.role==="secondary"?-1:1);if(p+=D*(o.role==="secondary"?.5:1)*(j?.34:q?.26:.29),m+=.2*fe,g*=1+.05*fe,j)v-=t.roll*fe,y+=Me*.19*Math.sin(Math.PI*U)*fe;else if(q)o.gamble?y+=Me*Math.PI*2*U:(d-=Me*.16*U*fe,y-=Me*.21*U*fe);else{let De=.105*Math.sin(Math.PI*U)-.14*Ya((U-.46)/.54);x+=De*fe,m+=.08*Ya((U-.48)/.52)*fe}}if(t.f.key===i.actor){let D=0,U=0,O=0,j=0;switch(i.cue){case"melee":{let q=i.actorClass==="shielder",fe=i.ko?.74*Math.abs(S)+1*Math.abs(R):.47,Me=q?.26:.22,De=jn((u-Me)/(vn-Me)),pe=(1-(1-jn(u/Me))**2)*(1-De),Ie=u<vn?q?De**2.65:De**1.8:(1-f)**(q?2:4);D=Math.max(.15,M-(e.scale+n.scale)*fe)*Ie-pe*(q?.055:.19),U=q?0:Ie*(.19+.15*Math.sin(Math.PI*Ie/2)),j=q?0:.18*pe-.37*Ie,y-=q?0:.26*Ie*k,x-=k*(q?.19:.07)*Ie,p-=q?.16*pe*k:-.22*Ie*k,O=Ie*(q?.1:.31),g*=1+k*(q?.16*pe+.1*Ie:.04*(Ie+pe));break}case"ranged":{let q=Math.sin(Math.PI*jn(u/pi)),fe=jn((s.motionTime-pi)/.28),Me=Math.sin(Math.PI*Math.min(1,fe*3))*(1-fe);D=-.11*Me,j=(S||1)*(.13*q-.075*Me+(i.followIn||i.followOut?.045*Math.sin(Math.PI*u):0)),g*=1-.035*q*k;break}case"magic":O=.31*(c+l),p+=k*.24*(c+l),x+=k*(.12*c-.09*l),j=.06*c-.035*l;break;case"phase":O=.26*(c+l),p+=k*.19*(c+l),_-=k*.12*c,x-=k*.055*l;break;case"reflect":O=.13*(c+l),x-=k*.14*l,g*=1+.07*k*(c+l);break;case"status":case"relay":case"heal":case"skip":O=.12*(c+l),p+=k*O;break}d+=k*(S*D-R*U),p+=k*(R*D+S*U),m+=k*O,v+=k*(j+(i.cue==="phase"?0:s.tremor))}if(t.f.key===i.target&&!i.quiet)if(i.type==="dodge"){let D=jn((u-.15)/(vn-.15)),U=u<vn?D*D*(3-2*D):(1-f)**2;d-=R*U*.56*k,p+=S*U*.56*k,v+=U*.26*k}else{let D=(i.ko?.22:i.cue==="melee"&&i.actorClass==="shielder"?.29:i.heavy?.22:.12)*(i.ko&&!r&&u>=vn?1:h);if(d+=S*D*k,p+=R*D*k,v+=k*(s.tremor+(S||1)*h*.11),i.ko&&f>0){let U=Math.sign(n.x)||Math.sign(b)||(n.f.side==="player"?-1:1),O=r?f>=.25?Math.PI:0:Math.PI*f/.46;if(y+=U*O,!r){x=-Math.PI*f*(3.6-.7*f);let j=1.65*g,q=Math.min(O,Math.PI);d+=((U<0?a.left:a.right)+U*j-d)*f,p+=(a.top+j-p)*f,m+=g*.5*Math.sin(q),v-=U*.22*f}}}return t.grounded&&(p=Math.max(p,Wd(t.grounded,m,v,g))),{x:d,y:p,z:m,roll:v,scale:g,width:_,yaw:y,pitch:x}}var af=new G;function gs(t,e,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;af.copy(e),af[i]=0,af.normalize();let c=.5*a/(a+o),f=1-af.angleTo(t)/l;return Math.sign(af[n])===1?f*c:o/(a+o)+c+c*(1-f)}var qd=class extends as{constructor(e=1,n=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,n/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new G,l=new G,c=new G(e,n,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,d=f.length/6,p=new G,m=.5/s;for(let v=0,g=0;v<f.length;v+=3,g+=2)switch(o.fromArray(f,v),l.copy(o),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[v+0]=c.x*Math.sign(o.x)+l.x*r,f[v+1]=c.y*Math.sign(o.y)+l.y*r,f[v+2]=c.z*Math.sign(o.z)+l.z*r,h[v+0]=l.x,h[v+1]=l.y,h[v+2]=l.z,Math.floor(v/d)){case 0:p.set(1,0,0),u[g+0]=gs(p,l,"z","y",r,i),u[g+1]=1-gs(p,l,"y","z",r,n);break;case 1:p.set(-1,0,0),u[g+0]=1-gs(p,l,"z","y",r,i),u[g+1]=1-gs(p,l,"y","z",r,n);break;case 2:p.set(0,1,0),u[g+0]=1-gs(p,l,"x","z",r,e),u[g+1]=gs(p,l,"z","x",r,i);break;case 3:p.set(0,-1,0),u[g+0]=1-gs(p,l,"x","z",r,e),u[g+1]=1-gs(p,l,"z","x",r,i);break;case 4:p.set(0,0,1),u[g+0]=1-gs(p,l,"x","y",r,e),u[g+1]=1-gs(p,l,"y","x",r,n);break;case 5:p.set(0,0,-1),u[g+0]=gs(p,l,"x","y",r,e),u[g+1]=1-gs(p,l,"y","x",r,n);break}}};var mA=[{x:-3.38,y:-.14,layer:0,roll:.16},{x:-1.72,y:.25,layer:.24,roll:-.07},{x:.08,y:-.26,layer:.48,roll:.035},{x:1.86,y:.19,layer:.24,roll:-.14},{x:3.44,y:-.05,layer:0,roll:.1}].map(({layer:t,...e})=>({...e,x:e.x+.14,z:Math.tan(-.28)*e.y+t/Math.cos(-.28),pitch:-.28,yaw:0,scale:1.4})),Xd=.3,$d=.78,Za={x:0,y:-2.18,z:0},of=(t,e)=>mA[2+t-Math.floor(e/2)],lf=t=>({width:t>=4?11.4:t>=2?8.6:6.8,height:5.7}),Cg=t=>Math.max(0,Math.min(1,t)),Eg=t=>{let e=Cg(t);return e*e*(3-2*e)},gA=t=>1-(1-Cg(t))**3;function Yd(t,e,n=0,i=0){let s=Cg(e),r=s*.016,a=o=>Math.max(-1,Math.min(1,o));return{x:t.x,y:t.y-Math.sin(-.28)*r,z:t.z+Math.cos(-.28)*r,pitch:t.pitch+a(n/.11)*s*.004,yaw:t.yaw+a(i/.18)*s*.004,roll:t.roll*(1-s*.08),scale:t.scale*(1+s*.01)}}function Kd(t,e,n){let i=Eg(t/.19),s=Eg((t-.12)/.18);return{x:e.x*(1-i)-12*s,y:e.y*(1-i)-.12*i,roll:e.roll*(1-i)+.035*n*i}}function Zd(t,e,n,i){let s=t>=.16,r=gA((t-.16)/.3),a=Eg((t-.32-Math.abs(n-Math.floor(i/2))*.025)/.36);return{visible:s,x:12*(1-r)+e.x*a,y:-.12+(e.y+.12)*a,roll:.035*n*(1-a)+e.roll*a}}var Pg=[-3.8,5,7],Rg=new G(...Pg).normalize(),lM=new Cs;function cM(t){let e=new Set;t.traverse(s=>{s.material?.isMeshPhysicalMaterial&&e.add(s.material)});for(let s of e){s.envMapIntensity=.62,s.roughness=Math.max(s.roughness,.42),s.clearcoat=Math.min(s.clearcoat,.24),s.clearcoatRoughness=.36;let r=s.onBeforeCompile,a=s.customProgramCacheKey();s.onBeforeCompile=o=>{r.call(s,o),o.uniforms.deskKeyDirection={value:Rg},o.vertexShader=`varying vec3 vDeskNormal;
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
      `)},s.customProgramCacheKey=()=>a+"-desk-key-v1"}let n=new Bt({transparent:!0,depthWrite:!1,uniforms:{lightDirection:{value:Rg.clone()},hover:{value:0},ink:{value:new dt("#302a39")}},vertexShader:`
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
    `}),i=new Ut(new Wt(2.07,2.71),n);return i.position.z=-.065,i.raycast=()=>{},t.add(i),jd(t,i,0),i}function jd(t,e,n){lM.copy(t.quaternion).invert(),e.material.uniforms.lightDirection.value.copy(Rg).applyQuaternion(lM),e.material.uniforms.hover.value=n}function fM(t,e,n,i,s,r){let a=Math.abs(i)/1.55;for(let[o,l,c,f]of[[.052,.03,.036,.16],[.013,.008,.01,.23]])t.save(),t.translate(e,n),t.rotate(r),t.shadowColor=`rgba(48,42,57,${f})`,t.shadowBlur=a*o,t.shadowOffsetX=a*l,t.shadowOffsetY=a*c,t.fillStyle="#302a39",t.beginPath(),t.roundRect(-i/2,-s/2,i,s,a*.065),t.fill(),t.restore()}function hM(t,e,n,i,s,r,a){t.save();let o=t.createLinearGradient(e-i/2,n-s/2,e+i/2,n+s/2);o.addColorStop(0,a?"rgba(255,249,235,.42)":"rgba(255,249,235,.18)"),o.addColorStop(.48,"rgba(255,249,235,.09)"),o.addColorStop(1,"rgba(255,249,235,0)"),t.translate(e,n),t.rotate(r),t.strokeStyle=o,t.lineWidth=Math.max(.6,Math.abs(i)*.0025);let l=t.lineWidth/2;t.beginPath(),t.roundRect(-i/2+l,-s/2+l,i-l*2,s-l*2,Math.abs(i)/1.55*.065),t.stroke(),t.restore()}var ja=78,Jd=.225,Ig=(t,e)=>[[e,18+e],[18+e,e],[t-e,e],[t-e,ja-20-e],[t-20-e,ja-e],[e,ja-e]],Lg=(t,e,n,i)=>[[t+4,e],[t+n,e],[t+n-4,e+i],[t,e+i]];function Qd(t,e){let n=new Map;if(!e)return n;for(let i of["player","enemy"]){let f=function(h,u,d,p){c.push({points:h,color:u,top:d,depth:p})},s=t.find(h=>h.f.side===i);if(!s)continue;let{f:r}=s,a=i==="player";if(a?!Number.isInteger(r.stamina)||!(r.maxStamina>0):!r.mystery)continue;let o=a?438:385,l=a?r.stamina<=1?cn:nn:"#af96ff",c=[];if(f(Ig(o,0),"#9e9caf",0,13),f(Ig(o,3),"#393547",2,2),f(Ig(o,7),ai,4,2),f([[11,24],[25,10],[83,10],[63,67],[11,67]],a?l:It,7,3),a){f([[44,17],[60,17],[48,34],[61,34],[33,60],[40,42],[28,42]],ai,9,2);let h=127/r.maxStamina;for(let u=0;u<r.maxStamina;u++)f(Lg(91+u*h,52,h-3,9),u<r.stamina?l:"#554d61",6,2);r.stamina<=1&&f(Lg(o-100,17,84,44),l,6,2)}else f([[22,31],[47,37],[66,25],[56,44],[41,53],[33,42]],Ha,9,2),f(Lg(90,59,o-123,3),It,6,2);n.set(r.key,{w:o,layers:c,card:r,player:a,scale:s.scale*.0036})}return n}function uM(t,{player:e,card:n,w:i}){t.textBaseline="middle",t.textAlign="left",t.fillStyle=Ha;let s='"Microsoft YaHei",Arial,sans-serif';e?(t.font="800 31px "+s,t.fillText("\u7CBE\u529B",91,32),t.font="900 50px Consolas,monospace",t.textAlign="center",t.fillText(n.stamina+"/"+n.maxStamina,n.stamina<=1?265:315,40),n.stamina<=1&&(t.fillStyle=ai,t.font="900 27px "+s,t.fillText(n.stamina===0?"\u8FC7\u70ED":"\u5FAE\u70ED",i-58,40))):(t.font="italic 900 34px Arial,sans-serif",t.fillText("CHALLENGER",92,37))}function dM(t){let e=new Ft,n=new Ei({color:"#585467",metalness:.55,roughness:.42});for(let{points:o,color:l,top:c,depth:f}of t.layers){let h=new ji(o.map(([m,v])=>new Ue(m-t.w/2,ja/2-v))),u=new Mr(h,{depth:f,bevelEnabled:!1}),d=new Vt({color:l,toneMapped:!1}),p=new Ut(u,[d,n]);p.position.z=c-f,e.add(p)}let i=document.createElement("canvas");i.width=t.w*2,i.height=ja*2;let s=i.getContext("2d");s.scale(2,2),uM(s,t);let r=new Pn(i);r.colorSpace=on;let a=new Ut(new Wt(t.w,ja),new Vt({map:r,transparent:!0,depthWrite:!1,toneMapped:!1}));return a.position.z=9.5,e.add(a),e.scale.setScalar(t.scale),e.rotation.x=-.095,e}function pM(t,e,n,i,s){t.save(),t.translate(n,i),t.scale(s*e.scale,s*e.scale),t.translate(-e.w/2,-ja/2);function r(a,o,l){t.fillStyle=o,t.beginPath(),a.forEach(([c,f],h)=>{h===0?t.moveTo(c,f+l):t.lineTo(c,f+l)}),t.closePath(),t.fill()}for(let{points:a,color:o,depth:l,top:c}of e.layers)r(a,"#393545",(l-c)*.48),r(a,o,-c*.48);t.translate(0,-3),uM(t,e),t.restore()}var rr={width:8.15,depth:3.4,top:.145,thickness:.12,cut:.28};function ep(t,{preview:e,mode:n}={}){let i=e&&t.length<=2?7.6:rr.width;return{...rr,width:i,clearance:e?n==="relay"?.035:.48:.16}}function tp(t,e){let n=e?1:Math.max(0,Math.min(1,t/.3));return n*n*(3-2*n)}function ff(t,e){return t[0]?.grounded?t[0].grounded.y:Math.min(...t.map(n=>n.y-n.scale*(1.085*Math.abs(Math.cos(n.roll))+.775*Math.abs(Math.sin(n.roll)))+n.z*Math.tan(.2)))-.145/Math.cos(.2)-e.clearance}function np(t,e){return t+.145/Math.cos(.2)-e*Math.tan(.2)}function gl(t,e){return{x:t,z:(e-.145*Math.sin(.2))/Math.cos(.2)}}function cf(t=0,e=rr){let n=e.width/2-t,i=e.depth/2-t,s=e.cut;return[[-n+s,-i],[n-s,-i],[n,-i+s],[n,i-s],[n-s,i],[-n+s,i],[-n,i-s],[-n,-i+s]]}function hf(t,e,n,i,s=rr){let{width:r,depth:a}=s;t.save(),t.scale(e/r,n/a),t.translate(r/2,a/2);let o=l=>{t.beginPath(),l.forEach(([c,f],h)=>h?t.lineTo(c,f):t.moveTo(c,f)),t.closePath()};o(cf(0,s)),t.clip(),t.fillStyle=Ga,t.fillRect(-r/2,-a/2,r,a),o(cf(.08,s)),t.strokeStyle=nn,t.globalAlpha=.18,t.lineWidth=.018,t.stroke(),t.setLineDash([.15,.12]),t.beginPath(),t.moveTo(0,-a/2+.3),t.lineTo(0,a/2-.3),t.stroke(),t.setLineDash([]);for(let l of i){let c=gl(l.x,l.z),f=l.scale>=1,h=Math.min(1.13,l.scale*.86),u=f?.62:.3;t.save(),t.translate(Math.max(-r/2+h+.08,Math.min(r/2-h-.08,c.x)),c.z),t.strokeStyle=l.f.side==="player"?cn:It,t.fillStyle=t.strokeStyle,t.globalAlpha=f?.09:.04,o([[-h+.15,-u],[h,-u],[h-.15,u],[-h,u]]),t.fill(),t.globalAlpha=f?.9:.4,t.lineWidth=f?.035:.024,t.beginPath(),t.moveTo(-h,u*.1),t.lineTo(-h,u),t.lineTo(-h+.38,u),t.moveTo(h,-u*.1),t.lineTo(h,-u),t.lineTo(h-.38,-u),t.stroke(),t.fillRect(-h+.16,u-.025,f?.65:.26,.045),t.restore()}t.globalAlpha=1,t.strokeStyle=ai,t.lineWidth=.06,o(cf(.025,s)),t.stroke(),t.restore()}var mM='"Arial Black","Microsoft YaHei",Arial,sans-serif',vl=new G(0,0,1).applyEuler(new Ki(-.2,.54,.25)),Fg=.7;function sp(t,e=!1){return e&&t===3?{width:3.5,height:3.45}:{width:t===1?1.98:t===2?3.48:4.28,height:2.52}}function df(t,e={}){let n=t.filter(c=>c.side==="player"),i=t.filter(c=>c.side!=="player"),s=!!(e.preview||!i.length),r=[...t],a=(c,f)=>({id:"sealed-"+c+f,key:"sealed-"+c+f,side:c,mystery:!0,name:c==="player"?"\u5F85\u7F16\u961F":"\u6311\u6218\u8005",seriesId:1,rarity:"N",artIndex:0});if(s&&(n.length||r.push(a("player",0)),!i.length&&!e.homePreview)){let c=e.mode==="royale"?4:$a(e.mode)?3:1;for(let f=0;f<c;f++)r.push(a("enemy",f))}if(e.homePreview)return r.map((c,f)=>{let h=r.length!==3||f===0,u=r.length===2?f*2-1:h?0:f===1?-1:1;return e.portraitPreview&&r.length===3?{f:c,x:u*.93,y:h?-.46:.53,z:h?.38:-.16,scale:h?1.08:.91,roll:u*-.045,yaw:u*-.1}:{f:c,x:u*(h?.86:1.36),y:h?.03:.14,z:h?.38:-.16,scale:r.length===2?.96:h?1.04:.86,roll:u*-.045,yaw:u*-.1}});let o=r.filter(c=>c.side==="player"),l=r.filter(c=>c.side!=="player");return r.map((c,f)=>{let h=c.side==="player"?-1:1,u=h<0?o:l,d=u.indexOf(c);if(e.mode==="royale"&&r.length===5){let p=h<0?0:[-2,-1,1,2][d],m=Math.abs(p),v=1.12-m*.99,g=1.03-m*.05,_=-p*.034;return{f:c,x:p*1.51,y:Wd(Hd,v,_,g),z:v,scale:g,roll:_,yaw:-p*.105,grounded:Hd}}if(!s&&r.length>6){let p=f<4,m=f%4;return{f:c,x:(m-1.5)*1.91*(p?1:-1),y:(p?-.2:1.6)+Math.sin(Math.PI*m/3)*(p?-.06:.06),z:.3,scale:.69,roll:(m-1.5)*(p?.034:-.034),yaw:.025*(m-1.5)}}return u.length===1||d===0?{f:c,x:h*(u.length===1?2.05:1.83),y:!s&&u.length>1?.44:.14,z:.53,scale:u.length===1?1.4:1.2,roll:h*.055,yaw:-h*.19}:{f:c,x:h*(d===1?3.03:3.58),y:s?d===1?.54:-.64:d===1?1.64:.02,z:-.54-d*.13,scale:s?.83:.69,roll:h*(d===1?.09:.16),yaw:-h*.29}})}function ip(t,e,n){return .32+(n?0:.04*Math.sin(t*1.55+e*2.3))}function rp(t,e){return $a(e)?["player","enemy"].map(n=>t.find(i=>i.side===n)).filter(Boolean):t}function ap(t,e,n=!1){return n&&t===5?e?{width:3.65,height:4.75}:{width:9.3,height:4.05}:n&&t>2?e?{width:3.62,height:6.08}:{width:4.85,height:3.25}:e?{width:t>2?3:1.84,height:n?5.7:4.67}:{width:t>2?4.6:3.46,height:2.43}}function xl(t,e,n,i,s,r){let a=Math.sin(e),o=n*(1.085*Math.cos(e)+.775*Math.abs(a));return{x:s/2+i*(t.x+n*1.085*a),y:r/2+i*(o-t.y)}}var op=[[-1,-1],[1,-1],[1,1],[-1,1]];function lp(t,e){let n=t.map(([s])=>s),i=t.map(([,s])=>s);return{corners:t,depth:e,left:Math.min(...n),right:Math.max(...n),top:Math.min(...i),bottom:Math.max(...i)}}function cp(t,e,n,i=!1){let s=t.filter(({f:l})=>e.includes(l.key)).sort((l,c)=>l.x-c.x||l.y-c.y),r=i&&t.length===6,a=s.find(l=>l.f.side!=="player"),o=0;return t.map(l=>{let c=s.indexOf(l);if(l.grounded){if(!n)return l;if(i){let g=l.f.side==="player",_=g||l===a,y=_?0:o++%2?1:-1;return{...l,grounded:!1,x:_?0:y*1.18,y:g?-1.16:_?1.16:1.37-Math.floor((o-1)/2)*.2,z:_?.17:-.25,scale:_?.86:.46,yaw:0,roll:_?0:y*.04}}let u=c>=0,d=u?(c-.5)*1.62:(o++-1)*1.08,p=u?1.28:-1.3,m=u?.88:.61,v=-d*.025;return{...l,x:d,z:p,scale:m,roll:v,yaw:-d*.06,grounded:Ag,y:Wd(Ag,p,v,m)}}if(c>=0){let u=n&&i?l.f.side==="player"?1:-1:c===0?-1:1;return{...l,x:u*(n?.095:.84),y:n?-u*(i?1.46:1.135)+(i&&u<0?.1:0):0,z:.17,scale:1,yaw:-u*.05,roll:u*.026}}if(r){let u=l.f.side==="player"?1:-1,d=Math.abs(l.x)<3.3?-1:1;return n?{...l,x:d*1.23,y:-u*1.46+.27+(u<0?.1:0),z:-.22,scale:.72,yaw:-d*.07,roll:d*.025}:{...l,x:-u*1.78,y:-d*.59,z:-.22-d*.04,scale:.58,yaw:u*.1,roll:-u*.038}}let f=o%2===0?-1:1,h=Math.floor(o++/2);return{...l,x:f*(n?1.16:1.96),y:(1-h)*(n?.93:.77),z:-.22,scale:n?.35:.3,yaw:0,roll:0}})}function yl(t,e,n=!1){let i=t?.f,s=e?.f;if(!i?.classId||!s?.classId||i.mystery||s.mystery)return{top:"VS",bottom:"\u5BF9\u624B\u5F85\u63ED\u6653",active:!1};let r=n?i.side==="enemy":t.x>e.x||t.x===e.x&&t.y>e.y,a=Gi[i.classId],o=Gi[s.classId],l=ku(i.classId,s.classId),c=l+(l>1&&i.advantageBonus||0);if(n){let f=i.side!==s.side?i.side!=="player":i.key>s.key,h=f?s:i,u=f?i:s,d=ku(h.classId,u.classId),p=ku(u.classId,h.classId),m=d>1,v=p>1,g=m&&v?"\u2194":m?"\u2192":v?"\u2190":"\u2014",_=d+(m&&h.advantageBonus||0),y=p+(v&&u.advantageBonus||0);return{top:`${Gi[h.classId]} ${g} ${Gi[u.classId]}`,bottom:m&&v&&_!==y?`\xD7${_.toFixed(2)} / \xD7${y.toFixed(2)}`:`\xD7${(m?_:v?y:1).toFixed(2)}`,active:m||v}}return{top:r?o+(n?" \u2191 ":" \u2190 ")+a:a+(n?" \u2193 ":" \u2192 ")+o,bottom:(c>1?"\u514B\u5236  \xD7":"\u4F24\u5BB3  \xD7")+c.toFixed(2),active:c>1}}function vM(t){let e=new Pn(t);return e.colorSpace=on,e}function uf(t,e,n,i,s,r,a,o,l){let c=dn(t,new qd(e,n,i,2,s),r,a,o,l);return c.castShadow=!0,c.receiveShadow=!0,c}function Ug(t,e,n){let i=Wn(t,e),s=i.getContext("2d");return n(s,t,e),vM(i)}function Dg(t){return new Vt({color:t,toneMapped:!1})}function kg(t,e,n,i,s){let r=Ug(128,128,o=>{let l=o.createRadialGradient(64,64,4,64,64,62);l.addColorStop(0,"rgba(0,0,0,.9)"),l.addColorStop(.59,"rgba(0,0,0,.60)"),l.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=l,o.fillRect(0,0,128,128)}),a=dn(t,new Wt(i,s),new Vt({map:r,transparent:!0,depthWrite:!1}),e,-1.73+n*.11,n);return a.rotation.x=-Math.PI/2+.06,a.renderOrder=1,a}function vA(t,e,n,i,s,r,a,o,l){let c=new ji;[[-e/2+s,-n/2],[e/2-s,-n/2],[e/2,-n/2+s],[e/2,n/2-s],[e/2-s,n/2],[-e/2+s,n/2],[-e/2,n/2-s],[-e/2,-n/2+s]].forEach(([d,p],m)=>m?c.lineTo(d,p):c.moveTo(d,p)),c.closePath();let h=new Mr(c,{depth:i,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:2});h.translate(0,0,-i/2);let u=dn(t,h,r,a,o,l);return u.castShadow=u.receiveShadow=!0,u}function xA(t,e,n,i=2.3,s=_y(Ga,.58)){let r=new Ft;r.position.y=n,r.rotation.set(.2,-.12,0),t.add(r);let a=new Ei({color:ai,roughness:.66,metalness:.34});return uf(r,e,.22,i,.055,a,0,-.18,0),uf(r,e*.9,.22,i*.88,.038,s,0,.035,-.04),r}function Bg(t,e,n=4,i=n,s=3.9){let r=Math.floor(t/i),a=Math.ceil(n/i),o=Math.min(i,n-r*i),l=t%i-(o-1)/2;return{x:l*2.04,y:((a-1)/2-r)*s+l*.21,z:t===e?.42:-.16}}function xM(t,e,n,i){return Zy(t,e,n,i,Bg)}function yA(t,e,n){if(e){let r=new Ft;r.position.y=ff(e,n),r.rotation.x=.2,t.add(r);let{width:a,depth:o,thickness:l,top:c,cut:f}=n,h=vA(r,a,o,l,f,new Ei({color:ai,roughness:.92,metalness:0}),0,c-l/2,0);h.rotation.x=-Math.PI/2;let u=Ug(1536,608,(p,m,v)=>hf(p,m,v,e,n)),d=dn(r,new Wt(a,o),new Vt({map:u,transparent:!0,toneMapped:!1}),0,c+.022,0);return d.rotation.x=-Math.PI/2,r.userData.combatGround=!0,r}let i=xA(t,9.8,-1.72,4.4);i.scale.x=.86;let s=[[[-4.36,.16,1.62],[-3.84,.16,1.91],[3.83,.16,1.91],[4.36,.16,1.62]]];ia(i,s,It).material.toneMapped=!1,uf(i,7.7,.036,.018,.005,Dg(nn),0,-.075,2.205);for(let r=0;r<5;r++){let a=uf(i,.13,.063,.02,.005,Dg(cn),-.48+.23*r,-.17,2.21);a.rotation.z=-.26}for(let r of[-1,1])uf(i,1.18,.036,.025,.006,Dg(r<0?It:cn),r*3.04,-.14,2.21);return i}function Ng(t,e,n=!1){let i=Xa(t,e,{printWidth:t.tableWidth,fullBack:!1,deferRegistration:n});return i.userData.deskShadow=cM(i),i}function gM(t,e,n,i=[]){return n.map((s,r)=>{let o={...of(r,n.length)},l=i[r]??Ng(e,s);return Object.assign(l.userData,{card:s,index:r,slot:o,focus:0}),l.visible=!0,l.rotation.set(o.pitch,o.yaw,o.roll),l.scale.setScalar(o.scale),l.position.set(o.x,o.y,o.z),t.add(l),l})}function yM(t,e,n=[]){let i=new Ft;return{root:i,cards:gM(i,t,e,n),refill(s,r=[],a=[]){let o=new Ft;i.add(o);let l=r.map(c=>this.cards[c]??null);for(let c of this.cards)l.includes(c)||o.attach(c);return this.cards=gM(i,t,s,a.length?a:l),o}}}function MA(){let t=Wn(650,350),e=t.getContext("2d"),n=vM(t),i="";function s(r,a){let o=yl(r,a),l=o.top+o.bottom;l!==i&&(i=l,e.clearRect(0,0,650,350),e.textAlign="center",e.fillStyle=ai,e.beginPath(),e.moveTo(66,39),e.lineTo(641,39),e.lineTo(583,254),e.lineTo(8,254),e.fill(),e.strokeStyle=It,e.lineWidth=5,e.stroke(),e.fillStyle=o.active?cn:Ha,e.font="italic 900 "+(o.top==="VS"?177:95)+"px "+mM,e.fillText(o.top,326,216,560),e.fillStyle=o.active?cn:nn,e.fillRect(80,255,485,65),e.fillStyle=ai,e.font="900 40px "+mM,e.fillText(o.bottom,325,303,460),n.needsUpdate=!0)}return{map:n,update:s}}function MM(t,e,n={}){let i=new Ft,s=new Ft;i.add(s);let r=df(e,n),a=new Map,o=n.mode==="royale"&&r.length===5,l=!n.compact&&!n.homePreview,c=ep(r,n),f=l||o?yA(i,l?r:null,c):null;o&&!l&&(f.position.y=Hd.y);let h=Qd(r,n.preview&&!n.homePreview),u=n.compact||n.homePreview?null:MA();if(u){let A=dn(i,new Wt(1.67,.94),new Vt({map:u.map,transparent:!0,depthWrite:!1,toneMapped:!1}),0,.15,.14);o?(A.position.set(0,1.83,0),A.scale.setScalar(.8)):r.length>6&&(A.scale.setScalar(.67),A.position.set(0,Fg,.12))}let d=r.length>2||n.compact||n.homePreview?t.tableWidth:Math.min(1536,t.detailWidth);for(let[A,w]of r.entries()){let{f:b,x:T,y:M,z:S,roll:R,scale:k,yaw:F}=w,D=Xa(t,b,{printWidth:d,backFacing:!!b.mystery,fullBack:!1,flatFront:b.compactArtwork,compactEffects:b.compactArtwork?n.preview?"display":"battle":void 0});s.add(D),D.position.set(T,M,S),D.rotation.set(-.018,F+(b.mystery?Math.PI:0),R),D.scale.setScalar(k),D.userData.index=b.mystery?-1:A;let U=null;if(l&&f){let Me=gl(T,S);U=kg(f,Me.x,Me.z,1.9,.62),U.position.y=rr.top+.027,U.rotation.x=-Math.PI/2,D.traverse(De=>{De.castShadow=!1})}else if((n.preview||o)&&f&&!n.compact){let Me=f.worldToLocal(new G(T,f.position.y,S));U=kg(f,Me.x,Me.z,2.4*k,1.05*k),U.rotation.x=-Math.PI/2,U.position.y=.15,U.material.opacity=.29,D.traverse(De=>{De.castShadow=!1})}else f&&!n.compact&&(U=kg(s,T,S,2.1*k,1.16*k));let O=ia(D,[[[.7,.92,.068],[.51,.71,.068],[.53,.55,.068],[.32,.36,.068],[.38,.12,.068],[.15,-.02,.068]],[[.53,.55,.068],[.3,.61,.068],[.18,.53,.068]],[[-.68,-.41,.068],[-.46,-.26,.068],[-.49,-.13,.068],[-.31,-.01,.068]]],16742523,.4),j=ia(D,[ml,...ef].map(Me=>Me.map(([De,pe])=>[De,pe,.1])),nn,.78);j.visible=!1,O.visible=!1;let q=null,fe=1.085*k+Jd;h.has(b.key)&&(q=dM(h.get(b.key)),s.add(q),q.position.set(T,M+(l?0:ip(0,A,!0))-fe,S+.16)),a.set(b.key,{card:D,slot:w,shadow:U,cracks:O,ward:j,yaw:F,tag:q,tagOffset:fe,home:D.position.clone(),scale:k,angle:R,hp:b.hp||1,totalHp:b.hp||1})}let p=r.find(A=>A.f.side==="player"),m=r.find(A=>A.f.side==="enemy");u?.update(p,m);function v(A,w){for(let[b,T]of r.entries()){let{card:M,tag:S,tagOffset:R}=a.get(T.f.key);M.position.y=T.y+(n.homePreview?0:l?w?0:.025*Math.sin(A*1.55+b*2.3):ip(A,b,w)),S&&(S.position.y=M.position.y-R)}}function g(){let A=c.width*f.scale.x,w=c.depth;for(let{card:b,shadow:T}of a.values()){if(!T||!T.visible)continue;let M=b.scale.y,S=gl(b.position.x,b.position.z),R=b.position.y-M*(1.085*Math.abs(Math.cos(b.rotation.z))+.775*Math.abs(Math.sin(b.rotation.z))),k=Math.max(0,R-np(f.position.y,b.position.z)),F=1+Math.min(k,2)*.17;T.position.x=S.x/f.scale.x,T.position.z=S.z;let D=Math.max(0,Math.min(1,(A/2-.14-Math.abs(S.x))/(M*F),(w/2-.14-Math.abs(S.z))/(.45*M*F)));T.scale.set(M*F*D/f.scale.x,M*F*D,1),T.material.opacity=b.visible?.48*D/(1+k*.8):0}}let _=null;function y(A){if(!l||!A?.preview||n.preview)return;let w=dn(f,new Wt(c.width,c.depth),new Vt({map:Ug(1536,608,(b,T,M)=>hf(b,T,M,A.slots,A.layout)),transparent:!0,depthWrite:!1,toneMapped:!1}),0,rr.top+.024,0);w.rotation.x=-Math.PI/2,w.renderOrder=2,_={previous:A,overlay:w,y:f.position.y},x(0,!1)}function x(A,w){if(!_)return;let b=tp(A,w),{previous:T,overlay:M,y:S}=_;f.scale.x=Qt(T.layout.width/c.width,1,b),f.position.y=Qt(T.y,S,b),M.material.opacity=1-b;for(let R of a.values()){let k=T.slots.find(F=>F.f.id===R.slot.f.id&&R.slot.f.side==="player");k?(R.card.position.set(Qt(k.x,R.home.x,b),Qt(k.y,R.home.y,b),Qt(k.z,R.home.z,b)),R.card.scale.setScalar(Qt(k.scale,R.scale,b)),R.card.rotation.y=Qt(k.yaw,R.yaw,b),R.card.rotation.z=Qt(k.roll,R.angle,b)):(R.card.scale.setScalar(R.scale*(.88+.12*b)),R.card.visible=b>0)}b===1&&(M.removeFromParent(),M.geometry.dispose(),M.material.map.dispose(),M.material.dispose(),_=null)}return l&&g(),{root:i,board:s,floor:f,entries:a,slots:r,matchup:u?.update,floatPreview:n.preview?v:null,groundState:l?{slots:r,layout:c,y:f.position.y,preview:!!n.preview}:null,beginGroundTransition:y,updateGroundTransition:x,updateGroundShadows:l?g:null}}function _M(t){let e=Os(3549),n=184,i=[],s=new Float32Array(n),r=new Float32Array(n),a=new Float32Array(n*3),o=new Float32Array(n*3),l=new Float32Array(n),c=new Float32Array(n),f=new Ot;for(let[ie,oe,C]of[["position",a,3],["color",o,3],["scale",l,1],["shape",c,1]])f.setAttribute(ie,new Fn(oe,C).setUsage(Oi));for(let ie=0;ie<n;ie++)a[ie*3+2]=-50,i[ie]=qn();let h=new Bt({vertexShader:["attribute vec3 color; attribute float scale, shape; varying vec3 vColor; varying float vShape;","uniform float px;void main(){vColor=color;vShape=shape;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=max(.01,scale*px);}"].join(`
`),fragmentShader:["varying vec3 vColor;varying float vShape;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;","vec2 q=gl_PointCoord-.5;float angle=vShape*3.14-.65;vec2 u=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;","float blade=1.-smoothstep(.045,.135,abs(u.x+u.y*.19));float cut=1.-smoothstep(.31,.52,abs(u.y));","float dotCore=1.-smoothstep(.12,.48,abs(q.x)+abs(q.y));float a=vShape>.82?dotCore:blade*cut;","a*=1.-smoothstep(.78,1.,length(p));if(a<.0001)discard;gl_FragColor=vec4(vColor*1.85,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:vi,uniforms:{px:{value:1}}}),u=new jl(f,h);u.frustumCulled=!1,u.renderOrder=5,t.add(u);let d=0;function p(ie,oe=cn,C=44,X=1,J=0,te=null){let he=new dt(oe);for(let Fe=0;Fe<C;Fe++){let le=d++%n,I=e()*Wi,P=(.6+e()*2.9)*X,Z=i[le];if(Z.set(Math.cos(I)*P,Math.sin(I)*P+J,(e()-.12)*2.8),te){let Te=Math.atan2(te.y,te.x)+(e()-.5)*(te.spread??.92);Z.set(Math.cos(Te)*P,Math.sin(Te)*P,e()*.9)}a.set([ie.x,ie.y,ie.z+.1],le*3);let xe=e()*.62;o.set([he.r*(1-xe)+xe,he.g*(1-xe)+xe,he.b*(1-xe)+xe],le*3),l[le]=3+e()*8,c[le]=e(),s[le]=r[le]=.35+e()*.66}f.attributes.color.needsUpdate=f.attributes.shape.needsUpdate=!0}function m(ie,oe,C,X,J){p(ie,C,X,J,0,oe)}let v=new Ot().setFromPoints([qn(),qn()]),g=new os({color:It,transparent:!0,opacity:0,depthWrite:!1,blending:vi}),_=new Ma(v,g);_.frustumCulled=!1,t.add(_);let y=0,x=new Bt({uniforms:{tint:{value:new dt},life:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;void main(){","float cross=vUv.y-.5;float r=abs(cross)*2.;float flare=pow(max(0.,1.-r),3.2);float runner=fract(vUv.x*6.-life*2.5);","float stripe=exp(-61.*abs(cross-.14*sin(vUv.x*9.+life*3.)))*(.48+.52*step(.22,runner));","float ribbon=exp(-100.*abs(cross+.30-.08*vUv.x));float taper=pow(max(0.,sin(3.14159*vUv.x)),.22);float a=(flare+stripe*.83+ribbon*.62)*taper*life;","a*=smoothstep(0.,.06,min(vUv.x,1.-vUv.x))*(1.-smoothstep(.82,1.,r));","if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),flare*.8)*2.2,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:vi,side:ln}),A=new Ut(new Wt(1,1),x);A.renderOrder=4,t.add(A);let w=.38;function b(ie,oe,C,X=.3,J=.38){let te=_.geometry.attributes.position;te.setXYZ(0,ie.x,ie.y,ie.z+.12),te.setXYZ(1,oe.x,oe.y,oe.z+.12),te.needsUpdate=!0,g.color.set(C).multiplyScalar(2.2),g.opacity=1,y=w=J,A.position.lerpVectors(ie,oe,.5),A.position.z+=.14,A.rotation.z=Math.atan2(oe.y-ie.y,oe.x-ie.x),A.scale.set(Math.hypot(oe.y-ie.y,oe.x-ie.x),X,1),x.uniforms.tint.value.set(C),x.uniforms.life.value=1;let he=qn();for(let Fe=0;Fe<13;Fe++)p(he.lerpVectors(ie,oe,Fe/12),C,2,.21)}let T=[!1,!0].map(ie=>{let oe=new Ot,C=new Fn(new Float32Array(12e3*3),3).setUsage(Oi),X=new Fn(new Float32Array(12e3*4),4).setUsage(Oi);oe.setAttribute("position",C),oe.setAttribute("ink",X),oe.setDrawRange(0,0);let J=new Ut(oe,new Bt({uniforms:{inkGain:{value:ie?2.35:1}},vertexShader:`attribute vec4 ink; varying vec4 vInk;
        void main() { vInk=ink; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec4 vInk; uniform float inkGain;
        void main() { gl_FragColor=vec4(vInk.rgb * inkGain, vInk.a);
        #include <colorspace_fragment>
        }`,blending:ie?vi:As,transparent:!0,depthTest:!1,depthWrite:!1,side:ln,forceSinglePass:!0}));return J.frustumCulled=!1,J.renderOrder=ie?9:8,t.add(J),{geometry:oe,positions:C,colors:X,count:0}}),M=new dt,S=qn(),R=qn();function k(ie,oe=1,C=0,X=null){let J=X&&new un().copy(t.matrixWorld).invert().multiply(X.matrixWorld),te=Math.cos(C),he=Math.sin(C);return(Fe,le,I,P,Z=!1,xe=!1)=>{if(P<.005)return;M.set(le);let Te=T[Number(xe)];function ue(He,ze){J?S.set(He,ze,.18).applyMatrix4(J):S.set(ie.x+oe*(He*te-ze*he),ie.y+oe*(He*he+ze*te),ie.z+.31),Te.positions.setXYZ(Te.count,S.x,S.y,S.z),Te.colors.setXYZW(Te.count++,M.r,M.g,M.b,P)}for(let He=1;He<Fe.length&&!(Te.count+6>Te.positions.count);He++){let[ze,Re]=Fe[He-1],[ot,ke]=Fe[He];if(Z)He>1&&(ue(...Fe[0]),ue(ze,Re),ue(ot,ke));else{let nt=Math.hypot(ot-ze,ke-Re)||1,Je=(Re-ke)*I/(2*nt),lt=(ot-ze)*I/(2*nt);ue(ze+Je,Re+lt),ue(ze-Je,Re-lt),ue(ot+Je,ke+lt),ue(ze-Je,Re-lt),ue(ot-Je,ke-lt),ue(ot+Je,ke+lt)}}}}function F(ie,oe,C,X,J,te){if(X<=0||X>1)return;R.lerpVectors(ie,oe,X),R.z=Math.max(ie.z,oe.z);let he=Math.hypot(oe.x-ie.x,oe.y-ie.y)/Math.max(.01,te);kd(k(R,te,Math.atan2(oe.y-ie.y,oe.x-ie.x)),C,X,J,he)}let D=Array.from({length:2},()=>{let ie=new Bt({uniforms:{tint:{value:new dt},life:{value:0}},vertexShader:x.vertexShader,fragmentShader:`varying vec2 vUv;uniform vec3 tint;uniform float life;
        void main(){float x=vUv.x;float taper=max(0.,sin(3.14159*x));
        float d=abs(vUv.y-.19-.62*taper);
        float blade=1.-smoothstep(.009,.055*taper+.011,d);
        float glow=exp(-19.*d)*taper;
        float sweep=smoothstep(x-.18,x,.45+2.6*(1.-life));
        float edge=min(min(x,1.-x),min(vUv.y,1.-vUv.y));
        float a=(blade+glow*.55)*life*sweep*taper*smoothstep(0.,.06,edge);
        if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),blade)*1.8,a);}`,transparent:!0,depthWrite:!1,depthTest:!1,blending:vi}),oe=new Ut(A.geometry,ie);return oe.renderOrder=7,oe.visible=!1,t.add(oe),oe}),U=0;function O(ie,oe,C,X){let J=D[U++%D.length];J.position.copy(ie),J.position.z+=.28,J.rotation.z=oe,J.scale.set(X*1.9,X*.65,1),J.material.uniforms.tint.value.set(C),J.material.uniforms.life.value=1,J.visible=!0}let j=new Bt({uniforms:{tint:{value:new dt},life:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=(uv-.5)*1.25;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 vUv;uniform vec3 tint;uniform float life;uniform float diamond;void main(){float r=mix(length(vUv),abs(vUv.x)+abs(vUv.y),diamond)*2.;","float angle=atan(vUv.y,vUv.x);float arc=step(.27,fract(angle*1.59+life*.15));float outer=exp(-90.*abs(r-.87))*mix(.22,1.,arc);","float flare=exp(-17.*abs(r-.85));float inner=exp(-124.*abs(r-.70))*arc;","float a=life*(outer+.32*flare+inner*.62)*(1.-smoothstep(.95,1.23,r));","if(a<.0001)discard;gl_FragColor=vec4(tint*2.+.45,a);}"].join(`
`),transparent:!0,depthWrite:!1,blending:vi});j.uniforms.diamond={value:0};let q=new Ut(new Wt(1.25,1.25),j);q.renderOrder=4,t.add(q);let fe=0,Me=1,De=jc.map(ie=>{let oe=new Ot,C=[],X=(te,he)=>C.push(ie[te][0]*.105,ie[te][1]*.091,he);for(let te=1;te<ie.length-1;te++)X(0,.01),X(te,.01),X(te+1,.01),X(0,-.01),X(te+1,-.01),X(te,-.01);for(let te=0;te<ie.length;te++){let he=(te+1)%ie.length;X(te,.01),X(te,-.01),X(he,-.01),X(te,.01),X(he,-.01),X(he,.01)}oe.setAttribute("position",new Tt(C,3)),oe.computeVertexNormals();let J=new Rs(oe,new Zs({metalness:.36,roughness:.13,clearcoat:.82,clearcoatRoughness:.09,transparent:!0,opacity:.73,side:ln,depthWrite:!1,forceSinglePass:!0}),20);return J.frustumCulled=!1,J.visible=!1,t.add(J),J}),pe=[],Ie=new Un,ae=0;function ye(ie,oe){pe.length=0,ae=.88;for(let C of De){C.visible=!0;for(let X=0;X<C.count;X++){let J=e()*Wi,te=1.1+e()*4.2,he=new dt(Fd(oe,pe.length));C.setColorAt(X,he),pe.push({mesh:C,i:X,p:ie.clone().add(qn((e()-.5)*.57,(e()-.5)*.82,.22)),v:qn(Math.cos(J)*te,Math.sin(J)*te+.55,e()*1.7),r:e()*7,spin:7+e()*13,color:he,s:[.46+e()*1.4,.42+e()*.82,.52+e()*.88]})}C.instanceColor.needsUpdate=!0}}function Ye(ie,oe,C=2.4,X="ring"){j.uniforms.diamond.value=+(X==="diamond"),q.userData.flat=X==="ground",q.position.copy(ie),q.position.z+=.21,Me=C,fe=.53,j.uniforms.tint.value.set(oe)}let Ae=[];for(let ie of[It,Hn,cn]){let oe=ia(t,[ng(1.48,2.15,.09,0),ng(1.41,2.08,.08,.005)],ie,.66);oe.visible=!1,Ae.push(oe)}let Ne=0;function Be(ie,oe,C,X=It,J=!1){Ne=.48,Ae.forEach((te,he)=>{te.visible=!J||!he,te.userData.active=te.visible,te.material.color.set(he===0?X:he===1?nn:Hn),te.position.copy(ie),te.position.y+=he*.19,te.position.z+=.16+he*.02,te.rotation.z=C+he*.078,te.scale.setScalar(oe)})}function ee(ie,oe){for(let X of T){if(X.geometry.setDrawRange(0,X.count),X.count)for(let J of[X.positions,X.colors])J.clearUpdateRanges(),J.addUpdateRange(0,X.count*J.itemSize),J.needsUpdate=!0;X.count=0}for(let X of D){let J=X.material.uniforms.life;J.value=Math.max(0,J.value-ie*3.8),X.visible=J.value>0}let C=!1;for(let X=0;X<n;X++){if(s[X]<=0)continue;C=!0,s[X]-=ie;let J=i[X],te=X*3;a[te]+=J.x*ie,a[te+1]+=J.y*ie,a[te+2]+=J.z*ie,J.y-=ie*2.6,J.multiplyScalar(Math.exp(-ie*1.4)),l[X]=s[X]>0?(3+c[X]*10)*kt(s[X]/r[X]*2,0,1):0}if(C&&(f.attributes.position.needsUpdate=f.attributes.scale.needsUpdate=!0),y=Math.max(0,y-ie),g.opacity=y/w,A.visible=y>0,x.uniforms.life.value=Math.sqrt(y/w),fe=Math.max(0,fe-ie),q.visible=fe>0,q.scale.setScalar(Me*(1-(fe/.53)**2)),q.userData.flat&&(q.scale.y*=.35),j.uniforms.life.value=fe/.53,Ne=Math.max(0,Ne-ie),Ae.forEach((X,J)=>{X.visible=Ne>0&&X.userData.active,X.material.opacity=(.36+J*.12)*Ne/.48}),ae>0){ae=Math.max(0,ae-ie);for(let X of De)X.visible=ae>0,X.material.opacity=.73*Math.min(1,ae*4);for(let X of pe){X.p.addScaledVector(X.v,ie),X.v.y-=ie*3.2,Ie.position.copy(X.p);let J=.88-ae,te=X.r+J*X.spin;Ie.rotation.set(te,X.i+J*X.spin*.7,te*.63),Ie.scale.set(...X.s),Ie.updateMatrix(),X.mesh.setMatrixAt(X.i,Ie.matrix),X.mesh.setColorAt(X.i,M.copy(X.color).multiplyScalar(.6+1.54*Jc(te)))}for(let X of De)X.instanceMatrix.needsUpdate=!0,X.instanceColor.needsUpdate=!0}h.uniforms.px.value=oe}function Ee(){for(let ie of T)ie.count=0,ie.geometry.setDrawRange(0,0);for(let ie of D)ie.material.uniforms.life.value=0;s.fill(0),l.fill(0),f.attributes.scale.needsUpdate=!0,y=fe=Ne=ae=0;for(let ie of De)ie.visible=!1}return{burst:p,beam:b,shock:Ye,sparks:m,slash:O,projectile:F,inkAt:k,shatter:ye,afterimage:Be,reset:Ee,update:ee}}var zg=820,_A=Math.PI*2,Og=24,bA=8,vs=256,Ir=64,Ja,Qa,eo,to,SA=[[0,"#decfff"],[.19,"#b8a1ff"],[.39,"#f9e6b4"],[.53,"#fff7df"],[.72,"#d5baff"],[1,"#decfff"]];function pf(t,e){t.beginPath(),t.moveTo(e[0],e[1]);for(let n=2;n<e.length;n+=2)t.lineTo(e[n],e[n+1]);t.stroke()}function TM(){if(Ja)return Ja;Ja=document.createElement("canvas"),Ja.width=vs,Ja.height=Ir;let t=Ja.getContext("2d"),e=t.createLinearGradient(0,0,0,64);for(let[s,r]of[[0,"#f8e6ff"],[.06,"#9684cd"],[.17,"#36244edb"],[.46,"#48315cba"],[.69,"#2f184cbf"],[.89,"#6f518ac7"],[1,"#e1b9ee"]])e.addColorStop(s,r);t.fillStyle=e,t.fillRect(0,0,256,64);let n=t.createLinearGradient(0,0,vs,0);for(let[s,r]of SA)n.addColorStop(s,r);t.fillStyle=n,t.fillRect(0,4,vs,2),t.fillRect(0,56,vs,1.5);let i=[[10,34,22,34,34,19,34,45,45,32],[64,35,77,19,89,31,76,46,76,30],[104,39,116,25,126,25,117,39,129,39],[151,43,151,22,166,34,176,22,176,43],[201,33,212,21,224,33,212,45,206,38],[234,38,245,26]];t.lineJoin="bevel";for(let[s,r,a]of[[1.7,"#9d64ee",4],[0,n,3.3]]){t.save(),t.translate(0,s),t.strokeStyle=r,t.lineWidth=a;for(let o of i)pf(t,o);t.restore()}return Ja}var Ml=.43,Vg=-.28,fp=.397;function AM(){if(Qa)return Qa;Qa=document.createElement("canvas"),Qa.width=Qa.height=192;let t=Qa.getContext("2d");t.translate(96,96);let e=t.createRadialGradient(0,0,4,0,0,84);e.addColorStop(0,"#fff2a8bd"),e.addColorStop(.38,"#dfb5fa77"),e.addColorStop(1,"#9a61ec00"),t.fillStyle=e,t.fillRect(-96,-96,192,192),t.strokeStyle="#ffe8b2",t.lineWidth=2.8;for(let s=0;s<4;s++)pf(t,[-22,-49,0,-69,21,-49]),pf(t,[0,-71,0,-84]),t.rotate(Math.PI/2);let n=[[0,-54],[42,0],[0,54],[-42,0]],i=["#fff2ae","#b99ce6","#5f3e92","#e9ceff"];for(let s=0;s<4;s++)t.beginPath(),t.moveTo(-5,3),t.lineTo(...n[s]),t.lineTo(...n[(s+1)%4]),t.closePath(),t.fillStyle=i[s],t.fill();return t.strokeStyle="#fff4cb",t.lineWidth=3,pf(t,[0,-54,42,0,0,54,-42,0,0,-54]),t.fillStyle="#fffce6",t.shadowColor="#ffdc71",t.shadowBlur=10,t.beginPath(),t.moveTo(-5,-29),t.lineTo(1,-3),t.lineTo(18,3),t.lineTo(0,8),t.lineTo(-5,30),t.lineTo(-10,9),t.lineTo(-27,3),t.lineTo(-11,-3),t.closePath(),t.fill(),Qa}function EM(t,e){return(.93+.07*Math.cos(e*1.8))*Math.max(0,1-Math.max(0,t-.1)/.22)}function CM(){if(eo)return eo;eo=document.createElement("canvas"),eo.width=eo.height=128;let t=eo.getContext("2d");t.translate(64,64);let e=t.createRadialGradient(0,0,1,0,0,61);return e.addColorStop(0,"#fffbe8"),e.addColorStop(.14,"#ffe2acdc"),e.addColorStop(.45,"#d7aaff77"),e.addColorStop(1,"#aa7eff00"),t.fillStyle=e,t.fillRect(-64,-64,128,128),t.fillStyle="#fff4cd",t.beginPath(),t.moveTo(-62,0),t.lineTo(-6,-4),t.lineTo(0,-35),t.lineTo(4,-4),t.lineTo(62,0),t.lineTo(6,3),t.lineTo(0,35),t.lineTo(-4,3),t.closePath(),t.fill(),eo}var _l=[];for(let t of[-.49,.49])for(let e of[-1,1])_l.push({slope:t,side:e});_l.push({core:!0});function RM(t,e){let n=e%3.8/3.8,i=Math.min(1,n/.65),s=.94*(1-i*i),r=Math.sqrt(1-(s/.96)**2);for(let a of _l)if(a.core){let o=t?Math.max(0,1-Math.abs(t-.16)/.17):Math.max(0,1-Math.abs(n-.65)/.14);Object.assign(a,{x:0,y:Vg,z:fp+.012,width:.37+.4*o,height:.32+.17*o,angle:0,opacity:.18+.82*o}),t&&(a.opacity*=Math.max(0,1-t/.43))}else a.x=s*a.side,a.y=-.13+a.slope*a.x-.15*r,a.z=(a.slope>0?.38:.29)*r+.012,a.angle=Math.atan(a.slope+.15*a.x/(.96**2*r)),a.width=.24,a.height=.085,a.opacity=t?0:.93*Math.sin(Math.PI*i)**.55}function hp(t,e){return t.sealed?0:t.sealBrokenAt==null||e?1:Math.min(1,(performance.now()-t.sealBrokenAt)/zg)}function PM(){if(to)return to;to=document.createElement("canvas"),to.width=vs,to.height=Ir;let t=to.getContext("2d"),e=t.createLinearGradient(0,0,vs,Ir);for(let[n,i]of[[0,"#74579155"],[.32,"#b28ed438"],[.57,"#e1c6f424"],[.6,"#fff0da83"],[.65,"#e8caff32"],[1,"#c4acdc18"]])e.addColorStop(n,i);return t.fillStyle=e,t.fillRect(0,0,vs,Ir),t.strokeStyle="#f9e7ff96",t.lineWidth=2,t.strokeRect(1,1,vs-2,Ir-2),t.strokeStyle="#fff2ca66",t.lineWidth=1,pf(t,[0,0,vs,Ir]),to}var Gs=[];for(let t of[-.49,.49]){let e=function(n,i){let s=n*_A/Og,r=.96*Math.cos(s);return{x:r,y:-.13+t*r-.15*Math.sin(s)+i*(t>0?.12:.096),z:(t>0?.38:.29)*Math.sin(s),u:-n/Og*bA,v:i>0?0:1}};for(let n=0;n<Og;n++){let i=e(n,1),s=e(n+1,1),r=e(n+1,-1),a=e(n,-1),o=n%2?[[i,s,a],[s,r,a]]:[[i,s,r],[i,r,a]];for(let l of o){let c=new G;for(let h of l)c.add(h);c.multiplyScalar(1/3);let f=Math.hypot(c.x,c.z-fp);Gs.push({points:l,center:c,delay:Math.min(.23,f*.2),spin:Math.sin(Gs.length*2.31)*2.4})}}}var mf=Gs.length*3,wA=[[[-.83,.65,.13],[-.67,.78,.16],[-.56,.36,.2],[-.76,.23,.17]],[[.62,.23,.22],[.79,.49,.15],[.84,.14,.12],[.7,-.08,.19]],[[-.79,-.53,.16],[-.69,-.4,.2],[-.63,-.6,.23],[-.73,-.72,.17]]];for(let t of wA){let e=t.map(([n,i,s],r)=>({x:n,y:i,z:s,u:+(r===1||r===2),v:+(r>=2)}));for(let n of[[0,1,2],[0,2,3]]){let i=n.map(r=>e[r]),s=new G;for(let r of i)s.add(r);s.multiplyScalar(1/3),Gs.push({points:i,center:s,glass:!0,delay:.22,spin:Math.sin(Gs.length*2.31)*2.4})}}function IM(t,e,n){let i=.16+t.delay,s=Math.max(0,(e-i)/(1-i)),r=s*(2-s),{center:a,spin:o,points:l}=t,c=Math.sin(o*r),f=Math.cos(o*r),h=Math.cos(o*s*1.2);for(let u=0;u<3;u++){let d=l[u],p=d.x-a.x,m=d.y-a.y;n[u].set(a.x*(1+.42*r)+(p*f-m*c)*h,a.y+(a.y+.23)*.55*r-.32*s**2+p*c+m*f,d.z+a.z*.85*r+p*Math.sin(o*s))}}var gf=[new G,new G,new G],bM=new Float32Array(Gs.flatMap(t=>t.points.flatMap(e=>[e.x,e.y,e.z]))),TA=new Float32Array(Gs.flatMap(t=>t.points.flatMap(e=>[e.u,1-e.v]))),LM=t=>1-Math.max(0,(t-.36)/.64)**1.4;function DM(t,e){let n=Math.max(0,t-e.delay);return Math.min(1,n/.1)*Math.max(0,1-n/.65)}function AA(){let t=new Ot;t.setAttribute("position",new Fn(bM.slice(),3).setUsage(Oi)),t.setAttribute("uv",new Fn(TA,2));let e=new Float32Array(Gs.length*3*4).fill(1);t.setAttribute("color",new Fn(e,4).setUsage(Oi));let n=new Pn(TM());n.colorSpace=on,n.wrapS=gr;let i=new Pn(PM());i.colorSpace=on,t.addGroup(mf,bM.length/3-mf,1),t.addGroup(0,mf,0);let s=new Ut(t,[n,i].map(f=>new Vt({map:f,side:ln,transparent:!0,depthWrite:!1,toneMapped:!1})));s.renderOrder=5,s.frustumCulled=!1;let r=new Ut(t,new Vt({color:16771782,vertexColors:!0,wireframe:!0,transparent:!0,depthWrite:!1}));r.renderOrder=6,r.frustumCulled=!1;let a=new Pn(AM());a.colorSpace=on;let o=new Ut(new Wt(Ml,Ml),new Vt({map:a,transparent:!0,depthWrite:!1,toneMapped:!1}));o.position.set(0,Vg,fp),o.renderOrder=7,s.add(r,o);let l=new Pn(CM());l.colorSpace=on;let c=new Wt(1,1);for(let f of _l){let h=new Ut(c,new Vt({map:l,transparent:!0,side:ln,depthWrite:!1,toneMapped:!1,blending:vi}));h.renderOrder=8,s.add(h)}return s}function kM(t,e,n){let i=t.userData.rune;if(e>=1){i&&(i.removeFromParent(),ki(i),delete t.userData.rune);return}i||(i=t.userData.rune=AA(),t.add(i)),i.material[0].map.offset.x=n*.12;for(let c of i.material)c.opacity=LM(e);let[s,r]=i.children;r.material.opacity=EM(e,n),RM(e,n);for(let[c,f]of _l.entries()){let h=i.children[2+c];h.visible=f.opacity>.005,h.position.set(f.x,f.y,f.z),h.rotation.z=f.angle,h.scale.set(f.width,f.height,1),h.material.opacity=f.opacity}if(s.visible=e>0,!e)return;let a=i.geometry.attributes.position,o=i.geometry.attributes.color,l=0;for(let c of Gs){IM(c,e,gf);let f=DM(e,c);for(let h of gf)o.setW(l,f),a.setXYZ(l++,h.x,h.y,h.z)}a.needsUpdate=!0,o.needsUpdate=!0}var EA=[...Gs.slice(mf/3),...Gs.slice(0,mf/3)],SM,wM;function Gg(t,e,n,i,s,r){SM??=t.createPattern(TM(),"repeat"),wM??=t.createPattern(PM(),"no-repeat");let a=Math.cos(n),o=Math.sin(n);t.save(),t.scale(e/1.55,-e/1.55),t.globalAlpha*=LM(i);for(let l of EA){if(l.center.z*a>=0!==r)continue;IM(l,i,gf);for(let k of gf)k.x=k.x*a+k.z*o;let[c,f,h]=gf,[u,d,p]=l.points,m=(d.u-u.u)*vs,v=(d.v-u.v)*Ir,g=(p.u-u.u)*vs,_=(p.v-u.v)*Ir,y=m*_-v*g,x=((f.x-c.x)*_-(h.x-c.x)*v)/y,A=((f.y-c.y)*_-(h.y-c.y)*v)/y,w=(m*(h.x-c.x)-g*(f.x-c.x))/y,b=(m*(h.y-c.y)-g*(f.y-c.y))/y,T=new Path2D;T.moveTo(c.x,c.y),T.lineTo(f.x,f.y),T.lineTo(h.x,h.y),T.closePath();let M=l.glass?wM:SM,S=(u.u+(l.glass?0:s*.12))*vs,R=u.v*Ir;M.setTransform(new DOMMatrix([x,A,w,b,c.x-x*S-w*R,c.y-A*S-b*R])),t.fillStyle=M,t.fill(T),i>0&&(t.strokeStyle="rgba(255,234,198,"+DM(i,l)+")",t.lineWidth=.006,t.stroke(T))}if(r&&a>0&&(t.save(),t.globalAlpha*=EM(i,s),t.translate(fp*o,Vg),t.scale(a,-1),t.drawImage(AM(),-Ml/2,-Ml/2,Ml,Ml),t.restore()),r===a>=0){RM(i,s),t.globalCompositeOperation="lighter";for(let l of _l)l.opacity<=.005||(t.save(),t.globalAlpha*=l.opacity,t.translate(l.x*a+l.z*o,l.y),t.scale(a,1),t.rotate(l.angle),t.drawImage(CM(),-l.width/2,-l.height/2,l.width,l.height),t.restore())}t.restore()}var no={width:2.3,height:2.96},xs=Math.PI*2,$g=-1.17,up=-1.21,Yg=1.09,dp=.63,pp=14,FM=7.4,mp=[[[-14,15,0,-21,15,13],[-8,4,8,4],[0,10,0,22]],[[-14,-11,0,-22,13,-10,0,2,0,21],[-11,6,0,14,10,6]],[[-11,21,-11,-19,13,-4,-11,7],[3,4,14,17]],[[-13,-17,0,-5,13,-17],[0,-5,0,20],[-10,0,0,10,10,0]]],Hg=[],Wg=[],gp=[xs/64,-xs/46];function zM(t,e,n=!1){t.beginPath(),t.moveTo(e[0],e[1]);for(let i=2;i<e.length;i+=2)t.lineTo(e[i],e[i+1]);n&&t.closePath(),t.stroke()}function VM(t,e){t.lineJoin="bevel";for(let[n,i]of[["#aa51ff32",14],["#c28cff77",9],["#633f81",5.8],["#fff4cd",3]]){t.strokeStyle=n,t.lineWidth=i;for(let s of mp[e])zM(t,s)}}function GM(t,e,n,i){t.save(),t.translate(e,n),t.scale(i,i);let s=t.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,"#fff7d6"),s.addColorStop(.12,"#ffe9aedd"),s.addColorStop(.38,"#d98dff94"),s.addColorStop(1,"#ae65ff00"),t.fillStyle=s,t.fillRect(-1,-1,2,2),t.beginPath(),t.moveTo(-1,0),t.lineTo(-.1,-.08),t.lineTo(0,-.7),t.lineTo(.08,-.08),t.lineTo(1,0),t.lineTo(.1,.08),t.lineTo(0,.7),t.lineTo(-.08,.08),t.closePath(),t.fillStyle="#fff6db",t.fill(),t.restore()}function HM(t){if(Wg[t])return Wg[t];let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");n.translate(64,64),n.scale(2,2),VM(n,t);let i=mp[t][0];return GM(n,i[2],i[3],11),Wg[t]=e}function WM(t){if(Hg[t])return Hg[t];let e=document.createElement("canvas");e.width=e.height=1024;let n=e.getContext("2d");n.translate(512,512),n.scale(2,2);let i=t===0,s=i?237:168,r=i?183:130;n.beginPath(),n.arc(0,0,s,0,xs),n.arc(0,0,r,0,xs,!0),n.fillStyle=i?"#55386362":"#725a8429",n.fill();for(let o of[s,r]){let l=n.createRadialGradient(0,0,o-13,0,0,o+13);l.addColorStop(0,"#ab63fa00"),l.addColorStop(.4,"#c887ff66"),l.addColorStop(.5,"#ffe4c6c9"),l.addColorStop(.6,"#d59bff78"),l.addColorStop(1,"#a364ff00"),n.fillStyle=l,n.fillRect(-256,-256,512,512),n.beginPath(),n.arc(0,0,o,0,xs),n.strokeStyle="#503963",n.lineWidth=4.8,n.stroke(),n.strokeStyle=i?"#fff0be":"#f6dcff",n.lineWidth=2.6,n.stroke()}let a=i?16:8;for(let o=0;o<a;o++){n.save(),n.translate(0,-(s+r)/2);let l=i?.78:.54;n.scale(l,l),VM(n,(o+t)%mp.length),n.restore(),o%(i?4:3)===0&&GM(n,0,-(i?s:r),i?18:12),n.rotate(xs/a)}if(!i)for(let o=0;o<2;o++){for(let[l,c]of[["#59436d",4],["#dfc4eb",1.7]])n.strokeStyle=l,n.lineWidth=c,zM(n,[0,-130,112.6,65,-112.6,65],!0);n.rotate(Math.PI)}return Hg[t]=e}function qM(t,e,n){let i=e/FM+t/pp,s=i-Math.floor(i),r=e-s*FM,o=(t*7+Math.floor(i)*5)%16*xs/16+Math.PI/2+r*gp[0],l=.82*Math.sin(o);n.x=Yg*.82*Math.cos(o)+Math.sin(s*Math.PI)*.077*Math.sin(t+s*xs),n.z=dp*l*Math.sin(up);let c=$g+dp*l*Math.cos(up);n.y=c+(1.43-c)*s,n.size=.14+.052*(.5+.5*Math.sin(t*4.2)),n.roll=.22*Math.sin(o+s*xs);let f=.89+.1*Math.sin(s*xs*1.5+t);n.alpha=f*Math.min(1,s/.085)*Math.min(1,Math.max(0,(1.43-n.y)/(1.43-1.085)))}var _i={};function vp(t,e){return e?0:(t.sealBrokenAt??performance.now())/1e3}function qg(t,e){let n=(t[0]+t[2]+t[4])/3,i=(t[1]+t[3]+t[5])/3;return{points:t,x:n,y:i,spin:Math.sin(e*4.1+.7)*1.4}}var Kg=Array.from({length:16},(t,e)=>{let n=e*xs/16,i=(e+1)*xs/16;return qg([0,0,Math.cos(n),Math.sin(n),Math.cos(i),Math.sin(i)],e)}),Zg=[qg([-1,-1,1,-1,1,1],0),qg([-1,-1,1,1,-1,1],1)],XM=t=>Math.max(0,(t-.15)/.85),$M=t=>1-Math.max(0,(t-.4)/.6)**1.3;function YM(t,e,n){let i=e*(2-e),s=t.spin*i,r=Math.cos(s),a=Math.sin(s);n.a=r,n.b=a,n.c=-a,n.d=r,n.e=t.x*(1+1.1*i)-r*t.x+a*t.y,n.f=t.y*(1+1.1*i)-a*t.x-r*t.y}var qi={};function Xg(t,e,n){let i=t.attributes.position,s=0;for(let r of e){YM(r,n,qi);for(let a=0;a<6;a+=2){let o=r.points[a],l=r.points[a+1];i.setXYZ(s++,qi.a*o+qi.c*l+qi.e,qi.b*o+qi.d*l+qi.f,0)}}i.needsUpdate=!0}function UM(t){let e=new Ot;return e.setAttribute("position",new Fn(new Float32Array(t.length*9),3).setUsage(Oi)),e.setAttribute("uv",new Tt(t.flatMap(n=>n.points.map(i=>(i+1)*.5)),2)),Xg(e,t,0),e}function BM(t,e){let n=new Pn(t);return n.colorSpace=on,n.anisotropy=e,new Vt({map:n,transparent:!0,depthWrite:!1,toneMapped:!1,side:ln})}function KM(t){let e=new Ft,n=new Ft;n.position.y=$g,n.rotation.x=up,n.scale.set(Yg,dp,1),e.add(n);let i=UM(Kg),s=UM(Zg);for(let a=0;a<gp.length;a++){let o=new Ut(i,BM(WM(a),t));o.renderOrder=2+a,o.frustumCulled=!1,n.add(o)}let r=mp.map((a,o)=>BM(HM(o),t));for(let a=0;a<pp;a++){let o=r[a%r.length],l=new Ut(s,a<r.length?o:o.clone());l.renderOrder=4,l.frustumCulled=!1,e.add(l)}return e}function ZM(t,e,n){let i=$M(n),s=XM(n),r=t.children[0];s>0&&(Xg(r.children[0].geometry,Kg,s),Xg(t.children[1].geometry,Zg,s));for(let[a,o]of r.children.entries())o.rotation.z=e*gp[a],o.material.opacity=i;for(let a=0;a<pp;a++){qM(a,e,_i);let o=t.children[a+1];o.position.set(_i.x,_i.y,_i.z),o.scale.setScalar(_i.size*.5),o.rotation.z=_i.roll,o.material.opacity=_i.alpha*i}}function NM(t,e){t.save(),t.scale(1,-1),t.drawImage(e,-1,-1,2,2),t.restore()}function OM(t,e,n,i){if(!i){NM(t,e);return}for(let s of n){YM(s,i,qi),t.save(),t.transform(qi.a,qi.b,qi.c,qi.d,qi.e,qi.f);let r=s.points;t.beginPath(),t.moveTo(r[0],r[1]),t.lineTo(r[2],r[3]),t.lineTo(r[4],r[5]),t.closePath(),t.clip(),NM(t,e),t.restore()}}function jg(t,e,n,i,s,r,a){let o=Math.sin(i),l=Math.cos(i),c=XM(r),f=Math.min(e/no.width,n/no.height);if(t.save(),t.translate(e/2,n/2),t.scale(f,-f),t.globalAlpha*=$M(r),!a){t.save(),t.translate(0,$g),t.scale(Yg,dp*Math.cos(up));for(let[h,u]of gp.entries())t.save(),t.rotate(s*u),OM(t,WM(h),Kg,c),t.restore();t.restore()}for(let h=0;h<pp;h++)qM(h,s,_i),_i.x*o+_i.z*l>=0===a&&(t.save(),t.globalAlpha*=_i.alpha,t.translate(_i.x,_i.y),t.rotate(_i.roll),t.scale(_i.size*.5,_i.size*.5),OM(t,HM(h%4),Zg,c),t.restore());t.restore()}var Jg=new Map;function Xn(t,e,n,i,s,r,a=0){t.save(),t.translate(e,n),t.rotate(a),t.scale(i,s);let o=t.createRadialGradient(0,0,0,0,0,1);for(let[l,c]of r)o.addColorStop(l,c);t.fillStyle=o,t.fillRect(-1,-1,2,2),t.restore()}function vf(t){if(Jg.has(t))return Jg.get(t);let e=document.createElement("canvas");e.width=384,e.height=256;let n=e.getContext("2d");if(n.globalCompositeOperation="lighter",t==="impact"){let i=[[0,"#ffffff"],[.2,"#fffaffd8"],[.54,"#e8ddff64"],[1,"#d7cfff00"]],s=[[0,"#ffffff"],[.28,"#fffffff2"],[.66,"#fff8ff5a"],[1,"#ffffff00"]];Xn(n,192,128,152,120,i),Xn(n,192,128,191,15,s,-.07),Xn(n,192,128,98,7,s,-.92),Xn(n,192,128,48,45,s)}else if(t==="curse"){n.globalCompositeOperation="source-over";let i=[[0,"#180630e0"],[.46,"#391368a8"],[.78,"#551c914d"],[1,"#260a4700"]],s=[[0,"#4c145acc"],[.52,"#7d207c70"],[1,"#310a4400"]];Xn(n,192,242,204,56,i),Xn(n,118,232,134,48,s,-.14),Xn(n,266,232,134,48,s,.14);for(let r of[-1,1]){let a=192+r*168;Xn(n,a,142,54,130,i),Xn(n,a-18*r,206,56,74,s,r*.22),Xn(n,a-10*r,76,40,74,i,-r*.15)}Xn(n,192,10,174,24,[[0,"#300f5988"],[.65,"#3b146e38"],[1,"#20083c00"]])}else if(t==="curseGlow"){let i=[[0,"#9e5eff96"],[.44,"#7030ec4c"],[1,"#4f1db800"]],s=[[0,"#e62e8a7e"],[.48,"#a41c6438"],[1,"#68104000"]];Xn(n,192,238,172,42,i),Xn(n,192,248,128,28,s);for(let r of[-1,1]){let a=192+r*166;Xn(n,a,152,34,106,i,r*.06),Xn(n,a-12*r,196,26,62,s,r*.18),Xn(n,a-6*r,94,22,58,i,-r*.12)}}else{let i=t==="buff",s=i?cn:Hn,r=i?"#ff9a19":"#884bff",a=[[0,s+"c0"],[.43,r+"85"],[1,r+"00"]],o=[[0,i?"#fff5c5":"#ffc4fc"],[.28,s+"cb"],[1,s+"00"]];Xn(n,192,128,186,76,[[0,s+"46"],[.65,s+"24"],[1,s+"00"]]);for(let l of[-1,1]){let c=192+l*143;Xn(n,c,130,44,117,a),Xn(n,c,128,10,109,o,l*.035),Xn(n,c-l*18,142+l*12,5,66,a,l*.08),Xn(n,c+l*6,112,21,33,o)}}return Jg.set(t,e),e}function Qg(t){let e=new Pn(vf(t));return e.colorSpace=on,new Vt({map:e,transparent:!0,depthWrite:!1,blending:t==="curse"?As:vi,toneMapped:!1})}var CA=2.04,RA=1.43,xp=t=>t==="curse"||t==="curseGlow"?[1.62,2.24]:[CA,RA];function jM(t,e,n){return{y:(t==="buff"?1:-1)*(n?-.05:-.74+1.52*e),opacity:n?.6:Math.min(1,.32+e*6,(1-e)*4)}}function e1(t,e,n,i,s,r,a,o=0){if(e==="curse"){let[h,u]=xp("curse"),d=i?.85:.74+.26*Math.sin(o*5.2);t.save(),t.scale(s/1.55,r/2.17),t.globalCompositeOperation="source-over",t.globalAlpha*=a,t.drawImage(vf("curse"),-h/2,-u/2,h,u),t.globalCompositeOperation="lighter",t.globalAlpha*=d,t.drawImage(vf("curseGlow"),-h/2,-u/2,h,u),t.restore();return}let l=jM(e,n,i),[c,f]=xp(e);t.save(),t.scale(s/1.55,r/2.17),t.globalCompositeOperation="lighter",t.globalAlpha*=l.opacity,t.drawImage(vf(e),-c/2,-l.y-f/2,c,f),t.restore()}function t1(t,e,n,i,s,r=0){let a=e==="curse",o=t.userData.statusInk??={};if(a){let f=s>.005;if(!f&&!o.curse&&!o.curseGlow)return;for(let[h,u,d,p]of[["curse",7,.1,1],["curseGlow",10,.13,i?.85:.74+.26*Math.sin(r*5.2)]]){let m=o[h];if(!m){if(!f)continue;m=o[h]=new Ut(new Wt(...xp(h)),Qg(h)),t.add(m),m.renderOrder=u}m.visible=f,m.position.set(0,0,d),m.material.opacity=s*p}return}let l=o[e];l||(l=o[e]=new Ut(new Wt(...xp(e)),Qg(e)),t.add(l),l.renderOrder=12);let c=jM(e,n,i);l.visible=n<1,l.position.set(0,c.y,.12),l.material.opacity=c.opacity}function JM(t,e,n,i,s){t.save(),t.globalCompositeOperation="lighter",t.globalAlpha*=s,t.drawImage(vf("impact"),e-i/2,n-i/3,i,i*2/3),t.restore()}function QM(t,e,n,i,s,r){let a=t.impactLight;!a&&r>0&&(a=t.impactLight=new Ut(new Wt(1,2/3),Qg("impact")),a.material.depthTest=!1,a.renderOrder=18,t.board.add(a)),a&&(a.visible=r>0,a.material.opacity=r,a.position.set(e,n,i),a.scale.setScalar(s))}var yp=240,bl=145,xf=.36,yf=1.15,PA=[{start:.2,height:3.1,speed:1,drift:-.72,arc:.29,spin:-.44,restitution:.25,exitDelay:.025},{start:.36,height:3.9,speed:4,drift:.46,arc:-.43,spin:.29,restitution:.16,exitDelay:.066},{start:.245,height:4.35,speed:2,drift:.82,arc:.15,spin:.53,restitution:.22,exitDelay:0},{start:.32,height:2.85,speed:2,drift:-.32,arc:-.31,spin:-.24,restitution:.31,exitDelay:.042},{start:.43,height:4.65,speed:3,drift:-.19,arc:.18,spin:.19,restitution:.17,exitDelay:.012}];function IA(t){let{start:e,height:n,speed:i,drift:s,arc:r,spin:a,restitution:o,exitDelay:l}=t,c=Math.sqrt(i*i+2*bl*n),f=(c-i)/bl,h=e+f,u=[],d=[],p=h,m=c*o;for(let v=0;v<=Math.ceil(yf*yp);v++){let g=v/yp,_=Math.max(0,g-e),y=g-h,x=y>=0,A,w,b=Math.max(0,1-_/f);if(!x)A=n-i*_-.5*bl*_*_,w=a*b;else{for(;m>.35&&g>=p+2*m/bl;)p+=2*m/bl,m*=o;let M=g-p;A=m>.35?Math.max(0,m*M-.5*bl*M*M):0,w=-a/f/31*Math.sin(31*y)*Math.exp(-21*y)}let T=b*b;if(u.push({visible:g>=e,landed:x,distance:A,x:s*T,y:r*T,roll:w,pitch:-.42*w,yaw:.65*w,flash:x?Math.max(0,1-y/.115):0,recoil:x?Math.sin(y*42)*Math.exp(-19*y):0}),v<=Math.ceil(xf*yp)){let M=Math.max(0,g-l);d.push({x:-(1.65+s*.6)*M-4*M*M,y:(4.1+r)*M-1.9*M*M,roll:(a*4.2+.36)*M})}}return{arrival:u,departure:d}}var e_=PA.map(IA);function Sl(t,e){let n=us(t.map(r=>r.id).join("|")),i=n%4,s=n&4?1:3;return t.map((r,a)=>{if(a===e)return e_[4];let o=e_[i];return i=(i+s)%4,o})}function t_(t,e){return t[Math.min(t.length-1,Math.max(0,Math.round(e*yp)))]}var Mp=(t,e)=>t_(e.departure,t),_p=(t,e)=>t_(e.arrival,t);var ys=(t,e,n)=>Math.max(0,Math.min(1,(t-e)/(n-e))),Lr=t=>t*t*(3-2*t),io=-1.19;function bp(t,e){let n=Lr(ys(t,.02,.29)),i=ys(t,.285,.54),s=e?ys(t,.58,.815):0,r=Lr(ys(t,.8,.95)),a=Lr(ys(t,.285,.38))*(1-r),o=i*i*(2.35-1.35*i),l=Math.sin(s*Math.PI);return{charge:n,head:o,second:s,aftershock:l,release:r,strength:a,pilot:Lr(ys(t,.22,.38)),tail:.96*r*r,spread:.57+.43*Lr(ys(t,.32,.54))+.23*l,exposure:Lr(ys(t,.035,.25))*(1-r),lift:-.065*n*(1-Lr(ys(t,.285,.37)))+(.34*Lr(ys(t,.3,.49))+.11*l)*(1-Lr(ys(t,.69,.95)))}}var LA=`varying vec2 inkUV;
void main(){inkUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,DA=`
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
}`,kA=`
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
}`,FA=`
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
}`,UA=`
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
}`;function n1(t,e,{smoke:n=!0}={}){let i=Object.fromEntries(["clock","charge","head","tail","pilot","second","exposure","strength","spread","release","overdrive"].map(h=>[h,{value:0}]));i.smokeOpacity={value:Number(n)};function s(h,u=LA){return new Bt({vertexShader:u,fragmentShader:h,uniforms:i,transparent:!0,depthWrite:!1})}let r=t(new Wt(1,1),s(FA)),a=t(new ko(1,1,1,40,22,!0),s(kA,DA)),o=t(new Wt(1,1),s(UA));o.position.set(0,io,.12);let l=Array.from({length:e?3:2},(h,u)=>{let d=t(new Gr(1,.024,6,72),new Vt({color:u===1?16762880:16770967,transparent:!0,depthWrite:!1}));return d.rotation.x=1.32,d});function c(h,u,d,p){i.clock.value=h;for(let y of["charge","head","tail","pilot","second","exposure","strength","spread","release"])i[y].value=u[y];i.overdrive.value=u.aftershock;let m=(e?1.13:1)*(p?.52:1);i.smokeOpacity.value=Number(n&&!p),a.position.set(0,io,-.61),a.scale.set(m,d,.38),a.visible=u.head>.001&&u.strength>.001;let v=.68;r.position.set(0,io+(d-v)/2,-.99),r.scale.set(p?1.52:m*5.7,d+v,1),r.visible=u.exposure>.001;let g=m*(2.85*u.charge+.52*u.strength+.28*u.aftershock),_=p?Math.min(1.52,g):g;o.scale.set(_,_*.235,1),l.forEach((y,x)=>{let A=[.285,.423,.62][x],w=ys(h,A,A+(x===2?.2:.3));if(y.visible=w>0&&w<1,!y.visible)return;let b=m*(.46+.75*Math.sin(w*1.9));y.position.set(0,io+d*w*w,-.45),y.scale.set(b,b*.73,b),y.material.opacity=Math.min(1,w*8,(1-w)*5)*.86})}function f(){for(let h of[r,a,o,...l])h.visible=!1}return{draw:c,hide:f}}var i1=t=>Math.max(0,Math.min(1,t)),Ms=(t,e,n)=>i1((t-e)/(n-e)),so=t=>t*t*(3-2*t),n_=1.5,BA=1.2,i_=.3,s1=.92,r_=.95,la=t=>t.isNew??t.gain==="new",ar=t=>!!(t.didFoilUpgrade||la(t)&&t.drawnIsFoil),r1=t=>!!(t.didLimitBreak&&ar(t));function NA(t){if(r1(t))return[["cutin",s1],["double",1.68]];let e=[];return la(t)&&e.push(["new",.82]),t.didLimitBreak&&e.push(["ascend",r_]),ar(t)&&e.push(["foil",1.65]),e}function a1(t,e){let n=t.statStages,i=e==="foil";return{fromAtk:i?n.afterBreakAtk:n.beforeAtk,fromHp:i?n.afterBreakHp:n.beforeHp,toAtk:i||e==="double"?n.finalAtk:n.afterBreakAtk,toHp:i||e==="double"?n.finalHp:n.afterBreakHp}}function s_(t,e,n,i){let s=t.card,r=e==="double",a=e==="foil"||r,o=e==="ascend"||r,l=e==="new",c=e==="cutin",f=a?Ms(n,r?.24:.18,r?.84:.72)**1.75:+!t.hasFoil,h=s.statStages,{fromAtk:u,fromHp:d,toAtk:p,toHp:m}=a1(s,e),v=so(Ms(n,.3,r?.68:.74)),g=so(Ms(n,r?.68:.54,1.2)),_=a?g:o?v:0,y=r?h.afterBreakAtk:u,x=r?h.afterBreakHp:d,A=u+(y-u)*v+(p-y)*_,w=d+(x-d)*v+(m-x)*_,b=o?bp(n,s.isMaxBreakNow):null,T=l?Math.sin(Math.PI*Ms(n,0,.53)):0,M=o?Math.max(0,1-Math.abs(n-.32)/.065):0,S=so(Ms(n,.285,.35))*(1-so(Ms(n,.4,.95))),R=a?so(Ms(n,.18,.66))*(1-so(Ms(n,1.2,i))):0,k=a?Ms(n,.85,i):0,F=c?so(Ms(n,0,.24)):0;return{phase:e,t:n,length:i,sweep:f,pillar:b,impact:M,charge:F,level:s.didLimitBreak&&(!o||n<.49)?s.prevBreakLevel:s.newBreakLevel,showFoil:a?n>=(r?.68:.57):!!(s.isFoil&&!t.hasFoil),atk:Math.round(A),hp:Math.round(w),statRoll:(a||o)&&(p>u||m>d)?{atk:A,hp:w,progress:_}:null,ascend:o?Ms(n,.3,.94):0,newPulse:l?Ms(n,0,.62):0,lift:(b?.lift??0)+.23*T-.095*F,depth:.42*T+(o?.53*S-.13*b.charge*(1-S)*(1-b.release):0)+.24*R-.16*F,rock:Math.sin(k*Math.PI*2)*.4*Math.sin(Math.PI*k)**.22,push:.065*R+.045*M,shake:.026*M+(l&&["SR","SSR","UR"].includes(s.rarity)?.015*T:0),compact:t.compact,multiCard:t.multiCard}}var Sp=class{constructor({flip:e,frame:n,phase:i,settle:s,done:r}){Object.assign(this,{flip:e,frame:n,phase:i,settle:s,done:r}),this.tracks=[],this.sweeping=!1}get active(){return this.tracks.length>0}setSweeping(e){if(this.sweeping=e,e)return;let n=performance.now();for(let i of this.tracks)i.breakOnly&&!i.current&&(i.start=Math.max(i.start,(n-i.origin)/1e3))}play(e,{compact:n=!1,manual:i=!1,multiCard:s=e.length>1,reduced:r=!1,append:a=!1}={}){a||this.finish();let o=this.active,l=performance.now(),c=0,f=e.map(({card:m,index:v})=>{let g=NA(m),_=g.length===0,y=_||g.length===1&&g[0][0]==="new";return{card:m,index:v,origin:l,sequence:g,compact:n,manual:i,multiCard:s,ordinaryFlip:_,quickCascade:y,hasFoil:ar(m),cutIn:g[0]?.[0]==="cutin",breakOnly:g[0]?.[0]==="ascend",flipAt:n&&y?c++*.055:0,flipped:!1,current:null}}),h=0;for(let m of f){n&&!m.quickCascade&&(m.flipAt=(c?(c-1)*.055+.3:0)+h++*.115),m.rate=n?.6:1;let v=i||m.ordinaryFlip?0:m.hasFoil&&m.card.foilRevealMode==="reversal"?.32:.15;m.start=m.flipAt+v}let u=-1/0,d=-1/0;for(let m of this.tracks)m.finished||(m.cutIn&&(u=Math.max(u,m.origin+(m.start+s1*m.rate)*1e3)),m.current==="ascend"&&(d=Math.max(d,m.origin+(m.start+r_*m.rate*n_)*1e3)));for(let m of f)m.cutIn&&(m.start=Math.max(m.start,(Math.max(u,d)-m.origin)/1e3),u=m.origin+(m.start+s1*m.rate)*1e3);this.tracks.push(...f);for(let m of this.tracks)m.breakOnly&&!m.current&&(m.start=Math.max(m.start,(u-m.origin)/1e3));if(r){this.finish();return}if(o){for(let m of f)this.advance(m,0);return}let p=m=>{for(let v of this.tracks)v.cutIn&&this.advance(v,(m-v.origin)/1e3);for(let v of this.tracks)v.cutIn||this.advance(v,(m-v.origin)/1e3);this.tracks.every(v=>v.finished)?this.finish(!1):this.raf=requestAnimationFrame(p)};p(l)}advance(e,n){if(e.finished||n<e.flipAt)return;if(e.flipped||(e.flipped=!0,this.flip(e)),!e.sequence.length){this.settle(e),e.finished=!0;return}let i=n-e.start;if(i<0||this.sweeping&&e.breakOnly&&!e.current){this.frame(e,{...s_(e,"waiting",0),atk:e.card.statStages.beforeAtk,hp:e.card.statStages.beforeHp,level:e.card.prevBreakLevel});return}for(let[s,r]of e.sequence){let a=s==="ascend"||s==="foil",o=a||s==="double",l=r*e.rate*(a?n_:1),c=l+(o?BA+i_:0);if(i<c){let f=r*i1(i/l);e.current!==s&&(e.current=s,this.phase(e,s,l/r));let h=s_(e,s,f,r);o&&(h.statOpacity=i1((c-i)/i_)),this.frame(e,h);return}i-=c}this.settle(e),e.finished=!0}finish(e=!0){if(!this.active)return!1;cancelAnimationFrame(this.raf);for(let n of this.tracks)e&&this.flip(n,!0),n.finished||this.settle(n,e);return this.tracks=[],this.done(),!0}};var ss={width:1.65,height:2.34};function wp(){let t=0,e=0,n=0,i=.3,s=!1;return{open(r,a){t=r-a*1.45,this.select(r)},select(r){e=t,n=r,i=0,s=!1},drag(r){s=!0,t=n-r},update(r,a){a?t=n:s||(i=Math.min(.3,i+r),t=Qt(e,n,Zt(i/.3)))},slot(r){let a=r-t,o=Math.min(2,Math.abs(a));return{x:a*.67,y:-o*.032,z:-o*.44,yaw:-kt(a,-1,1)*.15,roll:-kt(a,-1,1)*.105,scale:1-o*.125}}}}function Dr(t,e,n,i,s=0){let r=Math.cos(s),a=Math.sin(s);return(o,l,c,f,h=!1,u=!1)=>{if(!(f<.005)){t.save(),t.translate(e,n),t.transform(i*r,-i*a,-i*a,-i*r,0,0),t.globalAlpha*=Math.min(1,f),t.beginPath();for(let[d,[p,m]]of o.entries())d?t.lineTo(p,m):t.moveTo(p,m);if(h)t.fillStyle=l,t.fill();else{if(t.strokeStyle=l,u){let d=t.globalAlpha;t.globalAlpha=d*.3,t.lineWidth=c+.033,t.stroke(),t.globalAlpha=d}t.lineWidth=c,t.stroke()}t.restore()}}}function OA(t,e,n,i,s,r,a,o,l,c,f,h){let{t:u,flight:d,after:p,recovery:m}=l,v=n.x-e.x,g=n.y-e.y,_=Math.atan2(g,v),y=o.cue==="melee"&&o.actorClass==="shielder",x=o.type==="dodge",A=c*(e.scale??1),w=zd({x:e.x,y:-e.y},{x:n.x,y:-n.y},A,o.cue,{x:i.x,y:-i.y,scale:c*h.scale},a);w.y*=-1;let b=Math.atan2(w.y-n.y,n.x-w.x),T=e;if(!f){let R=r.filter(Boolean);if(R.length&&u>0&&u<.7){T={x:R.reduce((j,q)=>j+q.x,0)/R.length,y:R.reduce((j,q)=>j+q.y,0)/R.length-c*.28};let O=Math.sin(Math.PI*Math.min(1,u/.7));r.forEach((j,q)=>{if(!j)return;let fe=Math.max(.55,j.scale)*c;Nd(Dr(t,j.x,j.y,fe),(T.x-j.x)/fe,(j.y-T.y)/fe,u,O,q)})}let k=c*(h.scale??1),F=y?"shield":o.type!=="burst"&&["magic","phase","reflect"].includes(o.cue)&&o.cue,D=F==="phase"&&o.casts?.some(O=>O.actor===o.actor)&&l.castProgress>=.42;if(F&&(u<vn||F==="phase"&&p<.32)){let O=Math.max(D?kt((l.castProgress-.42)/.58,0,1)*.72:0,kt((u-.02)/(pi-.02),0,1)),j=p>0?kt(1-p/.32,0,1)*(1-d*.58):1-d*.58,q=F==="phase"?O*j:(y?kt((u-pi)*12,0,1):.38*l.castProgress+.62*l.brace)*(1-d*.58),fe=o.cue==="phase"?Math.max(.62*k,Math.min(k*1.15,(a+w.y)*2.35)):A,Me=o.cue==="magic"?b:y?-.18*Math.sign(v):0;q>.01&&Dd(Dr(t,w.x,w.y,fe,Me),F,Math.max(l.castDrift,Math.min(1,u/pi)),q)}if(u<=vn&&d>0&&o.type!=="burst"&&["ranged","magic","phase","reflect"].includes(o.cue)){let O=w.x+(n.x-w.x)*d,j=w.y+(n.y-w.y)*d,q=o.cue==="phase"?k:A,fe=Math.hypot(n.x-w.x,n.y-w.y)/Math.max(.01,q);kd(Dr(t,O,j,q,b),o.cue,d,o.heavy,fe)}if((o.cue==="ranged"||o.cue==="reflect")&&u>=pi&&u<vn+.035){let O=Math.min(1,(u-pi)/(.035+vn-pi)),j=(.2+O*.52)*A;t.save(),t.globalAlpha=(1-O)*.86,t.strokeStyle=o.cue==="reflect"?Pr:sr,t.lineWidth=c*.023,t.beginPath(),t.ellipse(w.x,w.y,j,j*.61,_+Math.PI/2,0,Wi),t.stroke(),t.restore()}let U=x?i:e;if((x||o.cue==="phase")&&u>=.18&&u<.59){t.save(),t.translate(U.x,U.y),t.rotate(U.roll??-.08),t.globalAlpha=(x?.66:.36)*(1-(u-.18)/.41),t.strokeStyle=x?"#b29bff":It,t.lineWidth=c*.036;let O=c*(U.scale??1);t.strokeRect(-O*.76,-O*1.08,O*1.52,O*2.16),t.strokeStyle=nn,t.lineWidth=c*.013,t.strokeRect(-O*.71,-O*1.03,O*1.42,O*2.06),t.restore()}}let M=o.cue==="status"&&o.statusEffects?.some(R=>R.kind==="debuff");if(u<vn||p>=1||o.cue==="status"&&o.statusEffects?.length&&!M)return;if(!f&&o.ko&&m>0){zA(t,i,s,c,m,h);return}let S=o.quiet&&!(o.type==="assist"&&o.ward)&&!M?e:n;if(!f&&!x&&!M&&Od(Dr(t,S.x,S.y,c*(h.scale??1)),o,p,-_),t.save(),t.translate(S.x,S.y),t.scale(c,c),t.globalAlpha=(1-p)*(f?.42:M?.86:.94),t.strokeStyle=M?It:o.tint,t.lineWidth=.033,!x||y&&!f){let R=(x?.14:M?.26:.21)+(x||o.cue==="ranged"?.57:M?.88:.95)*p;if(t.beginPath(),(o.cue==="phase"||o.cue==="reflect")&&!o.quiet||M)for(let k of[R,R*(M?.72:.78)])t.moveTo(k,0),t.lineTo(0,k),t.lineTo(-k,0),t.lineTo(0,-k),t.closePath();else t.ellipse(0,0,R,y?R*.36:R,0,0,Wi);if(t.stroke(),M&&!f){let k=.18+.64*p;t.save(),t.rotate(.42+p*.7),t.strokeStyle=Hn,t.lineWidth=.024,t.beginPath(),t.moveTo(k,0),t.lineTo(0,k),t.lineTo(-k,0),t.lineTo(0,-k),t.closePath(),t.stroke(),t.restore()}}if(!f&&o.type==="burst"){let R=n.x-T.x,k=n.y-T.y,F=Math.hypot(R,k)/c;t.save(),t.rotate(Math.atan2(k,R));let D=t.createLinearGradient(-F,0,0,0);D.addColorStop(0,"#a977ff20"),D.addColorStop(.42,Fi),D.addColorStop(1,li),t.globalAlpha*=Math.max(0,1-p*5),t.strokeStyle=D,t.lineWidth=.23,t.beginPath(),t.moveTo(-F,0),t.lineTo(0,0),t.stroke(),t.strokeStyle="#fffad0",t.lineWidth=.055,t.beginPath(),t.moveTo(-F,0),t.lineTo(0,0),t.stroke(),t.restore()}if(!f&&!o.quiet&&o.cue==="melee"&&!y){t.save(),t.rotate(_-.54),t.scale(x?.73:1,x?.73:1);for(let R=0;R<(o.heavy&&!x?2:1);R++)t.rotate(R*1.4),t.beginPath(),t.moveTo(-.94,.17),t.quadraticCurveTo(-.18,-.64,.98,-.14),t.quadraticCurveTo(-.12,-.4,-.94,.17),t.fillStyle=R?o.edgeTint:o.tint,t.fill();t.restore()}if(!f&&(!o.quiet||o.cue==="heal"||M)){let R=M||o.cue==="phase"&&!x&&!o.quiet,k=x?5:M?14:o.shieldBroken||y||o.dotType==="mine"?24:R?20:15;for(let F=0;F<k;F++){let D=R?-Math.PI/2+Math.sin(F*3.7+p*4.2)*.72:o.cue==="heal"||o.dotType==="burn"?-Math.PI/2+Math.sin(F*4)*.48:y||o.cue==="dot"?F*2.4:_+Math.sin(F*4)*(o.cue==="ranged"?.18:.53),U=(R?.16:.13)+p*(x?.45:R?.82+F%5*.28:.76+F%5*.26);t.save(),t.rotate(D),t.translate(U,0),t.fillStyle=R?F%2?It:Hn:F%3?o.tint:o.edgeTint,t.beginPath(),t.moveTo(-.15,0),t.lineTo(.09,-.02),t.lineTo(.14,.016),t.fill(),t.restore()}}t.restore()}function zA(t,e,n,i,s,r){t.save();let a=Math.max(0,1-s/.72);for(let o=0;o<60;o++){let l=o*2.399963,c=(.31+o%11*.18)*s*2.8,f=e.x+Math.cos(l)*i*c,h=e.y+i*(Math.sin(l)*c+s**2*1.7),u=i*(.028+o%7*.009);t.save(),t.translate(f,h);let d=l+s*(o%2?36:-28),p=Jc(d+o);t.rotate(d),t.scale(1,.13+.87*Math.abs(Math.cos(d+o))),t.beginPath();let m=jc[o%jc.length];t.moveTo(m[0][0]*u,m[0][1]*u);for(let[v,g]of m.slice(1))t.lineTo(v*u,g*u);t.closePath(),t.globalAlpha=a*(.28+.47*p),t.fillStyle=Fd(r,o),t.fill(),t.globalAlpha=a*(.51+.43*p),t.strokeStyle=p>.38?"#ffffff":Rr,t.lineWidth=i*.008,t.stroke(),t.restore()}if(s<.7)for(let o=1;o<=12;o++){let l=.012*o,c=Math.max(0,s-l)/s;t.globalAlpha=(1-o/13)*(1-s/.7)*(.52+.48*Jc(s*30+o)),t.fillStyle=o%3?Id:"#ffffff";let f=e.x+(n.x-e.x)*c+Math.sin(o*7)*i*.19,h=e.y+(n.y-e.y)*c+Math.cos(o*9)*i*.15;t.beginPath(),t.moveTo(f-i*.02,h),t.lineTo(f+i*.024,h-i*.01),t.lineTo(f+i*.013,h+i*.013),t.fill()}t.restore()}function VA(t,e,n,i,s,r,a,o,l){let c=o?i*2.08:n+i*.36,f=i*(a?.72:.64)*(o?.48:1);if(t.save(),t.translate(e,n),l&&!o){let d=t.createRadialGradient(0,0,0,0,0,f*2.6);d.addColorStop(0,"#17122bc7"),d.addColorStop(.55,"#17122ba6"),d.addColorStop(1,"#17122b00"),t.save(),t.translate(0,-c*.52),t.scale(1,c/(f*2.6)),t.globalAlpha=r.exposure*(.5+.5*r.strength),t.fillStyle=d,t.fillRect(-f*2.6,-f*2.6,f*5.2,f*5.2),t.restore()}let h=c*r.head,u=c*r.tail;if(t.globalAlpha=r.exposure,t.strokeStyle="#fff4a4",t.lineWidth=Math.max(1,i*.009),t.beginPath(),t.moveTo(0,-u),t.lineTo(0,-c*r.pilot),t.stroke(),h>u&&r.strength>.001){let d=f*r.spread,p=t.createLinearGradient(-d,0,d,0),m=[[0,"#6d38ff00"],[.045,"#8a5cff38"],[.15,"#ffb80068"],[.37,"#ffcf7359"],[.48,"#ffebadcc"],[.52,"#fffdf0dc"],[.64,"#ffde9577"],[.84,"#fbb54044"],[.95,"#6d38ff2e"],[1,"#6d38ff00"]];for(let[v,g]of m)p.addColorStop(v,g);t.save(),t.beginPath(),t.moveTo(-d,-u),t.lineTo(-d,-Math.max(u,h*.84)),t.quadraticCurveTo(-d*.92,-h*.94,0,-h),t.quadraticCurveTo(d*.92,-h*.94,d,-Math.max(u,h*.84)),t.lineTo(d,-u),t.closePath(),t.clip(),t.globalAlpha=r.strength,t.fillStyle=p,t.fillRect(-d,-h,d*2,h-u),t.strokeStyle="#fff6cbb3",t.lineWidth=Math.max(1,i*.025);for(let v of[0,Math.PI]){t.beginPath();for(let g=0;g<=32;g++){let _=u+(h-u)*g/32,y=d*.92*Math.sin(_/c*9-s*14+v);g===0?t.moveTo(y,-_):t.lineTo(y,-_)}t.stroke()}t.strokeStyle="#fff4b5",t.lineWidth=i*.012;for(let v=0;v<9;v++){let g=(v/9+s*2.9)%1,_=d*Math.sin(v*2.4+g*3);t.beginPath(),t.moveTo(_,-h*g),t.lineTo(_+d*.035,-h*g+i*.32),t.stroke()}t.restore()}if(r.aftershock>.001){t.globalAlpha=r.aftershock,t.strokeStyle="#fff4bc",t.lineWidth=Math.max(1,i*.022);for(let d of[-1,1]){t.beginPath(),t.moveTo(d*f*.46,0);for(let p=1;p<=14;p++){let m=r.second*p/14;t.lineTo(d*f*(.46+1.06*Math.pow(m,.73)),-c*m)}t.stroke()}}t.strokeStyle="#ffdc6a",t.lineWidth=Math.max(1,i*.01),t.globalAlpha=r.exposure;for(let d of[.77,1,1.38])t.beginPath(),t.ellipse(0,0,d*f*r.charge,d*f*.205*r.charge,0,0,Math.PI*2),t.stroke();for(let d of a?[.285,.423,.58]:[.285,.423]){let p=kt((s-d)/(d===.58?.2:.3),0,1);if(p<=0||p>=1)continue;t.globalAlpha=Math.sin(p*Math.PI),t.strokeStyle=d===.423?cn:"#fff4b3";let m=f*(.46+.75*Math.sin(p*1.9));t.beginPath(),t.ellipse(0,-c*p*p,m,m*.19,0,0,Math.PI*2),t.stroke()}for(let[d,p]of["#ffdb68","#8f5cff"].entries()){let m=kt((s-.285-d*.035)/.43,0,1);if(m===0||m===1)continue;let v=f*Math.sqrt(m)*(o?1.4:1.8+.3*d),g=-i*.68;t.globalAlpha=(1-m)*.86,t.strokeStyle=p,t.beginPath(),t.moveTo(-v,g),t.lineTo(0,g-v),t.lineTo(v,g),t.lineTo(0,g+v),t.closePath(),t.stroke()}t.restore()}function GA(t,e,n,i,s,{phase:r,t:a,charge:o,multiCard:l}){let c=r==="new",f=r==="cutin",d=kt((a-(c||f?.035:r==="double"?.32:.48))/(c?.65:f?.885:1.08),0,1);if(d===0||d===1||r==="ascend"||r==="waiting")return;let p=c?["#ffe64d","#ccff00","#8f5cff","#fff9c7"]:["#ffc971","#ff83cc","#b899ff","#f8fbff"];t.save(),t.translate(e,n),l&&t.scale(c?.49:.45,c?.54:.65),t.globalAlpha=Math.sin(d*Math.PI)**.65;let m=i*(.47+.31*Math.sqrt(d)),v=c?20+s*3:f?18:28;for(let g=0;g<v;g++){let _=g*37%101/101,y=g*2.39996+(f?o*2+a*3:0),x=f?i*(.81-.37*d)*(.6+.5*_):m*(.75+.65*_),A=f?i*(.6-_*.77):c?0:(g%2?1:-1)*i*.24*d;cs(t,Math.cos(y)*x+A*.35,Math.sin(y)*x*1.26+A,i*(.014+.028*_),p[g%4])}if(t.lineWidth=Math.max(1,i*.012),c){let g=m*1.4,_=m*.15;t.strokeStyle=p[0],t.shadowColor=p[2],t.shadowBlur=i*.06,t.beginPath(),t.moveTo(-m+_,-g),t.lineTo(m-_,-g),t.lineTo(m,-g+_),t.lineTo(m,g-_),t.lineTo(m-_,g),t.lineTo(-m+_,g),t.lineTo(-m,g-_),t.lineTo(-m,-g+_),t.closePath(),t.stroke()}else{let g=t.createLinearGradient(-m,m,m,-m);p.forEach((_,y)=>g.addColorStop(y/3,_)),t.strokeStyle=g,t.beginPath(),t.ellipse(0,f?i*.68:0,m*.91,m*(f?.19:.89),0,0,Wi),t.stroke(),f||cs(t,0,0,m*.51*(1-d),"#fff7e5")}t.restore()}function o1(t,e,n){let i=t.getContext("2d"),s="",r=null,a=0,o=0,l=0,c=0,f=0,h=[],u=[],d=[],p=0,m=null,v=new Set,g=!1,_=0,y=-1,x=[],A=new Map,w=null,b=null,T=null,M=[],S=[],R=new Map,k=new Map,F=[],D=[],U,O,j=0,q,fe,Me,De,pe=0,Ie=new Map,ae=new Map,ye=wp(),Ye=!1,Ae=0,Ne=0,Be=0,ee=0,Ee=!1,ie=null,oe=!1,C=!1,X=!1,J=null,te=null,he=null,Fe=null,le=new Set,I=new Map,P=re=>re?.rock??0,Z=(re=!1)=>{if(T=null,!re&&O){for(let we of O.sheets)we?.dispose();O=null}A.clear(),le.clear(),I.clear();for(let we of F)we.sheet.dispose();F=[],g=!1;for(let we of u)we?.dispose();u=[],fe=null,h=[]};function xe(re,we){if(O?.mode!==re||O.key!==we)return!1;let Pe=O;return O=null,Z(),u=Pe.sheets,!0}function Te(re,we,Pe,ge,be,rt=0){if(ge<=0||Pe===4)return;i.save(),i.translate(-re/2,-we/2),i.scale(re/640,we/896),i.save(),yi(i,640,896,ge);let et=Pe===1?i.createLinearGradient(0,896,640,0):i.createLinearGradient(0,0,640,896);if(Pe===3)et.addColorStop(0,"#c2b9dd"),et.addColorStop(.5,"#fff8e8"),et.addColorStop(1,"#a9dce8");else if(Pe===1){let tt=kt(.5-rt*.45,.16,.84);et.addColorStop(tt-.12,"#9fbbdc30"),et.addColorStop(tt,"#cad9ee"),et.addColorStop(tt+.12,"#b4a7d630")}else et.addColorStop(0,"#bde9fd"),et.addColorStop(.51,"#fff3cb"),et.addColorStop(1,"#edccff");let bt=Pe===3?.28:Pe===1?.58:.34;i.globalAlpha=be&&Pe!==1?.62+.25*Math.sin(o*3):bt,i.strokeStyle=et,i.lineWidth=Pe===1?1.6:be?3.5:Pe===3?1.8:2.2;let Qe=Pe===2||Pe===3;if(Qe?q2(i,Pe,et):i.strokeRect(9,9,622,878),i.globalAlpha=1,Pe===3){let tt=["#d8f4ff","#f3e8ff","#ffeec8","#ffd8f0"];for(let sn=0;sn<18;sn++){let St=72+sn*211%496,xt=108+sn*277%680,E=.5+.5*Math.cos(sn*2.7+o*1.3),V=.9+1.6*E;i.globalAlpha=.14+.32*E**3,cs(i,St,xt,V,tt[sn%tt.length])}}if(be&&Pe!==1)for(let[tt,sn]of[[29,35],[611,35],[29,861],[611,861]])i.globalAlpha=.6+.31*Math.sin(o*3+sn+tt),cs(i,tt,sn,13,et);i.restore(),!Qe&&Pe!==1&&jo(i,640,896,ge),i.restore()}function ue(re,we,Pe,ge,be,rt=0,et=null,bt=null,Qe=1,tt=0,sn=0,St){if(s==="binder"&&fM(i,we,Pe,ge,be,rt),i.save(),i.translate(we,Pe),i.rotate(rt),i.shadowColor=s==="binder"||s==="arena"&&(oe||te)?"transparent":"#02070fbb",i.shadowBlur=Math.abs(ge)*(s==="binder"?.035:.07),i.shadowOffsetY=be*(s==="binder"?.012:.035),re.drawPaper&&et?(i.fillStyle="#15171a",i.fillRect(-ge/2,-be/2,ge,be),i.shadowColor="transparent",i.translate(-ge/2,-be/2),i.scale(ge/640,be/896),St?.multiCard&&(i.beginPath(),i.rect(0,0,640,896),i.clip()),re.drawPaper(i,tt,sn,o,Qe,St)):i.drawImage(re.canvas,-ge/2,-be/2,ge,be),bt&&!bt.mystery){i.shadowColor="transparent",St?.multiCard&&(i.beginPath(),i.rect(-ge/2,-be/2,ge,be),i.clip());let E=bn(bt);T0(i,ge,be,E,0,0,o,bt.isFoil?Qe:0),bt.isFoil&&Te(ge,be,E,Qe,ar(bt)&&bt.foilRevealMode==="direct")}let xt=St?.newPulse;if(et&&xt>0&&xt<1){i.restore(),i.save(),i.translate(we,Pe),i.rotate(rt);let E=i.createLinearGradient(-ge/2,be/2,ge/2,-be/2),V=(Q,H)=>E.addColorStop(kt(xt+Q,0,1),H);V(-.15,"#fff8bf00"),V(-.045,"#fff19669"),V(0,"#f4faffb2"),V(.12,"#fff8bf00"),i.globalAlpha=Math.sin(xt*Math.PI),i.fillStyle=E,i.fillRect(-ge/2,-be/2,ge,be),i.strokeStyle="#ffef9b",i.lineWidth=Math.max(1,ge*.012),i.strokeRect(-ge/2+i.lineWidth,-be/2+i.lineWidth,ge-2*i.lineWidth,be-2*i.lineWidth)}i.restore(),s==="binder"&&hM(i,we,Pe,ge,be,rt,et?.rarity!=="N")}function He(re,we,Pe){i.translate(re,we),i.rotate(Pe)}function ze(re,we,Pe,ge,be,rt,et,bt){let Qe=Math.round(mt*re.height);i.save(),He(we,Pe,rt),i.drawImage(re,0,Qe,re.width,re.height-Qe,-ge/2,(mt-.5)*be,ge,(1-mt)*be),i.save();let tt=et.progress*ge,sn=et.direction>0?-ge/2:ge/2-tt,St=(mt-.5)*be;i.beginPath(),i.rect(sn,St,tt,be*.12),i.clip(),i.translate(sn+tt*(et.direction>0?.82:.18),St),i.scale(ge*.26,ge*.065);let xt=ra(et.rank).rim,E=i.createRadialGradient(0,0,0,0,0,1);E.addColorStop(0,xt),E.addColorStop(.35,xt+"70"),E.addColorStop(1,xt+"00"),i.globalCompositeOperation="screen",i.globalAlpha*=et.strength*pl(et.exit)*Math.min(1,.8+Rd(et,bt)),i.fillStyle=E,i.fillRect(-1,0,2,1),i.restore();let V=Cd(et,bt);if(V){i.beginPath(),i.rect(-ge/2,St,ge,(1-mt)*be),i.clip(),i.globalCompositeOperation="screen",i.globalAlpha*=V.power*.92;for(let Ce of[-1,1]){i.save(),i.translate(Ce*V.offset*ge,St+V.drop*ge),i.rotate(-Ce*.42),i.scale(ge*.12,ge*.38);let L=Ce<0?"#14dcff":"#f32bff",N=i.createRadialGradient(0,0,0,0,0,1);N.addColorStop(0,"#fffbef"),N.addColorStop(.14,L),N.addColorStop(.5,L+"80"),N.addColorStop(1,L+"00"),i.fillStyle=N,i.fillRect(-1,-1,2,2),i.restore()}}i.restore(),i.save();let Q=qc(et.exit,bt).strip;i.globalAlpha*=1-Q,i.translate(we,Pe),i.rotate(rt),i.translate(et.direction*Q*ge*.75,-Q*ge*1.2);let H=Wc*3,B=mt*be,se=ge/H;for(let Ce=0;Ce<H;Ce++){let L=(Ce+.5)/H,{offset:N,rise:z,sin:ce,cos:ve}=fd(L,et);i.save(),i.transform(ve,ce,-ce,ve,(L-.5+N)*ge,(mt-.5)*be-z*ge);let me=-se/2,qe=se+.45;i.drawImage(re,Ce*re.width/H,0,re.width/H,Qe,me,-B,qe,B),z>0&&(i.fillStyle=`rgba(29, 15, 56, ${.38*Math.abs(ce)})`,i.fillRect(me,-B,qe,B),i.fillStyle=nn,i.fillRect(me,0,qe,.6+Math.abs(ce)*.9)),i.restore()}i.restore()}function Re(re,we,Pe){i.beginPath(),re.forEach(([ge,be],rt)=>rt?i.lineTo(ge,be):i.moveTo(ge,be)),i.closePath(),i.fillStyle=we,i.fill(),Pe&&(i.strokeStyle=Pe,i.lineWidth=1.5,i.stroke())}function ot(re,we){Re([[re*.08,we*.74],[re*.88,we*.69],[re*.98,we*.87],[re*.16,we*.94]],Ga,It),Re([[re*.16,we*.94],[re*.98,we*.87],[re*.98,we*.89],[re*.16,we*.96]],ai),Re([[re*.18,we*.9],[re*.71,we*.86],[re*.7,we*.865],[re*.18,we*.906]],cn)}function ke(re,we,Pe,ge,be,rt,et){i.save(),i.translate(re,we),i.rotate(be),i.globalAlpha=rt;let bt=1-rt;for(let Qe of[-1,1])for(let tt of[-1,1]){let sn=Qe*Pe,St=tt*ge;i.strokeStyle=Qe===tt?cn:It,i.lineWidth=Math.max(1.5,Pe*(et?.023:.014)),i.beginPath(),i.moveTo(sn*(.47+.08*bt),St*(.46+.06*bt)),i.lineTo(sn*(et?.72:.61),St*.59),i.stroke()}i.restore()}function nt(re,we,Pe){let ge=[];if(re){let be=Sl(d,s==="binder"?Math.floor(d.length/2):0);for(let{index:rt}of D){let et=h[rt];!et||!u[rt]||(ge.push({card:d[rt],sheet:u[rt],box:et,track:be[rt],mounted:!1,index:rt}),u[rt]=null)}}Z(),F=ge,g=re&&Sl(we,Pe)}function Je(re,we){if(F.length)for(let Pe of F){if(!!Pe.mounted!==we)continue;let ge=Mp(a,Pe.track),[be,rt,et,bt,,Qe]=Pe.box;ue(Pe.sheet,be+ge.x*re,rt-ge.y*re,et,bt,Qe-ge.roll,Pe.card)}}function lt(re,we=0,Pe){xe("binder",Pe)||(nt(s==="binder"&&we!==_,re,Math.floor(re.length/2)),u=re.map(ge=>ge?e.sheet("front",ge,e.tableWidth):null)),U=Pe,_=we,y=-1,a=0,s="binder",d=re,D=re.map((ge,be)=>({index:be,z:of(be,re.length).z})),D.sort((ge,be)=>ge.z-be.z)}function st(re,we,Pe=0,ge){xe("carousel",ge)||(nt(s==="carousel"&&Pe!==0,re,0),u=re.map(be=>e.sheet(n.matches?"flat-front":bn(be)===1||bn(be)===0&&be.isFoil?"inspect-front":"front",be,e.tableWidth))),U=ge,s="carousel",a=0,d=re,ye.open(we,0)}let gt=!1;function wt(re,we=[],Pe=!1){Z(),gt=Pe;let ge=Number(re)||1;s="pack",a=0,j=0,u=[ge,...we].map(be=>e.sheet("pack",{seriesId:be},n.matches?512:1024))}let mt=1-Mi,$=-.04;function $e(re,we){let Pe=gt?Math.min(we*.86,re*(u.length>1?.95:1.15)):Math.min(we*.77,re*(u.length>1?.79:.97));return{pw:Pe*2/3,ph:Pe}}function _e(re,we){let{pitch:Pe,yaw:ge,roll:be,bob:rt,inspection:et,free:bt}=q,{pw:Qe,ph:tt}=$e(re,we),sn=1+et*.14;return{x:re/2,y:we/2-rt*tt/es,pw:Qe*sn*Math.cos(ge),ph:tt*sn*Math.cos(Pe),angle:-be+j*bt}}function Le(re,we){if(s!=="pack")return null;let{x:Pe,y:ge,pw:be,ph:rt,angle:et}=_e(re,we),bt=(Qe,tt)=>[Pe+Qe*Math.cos(et)-tt*Math.sin(et),ge+Qe*Math.sin(et)+tt*Math.cos(et)];return od(bt(-be/2,(mt-.5)*rt),bt(be/2,(mt-.5)*rt),bt(0,-rt/2),bt(0,rt/2))}function it(re,we,Pe){s==="shop"&&d.length===we.length&&d.every((be,rt)=>be.id===we[rt].id&&be.coverRevision===we[rt].coverRevision)||(Z(),Me=_g(we,re),u=we.map(({id:be})=>e.sheet("pack",{seriesId:be},768))),Me.select(re),s="shop",De=Pe,d=we}let We=null;function Dt(re,we){let Pe=h[we??d.findIndex(be=>be.id===re)];if(We=null,!Pe||!["binder","carousel","reveal"].includes(s))return;let ge=t.getBoundingClientRect();We=[ge.left+Pe[0],ge.top+Pe[1],Pe[2]]}function en(re,we=1,Pe=!1,ge=!1,be){let rt=s==="inspect"&&d[0]?.id===re.id,et=null;ge&&s==="inspect"&&t.width&&t.height&&((d[0]?.sealed||d[0]?.sealBrokenAt!=null)&&Bn(t.clientWidth,t.clientHeight,0,!1,null,null,!0),et=document.createElement("canvas"),et.width=t.width,et.height=t.height,et.getContext("2d").drawImage(t,0,0));let bt=rt&&re.isFoil&&!d[0]?.isFoil&&we===0;if((s==="binder"||s==="carousel")&&(O={mode:s,sheets:u,key:U},u=[]),Z(!0),T=et,b=We,We=null,b){let Qe=t.getBoundingClientRect();b[0]-=Qe.left,b[1]-=Qe.top}s="inspect",Ye=Pe,d=[re],M=[we],a=0,u=[be??e.sheet("inspect-front",re,e.detailWidth),e.sheet("back",re,Math.min(e.detailWidth,2048))],!rt||ge?(l=f=0,ge&&(c=0)):bt&&(c=0,l=f=Math.round(l/Wi)*Wi)}function Cn(re,we,Pe=[],ge=!1,be=we.at(-1)??0){let rt=s==="reveal"&&d.length===re.length&&d.every((et,bt)=>et.id===re[bt]?.id);Z(),s="reveal",d=re,rt||(a=0,S=[]);for(let et of we)le.add(et);Ee=ge,ge&&ye.open(be,0),M=Pe.slice(),u=[...re.map((et,bt)=>n.matches&&ge&&!le.has(bt)?null:zt(et)),...re.map(et=>e.sheet("back",et,e.tableWidth))]}function zt(re){let we=re.isFoil||re.didLimitBreak,Pe=n.matches?we?"flat-reveal-front":"flat-front":we?"inspect-front":"front";return e.sheet(Pe,re.didLimitBreak?{...re,revealInk:!0}:re,e.tableWidth)}function xn(re,we={}){let Pe=s==="arena"&&oe&&te?{print:te,layout:he,slots:x,y:ff(x,he)}:null;if(Z(),s="arena",oe=!!we.preview,C=!!we.homePreview,X=!!we.portraitPreview,J=we.relayFormation,a=0,d=re,v=new Set,k.clear(),m=null,x=df(re,we),te=null,he=ep(x,we),Fe=null,!we.compact&&!C&&(te=document.createElement("canvas"),te.width=1536,te.height=608,hf(te.getContext("2d"),1536,608,x,he),oe||(Fe=Pe)),A=Qd(x,oe&&!C),ie=we.compact?{pair:["player","enemy"].map(ge=>re.find(be=>be.side===ge)?.key)}:null,R.clear(),!we.preview)for(let ge of rp(re,we.mode))$n(ge);w=yl(x.find(ge=>ge.f.side==="player"),x.find(ge=>ge.f.side==="enemy")),u=x.map(({f:ge})=>e.sheet(ge.mystery?"hidden":n.matches?"flat-front":"front",ge,e.tableWidth))}function fi(re){k.set(re.actor,{hp:re.actorHp,shield:re.actorShield}),k.set(re.target,{hp:re.hp,shield:re.shield}),re.ko&&v.add(re.target)}function Si(re){ie&&!J&&re.some(we=>!ie.pair.includes(we))&&(ie.pair=re,ie.seats=null),w=yl(...re.map(we=>x.find(Pe=>Pe.f.key===we)))}function lr(re,we){let Pe=new Map;m={event:re,clock:we,backs:Pe};let ge=x.find(({f:et})=>et.key===re.actor),be=x.find(({f:et})=>et.key===re.target),rt=new Set((re.casts||[]).filter(et=>et.gamble).map(et=>et.actor));re.ko&&rt.add(re.target);for(let et of rt){let bt=x.findIndex(({f:tt})=>tt.key===et);if(bt<0)continue;let Qe=x.length+bt;Pe.set(et,u[Qe]??=e.sheet("back",x[bt].f,e.tableWidth))}Si(re.matchupPair),re.shieldBefore!==void 0&&k.set(re.target,{...k.get(re.target),shield:re.shieldBefore}),$n(ge?.f),$n(be?.f)}function $n(re){re?.isFoil&&!re.mystery&&!R.has(re.key)&&R.set(re.key,a)}function Bn(re,we,Pe,ge,be=null,rt=null,et=!1){let bt=t.width/(r?.width??re),Qe=re,tt=we;i.setTransform(bt,0,0,bt,0,0),i.imageSmoothingQuality="high",i.clearRect(0,0,t.width/bt,t.height/bt),r&&i.translate(r.left,r.top),a+=Pe,o=ge?0:a;let sn=ge?1:1-Math.exp(-Pe*12);if(Ae+=((ge?0:Be)-Ae)*sn,Ne+=((ge?0:ee)-Ne)*sn,h=[],a>=(s==="binder"?Xd:xf)||ge){for(let St of F)St.sheet.dispose();F=[]}if((a>=(s==="binder"?$d:yf)||ge)&&(g=!1),s==="binder"){let St=lf(d.length),xt=Math.min(Qe/St.width,tt/St.height);for(let E of F){let[V,Q,H,B,,se]=E.box,Ce=Kd(a,{x:(V-Qe/2)/xt,y:(tt/2-Q)/xt,roll:-se},E.index);ue(E.sheet,Qe/2+Ce.x*xt,tt/2-Ce.y*xt,H,B,-Ce.roll,E.card)}for(let{index:E}of D){let V=of(E,d.length),Q=g?Zd(a,V,E,d.length):V;if(Q.visible===!1)continue;let H=!g&&y===E&&!ge?1:0,B=Yd({...V,...Q},H),se=B.scale,Ce=Qe/2+B.x*xt,L=tt/2-B.y*xt,N=se*xt*1.55*Math.cos(V.yaw),z=se*xt*2.17*Math.cos(V.pitch),ce=-B.roll;ue(u[E],Ce,L,N,z,ce,d[E],null,1,V.yaw,V.pitch),h[E]=[Ce,L,N,z,void 0,ce]}}else if(s==="carousel"){Je(tt,!1),ye.update(Pe,ge);let St=Math.min(Qe/ss.width,tt/ss.height);D=d.map((xt,E)=>{let V=ye.slot(E),Q=g&&_p(a,g[E]);return{...V,index:E,drop:Q,z:V.z+vl.z*(Q?.distance||0)}}).sort((xt,E)=>xt.z-E.z);for(let xt of D){let{index:E,scale:V,drop:Q}=xt;if(Q&&!Q.visible)continue;let H=(Q?.distance||0)*St,B=Qe/2+(xt.x+(Q?.x||0))*St+vl.x*H,se=tt/2-(xt.y+(Q?.y||0))*St-vl.y*H,Ce=xt.yaw+Ae+(Q?.yaw||0),L=Ne+(Q?.pitch||0),N=1.55*V*St*Math.cos(Ce),z=2.17*V*St*Math.cos(L);if(B+N/2<0||B-N/2>Qe)continue;let ce=-xt.roll+Ae*.1-(Q?.roll||0);Q?.flash>0&&ke(B,se,N,z,ce,Q.flash,E===0),ue(u[E],B,se,N,z,ce,d[E],null,1,Ce,L),h[E]=[B,se,N,z,void 0,ce]}}else if(s==="shop"){let{columns:St,pitch:xt}=De,E=Math.min(Qe/De.width,tt/De.height);Me.update(Pe,ge);for(let V=0;V<De.rows;V++){let Q=Ed(V,d.length,St,xt),H=Q.width*E,B=tt/2-(Q.y-pe)*E;if(!(B<-E||B>tt+E)){i.save(),i.translate(Qe/2,B),i.rotate(-Math.atan(Mg)),Re([[-H/2+.14*E,-.22*E],[H/2-.14*E,-.22*E],[H/2,.12*E],[H/2-.14*E,.25*E],[-H/2+.14*E,.25*E],[-H/2,.12*E]],"#302441");for(let se=0;se<Q.size;se++){let Ce=(se-(Q.size-1)/2)*2.04*E;i.save(),i.translate(Ce+.07*E,0),i.scale(.96*E,.18*E);let L=i.createRadialGradient(0,0,.05,0,0,1);L.addColorStop(0,"#100c1eb0"),L.addColorStop(.4,"#100c1e60"),L.addColorStop(1,"#100c1e00"),i.fillStyle=L,i.fillRect(-1,-1,2,2),i.restore()}Re([[-H/2+.14*E,.25*E],[H/2-.14*E,.25*E],[H/2-.14*E,.37*E],[-H/2+.14*E,.37*E]],It),i.fillStyle="#fff000",i.fillRect(-H/2+.14*E,.25*E,H-.28*E,.018*E);for(let se=0;se<Q.size;se++){let{amount:Ce,pulse:L}=Me.entries[V*St+se],N=.61*(1+.24*L);i.globalAlpha=Math.max(Ce,L),i.fillRect(((se-(Q.size-1)/2)*2.04-N)*E,.265*E,2*N*E,.09*E)}i.restore()}}u.forEach((V,Q)=>{let H=Bg(Q,-1,d.length,St,xt),B=Me.entries[Q],{lift:se,scale:Ce,rimScale:L,rimOpacity:N}=bg(De,B),z=Qe/2+H.x*E,ce=tt/2-(H.y+se-pe)*E,ve=2.55*Ce/.81*E;if(ce<-ve/2||ce>tt+ve/2)return;let me=ve*2/3,qe=.085;if(N>0){let Ve=Math.max(2,.06*E),Ge=(me+.23*E)*L,vt=(ve+.23*E)*L;i.save(),He(z,ce,qe),i.globalAlpha=N,i.fillStyle="#fff000",i.fillRect(-Ge/2,-vt/2,Ge,vt),i.globalAlpha=B.amount,i.fillStyle=It,i.fillRect(-me/2-Ve,-ve/2-Ve,me+2*Ve,ve+2*Ve),i.restore()}ue(V,z,ce,me,ve,qe),h[Q]=[z,ce,me,ve,void 0,qe]})}else if(s==="inspect"){l+=(f-l)*(ge?1:1-Math.exp(-Pe*13));let St=d[0].sealed||d[0].sealBrokenAt!=null?no:Ye?ss:null,xt=(l+Ae)*(rt?.flip??1)+(rt?.yaw??0)+P(I.get(0)),E=c+Ne,V=(St?Math.min(Qe/St.width,tt/St.height)*2.17:Math.min(tt*.87,Qe*1.25))*Math.cos(Ne),Q=V*(1024/1434),H=Math.cos(xt),B=hp(d[0],ge),se=vp(d[0],ge);B<1&&!et&&jg(i,Qe,tt,xt,se,B,!1),i.save();let Ce=b&&!ge?Zt(kt(a/.32,0,1)):1;if(i.translate(b?b[0]+(Qe*.5-b[0])*Ce:Qe*.5,b?b[1]+(tt*.5-b[1])*Ce:tt*.5),b){let Ge=b[2]/Q+(1-b[2]/Q)*Ce;i.scale(Ge,Ge)}if(rt){let Ge=1-rt.travel;i.translate(rt.direction*Q*.87*Ge,0),i.rotate(-rt.direction*.065*Ge),i.scale(1-.05*Ge,1-.05*Ge)}let L=M[0]??1,N=!ge&&L>0&&L<.32?Math.sin(L*59)*(.32-L)*.075:0;i.rotate(c*.035+Ae*.1+N);let z=Math.max(3,Q*Math.abs(H)),{a:ce,b:ve,e:me,f:qe}=i.getTransform(),Ve=Math.hypot(ce,ve)/bt;if(h[0]=[me/bt,qe/bt,z*Ve,V*Ve,void 0,Math.atan2(ve,ce)],B<1&&Gg(i,Q,xt,B,o,!1),H>.01&&u[0].drawPaper)i.save(),i.translate(-z/2,-V/2),i.scale(z/640,V/896),u[0].drawPaper(i,Math.sin(xt),E,o,L,I.get(0)),i.restore();else{let Ge=u[H>=0?0:1];ue(Ge,0,0,z,V)}if(H<-.01&&(T0(i,z,V,d[0].mystery?0:bn(d[0]),Math.sin(xt),E*.4,o,d[0].isFoil?L:0),!d[0].mystery&&d[0].isFoil&&Te(z,V,bn(d[0]),L,!1,Math.sin(xt))),B<1&&Gg(i,Q,xt,B,o,!0),H>.01&&d[0].newBadge&&rg(i,z,V,o),i.restore(),B<1&&!et&&jg(i,Qe,tt,xt,se,B,!0),T&&rt&&rt.travel<1){let Ge=rt.direction*rt.travel;i.save(),i.translate(Qe/2-Ge*(Qe*.55+Q*.72),tt/2),i.scale(1-.12*rt.travel,1-.03*rt.travel),i.drawImage(T,-Qe/2,-tt/2,Qe,tt),i.restore()}else T=null}else if(s==="pack"){if(be?.exit===1)return;let{pw:St,ph:xt}=$e(Qe,tt),E=be?.exit??0,{x:V,y:Q,pw:H,ph:B,angle:se}=_e(Qe,tt),Ce=qc(E,ge);if(i.save(),i.translate(V,Q+Ce.y*B),i.scale(Ce.scale,Ce.scale),i.translate(-V,-Q),i.globalAlpha=Ce.opacity,u.length>1){let{pitch:N,yaw:z}=q;i.save(),i.globalAlpha=Ce.pileOpacity,i.translate(V,Q),i.rotate(se),i.scale(Math.cos(z),Math.cos(N));for(let ce=u.length-1;ce>0;ce--){let ve=ce%2===1?-1:1,me=Math.floor((ce-1)/2);ue(u[ce],ve*St*(.32+me*.12),xt*(-.025-me*.04),St,xt,ve*(.21+me*.12)+$)}i.restore()}let L=pl(E);if(be?.progress&&be.strength&&L){fe??=Pd(n.matches),fe.paint(be,a,ge);let N=(mt-.5)*B,z=H*(ra(be.rank).burst?.spread??Cr);i.save(),He(V,Q,se),i.globalAlpha*=L,i.drawImage(fe.canvas,-z/2,N-ti*H,z,(ti+ps)*H),i.restore()}be?.progress>0&&be.strength>0?ze(u[0].canvas,V,Q,H,B,se,be,ge):ue(u[0],V,Q,H,B,se),i.restore()}else if(s==="reveal"){let St=Qe/tt<1.1,xt=Math.min(d.length,St?3:5),E=Math.min(Qe/ss.width,tt/ss.height),V=Math.min(Qe/(xt+.6),tt/(St&&d.length>xt?3.6:1.98)),Q=V*1.5,H=ge?1:Zt(kt(a/.56,0,1));Ee&&ye.update(Pe,ge),D=d.map((B,se)=>({index:se,...Ee?ye.slot(se):{}})),Ee&&D.sort((B,se)=>B.z-se.z);for(let B of D){let se=B.index,Ce=d[se],L=St&&se>2?1:0,N=L?d.length-3:Math.min(xt,d.length),z=Ee?E*1.55*B.scale:V,ce=Ee?E*2.17*B.scale:Q,ve=Ee?0:(se%xt-(N-1)/2)*V*1.1,me=Qe/2+(Ee?B.x*E:ve*H),qe=tt/2+(Ee?-B.y*E:(St&&d.length>xt?(L-.5)*Q*1.1*H:0)+Q*.1*(1-H));if(me+z/2<0||me-z/2>Qe)continue;let Ve=a-(S[se]??-1),Ge=ge||Ve>=.3?1:Zt(kt(Ve/.3,0,1)),vt=le.has(se),Ze=vt&&Ge>=.5,At=I.get(se),_t=1+(At?.depth??0)*(Ee||d.length>1?.094:.16)+(At?.push??0)*.48,Kt=vt?Math.max(2,z*_t*Math.abs(Math.cos(Ge*Math.PI))*Math.cos(P(At))):z,Sn=M[se]??1,rn=!ge&&Sn>0&&Sn<.32?Math.sin(Sn*59)*(.32-Sn)*.072:0,pt=(At?.lift??0)*ce/2.17,ft=(At?.shake??0)*Math.sin(a*103)*z*.36;At?.pillar&&VA(i,me,qe+ce*.55,z,At.t,At.pillar,Ce.isMaxBreakNow,At.compact||At.multiCard,At.phase==="ascend");let Ke=(Ee?-B.roll:St?0:(se-2)*.032)+rn;ue(u[Ze?se:se+d.length],me+ft,qe-pt,Kt,ce*_t,Ke,Ze?Ce:null,Ze?null:Ce,Sn,P(At),0,At),At&&GA(i,me+ft,qe-pt,z,bn(Ce),At),Ze&&la(Ce)&&(i.save(),i.translate(me+ft,qe-pt),i.rotate(Ke),rg(i,Kt,ce*_t,o),i.restore());let $t={x:Qe/2+ve,bottom:Ee?tt/2+E*1.085:qe+Q/2,width:Ee?E*1.55:V};h[se]=[me+ft,qe-pt,z*_t,ce*_t,$t,Ke]}}else if(s==="arena"){let Kt=function(pt,ft,Ke,$t){return lp(op.map(([yt,K])=>{let Y=yt*ft/2,de=K*Ke/2;return[(pt.a*Y+pt.c*de+pt.e)/bt-(r?.left??0),(pt.b*Y+pt.d*de+pt.f)/bt-(r?.top??0)]}),$t)};Ie.clear(),ae.clear();let St=ie&&!oe?matchMedia("(orientation: portrait)").matches:Qe/tt<.86;ie&&(!ie.seats||ie.portrait!==St)&&(ie.portrait=St,ie.seats=cp(x,ie.pair,St,!oe));let xt=ie?.seats||x,E=tp(a,ge);E===1&&(Fe=null);let V=(J?.seats(xt)??xt).map(pt=>{if(!Fe)return pt;let ft=Fe.slots.find(Ke=>Ke.f.id===pt.f.id&&pt.f.side==="player");return ft?{...pt,...Object.fromEntries(["x","y","z","scale","yaw","roll"].map(Ke=>[Ke,ft[Ke]+(pt[Ke]-ft[Ke])*E]))}:{...pt,scale:pt.scale*(.88+.12*E)}}),Q=C?sp(V.length,X):ie?ap(V.length,St,!oe):{width:9.3,height:5.32},H=Math.min(Qe/Q.width,tt/Q.height),B=m?.clock.frame,se=m?.event,Ce=B?.t??1,L=Gd(Qe,tt,H,r),N=V.find(pt=>pt.f.key===se?.actor),z=V.find(pt=>pt.f.key===se?.target),ce=m?.clock.impacted&&!se.quiet&&se.type!=="dodge",ve={},me={},qe={},Ve=[],Ge=pt=>({x:Qe/2+pt.x*H,y:tt/2-pt.y*H,scale:pt.scale,roll:-pt.roll}),vt=z&&Ge(z),Ze=V[0]?.grounded;if(i.save(),ce&&!ge){let pt=z.x-N.x,ft=z.y-N.y,Ke=Math.hypot(pt,ft)||1,$t=H*B.recoil*(se.heavy||se.ko?.085:.025);if(i.translate(pt/Ke*$t,-ft/Ke*$t),B.burst&&i.translate(H*B.burst.kickX,-H*B.burst.kickY),se.heavy||se.ko||se.type==="burst"){let yt=.035*(1-B.recovery);i.translate(-Qe*yt/2,-tt*yt/2),i.scale(1+yt,1+yt)}}if(te){let pt=ff(x,he),ft=Fe?Fe.y+(pt-Fe.y)*E:pt,Ke=Fe?{...he,width:Fe.layout.width+(he.width-Fe.layout.width)*E}:he,$t=tt/2-(ft+rr.top*Math.cos(.2))*H,yt=([ne,W])=>[Qe/2+ne*H,$t+W*Math.sin(.2)*H],K=cf(0,Ke).map(yt),Y=rr.thickness*H;Re([...K.slice(3,7),...K.slice(3,7).reverse().map(([ne,W])=>[ne,W+Y])],ai);let de=ne=>i.drawImage(ne,Qe/2-Ke.width*H/2,$t-Ke.depth*Math.sin(.2)*H/2,Ke.width*H,Ke.depth*Math.sin(.2)*H);de(te),Fe&&(i.save(),i.globalAlpha=1-E,de(Fe.print),i.restore()),i.save(),i.beginPath(),K.forEach(([ne,W],Se)=>Se?i.lineTo(ne,W):i.moveTo(ne,W)),i.closePath(),i.clip();for(let ne of V){if(v.has(ne.f.key)||ne===z&&se?.ko&&B.recovery>0)continue;let W=se?.casts?.find(wn=>wn.actor===ne.f.key),Se=se?rf(ne,N,z,se,B,ge,L,W):ne,Xe=gl(Se.x,Se.z),Oe=Math.max(0,Se.y-Se.scale*(1.085*Math.abs(Math.cos(Se.roll))+.775*Math.abs(Math.sin(Se.roll)))-np(ft,Se.z)),at=Se.scale*(1+Math.min(Oe,2)*.17),[ut,Rt]=yt([Xe.x,Xe.z]);i.save(),i.translate(ut,Rt),i.scale(.95*at*H,.31*at*Math.sin(.2)*H);let Gt=i.createRadialGradient(0,0,0,0,0,1);Gt.addColorStop(0,"rgba(0,0,0,.9)"),Gt.addColorStop(.59,"rgba(0,0,0,.6)"),Gt.addColorStop(1,"transparent"),i.globalAlpha=.48/(1+Oe*.8),i.fillStyle=Gt,i.fillRect(-1,-1,2,2),i.restore()}i.restore()}else if(Ze){let pt=4.9*Ze.widthScale*H,ft=tt/2-sf(Ze,-1.8)*H,Ke=tt/2-sf(Ze,1.8)*H,$t=Qe/2-pt,yt=Qe/2+pt;Re([[$t+pt*.1,ft],[yt-pt*.1,ft],[yt,Ke],[$t,Ke]],Ga,It),Re([[$t,Ke],[yt,Ke],[yt,Ke+.18*H],[$t,Ke+.18*H]],ai)}else!ie&&!C&&ot(Qe,tt);if(oe&&!ie&&!C&&!te)for(let pt of V){i.save();let ft=Ze?tt/2-sf(Ze,pt.z)*H:tt*(.81-.025*pt.x/4);i.translate(Qe/2+pt.x*H,ft),i.scale(H*pt.scale*1.12,H*pt.scale*.11);let Ke=i.createRadialGradient(0,0,0,0,0,1);Ke.addColorStop(0,"rgba(0,0,0,.25)"),Ke.addColorStop(.55,"rgba(0,0,0,.11)"),Ke.addColorStop(1,"transparent"),i.fillStyle=Ke,i.fillRect(-1,-1,2,2),i.restore()}let At=!oe&&(V.length>2||ie&&St),_t=At&&i.getTransform(),Sn=Ze||J||C||te?[...V.entries()].sort((pt,ft)=>pt[1].z-ft[1].z):V.entries(),rn=0;for(let[pt,ft]of Sn){rn++;let{f:Ke}=ft,$t=se?.casts?.find(fn=>fn.actor===Ke.key),yt=se?rf(ft,N,z,se,B,ge,L,$t):ft,K=oe&&!C?te?ge?0:.025*Math.sin(a*1.55+pt*2.3):ip(a,pt,ge):0,Y=!ge&&$t&&Ka(B,$t),de=ft===z&&se?.ko&&B.recovery>0,ne=de?0:(yt.z-ft.z)*.12,W=yt.scale*(1+ne*.38),Se=Qe/2+H*yt.x,Xe=tt/2-H*(yt.y+K+ne),Oe=H*W*1.55*(yt.width??1),at=H*W*2.17,ut=se?.type==="burst"?(se.members||[]).indexOf(Ke.key):-1,Rt=ut>=0&&m.clock.elapsed>=0&&Ce<1&&!ge;if(Rt){let fn=Math.sin(Math.PI*B.motionTime),an=se.type==="burst"?ut-1:ft.x<0?-1:1;Se+=(Qe/2+an*H*(St?.83:1.55)-Se)*fn,Xe+=(tt/2-H*.4-Xe)*fn,Oe+=(H*(St?.8:1.32)-Oe)*fn,at=Oe*1.4,Ve[ut]={x:Se,y:Xe,scale:Oe/(1.55*H)}}if(ft===N&&Object.assign(ve,{x:Se,y:Xe,scale:yt.scale}),At)if(de||Rt&&se.compactPresentation||!Rt&&v.has(Ke.key))ae.set(Ke.key,{...xl(ft,ft.roll,ft.scale,H,Qe,tt),width:ft.scale*1.55*H,depth:rn});else{let fn=Math.abs(Math.cos(yt.roll)),an=Math.abs(Math.sin(yt.roll)),Tn=Xe+(at*fn+Oe*an)/2;ae.set(Ke.key,{x:(_t.a*Se+_t.e)/bt-(r?.left??0),y:(_t.d*Tn+_t.f)/bt-(r?.top??0),width:(Oe*fn+at*an)*_t.a/bt,depth:rn})}if(ft===z&&(Object.assign(me,de?vt:{x:Se,y:Xe}),de&&Object.assign(qe,{x:Se,y:Xe})),!Rt&&v.has(Ke.key))continue;if(oe||Ie.set(Ke.key,xl(ft,ft.roll,ft.scale,H,Qe,tt)),i.save(),de){let fn=Math.cos(yt.yaw),an=Math.cos(yt.pitch),Tn=fn*an<0;i.translate(Se,Xe),i.transform(fn,-Math.sin(yt.pitch)*Math.sin(yt.yaw),0,an,0,0),i.rotate(-yt.roll),Tn&&i.scale(-1,1),At&&(ae.get(Ke.key).silhouette=Kt(i.getTransform(),Oe,at,rn)),ue(Tn?m.backs.get(Ke.key):u[pt],0,0,Oe,at,0,Tn?null:Ke,Tn?Ke:null),!ge&&!Tn&&B.recovery<.31&&Qc(Dr(i,0,0,H*W),B.after,B.recovery),i.restore();continue}let Gt=Math.cos(yt.yaw||0),wn=$t?.gamble&&Gt<0;if(Oe*=Math.max(.016,Math.abs(Gt)),at*=Math.cos(yt.pitch||0),At){let fn=_t.translate(Se,Xe).rotate(-yt.roll*180/Math.PI);ae.get(Ke.key).silhouette=Kt(fn,Oe,at,rn)}ue(wn?m.backs.get(Ke.key):u[pt],Se,Xe,Oe,at,-yt.roll,wn?null:Ke,wn?Ke:null,1,yt.yaw,yt.pitch),oe&&h.push([Se,Xe,Oe,at,Ke.mystery?-1:pt,-yt.roll]);let Pt=k.get(Ke.key),Nt=m?.clock.impacted&&ft===z,Et=Nt?se.shield:m?.clock.impacted&&ft===N?se.actorShield:Pt?.shield,Ct=Nt?se.hp:Pt?.hp;i.save(),i.translate(Se,Xe),i.rotate(-yt.roll);let tn=Nt&&se.absorbed>0&&!se.shieldBroken;if(Et>0||!ge&&Nt&&se.shieldBroken&&B.after<.11){let fn=Et>0?Math.max(tf(a,ge),tn?1-B.after*3:0):Math.max(0,1-B.after/.11);i.save(),i.scale(Oe/1.55,at/2.17);let an=Dr(i,0,0,1);an(ml,"#4c6576",.04,fn*.64),an(ml,nn,.02,fn);for(let Tn of ef)an(Tn,Rr,.032,fn);!ge&&tn&&B.after<.27&&Ud(an,B.after),i.restore()}ce&&ft===z&&(i.fillStyle="#fff",i.globalAlpha=se.ko?(ge?.07:.3)*Math.max(0,1-B.after*12)**2:(ge?.09:.52)*(1-B.after)**4,i.fillRect(-Oe/2,-at/2,Oe,at),i.globalAlpha=1,!ge&&se.ko&&Qc(Dr(i,0,0,H*W),B.after,0)),Ct>0&&Ct<Ke.hp*.32&&(i.globalAlpha=.4+(Nt?.6*(1-B.after)**3:0),i.strokeStyle="#ff989e",i.lineWidth=Math.max(1,H*.022),i.beginPath(),i.moveTo(Oe*.47,-at*.45),i.lineTo(Oe*.27,-at*.31),i.lineTo(Oe*.3,-at*.23),i.lineTo(Oe*.13,-at*.1),i.stroke()),i.restore();let kn=a-(R.get(Ke.key)??-1),wi=Y&&Y.lift>0;!wn&&(wi||Rt||!ge&&kn<.46)&&(i.save(),i.translate(Se,Xe),i.rotate(-yt.roll),i.translate(-Oe/2,-at/2),i.beginPath(),i.rect(0,0,Oe,at),i.clip(),i.globalAlpha*=wi?(.6+.32*Y.progress)*Y.weight:.43,jo(i,Oe,at,wi?Y.sweep:Rt?Ce:kn/.46),i.restore()),wi&&Ld(Dr(i,Se,Xe,H*W,yt.roll),Y,se.type==="burst"?"burst":Ke.rarity,$t,se.tint,Ke.classId);let ni=A.get(Ke.key);if(se&&!wn){let fn=Vd(Ke,se,B,Y,m.clock.impacted),an=m.clock.impacted&&B.after<1&&se.statusEffects?.some(Tn=>Tn.target===Ke.key&&Tn.kind==="buff");i.save(),i.translate(Se,Xe),i.rotate(-yt.roll),fn>0&&(e1(i,"curse",B.after,ge,Oe,at,fn*(ge?.52:1),a),ge||(i.save(),i.scale(Oe/1.55,at/2.17),Bd(Dr(i,0,0,1),a,fn),i.restore())),an&&e1(i,"buff",B.after,ge,Oe,at),i.restore()}ni&&pM(i,ni,Se,Xe+at/2+H*Jd,H),i.restore()}if(!ie&&!C){let pt=tt/2-(Ze?1.83:V.length>6?Fg:0)*H,ft=w.top,Ke=H*(Ze?.8:V.length>6?.67:1);i.textAlign="center",i.fillStyle=ai,i.fillRect(Qe/2-Ke*.8,pt-Ke*.38,Ke*1.6,Ke*.7),i.fillStyle=It,i.fillRect(Qe/2-Ke*.8,pt-Ke*.38,Ke*1.6,Ke*.035),i.fillStyle=w.active?cn:Ha,i.font="italic 900 "+Ke*(ft==="VS"?.55:.28)+"px Arial,sans-serif",i.fillText(ft,Qe/2,pt+.02*Ke,Ke*1.5),i.fillStyle=cn,i.font="700 "+Math.max(9,Ke*.15)+"px Arial,sans-serif",i.fillText(w.bottom,Qe/2,pt+Ke*.22,Ke*1.5)}if(m){let pt=se.type==="dodge"?Ge(nf(N,z,se)):me;OA(i,ve,pt,vt,qe,Ve,r?.top||0,se,B,H,ge,{...z.f,scale:z.scale}),B.burst?.opacity>0&&JM(i,Qe/2+H*(N.x+z.x)/2,tt/2-H*(N.y+z.y)/2,H*B.burst.width,B.burst.opacity),Ce>=1&&(fi(se),m=null)}i.restore()}}return{clear(){Z(),s="",d=[],i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,t.width,t.height)},positionShelf(re){pe=re},showBinder:lt,cardFoot:re=>Ie.get(re),healthAnchor:re=>J?.coversHealth(re)?null:ae.get(re),plinthPosition(re,we){let Pe=lf(d.length),ge=Math.min(re/Pe.width,we/Pe.height);return[re/2+Za.x*ge,we/2-Za.y*ge]},showCarousel:st,selectCarousel:re=>ye.select(re),dragCarousel:re=>ye.drag(re),setTilt(re,we){Be=re,ee=we},captureInspectionOrigin:Dt,showInspect:en,showPack:wt,packSeal:Le,posePack(re){q=re},showShop:it,revealPack:Cn,showArena:xn,attack:lr,applySnapshot:fi,showMatchup:Si,draw:Bn,turnSlot(re,we){u[re]??=zt(d[re]),S[re]=we?a-.31:a,le.add(re),Ee&&ye.select(re)},location(re){let we=h[re];if(!we)return null;let[Pe,ge,be,rt,et,bt]=we;return{x:Pe,y:ge,width:be,roll:bt,statAnchor:et??{x:Pe,bottom:ge+rt/2,width:be}}},revealFrame(re,we){M[re]=we?.sweep??1,we?I.set(re,we):I.delete(re)},setFoilSweep(re,we){M[re]=we},flip(){return f=Math.round(f/Math.PI)*Math.PI+Math.PI,Math.cos(f)<0},drag(re,we){if(s==="pack"){j=kt(j+re*.0012+we*7e-4,-.22,.22);return}f+=re*.014,c=kt(c+we*.012,-1,1)},pick(re,we){let Pe=be=>be&&Math.abs(re-be[0])<be[2]/2&&Math.abs(we-be[1])<be[3]/2,ge=be=>{if(!be)return!1;let[rt,et,bt,Qe,,tt]=be,sn=re-rt,St=we-et,xt=sn*Math.cos(tt)+St*Math.sin(tt),E=St*Math.cos(tt)-sn*Math.sin(tt);return Math.abs(xt)<=bt/2&&Math.abs(E)<=Qe/2};if(s==="arena")return h.findLast(ge)?.[4]??-1;if(s==="binder"){for(let be=D.length-1;be>=0;be--){let{index:rt}=D[be];if(ge(h[rt]))return rt}return-1}if(s==="carousel"||s==="reveal"&&Ee){for(let be=D.length-1;be>=0;be--){let{index:rt}=D[be];if(Pe(h[rt]))return rt}return-1}return h.findIndex(s==="inspect"?ge:Pe)},hover(re,we){return y=this.pick(re,we),y},dispose:Z,resize(re,we,Pe,ge,be=null){r=be,t.width=Math.max(1,(be?.width??re)*Pe),t.height=Math.max(1,(be?.height??we)*Pe)}}}function a_(t,e,n,i,s){let r=null,a=()=>new Promise(f=>setTimeout(f,16));function o(f){f.root.removeFromParent(),ki(f.root),f.cards=[]}function l(){let f=r;r=null,f&&(f.cancelled=!0,clearTimeout(f.timer),f.resolve(!1),f.compiling||o(f))}async function c(f,h){try{for(let u of h){if(await a(),f.cancelled)return;let d=Ng(i,u,!0);if(f.root.add(d),f.cards.push(d),await d.userData.printReady,f.cancelled||(xd(d,i.anisotropy),await a(),f.cancelled))return;let p=t.getRenderTarget(),m;f.compiling=!0;try{t.setRenderTarget(s()),m=t.compileAsync(d,n,e)}finally{t.setRenderTarget(p)}try{await m}finally{f.compiling=!1}if(f.cancelled)return;let v=new Set;d.traverse(g=>{for(let _ of[].concat(g.material||[]))for(let y of[...Object.values(_),...Object.values(_.uniforms||{}).map(x=>x.value)])y?.isTexture&&!y.isRenderTargetTexture&&v.add(y)});for(let g of v){if(await a(),f.cancelled)return;t.initTexture(g)}}f.complete=!0,f.resolve(!0)}catch(u){f.cancelled||console.warn("[\u95EA\u5361\u5BF9\u51B3] \u644A\u724C\u9884\u5907\u672A\u5B8C\u6210",u),r===f&&(r=null),f.cancelled=!0,f.resolve(!1)}finally{f.cancelled&&o(f)}}return{clear:l,ready:f=>!!(r?.key===f&&r.complete),prepare(f,h,u){if(r?.key!==h){l();let d,p=new Promise(v=>{d=v}),m=r={key:h,root:new Ft,cards:[],ready:p,resolve:d,complete:!1,cancelled:!1,compiling:!1,started:!1,timer:0};m.start=()=>{m.started||m.cancelled||(clearTimeout(m.timer),m.started=!0,c(m,f))},m.timer=setTimeout(m.start,850)}return u&&r.start(),r.ready},take(f){if(!this.ready(f))return l(),[];let h=r;return r=null,h.root.clear(),h.cards}}}function ro(t,e){return new Bt({defines:{[t]:1},uniforms:{alpha:{value:1},phase:e},transparent:!0,depthWrite:!1,side:ln,forceSinglePass:!0,toneMapped:!1,vertexShader:`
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
        ${Qo}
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
      }`})}var HA=t=>Zt(kt(t,0,1));function o_(t,e){let s=$c/7,r=Yc/9,a=new as(s*.966,r*.967,.02),o=[];for(let g=0;g<9;g++)for(let _=0;_<7;_++)o.push(_,g);a.setAttribute("cellIndex",new ya(new Float32Array(o),2));let l={value:0},c={value:1},f={value:new dt},h=document.createElement("canvas");h.width=h.height=96;let u=new Pn(h),d=new gc,p;u.addEventListener("dispose",()=>{p=null});let m=new Bt({uniforms:{portrait:e.portrait,classStamp:{value:u},progress:l,direction:c,portraitTint:f,alpha:{value:1}},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
        vec2 badgeUv=(filmUv-vec2(.045,.055))/vec2(.20,${.2*$c/Yc});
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
      }`}),v=new Rs(a,m,63);return v.frustumCulled=!1,t.add(v),(g,_,y,x)=>{if(!x?.userData.surface?.accent)return;let A=x.userData.card,w=Object.hasOwn(Gi,A?.classId)?A.classId:"ex";if(p!==w){p=w;let M=h.getContext("2d");M.clearRect(0,0,96,96),M.fillStyle="white",M.font="bold 30px sans-serif",M.textAlign="center",M.fillText(Gi[w],48,58),u.needsUpdate=!0,d.load("./assets/street/"+w+".png",S=>{if(p!==w)return;let R=96/Math.max(S.width,S.height),k=S.width*R,F=S.height*R;M.clearRect(0,0,96,96),M.drawImage(S,(96-k)/2,(96-F)/2,k,F),u.needsUpdate=!0})}y&&(c.value=y.direction),l.value=g,f.value.copy(x.userData.surface.accent.value);let b=HA((g-.36)/.64),T=y?.flip??1;v.position.set(.045*b,x.position.y,.17+.66*(1-T)),v.rotation.set(x.rotation.x,(x.rotation.y-(y?.yaw??0))*c.value,x.rotation.z*c.value)}}var l_=t=>kt(t,0,1),WA="varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";function c_(t,e,n,i,s){return dn(t,new Wt(e,n),new Bt({uniforms:{phase:i,alpha:{value:1}},vertexShader:WA,fragmentShader:`varying vec2 vUv;uniform float phase,alpha;void main(){${s}
      #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,side:ln,toneMapped:!1}))}function qA(){let t=[[0,.61,0],[.24,.15,0],[.15,-.4,0],[-.16,-.3,0],[-.23,.17,0]],e=[.035,.09,.16],n=[-.025,.04,-.11],i=[];for(let r=0;r<t.length;r++){let a=t[r],o=t[(r+1)%t.length];i.push(...a,...o,...e,...o,...a,...n)}let s=new Ot;return s.setAttribute("position",new Tt(i,3)),s.computeVertexNormals(),s}function f_(t){let e={value:0},n=new Bt({uniforms:{phase:e,alpha:{value:1}},vertexShader:`varying vec3 nEye,eye,point;void main(){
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
    }`,transparent:!0,depthWrite:!1,side:ln,toneMapped:!1}),i=qA(),s=new ec(i,12),r=new os({color:12119551,opacity:.65,transparent:!0,depthWrite:!1,toneMapped:!1}),a=[];for(let c=0;c<4;c++){let f=c%2?1:-1,h=c<2?1:-1,u=new Ft;t.add(u),dn(u,i,n),u.add(new _a(s,r)),a.push({group:u,sx:f,sy:h,index:c})}let o=c_(t,5.8,1.8,e,`
    vec2 p=(vUv-.5)*2.;float r=length(p);
    float t=max(phase,0.);
    float radius=.08+.84*(1.-pow(1.-clamp(t/.76,0.,1.),2.));
    float ring=exp(-pow((r-radius)/.023,2.));
    float haze=exp(-pow((r-radius)/.075,2.));
    float gate=step(0.,phase)*(1.-smoothstep(.42,.82,t));
    float side=.28+.72*abs(p.x)/max(r,.001);
    gl_FragColor=vec4(mix(vec3(.14,.36,.98),vec3(.76,.94,1.),ring),
      alpha*gate*side*(ring*.72+haze*.19));
  `);o.position.z=-.12;let l=[];for(let c=0;c<4;c++){let f=c_(t,1.05,.23,e,`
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
    `);l.push(f)}return c=>{e.value=c;let f=Zt(l_((c+.195)/.195)),h=1-(1-l_(c))**3;for(let{group:u,sx:d,sy:p,index:m}of a){let v=c<0?.19*(1-f):h;u.position.set(d*(.31+v*.99),p*(.43+v*.81),.2+h*(.48+m*.035)),u.rotation.set(p*(.11+h*.98),d*(.15+h*1.24),-d*p*(.62+h*(.64+m*.09)));let g=l[m];g.position.set(d*(.24+h*.49),p*(.29+h*.43),.3),g.rotation.z=Math.atan2(p*.81,d*.99),g.scale.x=.54+h*.56}}}var u_=.2,XA=.05,l1=.36,ca=.16,wl=.035,h_=u_+XA,bi=t=>kt(t,0,1),h1=t=>t>=-1e-6;function d_(t,e,n){let i=t.elapsed,s=i===null?0:i+Math.min(e,.08),r=h_+ca;i<r&&s>=r+wl&&(s=r),t.elapsed=s;let a=n?1:Zt(bi(s/u_)),o=n?l1:Math.max(0,s-h_),l=s-r,c=Zt(bi((o-ca-wl)/(l1-ca-wl))),f;return o<=.085?f=Math.PI+.15*Zt(o/.085):o<ca?f=Qt(Math.PI+.15,Math.PI/2,Zt((o-.085)/(ca-.085))):o<=ca+wl?f=Math.PI/2:o<.305?f=Qt(Math.PI/2,-.12,1-(1-bi((o-ca-wl)/(.305-ca-wl)))**2):f=Qt(-.12,0,Zt(bi((o-.305)/(l1-.305)))),{direction:t.direction,travel:a,flip:c,edgeAge:l,yaw:t.direction*(f+.23*(1-a)),light:n?0:(1-c)*bi(s/.07)}}function c1(t,e,n,i=0){let s=[],r=[],a=n.map(l=>new dt(l));t.forEach((l,c)=>{let f=t[(c+1)%t.length];s.push(...l,0,...f,0,...e);for(let h=0;h<3;h++)r.push(...a[c%a.length].toArray());if(i){s.push(...f,0,...l,0,...l,-i,...l,-i,...f,-i,...f,0);for(let h=0;h<6;h++)r.push(...a[c%a.length].toArray())}});let o=new Ot;return o.setAttribute("position",new Tt(s,3)),o.setAttribute("color",new Tt(r,3)),o.computeVertexNormals(),o}var $A="varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";function Tp(t,e,n,i,s,r){let a=new Bt({vertexShader:$A,fragmentShader:`varying vec2 vUv;uniform vec3 dye;uniform float alpha;uniform float phase;
      void main(){${i}
      #include <colorspace_fragment>
      }`,uniforms:{dye:{value:new dt(s)},alpha:{value:1},phase:r??{value:0}},transparent:!0,depthWrite:!1,side:ln,toneMapped:!1});return dn(t,new Wt(e,n),a)}function YA(t){let e=`
    vec2 p=abs(vUv-.5)*vec2(1.,1.4);
    float edge=max(max(p.x-.485,p.y-.684),(p.x+p.y-1.13)*.707);
    float line=1.-smoothstep(.005,.013,min(abs(edge),abs(edge+.030)));
    float dotDist=length(fract(vUv*vec2(41.,57.))-.5);
    float dots=(1.-smoothstep(.15,.26,dotDist))*(1.-smoothstep(.0,.16,-edge));
    gl_FragColor=vec4(dye,alpha*max(line,dots*.85)*(1.-smoothstep(0.,.014,edge)));`,n=Tp(t,1.55,2.17,e,1644830),i=Tp(t,1.55,2.17,e,16382194);return s=>{let r=.39*(1-Zt(bi(s/.76)));n.position.set(-r,r*.2,-.1),i.position.set(r,-r*.2,-.06),n.rotation.z=r*.1,i.rotation.z=-n.rotation.z}}function KA(t,e){let n=Tp(t,3.6,3.6,`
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
    gl_FragColor=vec4(pigment,alpha*min(.94,marks+.38*band+.19*haze+.28*glow));`,16308139,e);return n.material.userData.afterglow=!0,n.position.z=-.51,n}function ZA(t,e){let i=new Rs(new Ks(1),ro("CHAMPAGNE",e),24),s=new Un;return i.instanceMatrix.setUsage(Oi),i.frustumCulled=!1,i.position.z=.32,t.add(i),r=>{for(let a=0;a<24;a++){let o=a%2?1:-1,l=(a*47+11)%101/101,c=(a*31+7)%97/97,f=bi((r-l*.15)/(.72+c*.22)),h=1-(1-f)**2,u=.001+(.024+.037*l)*Math.sin(Math.PI*f)**.65;s.position.set(o*(.11+l*.29+h*(.57+l*1.2)),(c-.5)*(1.25+h*1.62)-.2*f*f,-.21+h*(.4+c*.75)),s.rotation.set(l*5+f*3,c*8-f*4,-o*(.62+l+f)),s.scale.set(u*.48,u*(1.1+l),u*.3),s.updateMatrix(),i.setMatrixAt(a,s.matrix)}i.instanceMatrix.needsUpdate=!0}}function jA(t){let e=[[[0,.94],[.59,.83],[.75,.52],[.14,.34],[-.06,.48]],[[-.06,.48],[.14,.34],[.75,.52],[.67,-.1],[.09,-.16]],[[.09,-.16],[.67,-.1],[.48,-.58],[-.045,-.42]],[[-.045,-.42],[.48,-.58],[0,-1.01],[.055,-.71]]],n={value:0},i=KA(t,n),s=ZA(t,n),r=[],a=ro("AMETHYST",n),o=ro("CHAMPAGNE",n),l=ro("ENGRAVED_LINER",n),c=new os({color:16768931,transparent:!0,opacity:.42,depthWrite:!1});for(let f of[-1,1]){let h=new Ft,u=new Ft;t.add(u,h);for(let[v,g]of e.entries()){let _=g.map(([T,M])=>[T>.2?f*T:T,M]),y=[f*(v===3?.14:.29),[.67,.14,-.36,-.72][v],.14],A=c1(_,y,[3479364,8603015,5056606,12159910,2693174],.085);dn(h,A,a),dn(u,A,l);let w=_.map(([T,M])=>new G(T,M,.012)),b=new Zl(new Ot().setFromPoints(w),c);h.add(b)}let d=[[0,.94],[.59,.83],[.75,.52],[.67,-.1],[.48,-.58],[0,-1.01]];for(let v=1;v<d.length;v++){let[g,_]=[d[v-1],d[v]].map(([x,A])=>[f*x,A]),y=([x,A])=>[x*.92,A*.94];dn(h,c1([g,_,y(_),y(g)],[(g[0]+_[0])*.482,(g[1]+_[1])*.485,.045],[16773067,12294503,16771270,14859659]),o,0,0,.075)}let p=[[0,.94],[-.06,.48],[.14,.34],[.09,-.16],[-.045,-.42],[.055,-.71],[0,-1.01]],m=new ji(p.map(([v,g])=>new Ue(v,g)));for(let[v,g]of p.slice().reverse())m.lineTo(v+f*.028,g);dn(h,new hc(m),o,0,0,.115),r.push({wing:h,liner:u,side:f})}return(f,h)=>{n.value=f+.2*h,i.scale.setScalar(.91+.29*Zt(f)),i.rotation.z=f*.24+h*.08,s(f);let u=1-(1-f)**3;for(let{wing:d,liner:p,side:m}of r){d.position.set(m*(.075+1.5*u),.1*u,-.18+.5*u),d.rotation.set(.08*u,m*(.08+.99*u),-m*.18*u),d.scale.setScalar(1.08+.2*u);let v=Zt(bi((f-.05)/.82));p.position.set(m*(.07+1.32*v),-.06*v,-.35-.24*v),p.rotation.set(-.13*v,m*(.08+.73*v),m*.12*v),p.scale.setScalar(1.02+.18*v)}}}function JA(t,e){let n=new Ft,i=[];t.add(n);let s={value:0},r=ro("OPAL",s);e.jewel=n,r.uniforms.backdrop=e.backdrop;let a=[[0,1.08],[.82,0],[0,-1.08],[-.82,0]],o=[16754136,8975610,16770212,12297215];a.forEach((l,c)=>{let f=a[(c+1)%4],h=([u,d])=>[u*.82,d*.82];dn(n,c1([l,f,h(f),h(l)],[(l[0]+f[0])*.455,(l[1]+f[1])*.455,.13],[o[c],16776433,o[(c+1)%4],15329275],.065),r)});for(let l=0;l<2;l++){let c=new Ft;t.add(c);let f=.88-l*.12,[h,u,d]=["STAR_ORBIT","ORBIT_HALO","ORBIT_STAR"].map(m=>{let v=ro(m,s);return v.uniforms.nearRing={value:l},v.userData.afterglow=!0,v.side=Ts,v});dn(c,new Gr(f,.015,12,80),h),dn(c,new Gr(f,.034,12,80),u);let p=new Ks(.062);for(let m=0;m<8;m++){let v=Wi*m/8,g=dn(c,p,d,Math.cos(v)*f,Math.sin(v)*f);g.scale.set(.68,1.65,.6),g.rotation.z=v-Math.PI/2}i.push(c)}return(l,c)=>{s.value=l+.2*c;let f=1-(1-l)**2;n.position.z=.26+9.6*f,n.scale.setScalar(.87+.39*f),n.rotation.set(.16*(1-f),-.26*(1-f),.1*f),i[0].position.set(-.075*f,.04*f,-.44-.88*f),i[1].position.set(.095*f,-.035*f,.12+1.58*f),i[0].rotation.set(.17+.54*l,.19+.5*l,1.7*l+.24*c),i[1].rotation.set(-.45-.4*l,1.12-.63*l,-1.85*l-.3*c);for(let h of i)h.scale.setScalar(1.05+.53*f)}}var QA=[YA,f_,o_,jA,JA],f1=1.2,eE=[.17,.36,.44/f1,.395,.4];function p_(t){let e=new Map,n={jewel:null,backdrop:{value:null},portrait:{value:null}},i=new Ue,s=null,r=null,a=null,o=0,l=0;function c(h){r&&(r.root.visible=!1),n.portrait.value=null,r=h,r&&r.root.position.set(0,0,0),a=null,o=0,l=-1/0}let f=()=>c(null);return{select(h){if(!e.has(h)){let d=new Ft,p=new Ft;d.add(p);let m=QA[h](p,n),v=new Map;p.traverse(S=>{S.material&&v.set(S.material,S.material.opacity)});let g=Tp(d,.24,2.52,`
          vec2 d=abs(vUv-.5)*2.;
          float glow=exp(-d.x*5.)*(1.-smoothstep(.60,1.,d.y));
          gl_FragColor=vec4(mix(dye,vec3(1.),exp(-d.x*17.)),alpha*glow);`,[16250348,10214911,13817850,16768938,12057343][h]);g.material.opacity=h===1?.86:1,d.visible=!1,t.add(d);let _=eE[h],y=h>=3,x=h===4,A=h===2,w=h===1,b=w?.07:A?.065/f1:0,T=x?.16:A?.1/f1:b?.1:0,M=x?.78:h===3?.42:w?.3:_/2;e.set(h,{root:d,burst:p,blade:g,pose:m,materials:v,motionTime:_,fadeTime:M,highTier:y,opal:x,flipScreen:A,thunder:w,leadTime:b,handoffTime:T})}let u=e.get(h);r?.handoffTime&&r.root.visible&&r.burst.visible?a=u:c(u)},draw(h,u,d,p,m){if(!r)return;if(d){f();return}let v=1;a&&(o+=Math.min(u,.05),o>=r.handoffTime||!h||h.edgeAge>=-.075?c(a):(v=1-Zt(o/r.handoffTime),r.leadTime&&p&&r.root.position.copy(p.position),h=null));let{root:g,burst:_,blade:y,pose:x,materials:A,motionTime:w,fadeTime:b,highTier:T,opal:M,flipScreen:S,thunder:R,leadTime:k}=r;l=h?h.edgeAge:l+(T||R?Math.min(u,.05):u);let F=bi((l-w/2)/b);if(F===1||!h&&l<0){c(a);return}if(g.visible=l>=-.075,!g.visible)return;h&&(g.scale.x=h.direction);let D=(M||R)&&F>0?1-.5*(1-F)**(2*b/w):bi(l/w);if(_.visible=h1(l+k),_.visible){S&&(a?p?.userData.surface?.subject?.value!==n.portrait.value&&(n.portrait.value=null):n.portrait.value=m?.userData.surface?.subject?.value??null,_.visible=!!n.portrait.value),(!a||M)&&x(l<0?l/w:D,Zt(F),h,m);let O=1-Zt(F),j=M?1-Zt(bi((l-.08)/.38)):T?1-Zt(bi(F/.8)):O;n.jewel?.parent===_&&(n.jewel.visible=j>0);let q=k&&l<0?Zt(bi(1+l/k)):1;for(let[fe,Me]of A){let De=q*v*(fe.userData.afterglow?O:j);fe.isShaderMaterial?fe.uniforms.alpha.value=De:fe.opacity=Me*De}}let U=h?h.yaw*h.direction:0;return y.position.set(l<0?-.76*Math.cos(U):0,0,.85),y.scale.set(.22+.96*(1-bi(Math.abs(l)/.075)),1,1),y.material.uniforms.alpha.value=y.material.opacity*v*(l<0?bi(1+l/.075):1-bi(l/.083)),y.visible=y.material.uniforms.alpha.value>0,!0},captureRefraction(h,u,d){if(!r?.root.visible||!r.burst.visible||!n.jewel?.visible||n.jewel.parent!==r.burst)return;h.getDrawingBufferSize(i);let p=Math.min(.5,1024/Math.max(i.x,i.y)),m=Math.max(1,Math.round(i.x*p)),v=Math.max(1,Math.round(i.y*p));s?s.setSize(m,v):(s=new Kn(m,v,{colorSpace:vr}),n.backdrop.value=s.texture);let g=h.getRenderTarget(),_=h.shadowMap.autoUpdate;n.jewel.visible=!1;try{h.shadowMap.autoUpdate=!1,h.setRenderTarget(s),h.render(u,d)}finally{h.setRenderTarget(g),h.shadowMap.autoUpdate=_,n.jewel.visible=!0}},dispose(){f(),n.backdrop.value=null,s?.dispose();for(let{root:h}of e.values())h.removeFromParent(),ki(h);e.clear()},stop:f}}var g_=`varying vec2 vUv;
void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fa=t=>Math.min(1,Math.max(0,t)),u1=[16730298,12827903,16767849,11497983,16514303],v_=[cn,16774607,16768666,16777202,12888063],zn=new Un,m_=[16770637,13434624,16054015,9395455];function tE(t,e){let n=20+e*3,i=t(new Ks(1),new Vt({transparent:!0,depthWrite:!1}),n);for(let r=0;r<n;r++)i.setColorAt(r,new dt(m_[r%m_.length]));let s=t(new Wt(1.72,2.4),new Bt({vertexShader:g_,uniforms:{progress:{value:0}},transparent:!0,depthWrite:!1,fragmentShader:`varying vec2 vUv;uniform float progress;
    void main(){
      vec2 p=abs(vUv-.5);
      float chamfer=max(max(p.x,p.y),.57*(p.x+p.y));
      float ink=1.-smoothstep(.003,.013,abs(chamfer-.443));
      float violet=1.-smoothstep(.003,.011,abs(chamfer-.474));
      float screen=1.-smoothstep(.11,.25,length(fract(vUv*vec2(41.,57.))-.5));
      float halo=screen*(1.-smoothstep(.38,.69,length(p)))*.40;
      gl_FragColor=vec4(mix(vec3(1.,.9,.23),vec3(.56,.36,1.),violet),
        (ink+violet*.82+halo)*(1.-progress));
    }`}));return s.position.z=-.1,(r,a,o,l)=>{let c=fa((r-.05)/.5);s.visible=c>0&&c<1,s.scale.setScalar(l?.87+.08*Math.sqrt(c):.96+.61*Math.sqrt(c)),s.material.uniforms.progress.value=c;let f=fa((r-.035)/.65);i.visible=f>0&&f<1,i.material.opacity=Math.sin(f*Math.PI)**.65;for(let h=0;i.visible&&h<n;h++){let u=h*2.39996,d=h*37%101/101,p=.64+Math.sqrt(f)*(.43+d*.72),m=l?.39+.37*Math.sqrt(f)*(.65+.35*d):p;zn.position.set(Math.cos(u)*m,Math.sin(u)*m*1.3,.1+d*.52*f);let v=.028+d*.042;zn.scale.set(v,v*(h%3===0?2.8:1.2),v),zn.rotation.set(u,u+f*4,u+f*3),zn.updateMatrix(),i.setMatrixAt(h,zn.matrix)}i.instanceMatrix.needsUpdate=i.visible}}function nE(t,e){let n=n1(t,e,{smoke:!1}),i=24,s=t(new Ks(.055),new Vt({transparent:!0,depthWrite:!1}),i);for(let r=0;r<i;r++)s.setColorAt(r,new dt((r%2?u1:v_)[r%5]));return(r,a,o,l)=>{let c=.28*fa(r/.92);n.draw(c,bp(c,e),o,l),s.material.opacity=fa(r/.19)*fa((.92-r)/.14);for(let f=0;f<i;f++){let h=f/i,u=h*Math.PI*6+r*8,d=(.62+h*.65)*(1-.46*r);zn.position.set(d*Math.cos(u)*(l?.55:1),io+h*(1.7+r),d*Math.sin(u)),zn.rotation.set(u,h,u),zn.scale.setScalar(.6+h),zn.updateMatrix(),s.setMatrixAt(f,zn.matrix)}s.instanceMatrix.needsUpdate=!0}}var iE=`varying vec2 vUv;uniform float burst;
void main(){
  vec2 p=vUv-.5; float r=length(p),a=atan(p.y,p.x);
  float wave=exp(-abs(r-mix(.04,.48,burst))*73.);
  float fresnel=pow(abs(cos(a*2.+burst*3.)),4.);
  float cross=pow(abs(cos(2.*(a-.12))),26.)*exp(-r*6.);
  float pin=exp(-r*26.);
  vec3 ink=.64+.36*cos(vec3(0.,2.1,4.2)+a*1.55+r*14.+burst*3.);
  float aOut=(wave*(.48+.52*fresnel)+.84*cross+.5*pin)*sin(3.14159*burst);
  gl_FragColor=vec4(mix(ink,vec3(1.,.98,1.),clamp(cross+pin,0.,1.))*1.32,aOut);
}`;function Ap(t,e,n,{smoke:i=!0}={}){if(t==="double"){let g=new Ft,_=Ap("ascend",e,n,{smoke:!1}),y=Ap("foil",!1,n);return g.add(_.root,y.root),{root:g,draw(x,A,w,b){_.draw(x,A,w,b),y.draw(x+.15,A,w,b)},dispose(){_.dispose(),y.dispose(),g.removeFromParent()}}}let s=new Ft,r=[];function a(g,_,y){let x=y?new Rs(g,_,y):new Ut(g,_);return x.frustumCulled=!1,s.add(x),r.push(()=>{y&&x.dispose(),g.dispose(),_.dispose()}),x}let o=g=>({root:s,draw:g,dispose(){s.removeFromParent();for(let _ of r)_();s.clear()}});if(t==="new")return o(tE(a,n));if(t==="cutin")return o(nE(a,e));let l=t==="foil",c=l?32:e?30:26,f=l?u1:v_,h=a(l?new Ks(1):new Ql(1,2,3),new Ei({metalness:l?.78:.24,roughness:.21,emissive:l?4469317:6837777,transparent:!0,depthWrite:!1}),c);for(let g=0;g<c;g++)h.setColorAt(g,new dt(f[g%f.length]).multiplyScalar(1.45));let u=l?[]:[16767570,9395455].map(g=>a(new fc(.959,1,4),new Vt({color:g,transparent:!0,depthWrite:!1,side:ln}))),d,p,m;if(l){m=a(new Wt(3.42,3.42),new Bt({vertexShader:g_,fragmentShader:iE,uniforms:{burst:{value:0}},transparent:!0,depthWrite:!1})),m.position.z=.28;let g=new Uo([new G(-.5,-.46,0),new G(-.22,-.08,.14),new G(.24,.14,.03),new G(.59,.53,-.04)]);p=a(new uc(g,14,.014,3,!1),new Vt({transparent:!0,depthWrite:!1}),6);for(let _=0;_<6;_++)p.setColorAt(_,new dt(u1[_%5]).multiplyScalar(1.8))}else d=n1(a,e,{smoke:i});function v(g,_,y,x){let A=fa(l?(g-.22)/1.34:(g-.31)/.64);h.visible=A>0&&A<1,h.material.opacity=Math.min(1,A*12,(1-A)*5);for(let w=0;h.visible&&w<c;w++){let b=w*2.39996,T=w*37%101/101,M=w%2?1:-1;if(l){let R=M*(.24+T*.84)*A;zn.position.set(Math.cos(b)*(.34+A*(.34+T*.28))+R,Math.sin(b)*(.49+A*(.4+T*.3))+R,.16+A*(.21+.43*T))}else{let R=(T+A*(1.46+.57*T))%1,k=(x?.54:1)*(.74+.38*T+.13*R);zn.position.set(M*k+.045*Math.sin(b+A*10),io+R*y*_.head,-.16+.2*Math.cos(b))}x&&l&&(zn.position.x*=.36,zn.position.y*=.6);let S=(.035+T*.054)*(x?.72:1);zn.scale.set(S*(l?1:.52),S*(l?1.7:2.3+3.2*T),S*.58),zn.rotation.set(l?b+A*4:0,b+A*6,l?b+A*2:0),zn.updateMatrix(),h.setMatrixAt(w,zn.matrix)}if(h.instanceMatrix.needsUpdate=h.visible,l){let w=fa((g-.48)/.52);m.visible=w>0&&w<1,m.scale.setScalar(x?.45:1),m.material.uniforms.burst.value=w,p.visible=h.visible,p.scale.set(x?.42:1,x?.65:1,1),p.material.opacity=.82*Math.sin(A*Math.PI);for(let b=0;b<6;b++){let T=b*1.047;zn.position.set(Math.cos(T)*(.6+A*.56),Math.sin(T)*(.86+A*.63),.22),zn.rotation.set(0,T*.5,-.27+T*.16),zn.scale.setScalar(.18+.83*A),zn.updateMatrix(),p.setMatrixAt(b,zn.matrix)}p.instanceMatrix.needsUpdate=!0}else u.forEach((w,b)=>{let T=fa((g-.285-b*.035)/.43);w.visible=T>0&&T<1,w.position.z=.21-b*.04,w.scale.set((1.54+b*.22)*Math.sqrt(T)+.06,(1.83+b*.25)*Math.sqrt(T)+.08,1),x&&w.scale.multiplyScalar(.42),w.material.opacity=(1-T)*.94}),d.draw(g,_,y,x)}return o(v)}var x_=t=>Math.min(1,Math.max(0,t)),sE=t=>1-(1-x_(t))**3,y_=["#fff6ab","#ffcd43","#b56d17","#fffbea"],M_=["#fff1ff","#c3bcff","#9957ec","#ff83cc"];function ha(t,e,n){t.beginPath(),t.moveTo(n[0],n[1]);for(let i=2;i<n.length;i+=2)t.lineTo(n[i],n[i+1]);t.closePath(),t.fillStyle=e,t.fill()}function rE(t,e){let n=t.createLinearGradient(0,-.72,.56,.69);n.addColorStop(0,e[3]),n.addColorStop(.26,e[1]),n.addColorStop(.5,e[2]),n.addColorStop(.83,e[0]),n.addColorStop(1,e[2]),ha(t,n,[0,-1,.83,-.12,0,1]);let i=t.createLinearGradient(0,-1,.83,-.12);i.addColorStop(0,e[2]),i.addColorStop(.54,e[0]),i.addColorStop(1,e[1]),ha(t,i,[0,-1,.83,-.12,.24,.05]),ha(t,e[3],[0,-1,.24,.05,0,-.12]),ha(t,e[0],[0,-.12,.24,.05,0,1]),ha(t,e[1],[.24,.05,.83,-.12,.44,.23]),ha(t,e[3],[.24,.05,.83,-.12,.31,.065]),ha(t,e[2],[0,1,.24,.05,.13,.53])}function aE(t,e,n,i,s){t.save(),t.globalAlpha=i;for(let r=0;r<s;r++){t.save(),t.rotate(r*2.39996);let a=e*(.32+n*(.78+r%5*.14)),o=e*(.12+r%4*.1),l=e*(r%3===0?.024:.008);ha(t,(r%2?y_:M_)[r%4],[a,0,a+o,-l,a+o*1.24,0]),t.restore()}t.restore()}function __(t,e){let n=e.compact||e.multiCard,i=document.createElement("div");i.className="double-reveal"+(n?" batch":""),i.setAttribute("aria-hidden","true");let s=document.createElement("canvas");i.append(s),t.append(i);let r=s.width=n?320:720,a=s.height=n?448:r,o=s.getContext("2d");function l(c,f){let h=x_((c-.32)/1.03),u=f?Math.min(f.x,t.clientWidth-f.x,r/a*f.y,r/a*(t.clientHeight-f.y)):0,d=f?Math.min(e.multiCard?f.statAnchor.width:f.width*(n?1.55:2.75),2*(u-3)):0;if(i.hidden=d<=0||h===0||h===1,i.hidden)return;i.style.left=f.x+"px",i.style.top=f.y+"px",i.style.width=d+"px",i.style.opacity=String(Math.sin(h*Math.PI)),o.clearRect(0,0,r,a),o.save(),o.translate(r*.5,a*.5);let p=Math.min(r,a)*.225,m=sE(Math.min(1,h*2.2));aE(o,p,m,1-h,n?16:36);for(let v of[-1,1]){o.save(),o.scale(v,1),o.translate(p*(.32+.38*m),p*.05);for(let g=0;g<4;g++)o.save(),o.rotate(.34+m*.44+g*.26),o.translate(p*(.08+g*.085)*m,-p*(.04+g*.085)*m),o.scale(p*(.29-g*.049),p*(.87-g*.16)),rE(o,v<0?y_:M_),o.restore();o.restore()}o.restore()}return{paint:l,remove:()=>i.remove()}}var b_=t=>Math.max(0,Math.min(1,t)),Xi=(t,e,n)=>b_((t-e)/(n-e)),or=new Path2D;or.moveTo(0,134);or.arcTo(-94,134,-94,127,7);or.arcTo(-94,-134,-87,-134,7);or.arcTo(94,-134,94,-127,7);or.arcTo(94,134,87,134,7);or.closePath();var Ep=2*456-56+2*Math.PI*7,Tl=new Path2D("M0 -1 L.16 -.19 L1 0 L.16 .19 L0 1 L-.16 .19 L-1 0 L-.16 -.19 Z"),oE=new Path2D("M-91 -97 Q-90 -121 -69 -127 L-53 -130 M-86 -130 Q-76 -127 -81 -118 Q-90 -114 -90 -104 M-88 -125 L-82 -128 L-84 -121 L-90 -119 Z M-78 -123 Q-69 -124 -63 -128"),lE=new Path2D("M-41 -132 Q-21 -133 -10 -127 L0 -134 L10 -127 Q21 -133 41 -132 M-22 -128 L-10 -125 L0 -119 L10 -125 L22 -128 M0 -132 L5 -127 L0 -122 L-5 -127 Z"),S_=.04,p1=S_+.26/(1.25*1.25),oo=.3,m1=.06,w_=p1+oo+m1,T_=.045,g1=[-52,-26,0,26,52],Cp=w_+T_*(g1.length-1)+.06,A_=Cp+.14,d1=new Path2D("M0 -6 L5 0 L0 6 L-5 0 Z");function E_(t){let e=(t-w_)/T_,n=Xi(t,Cp,A_);return{charge:e,lit:Math.min(g1.length,Math.max(0,1+Math.floor(e))),burst:n,flash:Math.sin(Math.PI*n),released:t>=Cp}}var ao;function cE(){if(ao)return ao;ao=document.createElement("canvas"),ao.width=448,ao.height=616;let t=ao.getContext("2d");t.setTransform(2,0,0,2,224,308);let e=t.createLinearGradient(-80,-134,67,134);e.addColorStop(0,"#ffcc5921"),e.addColorStop(.47,"#ffdc8010"),e.addColorStop(1,"#ffc3441c"),t.fillStyle=e,t.fill(or),t.strokeStyle="#ffb93491",t.shadowColor="#ffae25",t.shadowBlur=17,t.lineWidth=3.4,t.stroke(or);let n=t.createLinearGradient(-94,-134,94,134);n.addColorStop(0,"#fffad8"),n.addColorStop(.32,"#ffe491bb"),n.addColorStop(.62,"#fffbe6"),n.addColorStop(1,"#ffe996"),t.strokeStyle=n,t.shadowColor="#ffdf76",t.shadowBlur=6,t.lineWidth=1.45,t.stroke(or),t.lineCap="round",t.lineJoin="round";for(let i of[-1,1]){t.save(),t.scale(1,i),t.strokeStyle="#ffe596df",t.lineWidth=1.1,t.stroke(lE);for(let s of[-1,1])t.save(),t.scale(s,1),t.strokeStyle="#fff2b3",t.lineWidth=1.45,t.stroke(oE),t.translate(-83,-123),t.scale(3,5.5),t.fillStyle="#fffbe7",t.fill(Tl),t.restore();t.restore()}return ao}function C_(t){let e=document.createElement("canvas");e.className="break-drop-frame",e.setAttribute("aria-hidden","true"),e.width=448,e.height=960;let n=e.getContext("2d");n.scale(2,2);function i(c,f){n.strokeStyle=c,n.lineWidth=f,n.stroke(or)}function s(c,f,h){let u=h*(1-Xi(f,0,.09)),d=18+108*c*c;n.save();for(let p of[.48,.22])n.save(),n.translate(0,-p*d),n.globalAlpha=u*(p>.3?.2:.4),i(p>.3?"#dbb5ff":"#ffe09a",p>.3?1.3:2.3),n.restore();n.globalAlpha=u;for(let p of[-119,123]){let m=n.createLinearGradient(0,p-d,0,p);m.addColorStop(0,"#edb5ff00"),m.addColorStop(.3,"#ffbf6530"),m.addColorStop(.78,"#ffc75bcb"),m.addColorStop(1,"#fff9cb"),n.fillStyle=m;for(let v of[-1,1])n.save(),n.scale(v,1),n.beginPath(),n.moveTo(90,p),n.quadraticCurveTo(96,p-d*.62,91,p-d),n.quadraticCurveTo(91,p-d*.43,85,p),n.fill(),n.fillRect(82,p-d*.71,1.4,d*.71),n.fillRect(96,p-d*.91,1,d*.91),n.restore()}n.restore()}function r(c,f){if(c>oo+m1)return;let u=Ep*Xi(c,0,oo),d=1-Xi(c,oo,oo+m1);n.save(),n.lineCap="round",n.globalAlpha=f*(1-Xi(c,0,.065))*.6,i("#fff4b8",3.8),n.globalAlpha=f*d;for(let[v,g,_]of[[154,7,"#ffb73966"],[92,4.4,"#ffcf66"],[37,2.8,"#fff6bc"],[12,2,"#ffffff"]]){let y=Math.min(u,v*d);y<=0||(n.setLineDash([y,Ep-y]),n.lineDashOffset=y-u,i(_,g))}let p=Math.PI*7/2,m=87+p/2;for(let[v,g,_]of[[-91,131,254],[-91,-131,174],[91,-131,254],[91,131,174]]){let y=Math.sin(Math.PI*Xi(c,oo*m/Ep,oo*m/Ep+.07));y>.001&&(n.save(),n.translate(v,g),n.scale(9*y,14*y),n.fillStyle="#fffbe5",n.fill(Tl),n.restore()),m+=_+p}n.restore()}function a(c){let f=Xi(c,0,.31),h=Math.sin(Math.PI*f)**.65;if(h<=.001)return;let u=127-263*(1-(1-f)**1.7),d=134-203*f**2,p=(u+d)*.5,m=n.createLinearGradient(0,u,0,d);m.addColorStop(0,"#ffffff"),m.addColorStop(.16,"#fff3a3"),m.addColorStop(.42,"#ffd451"),m.addColorStop(.76,"#e9842bc9"),m.addColorStop(1,"#bb642300");for(let v of[-1,1])n.save(),n.scale(v,1),n.globalAlpha=h,n.fillStyle=m,n.beginPath(),n.moveTo(89,d),n.bezierCurveTo(57,p+31,86,p+4,82,u),n.bezierCurveTo(100,p-2,76,p+17,91,d),n.fill(),n.strokeStyle="#fff4ba",n.lineWidth=1.7,n.beginPath(),n.moveTo(91,d),n.bezierCurveTo(64,p+24,93,p,82,u),n.stroke(),n.translate(82,u),n.scale(7+7*h,21*h),n.fillStyle="#fffbda",n.fill(Tl),n.restore()}function o(c){g1.forEach((f,h)=>{n.save(),n.translate(f,134);let u=h<c.lit,d=Math.sin(Math.PI*b_(c.charge-h));n.strokeStyle=u?"#fff2af":"#ce9bff",n.fillStyle=u?"#ffc04d":"#553579",n.lineWidth=1.35,n.fill(d1),n.stroke(d1),n.beginPath(),n.moveTo(0,-4.7),n.lineTo(3.9,0),n.lineTo(0,3.8),n.fillStyle=u?"#fffadc":"#ad82cf",n.fill(),c.flash>.001&&(n.save(),n.globalAlpha*=c.flash,n.scale(1+2.6*c.burst,1+1.65*c.burst),n.lineWidth=1.2,n.strokeStyle="#cf8cff",n.shadowColor="#a944ff",n.shadowBlur=6,n.stroke(d1),n.restore());let p=Math.max(d,c.flash);p>.001&&(n.scale(3+11*p,4+12*p),n.fillStyle="#fff8c9",n.shadowColor="#ffbe31",n.shadowBlur=7*p,n.fill(Tl)),n.restore()})}function l(c,f=0,h){let u=Xi(c,S_,p1),d=c-p1,p=Xi(d,0,.22),m=h?1-Xi(c,Cp+.055,A_):1-Xi(d,.22,.46);if(e.hidden=c<=0||m<=0,e.hidden)return;n.clearRect(0,0,224,480),n.save();let v=-145*(1-u**2.6);n.translate(112,322+v-4*Math.sin(Math.PI*p)),n.rotate(f);let g=Xi(c,0,.075)*m;if(u>0&&d<.09&&s(u,d,g),n.globalAlpha=g,n.drawImage(cE(),-112,-154,224,308),h&&o(h),d>=0){a(d),r(d,m);for(let _ of[-1,1]){let y=t?15:10;for(let A=0;A<y;A++){let w=(A*37+11)%97/97,b=Xi(d,w*.045,.21+w*.22);b===0||b===1||(n.save(),n.globalAlpha=m*Math.sin(Math.PI*b)**.55,n.translate(_*(88-(9+w*22)*Math.sin(b*Math.PI)),121-(35+w*115)*b*(2-b)+18*b*b),n.rotate(_*(w*3+b*5)),n.scale(2+2.4*w,4+6*w),n.fillStyle=A%4===0?"#c293ff":A%2?"#fff6c1":"#ffb330",n.fill(Tl),n.restore())}let x=Math.sin(Math.PI*Xi(d,0,.17));n.save(),n.globalAlpha=x,n.translate(_*81,126),n.scale(17*x,34*x),n.fillStyle="#fffbe3",n.fill(Tl),n.restore()}}n.restore()}return{canvas:e,paint:l}}var ci=t=>Math.min(1,Math.max(0,t)),Yt=(t,e)=>{let n=document.createElement("div");return n.className=t,e&&(n.textContent=e),n};function R_(t,e,n,i){let s=Yt("stat-counter"),r=Yt("stat-caption",e);i>n&&r.append(Yt("stat-gain","+"+(i-n)));let a=Yt("stat-wheels"),o=String(i).length,l=Array.from({length:o},(c,f)=>{let h=Yt("stat-digit"),u=Yt("stat-strip");return h.append(u),a.append(h),{place:10**(o-1-f),strip:u,current:null}});return s.append(r,a),t.append(s),c=>{for(let f of l){let{current:h,next:u,offset:d}=sd(c,f.place);f.current!==h&&(f.strip.textContent=(h||"\xA0")+`
`+u,f.current=h),f.strip.style.transform="translateY("+-d+"em)"}}}function hE(t,e){let n=t.isMaxBreakNow,i=Yt("double-cutin"),s=["upper","lower"].map(a=>{let o=Yt("double-cutin-half "+a),l=Yt("double-cutin-panel"),c=Yt("double-cutin-portrait"),f=document.createElement("img"),h="./assets/series-"+t.seriesId+".webp";f.alt="",f.src=e?.(t)||h,f.addEventListener("error",()=>{f.src=h},{once:!0}),c.append(f);let u=Yt("double-cutin-copy");return u.append(Yt("double-cutin-tag",n?"JACKPOT // MAX BREAK \xD7 KIRA":"JACKPOT // DOUBLE TRIGGER"),Yt("double-cutin-title","LIMIT BREAK \xD7 KIRA FOIL"),Yt("double-cutin-subtitle",n?"\u6EE1\u7834\u8FBE\u6210 \xD7 \u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834 \xD7 \u9540\u5F69\u95EA\u5361"),Yt("double-cutin-card",t.name),Yt("double-cutin-level","\u25C6 "+t.prevBreakLevel+" \u2192 "+t.newBreakLevel+" \u25C6")),l.append(c,u),o.append(l),i.append(o),o});function r(a,o){let c=1-(1-ci(a/.19))**3,f=ci((a-o+.3)/.3),h=1+.045*ci(a/o);i.style.opacity=String(1-f**2),i.style.setProperty("--entry-x",-120*(1-c)+"%"),i.style.setProperty("--push",String(h)),s.forEach((u,d)=>{let p=d===0?-1:1;u.style.transform="translate("+p*105*f+"%, "+p*35*f+"%)"})}return{root:i,paint:r}}function P_(t,e){let n=new Map;function i(){let o;for(let l of n.values())l.spot?.opacity>(o?.opacity??0)&&(o=l.spot);t.classList.toggle("is-lit",!!o),o&&(t.style.setProperty("--spot-x",o.box.x+"px"),t.style.setProperty("--spot-y",o.box.y+"px"),t.style.setProperty("--spot-size",o.box.width*.82+"px"),t.style.setProperty("--spot-opacity",String(o.opacity)),t.style.setProperty("--spot-ink",o.foil?"#57478c":"#675131"))}function s(o){let l=n.get(o);l?.root?.remove(),l?.statAnchor?.remove(),l?.doubleEffect?.remove(),n.delete(o),i()}function r(o,l){let c=o.card,f=l==="double";if(s(o.index),l==="cutin"){let U=hE(c,e);o.multiCard&&U.root.classList.add("slot-cutin"),U.root.dataset.slot=o.index,t.append(U.root),n.set(o.index,U);return}if(l==="new"){let U=Yt("new-reveal"+(o.multiCard||o.compact?" batch":""));U.dataset.slot=o.index,U.hidden=!0;let O=Yt("new-seal"),j=Yt("new-impact"),q=Yt("new-register");for(let Me=0;Me<16;Me++){let De=Yt("new-ray");De.style.setProperty("--angle",Me*22.5+9+"deg"),j.append(De)}for(let Me=0;Me<4;Me++)q.append(Yt("new-corner"));let fe=Yt("new-caption","// \u9996\u6B21\u6536\u5F55");fe.append(Yt("new-rank",c.rarity)),O.append(Yt("new-word","NEW!"),fe),U.append(j,q,O),t.append(U),n.set(o.index,{root:U,seal:O,rays:j,frame:q});return}let h=l==="foil"||f,u=l==="ascend"||f,d=f?__(t,o):null,p=l+(o.compact||o.multiCard?" batch":""),m=Yt("reveal-card-fx "+p),v=Yt("reveal-stat-anchor "+p);m.dataset.slot=v.dataset.slot=o.index,m.hidden=!0;let g=Yt("reveal-slug"),_=Yt("reveal-title",f?"LIMIT BREAK \xD7 KIRA":h?c.didFoilUpgrade?"\u2726 FOIL UPGRADE":"\u2726 KIRA FOIL":"LIMIT BREAK"),y=Yt("reveal-subtitle",f?c.isMaxBreakNow?"\u6EE1\u7834\u8FBE\u6210 \xD7 \u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834 \xD7 \u9540\u5F69\u95EA\u5361":h?c.didFoilUpgrade?"\u95EA\u5361\u5347\u683C":"\u9540\u5F69\u95EA\u5361":"\u754C\u9650\u7A81\u7834");g.append(_,y);let x=Yt("reveal-stat-jump"),A=Yt("reveal-register"),w=[],b=Yt("max-break-seal","\u2605 MAX LIMIT BREAK \u2605");b.hidden=!0,x.append(Yt("jump-mult",f?"\u7A81\u7834 "+c.prevBreakLevel+"\u2192"+c.newBreakLevel+" \xB7 \u95EA\u5361 \xD71.1":h?"\xD71.1":"\u5F53\u524D\u500D\u7387 \xD7"+(1+.05*c.newBreakLevel).toFixed(2)));let{fromAtk:T,fromHp:M,toAtk:S,toHp:R}=a1(c,l),k={};if(S>T||R>M){x.classList.add("has-gains");let U=Yt("stat-pair");k.atk=R_(U,"ATK",T,S),k.hp=R_(U,"HP",M,R),x.append(U)}let F=u?C_(c.isMaxBreakNow):null;if(u){A.append(Yt("break-counter",c.prevBreakLevel+" \u2192 "+c.newBreakLevel));for(let U=1;U<=5;U++){let O=Yt("break-gem");A.append(O),w.push(O)}g.append(b,A),m.append(F.canvas,Yt("ascend-trails"))}m.append(g),t.append(m),v.append(x),t.append(v);let D=t.getBoundingClientRect();n.set(o.index,{layerWidth:D.width,root:m,heading:g,stats:x,statAnchor:v,crown:b,chain:w,counters:k,doubleEffect:d,dropFrame:F})}function a(o,l,c){let f=n.get(o.index);if(!f)return;let{phase:h,t:u,length:d}=l,p=h==="double",m=h==="foil"||p,v=h==="ascend"||p;if(h==="cutin"){if(o.multiCard){if(f.root.hidden=!c,!c)return;f.root.style.left=c.x+"px",f.root.style.top=c.y+"px",f.root.style.width=Math.min(c.width,c.statAnchor.width)+"px"}f.paint(u,d);return}if(!f.root||!c)return;f.root.hidden=u>=d,f.doubleEffect?.paint(u,c);let{root:g,seal:_,rays:y,heading:x,stats:A,crown:w,chain:b,counters:T,statAnchor:M}=f,S=c.width,R=S*1.4;g.style.left=c.x+"px",g.style.top=c.y+"px",g.style.width=S+"px";let k=ci((d-u)/(m?.24:.17)),F=h==="new"&&["SR","SSR","UR"].includes(o.card.rarity);if(o.multiCard||(f.spot=!p&&(m||v)||F?{box:c,foil:m,opacity:ci(u/.14)*k*(F?.49:o.compact?.72:.93)}:null,i()),_){let q=ci(u/.16),fe=ci((u-.16)/.16),Me=ci((u-.54)/.28)**2,De=1+.58*(1-q)**2+.09*Math.sin(fe*Math.PI)-.76*Me;_.style.left=50+(100*.11-50)*Me+"%",_.style.top=56+(100*-.005-56)*Me+"%",_.style.transform="translate(-50%,-50%) rotate("+(-16+9*q+-10*Me)+"deg) scale("+De+")",_.style.setProperty("--register-offset",(1-q)*.09+.018*Math.sin(fe*Math.PI)+"em"),_.style.setProperty("--new-glint",150-200*ci((u-.16)/.38)+"%"),f.frame.style.transform="rotate("+(-7+7*q)+"deg) scale("+(1.19-.19*q+.035*Math.sin(fe*Math.PI))+")",g.style.opacity=String(ci(u/.035)*k);let pe=ci((u-.1)/.53);y.style.transform="scale("+(.54+.75*(1-(1-pe)**3))+")",y.style.opacity=String(ci(u/.1)*(1-pe*pe));return}g.style.setProperty("--head-inset",Math.max(10,115+R/2-c.y)+"px");let D=v&&o.card.isMaxBreakNow?E_(u):null;g.style.opacity=String(D?ci((d-u)/.085):k);let U=ci((u-(p?.15:m?.49:.2))/.105);if(x.style.opacity=String(U),x.style.transform="translateX(-50%) skewX(-10deg) rotate(-3deg) translateX("+(1-U)*-22+"px)",v){if(f.dropFrame.paint(u,c.roll,D),!p&&!o.multiCard&&!o.compact&&S>185&&f.layerWidth>560){let fe=c.x+S*.72+100<f.layerWidth?1:-1,Me=Math.max(110,Math.min(f.layerWidth-110,c.x+fe*S*.67));x.style.left=S/2+Me-c.x+"px"}g.style.setProperty("--rise",-R*.48*l.pillar.head+"px"),g.style.setProperty("--rise-alpha",String(Math.sin(Math.PI*ci((u-.3)/.65)))),b.forEach((fe,Me)=>{let De=!D&&Me===o.card.newBreakLevel-1&&l.level<o.card.newBreakLevel,pe=D?Math.max(D.flash,Math.sin(Math.PI*ci(D.charge-Me))):Me===l.level-1?Math.sin(Math.PI*ci((u-.49)/.19)):0;fe.classList.toggle("lit",Me<(D?D.lit:l.level)),fe.classList.toggle("pending",De),fe.style.setProperty("--pending",String(.42+.58*Math.abs(Math.sin(u*17)))),fe.style.setProperty("--burst",String(pe))});let q=!!D?.released;w.hidden=!q,g.classList.toggle("maxed",q),q&&w.style.setProperty("--slam",String(1+.16*D.flash))}let O=c.statAnchor;M.style.left=O.x+"px",M.style.width=O.width+"px",M.style.setProperty("--slot-bottom",O.bottom+"px"),l.statRoll&&T.atk&&(T.atk(l.statRoll.atk),T.hp(l.statRoll.hp),A.classList.toggle("landed",l.statRoll.progress===1));let j=ci((u-(m&&!p?.37:.13))/.13);M.style.opacity=String(j*l.statOpacity)}return{mount:r,paint:a,clear:s}}var v1=class extends dl{setSize(e,n){super.setSize(Math.max(1,Math.round(e/2)),Math.max(1,Math.round(n/2)))}};function uE(t,e,n,i,s){let r=new Ko({canvas:t,context:n,alpha:!0,antialias:!0,powerPreference:"high-performance"});r.setClearColor(0,0),r.toneMapping=Is;let a=r.capabilities.getMaxAnisotropy();e.touchStage=s,e.anisotropy=Math.min(16,a);let o=Oy(e,a);e.cardBacks=o,r.shadowMap.enabled=!i,r.shadowMap.type=Eh;let l=new yr,c=new Jn(26,1,.1,60);c.position.set(0,0,14),c.lookAt(0,0,0);let f=yd(r);l.environment=f.texture,l.environmentIntensity=1.05;let h=new _r(16054527,2.12);h.position.set(...Pg),h.castShadow=!i,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-6,right:6,top:5,bottom:-5}),h.shadow.bias=-7e-4,h.shadow.normalBias=.008,l.add(h);let u=new _r(14478591,1);u.position.set(4,-1,4),l.add(u);let d=new _r(16777215,1.4);d.position.set(2.5,4,-3),l.add(d);let p=new vc(15528954,5069156,.77);l.add(p);let m=new Ft,v=new Ft,g=new Ft;l.add(m);let _=null;m.add(v,g);let y=_M(g),x=p_(m),A,w,b,T,S=!i&&r.extensions.has("EXT_color_buffer_float")?[...n.getInternalformatParameter(n.RENDERBUFFER,n.RGBA16F,n.SAMPLES)].filter(K=>K>=2&&K<=8):[];if(S.length){let K=new Kn(1,1,{type:Bi});A=new wd(r,K),T=new Td(l,c),A.addPass(T),w=new v1(new Ue(1,1),.21,.2,1.03),Object.assign(w.blendMaterial,{blending:Ch,blendSrc:zo,blendDst:zo,blendEquation:Es,blendSrcAlpha:Rh,blendDstAlpha:zo,blendEquationAlpha:Es}),A.addPass(w),b=new Ad,b.uniforms.packOutput={value:!1},b.material.fragmentShader=b.material.fragmentShader.replace("uniform sampler2D tDiffuse;",`uniform sampler2D tDiffuse;
uniform bool packOutput;`).replace("gl_FragColor = sRGBTransferOETF( gl_FragColor );",`
        float coverage = packOutput ? gl_FragColor.a : 1.0;
        gl_FragColor.rgb = coverage * sRGBTransferOETF(vec4(gl_FragColor.rgb / max(coverage, 1e-5), 1.0)).rgb;
      `),b.needsSwap=!1,A.addPass(b)}let R=1,k=1,F=1,D=!0,U=null,O=1,j="",q=0,fe=0,Me=5,De=4,pe=0,Ie=0,ae=0,ye=0,Ye=0,Ae=0,Ne=null,Be=null,ee=null,Ee=null,ie=null,oe=[],C=null,X=null,J=0,te=0,he=-1,Fe=9,le=null,I=null,P=null,Z=null,xe=null,Te=null,ue=0,He=[],ze=null,Re=null,ot=0,ke=0,nt=!1,Je=[],lt=0,st=new Ue,gt=new yc,wt=new Ue,mt=qn(),$=qn(),$e=wp(),_e=a_(r,l,c,e,()=>A&&D?A.readBuffer:null),Le=qn(),it=!1,We=null,Dt=0,en=0,Cn=0,zt=0;function xn(K){K&&(K.removeFromParent(),ki(K))}function fi(){Si(),le&&xn(le.outgoing);let K=new Ft;K.add(...v.children),xe={mode:j,root:K,book:Ne,picks:Je,key:Z}}function Si(){xn(xe?.root),xe=null}function lr(K,Y){if(xe?.mode!==K||K==="carousel"&&xe.key!==Y)return null;let de=xe;return xe=null,we(K),v.add(...de.root.children),Ne=de.book,Je=de.picks,de}let $n=new Map,Bn=new Set;function re(){for(let K of $n.values())K.dispose();$n.clear()}function we(K,Y=!1){xn(_),_=null,_e.clear(),Y||(x.stop(),t.classList.remove("inspection-strike")),(j==="binder"&&K!=="binder"&&K!=="carousel"||j==="carousel"&&K==="inspect")&&fi(),(K==="binder"||K==="carousel"||K!=="inspect"&&xe?.mode==="carousel")&&Si(),ee?.root.removeFromParent(),re(),Bn.clear(),ki(v),ie=null,y.reset(),t.style.cursor="";let Se=K==="pack"||K==="shop",Xe=K==="binder";h.color.set(Xe?16775406:16054527),h.intensity=Xe?2.25:Se?1.26:2.12,u.intensity=Xe?.38:1,d.intensity=Xe?.32:1.4,p.intensity=Xe?.64:.77,l.environmentIntensity=Xe?.78:Se?.82:1.05,c.position.set(0,0,14),c.zoom=1,c.lookAt(0,0,0),j=K,b&&(b.uniforms.packOutput.value=K==="pack"),fe=0,lt=0,Ne=Be=ee=Ee=C=X=le=I=null,oe=[],Je=[],Le.set(0,0,0),ot=ke=0,he=-1,J=te=ae=ye=0,K!=="inspect"&&(ze=null)}function Pe(K,Y){Me=K,De=Y,ge()}function ge(){c.aspect=R/k;let K=be()*(k/F);if(c.fov=2*Math.atan(K/28)*180/Math.PI,U){let{left:Y,top:de,width:ne,height:W}=U;c.setViewOffset(R,F,-Y,-de,ne,W)}else c.clearViewOffset()}function be(){return Math.max(De,Me*F/R)}function rt(K,Y,de,ne=0,W=null,Se=!0){if(R=K,F=Y,k=Y+2*ne,U=W,D=Se,O=de,r.setDrawingBufferSize(W?.width??R,W?.height??k,O),A&&Se){r.getDrawingBufferSize(wt);let{x:Xe,y:Oe}=wt,at=Xe*Oe<=175e4?8:4,ut=Math.max(Math.min(...S),...S.filter(Gt=>Gt<=at)),Rt=A.readBuffer;Rt.samples!==ut&&(Rt.dispose(),Rt.samples=ut),A.setSize(Xe,Oe)}j==="reveal"?H():j==="arena"&&We&&We.portrait!==ve()?me():ge()}function et(K,Y,de){let ne=K.children.map(Xe=>Xe.userData.card),W=Sl(ne,de?0:Math.floor(ne.length/2)),Se=K.children.map((Xe,Oe)=>({model:Xe,position:Xe.position.clone(),roll:Xe.rotation.z,track:W[Oe]}));return{outgoing:K,departing:Se,compact:de,elapsed:0,tracks:Sl(Y,de?0:Math.floor(Y.length/2))}}function bt(K,Y=0,de){let ne=j==="binder",W=ne?Math.sign(Y-ue):0,Se=ne?Z:lr("binder",de)?.key;if(!Ne)we("binder"),Ne=yM(e,K.slice(0,5)),v.add(Ne.root);else if(W||Se!==de){le&&xn(le.outgoing);let Oe=!W&&Se?.width===de.width?de.slots.map(ut=>Se.slots.indexOf(ut)):[],at=Ne.refill(K.slice(0,5),Oe,_e.take(JSON.stringify(de)));W?le=et(at,K,!1):(xn(at),le=null)}Z=de,ue=Y,he=-1,Je=[...Ne.cards];let Xe=lf(Ne.cards.length);Pe(Xe.width,Xe.height)}function Qe(K,Y,de=0,ne){if(!lr("carousel",ne)){if(de&&j==="carousel"){le&&xn(le.outgoing);let W=new Ft;v.add(W),W.add(...Je),le=et(W,K,!0)}else we("carousel");Je=K.map((W,Se)=>{let Xe=s.matches,Oe=Xa(e,W,{printWidth:e.tableWidth,fullBack:!1,flatFront:Xe,deferFront:Xe,compactEffects:Xe?"display":void 0});return Oe.userData.index=Se,v.add(Oe),Oe})}Z=ne,$e.open(Y,0),Pe(ss.width,ss.height)}function tt(K=1,Y=[],de=!1){we("pack"),pe=Ie=0;let ne=new Ft,W=new Ft,Se=hl(e,K,s.matches);for(let[Pt,Nt]of Y.entries()){let Et=hl(e,Nt,s.matches),Ct=Pt%2?1:-1,tn=Math.floor(Pt/2);Et.pack.rotation.set(-.1,Ct*-.23,Ct*(-.21-tn*.12)),Et.pack.position.set(Ct*(.69+tn*.29),tn*.13,-.35-Pt*.08),W.add(Et.pack)}ne.position.z=.24,W.position.z=-ne.position.z;let Xe=[],Oe=new Set;for(let[Pt,Nt]of[[Se.lower,"body"],[Se.strip,"strip"],[W,"pile"]])Pt.traverse(Et=>{Et.material&&(Oe.add(Et.material),Et.material=Et.material.clone(),Xe.push({material:Et.material,opacity:Et.material.opacity,part:Nt}))});for(let Pt of Oe)Pt.dispose();let at=Pd(s.matches),ut=new Pn(at.canvas);ut.colorSpace=on,ut.generateMipmaps=!1,ut.minFilter=si;let Rt=new Ut(new Wt(oi*Cr,oi*(ti+ps)),new Vt({map:ut,transparent:!0,depthWrite:!1,toneMapped:!1}));Rt.visible=!1;let Gt=new Oo(16777215,0,1.25),wn=new Oo(15936511,0,1.25);Rt.position.set(0,ad+oi*(ti-ps)/2,-.09),Se.lower.add(Rt,Gt,wn),ne.add(W,Se.pack),Be={group:ne,background:W,...Se,fades:Xe,radiance:at,mist:Rt,bounce:Gt,prismBounce:wn,deformSeal:Gy(Se.strip)},v.add(ne),Pe(de?Y.length?3.8:2.9:Y.length?4.42:3.96,de?4:4.22)}function sn({pitch:K,yaw:Y,roll:de,bob:ne,inspection:W,free:Se}){Be.group.rotation.set(K+Ie*Se,Y+pe*Se,de,"YXZ"),Be.group.position.y=ne,Be.pack.scale.setScalar(1+W*.14)}function St(K,Y,de){let ne=JSON.stringify([de.mobile,de.short,Y.map(({id:W,price:Se,coverRevision:Xe})=>[W,Se,Xe])]);if(ee?.key!==ne){if(we("shop"),Te?.key!==ne){xn(Te?.root);let W=new Ft,Se=xM(W,Y,K,de),Xe=Y.map(({id:Oe},at)=>{let{pack:ut}=hl(e,Oe,de.mobile);return ut.rotation.set(-.03,-.22,-.09),ut.userData.index=at,W.add(ut),ut});Te={key:ne,root:W,items:Xe,...Se}}ee=Te,Je=ee.items,v.add(ee.root),Pe(de.width,de.height)}ee.select(K),ee.placeItems(Je)}function xt(){if(j!=="pack"||!Be)return null;let K=Vy.map(Y=>(mt.fromArray(Y),E(Be.pack,mt)));return od(...K,K[1][2]/K[0][2])}function E(K,Y){K.localToWorld(Y).applyMatrix4(c.matrixWorldInverse);let de=-Y.z;return Y.applyMatrix4(c.projectionMatrix),[(1+Y.x)*R/2,(1-Y.y)*k/2,de]}function V(K,Y){let de=Y===void 0?Je.find(Xe=>Xe.userData.card?.id===K):oe[Y];if(P=null,!de||!["binder","carousel","reveal"].includes(j))return;let ne=t.getBoundingClientRect(),W=de.getWorldPosition(qn()).project(c),Se=de.localToWorld(qn(.775,0,0)).project(c);P={x:ne.left+(W.x+1)*ne.width/2,y:ne.top+(1-W.y)*ne.height/2,width:Math.abs(Se.x-W.x)*ne.width}}function Q(K,Y=1,de=!1,ne=!1,W){let Se=j==="inspect"&&K.id===ze,Xe=Se&&Re==="pending",Oe=Se&&K.isFoil&&!He[0]?.isFoil&&Y===0,at=P;P=null;let ut=ne&&j==="inspect"?Ee:null;if(ut?.removeFromParent(),we("inspect",ne||Se&&Y!==0),ne&&x.select(K.mystery?0:bn(K)),ut&&(ie={model:ut,position:ut.position.clone(),yaw:ut.rotation.y,light:ut.userData.inspectionLight??0},v.add(ut),lt=1),!Se||ne){ye=ae=0;let Rt=K.mystery||bn(K)===2;pe=Rt?-.12:0,Ie=Rt?-.06:0,Ae=ne?pe:-.39,Ye=ne?Ie:-.12}if(Oe&&(pe=Ae=Math.round(Ae/Wi)*Wi,Ie=Ye=0),ze=K.id,Re=K.artStatus,He=[K],Ee=Xa(e,K,{sweep:Y,frontSheet:W}),Ee.userData.index=0,v.add(Ee),Je=[Ee],K.sealed||K.sealBrokenAt!=null?Pe(no.width,no.height):de?Pe(ss.width,ss.height):Pe(2.12,2.79),at){let Rt=t.parentElement.getBoundingClientRect(),Gt=be()/F;I={source:qn((at.x-Rt.left-Rt.width/2)*Gt,(Rt.top+Rt.height/2-at.y)*Gt,0),scale:at.width*Gt/1.55}}if(Xe&&K.artStatus==="ready"){let Rt=qn(0,.08,.25),Gt=rd[bn(K)];y.shock(Rt,Gt,2.8),y.burst(Rt,Gt,88,1.35)}}function H(){it?Pe(ss.width,ss.height):oe.length>3&&R/F<1.12?Pe(5.85,5.47):Pe(Math.max(3.9,oe.length*1.83),3.58)}function B(K){let Y=R/F<1.12,de=Y?3:5,ne=Math.floor(K/de),W=Math.min(de,oe.length-ne*de),Se=K%de-(W-1)/2;return{x:Se*(Y?1.63:1.64),y:Y&&oe.length>de?(.5-ne)*2.38:Math.cos(Se*.68)*.21,z:.06+K*.014,roll:Se*-.052}}function se(K,Y,de=[],ne=!1,W=Y.at(-1)??0){let Se=j==="reveal"&&K.length===He.length&&K.every((Oe,at)=>Oe.id===He[at]?.id),Xe=Se?oe.map(Oe=>Oe.rotation.y):null;we("reveal"),He=K;for(let Oe of Y)Bn.add(Oe);it=ne,ne&&$e.open(W,0),Se&&(fe=1.1),oe=K.map((Oe,at)=>{let ut=Xa(e,Oe.didLimitBreak?{...Oe,revealInk:!0}:Oe,{printWidth:e.tableWidth,backFacing:!0,sweep:de[at]??1,deferFront:s.matches&&ne&&!Bn.has(at),fullBack:!s.matches,flatFront:s.matches,compactEffects:s.matches?"reveal":void 0,foilCue:ar(Oe)&&Oe.foilRevealMode==="direct",newBadge:la(Oe)});return ut.userData.index=at,ut.rotation.y=Xe?.[at]??(Bn.has(at)?0:Math.PI),ut.userData.flipAngle=ut.rotation.y,v.add(ut),ut}),Je=oe,H()}function Ce(K,Y,de){let ne=oe[K];if(ne?.userData.mountFront?.(),ne&&delete ne.userData.mountFront,!Y&&de&&!nt&&!Bn.has(K)){let W=bn(He[K]),Se=oe[K].position;W>1&&y.shock(Se,rd[W],2.29),y.burst(Se,rd[W],W>1?47:18,W>1?.8:.56)}Bn.add(K),Y&&oe[K]&&(oe[K].userData.flipAngle=0),it&&$e.select(K)}function L(K,Y){let de=j==="inspect"?Ee:oe[K];if(!de)return;let ne=de.userData,W=ne.surface,Se=Y?.phase==="waiting"?null:Y?.phase;if(!W)return;if((ne.reveal?.phase!==Y?.phase||!Y)&&($n.get(K)?.dispose(),$n.delete(K),Se)){let Rt=Ap(Se,ne.card.isMaxBreakNow,bn(ne.card));g.add(Rt.root),$n.set(K,Rt)}ne.reveal=Y;let Xe=(Y?.impact??0)*(Y?.multiCard?.52:1);W.flash.value=Xe,W.uFusionFlash.value=Xe**2;let Oe=Y?.phase==="foil"||Y?.phase==="double",at=Y?.statRoll?.progress??0;W.uStatPulse.value=Math.sin(Math.PI*at)*(Oe?-1:1),W.uAscendProgress.value=Y?.ascend??0,W.uNewPulse.value=Y?.newPulse??0,W.uFoilSweep.value=Y?.sweep??1,ne.paintFoil?.(W.uFoilSweep.value,Y)}function N(K){let Y=j==="inspect"?Ee:oe[K];if(!Y)return null;let de=Y.getWorldPosition(mt).project(c),ne=Y.localToWorld($.set(.775,0,0)).project(c),W=j==="reveal"&&!it?B(K):{x:0,y:0,z:0},Se=F/be()*c.position.z/(c.position.z-W.z),Xe=U?.width??R,Oe=U?.height??k;return{x:(1+de.x)*Xe/2-(U?.left??0),y:(1-de.y)*Oe/2-(U?.top??(k-F)/2),width:Math.max(1.1*F/be(),Math.abs(ne.x-de.x)*Xe),roll:-Y.rotation.z,statAnchor:{x:R/2+W.x*Se,bottom:F/2+(1.085-W.y)*Se,width:1.55*Se}}}function z(K,Y){let de=j==="inspect"?Ee:oe[K],ne=de?.userData.surface;ne?.uIsFoil.value&&(!nt&&ne.uFoilSweep.value===0&&Y>0&&Y<1&&(j==="inspect"&&(ke=Math.max(ke,.022)),y.burst(de.position,nn,19,.62,.46)),vg(de,Y))}function ce(K,Y={}){let de=C?.groundState;if(we("arena"),C=MM(e,K,Y),C.relay=Y.relayFormation,C.seats=C.slots,v.add(C.root),We=Y.compact?{battle:!Y.preview,pair:["player","enemy"].map(ne=>K.find(W=>W.side===ne)?.key),portrait:null}:null,We)me();else if(Y.homePreview){let ne=sp(C.slots.length,Y.portraitPreview);Pe(ne.width,ne.height)}else Pe(9.3,5.32),C.relay&&qe();if(Je=[...C.entries.values()].map(ne=>ne.card),!Y.preview)for(let ne of rp(K,Y.mode))Ve(C.entries.get(ne.key));C.beginGroundTransition(de)}function ve(){return We.battle?matchMedia("(orientation: portrait)").matches:R/F<.86}function me(){We.portrait=ve();let K=ap(C.slots.length,We.portrait,We.battle);Pe(K.width,K.height),C.seats=cp(C.slots,We.pair,We.portrait,We.battle);let Y=C.seats[0]?.grounded;C.floor&&(C.floor.visible=!!Y),Y&&(C.floor.scale.x=Y.widthScale,C.floor.rotation.x=Y.pitch,C.floor.position.y=Y.y),qe()}function qe(){let K=C.relay?.seats(C.seats)??C.seats;C.relayProgress=C.relay?.progress;for(let{f:Y,x:de,y:ne,z:W,roll:Se,scale:Xe,yaw:Oe,grounded:at}of K){let ut=C.entries.get(Y.key);ut.grounded=at,ut.home.set(de,ne,W),ut.scale=Xe,ut.angle=Se,ut.yaw=Oe,ut.card.position.copy(ut.home),ut.card.scale.setScalar(Xe),ut.card.rotation.set(-.018,Oe+(Y.mystery?Math.PI:0),Se),C.relay&&ut.shadow&&!C.updateGroundShadows&&(ut.shadow.position.set(de,-1.73+W*.11,W),ut.shadow.scale.setScalar(Xe/ut.slot.scale))}}function Ve({card:K,slot:Y}){Y.f.mystery||!Y.f.isFoil||K.userData.foilEntered||(K.userData.foilArrival=fe,K.userData.foilEntered=!0)}function Ge(K){for(let[Y,de,ne]of[[K.actor,K.actorHp,K.actorShield],[K.target,K.hp,K.shield]]){let W=C.entries.get(Y);W&&(W.hp=de??W.hp,W.ward.visible=ne>0,W.cracks.visible=W.hp>0&&W.hp/W.totalHp<.32)}if(K.ko){let Y=C.entries.get(K.target);Y.card.visible=!1,Y.shadow&&(Y.shadow.visible=!1)}}function vt(K){We&&!C.relay&&K.some(Y=>!We.pair.includes(Y))&&(We.pair=K,me()),C.matchup?.(...K.map(Y=>C.entries.get(Y).slot))}function Ze(K,Y){let de=C.entries.get(K.actor),ne=C.entries.get(K.target);vt(K.matchupPair),K.shieldBefore!==void 0&&(ne.ward.visible=K.shieldBefore>0),Ve(de),Ve(ne);let W=(K.type==="burst"?K.members||[]:[]).map(Oe=>C.entries.get(Oe)).filter(Boolean).map(Oe=>({entry:Oe,visible:Oe.card.visible})),Se=new Map;for(let Oe of K.casts||[]){let at=C.entries.get(Oe.actor);at&&!Se.has(at)&&Se.set(at,Oe)}let Xe=new Set([de,ne,...Se.keys()]);for(let Oe of K.statusEffects||[]){let at=C.entries.get(Oe.target);at&&Xe.add(at)}X={a:de,b:ne,e:K,clock:Y,burstMembers:W,casters:Se,afflicted:Xe,moving:new Set([de,ne,...Se.keys()])}}function At(K,Y){if(!X)return;let{a:de,b:ne,e:W,clock:Se,burstMembers:Xe,casters:Oe,afflicted:at,moving:ut}=X,Rt=Se.frame,{t:Gt,after:wn,recoil:Pt,recovery:Nt,flight:Et}=Rt,Ct=Lt=>({...Lt.home,f:Lt.slot.f,roll:Lt.angle,scale:Lt.scale,grounded:Lt.grounded??Lt.slot.grounded}),tn=Ct(de),kn=Ct(ne),wi=Gd(R,F,F/be(),U);for(let Lt of ut){let yn=Oe.get(Lt),Nn=rf(Lt===de?tn:Lt===ne?kn:Ct(Lt),tn,kn,W,Rt,Y,wi,yn);if(yn){let Mn=Ka(Rt,yn),An=Lt.card.userData.surface;An.uSkillSweep.value=Y?0:Mn.sweep,An.uSkillWeight.value=Mn.weight,An.uUrCharge&&(An.uUrCharge.value=!Y&&An.uSeparateSubject.value?Mn.portraitLift:0)}Lt.card.position.set(Nn.x,Nn.y,Nn.z),Lt.card.rotation.z=Nn.roll,Lt.card.rotation.y=Lt.yaw+Nn.yaw,Lt.card.rotation.x=-.018+Nn.pitch,Lt===ne&&W.ko&&Lt.shadow&&Nt>0&&!Y&&(Lt.shadow.visible=!1),Lt.card.scale.set(Nn.scale*Nn.width,Nn.scale,Nn.scale)}if(Xe.length&&Se.elapsed>=0){let Lt=Y?0:Math.sin(Math.PI*Rt.motionTime);Xe.forEach(({entry:yn,visible:Nn},Mn)=>{let An=yn.card;An.visible=!Y&&Gt<1||Nn;let Rl=We?.portrait?.83:1.55,L_=(Mn-1)*Rl;ut.has(yn)||(An.position.copy(yn.home),An.scale.setScalar(yn.scale),An.rotation.z=yn.angle),An.position.set(Qt(An.position.x,L_,Lt),Qt(An.position.y,.4,Lt),An.position.z+Lt*1.1),An.scale.setScalar(Qt(An.scale.y,We?.portrait?.52:.85,Lt)),An.rotation.z*=1-Lt,vg(An,Y?1:Gt)})}C.board.updateWorldMatrix(!0,!0),g.worldToLocal(de.card.getWorldPosition(mt)),g.worldToLocal(ne.card.getWorldPosition($));let ni=qn(kn.x-tn.x,kn.y-tn.y,0).normalize(),fn=W.type==="dodge",an=W.cue==="melee"&&W.actorClass==="shielder",Tn=Lt=>g.worldToLocal(C.board.localToWorld(qn(Lt.x,Lt.y,Lt.z))),kr=fn&&Tn(nf(tn,kn,W)),lo=kr||$,Al=Tn(kn);Al.scale=ne.scale;let El=wi.top*(c.position.z-Al.z-.4)/c.position.z-.06,_s=zd(mt,lo,de.scale,W.cue,Al,El),x1=Math.atan2(lo.y-_s.y,lo.x-_s.x),Cl=mt;if(!Y){for(let[yn,Nn]of Oe){let Mn=Ka(Rt,Nn);Mn.lift>0&&Ld(y.inkAt(null,1,0,yn.card),Mn,W.type==="burst"?"burst":yn.slot.f.rarity,Nn,W.tint,yn.slot.f.classId)}if(!X.curseCharged&&de.slot.f.classId==="ex"&&Oe.has(de)&&Rt.castProgress>=.68&&(X.curseCharged=!0,y.shock(mt,It,1.65*de.scale,"diamond"),y.burst(mt,It,20,.95,1.05),y.burst(mt,Hn,14,.82,.85)),Xe.length&&Se.elapsed>=0&&Gt<.7){let yn=Xe.map(({entry:Mn})=>g.worldToLocal(Mn.card.getWorldPosition(qn())));Cl=yn.reduce((Mn,An)=>Mn.add(An),qn()).multiplyScalar(1/yn.length),Cl.y+=.28;let Nn=Math.sin(Math.PI*Math.min(1,Gt/.7));yn.forEach((Mn,An)=>{let Rl=Math.max(.55,Xe[An].entry.card.scale.y);Nd(y.inkAt(Mn,Rl),(Cl.x-Mn.x)/Rl,(Cl.y-Mn.y)/Rl,Gt,Nn,An)})}let Lt=an?"shield":W.type!=="burst"&&["magic","phase","reflect"].includes(W.cue)&&W.cue;if(Lt&&(Gt<vn||Lt==="phase"&&wn<.32)){let yn=0;if(Lt==="phase"){let An=Oe.has(de)&&Rt.castProgress>=.42?Math.sin(Math.PI/2*Math.min(1,(Rt.castProgress-.42)/.58))*.72:0;yn=Gt<vn?Math.max(An,kt((Gt-.02)/(pi-.02),0,1))*(1-Et*.32):(1-wn/.32)*.68}else yn=(an?kt((Gt-pi)*12,0,1):.38*Rt.castProgress+.62*Rt.brace)*(1-Et*.58);let Nn=W.cue==="phase"?Math.max(.62*ne.scale,Math.min(ne.scale*1.15,(El-_s.y)*2.35)):de.scale,Mn=an?-.18*ni.x:W.cue==="magic"?x1:0;yn>.01&&Dd(y.inkAt(_s,Nn,Mn),Lt,Math.max(Rt.castDrift,Math.min(1,Gt/pi)),yn)}W.type!=="burst"&&["ranged","magic","phase","reflect"].includes(W.cue)&&Gt<=vn&&y.projectile(_s,lo,W.cue,Et,W.heavy,W.cue==="phase"?ne.scale:de.scale),!X.launched&&Gt>=pi&&(X.launched=!0,W.cue==="ranged"&&y.shock(_s,sr,.75),W.cue==="phase"&&(y.afterimage(mt,de.scale,de.angle,It,!0),y.shock(_s,Hn,1.35*ne.scale,"diamond"),y.burst(_s,It,16,.88,-.95)),W.cue==="reflect"&&y.shock(_s,cn,1.15,"diamond")),fn&&!X.evaded&&Gt>=.18&&(X.evaded=!0,y.afterimage(Tn(kn),ne.scale,ne.angle,"#d4beff",!0))}if(Se.contact){let Lt=Y?.9:W.ko?3.1:W.heavy?2.55:1.8,yn=W.quiet&&!(W.type==="assist"&&W.ward)?mt:$,Nn=W.cue==="status"&&W.statusEffects?.some(Mn=>Mn.kind==="debuff");if(W.awakening)y.shock(mt,W.tint,Y?1.55:4.6),Y||(y.shock(mt,W.edgeTint,3.2),y.burst(mt,W.tint,40,1.45,1.25),W.shieldBroken&&y.shock($,Rr,2.1,"diamond"));else if(W.quiet)Nn?(y.shock($,It,1.65*ne.scale,"diamond"),Y||(y.burst($,Hn,18,.92,1.25),y.burst($,It,18,1.05,1.45))):(W.cue!=="status"||!W.statusEffects?.length)&&y.shock(yn,W.tint,Lt*.78),W.cue==="heal"&&y.burst(mt,cn,Y?5:20,.29,1.65);else if(fn)!Y&&W.cue==="melee"&&(an?y.shock(kr,nn,.93,"ground"):y.slash(kr,Math.atan2(ni.y,ni.x)+.54,nn,.72)),y.sparks(kr,ni,nn,Y?3:9,.62);else if(!Y&&W.cue==="melee"&&!an&&(y.slash($,Math.atan2(ni.y,ni.x)+.54,W.tint,W.heavy?1.34:1),W.heavy&&y.slash($,Math.atan2(ni.y,ni.x)-.65,W.edgeTint,1.12)),!Y&&W.type==="burst"&&(y.beam(Cl,$,ms,.69,.27),y.burst($,Fi,36,1.6,.73)),y.shock($,W.tint,Lt*(W.cue==="ranged"||W.cue==="melee"&&!an?.74:1),an?"ground":W.cue==="phase"||W.cue==="reflect"?"diamond":"ring"),W.cue==="phase")y.burst($,It,Y?5:22,1.05,1.25),y.burst($,Hn,Y?4:18,.95,1.55);else if(W.cue==="dot"||an||W.cue==="magic"){let Mn=W.dotType==="burn";y.burst($,W.tint,Y?5:an||W.dotType==="mine"?42:27,an?1.35:.86,Mn?2.9:.55)}else{let Mn=Math.atan2(ni.y,ni.x)+(W.cue==="melee"?.48:0),An={x:Math.cos(Mn),y:Math.sin(Mn),spread:W.cue==="ranged"?.3:.75};y.sparks($,An,W.tint,Y?5:W.heavy?29:24,W.cue==="ranged"||W.heavy?1.7:1.2),!Y&&W.heavy&&y.sparks($,An,W.edgeTint,11,1.82)}}if(Se.impacted){for(let Lt of W.statusEffects||[]){let yn=C.entries.get(Lt.target);yn&&Lt.kind==="buff"&&t1(yn.card,"buff",wn,Y)}de.ward.visible=W.actorShield>0,ne.ward.visible=W.shield>0||!Y&&W.shieldBroken&&wn<.11,ne.ward.material.opacity=W.shieldBroken&&!W.shield?.96*Math.max(0,1-wn/.11):Math.max(tf(fe,Y),W.absorbed>0&&!W.shieldBroken?1-wn*3:0),ne.cracks.visible=W.hp>0&&W.hp/ne.totalHp<.32}for(let Lt of at){let yn=Oe.get(Lt),Nn=!Y&&yn&&Ka(Rt,yn),Mn=W.ko&&Lt===ne&&Se.koReleased?0:Vd(Lt.slot.f,W,Rt,Nn,Se.impacted);(Mn>0||Lt.card.userData.statusInk?.curse)&&(t1(Lt.card,"curse",wn,Y,Mn*(Y?.52:1),fe),!Y&&Mn>0&&Bd(y.inkAt(null,1,0,Lt.card),fe,Mn))}let Mf=Se.impacted&&!W.quiet&&W.type!=="dodge",y1=Mf?(1-wn)**4:0;ne.card.userData.surface.flash.value=W.ko?(Y?.08:.45)*Math.max(0,1-wn*12)**2*Number(Mf):y1*(Y?.1:W.blocked?.28:.7),ne.cracks.material.opacity=.4+.59*y1,!Y&&Mf&&wn<1&&((!W.ko||!Se.koReleased)&&Od(y.inkAt($,ne.scale),W,wn,x1),W.absorbed>0&&!W.shieldBroken&&wn<.27&&Ud(y.inkAt(null,1,0,ne.card),wn),W.ko&&Nt<.31&&Qc(y.inkAt(null,1,0,ne.card),wn,Nt),W.ko&&Se.koReleased&&!X.shattered&&(X.shattered=!0,y.shatter($,ne.slot.f),y.shock($,Rr,1.42)),W.ko&&Nt>0&&Nt<.7&&(X.trail=(X.trail??.05)+K,X.trail>=.042&&(X.trail%=.042,y.burst($,Id,4,.54,-.28))));let M1=!Y&&(Mf||W.awakening&&Se.impacted),I_=M1?Pt*(an||W.awakening?.13:W.heavy||W.ko?.085:.025):0;if(Le.set(kn.x-tn.x,kn.y-tn.y,0).normalize().multiplyScalar(I_),W.ko){let Lt=Rt.burst;QM(C,(tn.x+kn.x)/2,(tn.y+kn.y)/2,Math.max(tn.z,kn.z)+.4,Lt?.width||0,Lt?.opacity||0),Lt&&(Le.x+=Lt.kickX,Le.y+=Lt.kickY)}ot=M1&&(W.heavy||W.ko||W.type==="burst")?.035*(1-Nt):0,Gt>=1&&(Ge(W),X=null)}function _t(K,Y){if(!le)return;if(le.elapsed+=K,Y||le.elapsed>=(le.compact?yf:$d)){xn(le.outgoing),le=null;return}let{outgoing:de,elapsed:ne}=le;if(de.visible=ne<(le.compact?xf:Xd),!de.visible)return;let W=be();for(let{model:Se,position:Xe,roll:Oe,track:at}of le.departing){if(!le.compact){let Rt=Kd(ne,{...Xe,roll:Oe},Se.userData.index);Se.position.set(Rt.x,Rt.y,Xe.z),Se.rotation.z=Rt.roll,jd(Se,Se.userData.deskShadow,0);continue}let ut=Mp(ne,at);Se.position.set(Xe.x+ut.x*W,Xe.y+ut.y*W,Xe.z),Se.rotation.z=Oe+ut.roll}}function Kt(K,Y){Fe+=K,c.position.set(0,0,14),c.lookAt(0,0,0);let de=Y?null:le;for(let ne of Ne.cards){let W=ne.userData,Se=W.slot,Xe=de?Zd(de.elapsed,Se,W.index,Ne.cards.length):Se;ne.visible=Xe.visible??!0;let Oe=W.index===he&&!de?1:0;W.focus=Qt(W.focus,Oe,Y?1:1-Math.exp(-K*13));let at=Y?0:W.focus;W.surface.flash.value=W.focus*.12;let ut=Yd({...Se,...Xe},at,ae,ye);ne.position.set(ut.x,ut.y,ut.z),ne.rotation.set(ut.pitch,ut.yaw,ut.roll),ne.scale.setScalar(ut.scale),jd(ne,W.deskShadow,at)}}function Sn(K,Y,de,ne,W=null,Se=null){q+=de,fe+=de,nt=ne;let Xe=ne?1:1-Math.exp(-de*12);if(Dt=Qt(Dt,ne?0:Cn,Xe),en=Qt(en,ne?0:zt,Xe),lt=kt(lt+de/.3,0,1),j==="pack"&&Be){Be.group.visible=W?.exit!==1;let Pt=qc(W?.exit,ne);Be.group.position.y-=Pt.y*es,Be.group.scale.setScalar(Pt.scale);for(let Et of Be.fades){let Ct=Et.part==="pile"?Pt.pileOpacity:Pt.opacity*(Et.part==="strip"?1-Pt.strip:1);Ct<1&&!Et.material.transparent&&(Et.material.transparent=!0,Et.material.needsUpdate=!0),Et.material.opacity=Et.opacity*Ct}let Nt=W?pl(W.exit):0;if(Be.mist.visible=!!(W?.strength&&W.progress&&Nt),Be.bounce.intensity=0,Be.prismBounce.intensity=0,Be.mist.visible){Be.radiance.paint(W,q,ne)&&(Be.mist.material.map.needsUpdate=!0),Be.mist.material.opacity=Nt;let Et=ra(W.rank);Be.mist.scale.x=(Et.burst?.spread??Cr)/Cr;let Ct=W.direction*(W.progress-.5);Be.bounce.position.set((Ct-W.direction*Math.min(.1,W.progress/2))*oi,ad+.05,.29),Be.bounce.color.set(Et.rim),Be.bounce.intensity=(.42+1.7*Rd(W,ne))*Et.power*W.strength*Math.min(1,W.progress*8)*Nt;let tn=Cd(W,ne);if(tn){let kn=tn.offset*oi,wi=ad-tn.drop*oi;Be.bounce.color.set(1367295),Be.bounce.position.set(-kn,wi,.38),Be.prismBounce.position.set(kn,wi,.38),Be.bounce.intensity=Be.prismBounce.intensity=tn.power*3.2}}W?(Be.deformSeal(W),Be.strip.position.set(W.direction*Pt.strip*oi*.75,Pt.strip*oi*1.2,Pt.strip*oi*.45),Be.strip.rotation.z=0,Be.lower.position.y=0,Be.lower.rotation.z=0,Be.background.position.y=0):(Be.deformSeal({progress:0,direction:0,strength:0}),Be.strip.position.set(0,0,0),Be.strip.rotation.z=0,Be.lower.position.set(0,0,0),Be.lower.rotation.z=0,Be.background.position.y=0)}if(j==="inspect"&&Ee){let Pt=ne?1:1-Math.exp(-de*15),Nt=!He[0]?.mystery&&bn(He[0])>=3,Et=Nt&&!ne?1:0;Ye=Qt(Ye,Ie+ae+en+Et*.021*Math.sin(q*.54),Pt),Ae=Qt(Ae,pe+ye+Dt+Et*.038*Math.sin(q*.43),Pt);let Ct=Se?.flip??1,tn=Ae*Ct+(Se?.yaw??0);Ee.rotation.set(Ye*Ct,tn,Nt||bn(He[0])<2||Math.cos(tn)<0?0:.015*Ct),I||Ee.scale.setScalar(1);let kn=I&&!ne?Zt(kt(fe/.32,0,1)):1,wi=bn(He[0])===0||bn(He[0])===1&&!He[0]?.isFoil,ni=ne||wi||He[0]?.rarity==="SSR"||Math.cos(tn)<0?0:Math.sin(q*.8)*.013;if(I?(Ee.position.copy(I.source).multiplyScalar(1-kn),Ee.position.y+=ni,Ee.scale.setScalar(Qt(I.scale,1,kn)),kn===1&&(I=null)):Ee.position.set(0,ni*Ct,0),Ee.userData.inspectionLight=Se?.light??0,Se){let Tn=1-Se.travel;Ee.position.x=Se.direction*1.35*Tn,Ee.position.z=-.72*Tn,Ee.rotation.z+=Se.direction*.065*Tn}let fn=He[0],an=hp(fn,ne);if(kM(Ee,an,ne?0:q),an<1?(_||(_=KM(e.anisotropy),l.add(_)),ZM(_,vp(fn,ne),an)):_&&(xn(_),_=null),ie){let{model:Tn,position:kr,yaw:lo,light:Al}=ie;if(Se&&Se.travel<1){let El=Se.direction*Se.travel,_s=be()*R/F*.55+1.1;Tn.position.copy(kr),Tn.position.x-=El*_s,Tn.position.z-=Se.travel*.35,Tn.rotation.y=lo+El*.4,Tn.userData.inspectionLight=Al*(1-Se.travel)}else xn(Tn),ie=null}t.classList.toggle("inspection-strike",!!x.draw(Se,de,ne,ie?.model,Ee))}if(_t(de,ne),j==="binder"&&Ne&&Kt(de,ne),ee?.update(de,ne),j==="carousel"&&($e.update(de,ne),Je.forEach((Pt,Nt)=>{let Et=$e.slot(Nt),Ct=le&&_p(le.elapsed,le.tracks[Nt]);Pt.position.set(Et.x+(Ct?.x||0),Et.y+(Ct?.y||0),Et.z).addScaledVector(vl,Ct?.distance||0),Pt.visible=(Ct?.visible??!0)&&(!!le||Math.abs(Et.x)<be()*R/F/2+.79),Pt.visible&&Pt.userData.mountFront&&(Pt.userData.mountFront(),delete Pt.userData.mountFront),Pt.rotation.set(en+(Ct?.pitch||0),Et.yaw+Dt+(Ct?.yaw||0),Et.roll+(Ct?.roll||0)),Pt.userData.surface&&(Pt.userData.surface.flash.value=(Ct?.flash||0)*(Nt===0?.48:.2)),Nt===0&&Ct?.landed&&!le.flashed&&(le.flashed=!0,ke=Math.max(ke,.037)),Pt.scale.setScalar(Et.scale)})),j==="reveal"&&(it&&$e.update(de,ne),oe.forEach((Pt,Nt)=>{if(it){let Ct=$e.slot(Nt);Pt.visible=Math.abs(Ct.x)<be()*R/F/2+.79,Pt.position.set(Ct.x,Ct.y,Ct.z),Pt.rotation.z=Ct.roll,Pt.scale.setScalar(Ct.scale)}else{let Ct=B(Nt),tn=ne?1:Zt(kt((fe-Nt*.045)/.6,0,1));Pt.position.set(Ct.x*tn,Qt(-.26,Ct.y,tn),Ct.z+.4*Math.sin(tn*Math.PI)),Pt.rotation.z=Qt(-.18,Ct.roll,tn)}let Et=Bn.has(Nt)?0:Math.PI;Pt.userData.flipAngle=Qt(Pt.userData.flipAngle,Et,ne?1:1-Math.exp(-de*13)),Pt.rotation.y=Pt.userData.flipAngle,Pt.rotation.x=0,it||Pt.scale.setScalar(1)})),j==="arena"){C.relay&&C.relayProgress!==C.relay.progress&&qe(),C.floatPreview?.(fe,ne);for(let{card:Pt,ward:Nt}of C.entries.values()){Nt.visible&&(Nt.material.opacity=tf(fe,ne));let Et=Pt.userData.foilArrival;if(Et==null)continue;let Ct=ne?1:kt((fe-Et)/.46,0,1);Pt.userData.surface.uKiraArrival.value=Ct,Ct===1&&delete Pt.userData.foilArrival}At(de,ne),C.updateGroundTransition(fe,ne),C.updateGroundShadows?.()}ot*=Math.exp(-de*5),ke*=Math.exp(-de*9);let Oe=0,at=0,ut=0,Rt=0;for(let[Pt,Nt]of $n){let Et=j==="inspect"?Ee:oe[Pt],Ct=Et.userData.reveal,{phase:tn,t:kn,compact:wi,pillar:ni}=Ct,fn=j==="inspect"?1:wi||oe.length>1?.58:.8;Nt.root.position.copy(Et.position);let an=Ct.multiCard?0:Ct.push*fn;an>Oe&&(Oe=an,at=Et.position.x,ut=Et.position.y),Ct.multiCard||(Rt=Math.max(Rt,Ct.shake*fn)),Et.position.y+=Ct.lift*Et.scale.y,Et.position.z+=Ct.depth*fn,Et.rotation.y+=Ct.rock,Et.rotation.x-=.08*Ct.charge+.12*Ct.rock,(tn==="foil"||tn==="new")&&Nt.root.position.copy(Et.position),Nt.root.scale.copy(Et.scale);let Tn=be()*k/F*.56,kr=Math.max(3.8,1.32+(Tn-Nt.root.position.y)/Et.scale.y);Nt.draw(kn,ni,Ct.multiCard?3.22:kr,wi||Ct.multiCard)}(j==="inspect"||j==="reveal")&&(c.position.x=at*Oe/(1+Oe),c.position.y=Oe?ut*Oe/(1+Oe):ut),c.zoom=1+ot+Oe,c.updateProjectionMatrix(),m.position.x=j==="arena"?Le.x:Math.sin(q*74)*(ke+Rt),m.position.y=j==="arena"?Le.y:Math.cos(q*69)*(ke+Rt)*.52,v.scale.setScalar(ne?1:.979+.021*Zt(lt)),o.time.value=ne?0:q,zy(v,o.time.value,c);let wn=!ne&&X?.e.ko&&X.clock.impacted?.35+.65*Math.min(1,X.clock.frame.recovery*2):1;y.update(de*wn,O),x.captureRefraction(r,l,c),r.shadowMap.enabled=!i&&D,A&&D&&j!=="shop"?A.render():r.render(l,c)}function rn(K,Y){if(U){let{left:W,top:Se,width:Xe,height:Oe}=U;st.set((K+W)/Xe*2-1,1-(Y+Se)/Oe*2)}else st.set(K/R*2-1,1-Y/k*2);gt.setFromCamera(st,c);let ne=gt.intersectObjects(Je.filter(W=>W.visible),!0)[0]?.object;for(;ne&&ne.userData.index==null;)ne=ne.parent;return ne?.userData.index??-1}function pt(K,Y){let de=He[0];if(K===void 0||!de||de.mystery||!de.isFoil&&bn(de)===2&&Math.cos(Ae)>=0){ye=ae=0;return}let ne=F/be(),W=(K-R/2)/ne,Se=(Y-k/2)/ne,Xe=W/(W<0?1.6:1.8),Oe=Se/(Se<0?1.87:1.55),at=Math.abs(Xe)<=1&&Math.abs(Oe)<=1;ye=at?Xe*.28:0,ae=at?Oe*.2:0}function ft(K,Y){if(j!=="binder")return;J=K<0?0:K/R*2-1,te=Y<0?0:Y/k*2-1;let de=K<0||Y<0?-1:rn(K,Y);if(de>=0){let ne=Ne.cards[de].getWorldPosition(mt).project(c);ye=kt((J-ne.x)*1.7,-.18,.18),ae=kt((te+ne.y)*.55,-.11,.11)}return t.style.cursor=de>=0||de===-2?"pointer":"",de!==he&&(he=de,Fe=0),de}function Ke(K,Y){j==="inspect"&&(ye=ae=0,pe+=K*.015,Ie=kt(Ie+Y*.011,-1.16,1.16)),j==="pack"&&(pe=kt(pe+K*.007,-.37,.37),Ie=kt(Ie+Y*.004,-.2,.2))}function $t(){xn(_),_e.clear(),x.dispose(),re(),Si(),xn(Te?.root),ki(v),o.dispose(),ki(g),h.shadow.map?.dispose(),w?.dispose(),b?.dispose(),T?.dispose(),A?.dispose(),l.environment=null,f.dispose(),l.clear();let K=n.isContextLost();r.dispose(),K||r.forceContextLoss()}function yt(K){return(...Y)=>{K(...Y),xd(v,e.anisotropy)}}return{showPack:yt(tt),showShop:yt(St),positionShelf(K){c.position.y=K,c.updateMatrixWorld()},packSeal:xt,posePack:sn,clear(){we(""),r.clear()},showBinder:yt(bt),prepareBinder:(K,Y,de)=>_e.prepare(K,Y,de),binderPrepared:K=>_e.ready(K),cancelBinderPreparation:()=>_e.clear(),cardFoot(K){let Y=C.entries.get(K);if(!Y?.card.visible)return null;let de=c.position.z,ne=F/be()*de/(de-Y.home.z);return xl(Y.home,Y.angle,Y.scale,ne,R,F)},healthAnchor(K){if(C.relay?.coversHealth(K))return null;let Y=C.entries.get(K),de=Y.card,ne=U,W=de.matrixWorld,Se=de.visible?lp(op.map(([Gt,wn])=>{let Pt=W.elements[10]<0?-.05:.05,Nt=mt.set(Gt*.775,wn*1.085,Pt).applyMatrix4(W).project(c);return[(1+Nt.x)*(ne?.width??R)/2-(ne?.left??0),(1-Nt.y)*(ne?.height??F)/2-(ne?.top??0)]}),W.elements[14]):null,Xe=X?.e.compactPresentation&&X.burstMembers.some(Gt=>Gt.entry===Y);if(Xe||!de.visible||X?.e.ko&&X.b===Y&&X.clock.frame.recovery>0){let Gt=F/be()*14/(14-Y.home.z);return{...xl(Y.home,Y.angle,Y.scale,Gt,R,F),width:1.55*Gt*Y.scale,depth:Y.home.z,silhouette:Xe?null:Se}}let{left:Oe,right:at,bottom:ut,depth:Rt}=Se;return{x:(Oe+at)/2,y:ut,width:at-Oe,depth:Rt,silhouette:Se}},plinthPosition(){let K=Ne.root.localToWorld(mt.set(Za.x,Za.y,Za.z)).project(c);return[(1+K.x)*R/2,(1-K.y)*k/2]},showCarousel:yt(Qe),selectCarousel:K=>$e.select(K),dragCarousel:K=>$e.drag(K),setTilt(K,Y){Cn=K,zt=Y},captureInspectionOrigin:V,showInspect:yt(Q),revealPack:yt(se),turnSlot:Ce,revealFrame:L,location:N,setFoilSweep:z,showArena:yt(ce),attack:Ze,applySnapshot:Ge,showMatchup:vt,resize:rt,draw:Sn,pick:rn,hover:ft,hoverInspect:pt,drag:Ke,dispose:$t,flip(){return pe=Math.round(pe/Math.PI)*Math.PI+Math.PI,Ie=-.04,Math.cos(pe)<0}}}function dE(t,{onCard:e,onTear:n,canTear:i,onTearStart:s,onTearMotion:r,onFlip:a,onCase:o,onHoverCard:l,onPlinthPosition:c,onArenaFrame:f,onSwipe:h,onRevealSwipe:u,onRevealSlot:d,onRevealSweep:p,touchStage:m=matchMedia("(pointer: coarse), (max-width: 700px)"),embeddedInspection:v=!1,shopScroller:g}={}){let _=vd(),y=new AbortController,x=matchMedia("(prefers-reduced-motion: reduce)"),A=new Map,w=matchMedia("(max-width: 700px)"),b=matchMedia("(orientation: landscape)"),T,M=0,S=-1/0,R=null,k=-1,F=new IntersectionObserver(L=>{for(let N of L){let z=A.get(N.target);z&&(z.intersecting=N.isIntersecting,z.visible=z.active&&N.isIntersecting,z.visible&&x.matches&&z.paint(0))}Pe()}),D,U,O=null,j=0,q=!1,fe=0,Me=0,De=0,pe="",Ie=[],ae=0,ye=0,Ye=!1,Ae=null,Ne=!1,Be=0,ee=1,Ee=[],ie=!1,oe={},C=!1,X=!0,J=!document.hidden,te=0,he=0,Fe=0,le=1,I=1,P=0,Z=null,xe=null,Te=!0,ue=!1,He=!1,ze=null,Re=null,ot=!1,ke=1/0,nt=2048,Je=[],lt=null,st=null,gt=[],wt=-1;function mt(){let L=document.createElement("canvas");L.style.cssText="touch-action:none;outline-offset:-3px;",L.setAttribute("role","img"),L.setAttribute("aria-label","\u95EA\u5361\u6536\u85CF\u9986\u4E09\u7EF4\u821E\u53F0"),D?.replaceWith(L),L.isConnected||t.append(L),D=L}mt();try{let L=D.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(L){let N=L.getExtension("WEBGL_debug_renderer_info"),z=N?L.getParameter(N.UNMASKED_RENDERER_WEBGL):"",ce=L.getParameter(L.MAX_TEXTURE_SIZE),ve=/swiftshader|llvmpipe|software|microsoft basic render/i.test(z)||ce<8192;U=uE(D,_,L,ve,m),ke=Math.min(ce,L.getParameter(L.MAX_RENDERBUFFER_SIZE)),nt=Math.min(ve?2048:3072,Math.floor(ce/1.4)),ot=!0}}catch(L){console.warn("[\u95EA\u5361\u5BF9\u51B3] \u4E09\u7EF4\u821E\u53F0\u4F7F\u7528\u5370\u5237\u6A21\u5F0F",L.message)}U||(mt(),U=o1(D,_,m));let $=new Set,$e=new Map,_e=["id","name","characterName","formPrefix","rarity","seriesId","number","classId","skillName","skillEffect","atk","hp","breaks","isFoil","artLayout","artStatus","artProgress","artUrl","cutoutUrl","sceneSubjectUrl","fallbackPortrait","previewUrl","mystery","revealInk"];function Le(){let L=Ie.map(N=>{let z=_e.map(ce=>N[ce]);return ze?.slots.find(ce=>z.every((ve,me)=>ve===ce[me]))??z});return(ze?.width!==_.tableWidth||L.length!==ze.slots.length||L.some((N,z)=>N!==ze.slots[z]))&&(ze={width:_.tableWidth,slots:L}),ze}function it(L){return JSON.stringify({width:_.tableWidth,slots:L.map(N=>_e.map(z=>N[z]))})}function We(L,N=0,z){let ce=L==="showShop"?[ee,Ie,T]:L==="showPack"?[ee,Ee,ie]:L==="showArena"?[Ie,oe]:L==="showInspect"?[Ie[0],gt[0],Ye,!!(N&&Ae),z]:L==="showCarousel"?[Ie,ye,N,Le()]:L==="showBinder"?[Ie,ae,Le()]:L==="revealPack"?[Ie,[...$],gt,Ne,ye]:[Ie];U[L](...ce),Te=!0,Pe()}function Dt(){if(pe){We(pe),pe==="showPack"&&re(0);for(let[L,N]of $e)U.revealFrame(L,N);if(pe==="showArena"){for(let L of Je)U.applySnapshot(L);lt?U.attack(lt.e,lt):Je.length&&U.showMatchup(Je.at(-1).matchupPair)}}}function en(L=!1){Ae?.release(),Ae?.strike(L),Ae=null}function Cn(){O?.released&&(O.done=!0,O.resolve?.(),O.resolve=null)}function zt(){Cn(),O=null}function xn(){O?.released?Cn():pe==="showPack"&&(xt(),zt())}function fi(){return m.matches||!x.matches&&(Ae!==null||D.classList.contains("inspection-strike"))}function Si(L=!1){if(!T||!le||!I)return;if(!g){U.positionShelf(0);return}let{unit:N,top:z,overflow:ce}=Ky(T,le,I),ve=T.mobile?0:T.pitch*N,me=M,qe=g.scrollTop;M=ve;let Ve=ce+"px";if(g.style.getPropertyValue("--shop-shelf-overflow")!==Ve&&g.style.setProperty("--shop-shelf-overflow",Ve),ve&&me&&ve!==me&&!R&&(g.scrollTop=qe/me*ve),L&&ce){R=null;let Ge=Ie.findIndex(vt=>vt.id===ee);if(Ge>=0){let vt=Math.floor(Ge/T.columns),Ze=((T.rows-1)/2-vt)*T.pitch,At=I/2+(z-Ze)*N,_t=N*T.pitch/2,Kt=g.scrollTop;At-_t<Kt?g.scrollTop=At-_t:At+_t>Kt+I&&(g.scrollTop=At+_t-I)}}U.positionShelf(z-g.scrollTop/N),Te=!0,Pe()}function lr(L){if(!M||!T||T.mobile||T.rows<2||L.ctrlKey||L.metaKey||Math.abs(L.deltaY)<=Math.abs(L.deltaX))return;L.preventDefault();let N=performance.now(),z=N-S>=150;if(S=N,!z||R)return;let ce=g.scrollTop/M,ve=Math.sign(L.deltaY),me=Math.round(ce),qe=Math.abs(ce-me)*M<1?me+ve:ve>0?Math.ceil(ce):Math.floor(ce),Ve=kt(qe,0,T.rows-1);Math.abs(Ve-ce)*M<1||(x.matches?(g.scrollTop=Ve*M,Si()):(R={from:ce,to:Ve,started:N},Pe()))}function $n(L){if(!R)return;let{from:N,to:z,started:ce}=R,ve=x.matches?1:kt((L-ce)/800,0,1),me=1-(1-ve)**3;g.scrollTop=Qt(N,z,me)*M,ve===1&&(R=null),Si()}function Bn(L=!0){let N=!!(g&&w.matches&&pe==="showShop"),z=N&&b.matches,ce=!!T?.mobile!==N||!!T?.short!==z;T=pe==="showShop"?Yy(Ie.length,N,z):null,(!T||N)&&(M=0,S=-1/0,R=null),g?.classList.toggle("shop-shelf-scroll",pe==="showShop"),D.style.touchAction=N?"pan-y":"none";let ve=t.getBoundingClientRect();if(le=ve.width,I=ve.height,le<=0||I<=0){xn();return}let me=ot&&(pe==="showPack"||pe==="revealPack"&&!Ne),qe=pe==="showInspect"&&(v||t.closest("#game")?.dataset.view==="inspect"),Ve=ot&&qe&&!v&&fi(),Ge=pe==="showArena"&&!oe.preview;if(Ve||Ge){let Y=(t.closest("#game")||document.documentElement).getBoundingClientRect();Z={left:ve.left-Y.left,top:ve.top-Y.top,width:Y.width,height:Y.height}}else Z=null;D.classList.toggle("battle-viewport",Ge),D.classList.toggle("inspection-viewport",Ve);for(let Y of["left","top","width","height"])if(Z){let de=Z[Y]*(Y==="left"||Y==="top"?-1:1);D.style.setProperty(Y,de+"px")}else D.style.removeProperty(Y);P=me?Math.round(kt(I*.14,56,104)):0,D.style.setProperty("--stage-light-outset",`${P}px`);let vt=Z?.width??le,Ze=Z?.height??I+2*P,At=!m.matches||qe,_t=pe==="showCarousel"||pe==="revealPack"&&Ne,Kt=_t||pe==="showArena"&&oe.preview,Sn=Math.min(Math.max(1.6,(devicePixelRatio||1)*1.2),At?3.5:Kt||Ge?2.25:1.5,Math.max(1,Math.sqrt(5e6/(vt*Ze))),ke/Math.max(vt,Ze)),rn=Math.min(le*.9,I*.66)*Sn,pt=Ye?rn:Math.min(le*.8,I*.65)*Sn,ft=_t?rn:Math.min(le*.34,I*.42)*Sn,Ke=At?kt(Math.ceil(pt*1.8/256)*256,1024,nt):512,$t=At?kt(Math.ceil(ft*1.5/128)*128,768,Math.min(1024,nt)):Kt?_t?1280:1024:Ge?1024:384,yt=pe==="showInspect"?Ke>_.detailWidth:$t>_.tableWidth;_.detailWidth=Ke,_.tableWidth=$t;let K=[le,I,Sn,P,Z?.left,Z?.top,Z?.width,Z?.height,At];(!xe||K.some((Y,de)=>Y!==xe[de]))&&(xe=K,U.resize(le,I,Sn,P,Z,At),Te=!0,Pe()),L&&((yt||ce)&&pe&&pe!=="showPack"&&Dt(),Si(ce))}function re(L){De+=L;let N=+!!(O&&O.returningAt===void 0),z=(me,qe)=>x.matches?qe:kt(me+(qe?1:-1)*L/.3,0,1);Me=z(Me,N),O||(fe=z(fe,Number(q)));let ce=1-Zt(Me),ve=Zt(fe);U.posePack({..._d(De,x.matches?0:ce*(1-ve)),inspection:ve,free:ce})}function we(){return ue&&!Te&&!O&&pe!=="revealPack"&&(pe!=="showArena"||oe.preview)}function Pe(){C||te||!J||!(!x.matches&&!He&&[...A.values()].some(N=>N.visible))&&(!X||le<1||I<1||!pe||we())||(te=requestAnimationFrame(ge))}function ge(L){if(te=0,C)return;if(Pe(),J&&!He&&A.size){let Ve=x.matches?0:L/1e3;if(Ve<k||Ve-k>=1/24){for(let Ge of A.values())Ge.visible&&Ge.paint(Ve);k=Ve}}if(!J||!X||le<1||I<1||!pe||we()){Fe=0;return}if(m.matches){if(Fe&&L+1<he)return;he=Fe?Math.max(he+1e3/60,L):L+1e3/60}let N=Fe?Math.min(.2,(L-Fe)/1e3):.016;Fe=L,$n(L);let z=O,ce=z?.released&&!z.done?Math.min(N,.055):N;pe==="showPack"&&(re(N),Re&&z?.pose.direction&&(z.pose=G0(z.pose,z.origin,Re.lastX,Re.lastY,U.packSeal(le,I))));let ve=z?.pose??null;if(z?.released){let Ve=x.matches||!z.unzipMs?1:kt((L-z.releasedAt)/z.unzipMs,0,1),Ge=!x.matches&&ra(z.rank??j).burst;Ve===1&&(z.burstAge=(z.burstAge??0)+ce),Ve===1&&z.confirmedAt!==void 0&&(!Ge||z.burstAge>=Ge.hold)&&(z.exitAge=(z.exitAge??0)+ce);let Ze=z.done?1:kt((z.exitAge??0)/(x.matches?.15:V0),0,1);ve={...z.pose,progress:Qt(z.pose.progress,1,Zt(Ve)),strength:Qt(z.pose.strength,1,Zt(Ve)),burstAge:z.burstAge,exit:Ze}}else if(z?.returningAt!==void 0){let Ge=(1-(x.matches?1:kt((L-z.returningAt)/300,0,1)))**3;ve={...z.pose,progress:z.pose.progress*Ge,strength:z.pose.strength*Ge}}else z?.sounding&&L-z.lastMotion>70&&(r?.(0,z.pose.progress),z.sounding=!1);let me=lt;if(st){let Ve=oe.relayFormation;Ve.progress=x.matches?1:Math.min(1,Ve.progress+ce/.3)}if(me){let Ve=me.contactTime,Ge=Math.min(me.duration,me.elapsed+ce*1e3);if(me.contact=!me.impacted&&Ge>=Ve,me.elapsed=me.contact?Ve:Ge,me.frame=Tg(me.elapsed,me.duration,x.matches?0:me.stop,me.timing,Ve),me.e.awakening&&me.elapsed>=me.timing.leapTime&&oe.relayFormation){let vt=oe.relayFormation;me.entered||(me.entered=!0,me.e.entryFrom&&vt.retire(me.e.entryFrom)),vt.progress=x.matches?1:me.frame.awakeningMotion}me.e.ko&&!x.matches&&(me.frame.burst=oM(me.frame.recovery)),!me.launched&&me.elapsed>=me.launchTime&&(me.launched=!0,me.onLaunch?.()),me.contact&&(me.impacted=!0,me.onImpact()),me.e.ko&&!me.koReleased&&me.frame.recovery>0&&(me.koReleased=!0,me.onKnockoutRelease?.())}pe==="showInspect"&&Z&&!fi()&&Bn(!1);let qe=null;if(Ae&&(qe=d_(Ae,N,x.matches)),ve&&(ve={...ve,rank:z.rank??j}),U.draw(le,I,ce,x.matches,ve,qe),qe?.travel===1&&Ae.release(),qe&&h1(qe.edgeAge)&&Ae.strike(!0),qe?.flip===1&&en(!0),Te=!1,pe==="showArena"&&!oe.preview&&f?.(U.cardFoot,U.healthAnchor,le,I),st&&oe.relayFormation.progress===1){let Ve=st;st=null,Ve()}if(me&&me===lt&&((me.e.awakening||me.prelude&&!me.stripDone)&&(me.onCastFrame?.(me.frame,U.cardFoot),me.stripDone=me.frame.castExit===1),me.contact=!1,me.frame.t===1&&(Je.push(me.e),lt=null,me.e.ko&&!me.e.awakeningEntry&&oe.relayFormation?.retire(me.e.target)?(st=me.onComplete,me.onRelay?.()):me.onComplete())),pe==="showBinder"&&c){let[Ve,Ge]=U.plinthPosition(le,I);c(Math.round(Ve),Math.round(Ge))}ve?.exit===1&&!z.done?Cn():z?.returningAt!==void 0&&!ve.strength&&zt(),pe==="revealPack"&&(Ie.length===1||Ne)&&!$.size&&d&&(Be+=Math.min(N,.055),(x.matches||Be>=.3)&&d(0))}let be=y.signal;function rt(L){let N=(pe==="showInspect"&&Z?t:D).getBoundingClientRect();return[L.clientX-N.left,L.clientY-N.top]}function et(L,N){if(pe==="showPack"){let ce=!O&&L>=0&&N>=0?U.packSeal(le,I):null;bt()&&cd(ce,L,N)?D.style.cursor="grab":D.style.cursor=ld(ce,L,N)?"pointer":"";return}if(pe==="revealPack"||pe==="showArena"&&oe.preview){D.style.cursor=L>=0&&N>=0&&U.pick(L,N)>=0?"pointer":"";return}let z=U.hover?.(L,N)??-1;z!==wt&&(wt=z,(pe==="showBinder"||pe==="showCarousel")&&z>=0&&l?.(z))}function bt(){return n&&(i?.()??!0)}function Qe(L,N){if(!O&&!bt())return;let z=U.packSeal(le,I);if(!O){let Ge=cd(z,L,N,Re.lastX,Re.lastY);if(!Ge)return;O={origin:Ge,pose:{progress:0,direction:0,strength:0,exit:0},lastMotion:performance.now()},D.style.cursor="grabbing",s?.()}let ce=O.pose;O.pose=G0(O.pose,O.origin,L,N,z);let{progress:ve}=O.pose,me=ce.direction&&O.pose.strength?ve-ce.progress:0,qe=performance.now(),Ve=me*260/Math.max(8,qe-O.lastMotion);r?.(Ve,ve),O.sounding=Ve>.02,O.lastMotion=qe}async function tt(L){r?.(0,1),L.released=!0,L.releasedAt=performance.now(),L.unzipMs=340*(1-L.pose.progress),L.pose.direction||=1,D.style.cursor="",(!X||!J)&&Cn();try{await n()}finally{if(O===L)if(!L.done&&!L.confirmedAt){let N=x.matches||!L.unzipMs?1:Zt(kt((performance.now()-L.releasedAt)/L.unzipMs,0,1));L.pose.progress=Qt(L.pose.progress,1,N),L.pose.strength=Qt(L.pose.strength,1,N),L.released=!1,St()}else zt()}}function sn(L,N){let{id:z,max:ce}=Re,{origin:ve,pose:me}=O,qe=ce<=8&&!me.direction&&cd(ve.seal,L,N);Re=null,D.hasPointerCapture(z)&&D.releasePointerCapture(z),bt()&&(qe||me.strength>0&&me.progress===1)?tt(O):St()}function St(){r?.(0,0),D.style.cursor="",!O?.pose.strength||x.matches||!X||!J?zt():O.returningAt=performance.now()}function xt(){let L=Re;L&&(Re=null,D.hasPointerCapture(L.id)&&D.releasePointerCapture(L.id),L.sweeping&&p?.(!1),pe==="showCarousel"&&U.selectCarousel(ye),pe==="showPack"&&O&&!O.released&&St())}function E(L,N,z){let ce=N-L.lastX,ve=z-L.lastY,me=Math.max(1,Math.ceil(Math.hypot(ce,ve)/Math.max(12,le/30)));for(let qe=1;qe<=me;qe++){let Ve=L.lastX+ce*qe/me,Ge=L.lastY+ve*qe/me;if(Ve<0||Ve>=le||Ge<P||Ge>=I+P)continue;let vt=U.pick(Ve,Ge);vt>=0&&!$.has(vt)&&d?.(vt)&&(L.flipped=!0)}}function V(L){if(L.button!==0||Re||O||Ae)return;let[N,z]=rt(L);z<P||z>=P+I||(Re={id:L.pointerId,x:N,y:z,lastX:N,lastY:z,max:0},pe==="showInspect"&&(Re.onInspectCard=U.pick(N,z)===0),D.setPointerCapture(L.pointerId),Re.sweeping=pe==="revealPack"&&!Ne&&L.pointerType==="mouse",Re.sweeping&&(p?.(!0),E(Re,N,z)),pe==="showPack"&&(Qe(N,z),Re.packBody=!O&&ld(U.packSeal(le,I),N,z)))}t.addEventListener("pointerdown",L=>{L.target===t&&D.classList.contains("inspection-viewport")&&V(L)},{signal:be});function Q(){D.addEventListener("pointerdown",V,{signal:be}),D.addEventListener("pointermove",N=>{if(!Re&&pe==="showInspect")return;let[z,ce]=rt(N);if(!Re){et(z,ce);return}if(Re.id===N.pointerId){if(Re.max=Math.max(Re.max,Math.hypot(z-Re.x,ce-Re.y)),Re.sweeping)E(Re,z,ce);else if(pe==="showPack")(z!==Re.lastX||ce!==Re.lastY)&&Qe(z,ce),!O&&Re.packBody&&Re.max>6&&U.drag(z-Re.lastX,ce-Re.lastY);else if(pe==="showCarousel"){let ve=z-Re.x;if(!x.matches&&Math.abs(ve)>Math.abs(ce-Re.y)){let me=ve>0?ye===0:ye===Ie.length-1;U.dragCarousel(kt(ve/(le*.42),-1,1)*(me?.45:1))}}else pe==="revealPack"&&Ne||U.drag(z-Re.lastX,ce-Re.lastY);Re.lastX=z,Re.lastY=ce}},{signal:be}),D.addEventListener("pointerup",N=>{if(!Re||N.pointerId!==Re.id)return;let[z,ce]=rt(N),ve=Re;if(pe==="showPack"&&(z!==ve.lastX||ce!==ve.lastY)&&Qe(z,ce),pe==="showPack"&&O){ve.max=Math.max(ve.max,Math.hypot(z-ve.x,ce-ve.y)),sn(z,ce);return}if(ve.sweeping&&(E(ve,z,ce),p?.(!1)),Re=null,D.hasPointerCapture(N.pointerId)&&D.releasePointerCapture(N.pointerId),pe==="showPack"){ve.packBody&&Math.max(ve.max,Math.hypot(z-ve.x,ce-ve.y))<=8&&ld(U.packSeal(le,I),z,ce)&&(q=!q);return}if(ve.flipped)return;let me=Math.abs(z-ve.x),qe=Math.abs(ce-ve.y),Ve=me>=Math.max(30,le*.08)&&me>qe*1.25;if(pe==="showCarousel"){if(U.selectCarousel(ye),Ve){h?.(z<ve.x?1:-1);return}}else if(pe==="revealPack"&&Ne&&Ve){u?.(z<ve.x?1:-1);return}if(Math.max(ve.max,Math.hypot(me,qe))<=10){if(pe==="showInspect"){!Ae&&!$e.size&&ve.onInspectCard&&U.pick(z,ce)===0&&a?.(U.flip());return}let Ge=U.pick(z,ce);Ge>=0?e?.(Ge):Ge===-2&&pe==="showBinder"&&o?.()}},{signal:be}),D.addEventListener("pointerleave",()=>{O||et(-1,-1)},{signal:be});let L=N=>{Re?.id===N.pointerId&&xt()};D.addEventListener("lostpointercapture",L,{signal:be}),D.addEventListener("pointercancel",L,{signal:be}),D.addEventListener("webglcontextlost",N=>{C||!ot||(N.preventDefault(),xt(),Cn(),ot=!1,ke=1/0,nt=2048,U.dispose(),mt(),U=o1(D,_,m),xe=null,Bn(),Dt(),Q())},{signal:be})}Q(),g?.addEventListener("wheel",lr,{signal:be,passive:!1}),g?.addEventListener("scroll",()=>{T&&Si()},{signal:be,passive:!0});let H=t.closest("#game")??t;H.addEventListener("pointermove",L=>{pe!=="showInspect"||!U.hoverInspect||Re||L.pointerType==="touch"||(L.buttons||L.target.closest("dialog[open]")?U.hoverInspect():U.hoverInspect(...rt(L)))},{signal:be,passive:!0}),H.addEventListener("pointerleave",()=>{pe==="showInspect"&&U.hoverInspect?.()},{signal:be}),window.addEventListener("pointerup",L=>{if(L.target===D||Re?.id!==L.pointerId||!O)return;let[N,z]=rt(L);(N!==Re.lastX||z!==Re.lastY)&&Qe(N,z),Re.max=Math.max(Re.max,Math.hypot(N-Re.x,z-Re.y)),sn(N,z)},{signal:be,capture:!0});let B=new ResizeObserver(()=>Bn());B.observe(t);let se=new IntersectionObserver(L=>{X=L.some(N=>N.isIntersecting),X||xn(),Fe=0,Pe()});se.observe(t),x.addEventListener("change",()=>{if(k=-1,x.matches)for(let L of A.values())L.visible&&L.paint(0);Pe()},{signal:be}),document.addEventListener("visibilitychange",()=>{J=!document.hidden,Fe=0,J||xn(),J?Pe():(cancelAnimationFrame(te),te=0)},{signal:be}),Bn(),Pe();function Ce(L,N,z,ce=0,ve){if(C)return;let me=L==="showShop"&&(pe===L?ee!==z:w.matches);if((pe!==L||Ie!==N)&&(Be=0),(L!==pe||pe==="showPack"||L==="showInspect"&&ce)&&xt(),zt(),q=!1,fe=Me=De=0,$.clear(),$e.clear(),L!==pe&&(Fe=0),(L!=="showInspect"||L!==pe||ce||Ie[0]?.id!==N[0]?.id||z===0)&&en(),L==="showInspect"){if(gt=[x.matches?1:z],ce&&!x.matches){let qe,Ve,Ge=new Promise(Ze=>{qe=Ze}),vt=new Promise(Ze=>{Ve=Ze});Ae={direction:ce,elapsed:null,centered:Ge,release:qe,impact:vt,strike:Ve}}}else if(L==="revealPack"){let qe=L===pe&&Ie.length===N.length&&Ie.every((Ve,Ge)=>Ve.id===N[Ge]?.id);for(let Ve of z)$.add(Ve);qe||(gt=N.map((Ve,Ge)=>!x.matches&&!$.has(Ge)&&ar(Ve)&&Ve.foilRevealMode==="reversal"?0:1))}else gt=[];L!==pe&&(wt=-1),pe=L,Ie=m.matches&&["showArena","showCarousel","revealPack"].includes(L)?N.map(qe=>({...qe,compactArtwork:"display",previewUrl:void 0})):N,(L==="showPack"||L==="showShop")&&(ee=z),L==="showBinder"&&(ae=z),L==="showCarousel"&&(ye=z),lt=st=null,L==="showArena"&&(Je=[]),Bn(!1),We(L,ce,ve),Si(me),L==="showPack"&&re(0),!ot&&le>0&&I>0&&!Ae&&U.draw(le,I,0,x.matches)}return{get renderer(){return ot?"webgl":"canvas"},ready:()=>_.ready(),setCatalogOverlay(L,N=!1){ue=L,He=N,Fe=0,Pe()},thumbnail(L,N,z){let ce=bn(L);if(L.mystery||ce===0||ce<3&&!L.isFoil)return _.sheet("front",L,N,void 0,z);let ve=us(L.id),me=!1,qe=!0,Ve=_.sheet("front",L,N,()=>Ze(x.matches?0:performance.now()/1e3,!0),z),Ge=Wn(Ve.canvas.width,Ve.canvas.height),vt=Ge.getContext("2d",{alpha:!1});vt.scale(Ge.width/640,Ge.height/896);function Ze(Kt,Sn=!1){if(!qe)return;let rn=ce>=3||Pu(Kt,ve)>=0;!rn&&!me&&!Sn||(Ve.drawPaper(vt,0,0,Kt),me=rn)}function At(){F.unobserve(Ge),A.delete(Ge),Ve.dispose()}Ze(x.matches?0:performance.now()/1e3,!0);let _t={active:!0,intersecting:!1,visible:!1,paint:Ze,release:At};return A.set(Ge,_t),F.observe(Ge),{canvas:Ge,snapshot:Ve.snapshot,dispose:At,setActive(Kt){qe=_t.active=Kt,_t.visible=Kt&&_t.intersecting,Kt&&(F.unobserve(Ge),F.observe(Ge),Pe())}}},captureInspectionOrigin(L,N){U.captureInspectionOrigin(L,N)},showBinder:(L=[],N=0)=>Ce("showBinder",L,N),prepareBinder(L,N=!1){return C||pe!=="showBinder"?Promise.resolve(!1):U.prepareBinder?.(L,it(L),N)??Promise.resolve(!0)},binderPrepared(L){return!C&&(U.binderPrepared?.(it(L))??!0)},cancelBinderPreparation(){U.cancelBinderPreparation?.()},showCarousel:(L,N,z)=>Ce("showCarousel",L,N,z),selectCarousel(L){pe==="showCarousel"&&(ye=L,U.selectCarousel(L))},prepareInspect(L){let N=ot?"webgl":"canvas",z=ot?bn(L)>=2?"layers":"webgl-front":"inspect-front",ce=_.sheet(z,L,_.detailWidth);return{renderer:N,sheet:ce,ready:ce.ready?.()}},inspectionCentered(){return Ae?.centered},inspectionImpact(){return Ae?.impact},showInspect(L,N=1,z=!1,ce=0,ve){Ye=z,Ce("showInspect",[L],N,ce,ve)},setTilt(L,N){U.setTilt(L,N)},showPack(L=1,N=1,z=0,ce=!1){j=z,ie=ce,Ee=Array.isArray(N)?N.map(Number).filter(ve=>Number.isInteger(ve)&&ve>=1&&ve<=4).slice(0,4):Array(kt(Math.trunc(Number(N)||1),1,5)-1).fill(L),Ce("showPack",[],L)},showShop:(L,N)=>Ce("showShop",N,L),openSeal(){if(!(pe!=="showPack"||Re||O||!bt()))return O={pose:{progress:0,direction:1,strength:0,exit:0}},tt(O)},tearPack(L){let N=O;return!N?.released||N.done?Promise.resolve():(N.rank=Math.max(0,...L.map(bn)),N.confirmedAt=performance.now(),new Promise(z=>{N.resolve=z}))},clear(){en(),!C&&(xt(),zt(),$.clear(),$e.clear(),pe="",Ie=[],Je=[],lt=null,gt=[],wt=-1,(P||Z||T)&&Bn(!1),U.clear())},revealPack(L,N=[],z=!1,ce=N.at(-1)??0){Ne=z,ye=ce??0,Ce("revealPack",L,N)},selectReveal(L){pe!=="revealPack"||!Ne||!$.has(L)||(ye=L,U.selectCarousel(L))},turnSlot(L,N=!1,z=!1){$.add(L),Ne&&(ye=L),U.turnSlot(L,N,z)},location(L){return U.location(L)},revealFrame(L,N){N?$e.set(L,N):$e.delete(L),gt[L]=N?.sweep??1,U.revealFrame(L,N)},setFoilSweep(L,N){if(C||pe!=="showInspect"&&pe!=="revealPack"||!Ie[L]?.isFoil)return;let z=x.matches?1:kt(N,0,1);gt[L]=z,U.setFoilSweep(L,z)},flip(){if(!Ae){let L=U.flip();a?.(L)}},showArena(L,N={}){oe=!N.preview&&$a(N.mode)?{...N,relayFormation:rM(L)}:N,Ce("showArena",L)},setArenaCompact(L){pe!=="showArena"||oe.compact===L||(oe={...oe,compact:L},Bn(!1),Dt())},attack(L,{duration:N,speed:z=1,onCastFrame:ce,onLaunch:ve,onImpact:me,onKnockoutRelease:qe,onRelay:Ve,onComplete:Ge}){if(oe.compact){let rn=t.getBoundingClientRect();(le!==rn.width||I!==rn.height)&&Bn(!1)}let vt=L.stop/z,Ze=L.awakening&&iM(z,x.matches);N=Ze?.duration??N;let At=Ze?.contactTime??(L.ko?310/z:N*vn),_t=Ze?.launchTime??At*pi/vn,Kt=Ze||sM(L,z),Sn=Ze?0:Math.max(0,Kt.release-_t);Ze||(Kt.prelude=Sn),lt={e:L,duration:N,stop:vt,contactTime:At,launchTime:_t,prelude:Sn,timing:Kt,elapsed:-Sn,frame:Tg(-Sn,N,vt,Kt,At),onCastFrame:ce,onLaunch:ve,impacted:!1,contact:!1,koReleased:!1,onImpact:me,onKnockoutRelease:qe,onRelay:Ve,onComplete:Ge},U.attack(L,lt)},dispose(){if(en(),!C){C=!0,xt(),zt(),y.abort(),cancelAnimationFrame(te),B.disconnect(),se.disconnect();for(let L of A.values())L.release();F.disconnect(),U.dispose(),_.dispose(),D.remove()}}}}return N_(pE);})();

HoloStage.catalogPrintRevision="fb6f1518ab74ee5b144ecd29263510900676efcf61ef3b2727209ec926d0624f";
